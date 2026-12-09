import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import { e as $$CardGrid, f as $$Card } from './Code_DNcj-l5G.mjs';
import 'clsx';

const frontmatter = {
  "title": "Paella Player 8 Documentation",
  "description": "Create your multi-stream video player with Paella Player.",
  "template": "doc"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "first-steps",
    "text": "First Steps"
  }];
}
function _createMdxContent(props) {
  const {Fragment: Fragment$1} = props.components || ({});
  if (!Fragment$1) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    children: [createVNode(Fragment$1, {
      "set:html": "<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"first-steps\">First Steps</h2><a class=\"sl-anchor-link\" href=\"#first-steps\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “First Steps”</span></a></div>\n"
    }), createVNode($$CardGrid, {
      stagger: true,
      children: [createVNode($$Card, {
        title: "Quick Start",
        icon: "pencil",
        "set:html": "<p>Install <code dir=\"auto\">@asicupv/paella-core</code> and <a href=\"/tutorial/quick_start\">create your first player</a>.</p>"
      }), createVNode($$Card, {
        title: "Dual stream videos",
        icon: "add-document",
        "set:html": "<p>Create a <strong>video manifest</strong> file to <a href=\"/tutorial/two_streams\">add multiple streams</a>.</p>"
      }), createVNode($$Card, {
        title: "Install plugins",
        icon: "puzzle",
        "set:html": "<p><a href=\"/tutorial/plugins\">Add plugins</a> from <code dir=\"auto\">@asicupv/paella-basic-plugins</code>, <code dir=\"auto\">@asicupv/paella-slide-plugins</code> and other plugin libraries.</p>"
      }), createVNode($$Card, {
        title: "Style your player",
        icon: "seti:font",
        "set:html": "<p>Learn how to customize your player style <a href=\"/reference/styling_css_variables\">in the styling reference page</a>.</p>"
      })]
    })]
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

const url = "src/content/docs/documentation.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/documentation.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/documentation.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
