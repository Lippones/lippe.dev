# Kit de ilustração (Stageshow)

Código de terceiros, sob licença MIT (ver `LICENSE`). É o palco das ilustrações
de interface do case do Smallyard: a cena em tamanho de projeto, o roteiro, o
cursor, a janela e as poucas peças de movimento que elas usam.

Só os arquivos usados estão aqui. Duas diferenças em relação ao original:

- `motion/Collapse` usa `data-ss-reveal` no lugar de `data-reveal`, porque o
  site já usa `data-reveal` no efeito de entrada das seções;
- a pasta fica fora do ESLint (`eslint.config.mjs`): o kit não segue as regras
  de hooks do projeto.
