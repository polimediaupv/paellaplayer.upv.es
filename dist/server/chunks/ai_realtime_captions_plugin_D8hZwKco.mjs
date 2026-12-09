import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "RealTimeCaptionsPlugin",
  "description": "Real-time AI-generated captions in Paella Player."
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "esupvpaellaairealtimecaptions",
    "text": "es.upv.paella.ai.realTimeCaptions"
  }, {
    "depth": 3,
    "slug": "technologies",
    "text": "Technologies"
  }, {
    "depth": 3,
    "slug": "workflow",
    "text": "Workflow"
  }, {
    "depth": 3,
    "slug": "configuration",
    "text": "Configuration"
  }];
}
function _createMdxContent(props) {
  const {Fragment} = props.components || ({});
  if (!Fragment) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    "set:html": "<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"esupvpaellaairealtimecaptions\">es.upv.paella.ai.realTimeCaptions</h2><a class=\"sl-anchor-link\" href=\"#esupvpaellaairealtimecaptions\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “es.upv.paella.ai.realTimeCaptions”</span></a></div>\n<p><strong>ID:</strong> <code dir=\"auto\">es.upv.paella.ai.realTimeCaptions</code></p>\n<p>Generates real-time captions by transcribing the video audio using a speech recognition model that runs locally in the browser.</p>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"technologies\">Technologies</h3><a class=\"sl-anchor-link\" href=\"#technologies\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Technologies”</span></a></div>\n<ul>\n<li><strong>Voxtral Mini 4B</strong> (<code dir=\"auto\">onnx-community/Voxtral-Mini-4B-Realtime-2602-ONNX</code>) — Multimodal speech recognition model by Mistral, running in ONNX format.</li>\n<li><strong>Hugging Face Transformers.js</strong> (<code dir=\"auto\">@huggingface/transformers</code>) — Runtime for ONNX model inference in the browser with <strong>WebGPU</strong> support.</li>\n<li><strong>Web Audio API</strong> — Audio capture from the player via <code dir=\"auto\">AudioWorkletNode</code> with:\n<ul>\n<li>Mono conversion.</li>\n<li>Anti-aliasing filter (8th-order Butterworth).</li>\n<li>Linear resampling to 16 kHz.</li>\n</ul>\n</li>\n<li><strong>Preact</strong> — Control UI (load model, start/stop transcription).</li>\n<li><strong>Paella Transcript API</strong> — Generated captions are inserted into the interactive transcript panel of the player (<code dir=\"auto\">es.upv.paella.transcriptInteractiveAreaPlugin</code>).</li>\n</ul>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"workflow\">Workflow</h3><a class=\"sl-anchor-link\" href=\"#workflow\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Workflow”</span></a></div>\n<ol>\n<li>The user opens the panel and clicks “Load Model”.</li>\n<li>The ONNX model is downloaded (~<code dir=\"auto\">q4f16</code> files) and initialized in WebGPU.</li>\n<li>When transcription starts, video audio is captured via <code dir=\"auto\">AudioWorklet</code>.</li>\n<li>The model processes audio in ~6-second chunks and generates streaming text.</li>\n<li>Text fragments are inserted as transcript entries synchronized with the video time.</li>\n</ol>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"configuration\">Configuration</h3><a class=\"sl-anchor-link\" href=\"#configuration\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Configuration”</span></a></div>\n<div class=\"expressive-code\"><link rel=\"stylesheet\" href=\"/_astro/ec.v4551.css\"><script type=\"module\" src=\"/_astro/ec.p1z7b.js\"></script><figure class=\"frame not-content\"><figcaption class=\"header\"></figcaption><pre data-language=\"json\"><code><div class=\"ec-line\"><div class=\"code\"><span style=\"--0:#D6DEEB;--1:#403F53\">{</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">    </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"plugins\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: {</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">        </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"es.upv.paella.ai.realTimeCaptions\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: {</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">            </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"enabled\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: </span><span style=\"--0:#FF6A83;--1:#A24848\">true</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\"><span style=\"--0:#D6DEEB;--1:#403F53\">        </span></span><span style=\"--0:#D6DEEB;--1:#403F53\">},</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">        </span><span style=\"--0:#FFFFFF;--1:#984E4D\">...</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\"><span style=\"--0:#D6DEEB;--1:#403F53\">    </span></span><span style=\"--0:#D6DEEB;--1:#403F53\">}</span></div></div><div class=\"ec-line\"><div class=\"code\"><span style=\"--0:#D6DEEB;--1:#403F53\">}</span></div></div></code></pre><div class=\"copy\"><button title=\"Copy to clipboard\" data-copied=\"Copied!\" data-code=\"{    &#x22;plugins&#x22;: {        &#x22;es.upv.paella.ai.realTimeCaptions&#x22;: {            &#x22;enabled&#x22;: true        },        ...    }}\"><div></div></button></div></figure></div>\n<blockquote>\n<p><strong>Note:</strong> Requires the <code dir=\"auto\">es.upv.paella.transcriptInteractiveAreaPlugin</code> plugin to be enabled in the player configuration to display the generated captions.</p>\n</blockquote>\n<p><strong>Exported as</strong> <code dir=\"auto\">RealTimeCaptionsPlugin</code>.</p>"
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
function _missingMdxReference(id, component) {
  throw new Error("Expected " + ("component" ) + " `" + id + "` to be defined: you likely forgot to import, pass, or provide it.");
}
const url = "src/content/docs/plugins/ai_realtime_captions_plugin.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/plugins/ai_realtime_captions_plugin.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/plugins/ai_realtime_captions_plugin.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
