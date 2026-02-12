import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { CheckCircle, Package, Truck, MapPin, Phone, Mail } from "lucide-react";

export default function OrderConfirmation() {
  const [, navigate] = useLocation();
  const orderId = `ORD-${Date.now()}`;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Success Message */}
          <div className="text-center mb-12">
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Pedido Confirmado!
            </h1>
            <p className="text-lg text-gray-600">
              Obrigado pela sua compra. Seu pedido foi processado com sucesso.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Info */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Informações do Pedido
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">ID do Pedido</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {orderId}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Data</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {new Date().toLocaleDateString("pt-AO")}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="text-lg font-semibold text-green-600">
                      Confirmado
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-lg font-semibold text-gray-900">
                      AOA 55,000
                    </p>
                  </div>
                </div>
              </Card>

              {/* Shipping Address */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Endereço de Entrega
                </h2>
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      João Silva
                    </p>
                    <p className="text-gray-600">
                      Rua Principal, 123
                    </p>
                    <p className="text-gray-600">
                      Luanda, Luanda 1000
                    </p>
                    <p className="text-gray-600">Angola</p>
                  </div>
                </div>
              </Card>

              {/* Contact Information */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Informações de Contato
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-900">
                        joao@example.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Telefone</p>
                      <p className="font-semibold text-gray-900">
                        +244 923 456 789
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Order Items */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Itens do Pedido
                </h2>
                <div className="space-y-4">
                  <div className="flex gap-4 pb-4 border-b">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-green-50 rounded flex items-center justify-center text-3xl">
                      📱
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        Smartphone Pro Max
                      </h3>
                      <p className="text-sm text-gray-600">Quantidade: 1</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        AOA 45,000
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-green-50 rounded flex items-center justify-center text-3xl">
                      👕
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        Camiseta Premium
                      </h3>
                      <p className="text-sm text-gray-600">Quantidade: 2</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        AOA 5,000
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Tracking and Next Steps */}
            <div className="space-y-6">
              {/* Tracking */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Rastreamento
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                      ✓
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Pedido Confirmado</p>
                      <p className="text-sm text-gray-600">
                        {new Date().toLocaleTimeString("pt-AO")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Processando
                      </p>
                      <p className="text-sm text-gray-600">
                        Nos próximos 24 horas
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Enviado</p>
                      <p className="text-sm text-gray-600">
                        Dentro de 3-5 dias úteis
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      4
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Entregue</p>
                      <p className="text-sm text-gray-600">
                        Acompanhe seu pedido
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* What's Next */}
              <Card className="p-6 bg-blue-50 border-blue-200">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Próximos Passos
                </h2>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>Você receberá um email de confirmação</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>Rastreie seu pedido em tempo real</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>Receba notificações de envio</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>Deixe uma avaliação após receber</span>
                  </li>
                </ul>
              </Card>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  onClick={() => navigate("/products")}
                  className="w-full"
                >
                  Continuar Comprando
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/")}
                  className="w-full"
                >
                  Voltar para Home
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
