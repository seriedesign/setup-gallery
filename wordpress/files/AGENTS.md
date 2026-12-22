# AGENTS.md

Instruções para agentes de IA (Claude Code e similares) neste repositório.

## Projeto

Tema **WordPress** de {{nome}}, mantido pela **Série A**. A fonte de CSS/JS fica em `src/` e o build sai em `theme/dist/`. Leia o [README](README.md) para os comandos.

- Nunca edite `theme/dist/*` à mão: é gerado por `npm run build`. Edite em `src/`. O `dist` **é commitado** (a produção puxa o tema do git e não roda build): depois de mexer em `src/`, rode `npm run build` e commite o `dist` junto. Em merge ele fica com a versão da main (`merge=dist`) e o hook `post-merge` o regera; `npm run lint` reprova `dist` fora de sincronia.
- O JS sai como ESM: enfileire com `wp_enqueue_script_module`, não `wp_enqueue_script`.
- Não adicione webpack, Vite, Babel ou `@wordpress/scripts`. O build é `esbuild.mjs` + Tailwind CLI.
- Depois de mexer em `src/`, rode `npm run lint`, `npm run typecheck` e `npm run build` e confirme que terminam sem erro.
- **O login do WordPress local vem do `.env`, nunca do código.** `npm run dev:wp` (`scripts/dev-wp.mjs`) grava `WP_ADMIN_USER`/`WP_ADMIN_PASSWORD` no banco ao subir e o devolve ao estado neutro ao parar (senha `!`, usuário `admin`, sem `session_tokens`). Não escreva `admin / password` em doc, skill ou script, e não commite `db/` com login dentro: o `npm run db:check` reprova e o `db:fix` limpa. Quem sobe o Playground por outro caminho (sem o launcher) deixa o banco sem senha utilizável.
- **`db/` e `uploads/` são versionados**, e o banco é binário: não se mescla. Commit de conteúdo (`content: ...`) leva `db/` e `uploads/` sozinhos, com o `dev:wp` parado e o `npm run db:check` passando (o pre-commit confere). **Teste e diagnóstico não rodam no `db/` do repositório**: copie e suba numa porta separada. Nunca `git stash` na árvore inteira: o banco volta ao estado antigo. Detalhes na seção "Banco de dados" do README.
- **Banco importado em outro ambiente (All-in-One, SQL): salve de novo Configurações > Links permanentes.** A estrutura pode voltar com o escape de `%` do `$wpdb` (`/{hash}year{hash}/...`) e todo post fica sem endereço, sem erro nenhum. Confira um post no ar.
- Textos, commits e comunicação em **português**.
- Nunca adicione `Co-Authored-By` (nem qualquer outra marca de autoria de IA, como "Generated with ...") em commits ou pull requests.

## Skills da Série A

Antes de começar a tarefa, use a skill da Série A correspondente quando ela existir:

| Quando | Skill |
|---|---|
| Comparar a tela pronta com o Figma, "deixar 1:1", fontes, espaçamentos e cores | `seriea-projeto:seriea-figma-1to1` (e `figma:figma-design-to-code` antes de ler o Figma) |
| Migrar header, footer, seção ou página de outro site para o tema | `seriea-wordpress:seriea-wordpress-migration` |
| Criar seção ou componente novo, sem origem para clonar | `seriea-wordpress:seriea-wordpress-component` |
| Documentação de manutenção para o cliente | `seriea-wordpress:seriea-wordpress-docs` |
| Fazer commit ("commita", "sobe isso") | `seriea-git:seriea-git-commit`: conventional commits em português, sem `Co-Authored-By`, commits pequenos por assunto |
| Push e pull request (nunca direto na `main`) | `seriea-git:seriea-git-pr` |
| Qualquer outra dúvida de "qual skill uso" | `seriea-orchestrator:seriea-kit` |

Se a skill não estiver instalada no ambiente, avise o usuário em vez de improvisar o processo dela.
