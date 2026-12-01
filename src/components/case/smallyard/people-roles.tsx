"use client";

import type { Act } from "@/components/stageshow/kit/act";
import { Badge } from "@/components/stageshow/kit/controls/Badge";
import { Button } from "@/components/stageshow/kit/controls/Button";
import { Field } from "@/components/stageshow/kit/controls/Field";
import { Collapse } from "@/components/stageshow/kit/motion/Collapse";
import { Popover } from "@/components/stageshow/kit/motion/Popover";
import { Roll } from "@/components/stageshow/kit/motion/Roll";
import { Avatar } from "@/components/stageshow/kit/parts/Avatar";
import { Menu } from "@/components/stageshow/kit/parts/Menu";
import { Stage } from "@/components/stageshow/kit/stage";
import { Window } from "@/components/stageshow/kit/window";

import { SyIcon, type SyIconName } from "./icons";
import "./look.css";
import "./people-roles.css";

// Pessoas e papéis do workspace. Batidas: o e-mail é digitado; o menu de papel
// abre e mostra o que cada um pode; com Editor escolhido, Convidar põe a
// pessoa na lista, ainda sem ter entrado, e a conta de pessoas sobe. Toca uma
// vez; o quadro final fica.
//
// As frases são as do catálogo do painel (apps/web, pt-BR).

const EMAIL = "bia@empresa.com";

const ROLES = [
  {
    name: "Editor",
    text: "Cria apps e publica em todos os apps do workspace.",
  },
  { name: "Leitor", text: "Abre os apps do workspace, sem publicar." },
];

const TONE = {
  caio: { background: "#dacff2", color: "#0c0e0b" },
  bia: { background: "#bfe1df", color: "#0c0e0b" },
} as const;

type S = {
  email: string;
  typing: boolean;
  menu: boolean;
  role: string;
  added: boolean;
};

const initial: S = {
  email: "",
  typing: false,
  menu: false,
  role: "Leitor",
  added: false,
};

const poster: S = { ...initial, role: "Editor", added: true };

const REST = { wide: { x: 560, y: 118 }, compact: { x: 290, y: 150 } };

async function script(a: Act<S>) {
  await a.wait(800);
  a.mark("type");
  await a.click({ at: "field", x: 0.5, y: 0.5 });
  await a.set({ typing: true });
  await a.type("email", EMAIL, { interval: 55 });
  await a.set({ typing: false });
  await a.wait(450);

  a.mark("role");
  await a.click({ at: "role", x: 0.3, y: 0.82 });
  await a.set({ menu: true });
  await a.wait(900);
  await a.move({ at: "role-0", x: 0.95, y: 0.82 });
  await a.wait(420);
  await a.click();
  await a.set({ role: "Editor" });
  await a.set({ menu: false });
  await a.wait(550);

  a.mark("invite");
  await a.click({ at: "invite", x: 0.5, y: 0.86 });
  await a.set({ added: true });
  await a.wait(380);
  await a.set({ email: "" });
  await a.move("rest");
  await a.wait(2600);
}

function NavItem({
  icon,
  label,
  active,
}: {
  icon: SyIconName;
  label: string;
  active?: boolean;
}) {
  return (
    <div className="sy-nav-item" data-active={active || undefined}>
      <SyIcon name={icon} size={14} />
      <span>{label}</span>
    </div>
  );
}

function Person({
  initial: letter,
  email,
  you,
  role,
  fixed,
  since,
  pending,
  tone,
}: {
  initial: string;
  email: string;
  you?: boolean;
  role: string;
  fixed?: boolean;
  since?: string;
  pending?: boolean;
  tone?: { background: string; color: string };
}) {
  return (
    <div className="pp-row">
      <Avatar
        name={letter}
        size={24}
        tone="ink"
        className={tone ? undefined : "sy-me"}
        style={tone}
      />
      <div className="pp-who">
        <span className="pp-email">{email}</span>
        {you ? <span className="pp-you">(você)</span> : null}
        {pending ? (
          <span className="pp-you pp-pending">Ainda não entrou</span>
        ) : null}
      </div>
      <div className="pp-role">
        {fixed ? (
          <span className="pp-fixed">{role}</span>
        ) : (
          <Button size="small" trailingIcon={<SyIcon name="chevron" size={12} />}>
            {role}
          </Button>
        )}
      </div>
      <div className="pp-since">
        {pending ? (
          <Badge className="sy-tag">Ainda não entrou</Badge>
        ) : (
          since
        )}
      </div>
    </div>
  );
}

