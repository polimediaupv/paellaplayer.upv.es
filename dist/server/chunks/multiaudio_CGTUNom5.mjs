import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "Multi audio",
  "description": "This document describes some considerations about the use of multiple audio tracks in Paella Player."
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "compatibility",
    "text": "Compatibility"
  }, {
    "depth": 2,
    "slug": "integration-with-multi-track-audio",
    "text": "Integration with multi track audio"
  }, {
    "depth": 2,
    "slug": "video-manifest",
    "text": "Video manifest"
  }, {
    "depth": 2,
    "slug": "handle-multiple-audio-tracks",
    "text": "Handle multiple audio tracks"
  }, {
    "depth": 2,
    "slug": "additional-information",
    "text": "Additional information"
  }];
}
function _createMdxContent(props) {
  const {Fragment} = props.components || ({});
  if (!Fragment) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    "set:html": "<p>This document details <code dir=\"auto\">paella-core</code> support for video playback with multiple audio tracks.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"compatibility\">Compatibility</h2><a class=\"sl-anchor-link\" href=\"#compatibility\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Compatibility”</span></a></div>\n<p><code dir=\"auto\">paella-core</code> supports multiple audio tracks through the <a href=\"/reference/stream_provider\"><code dir=\"auto\">StreamProvider</code></a> APIs. However, the underlying video technology being used to play the stream must also support multiple audio tracks. For example, the audio track APIs for <code dir=\"auto\">.mp4</code> files are supported by some browsers, but not all, and for that reason the <a href=\"/plugins/video_plugin_mp4\"><code dir=\"auto\">mp4</code> video plugin</a> does not support multiple audio tracks: the player behaviour would not be the same in all browsers. However, the <code dir=\"auto\">hls</code> video format does allow the use of video streams with multiple audio tracks, so the <a href=\"/plugins/video_plugin_hls\">hls_video_plugin.md</a> does implement this feature.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"integration-with-multi-track-audio\">Integration with multi track audio</h2><a class=\"sl-anchor-link\" href=\"#integration-with-multi-track-audio\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Integration with multi track audio”</span></a></div>\n<p>The integration between the underlying video technology and the <code dir=\"auto\">paella-core</code> APIs for selecting the active audio tracks is done in the implementation of the <a href=\"video_plugin.md\">video format plugins</a>. Specifically, within the API of a video format plugin, the <code dir=\"auto\">async supportsMultiaudio()</code> function must be implemented, which returns a bool value indicating whether the video has multiple audio tracks. In this case, if the format supports multiple audio tracks, this function will return <code dir=\"auto\">true</code> or <code dir=\"auto\">false</code> depending on whether the particular video stream we are playing has multiple audio tracks. If the underlying technology does not support multiple audio tracks, this function will always return <code dir=\"auto\">false</code>, and the rest of the multiple audio API functions will remain unimplemented.</p>\n<p>See the documentation on <a href=\"video_plugin.md\">video plugins</a> to learn more about integrating multiple audio tracks into a video plugin.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"video-manifest\">Video manifest</h2><a class=\"sl-anchor-link\" href=\"#video-manifest\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Video manifest”</span></a></div>\n<p>As you can see in more detail in the document <a href=\"video_maniofest.md\">video_maniofest.md</a>, if the video has several streams, only one of them can contain an audio track. The rest of the videos will have the audio muted. This is due to limitations on certain platforms. For example, on most mobile platforms, it is not possible to play two videos simultaneously if both have audio.</p>\n<p>The stream that is responsible for providing the audio will be the main audio stream, and we use the <code dir=\"auto\">\"role\": \"mainAudio\"</code> attribute to indicate this. If we have several videos with audio tracks, we will obviously have to mark as <code dir=\"auto\">mainAudio</code> the stream that supports multi-track audio technology, in case they are streams of different types.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"handle-multiple-audio-tracks\">Handle multiple audio tracks</h2><a class=\"sl-anchor-link\" href=\"#handle-multiple-audio-tracks\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Handle multiple audio tracks”</span></a></div>\n<p>The easiest way to handle multiple audio tracks is via the <code dir=\"auto\">es.upv.paella.audioSelector</code> plugin, within the <code dir=\"auto\">@asicupv/paella-basic-plugins</code> plugin library. To access these functions programmatically, you can use the APIs of the <a href=\"/reference/stream_provider\">StreamProvider</a> object.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"additional-information\">Additional information</h2><a class=\"sl-anchor-link\" href=\"#additional-information\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Additional information”</span></a></div>\n<ul>\n<li><a href=\"/plugins/video_plugin_hls\">HLS video plugin</a> for information about multiaudio in HLS.</li>\n<li><a href=\"/guides/ffmpeg_multiple_audio_tracks\">Using ffmpeg to generate an HLS with multiple audio tracks</a>.</li>\n<li><a href=\"/guides/wowza_multiple_audio_tracks_smil\">Using wowza and SMIL files to generate an HLS with multiple audio tracks</a>.</li>\n</ul>"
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
const url = "src/content/docs/reference/multiaudio.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/reference/multiaudio.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/reference/multiaudio.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
