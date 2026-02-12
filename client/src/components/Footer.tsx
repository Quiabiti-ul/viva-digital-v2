import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">Viva Digital</h3>
            <p className="text-sm leading-relaxed">
              Sua loja digital de confiança em Angola. Oferecemos produtos de qualidade com entrega rápida e segura.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-white font-bold mb-4">Políticas</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Termos de Serviço
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Política de Devolução
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Cookies
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+244 923 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@vivadigital.ao</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Luanda, Angola</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="hover:text-blue-400 transition">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-sm">
          <p>
            &copy; {currentYear} Viva Digital. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
