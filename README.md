# Netrunner HUD — Cyberpunk RED (Foundry VTT v14 / pt-BR)

> **HUD compartilhado de Trilhar a Rede (*Netrunning*) em tempo real para o sistema Cyberpunk RED – CORE no Foundry VTT v14.**

Em vez de o Mestre e o Trilha-Redes trocarem números em silêncio enquanto o restante do grupo espera, o **Netrunner HUD** transforma cada invasão à Rede num **terminal visual de Ciberdeque compartilhado**: toda a mesa (e o público em transmissões/lives no OBS) acompanha o mapa da Arquitetura da Rede, as rolagens e o contra-ataque dos Black ICE em tempo real — mantendo as fichas nativas do Foundry como fonte única da verdade.

- **Adaptação Foundry VTT v14, Suporte pt-BR e Manutenção:** **Thiago Siebert** ([fvtt-cpr-netrunner-hud-v14](https://github.com/thiagosiebert/fvtt-cpr-netrunner-hud-v14))
- **Compatibilidade:** Foundry VTT **v14** (mín. v12) • Sistema **Cyberpunk RED – CORE (pt-BR)** `1.0.x`
- **Idiomas:** Português (Brasil) e English
- **Dependências externas:** Nenhuma (apenas um Mestre conectado durante a invasão)
- **Licença:** MIT (veja [`LICENSE`](./LICENSE))

> **Nota de Crédito Original (MIT):** Baseado no projeto original para Foundry v12 desenvolvido por **agnasci** ([agnasci/cyberpunk-netrunner-hud](https://github.com/agnasci/cyberpunk-netrunner-hud)).

---

## O que este módulo faz

### Para o Trilha-Redes (Netrunner)
- **Janela de Ciberdeque Integrada:** equipe o Ciberdeque, instale/desinstale programas (arrastando ou por botões) e ative (*REZ*) Reforçadores e Defensores antes de plugar, sem gastar Ações de Rede.
- **Todas as Ações de Rede em 1 clique:** Conectar/Desconectar (*Jack In/Out*), Porta dos Fundos (*Backdoor*), Controle (*Control*), Identificar (*Eye-Dee*), Choque (*Zap*), Deslizar (*Slide*), Explorar (*Pathfinder*), Ocultar (*Cloak*), Vírus (*Virus* no andar mais profundo), além de ativar e atacar com programas — respeitando o limite de Ações de Rede pelo nível de **Interface**.
- **Segredos Revelados na Hora Certa:** ao vencer uma Senha, o texto real é revelado; ao identificar um Arquivo, o jogador pode abrir a imagem ou Diário (handout) vinculado; ao dominar um Nó de Controle, pode acionar as opções preparadas pelo Mestre.
- **Cartões Claros de Programas:** exibe de relance o estado de cada programa (*Ativo*, *Inativo*, *Pronto*, *Usado*, *Neutralizado* ou *Destruído*).

### Para o Mestre (MJ)
- **Editor Visual de Arquitetura da Rede:** construa arquiteturas arrastando **Senhas**, **Arquivos**, **Nós de Controle** e **Black ICE** numa grade visual com ramificações, definindo VD, anotações secretas, imagens/diários, atores Black ICE e Trilha-Redes inimigos (NPCs). Salva diretamente no item nativo de *Arquitetura da Rede* do sistema.
- **Névoa de Informação:** os detalhes secretos (VD, notas do MJ, senhas e conteúdo dos nós) ficam ocultos para os jogadores até serem descobertos pelas regras.
- **Controle Total do Ritmo + Desfazer:** confirme cada resultado passo a passo, resolva o turno inimigo em 1 clique ou ative o modo automático; desfaça até as **últimas 10 ações** (revertendo inclusive alterações feitas nas fichas).
- **Inimigos que Revidam:** Black ICE vinculados a atores do mundo (incluindo emboscadas *Lying-in-Wait*) e Trilha-Redes NPCs com iniciativa, turnos alternados, dano cerebral e dano à ÍNT (REZ) dos programas.

### Regras Oficiais + Suporte aos Compêndios em Português (Brasil)
- Reconhece automaticamente os nomes traduzidos dos programas especiais do sistema **Cyberpunk RED – CORE (pt-BR)**:
  - **Armadura** (`Armor`): reduz dano cerebral em 4 (1× por Netrun).
  - **Colete à Prova de Balas** (`Flak`): reduz o ATQ de programas atacantes inimigos para 0 (1× por Netrun).
  - **Escudo** (`Shield`): absorve o primeiro golpe de programa inimigo (1× por Netrun).
  - **Supercola** (`Superglue`): limite de 1 uso por Netrun.
- Suporte a múltiplas invasões simultâneas (uma aba por Trilha-Redes), registro público estilo terminal, efeitos sonoros opcionais e opção de movimento reduzido.

---

## Instalação no Foundry VTT v14

1. No Foundry VTT, acesse **Módulos Complementares → Instalar Módulo**.
2. Cole no campo **URL do Manifesto**:
   ```text
   https://github.com/thiagosiebert/fvtt-cpr-netrunner-hud-v14/releases/latest/download/module.json
   ```
3. Clique em **Instalar**, abra o seu mundo Cyberpunk RED e ative **Netrunner HUD — Cyberpunk RED (v14 / pt-BR)** em **Gerenciar Módulos**.

---

## Como Usar (Guia Passo a Passo)

Após ativar o módulo, **3 novos botões** aparecem na barra lateral esquerda de **Controles de Token**:
- **Ícone de Terminal (`fa-terminal`)** — Abre ou inicia o **HUD de Netrunning** (todos os usuários veem; o MJ inicia novas sessões).
- **Ícone de Diagrama (`fa-diagram-project`)** — Abre o **Editor Visual de Arquitetura da Rede** *(apenas MJ)*.
- **Ícone de Microchip (`fa-microchip`)** — Abre a janela rápida do **Ciberdeque** *(também disponível no cabeçalho das fichas de personagem que possuam um Ciberdeque)*.

### Passo 1 — Preparar o Personagem Trilha-Redes
1. Garanta que o personagem possua o Cargo **Trilha-Redes** (*Netrunner*) com nível de **Interface** definido e marcado como Cargo de Rede ativo na ficha.
2. Equipe um **Ciberdeque** no inventário do personagem e adicione programas (do compêndio **Programas**).
3. Clique no botão **Ciberdeque** (no cabeçalho da ficha ou na barra esquerda) para instalar os programas desejados nos espaços livres do Ciberdeque.

### Passo 2 — Criar ou Editar uma Arquitetura da Rede (MJ)
1. Clique no botão **Editor de Arquitetura da Rede** (ícone de diagrama na barra esquerda ou no rodapé da aba **Itens**).
2. Crie uma nova Arquitetura ou selecione uma existente do mundo.
3. Arraste nós (**Senha**, **Arquivo**, **Nó de Controle**, **Black ICE**) para os andares (os andares 1–2 formam o Saguão/Lobby na ramificação `A`, e você pode criar ramificações a partir daí).
4. Clique em cada nó para configurar:
   - **VD** (ex.: VD 6, 8, 10, 12);
   - **Segredos** (texto da senha, imagem ou Diário/handout do arquivo, ações do Nó de Controle);
   - **Black ICE vinculado** (escolha um ator do tipo `Black ICE` do seu mundo) ou **Trilha-Redes NPC**.
5. Clique em **Salvar** — o item fica salvo como uma Arquitetura da Rede nativa na aba **Itens**.

> **Nota sobre Black ICE:** por questões de direitos autorais, o módulo não distribui os valores oficiais dos Black ICE do livro. Crie os atores do tipo `Black ICE` (e os programas correspondentes com sua fórmula de dano) no seu mundo usando os valores do Livro Básico.

### Passo 3 — Iniciar e Conduzir um Netrun
1. O Mestre clica no ícone de **Terminal** na barra lateral esquerda.
2. Na janela de início, escolha:
   - O **Personagem Trilha-Redes** que vai invadir;
   - A **Arquitetura da Rede** alvo.
3. Clique em **Iniciar** — o HUD compartilhado abre automaticamente para o Mestre, para o Trilha-Redes e (em modo espectador) para os demais jogadores da mesa!
4. Durante o turno:
   - O **Trilha-Redes** clica em **Conectar (Jack In)**, navega entre andares, ativa programas e executa suas Ações de Rede (todas as rolagens passam pela ficha oficial do sistema e aparecem no chat).
   - O **Mestre** acompanha os nós ocultos, revela informações quando descobertas, dispara os ataques de **Black ICE / NPCs** e pode clicar em **Desfazer** se alguém errar um clique.
5. Ao terminar, clique em **Desconectar (Jack Out)** e encerre a sessão no botão de finalizar do MJ.

### Dica para Transmissões / Lives (OBS)
- Em **Configurações do Módulo → Netrunner HUD**, você pode ativar/desativar:
  - **Registro de eventos (terminal público)** para dar ainda mais imersão visual na live;
  - **Sons do HUD** (bipes sutis de interface);
  - **Modo de movimento reduzido** caso prefira menos animações na tela;
  - **Resolução automática** para acelerar o ritmo dos turnos durante a stream.

---

## Estrutura do Projeto e Build (Desenvolvedores)

```text
├── module.json          # Manifesto do módulo Foundry VTT v14
├── CHANGELOG.md         # Histórico de versões em pt-BR
├── LICENSE              # Licença MIT
├── lang/                # Traduções (pt-BR.json e en.json)
├── src/                 # Código-fonte TypeScript (domínio, integração CPR, sessão e UI AppV2)
├── styles/              # Estilos CSS do terminal HUD
├── templates/           # Templates Handlebars (HUD, Editor, Ciberdeque)
└── tests/               # 33 suítes / 365 testes unitários (Vitest)
```

Para compilar localmente (requer Node.js 22+):
```bash
npm install
npm run check   # Typecheck + ESLint + Prettier + 365 testes + Build em dist/
```

---

## Histórico de Versões

Consulte [`CHANGELOG.md`](./CHANGELOG.md) para detalhes de todas as alterações.

## Aviso Legal

Conteúdo não oficial distribuído sob a Política de Conteúdo Homebrew da R. Talsorian Games, não aprovado nem endossado pela RTG. Materiais de Cyberpunk RED são propriedade da R. Talsorian Games e seus licenciados.
