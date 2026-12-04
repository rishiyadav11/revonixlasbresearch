# Google AI tools for cartoon-animated educational video: fact sheet

Compiled 2026-12-04 for Revonix Labs (Phase 5).

## How to read this sheet

**How the facts were checked.** The research sandbox could open only `cloud.google.com` directly. Requests to ai.google.dev, blog.google, labs.google, antigravity.google, gemini.google, one.google.com, support.google.com, elevenlabs.io and all third-party sites were blocked by the network.

- **[PRIMARY-READ]** I fetched and read the page myself on 2026-12-04. This covers the Vertex AI / Agent Platform pricing page, the Cloud TTS pricing page, two Google Cloud blog posts and the indemnified-services terms.
- **[SNIPPET]** The fact comes from a web-search extract of the named page (often a Google primary page), not from a full read. These are probably right but should be re-checked live before you sign contracts or set budgets.
- **[UNVERIFIED]** Only a third-party source supports the fact, or the sources conflict.

**FX rate.** USD 1 = INR 92.5. This is an approximation for early December 2026. Search showed mid-market quotes of about 91.4 to 95.6 and I could not get an authoritative live quote, so the rate itself is [UNVERIFIED]. Recompute with the RBI reference rate before you budget.

## 0. The big change since mid-2026: Veo is giving way to Gemini Omni

| Fact | Source (date) |
|---|---|
| Google announced Gemini Omni ("any-to-any", starting with video) at I/O on 2026-05-19. Omni Flash went into public preview on Google Cloud on 2026-06-30 at $0.10/s. | [PRIMARY-READ] https://cloud.google.com/blog/products/ai-machine-learning/nano-banana-2-lite-and-gemini-omni-flash-available (2026-06-30) |
| **Gemini Omni 1.2 Flash became GA on 2026-11-06.** It costs $0.07/s at 720p (30% less than 1.1) and makes clips up to 15 s (up from 10 s). Drafts are made at 360p or 720p and then upscaled to 1080p or 4K. It offers conversational editing, "stronger adherence to image and video references keeps products, characters, and brand details consistent", multi-speaker dialogue with lip-sync, and an imperceptible SynthID watermark. Audio references require allowlisting. | [PRIMARY-READ] https://cloud.google.com/blog/products/ai-machine-learning/gemini-omni-1-2-flash-generally-available (2026-11-06) |
| The Omni Flash launch post claims the model can "Render legible text and graphics directly into video" and draws on Gemini's knowledge of "history, science and cultural context". | [PRIMARY-READ] Cloud blog (2026-06-30) |
| **The Veo 3.1 preview models on the Gemini API (`veo-3.1-generate-preview`, `-fast-`, `-lite-`) were shut down on 2026-10-22.** The docs point users to `gemini-omni-1.2-flash` or to the GA Veo models on Vertex / Gemini Enterprise Agent Platform. | [SNIPPET] https://ai.google.dev/gemini-api/docs/video and https://ai.google.dev/gemini-api/docs/deprecations (read via search, about Nov 2026) |
| `veo-3.1-generate-001` (GA) is still on Vertex / Agent Platform. Its retirement date is "May 4, 2027 or later" and its named replacement is gemini-omni-1.2-flash. | [SNIPPET] https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions (about Nov 2026) |
| Requests to Omni 1.1 Flash are rerouted to 1.2 from 2026-12-03. | [UNVERIFIED] third-party, e.g. https://www.therundown.ai/tools/gemini-omni |

**Implication for Revonix.** For a new pipeline built on the Gemini API, use **Gemini Omni 1.2 Flash**. Veo is reachable only through Vertex AI (GA models), and its deprecation clock is running.

## 1. Video models: capabilities

