# 📸 Galeria Fotográfica - São Luís do Maranhão

![Version](https://img.shields.io/badge/version-0.0.1-blue.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF.svg)](https://vitejs.dev/)
[![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF.svg)](https://github.com/TiagoM13/site-fotografico/actions)

> Projeto de estudo desenvolvido como parte de trabalho acadêmico, apresentando um portfólio fotográfico digital de São Luís do Maranhão.

## 📋 Sobre o Projeto

Este projeto consiste em uma galeria fotográfica digital que retrata a beleza histórica e moderna de São Luís do Maranhão. Desenvolvido como projeto de estudo jurídico e acadêmico, apresenta uma interface moderna e responsiva para visualização de fotografias do patrimônio cultural maranhense.

### ✨ Características Principais

- 🖼️ Galeria de fotos responsiva com grid adaptativo
- 🎨 Interface moderna com Tailwind CSS v4
- 🔍 Otimizado para SEO e compartilhamento em redes sociais
- ♿ Foco em performance e acessibilidade
- 🏛️ Exibição de locais históricos e pontos turísticos de São Luís-MA
- 📱 Design totalmente responsivo
- 🚀 Build otimizado com Vite

## 🛠️ Tecnologias Utilizadas

- **[React 18](https://reactjs.org/)** - Biblioteca JavaScript para construção de interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[Vite](https://vitejs.dev/)** - Build tool moderna e extremamente rápida
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Framework CSS utilitário de última geração
- **[Biome](https://biomejs.dev/)** - Linter e formatador de código rápido

## 🚀 Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm (vem com Node.js) ou yarn

### Instalação e Execução

```bash
# Clone o repositório
git clone https://github.com/TiagoM13/site-fotografico.git

# Entre no diretório
cd site-fotografico

# Instale as dependências
npm install

# Execute o projeto em modo desenvolvimento (porta padrão: 5173)
npm run dev

# Para fazer o build de produção
npm run build

# Para visualizar o build de produção localmente
npm run preview
```

### 📜 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera build de produção otimizado na pasta `dist/` |
| `npm run preview` | Visualiza o build de produção localmente |
| `npm run format` | Formata o código usando Biome |
| `npm run lint` | Executa verificação de lint com Biome |

## 📁 Estrutura do Projeto

```
site-fotografico/
├── public/                # Arquivos públicos estáticos
│   ├── camera.png        # Favicon do site
│   └── vite.svg          # Logo Vite
├── src/
│   ├── components/       # Componentes React reutilizáveis
│   │   ├── Avatar.tsx
│   │   ├── Bio.tsx
│   │   ├── GalleryGrid.tsx
│   │   ├── HeaderProfile.tsx
│   │   └── ImageCard.tsx
│   ├── data/            # Dados estáticos
│   │   └── photos.ts    # Array de fotos da galeria
│   ├── types/           # Definições TypeScript
│   │   └── photo.ts     # Tipos para fotos
│   ├── App.tsx          # Componente principal
│   └── main.tsx         # Ponto de entrada da aplicação
├── dist/                # Build de produção (gerado)
├── index.html           # HTML raiz com meta tags SEO
├── vercel.json          # Configuração de deploy Vercel
├── vite.config.ts       # Configuração Vite
├── tsconfig.json        # Configuração TypeScript
├── biome.json           # Configuração Biome
└── package.json         # Dependências e scripts
```

## 🎨 Componentes Principais

| Componente | Descrição |
|------------|-----------|
| **HeaderProfile** | Cabeçalho com avatar e nome do perfil |
| **Bio** | Seção de biografia com descrição |
| **GalleryGrid** | Grid responsivo que organiza as fotos |
| **ImageCard** | Card individual de foto com informações |
| **Avatar** | Componente de avatar circular do perfil |

## 📱 SEO e Meta Tags

O projeto inclui meta tags otimizadas configuradas no `index.html`:

- ✅ Meta tags básicas (title, description, keywords, author)
- ✅ Open Graph tags (Facebook, LinkedIn)
- ✅ Twitter Cards para compartilhamento
- ✅ Canonical URL
- ✅ Theme color para mobile
- ✅ Robots meta tag para indexação
- ✅ Locale pt-BR

## 🌐 Deploy na Vercel

O projeto está configurado para deploy automático na Vercel através do arquivo `vercel.json`:

### Configuração Vercel (`vercel.json`)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Fazer Deploy

**Opção 1: Via Interface Vercel (Recomendado)**
1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "Import Project"
4. Selecione o repositório `TiagoM13/site-fotografico`
5. A Vercel detectará automaticamente as configurações
6. Clique em "Deploy"

**Opção 2: Via CLI da Vercel**
```bash
# Instale a CLI da Vercel globalmente
npm i -g vercel

# Faça login na Vercel
vercel login

# Deploy em produção
vercel --prod
```

## ⚙️ CI/CD e Workflows

O projeto utiliza GitHub Actions para automação de CI/CD com 3 workflows principais:

### 🔄 CI - Verificações e Build (`ci.yml`)

Executa automaticamente em push/PR nas branches `main`, `master` e `develop`:

- ✅ Verificação de formatação (Biome)
- ✅ Execução de lint (Biome)
- ✅ Verificação de tipos TypeScript
- ✅ Build de produção
- ✅ Upload de artifacts do build

### 🚀 Release e Deploy (`release.yml`)

Acionado quando uma tag é criada (ex: `v0.0.1`):

- 📦 Cria release no GitHub com changelog automático
- 🗜️ Gera arquivo ZIP do build
- 📝 Documenta alterações da versão
- 🔖 Publica release com assets

### 🔢 Atualizar Versão (`version-bump.yml`)

Workflow manual para atualizar versão do projeto:

**Como usar:**
1. Acesse a aba "Actions" no GitHub
2. Selecione "Atualizar Versão"
3. Clique em "Run workflow"
4. Escolha o tipo de atualização:
   - **patch** (0.0.1 → 0.0.2) - Correções de bugs
   - **minor** (0.0.1 → 0.1.0) - Novas features
   - **major** (0.0.1 → 1.0.0) - Breaking changes

O workflow irá:
- ✅ Atualizar `package.json` e `package-lock.json`
- ✅ Criar commit automático
- ✅ Criar tag da versão
- ✅ Acionar workflow de release automaticamente

### 🏷️ Versionamento

Este projeto segue [Semantic Versioning](https://semver.org/):
- **MAJOR**: Mudanças incompatíveis na API
- **MINOR**: Novas funcionalidades compatíveis
- **PATCH**: Correções de bugs compatíveis

**Versão atual:** `0.0.1`

## 🔧 Variáveis de Ambiente

Este projeto atualmente não requer variáveis de ambiente. Todas as configurações são estáticas.

## 🤝 Contribuindo

Este é um projeto acadêmico, mas sugestões são bem-vindas:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Projeto desenvolvido para fins acadêmicos e de estudo.

## 👨‍💻 Desenvolvimento

Este é um projeto de estudo que demonstra boas práticas de desenvolvimento web moderno:

- ✅ Componentização e reutilização de código
- ✅ Tipagem estática com TypeScript para maior segurança
- ✅ Design responsivo mobile-first
- ✅ Performance otimizada com lazy loading
- ✅ SEO-friendly com meta tags completas
- ✅ Código limpo e manutenível
- ✅ Formatação consistente com Biome

## 📞 Contato

- **Repositório:** [github.com/TiagoM13/site-fotografico](https://github.com/TiagoM13/site-fotografico)
- **Autor:** [@TiagoM13](https://github.com/TiagoM13)

---

**Nota:** Este projeto foi desenvolvido como trabalho acadêmico e de estudo jurídico sobre patrimônio histórico de São Luís do Maranhão.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!
