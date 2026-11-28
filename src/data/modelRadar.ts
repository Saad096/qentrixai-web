/**
 * The model shortlist behind ModelRadar, across the three modalities we
 * actually build on: language, speech and vision.
 *
 * The scores are ordinal rather than measured: they preserve the ordering
 * and rough spacing that published benchmarks and list pricing establish,
 * on a 0-100 scale the reader's weights can act on. The component says so
 * on the page, because a composite score is a number and CLAUDE.md §1.6
 * does not allow inventing one quietly. The September 2026 sources live in
 * /docs/revamp/09-model-landscape.md; the November refresh cites its own
 * sources in the block below.
 *
 * Every axis points the same way -- higher is better -- so cost and latency
 * are inverted. Cheaper scores higher. Faster scores higher. Otherwise the
 * weights stop being legible the moment a reader drags one.
 *
 * How the November numbers were set:
 * - Language quality follows the Artificial Analysis Intelligence Index
 *   (v5) where a model has a published score, mapped linearly: index 65 ->
 *   98, and 1.25 points of score per index point below that.
 * - Cost follows a 3:1 blended list price per million tokens (or per minute
 *   / per character for speech) from the vendor's own pricing page.
 * - Speech recognition quality follows Artificial Analysis WER for hosted
 *   APIs and the Hugging Face Open ASR Leaderboard for open weights.
 *
 * Review cadence: monthly, owned by the AI lead. Bump RADAR_UPDATED and
 * RADAR_REVIEWED_ISO together, and add the new sources below. An entry
 * whose values could not be re-sourced keeps its previous values and is
 * listed under "Carried forward".
 *
 * ---------------------------------------------------------------------------
 * Sources, all accessed 2026-11-27
 * ---------------------------------------------------------------------------
 * Language, hosted pricing and standing
 *   Anthropic list prices (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5):
 *     https://www.vantasoft.com/resources/llm-prices (checked against
 *     Anthropic's pricing page 2026-11-23)
 *   https://www.greyscript.ai/blog/ai-api-pricing-comparison
 *   https://intelligibberish.com/articles/frontier-llm-api-prices-compared/
 *   https://hireagentic.dev/blog/llm-api-pricing-comparison (Grok 4.7,
 *     Gemini 3.8 Flash intro price and the 2027-01-01 rise)
 *   https://stackcone.com/blog/posts/ai-model-api-pricing-comparison
 *     (AA Index: Fable 5.2 65, Opus 5.5 59, GPT-6.2 Sol 57, Sonnet 5.5 55,
 *     Haiku 5.5 36, GLM-5.3 32, MiniMax M3.1 Flash 29)
 *   https://openai.com/index/introducing-gpt-6-2-astra-sol
 *   https://developers.openai.com/api/docs/models/gpt-6.2-astra
 *   https://artificialanalysis.ai/articles/openai-has-the-2-model-in-the-intelligence-index-with-the-release-of-gpt-6-2-astra-and-gpt-6-2-sol
 *   https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
 *   https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain?full=1
 *   https://www.datacamp.com/blog/gemini-4-neon-vs-gpt-6-2-sol
 *   https://llm.okamomedia.tokyo/en/pricing (Grok 4.7 release date)
 * Language, open weights
 *   https://llmbenchmark.ai/best/open-weight-for-intelligence
 *   https://gpuwerk.com/blog/open-weight-llm-releases-autumn-2026
 *   https://artificialwatch.com/open-weights
 *   https://llm-stats.com/leaderboards/open-llm-leaderboard
 *   https://sysart.consulting/insights/best-open-weight-llms-2026
 *   https://www.classicinformatics.com/blog/best-open-source-llms
 *   https://promptsrush.com/blog/best-open-weight-models
 *   https://www.techverdict.io/articles/best-non-cloud-llms-2026
 *   https://www.llmreference.com/best/open-source
 * Speech
 *   https://artificialanalysis.ai/speech-to-text/non-streaming
 *   https://www.assemblyai.com/benchmarks (AA streaming WER table)
 *   https://getaight.ai/blog/best-speech-to-text-api
 *   https://inferencetribune.com/story/best-speech-to-text-api-2026-by-use-case-batch-voice-agents-analytics-self-hosti
 *   https://elevenlabs.io/pricing/api
 *   https://deepgram.com/pricing
 *   https://lumevoice.com/blog/best-speech-to-text-api/
 *   https://hf-audio-open-asr-leaderboard.hf.space/ (v1.16.3, 2026-11-25)
 *   https://micdrop.dev/blog/top-open-source-speech-to-text-models
 *   https://benchmarks.coval.ai/models/sonic-3.6
 *   https://www.dograh.com/hub/blogs/best-voice-ai-apis
 *   https://developers.openai.com/api/docs/pricing (GPT-Live)
 *   https://www.assemblyai.com/blog/free-open-source-text-to-speech
 *   https://huggingface.co/hexgrad/Kokoro-82M
 *   https://micdrop.dev/blog/top-open-source-text-to-speech-models
 * Vision
 *   https://rfdetr.roboflow.com/ and https://github.com/roboflow/rf-detr
 *   https://builderai.tools/blog/real-time-object-detection-rf-detr-yolo-sam-3
 *   https://docs.ultralytics.com/models/yolo26
 *   https://github.com/facebookresearch/sam3
 *   https://arxiv.org/html/2508.18265 (InternVL3.5)
 *   https://vdf.ai/blog/best-local-vision-models/ (licenses)
 *   https://arxiv.org/html/2607.02770 (Gemma 4 technical report)
 *   https://llm-stats.com/benchmarks/ocrbench
 *
 * Carried forward from September (no current source found, values kept):
 *   Grok 4.7 and Gemini 3.8 Flash quality (no published AA Index score
 *   found); Mistral Small 4, Phi and Whisper large-v3 (all axes); Nova-3
 *   quality; DINOv3, Grounding DINO, Depth Anything 3, Qwen3-VL 8B and
 *   Phi-4 multimodal (all axes); latency on the open language models;
 *   the multimodality axis wherever a model card does not list inputs.
 */