| Capability | Veo 3.1 (GA, Vertex) | Gemini Omni 1.2 Flash |
|---|---|---|
| Clip length | 4, 6 or 8 s. Reference-image mode is 8 s only. [SNIPPET] docs.cloud.google.com Veo 3.1 page | 3 to 15 s (Gemini app: up to 10 s, 15 s on paid/Ultra). [PRIMARY-READ] Cloud blog 2026-11-06; [SNIPPET] third-party |
| Resolution | 720p and 1080p; 4K only on `veo-3.1-generate-001`. Lite: 720p/1080p, no 4K. [PRIMARY-READ] Vertex pricing | Generates at 360p, 720p or 1080p; upscales to 1080p or 4K. [PRIMARY-READ] Vertex pricing + blog |
| Aspect ratio | 16:9 and 9:16. A forum report says 9:16 fails when reference images are used [UNVERIFIED]. [SNIPPET] Cloud docs | 16:9 and 9:16 (upscale docs). [SNIPPET] docs.cloud.google.com/.../upscale-videos |
| Native audio | Yes (separate "Video + Audio" SKU). [PRIMARY-READ] | Yes, audio is generated with every output. [PRIMARY-READ] blog 2026-06-30 |
| Reference images ("ingredients") | Up to 3 asset images. [SNIPPET] Cloud docs | Image and video references (up to 3 videos per prompt; up to 3 image references for extend in Flow). [SNIPPET] |
| First/last frame | Yes. [SNIPPET] | Yes (3 to 10 s for first/last-frame mode). [SNIPPET] |
| Extend | Yes. Input up to 141 s at 720p per Gemini API docs [SNIPPET]. The "~148 s" total is [UNVERIFIED]. | Yes. Veo Extend in Flow was retired on 2026-11-05; extending now uses Omni 1.2. [SNIPPET] support.google.com/flow/answer/16526234 |
| Editing an existing clip | No (regenerate instead) | Yes: conversational edits such as character swap, relighting, camera angle, video-to-video restyling. [PRIMARY-READ] |
| Watermark | SynthID. [SNIPPET] | SynthID, imperceptible. [PRIMARY-READ] |

## 2. Video pricing (USD per second of output)

All figures below are [PRIMARY-READ] from https://cloud.google.com/vertex-ai/generative-ai/pricing, read 2026-12-04 (the page carries no "last updated" date). Vertex lists the price "/1 count" per output second.

| Model | Audio + video | Video only (silent) | 8 s clip with audio, INR |
|---|---|---|---|
| Veo 3.1 (standard) 720p/1080p | $0.40 | $0.20 | $3.20 = ₹296 |
| Veo 3.1 4K | $0.60 | $0.40 | $4.80 = ₹444 |
| Veo 3.1 Fast 720p / 1080p / 4K | $0.10 / $0.12 / $0.30 | $0.08 / $0.10 / $0.25 | 1080p: $0.96 = ₹89 |
| Veo 3.1 Lite 720p / 1080p | $0.05 / $0.08 | $0.03 / $0.05 | 1080p: $0.64 = ₹59 |
| Veo 3 / Veo 3 Fast | same as 3.1 / 3.1 Fast at 720p and 1080p | | |
| Veo 2 | n/a | $0.50 | |

**Gemini Omni 1.2 Flash** is billed in tokens: video output costs $12.00 per 1M tokens and input costs $1.50 per 1M tokens. Output uses 1,931 / 5,792 / 8,688 / 17,376 tokens per second at 360p / 720p / 1080p / 4K, with audio included. Omni 1.1 cost $17.50 per 1M output tokens. [PRIMARY-READ] Vertex pricing.

The per-second prices below are my arithmetic from those token rates.

| Resolution | USD per second | INR per second | 15 s clip |
|---|---|---|---|
| 360p (draft) | $0.023 | ₹2.1 | $0.35 = ₹32 |
| 720p | $0.0695 | ₹6.4 | $1.04 = ₹96 |
| 1080p | $0.104 | ₹9.6 | $1.56 = ₹145 |
| 4K | $0.209 | ₹19.3 | $3.13 = ₹289 |

- Upscaling 720p to 1080p costs 2,896 tokens per second (about $0.035/s). Upscaling 720p to 4K costs 11,584 tokens per second (about $0.139/s). Upscale input is free.
- On the Gemini API, third parties quote the same rate of about $0.07/s at 720p and say there is **no free tier** for Omni video. [UNVERIFIED] e.g. https://www.wireflow.ai/blog/gemini-omni-flash-1-2-pricing

**Example.** A 5-minute lesson is 300 s. At Omni 720p it costs about $21 (about ₹1,930) of raw generation if every clip works on the first try. Budget 2 to 4 times that for retakes (my assumption; see §9).

