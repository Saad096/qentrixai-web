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
 *   https://vdf.ai/blog/best-local-vision-models/ (licences)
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
  hosted: "hosted API",
  rack: "open weights, rack",
  server: "open weights, one server",
  edge: "open weights, edge",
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
    label: "Quality",
    hint: {
      language: "Reasoning, instruction following, tool use",
      speech: "Word error rate, or naturalness for synthesis",
      vision: "Benchmark standing on its own task",
    },
  },
  {
    key: "cost",
    label: "Cost",
    hint: {
      language: "Lower spend per million tokens scores higher",
      speech: "Lower spend per minute or per million characters",
      vision: "Lower compute per frame or per page",
    },
  },
  {
    key: "latency",
    label: "Latency",
    hint: {
      language: "Time to first token, and tail behaviour",
      speech: "Time to first partial, or to first audio",
      vision: "Milliseconds per frame at production resolution",
    },
  },
  {
    key: "sovereignty",
    label: "Sovereignty",
    hint: {
      language: "Can inference run inside your own boundary",
      speech: "Can audio stay on your infrastructure",
      vision: "Can it run on your own hardware, including edge",
    },
  },
  {
    key: "multimodality",
    label: "Multimodality",
    hint: {
      language: "Native inputs and outputs beyond text",
      speech: "Handles both directions, or reasons about audio",
      vision: "Reads language and layout, not just pixels",
    },
  },
];


export const MODALITIES: { key: Modality; label: string; lede: string }[] = [
  {
    key: "language",
    label: "Language",
    lede:
      "The tier where sovereignty costs the most. The strongest open-weight models are 700B to 2.8T parameters, so they are open by licence and rented in practice, and on the independent index they still trail the hosted frontier by a clear margin. The models you can actually run on one server sit a step below that again on quality and a long way above on everything else.",
  },
  {
    key: "speech",
    label: "Speech",
    lede:
      "Two pipelines, not one. Speech-to-speech behind a single socket keeps tone and pacing a transcript throws away. A cascaded stack keeps deterministic barge-in, per-stage traces and the freedom to swap any one stage. Weight latency against control and the list splits along that seam.",
  },
  {
    key: "vision",
    label: "Vision",
    lede:
      "The modality where sovereignty is nearly free. The strongest detectors and segmenters are open-weight, permissively licensed and small enough for a Jetson. Push sovereignty to the top here and the top of the list barely moves: the hosted models drop off and the open ones that were already winning stay put. On the language tab the same drag inverts the whole ranking.",
  },
];

