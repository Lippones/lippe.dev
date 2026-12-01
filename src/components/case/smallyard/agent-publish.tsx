"use client";

import type { Act } from "@/components/stageshow/kit/act";
import { Badge } from "@/components/stageshow/kit/controls/Badge";
import { Collapse } from "@/components/stageshow/kit/motion/Collapse";
import { Roll } from "@/components/stageshow/kit/motion/Roll";
import { Avatar } from "@/components/stageshow/kit/parts/Avatar";
import { Stage } from "@/components/stageshow/kit/stage";
import { Bar, Caret, Window } from "@/components/stageshow/kit/window";

import { SyIcon } from "./icons";
import "./look.css";
import "./agent-publish.css";

// O agente publica pela CLI e a ficha do app aparece no painel, no workspace
// do time. Batidas: o pedido é digitado; o deploy roda linha a linha; sai o
// endereço, com o workspace em que publicou; a ficha desce na lista do painel;
// o segundo pedido compartilha e a ficha ganha uma pessoa. Toca uma vez; o
// quadro final é o que fica.
//
// As linhas da CLI são as do produto (packages/cli, pt-BR), e as frases do
// painel são as do catálogo dele.

const APP = "relatorio-vendas";
const ASK = "publica isso pro time de vendas";
const ASK_SHARE = "compartilha com a ana@empresa.com";
const EMAIL = "ana@empresa.com";

/** Os tons de pessoa do produto: cada avatar de inicial tem o seu. */
const PERSON = {
  ana: { background: "#f2cdb9", color: "#0c0e0b" },
  caio: { background: "#dacff2", color: "#0c0e0b" },
} as const;

type S = {
  ask: string;
  /** 0 nada, 1 comando, 2 empacotando, 3 enviando, 4 publicado */
  deploy: number;
  card: boolean;
  second: boolean;
  askShare: string;
  /** 0 nada, 1 comando, 2 compartilhado */
  share: number;
  shared: boolean;
  done: boolean;
};

const initial: S = {
  ask: "",
  deploy: 0,
  card: false,
  second: false,
  askShare: "",
  share: 0,
  shared: false,
  done: false,
};

const poster: S = {
  ask: ASK,
  deploy: 4,
  card: true,
  second: true,
  askShare: ASK_SHARE,
  share: 2,
  shared: true,
  done: true,
};

async function script(a: Act<S>) {
  await a.wait(700);
  a.mark("ask");
  await a.type("ask", ASK, { interval: 34 });
  await a.wait(380);
  a.mark("deploy");
  await a.set({ deploy: 1 });
  await a.wait(520);
  await a.set({ deploy: 2 });
  await a.wait(640);
  await a.set({ deploy: 3 });
  await a.wait(760);
  a.mark("published");
  await a.set({ deploy: 4 });
  await a.wait(260);
  await a.set({ card: true });

  // No celular a cena fecha aqui: o terminal e a ficha contam a história.
  if (a.layout === "compact") {
    await a.wait(2600);
    return;
  }

  await a.wait(1500);
  await a.set({ second: true });
  await a.wait(420);
  a.mark("share");
  await a.type("askShare", ASK_SHARE, { interval: 34 });
  await a.wait(380);
  await a.set({ share: 1 });
  await a.wait(720);
  await a.set({ share: 2, shared: true });
  await a.wait(900);
  await a.set({ done: true });
  await a.wait(2000);
}

function AppCard({
  name,
  tag,
  live,
  owner,
  people,
  published,
  joined,
  lead = "L",
}: {
  name: string;
  tag: string;
  live?: boolean;
  owner: string;
  people: string;
  published: string;
  joined?: boolean;
  lead?: string;
}) {
  return (
    <div className="sy-card">
      <div className="sy-card-head">
        <span className="sy-title sy-card-name">{name}</span>
        <Badge className="sy-tag" dot={live} data-live={live || undefined}>
          {tag}
        </Badge>
      </div>
      <div className="sy-card-owner">{owner}</div>
      <div className="sy-address">
        <span className="sy-dot" />
        <span>
          <b>{name}</b>.smallyard.cloud
        </span>
        <span className="sy-address-copy">
          <SyIcon name="copy" size={13} />
        </span>
      </div>
      <div className="sy-card-foot">
        <span className="sy-pile">
          <Avatar
            name={lead}
            size={18}
            tone="ink"
            className={lead === "L" ? "sy-me" : undefined}
            style={lead === "L" ? undefined : PERSON.caio}
          />
          <span className="sy-joined" data-on={joined || undefined}>
            <Avatar
              name="A"
              size={18}
              tone="ink"
              className="sy-ana"
              style={PERSON.ana}
            />
          </span>
        </span>
        <Roll className="sy-card-people">{people}</Roll>
        <span className="sy-card-when">{published}</span>
      </div>
    </div>
  );
}

function FillerCard({ widths }: { widths: [number, number, number] }) {
  return (
    <div className="sy-card" data-filler="">
      <div className="sy-card-head">
        <Bar w={widths[0]} h={12} r={0} tone={4} />
      </div>
      <Bar w={widths[1]} h={6} r={0} tone={3} className="sy-card-owner-bar" />
      <div className="sy-address">
        <span className="sy-dot" />
        <Bar w={widths[2]} h={6} r={0} tone={4} />
      </div>
      <div className="sy-card-foot">
        <Avatar size={18} plain />
        <Bar w={46} h={6} r={0} tone={3} />
      </div>
    </div>
  );
}