**Rate limits.** Third parties report Omni 1.2 Gemini API limits of Tier 1: 8 RPM / 40 RPD, Tier 2: 16 / 200, Tier 3: 40 / 2,000, and none on the free tier. [UNVERIFIED] Vertex AI offers Provisioned Throughput for Omni 1.2. [PRIMARY-READ] blog 2026-11-06.

## 3. Commercial use, minors, watermarking

| Fact | Source |
|---|---|
| Google Cloud's generative AI indemnity covers the Gemini Enterprise Agent Platform API (formerly Vertex AI API) "used with generally available versions of" Codey, Gemini, Imagen, PaLM and Veo. It also covers Google Vids under Workspace. Last modified 2026-07-20. Whether Omni counts under "Gemini" is my reading [UNVERIFIED]. | [PRIMARY-READ] https://cloud.google.com/terms/generative-ai-indemnified-services (2026-07-20) |
| Preview models are not indemnified, because the list says GA only. | same |
| Outputs carry SynthID. No documented way to switch it off. | [PRIMARY-READ] blog 2026-11-06; [UNVERIFIED] for the "cannot disable" part |
| Veo has safety filters, including a "child safety" category and a prominent-person (celebrity) filter. | [SNIPPET] https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/responsible-ai-and-usage-guidelines |
| Veo `personGeneration`: realistic minors need ALLOW_ALL, which is allowlist-gated. Developers on the forum report blocks even for fictional teenage characters. | [SNIPPET] https://discuss.ai.google.dev/t/request-allowlist-access-for-veo-persongeneration-allow-all-minors-fictional-characters/181188 (forum posts, not policy) |
| Gemini Apps policy bans sexual or exploitative content involving minors, "real, AI-generated, or cartoon". | [SNIPPET] https://support.google.com/gemini/answer/16625148 |
| Omni: uploading or editing images that contain minors is not supported in the EEA, Switzerland or the UK. | [UNVERIFIED] third-party guide |
| Archived Gemini API terms (Dec 2024) say you must be 18+ to use the APIs and bar use in services "directed at" under-18s. Check the current terms. This matters for a K-12 product: the obligation is on you as developer, but it may limit API use inside a kids-facing app. | [SNIPPET] https://ai.google.dev/gemini-api/terms-archive/terms_12_20_24 (2024-12-20, possibly superseded) |

**Practical point.** Stylised cartoon children (not photoreal) are generally less likely to trip the filters. Design non-human or adult mascot presenters to lower the risk. This is my recommendation, not a sourced fact.

## 4. Google Flow (labs.google/flow)

Flow is Google Labs' AI filmmaking app, launched at I/O 2025 ([SNIPPET] https://techcrunch.com/2025/05/20/google-debuts-an-ai-powered-video-tool-called-flow). It now runs mainly on Omni Flash 1.2, with Veo 3.1 Lite still available.

**Features** [SNIPPET, various 2026]:
- Text, image or frames to video
- Ingredients / references for consistent characters
- Scenebuilder to assemble clips into sequences
- Extend (Omni 1.2, paid plans)
- Start/end frame (web only)
- Video-to-video editing (10 s selection; 15 s on paid plans)
- Upscale
- Nano Banana images
- Mobile apps, listed on India's App Store and Play Store as of 2026-11-29 [UNVERIFIED]
- Camera-control presets could not be confirmed for the current version [UNVERIFIED].

