export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900">البيان</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            منصة تعليمية عربية شاملة تهدف إلى تقديم أفضل تجربة تعلم للمستخدمين العرب
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900">روابط سريعة</h4>
                        <ul className="space-y-2">
                            <li>
                                <a 
                                    href="/" 
                                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                                >
                                    الرئيسية
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="/about" 
                                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                                >
                                    من نحن
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="/products" 
                                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                                >
                                    المنتجات
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Legal */}
                    <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900">تواصل معنا</h4>
                        <div className="space-y-2">
                            <p className="text-gray-600 text-sm">
                                <strong>البريد:</strong> info@al-bayan.com
                            </p>
                            <p className="text-gray-600 text-sm">
                                <strong>الهاتف:</strong> +966 50 000 000
                            </p>
                            <div className="pt-4 space-y-2 border-t border-gray-200">
                                <a 
                                    href="/privacy" 
                                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors block"
                                >
                                    سياسة الخصوصية
                                </a>
                                <a 
                                    href="/terms" 
                                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors block"
                                >
                                    الشروط والأحكام
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-reverse">
                        <div className="text-center md:text-right">
                            <p className="text-gray-500 text-sm">
                                جميع الحقوق محفوظة &copy; {currentYear} البيان
                            </p>
                            <p className="text-gray-500 text-sm">
                                طور بـ ❤️ بواسطة 
                                <a 
                                    href="https://github.com/ahmed-fawzy" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-primary hover:text-primary/80 transition-colors"
                                >
                                    أحمد فوزي
                                </a>
                            </p>
                        </div>
                        <div className="text-center md:text-left">
                            <p className="text-gray-500 text-sm">
                                الإصدار 1.0.0
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}