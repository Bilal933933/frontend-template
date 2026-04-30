import { Link } from "react-router-dom"
import { useState } from "react"
import { useAppStore } from "@workspace/store/useAppStore"
import { useTheme } from "./theme-provider"
import { locales } from "@workspace/locales"
import { Button } from "@workspace/ui/index"

export function Header() {
  const { language, setLanguage } = useAppStore()
  const { theme, setTheme } = useTheme()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const t = locales[language].app || {}

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
            >
              {t.appName}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 space-x-reverse">
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.home}
            </Link>
            <Link
              to="/about"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.about}
            </Link>
            <Link
              to="/products"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.products}
            </Link>
          </nav>

          {/* Right Section - Desktop */}
          <div className="hidden lg:flex items-center space-x-4 space-x-reverse">
            {/* Simple Language & Theme Buttons */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="text-gray-600 hover:text-gray-900"
            >
              {language === 'ar' ? 'English' : 'العربية'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="text-gray-600 hover:text-gray-900"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </Button>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2 space-x-reverse">
              <Link
                to="/auth/login"
                className="text-gray-600 hover:text-gray-900 px-4 py-2 rounded-md text-sm font-medium transition-colors border border-gray-300 hover:border-gray-400"
              >
                {t.login}
              </Link>
              <Link
                to="/auth/register"
                className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
              >
                {t.register}
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 p-2"
              aria-label={t.menu}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Mobile Language & Theme */}
              <div className="space-y-2 pb-2 border-b border-gray-200">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                  className="w-full justify-start"
                >
                  {language === 'ar' ? 'English' : 'العربية'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="w-full justify-start"
                >
                  {theme === 'light' ? '🌙' : '☀️'}
                </Button>
              </div>

              {/* Mobile Navigation Links */}
              <Link
                to="/"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.home}
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.about}
              </Link>
              <Link
                to="/products"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.products}
              </Link>
              
              {/* Mobile Auth Links */}
              <div className="pt-4 pb-2 border-t border-gray-200">
                <Link
                  to="/auth/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors border border-gray-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t.login}
                </Link>
                <Link
                  to="/auth/register"
                  className="block w-full mt-2 px-3 py-2 rounded-md text-base font-medium bg-primary text-white hover:bg-primary/90 transition-colors shadow-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t.register}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </header>
  )
}