export const RADAR_UPDATED = "November 2026";

/** The day the list was last checked against its sources. */
export const RADAR_REVIEWED_ISO = "2026-11-27";

/** The same day, written out for the page (US format). */
export const RADAR_REVIEWED_LABEL = "November 27, 2026";

/**
 * The visible sources line. It names only where the figures in this file
 * came from (see the source list above): supplier price pages, some of them
 * read through price-comparison sites; the Artificial Analysis index and
 * speech tests; the Hugging Face Open ASR Leaderboard; and the test results
 * model makers publish. The 0-100 scores are ours, built from those, and
 * some are carried forward from September, so the line says so.
 */
export const RADAR_SOURCES =
  "prices from each supplier's published price list (some read through price-comparison sites); text-model quality from the Artificial Analysis Intelligence Index; speech accuracy from Artificial Analysis and the Hugging Face Open ASR Leaderboard; image-model results from the test scores their makers publish. The 0 to 100 fit scores are our own assessment built from these figures, and a few carry over from our September 2026 review. We haven't run these tests ourselves.";

/**
 * How the prices are written (review round 2, defect 7). Suppliers price
 * text per million "tokens"; the page converts to words, a unit a buyer
 * already thinks in, and says how. Every figure is the listed price x 4/3,
 * rounded: $3 per million tokens -> $4 per million words.
 */
export const RADAR_PRICE_NOTE =
  "Prices are US dollars. Suppliers charge for text in tokens, pieces of words; we converted at the usual rate of about three-quarters of a word per token, so a million words is about 1.33 million tokens, or about 2,000 pages of 500 words. \u201cRead\u201d is what you send the model, \u201cwritten\u201d is what it sends back.";

export type Axis = "quality" | "cost" | "latency" | "sovereignty" | "multimodality";

