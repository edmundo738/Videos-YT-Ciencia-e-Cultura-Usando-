# Pack de Vídeos 3D — canal descobre o mundo

Este repositório agora é o **pack de vídeos 3D** (`AGENTE.md` é o manual completo), já configurado para o canal
**canal descobre o mundo**, com a **voz grátis (Kokoro + Whisper)** instalada e com o vídeo de estreia pronto.

## Vídeo pronto

- `projects/como-e-feito-o-asfalto-da-rua/render/video.mp4` — 1080×1920, 24 fps, 2 min 03 s
- `projects/como-e-feito-o-asfalto-da-rua/render/capa.png` — capa vertical
- `projects/como-e-feito-o-asfalto-da-rua/postagem.md` — título, descrição, hashtags, comentário fixado e fontes
- `projects/como-e-feito-o-asfalto-da-rua/` — roteiro, narração, plano de animação e storyboard (36 cenas)

## Voz

- Voz: **pf_dora** (Kokoro, português do Brasil), gerada em `tools/voz.mjs` — tudo dentro de `.voz/` (fora do git).
- Tempos por palavra medidos com **Whisper small** (CTranslate2 int8), cobertura de 95 % das palavras.
- Para trocar a voz: `node tools/voz.mjs gerar projects/<nome> --voz pm_alex` (ou `pm_santa`).

## Comandos

```bash
npm install
node tools/voz.mjs diagnostico            # o PC roda a voz grátis?
node tools/validar.mjs projects/<nome>    # confere o storyboard
node tools/render.mjs projects/<nome> --quadros   # quadros para conferir cena por cena
node tools/render.mjs projects/<nome>             # vídeo final 1080×1920
node tools/render.mjs projects/<nome> --capa 1.2  # capa PNG
npm run preview                           # ver assets e o player no navegador
```

Requisitos do render: **ffmpeg** e um **Chrome/Edge/Brave** (ou `CHROME_PATH` apontando para o executável).
O manual completo, com as regras de roteiro, storyboard e qualidade, está em `AGENTE.md`.

## Estrutura do pack

| Pasta | Para quê |
|---|---|
| `AGENTE.md` | instrções do agente criador de vídeos (fluxo, regras, qualidade) |
| `assets/` | personagens, animações e 57 itens de cenário |
| `engine/` + `tools/` | motor de render, voz, validação e comandos |
| `catalog/` | catálogo dos assets (`RESUMO.md` é o resumo) |
| `docs/` | roteiro viral, storyboard, voz, processos e postagem |
| `config/` | identidade do canal (`canal.json`) e voz escolhida (`voz.json`) |
| `projects/` | um vídeo por pasta (dois exemplos + o vídeo do asfalto) |
| `preview/` | páginas para ver personagens e cenário no navegador |
