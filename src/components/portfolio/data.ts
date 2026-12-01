export type Project = {
  num: string;
  name: string;
  href: string;
  external: boolean;
  stack: string;
  blurb: { pt: string; en: string };
  peek: { pt: string; en: string };
  /** Mídia da prévia no hover. Sem ela, a prévia mostra só o rótulo. */
  peekMedia?: { video: string; poster: string };
};

export const PROJECTS: readonly Project[] = [
  {
    num: "02",
    name: "Track Tidy",
    href: "/case/track-tidy",
    external: false,
    stack: "Next · Nest · LLM",
    blurb: {
      pt: "Projeto pessoal: descreva a playlist que quer e a IA separa suas músicas do Spotify.",
      en: "Personal project: describe the playlist you want and AI sorts your Spotify library.",
    },
    peek: { pt: "caso de estudo", en: "case study" },
  },
  {
    num: "03",
    name: "Play Pare",
    href: "/case/play-pare",
    external: false,
    stack: "Next · Node · 18+",
    blurb: {
      pt: "Plataforma de conteúdo adulto: discrição, pagamento e moderação como requisitos de engenharia.",
      en: "Adult content platform: discretion, payments and moderation as engineering requirements.",
    },
    peek: { pt: "caso de estudo", en: "case study" },
  },
  {
    num: "04",
    name: "Nouli",
    href: "/case/nouli",
    external: false,
    stack: "Expo · pdf.js · TS",
    blurb: {
      pt: "Projeto pessoal: leitor iOS que transforma PDF em texto de livro, tudo no aparelho.",
      en: "Personal project: an iOS reader that turns PDFs into book text, all on the device.",
    },
    peek: { pt: "caso de estudo", en: "case study" },
    peekMedia: {
      video: "/videos/nouli/logo-loop.mp4",
      poster: "/videos/nouli/logo-loop-poster.webp",
    },
  },
  {
    num: "05",
    name: "Smallyard",
    href: "/case/smallyard",
    external: false,
    stack: "Workers · Hono · TS",
    blurb: {
      pt: "Produto próprio: o agente de IA publica a ferramenta interna e ela já sai com login, permissões e cofre de segredos.",
      en: "Own product: the AI agent ships the internal tool and it comes with login, permissions and a secrets vault.",
    },
    peek: { pt: "caso de estudo", en: "case study" },
    peekMedia: {
      video: "/videos/smallyard/assinatura-loop.mp4",
      poster: "/videos/smallyard/assinatura-loop-poster.webp",
    },
  },
] as const;

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Lippones" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/filipe-vieira-dev/",
  },
  { label: "X", href: "https://twitter.com/Filipe64285" },
] as const;

export const EMAIL = "filipe68ft@hotmail.com";