export type Modality = "language" | "speech" | "vision";

/**
 * Where inference can run. The open/closed split that every leaderboard uses
 * is the wrong one for a buyer: a 1.6T open-weight model that only runs on
 * rented H100s does not put inference inside your boundary any more than a
 * hosted API does. These four tiers are what the sovereignty axis scores.
 */
export type Access = "hosted" | "rack" | "server" | "edge";

export const ACCESS_LABEL: Record<Access, string> = {
  hosted: "Supplier's cloud only",
  rack: "Self-run, needs a server room",
  server: "Self-run, one server",
  edge: "Self-run, small on-site device",
};

export type Candidate = {
  name: string;
  vendor: string;
  access: Access;
  scores: Record<Axis, number>;
  note: string;
};

export const AXES: { key: Axis; label: string; hint: Record<Modality, string> }[] = [
  {
    key: "quality",
    label: "Answer quality",
    hint: {
      language: "How well it reasons and follows instructions",
      speech: "How accurately it hears, or how natural it sounds",
      vision: "How accurately it finds and reads what's in a picture",
    },
  },
  {
    key: "cost",
    label: "Low running cost",
    hint: {
      language: "Cheaper per page of text scores higher",
      speech: "Cheaper per minute of audio scores higher",
      vision: "Less computer time per image scores higher",
    },
  },
  {
    key: "latency",
    label: "Speed",
    hint: {
      language: "How fast it starts answering, every time",
      speech: "How fast it starts transcribing or speaking",
      vision: "How fast it handles each image or video frame",
    },
  },
  {
    key: "sovereignty",
    label: "Keeps data in-house",
    hint: {
      language: "Can run on your own servers, so text never leaves",
      speech: "Recordings can stay on your own servers",
      vision: "Can run on your own computers or on-site devices",
    },
  },
  {
    key: "multimodality",
    label: "Works beyond text",
    hint: {
      language: "Can also read images, audio or video",
      speech: "Can both listen and speak, or pick up tone",
      vision: "Reads words and page layout, not just shapes",
    },
  },
];


export const MODALITIES: { key: Modality; label: string; lede: string }[] = [
  {
    key: "language",
    label: "Text",
    lede:
      "For text, keeping data in-house costs the most. The strongest models you can run yourself need a server room and still trail the best cloud models. Models that fit on one server are a step lower on quality, but far cheaper and fully under your control.",
  },
  {
    key: "speech",
    label: "Voice",
    lede:
      "One model that listens and speaks keeps tone and pacing, but ties you to one supplier. A chain of separate parts (listen, think, speak) is easier to check, and any part can be swapped. Choose speed or control and the list splits along that line.",
  },
  {
    key: "vision",
    label: "Images and video",
    lede:
      "For images, keeping data in-house costs almost nothing. The best models for spotting objects are free to run yourself and small enough for a device on site, so raising \u201cKeeps data in-house\u201d hardly moves the top of this list.",
  },
];

