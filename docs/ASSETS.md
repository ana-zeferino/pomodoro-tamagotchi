# Assets — Pomodoro Tamagotchi

Guia completo de todos os arquivos de design a criar no **Procreate**.

---

## ⚙️ Configuração geral no Procreate

- **DPI:** não importa para tela — só o tamanho em pixels conta
- **Fundo transparente:** antes de exportar, apague o layer "Background Color" (segura e arrasta pra lixeira, ou desativa o olhinho)
- **Exportação:** Share → PNG
- **Para animações:** use o **Animation Assist** (Canvas → Animation Assist) — cada frame vira um layer separado. Na hora de exportar: Share → Animated PNG → desmarque "Export as Animated" → ele exporta cada frame como um PNG separado

---

## 🗂️ Estrutura de pastas e arquivos

```
src/assets/
├── device/
│   ├── device_frame.png
│   ├── screen_bg.png
│   ├── btn_action_idle.png
│   ├── btn_action_pressed.png
│   ├── btn_skip_idle.png
│   ├── btn_skip_pressed.png
│   ├── btn_settings_idle.png
│   └── btn_settings_pressed.png
├── sprites/
│   ├── egg/
│   │   ├── idle_1.png
│   │   ├── idle_2.png
│   │   ├── happy_1.png  happy_2.png  happy_3.png  happy_4.png
│   │   ├── sad_1.png
│   │   └── sad_2.png
│   ├── baby/
│   │   ├── idle_1.png  idle_2.png
│   │   ├── focused_1.png  focused_2.png
│   │   ├── happy_1.png  happy_2.png  happy_3.png  happy_4.png
│   │   ├── tired_1.png  tired_2.png
│   │   └── sad_1.png  sad_2.png
│   ├── teen/
│   │   └── (mesma estrutura do baby)
│   └── adult/
│       └── (mesma estrutura do baby)
└── sounds/          ← já completo ✅
    ├── alarm.mp3
    ├── break_end.mp3
    ├── click.wav
    └── evolve.mp3
```

> Cada estado de animação vira **arquivos separados numerados** (`idle_1.png`, `idle_2.png`…). Isso é muito mais natural no Procreate do que spritesheet — cada frame é um layer.

---

## 🖼️ Device

### `src/assets/device/device_frame.png`
- **Canvas no Procreate:** 85 × 130 px
- **Formato de exportação:** PNG (com fundo transparente)
- **O que desenhar:** Carcaça do tamagotchi inteira. A área da tela deve ser um **buraco completamente transparente de 52 × 40 px**, centralizado horizontalmente e posicionado a **~25 px do topo**.

> O app escala automaticamente 4× na exibição (85→340, 130→520), mantendo o visual pixel art nítido.

> 💡 Dica: crie um layer de guia com um retângulo de 52 × 40 px na posição certa para marcar o buraco, depois delete antes de exportar.

---

### `src/assets/device/screen_bg.png`
- **Canvas no Procreate:** 50 × 38 px
- **Formato de exportação:** PNG (pode ter fundo opaco)
- **O que desenhar:** Textura de fundo da tela LCD — tom sépia, verde escuro, ou qualquer look de display antigo/vintage. Fica atrás do pet e do timer.

---

### Botões físicos `src/assets/device/`

São 3 botões redondos, cada um com 2 estados: normal e pressionado.

- **Canvas no Procreate:** 12 × 12 px (exibido em 48×48, escala 4×)
- **Formato:** PNG com fundo transparente
- **O que desenhar:** Botão redondo pixel art com sombra embaixo (para dar sensação de volume). No estado `pressed`, sem sombra e levemente mais escuro — simula o botão afundado.

