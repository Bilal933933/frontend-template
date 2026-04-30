import { Outlet } from "react-router-dom"
// import { AuthHeader } from "@/features/auth/components/AuthHeader"

export function AuthLayout() {

  return (
    <div className="flex flex-col min-h-svh">

      {/* <AuthHeader /> */}

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

    </div>
  )
}