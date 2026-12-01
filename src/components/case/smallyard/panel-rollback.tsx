"use client";

import type { Act } from "@/components/stageshow/kit/act";
import { Badge } from "@/components/stageshow/kit/controls/Badge";
import { Button } from "@/components/stageshow/kit/controls/Button";
import { Collapse } from "@/components/stageshow/kit/motion/Collapse";
import { Popover } from "@/components/stageshow/kit/motion/Popover";
import { Roll } from "@/components/stageshow/kit/motion/Roll";
import { States } from "@/components/stageshow/kit/motion/States";
import { Toast } from "@/components/stageshow/kit/parts/Toast";
import { Stage } from "@/components/stageshow/kit/stage";
import { Bar, Window } from "@/components/stageshow/kit/window";

import { SyIcon } from "./icons";
import "./look.css";
import "./panel-rollback.css";

// Voltar versão no painel. Batidas: o cursor pede a volta para a v6; o painel
// diz antes o que não volta (o banco); confirmada, a v8 nasce no topo com o
// conteúdo da v6 e a v7 continua na lista. Toca uma vez; o quadro final fica.
//
// As frases são as do catálogo do painel (apps/web, pt-BR).

const APP = "relatorio-vendas";

type S = {
  dialog: boolean;
  rolled: boolean;
  toast: boolean;
};

const initial: S = { dialog: false, rolled: false, toast: false };
const poster: S = { dialog: false, rolled: true, toast: true };

const REST = { wide: { x: 452, y: 262 }, compact: { x: 262, y: 218 } };

async function script(a: Act<S>) {
  await a.wait(900);
  a.mark("ask");
  await a.move({ at: "back6", x: 0.5, y: 0.86 });
  await a.wait(260);
  await a.click();
  await a.set({ dialog: true });
  await a.wait(1300);
  a.mark("confirm");
  await a.move({ at: "confirm", x: 0.5, y: 0.88 });
  await a.wait(320);
  await a.click();
  await a.set({ dialog: false });
  await a.wait(380);
  a.mark("rolled");
  await a.set({ rolled: true });
  await a.wait(700);
  await a.set({ toast: true });
  await a.move("rest");
  await a.wait(2600);
}

function Version({
  version,
  when,
  by,
  live,
  target,
}: {
  version: number;
  when: string;
  by: string;
  live: boolean;
  target?: string;
}) {
  return (
    <div className="pr-row">
      <span className="pr-ver sy-mono">v{version}</span>
      <div className="pr-what">
        <div className="pr-when">{when}</div>
        <div className="pr-by">{by}</div>
      </div>
      <States
        align="end"
        value={live ? "live" : "back"}
        states={{
          live: (
            <Badge className="sy-tag" dot data-live="">
              No ar
            </Badge>
          ),
          back: (
            <Button size="small" data-target={target} data-cursor="pointer">
              Voltar para a v{version}
            </Button>
          ),
        }}
      />
    </div>
  );
}

export function PanelRollback() {
  return (
    <Stage
      width={720}
      height={512}
      compact={{ below: 560, width: 358, height: 476 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      fidelity="realistic"
      cursor={{ at: REST }}
      fill
      className="sy pr"
    >
      {(s, _rect, layout) => (
        <>
          <div className="sy-grass sy-grass--back" />

          <Window
            url={
              layout === "compact"
                ? "painel.smallyard.cloud"
                : `painel.smallyard.cloud/apps/${APP}`
            }
            className="pr-window"
          >
            <div className="pr-page">
              <div className="pr-hero">
                <div className="pr-hero-head">
                  <span className="sy-title pr-name">{APP}</span>
                  <Badge className="pr-live" dot>
                    <Roll>{s.rolled ? "v8 · no ar" : "v7 · no ar"}</Roll>
                  </Badge>
                </div>
                <div className="sy-address">
                  <span className="sy-dot" />
                  <span>
                    <b>{APP}</b>.smallyard.cloud
                  </span>
                </div>
              </div>

              <div className="pr-tabs sy-mono">
                <span data-active="">Visão geral</span>
                <span>Compartilhar</span>
              </div>

              <div className="sy-title pr-heading">Versões</div>
              <p className="pr-desc">
                Voltar não apaga nada: cria uma versão nova com o conteúdo da
                antiga.
              </p>

              <div className="pr-list">
                <Collapse open={s.rolled} reveal="drop">
                  <Version
                    version={8}
                    when="agora há pouco"
                    by="igual à v6"
                    live
                  />
                </Collapse>
                <Version
                  version={7}
                  when="hoje, 09:12"
                  by="você, pela CLI"
                  live={!s.rolled}
                />
                <Version
                  version={6}
                  when="ontem, 17:05"
                  by="você, pelo agente (MCP)"
                  live={false}
                  target="back6"
                />
                <div className="pr-row" data-filler="">
                  <Bar w={18} h={7} r={0} tone={4} />
                  <div className="pr-what">
                    <Bar w={72} h={7} r={0} tone={4} />
                    <Bar w={124} h={6} r={0} tone={3} />
                  </div>
                  <Bar w={104} h={24} r={0} tone={2} />
                </div>
              </div>
            </div>
            <div className="pr-scrim" data-on={s.dialog || undefined} />
          </Window>

          <Popover show={s.dialog} origin="center" className="pr-dialog">
            <div className="sy-title pr-dialog-title">
              Voltar para a versão 6?
            </div>
            <p className="pr-dialog-text">
              O app passa a servir o conteúdo da versão 6, publicado como versão
              8. O endereço não muda.
            </p>
            <div className="pr-note">
              <SyIcon name="alert" size={14} />
              <span>O banco não volta.</span>
            </div>
            <div className="pr-actions">
              <Button>Cancelar</Button>
              <Button
                variant="primary"
                data-target="confirm"
                data-cursor="pointer"
              >
                Voltar para a versão 6
              </Button>
            </div>
          </Popover>

          <Toast
            show={s.toast}
            className="pr-toast"
            icon={<SyIcon name="check" size={14} />}
          >
            <span className="pr-toast-lines">
              <b>Voltou para a versão 6</b>
              <span>{APP} agora está na versão 8.</span>
            </span>
          </Toast>

          <span
            data-target="rest"
            className="pr-rest"
            style={{ left: REST[layout].x, top: REST[layout].y }}
          />

          <div className="sy-grass sy-grass--front" />
        </>
      )}
    </Stage>
  );
}
