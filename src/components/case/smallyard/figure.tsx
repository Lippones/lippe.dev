import type { ReactNode } from "react";

import { smallyardFonts } from "./fonts";

/**
 * Moldura das ilustrações do Smallyard: a mesma borda e o mesmo canto do
 * `Shot`, com as fontes do produto valendo só aqui dentro. A cena preenche a
 * moldura (`data-ss-fill`) e a legenda fica para leitor de tela.
 */
export function Figure({
  label,
  id,
  children,
}: {
  label: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      role="img"
      aria-label={label}
      data-ss-fill=""
      className={`${smallyardFonts} overflow-hidden rounded-lg border border-[#2C2C2C] bg-[#1238cf]`}
    >
      {children}
    </div>
  );
}
