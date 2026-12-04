# Histórico de Versões — Netrunner HUD (v14 / pt-BR)

## Versão 1.0.1

**Mantenedor:** Thiago Siebert — [fvtt-cpr-netrunner-hud-v14](https://github.com/thiagosiebert/fvtt-cpr-netrunner-hud-v14)

### Correções

- **Janela "Iniciar sessão de Netrunning" (`DialogV2` v14):** corrigido o callback `render` do `DialogV2.prompt` em `start-session-dialog.ts` (no Foundry v14 o 2º argumento é a instância `DialogV2` com `.element`, não o `HTMLElement` diretamente), que deixava vazia a lista de seleção de **Personagem** e os campos de **Black ICE da arquitetura**.

---

## Versão 1.0.0

**Mantenedor:** Thiago Siebert — [fvtt-cpr-netrunner-hud-v14](https://github.com/thiagosiebert/fvtt-cpr-netrunner-hud-v14)

### Adaptação para Foundry VTT v14 e Cyberpunk RED pt-BR (`1.0.x`)

- **Compatibilidade total com Foundry VTT v14:**
  - `module.json` atualizado para Foundry VTT v12–v14 (`verified: 14`, `maximum: 14`) e sistema `cyberpunk-red-core` `1.0.x`.
  - Adaptado o hook `getSceneControlButtons` para o formato de objeto (`controls.tokens.tools`) do Foundry v13/v14 mantendo fallback para v12 — restaurando os botões **HUD Netrunner**, **Editor de Arquitetura da Rede** e **Ciberdeque** na barra lateral esquerda.
  - Adicionado suporte a `getHeaderControlsApplicationV2` para exibir o botão **Ciberdeque** diretamente no cabeçalho das fichas `ApplicationV2` do sistema Cyberpunk RED v14.
  - Atualizados `FilePicker` (`foundry.applications.apps.FilePicker.implementation`), `ImagePopout` (`foundry.applications.apps.ImagePopout`) e chamadas `render({ force: true })` para o padrão v14.
- **Compatibilidade total com os compêndios em Português (Brasil):**
  - Mapeamento automático dos nomes traduzidos dos programas especiais (**Armadura**, **Colete à Prova de Balas**, **Escudo** e **Supercola**) no motor de regras (`net-rules.ts`), garantindo redução de dano cerebral (-4), bloqueio de ataque, absorção do primeiro golpe e limite de uso por Netrun.

> **Nota de Crédito Original (Licença MIT):** Baseado na versão original v0.5.0 para Foundry v12 desenvolvida por **agnasci** ([agnasci/cyberpunk-netrunner-hud](https://github.com/agnasci/cyberpunk-netrunner-hud)).
