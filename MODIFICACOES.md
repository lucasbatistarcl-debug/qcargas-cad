# Modificações em relação ao Open CAD Studio

Base: [Open CAD Studio v2026.51](https://github.com/HakanSeven12/OpenCADStudio/releases/tag/v2026.51), GPL-3.0-or-later.

## 2026.51.4 (01/01/2027)

- O botão "IR AO QCARGAS AUTOMÁTICO" abre o endereço novo do site: qcargas.com.

## 2026.51.3 (19/12/2026)

- Botão "IR AO QCARGAS AUTOMÁTICO" na ponta direita da linha de abas: abre o site do QCargas Automático no navegador. Em janela estreita o texto diminui para "IR AO QCARGAS" e, sem espaço, o botão some.

## 2026.51.2 (17/12/2026)

- Versão para Mac (chip Apple e Intel), com nome, ícone e identificador próprios. O programa do Windows não mudou.

## 2026.51.1 (17/12/2026)

- Nome, logo e ícones do QCargas CAD.
- Pasta de configurações, registro do Windows e instalador próprios: convive com o Open CAD Studio no mesmo PC.
- Instalador em português.
- Atualizações e relatos de erro apontam para este repositório. Ajuda, fontes e plugins continuam nos do projeto original.
- Página inicial sem doações, patrocinadores, Reddit e versão web. Vídeos e discussões do projeto original começam desligados (Opções) e, desligados, nada é baixado.
- Logo própria na página inicial (`marca/logo-inicio.mjs` gera as versões clara e escura).
- Temas: QCARGAS CAD (preto e laranja, o padrão; branco e laranja), Claro, Escuro, Basic (Nord), Preto e Branco (Fusion Black), Branco e Preto (Fusion White), Preto (Moonfly) e Personalizado. Os demais saíram.
- Tela Sobre com os créditos, a licença e o endereço do código-fonte.
- Interface em português: 5.800 textos que faltavam foram traduzidos (`locales/pt-BR` e, para os que o catálogo original não tem, `crates/ocs_base/src/pt_extra.tsv`). Nomes de comandos e opções entre colchetes continuam em inglês, como são digitados.
- Barra de rolagem das janelas na cor do tema.
- Opções: trocar de página não aparece mais como alteração não aplicada.

## Como trazer uma versão nova do projeto original

```bash
git remote add original https://github.com/HakanSeven12/OpenCADStudio.git
git fetch original --tags
git merge vAAAA.SS          # resolver os conflitos
node marca/aplicar.mjs      # troca o nome nos trechos novos
```

Depois: mudar a versão em `Cargo.toml` e `Cargo.lock` (terceiro número maior que zero), anotar aqui o que mudou e enviar a etiqueta `vAAAA.SS.N`. O GitHub compila e publica os instaladores do Windows e do Mac (`.github/workflows/instaladores.yml`).
