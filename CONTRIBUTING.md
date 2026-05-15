# Guia de Contribuição - Saúde em Foco

Obrigado por seu interesse em contribuir para o Saúde em Foco! Este documento fornece diretrizes e instruções para contribuir ao projeto.

## Como Contribuir

### 1. Fork e Clone
```bash
git clone https://github.com/seu-usuario/sa-de-em-foco.git
cd sa-de-em-foco
```

### 2. Crie uma Branch
```bash
git checkout -b feature/sua-feature
```

### 3. Faça suas Alterações
- Siga o estilo de código do projeto
- Mantenha os commits pequenos e descritivos
- Teste suas alterações antes de fazer commit

### 4. Push e Pull Request
```bash
git push origin feature/sua-feature
```
Abra um Pull Request com uma descrição clara das mudanças.

## Padrões de Código

### Frontend (React/TypeScript)
- Use componentes funcionais com hooks
- Mantenha componentes pequenos e reutilizáveis
- Use TypeScript para type safety
- Formate com `pnpm fix`

### Backend (Motoko)
- Siga as convenções Motoko
- Type safety é importante
- Execute `mops check --fix` antes de commitar

## Setup Local

```bash
# Frontend
cd src/frontend
pnpm install --prefer-offline
pnpm dev

# Backend (em outro terminal)
cd src/backend
mops install
mops build
```

## Comunicação

- Issues: Use labels apropriadas (bug, feature, documentation, etc.)
- Pull Requests: Descreva claramente o que foi mudado e por quê
- Seja respeitoso e construtivo

## Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a MIT License.

Obrigado por contribuir! 🎉
