import { http } from "./http";
import { AxiosError, InternalAxiosRequestConfig } from "axios";

// متغيرات عامة لإدارة عملية التجديد
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
  config: InternalAxiosRequestConfig;
}> = [];

// دالة مساعدة لمعالجة قائمة الانتظار
const processQueue = (error: any = null) => {
  failedQueue.forEach(pending => {
    if (error) {
      pending.reject(error);
    } else {
      // إعادة تنفيذ الطلب بعد نجاح التجديد
      pending.resolve(http(pending.config));
    }
  });
  failedQueue = [];
};

// Interceptor للطلب (إضافة التوكن)
http.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor للاستجابة (معالجة 401)
http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as any;
    
    // تجاهل الأخطاء غير 401
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }
    
    // منع محاولة تجديد refresh نفسه
    if (originalRequest?.url?.includes("/auth/refresh")) {
      useAuthStore.getState().logout();
      return Promise.reject(error);
    }
    
    // إذا كان يتم التجديد حالياً، أضف الطلب للانتظار
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject, config: originalRequest });
      });
    }
    
    // بدء عملية التجديد
    isRefreshing = true;
    originalRequest._retry = true;
    
    try {
      // محاولة تجديد التوكن
      const refreshResponse = await http.post("/auth/refresh");
      const newToken = refreshResponse.data.accessToken;
      
      // تحديث التوكن في الـ store
      useAuthStore.getState().setAccessToken(newToken);
      
      // معالجة قائمة الانتظار
      processQueue();
      
      // إعادة تنفيذ الطلب الأصلي
      return http(originalRequest);
      
    } catch (refreshError) {
      // فشل التجديد - تطهير الحالة
      processQueue(refreshError);
      useAuthStore.getState().logout();
      return Promise.reject(refreshError);
      
    } finally {
      isRefreshing = false;
    }
  }
);