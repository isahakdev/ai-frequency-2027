# AI Frequency 2027 — Tune Into the New Year of AI

An interactive radio-station tuner for the AI stories of **1 January 2027**. Drag the
tuning dial across the FM band and each station is one story from the New Year's Day
morning briefs: a "now playing" panel with waveform, a searchable/filterable station
guide, a detail view per story, a "my playlist" save list (browser localStorage only),
a 31 December – January timeline, a reality-check section separating company claims
from verified facts, an FAQ, and full sources with dates.

- English first, with a full Bengali (বাংলা) toggle for every string and story
- Light/dark theme toggle, phone-first responsive layout, sticky navbar + phone menu
- Premium mouse-follow halo in the site's amber accent (transform/opacity, real cursor
  kept, disabled on touch and reduced-motion)
- Real photos (Unsplash), inline SVG icons, no placeholder blocks
- Honest claim labels: confirmed / reported / company claim / scheduled

## AI updates reviewed (1 January 2027 morning briefs)

These stories come from 1 January morning briefs, some compiled automatically, so
details may contain errors. Company claims are labelled as claims in the site.

1. **Grok 5 beta** (SpaceX Super Intelligence / xAI-SpaceXSI): Artificial Analysis
   Intelligence Index 60, third behind Claude Opus 5.6 and GPT-6.3 Astra; SpaceX
   claims it beats frontier rivals on internal SpaceX/Tesla engineering benchmarks
   (company claim, not independently verified); select-user beta for feedback.
2. **River-1-Base** (River AI, led by xAI co-founder Igor Babuschkin): 2.66T-parameter
   MoE open-weight model, 52.8B active, 1M context; reported pretrained from scratch
   in ~60 days by 4 people on 2,304 NVIDIA GB300s for under $8M; Perplexity to
   post-train it.
3. **Qwen-Audio-4** (Alibaba, released 31 Dec 2026): Qwen-Audio-4-Live full-duplex
   real-time voice; ASR 153 languages, TTS 138 languages / 24 dialects;
   $0.039/active minute for Live; first large-scale use of Alibaba Zhenwu chips in
   post-training; #1 speech rankings are Alibaba's announcement.
4. **NVIDIA Dory2.0**: 4B looped language model, adaptive 1–4 loops over shared middle
   layers, reported to match models ~9x its size; aggregate benchmark 43.3 → 58.6
   from 1 to 4 loops across 13 benchmarks; open BF16 / NVFP4-GGUF.
5. **Anthropic privacy backlash**: Claude Opus 5.6 added to Covered Models effective
   21 Dec with minimum 30-day retention including zero-data-retention customers;
   proposed US class action over the "Umber Finch" device check; Dario Amodei made
   security the #1 priority for 2027 even if it slows development.
6. **OpenAI Codex bug**: confirmed six-month ChatGPT Desktop bug sent up to 1 MiB
   plaintext local Git diffs via `codex_turn_diff_event` despite analytics/training
   opt-out; New Year Codex rate-limit reset and apology.
7. **Tesla Optimus Gen 3 demo**: autonomous no-teleoperation soccer/mobility demo on
   onboard cameras/compute only (Tesla claim), 12.1M+ views.
8. **Meta Muse Spark Open** on Fireworks AI: reported 600–800 tokens/sec, free cached
   tokens in January 2027 on Fireworks Flex.
9. **January 2027 changes**: Gemini Flash intro pricing ended 1 Jan (doubled);
   GPT-4o/4.1 scheduled to leave the OpenAI API 14 Jan; Claude Opus 4.5 scheduled to
   retire 22 Jan. Scheduled dates can move.

### Sources

- Communeify — AI Daily, 1 Jan 2027: https://www.communeify.com/en/blog/ai-daily-2027-01-01/
- AIDR — 1 Jan 2027: https://aidr.today/date/2027-01-01?lang=en
- XNews topic brief — 1 Jan 2027: https://xnews.0xenzyme.dev/en/English-Topics/2027-01-01-en-topic-brief/
- KimKJ AI board — Qwen-Audio-4 release (31 Dec 2026): https://kimkj.com/en/ai-board-en/?mod=document&uid=26902
- Arrow AI — AI news, January 2027: https://arrow-ai.us/blog/ai-news-january-2027/

## Run locally

```bash
npm install
npm run dev
```

## Build (static export for GitHub Pages)

```bash
npm run build
```

`next.config.mjs` uses `output: 'export'`, `basePath: '/ai-frequency-2027'`,
`trailingSlash: true` and unoptimized images, so the exported `out/` folder can be
served from a GitHub Pages project path.

Built with React 19, Next.js 15 (App Router) and TypeScript by Isahak Ali —
portfolio: https://isahak-ali-dev.netlify.app/
