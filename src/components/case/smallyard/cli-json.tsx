"use client";

import { Stage } from "@/components/stageshow/kit/stage";
import { Window } from "@/components/stageshow/kit/window";

import "./look.css";
import "./cli-json.css";

// O contrato da CLI com o agente, parado: um deploy que falhou com `--json`.
// O `code` é estável, o `hint` diz o que fazer e a saída do processo é
// diferente de zero. As frases são as da CLI e da landing do produto.

const K = ({ children }: { children: string }) => (
  <span className="cj-key">&quot;{children}&quot;</span>
);

export function CliJson() {
  return (
    <Stage
      width={720}
      height={384}
      compact={{ below: 560, width: 358, height: 388 }}
      fidelity="realistic"
      fill
      className="sy cj"
    >
      {() => (
        <>
          <div className="sy-grass sy-grass--back" />
          <Window
            chrome="terminal"
            lights="grey"
            title="relatorio-vendas — zsh"
            className="cj-term"
          >
            <div className="sy-term cj-out">
              <div className="sy-line">
                <span className="sy-prompt">$</span> smallyard deploy --json
              </div>
              <div className="cj-json">
                <div className="sy-line">{"{"}</div>
                <div className="sy-line cj-1">
                  <K>error</K>: {"{"}
                </div>
                <div className="sy-line cj-2">
                  <K>code</K>:{" "}
                  <span className="cj-code">&quot;migration_failed&quot;</span>,
                </div>
                <div className="sy-line cj-2">
                  <K>message</K>:{" "}
                  <span className="cj-text">
                    &quot;Uma migration do banco falhou e a versão não foi
                    publicada.&quot;
                  </span>
                  ,
                </div>
                <div className="sy-line cj-2">
                  <K>hint</K>:{" "}
                  <span className="cj-hint">
                    &quot;Corrija o SQL e publique de novo. A versão no ar não
                    mudou.&quot;
                  </span>
                </div>
                <div className="sy-line cj-1">{"}"}</div>
                <div className="sy-line">{"}"}</div>
              </div>
              <div className="cj-exit">
                <div className="sy-line">
                  <span className="sy-prompt">$</span> echo $?
                </div>
                <div className="sy-line">1</div>
              </div>
            </div>
          </Window>
          <div className="sy-grass sy-grass--front" />
        </>
      )}
    </Stage>
  );
}
