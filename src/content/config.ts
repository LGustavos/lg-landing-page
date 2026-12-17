import "server-only";
import type { Content } from "./types";

import abertura from "./photos/abertura.jpg";
import historia from "./photos/historia.jpg";
import encerramento from "./photos/encerramento.jpg";
import foto01 from "./photos/foto-01.jpg";
import foto02 from "./photos/foto-02.jpg";
import foto03 from "./photos/foto-03.jpg";
import foto04 from "./photos/foto-04.jpg";
import foto05 from "./photos/foto-05.jpg";
import foto06 from "./photos/foto-06.jpg";
import foto07 from "./photos/foto-07.jpg";
import foto08 from "./photos/foto-08.jpg";
import foto09 from "./photos/foto-09.jpg";

export const content: Content = {
  name: "Lorena",
  from: "Luiz Gustavo",
  relationshipStart: "2026-11-06T00:00:00-03:00",

  hero: {
    photo: {
      src: abertura,
      alt: "Nós dois nos beijando na beira do mar, com o céu azul ao fundo",
      position: "50% 15%",
    },
    eyebrow: "Uma carta para",
    headline: "Existem pessoas que chegam e tornam tudo mais bonito.",
    headlineAccent: "Você é a minha pessoa.",
    subtitle: "Preparei cada detalhe dessa pequena surpresa pensando em você.",
    cta: "Descobrir minha surpresa",
  },

  story: {
    photo: {
      src: historia,
      alt: "Nós dois jantando juntos em um restaurante à noite",
      caption: "uma noite qualquer, que virou das minhas favoritas",
      position: "50% 30%",
    },
    title: "Minha parte favorita da vida é",
    titleAccent: "ter você nela.",
    paragraphs: [
      "Tem gente que chega devagar e, quando a gente percebe, já virou casa. Foi assim com você.",
      "Desde que você apareceu, os meus dias ficaram mais leves. As conversas bobas viraram as minhas preferidas, os planos ganharam outro sentido e até a rotina ficou mais bonita, porque agora ela tem você.",
      "Eu gosto do seu jeito de rir, do seu jeito de me olhar, do jeito que qualquer lugar fica bom quando você está do meu lado.",
      "Não sei explicar direito, mas sei sentir: estar com você é o meu lugar preferido no mundo.",
    ],
    counterLabel: "Juntos há",
  },

  gallery: {
    title: "Pequenos pedaços",
    titleAccent: "de nós",
    subtitle: "Alguns dos meus lugares favoritos no mundo. Todos têm uma coisa em comum: você.",
    photos: [
      { src: foto01, alt: "Selfie nossa deitados na areia da praia", caption: "Nosso cantinho na areia" },
      { src: foto02, alt: "Nós dois sentados sob um guarda-sol de palha", caption: "Sombra de palha, vento no cabelo" },
      { src: foto03, alt: "Nós dois com camisas do Círio de Nazaré", caption: "Lado a lado, na fé e na vida" },
      { src: foto04, alt: "Selfie nossa à noite em um bar", caption: "Noites simples que viram as melhores" },
      { src: foto05, alt: "Nós dois nos beijando na praia", caption: "O beijo que o vento testemunhou" },
      { src: foto06, alt: "Selfie em uma varanda de madeira com o rio ao fundo", caption: "A vista era linda. Você, mais." },
      { src: foto07, alt: "Foto no espelho da academia, abraçados", caption: "Até no treino, minha melhor dupla" },
      { src: foto08, alt: "Selfie de rosto colado em uma varanda", caption: "Aquele biquinho que eu amo" },
      { src: foto09, alt: "Selfie nossa em frente a uma parede de tijolos", caption: "Batom vermelho, coração acelerado" },
    ],
  },

  reasons: {
    title: "Motivos pelos quais",
    titleAccent: "eu amo você",
    intro: "Eu poderia escrever um livro inteiro. Por enquanto, começo por estes.",
    items: [
      "Pelo seu jeito de me fazer sorrir.",
      "Pela sua companhia, até nos momentos mais simples.",
      "Pelo carinho que você me transmite.",
      "Pela pessoa incrível que você é.",
      "Por fazer meus dias terem mais sentido.",
      "Porque até os momentos comuns se tornam especiais ao seu lado.",
      "Pelo seu abraço, que é o meu lugar favorito.",
      "Por você ser exatamente quem você é.",
    ],
    ending: "E mais um milhão de motivos que não cabem aqui, mas cabem inteiros em mim.",
  },

  music: {
    title: "Vem pra Minha Vida",
    artist: "Henrique & Juliano",
    note: "Toda vez que ela toca, é em você que eu penso.",
    provider: "youtube",
    youtubeVideoId: "x51uNdG9dEM",
    startSeconds: 0,
    audioSrc: "",
  },

  letter: {
    title: "Algumas coisas merecem ser ditas...",
    dateline: "Dezembro de 2026",
    greeting: "Meu amor,",
    paragraphs: [
      "Talvez eu não consiga encontrar sempre as palavras perfeitas para explicar o quanto você é importante para mim. Mas queria que você soubesse que sou muito feliz por ter você na minha vida.",
      "Cada momento ao seu lado tem um significado especial. São os pequenos detalhes, os sorrisos, as conversas e até as coisas mais simples que fazem tudo valer a pena.",
      "Quero continuar construindo histórias com você, colecionando momentos e encontrando novos motivos para agradecer por ter você comigo.",
    ],
    closing: "Eu te amo, Lorena! ❤️",
    signature: "Seu, Luiz Gustavo",
  },

  closing: {
    photo: {
      src: encerramento,
      alt: "Nós dois abraçados em uma ponte de madeira, entre palmeiras e uma piscina natural",
      position: "50% 58%",
    },
    quote: "Se eu pudesse escolher novamente, escolheria você. Em todas as versões da minha vida.",
    dedication: "Com todo o meu amor, para você. ❤️",
    finale: "e todos os dias depois",
  },
};
