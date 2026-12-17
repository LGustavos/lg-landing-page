# Uma surpresa para Lorena ♡

Uma carta de amor digital: uma experiência romântica protegida por senha, feita com Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion e Lucide.

## Seções

1. **Entrada.** Tela com senha (a data especial em DDMM), animação de desbloqueio e mensagens carinhosas quando a senha está errada.
2. **Abertura.** Foto de tela cheia, o nome dela e o botão que inicia a música.
3. **Nossa história.** Polaroid, texto e contador ao vivo desde o início do relacionamento.
4. **Nossos momentos.** Galeria editorial/Polaroid com visualização ampliada (deslizar, setas e teclado).
5. **Motivos.** Baralho interativo de cartões e uma lista que se forma conforme ela lê.
6. **Nossa música.** Toca-discos animado, sincronizado com o player, e mini player fixo durante a navegação.
7. **Carta.** Envelope com selo de cera que se abre e revela o texto palavra por palavra.
8. **Encerramento.** Cena cinematográfica com corações e partículas subindo.

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # depois preencha os valores
npm run dev
```

Acesse `http://localhost:3000`. Sem sessão, você é levado para `/entrada`.

Outros comandos: `npm run lint` e `npm run build && npm start`.

## Variáveis de ambiente

| Variável         | Para quê                                                            |
| ---------------- | ------------------------------------------------------------------- |
| `SITE_PASSWORD`  | A senha da entrada. Hoje: `0611`.                                   |
| `SESSION_SECRET` | Segredo que assina o cookie de sessão. **Mínimo de 32 caracteres.** |

Para gerar um segredo:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

A senha nunca fica no código nem no navegador. Ela só é comparada no servidor.

## Personalizando o conteúdo

Todo o conteúdo fica em **`src/content/config.ts`**: nome, data do relacionamento, textos de cada seção, legendas, motivos, carta, assinatura e música. Edite os textos lá e pronto.

- **Data:** `relationshipStart` (formato ISO, com fuso de Brasília: `2026-11-06T00:00:00-03:00`).
- **Carta:** `letter.paragraphs` é uma lista, e cada item vira um parágrafo.
- **Motivos:** adicione ou remova frases em `reasons.items`.

## Fotografias

As fotos ficam em **`src/content/photos/`**, e não em `/public/images`. Tudo que está em `public/` pode ser aberto por qualquer pessoa com o link, sem senha. Importadas pelo `config.ts`, as fotos só aparecem na página protegida, com nomes que não dá para adivinhar (`foto-01.<hash>.jpg`), e ainda passam pela otimização do `next/image` (tamanhos responsivos, lazy loading e placeholder desfocado).

| Arquivo            | Onde aparece          |
| ------------------ | --------------------- |
| `abertura.jpg`     | Tela de abertura      |
| `historia.jpg`     | Polaroid da história  |
| `encerramento.jpg` | Tela final            |
| `foto-01.jpg` …    | Galeria, nessa ordem  |

**Para trocar uma foto:** substitua o arquivo mantendo o mesmo nome.

**Para adicionar uma foto à galeria:**

1. Salve como `src/content/photos/foto-10.jpg`.
2. Em `config.ts`, adicione `import foto10 from "./photos/foto-10.jpg";`.
3. Inclua `{ src: foto10, alt: "descrição", caption: "legenda" }` em `gallery.photos`.

**Foto ainda não disponível?** Use `src: null` e um placeholder elegante aparece no lugar.

Use `position` (ex.: `"50% 20%"`) para ajustar o enquadramento das fotos de fundo.

## Música

Nenhum arquivo de áudio é baixado ou distribuído. Por padrão a música vem do **player oficial do YouTube** (IFrame API, domínio `youtube-nocookie.com`), que fica visível na seção "Nossa música" e é controlado pelo toca-discos e pelo mini player.

- **Trocar o vídeo:** em `config.ts`, altere `music.youtubeVideoId` (o trecho depois de `watch?v=` no link do YouTube). O padrão é `x51uNdG9dEM`. Confirme que o vídeo permite incorporação. Se não permitir, o site mostra "Música indisponível".
- **Começar em outro trecho:** `music.startSeconds`.
- **Arquivo licenciado próprio:** coloque o arquivo em `public/audio/musica.mp3` e use `provider: "file"` e `audioSrc: "/audio/musica.mp3"`.

**Sobre a reprodução automática:** a música começa quando ela toca em "Descobrir minha surpresa". Isso funciona no Chrome, Edge e Android. No iPhone (Safari), o sistema às vezes exige que o toque seja direto no player do YouTube. Nesse caso o mini player mostra "toque no play", e basta tocar no play ou no vídeo da seção "Nossa música". Com `provider: "file"`, a reprodução no iPhone é mais confiável.

## Deploy na Vercel

1. Crie um **repositório privado** no GitHub e envie o projeto.
2. Na Vercel: **Add New → Project** e importe o repositório. O framework é detectado sozinho.
3. Em **Settings → Environment Variables**, adicione para *Production* (e *Preview*, se quiser):
   - `SITE_PASSWORD` = `0611`
   - `SESSION_SECRET` = (gerado com o comando acima)
4. Faça o deploy. Se mudar alguma variável depois, rode **Redeploy** para ela valer.
5. Recomendado: em **Settings → Deployment Protection**, deixe as *Preview Deployments* protegidas.

Para "deslogar" todo mundo, troque o `SESSION_SECRET` e faça redeploy.

## Segurança e privacidade

- A senha é validada no servidor (Server Action) com comparação em tempo constante.
- A sessão é um cookie `HttpOnly`, `Secure` (em produção), `SameSite=Lax`, assinado com HMAC-SHA256 e válido por 30 dias.
- O `src/proxy.ts` redireciona quem não tem sessão, e a página ainda revalida a sessão antes de renderizar.
- Os textos, legendas e fotos não aparecem nos arquivos JavaScript públicos. Eles só chegam ao navegador depois da autenticação.
- Nada é guardado em `localStorage`.
- `noindex` em metadados, no cabeçalho `X-Robots-Tag` e no `robots.txt`.
- Cada tentativa errada espera 0,8 s. Como a senha tem 4 dígitos, ela funciona como uma barreira carinhosa, não como cofre. Para mais proteção, use uma senha maior.

## Estrutura

```
src/
  app/
    page.tsx              experiência protegida
    entrada/              tela de senha + Server Action
    layout.tsx            fontes, metadados, noindex
    robots.ts
  proxy.ts                proteção das rotas
  lib/                    sessão (HMAC) e autenticação
  content/
    config.ts             TODO o conteúdo editável
    photos/               fotografias
  components/
    unlock/               tela de entrada
    experience/           composição, navegação, voltar ao topo
    sections/             uma seção por componente
    music/                provider, mini player, equalizador
    ui/                   ornamentos, reveal, imagens
```