export const CANDIDATES: Record<Modality, Candidate[]> = {
  language: [
    {
      name: "Claude Fable 5.2",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 98, cost: 15, latency: 52, sovereignty: 8, multimodality: 72 },
      note: "About $11 per million words read and $53 per million written. First on the independent quality ranking. Built for long, many-step tasks, and priced for them.",
    },
    {
      name: "GPT-6.2 Astra",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 96, cost: 15, latency: 58, sovereignty: 8, multimodality: 74 },
      note: "About $11 per million words read and $53 per million written. Second on the same ranking. Reads text and images.",
    },
    {
      name: "Gemini 4 Neon",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 93, cost: 38, latency: 74, sovereignty: 10, multimodality: 92 },
      note: "$4 per million words read and $20 per million written. Close behind the top two on quality, and answers quickly. Reads text, images, video and files together.",
    },
    {
      name: "Claude Opus 5.5",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 91, cost: 30, latency: 62, sovereignty: 8, multimodality: 72 },
      note: "About $5.30 per million words read and $27 per million written, the same price however long the document. Just below Gemini 4 Neon on quality.",
    },
    {
      name: "GPT-6.2 Sol",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 88, cost: 50, latency: 72, sovereignty: 8, multimodality: 74 },
      note: "About $2.70 per million words read and $13 per million written. Close to the top models on quality, at a fraction of the price.",
    },
    {
      name: "Claude Sonnet 5.5",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 86, cost: 50, latency: 74, sovereignty: 8, multimodality: 72 },
      note: "About $2.70 per million words read and $13 per million written. The everyday choice: most day-to-day work runs well on a model of this size.",
    },
    {
      name: "Grok 4.7",
      vendor: "xAI",
      access: "hosted",
      scores: { quality: 80, cost: 62, latency: 74, sovereignty: 8, multimodality: 66 },
      note: "About $2.70 per million words read and $8 per million written for normal-length work, double for very long documents. The cheapest writing among the top cloud models.",
    },
    {
      name: "Gemini 3.8 Flash",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 72, cost: 76, latency: 92, sovereignty: 10, multimodality: 90 },
      note: "$1 per million words read and $5 per million written until December 31, then $2 and $10. The fastest to start answering, and takes audio and video.",
    },
    {
      name: "Claude Haiku 5.5",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 62, cost: 94, latency: 90, sovereignty: 8, multimodality: 66 },
      note: "About 13 cents per million words read and 67 cents per million written. Well below the top models on quality, but suits large volumes of simple sorting and form-reading.",
    },
    {
      name: "Kimi K3.1 Pro",
      vendor: "Moonshot",
      access: "rack",
      scores: { quality: 75, cost: 52, latency: 56, sovereignty: 46, multimodality: 64 },
      note: "The highest-quality model you can run yourself, but it needs a server room. Its license adds conditions for large resellers.",
    },
    {
      name: "DeepSeek V4.1 Flash",
      vendor: "DeepSeek",
      access: "rack",
      scores: { quality: 60, cost: 88, latency: 70, sovereignty: 56, multimodality: 50 },
      note: "The highest-quality model that's free to use commercially with no conditions. On DeepSeek's own service, about 40 cents per million words read and $1.60 per million written at peak times.",
    },
    {
      name: "Qwen3.8 Max",
      vendor: "Alibaba",
      access: "rack",
      scores: { quality: 60, cost: 68, latency: 58, sovereignty: 46, multimodality: 50 },
      note: "Very large, and needs a server room. The version you can download reads text only, and its license limits use by companies above a set revenue.",
    },
    {
      name: "GLM-5.3",
      vendor: "Z.ai",
      access: "rack",
      scores: { quality: 59, cost: 70, latency: 60, sovereignty: 46, multimodality: 45 },
      note: "Large, and needs a server room. A smaller version, free to use commercially, also reads images.",
    },
    {
      name: "MiniMax M3.1 Flash",
      vendor: "MiniMax",
      access: "rack",
      scores: { quality: 55, cost: 92, latency: 68, sovereignty: 50, multimodality: 64 },
      note: "About 20 cents per million words read and 80 cents per million written. Firms with over $20M revenue need written permission to use it commercially.",
    },
    {
      name: "Qwen3.8 27B",
      vendor: "Alibaba",
      access: "server",
      scores: { quality: 50, cost: 90, latency: 78, sovereignty: 92, multimodality: 76 },
      note: "Free to use commercially, and reads images and video. Runs on one graphics card in a single server.",
    },
    {
      name: "Mistral Small 4",
      vendor: "Mistral",
      access: "server",
      scores: { quality: 42, cost: 94, latency: 86, sovereignty: 94, multimodality: 52 },
      note: "Small and fast, from a European company. The practical default when data can't leave the building.",
    },
    {
      name: "Gemma 4",
      vendor: "Google",
      access: "edge",
      scores: { quality: 40, cost: 95, latency: 90, sovereignty: 95, multimodality: 74 },
      note: "Free to use commercially, in sizes down to a laptop. Every size reads images. Good for routine questions before a bigger model is needed.",
    },
    {
      name: "Phi",
      vendor: "Microsoft",
      access: "edge",
      scores: { quality: 30, cost: 96, latency: 94, sovereignty: 96, multimodality: 54 },
      note: "Small enough for a laptop or on-site device. Good at deciding whether a question needs a bigger model at all.",
    },
  ],

  speech: [
    {
      name: "MAI-Transcribe-2",
      vendor: "Microsoft",
      access: "hosted",
      scores: { quality: 97, cost: 96, latency: 60, sovereignty: 10, multimodality: 30 },
      note: "Transcription. 2 wrong words in 100 on Artificial Analysis, the fewest listed. $1.67 per 1,000 minutes is an offer that ends December 31.",
    },
    {
      name: "Scribe v3",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 96, cost: 90, latency: 64, sovereignty: 8, multimodality: 32 },
      note: "Transcription of recordings, at $0.20 an hour. Version 2 got 2.2 words in 100 wrong; ElevenLabs reports 27% fewer errors for version 3.",
    },
    {
      name: "Scribe v3 Live",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 95, cost: 89, latency: 92, sovereignty: 8, multimodality: 30 },
      note: "Live transcription, at $0.22 an hour. Its previous version returned text in about a seventh of a second, in more than 90 languages.",
    },
    {
      name: "STT-3.7",
      vendor: "AssemblyAI",
      access: "hosted",
      scores: { quality: 93, cost: 90, latency: 64, sovereignty: 10, multimodality: 44 },
      note: "Transcription. About 2.5 words in 100 wrong, at $0.21 an hour, with the most extras for summarizing calls.",
    },
    {
      name: "Flux",
      vendor: "Deepgram",
      access: "hosted",
      scores: { quality: 82, cost: 82, latency: 94, sovereignty: 12, multimodality: 30 },
      note: "Live transcription that can tell when a caller has finished speaking, in about a quarter of a second. $0.0065 a minute on an offer price.",
    },
    {
      name: "Nova-3",
      vendor: "Deepgram",
      access: "hosted",
      scores: { quality: 82, cost: 88, latency: 84, sovereignty: 12, multimodality: 28 },
      note: "Transcription. $0.0043 a minute for recordings, $0.0048 live on an offer. Budget on the $0.0077 list price.",
    },
    {
      name: "Nemotron 3.5 Transcribe",
      vendor: "NVIDIA",
      access: "server",
      scores: { quality: 86, cost: 94, latency: 58, sovereignty: 94, multimodality: 34 },
      note: "Transcription you can run yourself. About 6 words in 100 wrong on the harder public accuracy tests, close to the best cloud service. 40 languages.",
    },
    {
      name: "Qwen3-ASR 1.7B",
      vendor: "Alibaba",
      access: "server",
      scores: { quality: 85, cost: 96, latency: 70, sovereignty: 95, multimodality: 30 },
      note: "Transcription you can run yourself, with similar accuracy on the same tests. Small, and free to use commercially.",
    },
    {
      name: "Whisper large-v3",
      vendor: "OpenAI",
      access: "server",
      scores: { quality: 74, cost: 94, latency: 54, sovereignty: 95, multimodality: 32 },
      note: "Transcription you can run yourself. Best for recordings rather than live calls, and still the safest default to run in-house.",
    },
    {
      name: "Eleven v4 Turbo",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 94, cost: 46, latency: 84, sovereignty: 8, multimodality: 26 },
      note: "A synthetic voice. Top of a public blind listening test, at $0.04 per 1,000 characters of text read aloud. Starts speaking in about a quarter of a second.",
    },
    {
      name: "Eleven v4",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 96, cost: 30, latency: 60, sovereignty: 8, multimodality: 26 },
      note: "A synthetic voice. The most expressive here, in more than 90 languages, at $0.08 per 1,000 characters of text read aloud.",
    },
    {
      name: "Sonic 3.6",
      vendor: "Cartesia",
      access: "hosted",
      scores: { quality: 88, cost: 62, latency: 80, sovereignty: 10, multimodality: 26 },
      note: "A synthetic voice. Starts speaking in about a quarter of a second, and second of 30 on accuracy in an independent daily test.",
    },
    {
      name: "Orpheus",
      vendor: "Canopy",
      access: "server",
      scores: { quality: 82, cost: 92, latency: 82, sovereignty: 92, multimodality: 24 },
      note: "A synthetic voice you can run yourself, quick to start and free to use commercially. Not updated since December 2025.",
    },
    {
      name: "Kokoro 82M",
      vendor: "Hexgrad",
      access: "edge",
      scores: { quality: 66, cost: 97, latency: 90, sovereignty: 97, multimodality: 20 },
      note: "A small synthetic voice you can run yourself, free to use commercially, and the most downloaded of its kind.",
    },
    {
      name: "GPT-Live",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 88, cost: 60, latency: 90, sovereignty: 8, multimodality: 86 },
      note: "One model that listens and speaks. $0.05 a minute while talking, $0.02 on standby. Ties you to one supplier.",
    },
    {
      name: "Gemini 3.8 Live",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 86, cost: 80, latency: 90, sovereignty: 10, multimodality: 92 },
      note: "One model that listens and speaks. About $0.005 a minute listening and $0.018 speaking, and it can also take video.",
    },
  ],

  vision: [
    {
      name: "RF-DETR-L",
      vendor: "Roboflow",
      access: "server",
      scores: { quality: 92, cost: 92, latency: 86, sovereignty: 92, multimodality: 20 },
      note: "Spots objects in images. The most accurate here on the standard public test, fast on a modest graphics card, and free to use commercially.",
    },
    {
      name: "YOLO26-N",
      vendor: "Ultralytics",
      access: "edge",
      scores: { quality: 58, cost: 97, latency: 98, sovereignty: 96, multimodality: 18 },
      note: "Spots objects in images, and the fastest here, though less accurate. Using it inside closed software needs a paid license.",
    },
    {
      name: "YOLO26-M",
      vendor: "Ultralytics",
      access: "server",
      scores: { quality: 76, cost: 90, latency: 86, sovereignty: 90, multimodality: 18 },
      note: "Spots objects in images, accurately and fast. Closed software needs a paid license; RF-DETR's small version matches it for free.",
    },
    {
      name: "SAM 3.1",
      vendor: "Meta",
      access: "server",
      scores: { quality: 88, cost: 78, latency: 56, sovereignty: 86, multimodality: 34 },
      note: "Outlines every object you name in words, and follows many at once in video. Its own license, with some uses excluded.",
    },
    {
      name: "DINOv3",
      vendor: "Meta",
      access: "server",
      scores: { quality: 78, cost: 86, latency: 74, sovereignty: 92, multimodality: 22 },
      note: "A starting point for a custom model when you have images but almost none labeled.",
    },
    {
      name: "Grounding DINO",
      vendor: "IDEA",
      access: "server",
      scores: { quality: 68, cost: 80, latency: 60, sovereignty: 90, multimodality: 46 },
      note: "Describe an object in words and it labels your images for you, which saves weeks of manual labeling.",
    },
    {
      name: "Depth Anything 3",
      vendor: "TikTok",
      access: "server",
      scores: { quality: 74, cost: 88, latency: 78, sovereignty: 92, multimodality: 20 },
      note: "Judges distance from a single camera, often well enough to skip a second sensor.",
    },
    {
      name: "Qwen3-VL 235B",
      vendor: "Alibaba",
      access: "rack",
      scores: { quality: 92, cost: 58, latency: 44, sovereignty: 50, multimodality: 92 },
      note: "Reads documents and photos of text in 32 languages, the best here on a public text-reading test. Needs a server room. Free to use commercially.",
    },
    {
      name: "InternVL3.5-241B",
      vendor: "Shanghai AI Lab",
      access: "rack",
      scores: { quality: 88, cost: 62, latency: 46, sovereignty: 60, multimodality: 88 },
      note: "Reads documents and images, close behind Qwen3-VL on the same test. Needs a server room. Free to use commercially.",
    },
    {
      name: "Gemma 4 31B",
      vendor: "Google",
      access: "server",
      scores: { quality: 80, cost: 90, latency: 72, sovereignty: 92, multimodality: 86 },
      note: "Reads images and video on one server, and is free to use commercially.",
    },
    {
      name: "Qwen3-VL 8B",
      vendor: "Alibaba",
      access: "server",
      scores: { quality: 72, cost: 92, latency: 76, sovereignty: 92, multimodality: 88 },
      note: "Reads tilted, blurred and dim text on one graphics card, which covers most document work.",
    },
    {
      name: "Phi-4 multimodal",
      vendor: "Microsoft",
      access: "edge",
      scores: { quality: 56, cost: 94, latency: 86, sovereignty: 94, multimodality: 72 },
      note: "Small enough for an on-site device, and good at reading documents and charts.",
    },
    {
      name: "GPT-6.2 Sol vision",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 92, cost: 50, latency: 70, sovereignty: 8, multimodality: 90 },
      note: "The best chart reader here on a public chart-reading test, at the same price as GPT-6.2 Sol.",
    },
    {
      name: "Gemini 4 Neon vision",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 92, cost: 38, latency: 66, sovereignty: 10, multimodality: 96 },
      note: "The strongest here on a public test of long videos, and reads PDFs, charts and audio together.",
    },
  ],
};

