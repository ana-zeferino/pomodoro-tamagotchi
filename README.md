# Pomodoro Tamagotchi

App de Pomodoro com estética de tamagotchi pixel art. Um bichinho virtual evolui conforme você completa sessões de foco.

## Como funciona

- Complete sessões de foco (25 min por padrão) para ganhar pontos de felicidade
- Seu pet evolui por 4 estágios: Ovo → Filhote → Jovem → Adulto
- Abandone sessões ou fique muito tempo inativo e ele fica triste (ou morre)
- Sons e animações acompanham cada evento

## Estágios do pet

| Estágio | Sessões necessárias |
|---|---|
| Ovo | 0–4 |
| Filhote | 5–19 |
| Jovem | 20–49 |
| Adulto | 50+ |

## Rodando o projeto

```bash
pip install -r requirements.txt
python app.py
```

## Gerando o app para macOS

```bash
pip install pyinstaller
pyinstaller "Pomodoro Tamagotchi.spec" --noconfirm
```

O `.app` sai em `dist/` (ignorado pelo git).

## Estrutura do projeto

```
├── app.py                        # Entry point (pywebview)
├── Pomodoro Tamagotchi.spec      # Configuração do PyInstaller
├── requirements.txt
├── src/
│   ├── index.html
│   ├── css/
│   │   └── main.css
│   ├── js/
│   │   ├── app.js                # Controlador principal (UI)
│   │   ├── timer.js              # Lógica do temporizador
│   │   ├── pet.js                # Lógica do pet (estados, evolução)
│   │   ├── store.js              # Persistência e eventos
│   │   ├── audio.js              # Sons
│   │   └── settings.js           # Configurações do usuário
│   └── assets/
│       ├── device/               # Sprites do device (frame, tela, botões)
│       ├── fonts/
│       └── sounds/
└── docs/
    └── ASSETS.md                 # Guia para criação de assets no Procreate
```

## Assets

Os sprites do pet e do device precisam ser criados no Procreate. Veja o guia completo em [docs/ASSETS.md](docs/ASSETS.md).
