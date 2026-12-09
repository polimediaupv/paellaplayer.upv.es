import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import { e as $$CardGrid, f as $$Card } from './Code_DNcj-l5G.mjs';
import 'clsx';

const frontmatter = {
  "title": "Paella Player 8",
  "description": "Create your multi-stream video player with Paella Player.",
  "template": "splash",
  "hero": {
    "tagline": "Learn how to create your own multi-stream video player with Paella Player 8!",
    "image": {
      "file": "../../assets/logo_index.webp"
    },
    "actions": [{
      "text": "Examples",
      "link": "/examples/",
      "icon": "right-arrow",
      "variant": "secondary"
    }, {
      "text": "Playground",
      "link": "/playground",
      "icon": "puzzle",
      "variant": "secondary"
    }, {
      "text": "Read the Documentation",
      "link": "/documentation",
      "icon": "external"
    }]
  }
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "next-steps",
    "text": "Next steps"
  }];
}
function _createMdxContent(props) {
  const {Fragment: Fragment$1} = props.components || ({});
  if (!Fragment$1) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    children: [createVNode(Fragment$1, {
      "set:html": "<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"next-steps\">Next steps</h2><a class=\"sl-anchor-link\" href=\"#next-steps\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Next steps”</span></a></div>\n"
    }), createVNode($$CardGrid, {
      stagger: true,
      children: [createVNode($$Card, {
        title: "Tutorials",
        icon: "rocket",
        "set:html": "<p>Follow the <a href=\"/tutorial/vanilla\">tutorials</a> to learn how to create your own player.</p>"
      }), createVNode($$Card, {
        title: "About Paella Player 8",
        icon: "open-book",
        "set:html": "<p>Learn more about the new features in <a href=\"/reference/about_paella_player_8\">Paella Player 8</a>.</p>"
      }), createVNode($$Card, {
        title: "Set up the styles",
        icon: "seti:font",
        "set:html": "<p>Read the <a href=\"/reference/styling_css_variables\">CSS and styling</a> documentation to learn how to set up the styles for your player.</p>"
      }), createVNode($$Card, {
        title: "Check the demos",
        icon: "seti:image",
        "set:html": "<p>Explore the <a href=\"/examples\">demos</a> to see how Paella Player works in different scenarios.</p>"
      }), createVNode($$Card, {
        title: "Integrate with your favorite framework",
        icon: "astro",
        "set:html": "<p>Find out how to integrate Paella Player with your favorite framework in the <a href=\"/integrations\">frameworks</a> documentation.</p>"
      }), createVNode($$Card, {
        title: "Colaborate with Paella Player",
        icon: "seti:git",
        "set:html": "<p>Contribute to the project through <a href=\"https://github.com/polimediaupv/paella-player\">GitHub</a>.</p>"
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

const url = "src/content/docs/index.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/index.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/index.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
