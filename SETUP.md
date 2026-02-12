# Viva Digital - E-commerce Platform

## Visão Geral

Viva Digital é uma plataforma e-commerce completa desenvolvida com React, Node.js e MySQL, especificamente otimizada para o mercado angolano. Inclui sistema de gerenciamento de produtos, carrinho de compras, checkout com múltiplos métodos de pagamento (Multicaixa Express, Cartão de Crédito, Transferência Bancária) e autenticação com biometria facial.

## Funcionalidades Principais

### Área Pública
- **Página Inicial**: Destaque de produtos, categorias e promoções
- **Catálogo de Produtos**: Listagem com filtros por categoria e busca
- **Carrinho de Compras**: Gerenciamento de itens, quantidades e cálculo de totais
- **Checkout**: Formulário de endereço e seleção de método de pagamento
- **Confirmação de Pedido**: Rastreamento e detalhes do pedido

### Área Administrativa
- **Dashboard**: Estatísticas de vendas e pedidos
- **Gerenciamento de Produtos**: CRUD completo com upload de imagens e vídeos
- **Gerenciamento de Categorias**: Criar, editar e deletar categorias
- **Gerenciamento de Pedidos**: Visualizar e atualizar status de pedidos

### Segurança e Autenticação
- **Autenticação OAuth**: Integração com Manus OAuth
- **Biometria Facial**: Captura e verificação de rosto para autenticação
- **Proteção de Rotas**: Acesso restrito a áreas administrativas
- **Criptografia de Pagamento**: SSL para todas as transações

### Pagamentos (Angola)
- **Multicaixa Express**: Sistema de pagamento via telemóvel
- **Cartão de Crédito/Débito**: Visa, Mastercard e outros
- **Transferência Bancária**: Para pagamentos diretos

## Requisitos do Sistema

- Node.js 22.x
- npm ou pnpm
- MySQL 8.0+
- Navegador moderno com suporte a WebRTC (para biometria)

## Instalação

### 1. Clonar o Repositório
```bash
git clone <repository-url>
cd viva-digital-v2
```

### 2. Instalar Dependências
```bash
pnpm install
```

### 3. Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto:
```env
DATABASE_URL=mysql://user:password@localhost:3306/viva_digital
JWT_SECRET=seu_secret_jwt_aqui
VITE_APP_ID=seu_app_id_manus
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
```

### 4. Executar Migrações do Banco de Dados
```bash
pnpm db:push
```

### 5. Iniciar o Servidor de Desenvolvimento
```bash
pnpm dev
```

O aplicativo estará disponível em `http://localhost:3000`

## Estrutura do Projeto

```
viva-digital-v2/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── hooks/         # Custom hooks
│   │   ├── contexts/      # React contexts
│   │   └── lib/           # Utilitários
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers.ts         # Definição de procedimentos tRPC
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configurações internas
├── drizzle/               # Migrações e schema do banco
├── shared/                # Código compartilhado
└── package.json           # Dependências do projeto
```

## Usuário de Teste

**Email**: quiabitinelson@gmail.com  
**Senha**: Falvenio1995  
**Tipo**: Administrador

## Funcionalidades Implementadas

### Backend (tRPC Procedures)
- `auth.me` - Obter dados do usuário autenticado
- `auth.logout` - Fazer logout
- `products.list` - Listar produtos
- `products.getById` - Obter produto por ID
- `products.create` - Criar novo produto
- `products.update` - Atualizar produto
- `products.delete` - Deletar produto
- `categories.list` - Listar categorias
- `categories.create` - Criar categoria
- `payments.initiateMulticaixa` - Iniciar pagamento Multicaixa
- `payments.confirmPayment` - Confirmar pagamento
- `biometrics.register` - Registrar biometria facial
- `biometrics.authenticate` - Autenticar com biometria

