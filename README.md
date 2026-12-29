# PlayGround

# Saint Vale — O Último Xerife

Jogo de ação e aventura 3D em estilo faroeste, feito com Three.js e renderização procedural (sem downloads de modelos ou texturas). Você é o xerife de Saint Vale: limpe a praça tomada pelo bando dos Corvos, siga para o Vale dos Corvos, recupere o ouro roubado no acampamento e leve-o em segurança até a estação.

## Como jogar

- **Capítulo I — Saint Vale:** elimine os seis fora da lei (incluindo o Capitão Silas Corvo) e saia da cidade pelo norte.
- **Capítulo II — O Vale dos Corvos:** monte seu cavalo, siga a trilha até o acampamento, derrote a quadrilha, abra o baú com o ouro e chegue à estação antes que a emboscada o derrube.

### Controles

| Ação | Teclado / mouse | Toque (celular / tablet) |
| --- | --- | --- |
| Mover | W A S D ou setas | Joystick virtual (esquerda) |
| Olhar / girar câmera | Mouse (clique na cena para travar o cursor) · Q / C | Arrastar na tela |
| Atirar | Clique esquerdo ou Espaço | Botão **ATIRAR** |
| Mira firme | Botão direito | Botão **MIRAR** (alterna) |
| Recarregar | R | Botão de recarga |
| Interagir | E | Botão **ABRIR / USAR** |
| Correr | Shift | — |
| Pausa | Esc ou P | Botão de pausa no HUD |

A mira auxilia automaticamente o alvo mais próximo dentro do cone de visão (mais preciso com a mira firme). A vida se regenera após alguns segundos sem levar dano.

## Executar localmente

O projeto é estático (HTML + ES Modules, Three.js local em `vendor/`). Sirva a pasta por HTTP, por exemplo:

```bash
PORT=3002 ./start.sh   # servidor de desenvolvimento do runtime
# ou
python3 -m http.server 8080
```

Depois abra `http://localhost:3002/` (ou a porta escolhida).

## Qualidade gráfica e desempenho

- O jogo detecta rasterizadores por software (SwiftShader/llvmpipe) e reduz automaticamente a resolução interna para manter a fluidez; em GPUs reais roda em resolução cheia.
- Parâmetros de URL: `?quality=high` ou `?quality=low` forçam a qualidade; `?touch=1` / `?touch=0` forçam ou desativam os controles de toque.
- Capturas de tela de validação (desktop e celular, paisagem e retrato) em [`screenshots/`](screenshots/).

## Estrutura

- `index.html`, `styles.css` — tela de título, HUD, overlays e controles de toque responsivos.
- `src/main.js` — loop do jogo, capítulos, objetivos, combate, entrada e HUD.
- `src/city.js`, `src/citykit.js`, `src/trolley.js`, `src/spalding.js`, `src/statue.js` — Saint Vale (capítulo I).
- `src/valley.js` — vale, trilha, acampamento, estação e natureza instanciada (capítulo II).
- `src/character.js`, `src/enemies.js` — personagens procedurais, cavalo e IA dos inimigos.
- `src/art.js`, `src/sky.js`, `src/fx.js`, `src/audio.js`, `src/util.js` — texturas, céu, efeitos, som procedural e utilidades.

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/arthurfelipe2024f-ctrl/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/arthurfelipe2024f-ctrl/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/arthurfelipe2024f-ctrl/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/arthurfelipe2024f-ctrl/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/arthurfelipe2024f-ctrl/PlayGround).
- 🛠️ [Check build runs](https://github.com/arthurfelipe2024f-ctrl/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/arthurfelipe2024f-ctrl/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/arthurfelipe2024f-ctrl).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->
