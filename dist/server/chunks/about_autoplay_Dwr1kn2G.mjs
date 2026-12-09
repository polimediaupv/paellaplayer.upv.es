import { p as createVNode, F as Fragment, aB as __astro_tag_component__ } from './astro/server_DSs_TwnX.mjs';
import 'clsx';

const frontmatter = {
  "title": "About autoplay",
  "description": "In this document we will see some problems that we can find when trying to autoplay a video in the browser."
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "autoplay-policies",
    "text": "Autoplay policies"
  }, {
    "depth": 2,
    "slug": "synchronisation-of-videos-in-paella-core",
    "text": "Synchronisation of videos in paella-core"
  }, {
    "depth": 2,
    "slug": "problem-with-video-events-in-safari",
    "text": "Problem with video events in Safari"
  }, {
    "depth": 2,
    "slug": "paella-core-does-not-allow-autoplay",
    "text": "paella-core does not allow autoplay"
  }];
}
function _createMdxContent(props) {
  const {Fragment} = props.components || ({});
  if (!Fragment) _missingMdxReference("Fragment");
  return createVNode(Fragment, {
    "set:html": "<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"autoplay-policies\">Autoplay policies</h2><a class=\"sl-anchor-link\" href=\"#autoplay-policies\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Autoplay policies”</span></a></div>\n<p>Autoplay consists of starting video playback as soon as the page loads, without user interaction. This feature is restricted by default in all browsers, in order to avoid invasive advertising through videos. The default configuration of browsers prevents the playback of videos that have an audio track, or that are not muted. This can be further restricted by the user, as it is possible to disable automatic playback completely, even on videos with muted audio. All this applies to the browser media APIs: the <code dir=\"auto\">play()</code> function will only work if the browser’s autoplay policies allow it, or if the call to that function has been triggered by a user event, e.g. the <code dir=\"auto\">click</code> event.</p>\n<p>If a video cannot be played due to user permission policies, an exception is thrown and the loading is interrupted. This would not be a problem, because the user can always click the play button to start playback. As the action is triggered by a user event, this would not be a problem.</p>\n<p>In addition, some browser plugins can also block the playback of videos, even if the browser allows it. This is the case of ad blockers, which can block the loading of videos that are considered advertising. In this case, there is not much we can do except inform the user that a plugin may be blocking video playback. The <code dir=\"auto\">paella-core</code> library does nothing of the sort: if video playback is being interrupted by the browser or by an ad blocker, it is the responsibility of the programmer to detect the error and inform the user accordingly.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"synchronisation-of-videos-in-paella-core\">Synchronisation of videos in <code dir=\"auto\">paella-core</code></h2><a class=\"sl-anchor-link\" href=\"#synchronisation-of-videos-in-paella-core\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Synchronisation of videos in paella-core”</span></a></div>\n<p>As <code dir=\"auto\">paella-core</code> is a multi stream player, it needs some information about the loading of the videos in order to synchronise all the video streams. We cannot start playing a video if the other videos are not ready to play, otherwise it could happen that one of the videos loads first, starts playing and the other video is still loading.</p>\n<p>To control this, the <code dir=\"auto\">load</code> function of each video is asynchronous, and is designed to pause execution until the video is loaded. This is implemented by the HTML video’s native <code dir=\"auto\">loadedmetadata</code> and <code dir=\"auto\">canplay</code> events.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"problem-with-video-events-in-safari\">Problem with video events in Safari</h2><a class=\"sl-anchor-link\" href=\"#problem-with-video-events-in-safari\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “Problem with video events in Safari”</span></a></div>\n<p>We’re not sure if this is a bug or expected behaviour, but currently desktop Safari does not fire the <code dir=\"auto\">loadedmetadata</code> and <code dir=\"auto\">canplay</code> events if the video has not started playing. For this reason, in order for the <code dir=\"auto\">load</code> function not to get stuck, it is necessary to make a call to <code dir=\"auto\">play()</code> inside, to ensure that the <code dir=\"auto\">loadedmetadata</code> and <code dir=\"auto\">canplay</code> events are called.</p>\n<p>To play a video in <code dir=\"auto\">paella-core</code> there are two options:</p>\n<ul>\n<li>Call the <code dir=\"auto\">loadManifest()</code> function: the basic video information is loaded, but does not start playing. The video will start playing when the user initiates playback with a mouse event.</li>\n<li>Call the <code dir=\"auto\">load()</code> function: loads the basic information for the video, then loads the video and starts playing it.</li>\n</ul>\n<p>The actual loading of the video streams is done in the <code dir=\"auto\">load()</code> function. At this point, due to problems with the <code dir=\"auto\">canplay</code> event, a <code dir=\"auto\">play()</code> call is made on the video. If the <code dir=\"auto\">load()</code> call has not been triggered by a user event, it will fail with an exception. The problem with this is that, on failure of this call, the <code dir=\"auto\">load()</code> function will crash. The clearest symptom of this is that the video will just keep loading indefinitely.</p>\n<div class=\"sl-heading-wrapper level-h2\"><h2 id=\"paella-core-does-not-allow-autoplay\"><code dir=\"auto\">paella-core</code> does not allow autoplay</h2><a class=\"sl-anchor-link\" href=\"#paella-core-does-not-allow-autoplay\"><span aria-hidden=\"true\" class=\"sl-anchor-icon\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\"><path fill=\"currentcolor\" d=\"m12.11 15.39-3.88 3.88a2.52 2.52 0 0 1-3.5 0 2.47 2.47 0 0 1 0-3.5l3.88-3.88a1 1 0 0 0-1.42-1.42l-3.88 3.89a4.48 4.48 0 0 0 6.33 6.33l3.89-3.88a1 1 0 1 0-1.42-1.42Zm8.58-12.08a4.49 4.49 0 0 0-6.33 0l-3.89 3.88a1 1 0 0 0 1.42 1.42l3.88-3.88a2.52 2.52 0 0 1 3.5 0 2.47 2.47 0 0 1 0 3.5l-3.88 3.88a1 1 0 1 0 1.42 1.42l3.88-3.89a4.49 4.49 0 0 0 0-6.33ZM8.83 15.17a1 1 0 0 0 1.1.22 1 1 0 0 0 .32-.22l4.92-4.92a1 1 0 0 0-1.42-1.42l-4.92 4.92a1 1 0 0 0 0 1.42Z\"></path></svg></span><span class=\"sr-only\">Section titled “paella-core does not allow autoplay”</span></a></div>\n<p>The problem we have is that a playback failure due to browser policies will crash the player. In previous versions autoplay was allowed, but this triggered a lot of bug reports from users due to this bug. Not all browsers have problems, but our philosophy is to give a consistent experience across browsers. For this reason, the <code dir=\"auto\">load()</code> API of <code dir=\"auto\">paella-core</code> is only allowed to be called when triggered by a user event. No explicit control is made to prevent the call from working if this requirement is not met, but in any case the behaviour of calling <code dir=\"auto\">load()</code> outside an action triggered by a user event is not defined, and therefore this is not supported.</p>\n<p>We will evaluate whether it is possible to modify the video synchronisation system in future versions of <code dir=\"auto\">paella-core</code>, so that it does not require a wait for the video to be ready for playback, but at the moment this change is too big to implement without affecting the lifecycle.</p>"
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
const url = "src/content/docs/reference/about_autoplay.mdx";
const file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/reference/about_autoplay.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/content/docs/reference/about_autoplay.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
