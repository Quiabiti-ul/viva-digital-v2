import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Star, ShoppingCart, Search } from "lucide-react";
import { useLocation } from "wouter";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Smartphone Pro Max",
    price: 45000,
    originalPrice: 55000,
    category: "Eletrônicos",
    image: "📱",
    rating: 4.5,
    reviews: 128,
    stock: 15,
  },
  {
    id: 2,
    name: "Laptop Gaming",
    price: 120000,
    originalPrice: 150000,
    category: "Eletrônicos",
    image: "💻",
    rating: 4.8,
    reviews: 95,
    stock: 8,
  },
  {
    id: 3,
    name: "Camiseta Premium",
    price: 2500,
    category: "Moda",
    image: "👕",
    rating: 4.2,
    reviews: 45,
    stock: 50,
  },
  {
    id: 4,
    name: "Calça Jeans",
    price: 3500,
    originalPrice: 4500,
    category: "Moda",
    image: "👖",
    rating: 4.3,
    reviews: 62,
    stock: 30,
  },
  {
    id: 5,
    name: "Sofá Moderno",
    price: 25000,
    category: "Casa",
    image: "🛋️",
    rating: 4.6,
    reviews: 38,
    stock: 5,
  },
  {
    id: 6,
    name: "Luminária LED",
    price: 1200,
    originalPrice: 1800,
    category: "Casa",
    image: "💡",
    rating: 4.4,
    reviews: 72,
    stock: 25,
  },
];

const CATEGORIES = ["Todos", "Eletrônicos", "Moda", "Casa"];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [, navigate] = useLocation();

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "Todos" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: Product) => {
    console.log("Adicionado ao carrinho:", product);
    // TODO: Implementar lógica de carrinho
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Nossos Produtos
            </h1>
            <p className="text-gray-600">
              Explore nossa ampla seleção de produtos de qualidade
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Mostrando {filteredProducts.length} de {MOCK_PRODUCTS.length}{" "}
              produtos
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="overflow-hidden hover:shadow-lg transition cursor-pointer"
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  {/* Product Image */}
                  <div className="bg-gradient-to-br from-blue-50 to-green-50 h-48 flex items-center justify-center text-6xl">
                    {product.image}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-current"
                                : "fill-gray-300 text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900">
                          AOA {product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            AOA {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      {product.originalPrice && (
                        <span className="text-sm text-green-600 font-semibold">
                          Desconto:{" "}
                          {Math.round(
                            ((product.originalPrice - product.price) /
                              product.originalPrice) *
                              100
                          )}
                          %
                        </span>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div className="mb-4">
                      {product.stock > 0 ? (
                        <p className="text-sm text-green-600 font-semibold">
                          {product.stock} em estoque
                        </p>
                      ) : (
                        <p className="text-sm text-red-600 font-semibold">
                          Fora de estoque
                        </p>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <Button
                      className="w-full"
                      disabled={product.stock === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Adicionar ao Carrinho
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Nenhum produto encontrado com os critérios selecionados.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
