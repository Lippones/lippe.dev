import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CaseShell } from "@/components/case/case-shell";
import { CaseVideo } from "@/components/case/case-video";
import {
  IndexList,
  Meta,
  RuleHead,
  Shot,
  SplitSection,
  body,
  eyebrow,
  lede,
  sectionTitle,
} from "@/components/case/case-ui";
import { AgentPublish } from "@/components/case/smallyard/agent-publish";
import { CliJson } from "@/components/case/smallyard/cli-json";
import { Figure } from "@/components/case/smallyard/figure";
import { PanelRollback } from "@/components/case/smallyard/panel-rollback";
import { PeopleRoles } from "@/components/case/smallyard/people-roles";
import { T } from "@/components/portfolio/t";

const title = "Smallyard — Filipe Vieira";
const description =
  "Produto próprio: uma cloud para software pequeno. O agente de IA publica a ferramenta interna com um comando e ela já sai com login, permissões, cofre de segredos e inventário.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case/smallyard" },
  openGraph: { type: "article", url: "/case/smallyard", title, description },
};

/** Trecho de código no meio do texto: comando, cabeçalho, nome de arquivo. */
function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-[3px] bg-[#242424] px-[5px] py-px font-mono text-[0.9em] whitespace-nowrap text-[#D6D6D6]">
      {children}
    </code>
  );
}

const BUILT_IN = [
  {
    mark: "01",
    text: (
      <T
        pt="Login. Todo app fica atrás de login com a conta Google. O app não tem tela de login nem sessão."
        en="Login. Every app sits behind a Google sign-in. The app has no login screen and no session code."
      />
    ),
  },
  {
    mark: "02",
    text: (
      <T
        pt="Permissões. O workspace é a conta do time, e cada pessoa tem um papel nele: quem cuida de tudo, quem publica, quem só usa."
        en="Permissions. The workspace is the team's account, and each person has a role in it: who runs it, who ships, who only uses."
      />
    ),
  },
  {
    mark: "03",
    text: (
      <T
        pt="Cofre de segredos. A chave da API fica na plataforma, ligada a um host. O código faz o pedido sem credencial."
        en="Secrets vault. The API key stays on the platform, tied to one host. The code makes the request without a credential."
      />
    ),
  },
  {
    mark: "04",
    text: (
      <T
        pt="Inventário. Uma lista com o que você publicou e o que compartilharam com você, com dono, versão e último acesso."
        en="Inventory. One list with what you published and what others shared with you, with owner, version and last access."
      />
    ),
  },
];

const DONTS = [
  {
    mark: "01",
    text: (
      <T
        pt="Não apaga app: apagar é com você."
        en="Doesn't delete apps: deleting is up to you."
      />
    ),
  },
  {
    mark: "02",
    text: (
      <T
        pt="Não compartilha com e-mail que você não disse."
        en="Doesn't share with an email you didn't give."
      />
    ),
  },
  {
    mark: "03",
    text: (
      <T
        pt="Não dá papel de editor sem você pedir, porque editor publica código."
        en="Doesn't grant the editor role unless you ask, because an editor ships code."
      />
    ),
  },
  {
    mark: "04",
    text: (
      <T
        pt="Não pede, não lê e não escreve valor de segredo."
        en="Doesn't ask for, read or write a secret value."
      />
    ),
  },
  {
    mark: "05",
    text: (
      <T
        pt="Não tenta contornar o login nem um erro de permissão."
        en="Doesn't try to get around login or a permission error."
      />
    ),
  },
];

const ROLE_NAMES = [
  <T key="owner" pt="Dono" en="Owner" />,
  "Admin",
  "Editor",
  <T key="viewer" pt="Leitor" en="Viewer" />,
  <T key="billing" pt="Financeiro" en="Billing" />,
];

/** No celular a tabela vira lista: cada papel com a frase que o painel usa. */
const ROLE_NOTES = [
  <T
    key="owner"
    pt="Cuida de tudo, inclusive da cobrança."
    en="Runs everything, including billing."
  />,
  <T
    key="admin"
    pt="Cuida dos apps e das pessoas. Vê a cobrança."
    en="Handles the apps and the people. Sees billing."
  />,
  <T
    key="editor"
    pt="Cria apps e publica em todos os apps do workspace."
    en="Creates apps and publishes to every app in the workspace."
  />,
  <T
    key="viewer"
    pt="Abre os apps do workspace, sem publicar."
    en="Opens the workspace's apps, without publishing."
  />,
  <T
    key="billing"
    pt="Cuida do plano e da fatura. Não abre os apps."
    en="Handles the plan and the invoice. Doesn't open the apps."
  />,
];

/** Cada linha na ordem de ROLE_NAMES: pode, não pode, ou uma ressalva. */
const ROLES: { what: ReactNode; can: (boolean | ReactNode)[] }[] = [
  {
    what: <T pt="Abrir os apps do workspace" en="Open the workspace's apps" />,
    can: [true, true, true, true, false],
  },
  {
    what: <T pt="Criar app e publicar" en="Create apps and ship" />,
    can: [true, true, true, false, false],
  },
  {
    what: (
      <T pt="Segredos e hosts de saída" en="Secrets and egress hosts" />
    ),
    can: [
      true,
      true,
      <T key="own" pt="nos seus apps" en="in their own apps" />,
      false,
      false,
    ],
  },
  {
    what: (
      <T pt="Convidar pessoas e trocar papel" en="Invite people and change roles" />
    ),
    can: [true, true, false, false, false],
  },
  {
    what: <T pt="Assinar e trocar o plano" en="Subscribe and change the plan" />,
    can: [true, <T key="see" pt="só vê" en="view only" />, false, false, true],
  },
  {
    what: (
      <T pt="Transferir o workspace" en="Transfer the workspace" />
    ),
    can: [true, false, false, false, false],
  },
];