**Credit costs** ([SNIPPET] https://support.google.com/flow/answer/16526234, about Nov/Dec 2026):

| Generation | Credits |
|---|---|
| Omni Flash 1.2, 720p, clips up to 10 s | 3 per second (all users) |
| Omni 1.2, seconds 11 to 15 (paid plans only) | 6 per second |
| Omni 360p | 1 per second [UNVERIFIED, third-party] |
| Extend | 3 per added second (720p) |
| Upscale to 1080p (1 to 10 s) | 0 |
| Upscale to 4K (Ultra only) | 50 flat |
| Veo 3.1 Lite (4/6/8 s, 720p) | 10 per generation (Ultra: 5) |
| Editing an uploaded or generated video (Omni 1.1 table, "retiring") | 40 |

- Veo 3.1 Fast, Veo 3.1 Quality and Omni 1.1 are reported to retire from Flow on **2026-12-05**. [UNVERIFIED, third-party: https://github.com/ffroliva/gflow-cli]
- Older help-page versions show different tables, so check the in-app Settings for current costs. Credits are charged per generation, refresh each billing cycle and do not roll over.

**Plans and credits:**

| Plan | India price | USD | Flow credits per month |
|---|---|---|---|
| Free | ₹0 | $0 | 50 per day (plus 100/mo per the India table) |
| Google AI Plus | ₹399/mo | $4.99 [UNVERIFIED] | 200 |
| Google AI Pro | ₹1,950/mo (≈ $21) | $19.99 | 1,000 |
| Google AI Ultra (5x) | ₹6,500/mo (≈ $70) | $99.99 | 10,000 |
| Google AI Ultra (20x) | ₹19,500/mo (≈ $211) | $199.99 | 25,000 |

Sources for the plans table:
- India prices: [SNIPPET] https://gemini.google/in/subscriptions/?hl=en-IN (page about 9 days old on 2026-12-04) and https://one.google.com/intl/en_in/about/google-ai-plans/
- USD prices: [SNIPPET] https://gemini.google/subscriptions/ and the I/O post https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions/ (2026-05-19; the top tier was cut from $250 to $200 and a $100 tier was added)
- Pro and Ultra also include monthly Google Cloud credits of $10 (Pro), $40 (Ultra 5x) and $100 (Ultra 20x). [SNIPPET]
- Pro and Ultra users can buy "AI credits" for extra usage in Gemini, Flow and Antigravity. Plus users cannot. [SNIPPET] https://support.google.com/googleone/answer/16287445

**What the credits buy (my arithmetic).** Pro's 1,000 credits ≈ 333 s of 720p Omni ≈ 5.5 minutes of raw footage a month, before retakes. Ultra 5x ≈ 55 minutes a month, which is far cheaper per second than the API (₹6,500 / 3,333 s ≈ ₹2/s against ₹6.4/s on the API). However, Flow is a consumer UI. Automating it through browser scripts ("google-flow-mcp", "gflow-cli" on GitHub) is unofficial and likely breaches the terms, so do not build production on it.

## 5. Gemini app video generation

- Google no longer publishes a fixed daily video count. Limits are compute-based, refresh every 5 hours, and are capped by a weekly limit. Relative to free: Plus = 2x, Pro = 4x, Ultra = 5x or 20x of Pro. [SNIPPET] https://gemini.google/in/subscriptions/ ; https://www.freeanswers.io/gemini-video-generation-limit/
- The model is Omni Flash on all paid tiers. Plus gets "limited" access. Clips run 3 to 10 s (15 s on Ultra). [SNIPPET]
- The old Veo-era figures of 3 videos a day (Pro) and 5 a day (Ultra) are obsolete. [SNIPPET] searchenginejournal.com (2025)

## 6. Image models (Nano Banana family)

Prices are per output image, [PRIMARY-READ] from the Vertex pricing page (2026-12-04).

| Model | 512 | 1K | 2K | 4K | Notes |
|---|---|---|---|---|---|
| Nano Banana Pro (Gemini 3 Pro Image) | n/a | $0.134 (₹12.4) | $0.134 | $0.24 (₹22) | Best quality and text rendering |
| Nano Banana 2 (Gemini 3.1 Flash Image) | $0.045 | $0.067 | $0.101 | $0.15 | Deprecated in favour of 2.1 [UNVERIFIED] |
| **Nano Banana 2.1** (GA 2026-10-06 [SNIPPET]) | n/a | **$0.034 (₹3.1)** | $0.05 | $0.113 | Up to 14 reference images [UNVERIFIED] |
| Nano Banana 2 Lite (3.1 Flash-Lite Image, GA 2026-06-30) | n/a | $0.034 | n/a | n/a | Fastest (about 4 s); "maintain character identities ... across multiple swift generations" [PRIMARY-READ] blog 2026-06-30 |
| Nano Banana (Gemini 2.5 Flash Image), legacy | n/a | $30 per 1M output tokens (about $0.039 per image at 1,290 tokens [UNVERIFIED token count]) | | | |
| Imagen 4 Fast / 4 / 4 Ultra | n/a | $0.02 / $0.04 / $0.06 | | | |

- Batch and Flex tiers are cheaper (Nano Banana 2.1 has no Flex). Priority tier costs about 1.8x.
- Nano Banana 2 was reported to hold up to 5 consistent characters and 14 objects. [UNVERIFIED] https://techcrunch.com/2026/02/26/google-launches-nano-banana-2-model-with-faster-image-generation/

**Workflow.** Build a character sheet with Nano Banana, then feed it to Omni or Veo as references. This is the standard way to get consistent characters.

## 7. Google Antigravity

| Item | Fact | Source |
|---|---|---|
| What it is | Google's agent-first development platform. Agents work across editor, terminal and browser; there is a Manager view to run agents in parallel; agents produce "Artifacts" (task lists, plans, walkthroughs, screenshots, browser recordings); knowledge base. Runs on macOS, Windows and Linux. | [SNIPPET] https://developers.googleblog.com/build-with-google-antigravity-our-new-agentic-development-platform/ ; https://antigravity.google/blog/introducing-google-antigravity/ (2025-11-18) |
| Launch | 2025-11-18, alongside Gemini 3 Pro, as a free public preview. | same |
| 2.0 | Announced at I/O on 2026-05-19. Four surfaces: Antigravity 2.0 desktop app (multi-agent orchestration, subagents, built-in browser), the Antigravity IDE, the Antigravity CLI (replaces Gemini CLI; consumer Gemini CLI access ended 2026-06-18 [SNIPPET TNW]) and the Antigravity SDK (preview) for custom agents. Also an AI Studio to Antigravity export path and "Managed Agents" in the Gemini API. | [SNIPPET] https://techcrunch.com/2026/05/19/google-launches-antigravity-2-0-with-an-updated-desktop-app-and-cli-tool-at-io-2026/ (2026-05-19) |
| Status | Out of preview and shipping stable releases. Antigravity 2.0 v2.31.0 is dated 2026-11-09; IDE v2.6.0 is dated 2026-10-26; the IDE is not supported for enterprise. Third parties say the pricing page now treats it as GA [UNVERIFIED]. The SDK is still preview. | [SNIPPET] https://en.wikipedia.org/wiki/Google_Antigravity |
| Pricing | Free (and AI Plus): weekly-refreshing quota with Gemini 4 Hydrogen. Google AI Pro ($19.99 / ₹1,950): quota refreshes every 5 h, higher weekly limit, optional pay-as-you-go AI credits. Ultra ($99.99 / ₹6,500 for 5x the Pro limits; $199.99 / ₹19,500 for 20x): highest limits and full access to partner models. Business via Google Cloud / Gemini Enterprise Agent Platform. Workspace accounts get no Antigravity plan benefits. | [SNIPPET] https://antigravity.google/pricing ; https://antigravity.google/docs/plans/ ; https://antigravity.google/docs/workspace/ |
| Models (current) | Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen (default on free); Claude Sonnet 5.5 and Claude Opus 5.5 (thinking) on paid tiers. Gemini 3.8 Flash was listed until 2026-11-30. | [SNIPPET] antigravity.google/pricing and /docs/models (about Dec 2026) |
| MCP | Antigravity CLI works as an MCP client; Google DevRel showed a Nano Banana 2 Lite MCP server connected to it. Native MCP support inside the desktop app is [UNVERIFIED]. | [SNIPPET] https://medium.com/google-cloud/nano-banana-2-lite-with-mcp-and-antigravity-cli-606e13ae6501 |
| **Can it generate videos itself?** | **No.** It is a coding and agent environment. No official docs show native Veo or Omni generation. Video comes only from writing and running code that calls the Gemini/Vertex APIs, or through MCP servers. Some blogs claim built-in Nano Banana image generation for UI mockups [UNVERIFIED]. | search found no official native-video feature |

**How to use Antigravity to build the Revonix pipeline.** These steps are my design, built from the documented capabilities above. Have Antigravity agents write and test a Python or TypeScript service that does the following:

1. Gemini 3.x/4 text model: generates a lesson script and shot list as JSON, grounded in syllabus PDFs.
2. Nano Banana 2.1 / Pro: produces character sheets and keyframes.
3. Gemini Omni 1.2 Flash API: generates 8 to 15 s shots using the reference images and first/last frames, drafted at 360p or 720p.
4. A QA step uses Gemini video understanding to flag drift or garbled text and regenerate those shots, then upscales the approved ones.
5. Gemini 3.8 Flash TTS (Hindi/English) or ElevenLabs produces narration.
6. Lyria 3 produces the music bed.
7. FFmpeg (or Remotion / Manim for precise diagrams and formulas) composes the final video, burns in captions and uploads through the YouTube Data API.

The agents use Antigravity's terminal and browser to run and visually check renders. The pipeline then runs headless on Cloud Run with Vertex billing. Credits bought for Antigravity do not pay for API calls; the APIs are billed separately.

## 8. Text-to-speech

**Google pricing** ([PRIMARY-READ] https://cloud.google.com/text-to-speech/pricing and the Vertex page, 2026-12-04). Audio costs 25 tokens per second, so 1 minute = 1,500 audio tokens. The per-minute column is my arithmetic and covers output only; input text costs a negligible amount.

| Model | Price | Cost per audio minute |
|---|---|---|
| Gemini 3.8 Flash TTS (Preview), promo through 2026-12-31 | in $0.50 / out $9.00 per 1M tokens | $0.0135 (₹1.25) |
| Gemini 3.8 Flash TTS from 2027-01-01 | in $1 / out $18 per 1M | $0.027 (₹2.5) |
| Gemini 3.8 Flash-Lite TTS (Preview), promo / 2027 | out $6 / $12 per 1M | $0.009 / $0.018 |
| Gemini 2.5 Flash TTS / 2.5 Flash-Lite TTS | in $0.50 / out $10 per 1M | $0.015 |
| Gemini 3.1 Flash TTS (Preview), Gemini 2.5 Pro TTS | in $1 / out $20 per 1M | $0.03 |
| Chirp 3: HD voices | $30 per 1M characters, first 1M chars/month free | about $0.027/min at about 900 chars/min [estimate] |
| Instant custom voice | $60 per 1M characters | |
| WaveNet / Standard | $4 per 1M characters (4M free per month) | |
| Neural2 | $16 per 1M characters | |
| Studio | $160 per 1M characters | |

- Gemini 3.8 Flash TTS features: single- and multi-speaker voices, "line-by-line style direction", voice design and voice replication. [PRIMARY-READ]
- **Hindi:** hi-IN is GA for Gemini-TTS and is also offered in Chirp 3 HD (e.g. `hi-IN-Chirp3-HD-Achernar`). [SNIPPET] https://docs.cloud.google.com/text-to-speech/docs/gemini-tts ; /chirp3-hd
- **Multi-speaker** is limited to 2 speakers per request. [SNIPPET] https://ai.google.dev/gemini-api/docs/speech-generation
- **Hinglish/code-mixing:** no official statement found for TTS [UNVERIFIED]. Gemini 3.5 Transcribe advertises "automatic code-mixing" (speech-to-text only). [PRIMARY-READ]

**ElevenLabs** (all [SNIPPET], third-party aggregators dated 2026; elevenlabs.io was not reachable):

| Plan | USD/mo | INR/mo | Credits (≈ TTS minutes) |
|---|---|---|---|
| Free | $0 | ₹0 | about 10k [UNVERIFIED]; no commercial licence |
| Starter | $6 | ₹555 | 30k (~30 min); commercial licence |
| Creator | $22 | ₹2,035 | 121k (~121 min) |
| Pro | $99 | ₹9,158 | 600k |
| Scale | $299 | ₹27,658 | 1.8M (3 seats) |
| Business | $990 | ₹91,575 | 6M (10 seats) |

- API: about $0.10 per 1K characters (Multilingual v2 / v3) and about $0.05 per 1K (Flash / Turbo). [UNVERIFIED]
- Sources: https://www.cloudzero.com/blog/elevenlabs-pricing/ ; https://bigvu.tv/blog/elevenlabs-pricing-2026-plan-worth/
- Eleven v3 supports 70+ languages including Hindi. [SNIPPET] elevenlabs.io/docs/hi
- No independent Hindi quality benchmark was found [UNVERIFIED]. A blind listening test against Gemini 3.8 Flash TTS is recommended.
- **Cost gap:** Gemini 3.8 Flash TTS costs about $0.0135 to $0.027 per minute, against ElevenLabs API at about $0.09 per minute. Google is roughly 3 to 7 times cheaper.

## 9. Google AI Studio

- AI Studio is the prototyping UI for the Gemini API. It can export projects to Antigravity (since I/O 2026). [SNIPPET] TechCrunch 2026-05-19
- Google Developer Program members can get Cloud credits inside AI Studio. [SNIPPET] https://blog.google/innovation-and-ai/technology/developers-tools/google-cloud-credits-gdp-ai-studio/
- Omni Flash video is available in AI Studio but needs a paid (billing-linked) project; free-tier keys are refused. [UNVERIFIED, multiple third-party sources; one June 2026 outlier says there was a free quota]
- Text models still have a free tier. Veo 3.1 previews were removed from the Gemini API on 2026-10-22 (see §0).

## 10. Other tools

| Tool | Facts | Source |
|---|---|---|
| Lyria (music) | Vertex prices: Lyria 3 Pro full song $0.08; Lyria 3 30-second clip $0.04; Lyria 2 $0.06. Gemini API: `lyria-3-pro-preview` $0.08 per song, `lyria-3-clip-preview` $0.04, no free tier. Lyria 3 Pro launched 2026-03-25. A "Lyria 3.5" in Flow Music is [UNVERIFIED]. | [PRIMARY-READ] Vertex pricing; [SNIPPET] ai.google.dev pricing; [UNVERIFIED] therundown.ai |
| Google Vids | Workspace video editor with AI clips (Omni 1.2), AI avatars (Hindi supported), and AI voiceovers (added 16 languages including Hindi). There is a consumer version. Free-tier allowances are reported inconsistently (e.g. 6 or 10 generations per month) [UNVERIFIED]. Free avatars are US-first. Vids is covered by Google's generative AI indemnity (Workspace). | [SNIPPET] https://workspaceupdates.googleblog.com/search/label/Google%20Vids ; https://support.google.com/docs/answer/16334946 ; [PRIMARY-READ] indemnity page |
| YouTube | Free auto-dubbing for eligible creators (27 languages, opened 2026-02-04), including English↔Hindi with "Expressive Speech". Auto-translated captions in 100+ languages. Live auto-dubbing is a pilot planned for early 2027. Auto-captions are free. | [UNVERIFIED] third-party, e.g. https://utubekit.com/articles/youtube-auto-dubbing-creators-guide |
| Gemini 3.5 Transcribe | STT for caption files, with code-mixing: about $0.0051 per audio-minute (batch) or $0.0089 (live). | [PRIMARY-READ] Vertex pricing |

## 11. Known limitations for educational animation

- **Character drift.** Google itself markets 1.2 as having "stronger adherence to ... references", which implies drift was an issue in 1.1 [PRIMARY-READ]. One informal test says characters drift after 3 to 4 s on most AI animation generators [UNVERIFIED] (https://diyai.io/ai-tools/video-generation/ai-animation-generator/). Mitigation: Nano Banana character sheets, references on every shot, short shots, and first/last-frame chaining.
- **Text in video.** Google claims "legible text and graphics" (Omni) [PRIMARY-READ], and a Picsart quote says "Text stays crisp across frames" (customer testimonial). Academic benchmarks exist that treat visual text rendering as an open problem, but I could not read their numeric results. Do not rely on model-rendered Hindi (Devanagari) text; overlay text in post-production. [UNVERIFIED] VTR-Bench https://arxiv.org/pdf/2610.01499
- **Scientific diagrams and formulas.** An arXiv paper on STEM video tutors says general video models struggle with "layout stability and accurate rendering of symbolic content such as formulas, diagrams" [SNIPPET] https://arxiv.org/pdf/2609.24083. A code-anchored approach (CAGE) is proposed for diagram accuracy [SNIPPET] https://arxiv.org/pdf/2604.09691. Recommendation: generate diagrams and formulas programmatically (Manim, SVG, Remotion) and use AI video only for character and narrative shots.
- **First-try success rate:** **no credible published data found** for Veo or Omni on educational content. Any retake multiplier (e.g. 2 to 4 times) is an assumption that Revonix should measure in a pilot.
- **Safety filters** can block child characters or celebrity-like faces (see §3).
- **Model churn:** the Veo 3.1 Gemini API previews were shut down about 12 months after Veo 3.1 launched (Oct 2025, from memory, [UNVERIFIED]), and Flow retires models with short notice. Build a model-agnostic abstraction layer.
