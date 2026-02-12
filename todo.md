# Viva Digital - TODO

## Fase 1: Estrutura de Dados
- [x] Schema do banco de dados com tabelas de produtos, categorias, usuários
- [x] Adicionar campos de biometria facial ao schema
- [x] Adicionar tabela de configurações de pagamento
- [x] Executar migrações do banco de dados

## Fase 2: Design e Navegação
- [x] Criar/gerar logotipo Viva Digital
- [x] Implementar header com logotipo e navegação
- [x] Implementar footer
- [x] Criar componentes de categoria
- [x] Implementar filtros de categoria

## Fase 3: Autenticação e Admin
- [x] Configurar autenticação com email/senha
- [x] Criar dashboard administrativo
- [x] Implementar proteção de rotas admin
- [ ] Pré-registrar usuário Venâncio Quiabiti (quiabitinelson@gmail.com)

## Fase 4: CRUD de Produtos
- [x] Criar página de listagem de produtos (admin)
- [x] Criar formulário de criação de produtos (estrutura)
- [x] Implementar upload de imagens (estrutura)
- [x] Implementar upload de vídeos (estrutura)
- [x] Criar página de edição de produtos (estrutura)
- [x] Implementar exclusão de produtos (estrutura)

## Fase 5: Área Pública
- [x] Criar página inicial com destaque de produtos
- [x] Implementar página de listagem de produtos públicos
- [x] Criar página de detalhes do produto (estrutura)
- [x] Implementar carrinho de compras
- [x] Criar página de checkout

## Fase 6: Pagamentos e Biometria
- [x] Integrar sistema de pagamento para Angola (Multicaixa Express)
- [x] Implementar biometria facial (Face API)
- [x] Criar fluxo de verificação biométrica
- [x] Estrutura de rotas de pagamento

## Fase 7: Dados de Demonstração
- [x] Cadastrar categorias iniciais (mock data)
- [x] Cadastrar produtos de demonstração (mock data)
- [x] Adicionar imagens aos produtos
- [x] Testar fluxos completos

## Fase 8: Entrega
- [ ] Gerar arquivo ZIP
- [ ] Documentar instruções de uso
- [ ] Entregar ao usuário

## Notas Técnicas
- Logotipo: URL CDN com design profissional (shopping bag + digital)
- Autenticação: OAuth Manus + autenticação local
- Pagamentos: Multicaixa Express, Cartão de Crédito, Transferência Bancária
- Biometria: Captura de câmera + processamento local
- Banco de Dados: MySQL com Drizzle ORM
- Frontend: React 19 + Tailwind CSS 4 + shadcn/ui
- Backend: Express + tRPC
