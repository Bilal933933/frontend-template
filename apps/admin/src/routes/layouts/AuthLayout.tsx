import { Outlet } from "react-router-dom"

export function AuthLayout() {

  return (
    <div className="flex flex-col min-h-svh">

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

    </div>
  )
}