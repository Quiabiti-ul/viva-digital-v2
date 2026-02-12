import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLocation } from "wouter";
import { ShoppingBag, Truck, Shield, Award } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-bold mb-6">
                Bem-vindo à Viva Digital
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Descubra uma ampla seleção de produtos de qualidade com preços competitivos. Compre com segurança e confiança.
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50"
                  onClick={() => navigate("/products")}
                >
                  Explorar Produtos
                </Button>
                {!isAuthenticated && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                    asChild
                  >
                    <a href={getLoginUrl()}>Criar Conta</a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Por que escolher Viva Digital?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
                <ShoppingBag className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-lg font-bold mb-2">Amplo Catálogo</h3>
                <p className="text-gray-600">
                  Milhares de produtos de diferentes categorias para você escolher.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
                <Truck className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-lg font-bold mb-2">Entrega Rápida</h3>
                <p className="text-gray-600">
                  Entrega em toda Angola com rastreamento em tempo real.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
                <Shield className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-lg font-bold mb-2">Pagamento Seguro</h3>
                <p className="text-gray-600">
                  Múltiplas opções de pagamento com proteção total.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
                <Award className="w-12 h-12 text-orange-600 mb-4" />
                <h3 className="text-lg font-bold mb-2">Qualidade Garantida</h3>
                <p className="text-gray-600">
                  Todos os produtos passam por rigoroso controle de qualidade.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Categorias Populares
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Eletrônicos", icon: "📱" },
                { name: "Moda", icon: "👕" },
                { name: "Casa e Decoração", icon: "🏠" },
              ].map((category) => (
                <div
                  key={category.name}
                  className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-lg cursor-pointer hover:shadow-lg transition text-center"
                  onClick={() => navigate("/categories")}
                >
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {category.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Pronto para começar?
            </h2>
            <p className="text-lg mb-8 text-blue-100">
              {isAuthenticated
                ? `Bem-vindo, ${user?.name}! Explore nossos produtos agora.`
                : "Crie sua conta e aproveite as melhores ofertas."}
            </p>
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50"
              onClick={() => navigate("/products")}
            >
              Ver Produtos
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
