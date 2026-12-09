import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "AIChatPlugin",
  "description": "Interactive chat with language models in Paella Player."
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "esupvpaellaaichat",
    "text": "es.upv.paella.ai.chat"
  }, {
    "depth": 3,
    "slug": "technologies",
    "text": "Technologies"
  }, {
    "depth": 3,
    "slug": "configuration",
    "text": "Configuration"
  }, {
    "depth": 3,
    "slug": "model-settings-user-configurable-in-the-ui",
    "text": "Model settings (user-configurable in the UI)"
  }];
}
function _createMdxContent(props) {
  const {Fragment} = props.components || ({});
  if (!Fragment) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    "set:html": "<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"esupvpaellaaichat\">es.upv.paella.ai.chat</h2><a class=\"sl-anchor-link\" href=\"#esupvpaellaaichat\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “es.upv.paella.ai.chat”</span></a></div>\n<p><strong>ID:</strong> <code dir=\"auto\">es.upv.paella.ai.chat</code></p>\n<p>Provides an interactive chat that allows the user to ask questions about the video content. Uses the video captions as RAG context for the model responses.</p>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"technologies\">Technologies</h3><a class=\"sl-anchor-link\" href=\"#technologies\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Technologies”</span></a></div>\n<ul>\n<li><strong>WebLLM</strong> (<code dir=\"auto\">@mlc-ai/web-llm</code>) — Runs language models directly in the browser via WebGPU.</li>\n<li><strong>LangChain</strong> (<code dir=\"auto\">@langchain/community</code>, <code dir=\"auto\">@langchain/openai</code>) — Abstraction layer for language models. Supports two backends:\n<ul>\n<li><code dir=\"auto\">webllm</code>: local model running in the browser (default: <code dir=\"auto\">Qwen2.5-3B-Instruct-q4f16_1-MLC</code>).</li>\n<li><code dir=\"auto\">openai</code>: OpenAI-compatible API (requires URL and API key).</li>\n</ul>\n</li>\n<li><strong>Preact</strong> — Chat UI.</li>\n<li><strong>Paella Captions API</strong> — Builds a RAG from the video captions to provide context to the model.</li>\n</ul>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"configuration\">Configuration</h3><a class=\"sl-anchor-link\" href=\"#configuration\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Configuration”</span></a></div>\n<div class=\"expressive-code\"><link rel=\"stylesheet\" href=\"/_astro/ec.v4551.css\"><script type=\"module\" src=\"/_astro/ec.p1z7b.js\"></script><figure class=\"frame not-content\"><figcaption class=\"header\"></figcaption><pre data-language=\"json\"><code><div class=\"ec-line\"><div class=\"code\"><span style=\"--0:#D6DEEB;--1:#403F53\">{</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">    </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"plugins\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: {</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">        </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"es.upv.paella.ai.chat\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: {</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">            </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"enabled\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: </span><span style=\"--0:#FF6A83;--1:#A24848\">true</span><span style=\"--0:#D6DEEB;--1:#403F53\">,</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">            </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"chat\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: {</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">                </span><span style=\"--0:#7FDBCA;--1:#096E72\">\"enabled\"</span><span style=\"--0:#D6DEEB;--1:#403F53\">: </span><span style=\"--0:#FF6A83;--1:#A24848\">true</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\"><span style=\"--0:#D6DEEB;--1:#403F53\">            </span></span><span style=\"--0:#D6DEEB;--1:#403F53\">}</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\"><span style=\"--0:#D6DEEB;--1:#403F53\">        </span></span><span style=\"--0:#D6DEEB;--1:#403F53\">},</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\">        </span><span style=\"--0:#FFFFFF;--1:#984E4D\">...</span></div></div><div class=\"ec-line\"><div class=\"code\"><span class=\"indent\"><span style=\"--0:#D6DEEB;--1:#403F53\">    </span></span><span style=\"--0:#D6DEEB;--1:#403F53\">}</span></div></div><div class=\"ec-line\"><div class=\"code\"><span style=\"--0:#D6DEEB;--1:#403F53\">}</span></div></div></code></pre><div class=\"copy\"><button title=\"Copy to clipboard\" data-copied=\"Copied!\" data-code=\"{    &#x22;plugins&#x22;: {        &#x22;es.upv.paella.ai.chat&#x22;: {            &#x22;enabled&#x22;: true,            &#x22;chat&#x22;: {                &#x22;enabled&#x22;: true            }        },        ...    }}\"><div></div></button></div></figure></div>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"model-settings-user-configurable-in-the-ui\">Model settings (user-configurable in the UI)</h3><a class=\"sl-anchor-link\" href=\"#model-settings-user-configurable-in-the-ui\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Model settings (user-configurable in the UI)”</span></a></div>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<table><thead><tr><th>Setting</th><th>Default value</th><th>Description</th></tr></thead><tbody><tr><td><code dir=\"auto\">modelType</code></td><td><code dir=\"auto\">\"webllm\"</code></td><td>Backend: <code dir=\"auto\">\"webllm\"</code> or <code dir=\"auto\">\"openai\"</code></td></tr><tr><td><code dir=\"auto\">model</code></td><td><code dir=\"auto\">\"Qwen2.5-3B-Instruct-q4f16_1-MLC\"</code></td><td>Model name</td></tr><tr><td><code dir=\"auto\">openAIURL</code></td><td><code dir=\"auto\">\"https://api.openai.com/v1\"</code></td><td>Base URL for OpenAI API</td></tr><tr><td><code dir=\"auto\">openAIPasswd</code></td><td><code dir=\"auto\">\"\"</code></td><td>API key for OpenAI</td></tr><tr><td><code dir=\"auto\">temperature</code></td><td><code dir=\"auto\">1.0</code></td><td>Generation temperature</td></tr><tr><td><code dir=\"auto\">maxTokens</code></td><td><code dir=\"auto\">4000</code></td><td>Maximum response tokens</td></tr><tr><td><code dir=\"auto\">systemPrompt</code></td><td><em>(default prompt)</em></td><td>System instruction</td></tr></tbody></table>\n<p>Settings are stored in <code dir=\"auto\">localStorage</code> per user.</p>\n<p><strong>Exported as</strong> <code dir=\"auto\">AIChatPlugin</code>.</p>"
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
const url = "src/content/docs/plugins/ai_chat_plugin.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/plugins/ai_chat_plugin.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/plugins/ai_chat_plugin.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
