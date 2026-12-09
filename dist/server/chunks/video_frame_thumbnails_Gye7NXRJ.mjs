import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "Video frame thumbnails",
  "description": "Learn how to add video frame thumbnails to inspect the video content."
};
function getHeadings() {
  return [];
}
function _createMdxContent(props) {
  return createVNode(Fragment, {});
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent();
}

const url = "src/content/docs/tutorial/video_frame_thumbnails.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/tutorial/video_frame_thumbnails.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/tutorial/video_frame_thumbnails.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
