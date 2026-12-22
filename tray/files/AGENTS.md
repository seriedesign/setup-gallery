# AGENTS.md

Instruções para agentes de IA (Claude Code e similares) neste repositório.

## Projeto

Tema **Tray** de {{nome}}, mantido pela **Série A**. A fonte fica em `resources/` e o build sai em `theme/`. Leia o [README](README.md) para entender o build.

- Nunca edite à mão os arquivos que o build gera: `theme/js/<nome>.js` e `theme/css/<nome>.css` que têm fonte de mesmo nome em `resources/`. Edite a fonte e rode `npm run build`. Os outros arquivos dessas pastas são do próprio tema.
- Os snippets `theme/elements/snippets/*-critical.html` também são gerados (a partir de `resources/scss/*-critical.scss`).
- Novo CSS/JS por página: crie `resources/scss/<nome>.scss` ou `resources/js/<nome>.ts` na raiz da pasta. Parciais começam com `_`.
- Não adicione webpack, Vite, Babel ou laravel-mix. O build é `build.mjs` (esbuild + sass).
- jQuery é global da Tray: não instale nem importe.
- Depois de mexer em `resources/`, rode `npm run build` e confirme que termina sem erro.
- Textos, commits e comunicação em **português**.
- Nunca adicione `Co-Authored-By` (nem qualquer outra marca de autoria de IA, como "Generated with ...") em commits ou pull requests.

## Skills da Série A

Antes de começar a tarefa, use a skill da Série A correspondente quando ela existir:

| Quando | Skill |
|---|---|
| Comparar a tela pronta com o Figma, "deixar 1:1", fontes, espaçamentos e cores | `seriea-projeto:seriea-figma-1to1` (e `figma:figma-design-to-code` antes de ler o Figma) |
| Migrar header, footer, seção ou página de outro site para o tema | `seriea-tray:seriea-tray-migration` |
| Criar seção ou componente novo, sem origem para clonar | `seriea-tray:seriea-tray-component` |
| Documentação de manutenção para o cliente | `seriea-tray:seriea-tray-docs` |
| Fazer commit ("commita", "sobe isso") | `seriea-git:seriea-git-commit`: conventional commits em português, sem `Co-Authored-By`, commits pequenos por assunto |
| Loja lenta, nota do PageSpeed | `seriea-tray:seriea-tray-pagespeed` |
| Push e pull request (nunca direto na `main`) | `seriea-git:seriea-git-pr` |
| Qualquer outra dúvida de "qual skill uso" | `seriea-orchestrator:seriea-kit` |

Se a skill não estiver instalada no ambiente, avise o usuário em vez de improvisar o processo dela.