const PATH = [
  {
    name: <T pt="Navegador" en="Browser" />,
    text: (
      <T
        pt="A pessoa abre o link que recebeu."
        en="The person opens the link they got."
      />
    ),
  },
  {
    name: "Gate",
    text: (
      <T
        pt="Confere a sessão e a lista de acesso. Sem sessão, a pessoa vai para o login. Sem acesso, o código do app nem roda."
        en="Checks the session and the access list. No session, and the person goes to login. No access, and the app's code never runs."
      />
    ),
  },
  {
    name: <T pt="O app" en="The app" />,
    text: (
      <T
        pt="Recebe quem é a pessoa e o papel dela em cabeçalhos. Pode ter um banco SQLite só dele."
        en="Gets who the person is and their role in headers. It can have a SQLite database of its own."
      />
    ),
  },
  {
    name: <T pt="Saída" en="Egress" />,
    text: (
      <T
        pt="Põe a credencial do cofre no pedido e barra todo pedido HTTP para host fora da lista."
        en="Adds the vault credential to the request and blocks every outbound HTTP request to a host off the list."
      />
    ),
  },
  {
    name: <T pt="API externa" en="External API" />,
    text: (
      <T
        pt="Recebe o pedido já autenticado. O código do app não recebe a chave."
        en="Gets the request already authenticated. The app's code never receives the key."
      />
    ),
  },
];

const DETAILS = [
  {
    heading: <T pt="Um Worker por app" en="One Worker per app" />,
    text: (
      <T
        pt="Cada app é um Worker isolado dos outros, em modo não confiável e com cache próprio. Cada um fica no seu subdomínio, e a plataforma tira o Domain dos cookies que o app grava."
        en="Each app is a Worker isolated from the others, running in untrusted mode with its own cache. Each gets its own subdomain, and the platform strips Domain from the cookies the app sets."
      />
    ),
  },
  {
    heading: <T pt="Sessão de 15 minutos" en="A 15-minute session" />,
    text: (
      <T
        pt="A sessão de cada app é um token assinado que vale 15 minutos. Na renovação a plataforma confere o acesso de novo, e é aí que entram o papel no workspace e os convites. O caminho quente não consulta banco, e um acesso retirado deixa de valer em até 15 minutos."
        en="Each app's session is a signed token valid for 15 minutes. On renewal the platform checks access again, and that's where the workspace role and the invites come in. The hot path never hits a database, and a removed access stops working within 15 minutes."
      />
    ),
  },
  {
    heading: (
      <T pt="Identidade que não se falsifica" en="Identity that can't be faked" />
    ),
    text: (
      <T
        pt="O app lê quem é a pessoa em cabeçalhos X-Smallyard. Um cabeçalho com esse prefixo que chega de fora é apagado antes de a plataforma pôr os de verdade."
        en="The app reads who the person is from X-Smallyard headers. A header with that prefix arriving from outside is erased before the platform sets the real ones."
      />
    ),
  },
  {
    heading: <T pt="A chave não chega ao app" en="The key never reaches the app" />,
    text: (
      <T
        pt="Os segredos ficam cifrados com AES-256-GCM e entram no pedido só na saída, para o host a que estão ligados. Nenhum comando devolve o valor, e host fora da lista recebe 403."
        en="Secrets are encrypted with AES-256-GCM and join the request only at egress, for the host they are tied to. No command returns the value, and a host off the list gets a 403."
      />
    ),
  },
  {
    heading: (
      <T pt="Migration antes do código" en="Migrations before code" />
    ),
    text: (
      <T
        pt="O banco de cada app é um SQLite em D1. O deploy aplica as migrations pendentes antes de trocar o código. Se uma falha, a versão no ar continua, e migration que apaga dado é recusada sem uma flag explícita."
        en="Each app's database is a SQLite on D1. Deploy applies pending migrations before swapping the code. If one fails, the live version stays, and a migration that deletes data is refused without an explicit flag."
      />
    ),
  },
  {
    heading: <T pt="Dois bancos, dois trabalhos" en="Two databases, two jobs" />,
    text: (
      <T
        pt="O banco da plataforma é Postgres, acessado pelos Workers via Hyperdrive com Drizzle. Os contratos em Zod são os mesmos na API, na CLI e no painel, porque tudo é TypeScript."
        en="The platform's database is Postgres, reached from Workers through Hyperdrive with Drizzle. The Zod contracts are the same in the API, the CLI and the panel, because it's TypeScript end to end."
      />
    ),
  },
  {
    heading: (
      <T pt="Um login para CLI e MCP" en="One login for CLI and MCP" />
    ),
    text: (
      <T
        pt="A CLI entra por fluxo de dispositivo: pede um código e você aprova no navegador. O servidor MCP local e o conector remoto usam a mesma sessão. O conector gerencia apps e acessos; publicar fica na CLI, que lê o disco."
        en="The CLI signs in through a device flow: it asks for a code and you approve it in the browser. The local MCP server and the remote connector use the same session. The connector manages apps and access; shipping stays in the CLI, which reads the disk."
      />
    ),
  },
  {
    heading: <T pt="Painel com CSP estrita" en="A strict CSP on the panel" />,
    text: (
      <T
        pt="O painel roda sem unsafe-inline e sem eval, com as fontes servidas pelo próprio build. A plataforma também recusa pedido que muda estado vindo de outra origem."
        en="The panel runs without unsafe-inline or eval, with fonts served from its own build. The platform also refuses state-changing requests coming from another origin."
      />
    ),
  },
];

