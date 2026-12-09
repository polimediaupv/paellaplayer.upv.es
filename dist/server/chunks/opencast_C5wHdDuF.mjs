import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "Opencast Integration",
  "description": "Integrate Paella Player with Opencast"
};
function getHeadings() {
  return [{
    "depth": 3,
    "slug": "how-it-works",
    "text": "How It Works"
  }, {
    "depth": 3,
    "slug": "contribution",
    "text": "Contribution"
  }];
}
function _createMdxContent(props) {
  const {Fragment} = props.components || ({});
  if (!Fragment) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    "set:html": "<p>The integration with Opencast is currently available in the Opencast repository: <a href=\"https://github.com/opencast/opencast/tree/develop/modules/engage-paella-player-7\">Opencast GitHub Repository</a>.</p>\n<p>This integration consists of a player that uses the Search API to retrieve video-related data. Additionally, it includes a series of plugins that enhance the functionality of the player. These plugins allow for features such as:</p>\n<ul>\n<li><strong>Customizable video playback</strong>: Adjust playback settings to suit different use cases.</li>\n<li><strong>Multi-stream support</strong>: Display multiple video streams simultaneously, such as presenter and presentation views.</li>\n<li><strong>Accessibility features</strong>: Support for captions, transcripts, and keyboard navigation.</li>\n</ul>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"how-it-works\">How It Works</h3><a class=\"sl-anchor-link\" href=\"#how-it-works\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “How It Works”</span></a></div>\n<ol>\n<li><strong>Search API</strong>: The player communicates with the Opencast Search API to fetch metadata and video streams for playback.</li>\n<li><strong>Plugins</strong>: The integration includes plugins that extend the player’s capabilities, such as analytics, custom layouts, and user interaction tools.</li>\n<li><strong>Configuration</strong>: The player can be configured to match the specific requirements of your Opencast installation.</li>\n</ol>\n<div class=\"sl-heading-wrapper level-h3\"><h3 id=\"contribution\">Contribution</h3><a class=\"sl-anchor-link\" href=\"#contribution\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Contribution”</span></a></div>\n<p>If you want to contribute to the integration or report issues, please visit the <a href=\"https://github.com/opencast/opencast/issues\">Opencast GitHub Issues page</a>.</p>"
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
const url = "src/content/docs/integrations/opencast.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/integrations/opencast.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/integrations/opencast.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
