import {
  Atkinson_Hyperlegible_Mono,
  Funnel_Display,
  Funnel_Sans,
} from "next/font/google";

/**
 * As três famílias do Smallyard, só para as ilustrações do case: o resto da
 * página segue em Inter. Entram como variáveis CSS, lidas em `look.css`. Sem
 * preload: as ilustrações ficam abaixo da dobra e não disputam com o vídeo.
 */
const display = Funnel_Display({
  variable: "--font-sy-display",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const sans = Funnel_Sans({
  variable: "--font-sy-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const mono = Atkinson_Hyperlegible_Mono({
  variable: "--font-sy-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  // O Next não tem as métricas desta família para gerar a fonte de reserva.
  adjustFontFallback: false,
});

export const smallyardFonts = `${display.variable} ${sans.variable} ${mono.variable}`;