const PALETTE = [
  { color: "#1A4AE8", pt: "Céu", en: "Sky" },
  { color: "#0C0E0B", pt: "Tinta", en: "Ink" },
  { color: "#FFFFFF", pt: "Papel", en: "Paper" },
  { color: "#3E981E", pt: "Grama", en: "Grass" },
];

const OUTCOMES = [
  {
    figure: "1",
    text: <T pt="comando para publicar" en="command to ship" />,
  },
  {
    figure: "5",
    text: (
      <T
        pt="papéis no workspace, do Dono ao Financeiro"
        en="workspace roles, from Owner to Billing"
      />
    ),
  },
  {
    figure: "15 min",
    text: (
      <T
        pt="para um acesso retirado deixar de valer"
        en="for a removed access to stop working"
      />
    ),
  },
];

export default function SmallyardCase() {
  return (
    <CaseShell
      title="Smallyard"
      next={{ label: "Inbazz Creator", href: "/case/inbazz-creator" }}
      socials={[{ label: "smallyard.cloud", href: "https://smallyard.cloud" }]}
    >
      <section
        data-grid=""
        className="grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-[26px] pt-[clamp(48px,9vh,110px)] pb-[clamp(30px,5vh,56px)]"
      >
        <div data-span="" data-reveal="" className="col-start-1 col-end-9">
          <div className="text-xs tracking-[0.06em] uppercase text-[#6B6B6B]">
            <T
              pt="Produto próprio · Plataforma de hospedagem"
              en="Own product · Hosting platform"
            />
          </div>
          <h1 className="mt-5 mb-0 text-[clamp(38px,6.6vw,116px)] leading-[0.9] font-medium tracking-[-0.05em]">
            Smallyard
          </h1>
          <p className="display mt-[26px] mb-0 max-w-[32ch] text-[clamp(19px,2vw,30px)] leading-[1.28] tracking-[-0.025em] text-[#EDEDED] text-pretty">
            <T
              pt="Uma cloud para software pequeno. O agente de IA publica a ferramenta com um comando, e você compartilha o link como compartilha um documento."
              en="A cloud for small software. The AI agent ships the tool with one command, and you share the link the way you share a doc."
            />
          </p>
        </div>
        <div
          data-span=""
          data-reveal=""
          className="col-start-10 col-end-13 grid content-end gap-[18px]"
        >
          <Meta label={<T pt="Papel" en="Role" />} wrap>
            <T
              pt="Fundador: produto, design e engenharia, com uma equipe de agentes de IA"
              en="Founder: product, design and engineering, with a team of AI agents"
            />
          </Meta>
          <Meta label={<T pt="Período" en="Period" />}>
            <T pt="2026 — presente" en="2026 — present" />
          </Meta>
          <Meta label="Stack" wrap>
            TypeScript · Cloudflare Workers for Platforms · Hono · D1 ·
            Postgres · React
          </Meta>
          <div>
            <div className={eyebrow}>
              <T pt="Endereço" en="Address" />
            </div>
            <a
              href="https://smallyard.cloud"
              target="_blank"
              rel="noreferrer"
              className="mt-[5px] inline-flex items-baseline gap-[7px] border-b border-[#3B3B3B] pb-0.5 text-sm text-[#D6D6D6] [transition:color_.25s,border-color_.25s] hover:border-[#F5F5F5] hover:text-[#F5F5F5]"
            >
              smallyard.cloud <span className="fv-glyph">↗</span>
            </a>
          </div>
        </div>
      </section>

      <div data-reveal="">
        <CaseVideo
          src="/videos/smallyard/publicar-um-app.mp4"
          poster="/videos/smallyard/publicar-um-app-poster.webp"
          label="Vídeo de 30 segundos do Smallyard: o agente publica um app pelo terminal no workspace do time, compartilha com um e-mail, e o colega entra com a conta Google"
          width={1920}
          height={1080}
        />
      </div>

      <SplitSection title={<T pt="01 · O problema" en="01 · The problem" />}>
        <p className={lede}>
          <T
            pt="Com um agente de IA, uma ferramenta interna fica pronta numa tarde. Depois ela fica no laptop de quem fez."
            en="With an AI agent, an internal tool is ready in an afternoon. Then it stays on the laptop of whoever built it."
          />
        </p>
        <p className={`mt-[26px] mb-0 max-w-[62ch] ${body}`}>
          <T
            pt="Para um colega usar um relatório de vendas ou uma escala de plantão, o app precisa de coisas que ninguém quer escrever para uma ferramenta desse tamanho: tela de login, controle de quem entra, um lugar seguro para a chave da API e alguma forma de saber o que está no ar. O atalho comum é subir numa hospedagem qualquer, com a URL aberta e a chave numa variável de ambiente. O Smallyard parte de que essas quatro coisas fazem falta no segundo usuário, e por isso elas já vêm ligadas no primeiro deploy."
            en="For a teammate to use a sales report or an on-call schedule, the app needs things nobody wants to write for a tool that size: a login screen, control over who gets in, a safe place for the API key and some way to know what is live. The usual shortcut is to push it to any host, with an open URL and the key in an environment variable. Smallyard starts from the idea that you miss those four things by your second user, so they come switched on with the first deploy."
          />
        </p>
        <div className="mt-[26px] max-w-[62ch]">
          <IndexList items={BUILT_IN} />
        </div>
      </SplitSection>

      <section className="pt-[clamp(60px,10vh,130px)]">
        <RuleHead
          title={<T pt="02 · A aposta" en="02 · The bet" />}
          aside={
            <T pt="Hospedar é commodity" en="Hosting is a commodity" />
          }
        />
        <div
          data-grid=""
          className="grid grid-cols-12 gap-[clamp(16px,2vw,26px)] pt-[clamp(28px,4vw,48px)]"
        >
          <div
            data-span=""
            data-reveal=""
            className="col-start-1 col-end-7 rounded-lg border border-[#262626] bg-[#1D1D1D] p-[clamp(22px,2.4vw,34px)]"
          >
            <div className="text-[11px] tracking-[0.1em] uppercase text-[#6B6B6B]">
              <T pt="O atalho" en="The shortcut" />
            </div>
            <div className="display mt-[14px] text-[clamp(22px,2.4vw,34px)] tracking-[-0.03em] text-[#8C8C8C]">
              <T pt="Uma hospedagem qualquer" en="Any hosting service" />
            </div>
            <ul className="m-0 mt-5 grid list-none gap-2.5 p-0 text-sm leading-[1.55] text-[#8C8C8C]">
              <li>
                <T pt="A URL nasce pública" en="The URL starts out public" />
              </li>
              <li>
                <T
                  pt="Login e sessão ficam no código do app"
                  en="Login and session live in the app's code"
                />
              </li>
              <li>
                <T
                  pt="A chave da API vai numa variável de ambiente"
                  en="The API key goes in an environment variable"
                />
              </li>
              <li>
                <T
                  pt="O link se perde numa conversa antiga"
                  en="The link gets lost in an old chat"
                />
              </li>
            </ul>
          </div>
          <div
            data-span=""
            data-reveal=""
            className="col-start-7 col-end-13 rounded-lg border border-[#3B3B3B] bg-[#202020] p-[clamp(22px,2.4vw,34px)]"
          >
            <div className="text-[11px] tracking-[0.1em] uppercase text-[#9A9A9A]">
              <T pt="Por padrão" en="By default" />
            </div>
            <div className="display mt-[14px] text-[clamp(22px,2.4vw,34px)] tracking-[-0.03em] text-[#F5F5F5]">
              Smallyard
            </div>
            <ul className="m-0 mt-5 grid list-none gap-2.5 p-0 text-sm leading-[1.55] text-[#D6D6D6]">
              <li>
                <T
                  pt="Todo app nasce atrás de login: só as pessoas do workspace entram até você compartilhar com mais alguém"
                  en="Every app starts behind login: only the people in the workspace get in until you share it with someone else"
                />
              </li>
              <li>
                <T
                  pt="Quem chega ao app já passou pelo login da plataforma"
                  en="Whoever reaches the app has already passed the platform's login"
                />
              </li>
              <li>
                <T
                  pt="A chave entra no pedido na saída, só para o host dela"
                  en="The key joins the request at egress, only for its host"
                />
              </li>
              <li>
                <T
                  pt="O endereço do app aparece em toda tela, pronto para copiar"
                  en="The app's address is on every screen, ready to copy"
                />
              </li>
            </ul>
          </div>
        </div>
        <p
          data-reveal=""
          className={`mt-[clamp(30px,4vw,52px)] mb-0 max-w-[74ch] ${body}`}
        >
          <T
            pt="A decisão de produto foi não competir em hospedagem. Publicar com um comando já existe em vários lugares. O que não vinha junto era o que uma ferramenta interna precisa para sair do laptop sem expor dado nem chave. Por isso a plataforma fica em dois pontos de todo app: na frente, decidindo quem entra, e na saída, decidindo qual chave vai para qual host. O código que o agente escreveu não implementa autenticação e não carrega credencial."
            en="The product decision was not to compete on hosting. Shipping with one command already exists in many places. What didn't come with it was what an internal tool needs to leave the laptop without exposing data or keys. So the platform sits at two points of every app: in front, deciding who gets in, and at egress, deciding which key goes to which host. The code the agent wrote implements no authentication and carries no credentials."
          />
        </p>
      </section>

      <section className="pt-[clamp(60px,10vh,130px)]">
        <RuleHead
          title={<T pt="03 · O agente publica" en="03 · The agent ships" />}
          aside="CLI · npx smallyard"
        />
        <div
          data-grid=""
          className="grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-[30px] pt-[clamp(28px,4vw,48px)]"
        >
          <p
            data-span=""
            data-reveal=""
            className="display col-start-1 col-end-7 m-0 text-[clamp(19px,2vw,28px)] leading-[1.32] tracking-[-0.025em] text-[#F5F5F5] text-pretty"
          >
            <T
              pt="O deploy acontece no terminal, dentro da conversa com o agente. No painel, o botão de publicar copia o prompt para colar nessa conversa."
              en="Deploy happens in the terminal, inside the conversation with the agent. In the panel, the publish button copies the prompt to paste into that conversation."
            />
          </p>
          <p
            data-span=""
            data-reveal=""
            className={`col-start-8 col-end-13 m-0 ${body}`}
          >
            <T
              pt={
                <>
                  Você diz “publica isso”. O agente roda{" "}
                  <Code>npx smallyard deploy</Code>, que empacota o projeto,
                  envia e devolve um endereço em{" "}
                  <Code>nome.smallyard.cloud</Code>. A saída diz em qual
                  workspace publicou. Um app novo nasce no workspace padrão, que{" "}
                  <Code>smallyard workspace use</Code> troca, e publicar de novo
                  mantém o endereço e sobe a versão. A CLI funciona com Claude
                  Code, Codex e Cursor, e <Code>smallyard init --agent</Code>{" "}
                  escreve o mesmo guia para os três.
                </>
              }
              en={
                <>
                  You say “ship this”. The agent runs{" "}
                  <Code>npx smallyard deploy</Code>, which bundles the project,
                  uploads it and returns an address at{" "}
                  <Code>name.smallyard.cloud</Code>. The output says which
                  workspace it shipped to. A new app is born in the default
                  workspace, which <Code>smallyard workspace use</Code> changes,
                  and shipping again keeps the address while the version goes
                  up. The CLI works with Claude Code, Codex and Cursor, and{" "}
                  <Code>smallyard init --agent</Code> writes the same guide for
                  all three.
                </>
              }
            />
          </p>
        </div>
        <div data-reveal="" className="mt-[clamp(28px,4vw,48px)]">
          <Figure id="fig-agente" label="Ilustração animada: no terminal, a pessoa pede ao agente para publicar; o agente roda npx smallyard deploy e recebe o endereço relatorio-vendas.smallyard.cloud, publicado no workspace Acme; a ficha do app aparece em Apps de Acme no painel e, depois de compartilhar com ana@empresa.com, passa a mostrar duas pessoas">
            <AgentPublish />
          </Figure>
        </div>
        <div
          data-grid=""
          className="grid grid-cols-12 items-start gap-[clamp(20px,2.4vw,40px)] pt-[clamp(28px,4vw,48px)]"
        >
          <div data-span="" data-reveal="" className="col-start-1 col-end-8">
            <Figure id="fig-cli" label="Ilustração: no terminal, smallyard deploy --json falha e devolve um JSON com o código migration_failed, a mensagem e a dica do que fazer; a saída do processo é 1">
              <CliJson />
            </Figure>
          </div>
          <div data-span="" data-reveal="" className="col-start-8 col-end-13">
            <h3 className="m-0 text-[clamp(20px,2.2vw,30px)] leading-[1.1] font-medium tracking-[-0.03em]">
              <T
                pt="Erro escrito para o agente ler"
                en="Errors written for the agent to read"
              />
            </h3>
            <p className={`mt-4 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt={
                  <>
                    Todo comando aceita <Code>--json</Code>. O resultado sai no
                    stdout, e uma falha traz um <Code>code</Code> estável, igual
                    em qualquer idioma, e um <Code>hint</Code> com o que fazer.
                    O agente decide pelo código, nunca pelo texto.
                  </>
                }
                en={
                  <>
                    Every command takes <Code>--json</Code>. The result goes to
                    stdout, and a failure carries a stable <Code>code</Code>,
                    the same in any language, and a <Code>hint</Code> saying
                    what to do. The agent decides by the code, never by the
                    text.
                  </>
                }
              />
            </p>
            <div className="mt-7 text-[11px] tracking-[0.1em] uppercase text-[#6B6B6B]">
              <T
                pt="O que o guia diz que o agente não faz"
                en="What the guide says the agent won't do"
              />
            </div>
            <div className="mt-3 max-w-[54ch]">
              <IndexList padding="py-[11px]" items={DONTS} />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-[clamp(60px,10vh,130px)]">
        <RuleHead
          title={
            <T pt="04 · Você decide quem entra" en="04 · You decide who gets in" />
          }
          aside={
            <T pt="Painel · workspace e papéis" en="Panel · workspace and roles" />
          }
        />
        <div
          data-grid=""
          className="grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-[30px] pt-[clamp(28px,4vw,48px)]"
        >
          <p
            data-span=""
            data-reveal=""
            className="display col-start-1 col-end-7 m-0 text-[clamp(19px,2vw,28px)] leading-[1.32] tracking-[-0.025em] text-[#F5F5F5] text-pretty"
          >
            <T
              pt="O workspace é a conta do time: os apps, as pessoas e o plano moram nele. Cada pessoa tem um papel, e o time publica junto."
              en="The workspace is the team's account: the apps, the people and the plan live in it. Each person has a role, and the team ships together."
            />
          </p>
          <p
            data-span=""
            data-reveal=""
            className={`col-start-8 col-end-13 m-0 ${body}`}
          >
            <T
              pt="Quem é Editor ou Leitor abre os apps do workspace sem convite um a um. Para alguém de fora, o caminho continua sendo o de um documento: você compartilha um app só, por e-mail, e ele aparece para a pessoa em “Compartilhados comigo”. Ela usa o app, mas não entra no time, e o app não conta no plano dela. Nos dois casos, quem chega entra com a conta Google, sem criar senha."
              en="An Editor or a Viewer opens the workspace's apps without one invite per app. For someone outside, the path is still the one of a doc: you share a single app, by email, and it shows up for that person under “Shared with me”. They use the app, but they don't join the team, and the app doesn't count against their plan. Either way, whoever arrives signs in with a Google account, with no password to create."
            />
          </p>
        </div>
        <div data-reveal="" className="mt-[clamp(28px,4vw,48px)]">
          <CaseVideo
            src="/videos/smallyard/painel-compartilhar.mp4"
            poster="/videos/smallyard/painel-compartilhar-poster.webp"
            label="Vídeo de 13 segundos do painel do Smallyard: os apps do workspace Acme, a página de um app com o endereço dele e a aba Compartilhar, com o interruptor Visível para o workspace, as pessoas que entram pelo workspace e os convidados só daquele app"
            width={1920}
            height={1080}
          />
        </div>
        <div
          data-grid=""
          className="grid grid-cols-12 items-start gap-[clamp(20px,2.4vw,40px)] pt-[clamp(28px,4vw,48px)]"
        >
          <div data-span="" data-reveal="" className="col-start-1 col-end-6">
            <h3 className="m-0 text-[clamp(20px,2.2vw,30px)] leading-[1.1] font-medium tracking-[-0.03em]">
              <T
                pt="Um papel no workspace, o mesmo cabeçalho no app"
                en="A role in the workspace, the same header in the app"
              />
            </h3>
            <p className={`mt-4 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt="O papel no workspace vale para todos os apps dele. Num app, vale o maior entre três: o que vem do workspace, ser responsável pelo app e o convite direto. O app continua recebendo só dono, editor ou leitor num cabeçalho, então o código dos apps não mudou quando os workspaces entraram."
                en="The workspace role applies to every app in it. In one app, the highest of three wins: what comes from the workspace, being the app's owner and the direct invite. The app still receives only owner, editor or viewer in a header, so the apps' code didn't change when workspaces arrived."
              />
            </p>
            <p className={`mt-5 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt="Publicar no app de um colega não dá acesso aos segredos dele. Liberar host novo de saída e mexer no cofre continuam com quem é responsável pelo app e com quem administra o workspace."
                en="Shipping to a teammate's app gives no access to its secrets. Allowing a new egress host and touching the vault stay with the app's owner and with whoever administers the workspace."
              />
            </p>
          </div>
          <div data-span="" data-reveal="" className="col-start-6 col-end-13">
            <Figure id="fig-pessoas" label="Ilustração animada: na tela Pessoas de Acme, o Dono digita bia@empresa.com, abre o menu de papel, escolhe Editor e convida; a pessoa entra na lista como Editor, marcada como ainda não entrou, e a conta sobe para 3 de 10 pessoas">
              <PeopleRoles />
            </Figure>
          </div>
        </div>
        <div
          data-reveal=""
          className="mt-[clamp(28px,4vw,48px)] hidden overflow-hidden rounded-lg border border-[#262626] min-[901px]:block"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#1D1D1D] text-[11px] tracking-[0.08em] uppercase text-[#6B6B6B]">
                <th scope="col" className="px-[clamp(12px,1.6vw,24px)] py-3.5 font-normal">
                  <T pt="No workspace" en="In the workspace" />
                </th>
                {ROLE_NAMES.map((name, index) => (
                  <th
                    key={index}
                    scope="col"
                    className="px-2 py-3.5 text-center font-normal"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROLES.map((role, index) => (
                <tr key={index} className="border-t border-[#262626]">
                  <th
                    scope="row"
                    className="px-[clamp(12px,1.6vw,24px)] py-3.5 font-normal text-[#D6D6D6]"
                  >
                    {role.what}
                  </th>
                  {role.can.map((can, column) => (
                    <td
                      key={column}
                      className={`w-[13%] px-2 py-3.5 text-center ${can === false ? "text-[#565656]" : can === true ? "text-[#F5F5F5]" : "text-[#A3A3A3]"}`}
                    >
                      {can === true ? (
                        <T pt="pode" en="yes" />
                      ) : can === false ? (
                        <T pt="não" en="no" />
                      ) : (
                        can
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul
          data-reveal=""
          className="m-0 mt-[clamp(28px,4vw,48px)] grid list-none gap-px overflow-hidden rounded-lg border border-[#262626] bg-[#262626] p-0 min-[901px]:hidden"
        >
          {ROLE_NOTES.map((role, index) => (
            <li key={index} className="bg-[#1D1D1D] px-4 py-3.5">
              <div className="text-sm font-medium text-[#F5F5F5]">
                {ROLE_NAMES[index]}
              </div>
              <p className="mt-1 mb-0 text-sm leading-[1.55] text-[#8C8C8C]">
                {role}
              </p>
            </li>
          ))}
        </ul>
        <p
          data-reveal=""
          className="mt-4 mb-0 text-[13px] leading-[1.6] text-[#8C8C8C]"
        >
          <T
            pt="Dono, Editor e Leitor existem em todo workspace. Admin e Financeiro são do plano Time."
            en="Owner, Editor and Viewer exist in every workspace. Admin and Billing come with the Team plan."
          />
        </p>
        <div
          data-grid=""
          className="grid grid-cols-12 items-start gap-[clamp(20px,2.4vw,40px)] pt-[clamp(28px,4vw,48px)]"
        >
          <div data-span="" data-reveal="" className="col-start-1 col-end-6">
            <h3 className="m-0 text-[clamp(20px,2.2vw,30px)] leading-[1.1] font-medium tracking-[-0.03em]">
              <T
                pt="Voltar versão não apaga nada"
                en="Rolling back deletes nothing"
              />
            </h3>
            <p className={`mt-4 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt="Cada deploy vira uma versão, com número que só sobe. Voltar para a 6 cria a 8 com o conteúdo da 6, e a 7 continua na lista. O endereço não muda, e quem está usando não precisa entrar de novo."
                en="Every deploy becomes a version, with a number that only goes up. Rolling back to 6 creates 8 with the content of 6, and 7 stays on the list. The address doesn't change, and whoever is using the app doesn't have to sign in again."
              />
            </p>
            <p className={`mt-5 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt="O que não volta atrás é dito antes de confirmar. Voltar versão troca o código e os arquivos, e o banco fica como está. Por isso as migrations só somam: acrescentam coluna e tabela, e não renomeiam nem apagam o que uma versão anterior usa."
                en="What can't be undone is said before you confirm. A rollback swaps the code and the files, and the database stays as it is. That's why migrations only add: they add columns and tables, and never rename or drop what an earlier version uses."
              />
            </p>
          </div>
          <div data-span="" data-reveal="" className="col-start-6 col-end-13">
            <Figure id="fig-painel" label="Ilustração animada: na página do app no painel, o cursor pede para voltar para a versão 6; o painel avisa que o banco não volta; depois de confirmar, a versão 8 aparece no topo da lista como a que está no ar">
              <PanelRollback />
            </Figure>
          </div>
        </div>
      </section>

      <section className="pt-[clamp(60px,10vh,130px)]">
        <RuleHead
          title={
            <T pt="05 · O caminho de um pedido" en="05 · How a request travels" />
          }
          aside={
            <>
              Gate <span className="fv-glyph">→</span> app{" "}
              <span className="fv-glyph">→</span>{" "}
              <T pt="saída" en="egress" />
            </>
          }
        />
        <div
          data-grid=""
          className="grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-[30px] pt-[clamp(28px,4vw,48px)]"
        >
          <p
            data-span=""
            data-reveal=""
            className="display col-start-1 col-end-7 m-0 text-[clamp(19px,2vw,28px)] leading-[1.32] tracking-[-0.025em] text-[#F5F5F5] text-pretty"
          >
            <T
              pt="Todo pedido a um app passa por dois pontos da plataforma. O login e as chaves ficam neles, fora do código que o agente escreveu."
              en="Every request to an app goes through two points on the platform. Login and keys live there, outside the code the agent wrote."
            />
          </p>
          <p
            data-span=""
            data-reveal=""
            className={`col-start-8 col-end-13 m-0 ${body}`}
          >
            <T
              pt={
                <>
                  Por baixo é Cloudflare Workers for Platforms. Cada app é um
                  Worker num namespace de dispatch. Um Worker da plataforma
                  recebe todo pedido em <Code>*.smallyard.cloud</Code> e decide,
                  pelo subdomínio, para qual app ele vai. Na volta, todo{" "}
                  <Code>fetch</Code> do app sai por outro Worker da plataforma.
                </>
              }
              en={
                <>
                  Underneath is Cloudflare Workers for Platforms. Each app is
                  a Worker in a dispatch namespace. A platform Worker receives
                  every request to <Code>*.smallyard.cloud</Code> and decides,
                  by subdomain, which app it goes to. On the way out, every{" "}
                  <Code>fetch</Code> the app makes leaves through another
                  platform Worker.
                </>
              }
            />
          </p>
        </div>
        <ol
          data-grid=""
          data-reveal=""
          className="m-0 mt-[clamp(28px,4vw,48px)] grid list-none grid-cols-5 gap-px overflow-hidden rounded-lg border border-[#262626] bg-[#262626] p-0"
        >
          {PATH.map((step, index) => {
            const platform = index === 1 || index === 3;
            return (
              <li
                key={index}
                className={`p-[clamp(16px,1.8vw,24px)] ${platform ? "bg-[#222222]" : "bg-[#1D1D1D]"}`}
              >
                <div className="flex items-baseline justify-between gap-3 text-[11px] tracking-[0.08em] uppercase text-[#6B6B6B]">
                  <span>0{index + 1}</span>
                  {platform ? (
                    <span className="text-[#9A9A9A]">
                      <T pt="plataforma" en="platform" />
                    </span>
                  ) : null}
                </div>
                <div
                  className={`display mt-3 text-[clamp(18px,1.7vw,24px)] tracking-[-0.03em] ${platform ? "text-[#F5F5F5]" : "text-[#C4C4C4]"}`}
                >
                  {step.name}
                </div>
                <p className="mt-2.5 mb-0 text-sm leading-[1.6] text-[#8C8C8C] text-pretty">
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section
        data-grid=""
        className="grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-[30px] pt-[clamp(60px,10vh,130px)]"
      >
        <h2
          data-span=""
          data-reveal=""
          className={`col-start-1 col-end-4 ${sectionTitle}`}
        >
          <T pt="06 · Detalhes de implementação" en="06 · Implementation details" />
        </h2>
        <div
          data-span=""
          data-reveal=""
          className="col-start-4 col-end-13 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-px overflow-hidden rounded-lg border border-[#262626] bg-[#262626]"
        >
          {DETAILS.map((detail, index) => (
            <div key={index} className="bg-[#1D1D1D] p-6">
              <div className="text-sm font-medium text-[#F5F5F5]">
                {detail.heading}
              </div>
              <p className="mt-2.5 mb-0 text-sm leading-[1.6] text-[#8C8C8C]">
                {detail.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-[clamp(60px,10vh,130px)]">
        <RuleHead
          title={<T pt="07 · O design" en="07 · The design" />}
          aside={
            <T
              pt="Azul do céu, preto e branco"
              en="Sky blue, black and white"
            />
          }
        />
        <div
          data-grid=""
          className="grid grid-cols-12 items-start gap-[clamp(20px,2.4vw,40px)] pt-[clamp(28px,4vw,48px)]"
        >
          <div data-span="" data-reveal="" className="col-start-1 col-end-6">
            <h3 className="m-0 text-[clamp(20px,2.2vw,30px)] leading-[1.1] font-medium tracking-[-0.03em]">
              <T pt="Um quintal cercado" en="A fenced yard" />
            </h3>
            <p className={`mt-4 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt="O nome diz o que o produto é: o quintal do software pequeno, um lugar cercado onde só entra quem foi chamado. A paisagem de céu e grama vem daí. A cerca aparece onde há uma porta: fechada na tela de quem não tem acesso, com o portão aberto no fim da landing."
                en="The name says what the product is: the yard of small software, a fenced place where only the invited get in. The sky and grass landscape comes from that. The fence shows up where there's a door: closed on the screen of someone with no access, with the gate open at the end of the landing page."
              />
            </p>
            <p className={`mt-5 mb-0 max-w-[54ch] ${body}`}>
              <T
                pt="As primeiras direções eu descartei: controles tímidos, cinza demais e estrutura de SaaS comum. A que ficou usa o azul do céu com preto e branco, botão preto e reto, linha fina de 1px no lugar de sombra e títulos em Funnel Display leve. A grama não é imagem. Ela é pintada em canvas por código, e a mesma cena dá sempre o mesmo desenho."
                en="I discarded the first directions: timid controls, too much gray and the structure of a common SaaS. The one that stayed uses sky blue with black and white, a straight black button, a thin 1px line instead of shadow and headings in light Funnel Display. The grass isn't an image. It's painted on canvas by code, and the same scene always gives the same drawing."
              />
            </p>
          </div>
          <div data-span="" data-reveal="" className="col-start-6 col-end-13">
            <Shot
              src="/images/smallyard/banner.webp"
              alt="Banner do Smallyard: céu azul, grama e a frase Seu agente publica. Você decide quem entra."
              width={1500}
              height={500}
              border="border-[#262626]"
            />
            <div className="mt-[clamp(16px,2vw,26px)] grid grid-cols-4 gap-px overflow-hidden rounded-lg border border-[#262626] bg-[#262626]">
              {PALETTE.map((swatch) => (
                <div key={swatch.color} className="bg-[#1D1D1D] p-3 min-[901px]:p-4">
                  <div
                    className="h-9 rounded-[3px] border border-[#2C2C2C]"
                    style={{ backgroundColor: swatch.color }}
                  />
                  <div className="mt-2.5 text-[11px] tracking-[0.06em] uppercase text-[#9A9A9A]">
                    <T pt={swatch.pt} en={swatch.en} />
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#6B6B6B]">
                    {swatch.color}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SplitSection
        title={<T pt="08 · Como é construído" en="08 · How it's built" />}
      >
        <p className="display m-0 text-[clamp(20px,2.4vw,36px)] leading-[1.28] tracking-[-0.028em] text-[#F5F5F5] text-pretty">
          <T
            pt="Construo o Smallyard com uma equipe de agentes de IA, cada um com um papel. As decisões de produto continuam comigo."
            en="I build Smallyard with a team of AI agents, each with a role. The product decisions stay with me."
          />
        </p>
        <p className={`mt-[26px] mb-0 max-w-[62ch] ${body}`}>
          <T
            pt="Um agente coordena, e os outros cuidam de código, segurança, design e texto. O que mantém isso de pé é a escrita. Specs numeradas dizem o que construir e em que ordem, e cada uma tem checkpoints com um comando ou uma evidência para conferir. Todo trabalho entra por pull request, revisado antes do merge, com o CI rodando lint, tipos, build e testes. Cada decisão minha fica registrada na spec, com a data."
            en="One agent coordinates, and the others handle code, security, design and copy. What holds it together is writing. Numbered specs say what to build and in what order, and each has checkpoints with a command or a piece of evidence to check. All work comes in through pull requests, reviewed before merging, with CI running lint, types, build and tests. Each decision of mine is recorded in the spec, with its date."
          />
        </p>
        <p className={`mt-5 mb-0 max-w-[62ch] ${body}`}>
          <T
            pt="Os workspaces são um exemplo. A confusão apareceu no uso: o painel misturava o que era meu com o que tinham compartilhado comigo. Isso virou uma spec com cada decisão e a alternativa rejeitada, depois um protótipo navegável com dados de exemplo, e entrou em fases pequenas. A primeira mexeu só no painel, sem tabela nem API nova."
            en="Workspaces are an example. The confusion showed up in use: the panel mixed what was mine with what others had shared with me. That became a spec with each decision and the rejected alternative, then a clickable prototype with sample data, and it shipped in small phases. The first one touched only the panel, with no new table or API."
          />
        </p>
        <p className={`mt-5 mb-0 max-w-[62ch] ${body}`}>
          <T
            pt="O aprendizado até aqui: com agentes escrevendo o código, o gargalo passa a ser a clareza do que se pede. Um checkpoint que dá para conferir rende mais do que um prompt longo."
            en="The lesson so far: with agents writing the code, the bottleneck becomes how clearly you ask. A checkpoint you can verify pays off more than a long prompt."
          />
        </p>
        <div
          data-row=""
          className="mt-[clamp(30px,4vw,48px)] grid grid-cols-[repeat(3,minmax(0,1fr))] gap-5 border-t border-[#262626] pt-6"
        >
          {OUTCOMES.map((outcome) => (
            <div key={outcome.figure}>
              <div className="display text-[clamp(26px,3vw,44px)] tracking-[-0.035em]">
                {outcome.figure}
              </div>
              <div className="mt-1.5 text-[13px] leading-[1.5] text-[#8C8C8C]">
                {outcome.text}
              </div>
            </div>
          ))}
        </div>
      </SplitSection>
    </CaseShell>
  );
}