export function PeopleRoles() {
  return (
    <Stage
      width={720}
      height={484}
      compact={{ below: 560, width: 358, height: 516 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      fidelity="realistic"
      cursor={{ at: REST }}
      fill
      className="sy pp"
    >
      {(s, rect, layout) => {
        const compact = layout === "compact";
        const role = rect("role");
        const width = compact ? 264 : 286;
        const menu = {
          left: role.x + (compact ? 0 : role.width - width),
          top: role.y + role.height + 4,
          width,
        };
        const switcher = (
          <div className="sy-switch">
            <span className="sy-mark">A</span>
            <span className="sy-switch-text">
              <span className="sy-switch-name">Acme</span>
              <span className="sy-switch-role">Dono · Pro</span>
            </span>
            <SyIcon name="updown" size={13} />
          </div>
        );
        return (
          <>
            <div className="sy-grass sy-grass--back" />

            <Window
              url={
                compact
                  ? "painel.smallyard.cloud"
                  : "painel.smallyard.cloud/w/acme/pessoas"
              }
              className="pp-window"
            >
              <div className="sy-panel">
                {compact ? null : (
                  <aside className="sy-rail">
                    <span className="sy-wordmark">smallyard</span>
                    {switcher}
                    <div className="pp-group">
                      <span className="sy-eyebrow">Publicar</span>
                      <NavItem icon="apps" label="Apps" />
                    </div>
                    <div className="pp-group">
                      <span className="sy-eyebrow">Workspace</span>
                      <NavItem icon="people" label="Pessoas" active />
                      <NavItem icon="card" label="Cobrança" />
                      <NavItem icon="settings" label="Configurações" />
                    </div>
                    <div className="pp-group">
                      <span className="sy-eyebrow">Comigo</span>
                      <NavItem icon="shared" label="Compartilhados" />
                    </div>
                  </aside>
                )}
                <div className="sy-sheet pp-sheet">
                  {compact ? switcher : null}
                  <div className="sy-title pp-heading">Pessoas de Acme</div>
                  <div className="pp-sub">
                    <Roll>{s.added ? "3" : "2"}</Roll> de 10 pessoas no plano
                    Pro.
                  </div>

                  <div className="pp-invite">
                    <span className="sy-eyebrow pp-label">
                      Convidar pessoas
                    </span>
                    <Field
                      className="pp-field"
                      value={s.email}
                      placeholder="nome@empresa.com"
                      focused={s.typing}
                      box={{ "data-target": "field" }}
                    />
                    <Button
                      className="pp-pick"
                      size="large"
                      trailingIcon={<SyIcon name="chevron" size={12} />}
                      data-target="role"
                      data-cursor="pointer"
                      data-open={s.menu || undefined}
                    >
                      {s.role}
                    </Button>
                    <Button
                      className="pp-send"
                      size="large"
                      variant="primary"
                      data-target="invite"
                      data-cursor="pointer"
                    >
                      Convidar
                    </Button>
                  </div>

                  <div className="pp-list">
                    <div className="pp-head sy-eyebrow">
                      <span>Pessoa</span>
                      <span>Papel</span>
                      <span>Desde</span>
                    </div>
                    <Person
                      initial="L"
                      email="lia@empresa.com"
                      you
                      role="Dono"
                      fixed
                      since="12 nov"
                    />
                    <Person
                      initial="C"
                      email="caio@empresa.com"
                      role="Editor"
                      since="21 nov"
                      tone={TONE.caio}
                    />
                    <Collapse open={s.added} reveal="drop">
                      <Person
                        initial="B"
                        email={EMAIL}
                        role="Editor"
                        pending
                        tone={TONE.bia}
                      />
                    </Collapse>
                  </div>
                </div>
              </div>
            </Window>

            <Popover
              show={s.menu}
              origin={compact ? "top left" : "top right"}
              className="pp-menu"
              style={menu}
            >
              <Menu
                targets={["role-0", "role-1"]}
                value={s.role === "Editor" ? 0 : 1}
                items={ROLES.map((item) => (
                  <span key={item.name} className="pp-option">
                    <b>{item.name}</b>
                    <span>{item.text}</span>
                  </span>
                ))}
              />
            </Popover>

            <span
              data-target="rest"
              className="pp-rest"
              style={{ left: REST[layout].x, top: REST[layout].y }}
            />

            <div className="sy-grass sy-grass--front" />
          </>
        );
      }}
    </Stage>
  );
}
