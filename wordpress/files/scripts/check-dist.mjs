// theme/dist/ precisa estar commitado E em dia: a produção puxa o tema direto do git e não
// roda build. Dist velho no repositório é CSS/JS velho no ar, sem erro em lugar nenhum.
//
// O hook post-merge regera depois de um merge local, mas merge feito no GitHub não roda
// hook nenhum; é este check, no `npm run lint`, que pega o que ficou para trás.
//
// Gera CSS e JS num diretório temporário e compara com o commitado. Não toca em theme/dist/.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ARQUIVOS = ['main.css', 'main.js'];
const temp = mkdtempSync(join(tmpdir(), 'dist-'));

try {
  // node direto no CLI (sem npx/shell, que no Windows é .cmd); só mostra a saída se falhar
  const rodar = (args, env) => {
    try {
      execFileSync(process.execPath, args, { stdio: 'pipe', env: { ...process.env, ...env } });
    } catch (e) {
      console.error(String(e.stderr || e.stdout || e.message));
      throw e;
    }
  };
  rodar([
    'node_modules/@tailwindcss/cli/dist/index.mjs',
    '-i',
    'src/css/main.css',
    '-o',
    join(temp, 'main.css'),
    '--minify',
  ]);
  rodar(['esbuild.mjs'], { DIST_OUT: temp });

  const fora = ARQUIVOS.filter(
    (f) =>
      !existsSync(join('theme/dist', f)) ||
      readFileSync(join('theme/dist', f), 'utf8') !== readFileSync(join(temp, f), 'utf8'),
  );

  if (fora.length) {
    console.error(`theme/dist/ fora de sincronia com src/: ${fora.join(', ')}`);
    console.error(
      '  Rode `npm run build` e commite theme/dist/ (ausente = primeiro build do projeto).',
    );
    process.exitCode = 1;
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
