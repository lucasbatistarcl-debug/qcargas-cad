# Modificações em relação ao Open CAD Studio

Base: [Open CAD Studio v2026.51](https://github.com/HakanSeven12/OpenCADStudio/releases/tag/v2026.51), GPL-3.0-or-later.

## 2026.51.1 (16/12/2026)

- Nome, logo e ícones do QCargas CAD.
- Pasta de configurações, registro do Windows e instalador próprios: convive com o Open CAD Studio no mesmo PC.
- Instalador em português.
- Atualizações e relatos de erro apontam para este repositório. Ajuda, fontes e plugins continuam nos do projeto original.
- Página inicial sem doações, patrocinadores, Reddit e versão web. Vídeos e discussões do projeto original começam desligados (Opções) e, desligados, nada é baixado.
- Logo própria na página inicial (`marca/logo-inicio.mjs` gera as versões clara e escura).
- Temas: QCARGAS CAD (preto e laranja, o padrão; branco e laranja), Claro, Escuro, Basic (Nord), Preto e Branco (Fusion Black), Branco e Preto (Fusion White), Preto (Moonfly) e Personalizado. Os demais saíram.
- Tela Sobre com os créditos, a licença e o endereço do código-fonte.

## Como trazer uma versão nova do projeto original

```bash
git remote add original https://github.com/HakanSeven12/OpenCADStudio.git
git fetch original --tags
git merge vAAAA.SS          # resolver os conflitos
node marca/aplicar.mjs      # troca o nome nos trechos novos
```

Depois: mudar a versão em `Cargo.toml` e `Cargo.lock` (terceiro número maior que zero), anotar aqui o que mudou e enviar a etiqueta `vAAAA.SS.N`. O GitHub compila e publica o instalador.
