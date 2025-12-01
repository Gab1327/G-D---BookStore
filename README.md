# 📚 Biblioteca Online - Sistema Completo de Gerenciamento Literário

O objetivo do projeto é proporcionar um ambiente moderno para organização de leituras, acompanhamento de progresso, anotações e interação social entre leitores, unificando funções de biblioteca digital e rede social literária.

![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-success)
![Node](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-18.0-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)

## 📖 Sobre o Projeto

Sistema fullstack completo de biblioteca online com rede social integrada. Permite aos usuários catalogar, ler, avaliar livros e interagir com uma comunidade de leitores.

### ✨ Principais Funcionalidades

#### 🔐 Autenticação e Perfil
- Sistema de login e registro
- Perfil personalizável (nome, bio, foto)
- Alterar senha
- Estatísticas pessoais
- Sistema de permissões (Admin/Usuário)

#### 📚 Gestão de Livros
- Cadastro de livros (título, autor, ISBN, categoria, capa, conteúdo)
- Busca avançada com filtros
- Ordenação por relevância, título, autor
- Sistema de recomendações personalizadas
- Leitura online integrada


#### 📖 Estante Virtual
- Organização em categorias: "Lendo", "Lido", "Quero Ler"
- Estatísticas de leitura
- Filtros por status
- Visualização personalizada

#### ⭐ Avaliações e Críticas
- Sistema de avaliação com estrelas (1-5)
- Comentários e resenhas
- Média de avaliações por livro
- Contagem de avaliações

#### 📝 Anotações Pessoais
- Criar anotações durante a leitura
- Marcar páginas específicas
- Editar e deletar anotações
- Visualização organizada por livro

#### 💬 Rede Social Literária
- Feed público de posts
- Comentários em posts
- Sistema de curtidas
- Associar posts a livros específicos
- Discussões sobre leituras

#### 👥 Comunidade
- Buscar outros usuários
- Sistema de seguir/deixar de seguir
- Ver seguidores e quem está seguindo
- Perfis públicos

#### 👑 Painel Administrativo
- Dashboard com estatísticas gerais
- Gerenciar todos os usuários
- Promover/remover administradores
- Deletar usuários
- Deletar qualquer conteúdo (livros, posts)
- Moderação completa do sistema

#### 🎨 Interface e UX
- Design moderno e responsivo
- Modo escuro/claro
- Menu hambúrguer para navegação
- Animações e transições suaves
- Experiência mobile otimizada

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **PostgreSQL** - Banco de dados relacional
- **bcrypt** - Criptografia de senhas
- **jsonwebtoken** - Autenticação JWT
- **dotenv** - Variáveis de ambiente
- **cors** - Habilitação de CORS

### Frontend
- **React 18** - Biblioteca UI
- **React Router DOM** - Roteamento
- **Axios** - Cliente HTTP
- **Context API** - Gerenciamento de estado
- **CSS3** - Estilização responsiva

### Banco de Dados
- **PostgreSQL 14+** - Estrutura relacional completa

---

## 📊 Arquitetura do Banco de Dados

### Tabelas Principais
```sql
- usuarios (id, nome, email, senha, bio, foto_perfil, role, criado_em)
- livros (id, titulo, autor, isbn, categoria, descricao, capa, conteudo, ano_publicacao, usuario_id, criado_em)
- estantes (id, usuario_id, livro_id, status, criado_em)
- avaliacoes (id, usuario_id, livro_id, nota, comentario, criado_em)
- anotacoes (id, usuario_id, livro_id, pagina, texto, criado_em)
- posts (id, usuario_id, livro_id, conteudo, criado_em)
- comentarios (id, post_id, usuario_id, conteudo, criado_em)
- curtidas (id, post_id, usuario_id, criado_em)
- seguidores (id, seguidor_id, seguindo_id, criado_em)
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js v18 ou superior
- PostgreSQL 14 ou superior
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd Biblioteca
```

2. **Configure o Backend**
```bash
cd backend
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na pasta `backend`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=biblioteca
JWT_SECRET=sua_chave_secreta
PORT=5000
```

4. **Configure o Banco de Dados**

Execute o arquivo `setup.sql` no PostgreSQL:
```bash
psql -U postgres -d biblioteca -f setup.sql
```

Para criar o primeiro administrador:
```sql
UPDATE usuarios SET role = 'admin' WHERE email = 'seu@email.com';
```

5. **Inicie o Backend**
```bash
npm run dev
```

6. **Configure o Frontend**

Em outro terminal:
```bash
cd ../frontend
npm install
npm start
```

7. **Acesse o sistema**

Abra o navegador em: `http://localhost:3000`

---

## 📁 Estrutura do Projeto
```
Biblioteca/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── livrosController.js
│   │   ├── estantesController.js
│   │   ├── avaliacoesController.js
│   │   ├── anotacoesController.js
│   │   ├── postsController.js
│   │   ├── comentariosController.js
│   │   ├── curtidasController.js
│   │   ├── usuariosController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── adminAuth.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── livrosRoutes.js
│   │   ├── estantesRoutes.js
│   │   ├── avaliacoesRoutes.js
│   │   ├── anotacoesRoutes.js
│   │   ├── postsRoutes.js
│   │   ├── comentariosRoutes.js
│   │   ├── curtidasRoutes.js
│   │   ├── usuariosRoutes.js
│   │   └── adminRoutes.js
│   ├── .env
│   ├── server.js
│   ├── setup.sql
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Registro.js
│   │   │   ├── Home.js
│   │   │   ├── DetalhesLivro.js
│   │   │   ├── CadastrarLivro.js
│   │   │   ├── MinhaEstante.js
│   │   │   ├── MinhasAnotacoes.js
│   │   │   ├── Feed.js
│   │   │   ├── Perfil.js
│   │   │   ├── BuscarUsuarios.js
│   │   │   ├── Recomendacoes.js
│   │   │   └── PainelAdmin.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── (todos os arquivos CSS)
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Autenticação JWT com expiração
- Validação de permissões em rotas protegidas
- Proteção contra SQL Injection
- Sistema de roles (admin/usuário)

---

## 📱 Responsividade

O sistema é totalmente responsivo e funciona perfeitamente em:
- 📱 Smartphones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Telas grandes (1440px+)

---

## 🎯 Possíveis Melhorias Futuras

- [ ] Sistema de notificações em tempo real
- [ ] Upload de arquivos PDF para livros
- [ ] Chat privado entre usuários
- [ ] Grupos de leitura
- [ ] Desafios e metas de leitura
- [ ] Integração com APIs de livros (Google Books)
- [ ] Sistema de badges/conquistas
- [ ] Exportar anotações em PDF
- [ ] Gráficos de estatísticas avançadas
- [ ] PWA (Progressive Web App)

---

## 👨‍💻 Autor

**Gabriel Borges**

Desenvolvido como projeto pessoal , mostrando minhas habilidades como FullStack.

---

**⭐ Se você gostou do projeto, deixe uma estrela!**