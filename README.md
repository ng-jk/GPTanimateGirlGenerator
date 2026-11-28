# GPTanimateGirlGenerator

Cover Studio is a local app for making original manga covers with GPT Image. Its Gateward Chronicles profile draws on the supplied cover references: white paper, oversized serif mastheads, looping steel chains, painted cel shading and saturated uniform colors.

## Start the studio

1. Install Node.js 22 or later.
2. Copy `.env.example` to `.env` and set `OPENAI_API_KEY` there to enable generation.
3. Run `npm start` from the repository and open [Cover Studio](http://127.0.0.1:4077).

The reviewed example gallery works without an API key. The app binds to localhost. Generation and review make billable OpenAI API calls. The key stays on the server. [OpenAI Image API guide](https://developers.openai.com/api/docs/guides/image-generation)

## Generate and review

- Choose the ten-cover preset or write a brief for one original character. The preset and its prompts are in [profiles/gateward.json](profiles/gateward.json).
- Add up to three reference crops for visual review. Leave the upload empty to use examples from the included gallery. Enable reference conditioning to use the same images during generation.
- A fresh vision-model request scores each image for style, visible quality and cover format. All three scores must reach 90/100. A failed score supplies a correction for another image. **Continue run** gives unfinished covers more attempts and keeps previous accepted images.
- Review each result and download its PNG or manifest in the app. The local `runs/` folder stores all candidate PNGs, reference images, prompts, scores and image hashes.

The included examples were generated with Codex's built-in GPT image tool and scored by independent Codex subagents against the supplied references. [Example review data](examples/reviews.json) records each accepted version. App runs use the configured API review model, which gives its own scores. The rubric covers visible digital illustration and layout.

## Develop

`npm test` exercises provider contracts and the generation and review loop with mocked model responses. No additional npm packages are required.
