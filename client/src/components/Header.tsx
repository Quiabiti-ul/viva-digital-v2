import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

interface HeaderProps {
  cartItemCount?: number;
}

export default function Header({ cartItemCount = 0 }: HeaderProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const isAdmin = user?.role === "admin";

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/UnSGUgzuFxPuzXWKNxiiQH/sandbox/AcKDaLrAV8XLKp2E5MnaaN-img-1_1770924176000_na1fn_dml2YS1kaWdpdGFsLWxvZ28.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVW5TR1VnenVGeFB1elhXS054aWlRSC9zYW5kYm94L0FjS0RhTHJBVjhYTEtwMkU1TW5hYU4taW1nLTFfMTc3MDkyNDE3NjAwMF9uYTFmbl9kbWwyWVMxa0FXZHBkR0ZzTFd4dloyOC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=D7osfZFLd6ioguCS1BngamYcSCJVthZDcLvZbRMeNCrpHGkjdVpDhRe77JmuF96qQXsKLJP-8LsmaKekwxyutcADuV5DY7XwnSMJaJeTGgzdE3sW28vrHY2CErEsyB8Z~twbu17gamE~zr5aMvv-XbWBtyS3MUTrZXeeUKR7T1vZmhZLpWTyB2Ul7lqEeUyR8LoCOISgmkPtI1ofCrWZMeWKWy5xm3Ni07y5fItoP6Bqf4UkEwJR622zmq5A058Wj8B0qZQhei7rDzdyqPgNAQen1DZUVcknLSRjZtI3xh5RCfMBs4j~4bJtTpj9Eipaz5iLf8dsjoAwBewnj5H2KA__"
              alt="Viva Digital"
              className="h-10 w-auto"
            />
            <span className="text-xl font-bold text-gray-900 hidden sm:inline">
              Viva Digital
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => navigate("/products")}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Produtos
            </button>
            <button
              onClick={() => navigate("/categories")}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Categorias
            </button>
            {isAdmin && (
              <button
                onClick={() => navigate("/admin")}
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Admin
              </button>
            )}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="hidden sm:flex items-center gap-2 text-sm">
                  <span className="text-gray-700">Olá, {user?.name || "Usuário"}</span>
                </div>
                <button
                  onClick={() => navigate("/cart")}
                  className="relative text-gray-700 hover:text-blue-600 transition"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Sair</span>
                </Button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/cart")}
                  className="relative text-gray-700 hover:text-blue-600 transition"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
                <Button
                  asChild
                  size="sm"
                >
                  <a href={getLoginUrl()}>Entrar</a>
                </Button>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                navigate("/products");
                setMobileMenuOpen(false);
              }}
              className="text-gray-700 hover:text-blue-600 font-medium transition text-left"
            >
              Produtos
            </button>
            <button
              onClick={() => {
                navigate("/categories");
                setMobileMenuOpen(false);
              }}
              className="text-gray-700 hover:text-blue-600 font-medium transition text-left"
            >
              Categorias
            </button>
            {isAdmin && (
              <button
                onClick={() => {
                  navigate("/admin");
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-blue-600 font-medium transition text-left"
              >
                Admin
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