### Frontend (Páginas)
- `/` - Página inicial
- `/products` - Catálogo de produtos
- `/categories` - Navegação por categorias
- `/cart` - Carrinho de compras
- `/checkout` - Checkout e pagamento
- `/order-confirmation` - Confirmação de pedido
- `/admin` - Dashboard administrativo
- `/login` - Página de login

## Dados de Demonstração

O sistema inclui dados mock para demonstração:

### Categorias
- Eletrônicos (8 produtos)
- Moda (12 produtos)
- Casa e Decoração (4 produtos)

### Produtos Exemplo
- Smartphone Pro Max - AOA 45,000
- Laptop Gaming - AOA 120,000
- Camiseta Premium - AOA 2,500
- Calça Jeans - AOA 3,500
- Sofá Moderno - AOA 25,000
- Luminária LED - AOA 1,200

## Integração de Pagamento (Multicaixa Express)

### Fluxo de Pagamento
1. Cliente seleciona "Multicaixa Express" no checkout
2. Sistema gera código de transação
3. Cliente disca *150# no telemóvel
4. Seleciona "Pagamentos"
5. Digita código do comerciante
6. Confirma valor
7. Sistema recebe confirmação e processa pedido

### Configuração
Para integração real com Multicaixa Express, configure:
```env
MULTICAIXA_MERCHANT_CODE=seu_codigo_comerciante
MULTICAIXA_API_URL=https://api.multicaixa.ao
MULTICAIXA_API_KEY=sua_chave_api
```

## Biometria Facial

### Como Usar
1. Clique em "Registrar Rosto" na página de perfil
2. Permita acesso à câmera
3. Posicione seu rosto no centro do quadro
4. Clique em "Capturar Foto"
5. Sistema processa e armazena dados biométricos

### Autenticação com Biometria
1. Na página de login, selecione "Autenticar com Rosto"
2. Permita acesso à câmera
3. Posicione seu rosto no centro
4. Sistema verifica e autentica

## Desenvolvimento

### Adicionar Nova Página
1. Crie arquivo em `client/src/pages/NomePagina.tsx`
2. Adicione rota em `client/src/App.tsx`
3. Implemente componentes necessários

### Adicionar Nova Funcionalidade Backend
1. Defina schema em `drizzle/schema.ts` se necessário
2. Execute `pnpm db:push` para migrações
3. Adicione procedimento tRPC em `server/routers.ts`
4. Implemente lógica em `server/db.ts`

### Estilo e Design
- Tailwind CSS 4 para estilização
- shadcn/ui para componentes
- Cores: Azul (#2563EB), Verde (#16A34A), Cinza
- Tipografia: Fonte padrão do sistema

## Troubleshooting

### Erro de Conexão ao Banco de Dados
```bash
# Verifique a variável DATABASE_URL
echo $DATABASE_URL

# Teste a conexão
mysql -h localhost -u user -p viva_digital
```

### Câmera não funciona
- Verifique permissões do navegador
- Teste em `https://` (não funciona em `http://`)
- Verifique se outro aplicativo está usando a câmera

### Erro de OAuth
- Verifique `VITE_APP_ID` e `OAUTH_SERVER_URL`
- Confirme que a aplicação está registrada no Manus

## Deployment

### Build para Produção
```bash
pnpm build
```

### Iniciar em Produção
```bash
pnpm start
```

### Variáveis de Ambiente Produção
```env
NODE_ENV=production
DATABASE_URL=mysql://user:password@prod-db:3306/viva_digital
JWT_SECRET=secret_muito_seguro_aqui
```

## Suporte

Para problemas ou dúvidas:
1. Verifique a documentação em `SETUP.md`
2. Consulte os comentários no código
3. Verifique os logs do servidor: `.manus-logs/`

## Licença

Propriedade de Viva Digital © 2026

## Contato

**Email**: contato@vivadigital.ao  
**Telefone**: +244 923 456 789  
**Endereço**: Luanda, Angola