function Terminal({ s, compact }: { s: S; compact: boolean }) {
  const typingFirst = s.deploy === 0;
  const typingSecond = s.second && s.share === 0;
  return (
    <Window
      chrome="terminal"
      lights="grey"
      title={`${APP} — zsh`}
      className="ap-term"
    >
      <div className="sy-term" data-snap="">
        <div className="sy-turn">
          <span className="sy-who">você</span>
          <div className="sy-lines">
            <div className="sy-line sy-said">
              {s.ask}
              {typingFirst ? <Caret still={s.ask.length > 0} /> : null}
            </div>
          </div>
        </div>

        {s.deploy >= 1 ? (
          <div className="sy-turn">
            <span className="sy-who">agente</span>
            <div className="sy-lines">
              <div className="sy-line">
                <span className="sy-prompt">$</span> npx smallyard deploy
              </div>
              {s.deploy >= 2 ? (
                <div className="sy-line" data-dim="">
                  Empacotando src/worker.ts...
                </div>
              ) : null}
              {s.deploy >= 3 ? (
                <div className="sy-line" data-dim="">
                  Enviando 14 arquivos...
                </div>
              ) : null}
              {s.deploy >= 4 ? (
                <div className="sy-line">
                  Publicado em acme (Acme):{" "}
                  <span className="sy-url">
                    https://{APP}.smallyard.cloud
                  </span>{" "}
                  (versão 1)
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {!compact && s.second ? (
          <div className="sy-turn">
            <span className="sy-who">você</span>
            <div className="sy-lines">
              <div className="sy-line sy-said">
                {s.askShare}
                {typingSecond ? (
                  <Caret still={s.askShare.length > 0} />
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {!compact && s.share >= 1 ? (
          <div className="sy-turn">
            <span className="sy-who">agente</span>
            <div className="sy-lines">
              <div className="sy-line">
                <span className="sy-prompt">$</span> npx smallyard share {APP}{" "}
                {EMAIL}
              </div>
              {s.share >= 2 ? (
                <div className="sy-line">
                  Compartilhado com {EMAIL} (leitor). A pessoa recebeu o link
                  por e-mail.
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {!compact && s.done ? (
          <div className="sy-turn">
            <span className="sy-who">você</span>
            <div className="sy-lines">
              <div className="sy-line">
                <Caret />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </Window>
  );
}

export function AgentPublish() {
  return (
    <Stage
      width={1120}
      height={600}
      compact={{ below: 720, width: 358, height: 430 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      fidelity="realistic"
      fill
      className="sy ap"
    >
      {(s, _rect, layout) => {
        const compact = layout === "compact";
        const newCard = (
          <AppCard
            name={APP}
            tag="v1 · mais recente"
            live
            owner="você é o dono"
            people={s.shared ? "você + 1" : "só você"}
            published="publicado agora"
            joined={s.shared}
          />
        );
        return (
          <>
            <div className="sy-grass sy-grass--back" />

            {compact ? null : (
              <Window
                url="painel.smallyard.cloud/w/acme/apps"
                className="ap-panel"
              >
                <div className="sy-panel">
                  <aside className="sy-rail">
                    <span className="sy-wordmark">smallyard</span>
                    <div className="sy-switch">
                      <span className="sy-mark">A</span>
                      <span className="sy-switch-text">
                        <span className="sy-switch-name">Acme</span>
                        <span className="sy-switch-role">Dono · Pro</span>
                      </span>
                      <SyIcon name="updown" size={13} />
                    </div>
                  </aside>
                  <div className="sy-sheet ap-sheet">
                    <div className="sy-title ap-heading">Apps de Acme</div>
                    <div className="ap-cards">
                      <div className="ap-col">
                        <Collapse open={s.card} reveal="drop">
                          <div className="ap-slot">{newCard}</div>
                        </Collapse>
                        <AppCard
                          name="escala-plantao"
                          tag="v7"
                          owner="você é o dono"
                          people="você + 5"
                          published="publicado ontem"
                        />
                        <AppCard
                          name="conciliacao-pix"
                          tag="v12"
                          owner="de caio@empresa.com · você edita"
                          people="dono + 4"
                          published="publicado 21 nov"
                          lead="C"
                        />
                        <FillerCard widths={[96, 74, 150]} />
                      </div>
                      <div className="ap-col">
                        <FillerCard widths={[112, 70, 138]} />
                        <FillerCard widths={[84, 92, 156]} />
                        <FillerCard widths={[104, 64, 128]} />
                        <FillerCard widths={[90, 80, 146]} />
                      </div>
                    </div>
                  </div>
                </div>
              </Window>
            )}

            <Terminal s={s} compact={compact} />

            {compact ? (
              <div className="ap-float" data-on={s.card || undefined}>
                {newCard}
              </div>
            ) : null}

            <div className="sy-grass sy-grass--front" />
          </>
        );
      }}
    </Stage>
  );
}
