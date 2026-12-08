# Quartas da Aliança Rebelde — A Fonte

Site estático em Astro. A inicial apresenta a edição mais recente e cada aula mantém uma página permanente no acervo.

## Desenvolvimento local

```sh
npm install
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

## Edições

- Atual: ChatGPT, Codex e ChatGPT Sites — 02/12/2026.
- Anterior: Claude e Claude Code — 25/11/2026.
- A campanha de Black Friday foi removida das páginas.

A inicial usa `currentLesson`, definida como a primeira entrada de `src/data/lessons.ts`. As rotas `/aulas/[slug]/` são geradas a partir desse catálogo. O componente `LessonArchive.astro` monta os links entre as edições.

## Como adicionar uma semana

1. Adicione os materiais aprovados em `public/aulas/AAAA-MM-DD-tema/`. Copie apenas o conteúdo que será público; briefings, checklists e instruções de bastidor ficam fora do projeto.
2. Crie a página da edição em `src/components/lessons/` e registre seu componente em `src/components/LessonPage.astro`.
3. Inclua a edição no início de `src/data/lessons.ts`. A inicial passa a exibi-la e as aulas anteriores continuam acessíveis pelo mesmo endereço.
4. Confira cópia, downloads, celular e navegação entre aulas. Faça o build com a configuração de GitHub Pages antes do envio.
5. Publique somente depois da aprovação da prévia. Um push para `main` dispara o deploy automático.

Use `asset()` e `lessonUrl()` de `src/lib/paths.ts` para respeitar a base do GitHub Pages. Não reutilize o diretório de materiais de outra aula.

## Builds

```sh
npm run build
```

A pasta de saída é `dist/`. O build comum usa `/`, adequado à prévia local e à Vercel. O workflow `.github/workflows/deploy-pages.yml` define `GITHUB_PAGES=true` para usar `/app-vercel/`.

Para conferir o build do Pages no PowerShell:

```powershell
$env:GITHUB_PAGES = 'true'
npm run build
Remove-Item Env:GITHUB_PAGES
```

Endereço de publicação: https://comunidade-rebelde-a-fonte.github.io/app-vercel/

## Materiais desta edição

A edição de 09/12 tem live e apresentação HTML de 11 slides, sem pacote de prompts. O HTML, seus oito assets de execução e as duas licenças de fontes ficam em public/aulas/2026-12-09-usando-bots-no-escritorio/apresentacao/. O ZIP reúne somente esses arquivos para consulta offline. Roteiros internos, QA, prompts de imagens e fontes de produção permanecem fora da área pública.

A página tem um convite para a Comunidade A Fonte com link direto para o carrinho oficial do Plano Padrão, sem preço ou promoção sazonal.

As edições anteriores conservam seus materiais nos respectivos endereços. As imagens, fontes e downloads são servidos localmente. Não há backend, captação de dados, analytics, login ou integrações.
