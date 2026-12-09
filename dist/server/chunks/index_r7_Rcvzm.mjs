import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "Integrate Paella Player with your favorite framework",
  "description": "This document describes how to integrate Paella Player with your favorite framework."
};
function getHeadings() {
  return [];
}
function _createMdxContent(props) {
  const _components = {
    p: "p",
    ...props.components
  };
  return createVNode(_components.p, {
    "set:html": "TODO: Complete this"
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
const url = "src/content/docs/integrations/index.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/integrations/index.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/integrations/index.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