export const CANDIDATES: Record<Modality, Candidate[]> = {
  language: [
    {
      name: "Claude Fable 5.2",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 98, cost: 15, latency: 52, sovereignty: 8, multimodality: 72 },
      note: "$8/$40 per million. Tops the Artificial Analysis Intelligence Index at 65. Built for long agentic runs, and priced for them.",
    },
    {
      name: "GPT-6.2 Astra",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 96, cost: 15, latency: 58, sovereignty: 8, multimodality: 74 },
      note: "$8/$40 per million. Second on the same index, and on most of its cost-per-task frontier. Text and images in.",
    },
    {
      name: "Gemini 4 Neon",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 93, cost: 38, latency: 74, sovereignty: 10, multimodality: 92 },
      note: "$3/$15 per million. Scores 61 on the index at around 110 output tokens a second. Text, images, video and files in one 1M window.",
    },
    {
      name: "Claude Opus 5.5",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 91, cost: 30, latency: 62, sovereignty: 8, multimodality: 72 },
      note: "$4/$20 per million, flat across the 1M context window. Scores 59, level with Neon on the coding-agent index.",
    },
    {
      name: "GPT-6.2 Sol",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 88, cost: 50, latency: 72, sovereignty: 8, multimodality: 74 },
      note: "$2/$10 per million. Scores 57, the level of the previous Astra at about 15% of its cost per task.",
    },
    {
      name: "Claude Sonnet 5.5",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 86, cost: 50, latency: 74, sovereignty: 8, multimodality: 72 },
      note: "$2/$10 per million. The workhorse tier: most production traffic ends up here rather than on Opus.",
    },
    {
      name: "Grok 4.7",
      vendor: "xAI",
      access: "hosted",
      scores: { quality: 80, cost: 62, latency: 74, sovereignty: 8, multimodality: 66 },
      note: "$2/$6 per million under 200K tokens, double above. Output pricing is the cheapest of the frontier hosted tier.",
    },
    {
      name: "Gemini 3.8 Flash",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 72, cost: 76, latency: 92, sovereignty: 10, multimodality: 90 },
      note: "$0.75/$3.75 per million until 31 December, then $1.50/$7.50. Leads time to first token and takes audio and video.",
    },
    {
      name: "Claude Haiku 5.5",
      vendor: "Anthropic",
      access: "hosted",
      scores: { quality: 62, cost: 94, latency: 90, sovereignty: 8, multimodality: 66 },
      note: "$0.10/$0.50 per million up to 100K tokens. Scores 36, where high-volume classification and extraction belong.",
    },
    {
      name: "Kimi K3.1 Pro",
      vendor: "Moonshot",
      access: "rack",
      scores: { quality: 75, cost: 52, latency: 56, sovereignty: 46, multimodality: 64 },
      note: "2.8T parameters, 104B active. The top open-weight model on the index at 46.6, under a licence with terms for large API resellers.",
    },
    {
      name: "DeepSeek V4.1 Flash",
      vendor: "DeepSeek",
      access: "rack",
      scores: { quality: 60, cost: 88, latency: 70, sovereignty: 56, multimodality: 50 },
      note: "The highest-scoring open model under a plain MIT licence, at 32.4. $0.30/$1.20 per million at peak on DeepSeek's own API.",
    },
    {
      name: "Qwen3.8 Max",
      vendor: "Alibaba",
      access: "rack",
      scores: { quality: 60, cost: 68, latency: 58, sovereignty: 46, multimodality: 50 },
      note: "2.4T parameters, 95B active, the first Max-class Qwen with open weights. The open checkpoint is text-only, and the licence has revenue clauses.",
    },
    {
      name: "GLM-5.3",
      vendor: "Z.ai",
      access: "rack",
      scores: { quality: 59, cost: 70, latency: 60, sovereignty: 46, multimodality: 45 },
      note: "753B. Scores 31.6, and leads the open models on vendor-reported terminal coding. The smaller Flash build is MIT and takes images.",
    },
    {
      name: "MiniMax M3.1 Flash",
      vendor: "MiniMax",
      access: "rack",
      scores: { quality: 55, cost: 92, latency: 68, sovereignty: 50, multimodality: 64 },
      note: "220B. Scores 29.1 at $0.15/$0.60 per million. Commercial use needs a notice, and written permission above $20M revenue.",
    },
    {
      name: "Qwen3.8 27B",
      vendor: "Alibaba",
      access: "server",
      scores: { quality: 50, cost: 90, latency: 78, sovereignty: 92, multimodality: 76 },
      note: "Apache 2.0, dense, and reads images and video. Fits one 24GB GPU at 4-bit, which no frontier-scale open model does.",
    },
    {
      name: "Mistral Small 4",
      vendor: "Mistral",
      access: "server",
      scores: { quality: 42, cost: 94, latency: 86, sovereignty: 94, multimodality: 52 },
      note: "Small, fast, EU-hosted options. The pragmatic default when the data cannot leave the building.",
    },
    {
      name: "Gemma 4",
      vendor: "Google",
      access: "edge",
      scores: { quality: 40, cost: 95, latency: 90, sovereignty: 95, multimodality: 74 },
      note: "Apache 2.0, from 2.3B to 31B. Every size reads images, and the small ones take audio. A router's second hop.",
    },
    {
      name: "Phi",
      vendor: "Microsoft",
      access: "edge",
      scores: { quality: 30, cost: 96, latency: 94, sovereignty: 96, multimodality: 54 },
      note: "Edge-sized. Good at the classification step that decides whether a bigger model is needed at all.",
    },
  ],

  speech: [
    {
      name: "MAI-Transcribe-2",
      vendor: "Microsoft",
      access: "hosted",
      scores: { quality: 97, cost: 96, latency: 60, sovereignty: 10, multimodality: 30 },
      note: "Recognition. 2.0% WER on Artificial Analysis, the lowest listed. $1.67 per 1,000 minutes is a promotion that ends 31 December.",
    },
    {
      name: "Scribe v3",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 96, cost: 90, latency: 64, sovereignty: 8, multimodality: 32 },
      note: "Recognition. $0.20 an hour in batch. Scribe v2 scored 2.2%; ElevenLabs reports 27% fewer errors for v3.",
    },
    {
      name: "Scribe v3 Live",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 95, cost: 89, latency: 92, sovereignty: 8, multimodality: 30 },
      note: "Recognition, streaming. $0.22 an hour. Its predecessor returned final text in 141ms on the streaming board, across 90-plus languages.",
    },
    {
      name: "STT-3.7",
      vendor: "AssemblyAI",
      access: "hosted",
      scores: { quality: 93, cost: 90, latency: 64, sovereignty: 10, multimodality: 44 },
      note: "Recognition. 2.51% WER at $0.21 an hour, with the strongest transcript-intelligence add-ons on top.",
    },
    {
      name: "Flux",
      vendor: "Deepgram",
      access: "hosted",
      scores: { quality: 82, cost: 82, latency: 94, sovereignty: 12, multimodality: 30 },
      note: "Recognition. A model, not a silence timer, decides end of turn, in about 260ms. $0.0065 a minute on a promotional rate.",
    },
    {
      name: "Nova-3",
      vendor: "Deepgram",
      access: "hosted",
      scores: { quality: 82, cost: 88, latency: 84, sovereignty: 12, multimodality: 28 },
      note: "Recognition. $0.0043 a minute in batch, $0.0048 streaming on a promotion. Budget on the $0.0077 list rate.",
    },
    {
      name: "Nemotron 3.5 Transcribe",
      vendor: "NVIDIA",
      access: "server",
      scores: { quality: 86, cost: 94, latency: 58, sovereignty: 94, multimodality: 34 },
      note: "Recognition, open weights. 6.13% on the harder Open ASR board, where Scribe v2 scores 5.93%. 40 languages, OpenMDW licence.",
    },
    {
      name: "Qwen3-ASR 1.7B",
      vendor: "Alibaba",
      access: "server",
      scores: { quality: 85, cost: 96, latency: 70, sovereignty: 95, multimodality: 30 },
      note: "Recognition, open weights. 6.15% on the same board at 1.7B parameters, under Apache 2.0.",
    },
    {
      name: "Whisper large-v3",
      vendor: "OpenAI",
      access: "server",
      scores: { quality: 74, cost: 94, latency: 54, sovereignty: 95, multimodality: 32 },
      note: "Recognition, open weights. Batch-shaped rather than streaming, and still the safest self-host default.",
    },
    {
      name: "Eleven v4 Turbo",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 94, cost: 46, latency: 84, sovereignty: 8, multimodality: 26 },
      note: "Synthesis. Leads the blind-vote board at $0.04 per 1,000 characters. Vendor figure about 100ms; measured 261ms from outside.",
    },
    {
      name: "Eleven v4",
      vendor: "ElevenLabs",
      access: "hosted",
      scores: { quality: 96, cost: 30, latency: 60, sovereignty: 8, multimodality: 26 },
      note: "Synthesis. The most expressive voice here, with audio tags and 90-plus languages, at $0.08 per 1,000 characters.",
    },
    {
      name: "Sonic 3.6",
      vendor: "Cartesia",
      access: "hosted",
      scores: { quality: 88, cost: 62, latency: 80, sovereignty: 10, multimodality: 26 },
      note: "Synthesis. 278ms mean to first audio and 1.3% WER on an independent daily benchmark, second of 30 on accuracy.",
    },
    {
      name: "Orpheus",
      vendor: "Canopy",
      access: "server",
      scores: { quality: 82, cost: 92, latency: 82, sovereignty: 92, multimodality: 24 },
      note: "Synthesis, open weights. Around 200ms streaming, 100ms with input streaming, Apache 2.0. Last commit December 2025.",
    },
    {
      name: "Kokoro 82M",
      vendor: "Hexgrad",
      access: "edge",
      scores: { quality: 66, cost: 97, latency: 90, sovereignty: 97, multimodality: 20 },
      note: "Synthesis, open weights. 82M parameters under Apache 2.0, and the most downloaded open TTS model.",
    },
    {
      name: "GPT-Live",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 88, cost: 60, latency: 90, sovereignty: 8, multimodality: 86 },
      note: "Speech to speech. $0.05 a minute active, $0.02 on standby. One socket, and your model choice locked to one vendor.",
    },
    {
      name: "Gemini 3.8 Live",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 86, cost: 80, latency: 90, sovereignty: 10, multimodality: 92 },
      note: "Speech to speech. About $0.005 a minute in and $0.018 out, and it takes video on the same connection.",
    },
  ],

  vision: [
    {
      name: "RF-DETR-L",
      vendor: "Roboflow",
      access: "server",
      scores: { quality: 92, cost: 92, latency: 86, sovereignty: 92, multimodality: 20 },
      note: "Detection. 56.5 AP on COCO at 6.8ms a frame on a T4, and 62.2 on the real-world RF100-VL. Apache 2.0.",
    },
    {
      name: "YOLO26-N",
      vendor: "Ultralytics",
      access: "edge",
      scores: { quality: 58, cost: 97, latency: 98, sovereignty: 96, multimodality: 18 },
      note: "Detection. 40.9 AP at 1.7ms on a T4, the fastest here. AGPL-3.0 or a commercial licence.",
    },
    {
      name: "YOLO26-M",
      vendor: "Ultralytics",
      access: "server",
      scores: { quality: 76, cost: 90, latency: 86, sovereignty: 90, multimodality: 18 },
      note: "Detection. 53.1 AP at 4.7ms with an NMS-free head. RF-DETR-S reaches 53.0 at 3.5ms under Apache 2.0.",
    },
    {
      name: "SAM 3.1",
      vendor: "Meta",
      access: "server",
      scores: { quality: 88, cost: 78, latency: 56, sovereignty: 86, multimodality: 34 },
      note: "Segmentation. Masks every instance of a concept named in words. 3.1 tracks many objects at once, faster. Custom licence with use carve-outs.",
    },
    {
      name: "DINOv3",
      vendor: "Meta",
      access: "server",
      scores: { quality: 78, cost: 86, latency: 74, sovereignty: 92, multimodality: 22 },
      note: "Backbone. Where to start when you have a domain and almost no labels.",
    },
    {
      name: "Grounding DINO",
      vendor: "IDEA",
      access: "server",
      scores: { quality: 68, cost: 80, latency: 60, sovereignty: 90, multimodality: 46 },
      note: "Zero-shot annotation. Describe the object in words and it labels your corpus for you.",
    },
    {
      name: "Depth Anything 3",
      vendor: "TikTok",
      access: "server",
      scores: { quality: 74, cost: 88, latency: 78, sovereignty: 92, multimodality: 20 },
      note: "Depth. Monocular scene depth good enough to skip a second sensor on a lot of jobs.",
    },
    {
      name: "Qwen3-VL 235B",
      vendor: "Alibaba",
      access: "rack",
      scores: { quality: 92, cost: 58, latency: 44, sovereignty: 50, multimodality: 92 },
      note: "Multimodal. 92.0 on OCRBench, OCR in 32 languages, Apache 2.0. Still the open pick for documents.",
    },
    {
      name: "InternVL3.5-241B",
      vendor: "Shanghai AI Lab",
      access: "rack",
      scores: { quality: 88, cost: 62, latency: 46, sovereignty: 60, multimodality: 88 },
      note: "Multimodal. 77.7 on MMMU and 90.7 on OCRBench with 28B active, under Apache 2.0.",
    },
    {
      name: "Gemma 4 31B",
      vendor: "Google",
      access: "server",
      scores: { quality: 80, cost: 90, latency: 72, sovereignty: 92, multimodality: 86 },
      note: "Multimodal. 75.8 on MMMU Pro on one server, under Apache 2.0. Images and video in.",
    },
    {
      name: "Qwen3-VL 8B",
      vendor: "Alibaba",
      access: "server",
      scores: { quality: 72, cost: 92, latency: 76, sovereignty: 92, multimodality: 88 },
      note: "Multimodal. Reads tilted, blurred and low-light text on one GPU, which covers most document work.",
    },
    {
      name: "Phi-4 multimodal",
      vendor: "Microsoft",
      access: "edge",
      scores: { quality: 56, cost: 94, latency: 86, sovereignty: 94, multimodality: 72 },
      note: "Multimodal. Small enough for a device, competitive on OCRBench and ChartQA.",
    },
    {
      name: "GPT-6.2 Sol vision",
      vendor: "OpenAI",
      access: "hosted",
      scores: { quality: 92, cost: 50, latency: 70, sovereignty: 8, multimodality: 90 },
      note: "Multimodal. 75.1% on Chartography, the best chart reading here, at $2/$10 per million tokens.",
    },
    {
      name: "Gemini 4 Neon vision",
      vendor: "Google",
      access: "hosted",
      scores: { quality: 92, cost: 38, latency: 66, sovereignty: 10, multimodality: 96 },
      note: "Multimodal. 89.0% on LVBench long video, with PDFs, charts and audio in the same 1M window.",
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
  { label: "Sovereign first", weights: { quality: 55, cost: 40, latency: 35, sovereignty: 100, multimodality: 20 } },
  { label: "Cost first", weights: { quality: 40, cost: 100, latency: 60, sovereignty: 35, multimodality: 15 } },
  { label: "Real time", weights: { quality: 55, cost: 45, latency: 100, sovereignty: 25, multimodality: 30 } },
  { label: "Quality first", weights: { quality: 100, cost: 10, latency: 25, sovereignty: 5, multimodality: 30 } },
];

export const BANDS: { name: string; min: number; blurb: string }[] = [
  { name: "Adopt", min: 75, blurb: "Would put in front of users on this weighting" },
  { name: "Trial", min: 62, blurb: "Worth a bake-off against your own evals" },
  { name: "Assess", min: 48, blurb: "Keep on the list, watch the next release" },
  { name: "Hold", min: 0, blurb: "Not what these weights are asking for" },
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
