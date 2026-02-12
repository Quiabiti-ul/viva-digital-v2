import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Edit, Trash2, Package, Tag, ShoppingCart } from "lucide-react";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("products");

  // Verificar se é admin
  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="p-8 text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Acesso Negado
            </h1>
            <p className="text-gray-600 mb-6">
              Você não tem permissão para acessar esta área.
            </p>
            <Button onClick={() => navigate("/")}>
              Voltar para Home
            </Button>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Painel Administrativo
            </h1>
            <p className="text-gray-600">
              Bem-vindo, {user?.name}! Gerencie seus produtos e pedidos.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total de Produtos</p>
                  <p className="text-3xl font-bold text-gray-900">24</p>
                </div>
                <Package className="w-12 h-12 text-blue-600 opacity-20" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Categorias</p>
                  <p className="text-3xl font-bold text-gray-900">5</p>
                </div>
                <Tag className="w-12 h-12 text-green-600 opacity-20" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pedidos Pendentes</p>
                  <p className="text-3xl font-bold text-gray-900">8</p>
                </div>
                <ShoppingCart className="w-12 h-12 text-orange-600 opacity-20" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Receita Mês</p>
                  <p className="text-3xl font-bold text-gray-900">AOA 15K</p>
                </div>
                <div className="w-12 h-12 text-purple-600 opacity-20 text-2xl">
                  💰
                </div>
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <Card>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 border-b">
                <TabsTrigger value="products">Produtos</TabsTrigger>
                <TabsTrigger value="categories">Categorias</TabsTrigger>
                <TabsTrigger value="orders">Pedidos</TabsTrigger>
              </TabsList>

              {/* Produtos Tab */}
              <TabsContent value="products" className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Gerenciar Produtos</h2>
                  <Button onClick={() => navigate("/admin/products/new")}>
                    <Plus className="w-4 h-4 mr-2" />
                    Novo Produto
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Nome
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Categoria
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Preço
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Estoque
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                          Nenhum produto cadastrado. Clique em "Novo Produto" para começar.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              {/* Categorias Tab */}
              <TabsContent value="categories" className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Gerenciar Categorias</h2>
                  <Button onClick={() => navigate("/admin/categories/new")}>
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Categoria
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: "Eletrônicos", count: 8 },
                    { name: "Moda", count: 12 },
                    { name: "Casa", count: 4 },
                  ].map((category) => (
                    <Card key={category.name} className="p-4">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {category.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {category.count} produtos
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded">
                            <Edit className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Pedidos Tab */}
              <TabsContent value="orders" className="p-6">
                <h2 className="text-xl font-bold mb-6">Gerenciar Pedidos</h2>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Pedido ID
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Cliente
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Total
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">
                          Data
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                          Nenhum pedido encontrado.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
