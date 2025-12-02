# 🚀 Guia de Release e Deploy

Este guia explica como criar releases e fazer deploy do projeto.

## 📋 Pré-requisitos

- Ter feito commit de todas as alterações
- Estar na branch principal (`main` ou `master`)
- Ter permissões de escrita no repositório

## 🎯 Método 1: Usando o Workflow Manual (Recomendado)

### Passo a Passo

1. **Acesse a aba Actions no GitHub:**
   ```
   https://github.com/TiagoM13/site-fotografico/actions
   ```

2. **Selecione o workflow "Atualizar Versão"** no menu lateral

3. **Clique em "Run workflow"**

4. **Escolha o tipo de versão:**
   - `patch` - Para correções de bugs (0.0.1 → 0.0.2)
   - `minor` - Para novas features (0.0.1 → 0.1.0)
   - `major` - Para breaking changes (0.0.1 → 1.0.0)

5. **Clique em "Run workflow" (botão verde)**

### O que acontece automaticamente:

✅ Atualiza `package.json` com a nova versão
✅ Cria commit automático com a mensagem `chore: bump version to X.X.X`
✅ Cria tag Git `vX.X.X`
✅ Faz push do commit e da tag
✅ Aciona o workflow de Release automaticamente
✅ Cria release no GitHub com changelog
✅ Gera ZIP do build
✅ Publica release com assets

## 🎯 Método 2: Manual via Linha de Comando

### 1. Atualizar versão localmente

```bash
# Para patch (0.0.1 → 0.0.2)
npm version patch

# Para minor (0.0.1 → 0.1.0)
npm version minor

# Para major (0.0.1 → 1.0.0)
npm version major
```

### 2. Fazer push do commit e da tag

```bash
# Push do commit
git push

# Push da tag (substitua X.X.X pela versão)
git push origin vX.X.X
```

### 3. Aguardar o workflow de Release

O GitHub Actions irá automaticamente:
- Executar lint e formatação
- Fazer build do projeto
- Criar release com changelog
- Anexar ZIP do build

## 📦 Estrutura da Release

Cada release inclui:

- **Changelog automático** com commits desde a última tag
- **Arquivo ZIP** contendo o build de produção
- **Número da versão** seguindo Semantic Versioning
- **Data de criação**
- **Assets** (arquivos para download)

## 🏷️ Nomenclatura de Tags

- Tags devem seguir o formato: `vX.Y.Z`
- Exemplos válidos:
  - `v0.0.1` ✅
  - `v0.1.0` ✅
  - `v1.0.0` ✅
  - `0.0.1` ❌ (falta o 'v')
  - `version-0.0.1` ❌ (formato incorreto)

## 📝 Semantic Versioning

Siga estas regras para escolher o tipo de versão:

### PATCH (0.0.X)
Correções de bugs e pequenas melhorias que não afetam a API:
- Correção de bugs
- Ajustes de estilo/CSS
- Correções de typos
- Melhorias de performance sem mudanças de comportamento

### MINOR (0.X.0)
Novas funcionalidades compatíveis com versões anteriores:
- Novos componentes
- Novas features
- Novas fotos na galeria
- Melhorias que adicionam funcionalidade

### MAJOR (X.0.0)
Mudanças que quebram compatibilidade:
- Refatoração completa
- Mudanças na API de componentes
- Remoção de features existentes
- Mudanças estruturais significativas

## 🔄 Workflow de Desenvolvimento Recomendado

### 1. Desenvolvimento
```bash
git checkout -b feature/minha-feature
# ... faça suas alterações ...
git add .
git commit -m "feat: adiciona nova feature"
git push origin feature/minha-feature
```

### 2. Pull Request
- Crie PR para `main`
- Aguarde CI passar (lint, build, typecheck)
- Faça code review
- Merge do PR

### 3. Release
- Use o workflow "Atualizar Versão"
- Ou crie tag manualmente
- Aguarde workflow de Release completar

### 4. Deploy Automático
- Vercel detecta a nova tag
- Deploy automático é iniciado
- Site atualizado em produção

## 📊 Monitoramento

Você pode acompanhar o status dos workflows em:
```
https://github.com/TiagoM13/site-fotografico/actions
```

### Status dos Workflows:

- 🟢 **Sucesso** - Tudo funcionou perfeitamente
- 🟡 **Em progresso** - Workflow em execução
- 🔴 **Falha** - Algo deu errado, verifique os logs
- ⚪ **Cancelado** - Workflow foi cancelado manualmente

## 🆘 Troubleshooting

### Erro: "tag already exists"
```bash
# Deletar tag local
git tag -d vX.X.X

# Deletar tag remota
git push origin :refs/tags/vX.X.X

# Criar nova tag
npm version patch
git push origin vX.X.X
```

### Workflow não iniciou
- Verifique se a tag foi criada com o prefixo `v`
- Confirme que o push da tag foi feito
- Verifique permissões no GitHub

### Build falhou no workflow
- Execute `npm run build` localmente
- Corrija erros de build
- Commit e push das correções
- Crie nova tag

## 📚 Recursos Adicionais

- [Semantic Versioning](https://semver.org/lang/pt-BR/)
- [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)
- [GitHub Actions Docs](https://docs.github.com/pt/actions)
- [Vercel Docs](https://vercel.com/docs)

---

**Versão atual:** `0.0.1`
**Última atualização:** 2024-12-02
