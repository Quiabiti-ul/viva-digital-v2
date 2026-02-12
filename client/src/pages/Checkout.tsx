import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { CreditCard, Smartphone, Building2, Lock } from "lucide-react";

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("multicaixa");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });
  const [loading, setLoading] = useState(false);
  const [, navigate] = useLocation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // TODO: Implementar integração com sistema de pagamento
      console.log("Processando pagamento:", { formData, paymentMethod });

      setTimeout(() => {
        navigate("/order-confirmation");
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error("Erro ao processar pagamento:", error);
      setLoading(false);
    }
  };

  const total = 47500; // Exemplo de total

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmitOrder} className="space-y-6">
                {/* Shipping Information */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Endereço de Entrega
                  </h2>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Primeiro Nome"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      placeholder="Sobrenome"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      placeholder="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="col-span-2"
                    />
                    <Input
                      placeholder="Telefone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="col-span-2"
                    />
                    <Input
                      placeholder="Endereço"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="col-span-2"
                    />
                    <Input
                      placeholder="Cidade"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      placeholder="Província"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      placeholder="CEP"
                      name="zip"
                      value={formData.zip}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </Card>

                {/* Payment Method */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Método de Pagamento
                  </h2>

                  <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="multicaixa">Multicaixa</TabsTrigger>
                      <TabsTrigger value="card">Cartão</TabsTrigger>
                      <TabsTrigger value="bank">Transferência</TabsTrigger>
                    </TabsList>

                    {/* Multicaixa */}
                    <TabsContent value="multicaixa" className="mt-4">
                      <div className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 rounded p-4 flex items-start gap-3">
                          <Smartphone className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              Multicaixa Express
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Use o seu telemóvel para fazer o pagamento via
                              Multicaixa Express. Você receberá um código de
                              confirmação após a conclusão.
                            </p>
                            <div className="mt-3 space-y-2 text-sm">
                              <p>
                                <strong>Passo 1:</strong> Disque *150*
                              </p>
                              <p>
                                <strong>Passo 2:</strong> Selecione "Pagamentos"
                              </p>
                              <p>
                                <strong>Passo 3:</strong> Digite o código do
                                comerciante
                              </p>
                              <p>
                                <strong>Passo 4:</strong> Confirme o valor AOA{" "}
                                {total.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                        <Input
                          placeholder="Código de Confirmação Multicaixa"
                          required
                        />
                      </div>
                    </TabsContent>

                    {/* Card */}
                    <TabsContent value="card" className="mt-4">
                      <div className="space-y-4">
                        <div className="bg-orange-50 border border-orange-200 rounded p-4 flex items-start gap-3">
                          <CreditCard className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              Cartão de Crédito/Débito
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Aceita cartões Visa, Mastercard e outros cartões
                              internacionais.
                            </p>
                          </div>
                        </div>
                        <Input placeholder="Número do Cartão" required />
                        <div className="grid grid-cols-2 gap-4">
                          <Input placeholder="MM/AA" required />
                          <Input placeholder="CVV" required />
                        </div>
                        <Input placeholder="Nome do Titular" required />
                      </div>
                    </TabsContent>

                    {/* Bank Transfer */}
                    <TabsContent value="bank" className="mt-4">
                      <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded p-4 flex items-start gap-3">
                          <Building2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              Transferência Bancária
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Faça uma transferência bancária para a conta Viva
                              Digital. Seu pedido será processado após confirmação.
                            </p>
                            <div className="mt-3 space-y-2 text-sm bg-white p-3 rounded">
                              <p>
                                <strong>Banco:</strong> Banco Angolano
                              </p>
                              <p>
                                <strong>Conta:</strong> 1234567890
                              </p>
                              <p>
                                <strong>IBAN:</strong> AO06001234567890
                              </p>
                              <p>
                                <strong>Referência:</strong> ORD-{Date.now()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </Card>

                {/* Security Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Pagamento Seguro
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Todos os pagamentos são processados com criptografia SSL.
                      Seus dados estão protegidos.
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                  size="lg"
                >
                  {loading ? "Processando..." : "Confirmar Pedido"}
                </Button>
              </form>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Resumo do Pedido
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Smartphone Pro Max</span>
                    <span className="font-semibold">AOA 45,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Camiseta Premium x2</span>
                    <span className="font-semibold">AOA 5,000</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span>AOA 50,000</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Imposto:</span>
                    <span>AOA 5,000</span>
                  </div>
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Envio:</span>
                    <span>Grátis</span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-blue-600">AOA {total.toLocaleString()}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
