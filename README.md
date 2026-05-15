# 🩺 Saúde em Foco

Plataforma educacional inovadora para estudantes de medicina, desenvolvida com foco em aprendizado interativo através de sorteios temáticos e conteúdo vídeo organizado.

## 📋 Sobre o Projeto

**Saúde em Foco** é uma aplicação web desenvolvida para complementar a educação médica através de:

- 🎲 **Sistema de Sorteio**: Seleciona aleatoriamente temas médicos para estudo
- 🎥 **Integração de Vídeos**: Acesso a material educacional via Google Drive
- 👤 **Autenticação de Usuários**: Login seguro com armazenamento local
- 📊 **Painel Administrativo**: Gerenciamento de vídeos e temas
- 📈 **Rastreamento**: Histórico de sorteios e quizzes completados

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: Motoko (Internet Computer)
- **UI**: Tailwind CSS + Radix UI
- **Gerenciador de Pacotes**: pnpm
- **Linting**: Biome

## 🚀 Como Começar

### Pré-requisitos
- Node.js >= 16.0.0
- pnpm >= 7.0.0

### Instalação e Execução

**Frontend:**
```bash
cd src/frontend
pnpm install --prefer-offline
pnpm dev
```

**Backend:**
```bash
cd src/backend
mops install
mops build
```

**Gerar bindings:**
```bash
pnpm bindgen
```

## 📝 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

## 👥 Contribuições

Contribuições são bem-vindas! Sinta-se livre para abrir issues ou pull requests.

## 📚 Documentação

Veja [DESIGN.md](DESIGN.md) para diretrizes de design e [AGENTS.md](AGENTS.md) para guia de setup do projeto.