/* Equal weights are not "balanced": four cheap axes outvote quality and a
   tiny edge model lands above the frontier ones, which is arithmetic rather
   than advice. The first pass at Balanced did exactly that -- it put Gemma
   above Claude Opus, which is the kind of output that makes a reader stop
   trusting the tool rather than start arguing with it.

   So Balanced means what a buyer means by it: quality is half the vote, cost
   is real, sovereignty is not a requirement. Each preset is a stance, not a
   dial arrangement. On the November data, Balanced and Quality-first put
   hosted models at the top of the language tab; put a real weight on cost,
   latency or sovereignty and the models you can run yourself take it,
   which is the argument. */
export const PRESETS: { label: string; weights: Record<Axis, number> }[] = [
  { label: "Balanced", weights: { quality: 100, cost: 35, latency: 30, sovereignty: 10, multimodality: 25 } },
  { label: "Data stays in-house", weights: { quality: 55, cost: 40, latency: 35, sovereignty: 100, multimodality: 20 } },
  { label: "Lowest cost", weights: { quality: 40, cost: 100, latency: 60, sovereignty: 35, multimodality: 15 } },
  { label: "Fastest replies", weights: { quality: 55, cost: 45, latency: 100, sovereignty: 25, multimodality: 30 } },
  { label: "Best answers", weights: { quality: 100, cost: 10, latency: 25, sovereignty: 5, multimodality: 30 } },
];

export const BANDS: { name: string; min: number; blurb: string }[] = [
  { name: "Use now", min: 75, blurb: "We'd put this in front of your staff or customers" },
  { name: "Worth testing", min: 62, blurb: "Try it on real examples of your own work first" },
  { name: "Keep an eye on", min: 48, blurb: "Not yet; we'd check it again at its next release" },
  { name: "Not for this", min: 0, blurb: "Doesn't suit what you've chosen above" },
];

export function bandOf(score: number) {
  return BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1];
}

export function rank(modality: Modality, weights: Record<Axis, number>) {
  const total = AXES.reduce((sum, a) => sum + weights[a.key], 0) || 1;
  return CANDIDATES[modality]
    .map((m) => ({
      ...m,
      score: Math.round(
        AXES.reduce((sum, a) => sum + m.scores[a.key] * weights[a.key], 0) / total
      ),
    }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}