| Arquivo | Estado | Cor sugerida |
|---|---|---|
| `btn_action_idle.png` | Normal | Azul claro (#8ecfee) |
| `btn_action_pressed.png` | Pressionado | Azul escuro (#5aaace) |
| `btn_skip_idle.png` | Normal | Amarelo (#f9e07a) |
| `btn_skip_pressed.png` | Pressionado | Amarelo escuro (#c8a820) |
| `btn_settings_idle.png` | Normal | Lilás (#c8a0e8) |
| `btn_settings_pressed.png` | Pressionado | Lilás escuro (#9060c0) |

> Os botões podem seguir a mesma paleta do `device_frame.png` para ter visual coeso.

---

## 🐾 Sprites do pet

**Formato:** PNG com fundo transparente
**Nomenclatura:** um arquivo por frame — `idle_1.png`, `idle_2.png`, `happy_1.png`, etc.

**Fluxo no Procreate:**
1. Ative Animation Assist (Canvas → Animation Assist)
2. Cada frame = um layer
3. Desenhe todos os frames do mesmo estado num único arquivo
4. Exporte: Share → Animated PNG → desmarque "Export as Animated" → salva os PNGs individuais
5. Renomeie conforme a tabela abaixo

---

### 🥚 Estágio 0 — Ovo `src/assets/sprites/egg/`
> Aparece do início até 4 pomodoros completados.

| Arquivo(s) | Canvas no Procreate | Frames | O que animar |
|---|---|---|---|
| `idle_1.png` `idle_2.png` | 64 × 64 px | 2 | Ovo parado, balançando levemente (inclina pra um lado, depois pro outro) |
| `happy_1.png` … `happy_4.png` | 64 × 64 px | 4 | Ovo tremendo animado, como se fosse eclodir |
| `sad_1.png` `sad_2.png` | 64 × 64 px | 2 | Ovo tombando/caindo de lado |
| `dead_1.png` `dead_2.png` | 64 × 64 px | 2 | Ovo rachado no chão, com X nos olhos (se tiver) ou trincas visíveis |

---

### 🐣 Estágio 1 — Filhote `src/assets/sprites/baby/`
> Aparece de 5 a 19 pomodoros completados.

| Arquivo(s) | Canvas no Procreate | Frames | O que animar |
|---|---|---|---|
| `idle_1.png` `idle_2.png` | 64 × 64 px | 2 | Bicho parado, piscando devagar |
| `focused_1.png` `focused_2.png` | 64 × 64 px | 2 | Olhos determinados, sobrancelha franzida, quase sem piscar |
| `happy_1.png` … `happy_4.png` | 64 × 64 px | 4 | Pulando, bracinhos pra cima, comemorando |
| `tired_1.png` `tired_2.png` | 64 × 64 px | 2 | Bocejando, olhos pesados fechando |
| `sad_1.png` `sad_2.png` | 64 × 64 px | 2 | Caindo, olhinhos tristes, lágrima |
| `dead_1.png` `dead_2.png` | 64 × 64 px | 2 | Deitado de costas, pernas pro ar, X nos olhos — clássico "personagem morto" |

---

### 🐥 Estágio 2 — Jovem `src/assets/sprites/teen/`
> Aparece de 20 a 49 pomodoros completados.

| Arquivo(s) | Canvas no Procreate | Frames | O que animar |
|---|---|---|---|
| `idle_1.png` `idle_2.png` | 96 × 96 px | 2 | Parado, piscando, mais estiloso que o filhote |
| `focused_1.png` `focused_2.png` | 96 × 96 px | 2 | Concentrado, postura diferente do filhote |
| `happy_1.png` … `happy_4.png` | 96 × 96 px | 4 | Animação mais elaborada de comemoração |
| `tired_1.png` `tired_2.png` | 96 × 96 px | 2 | Bocejando, se espreguiçando |
| `sad_1.png` `sad_2.png` | 96 × 96 px | 2 | Tristinho |
| `dead_1.png` `dead_2.png` | 96 × 96 px | 2 | Deitado de costas, pernas pro ar, X nos olhos |

---

### 🐔 Estágio 3 — Adulto `src/assets/sprites/adult/`
> Aparece a partir de 50 pomodoros completados.

| Arquivo(s) | Canvas no Procreate | Frames | O que animar |
|---|---|---|---|
| `idle_1.png` `idle_2.png` | 96 × 96 px | 2 | Versão madura, confiante |
| `focused_1.png` `focused_2.png` | 96 × 96 px | 2 | Totalmente no modo foco |
| `happy_1.png` … `happy_4.png` | 96 × 96 px | 4 | Comemoração máxima |
| `tired_1.png` `tired_2.png` | 96 × 96 px | 2 | Cansado mas digno |
| `sad_1.png` `sad_2.png` | 96 × 96 px | 2 | Triste |
| `dead_1.png` `dead_2.png` | 96 × 96 px | 2 | Deitado de costas, pernas pro ar, X nos olhos |

---

## 📋 Ordem de prioridade

| Prioridade | O que fazer | Arquivos |
|---|---|---|
| 🔴 Essencial | Device + tela + botões | `device_frame.png` + `screen_bg.png` + 6 botões |
| 🟠 Logo depois | Ovo e Filhote | 8 estados × frames = ~16 PNGs |
| 🟡 Depois | Jovem e Adulto | 10 estados × frames = ~20 PNGs |

---

## 🔊 Sons — já completos ✅

| Arquivo | Quando toca |
|---|---|
| `alarm.mp3` | Sessão de trabalho completa |
| `break_end.mp3` | Pausa termina → notificação "hora de focar" |
| `click.wav` | Ao pressionar qualquer botão |
| `evolve.mp3` | Pet evolui de estágio |
