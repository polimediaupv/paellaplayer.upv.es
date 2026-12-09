import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, r as renderComponent, e as renderScript, a as renderTemplate } from './astro/server_DSs_TwnX.mjs';
import 'piccolore';
/* empty css                            */

const $$Astro$1 = createAstro("https://paellaplayer.webs.upv.es");
const $$Player = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Player;
  const { id, manifestId } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<article class="astro-fnrypj2h"> <div class="player-container not-content astro-fnrypj2h"${addAttribute(id, "id")}></div> </article> ${renderComponent($$result, "player-data", "player-data", { "data-id": id, "data-manifest-id": manifestId, "class": "astro-fnrypj2h" })} ${renderScript($$result, "/Users/fernando/desarrollo/paellaplayer.upv.es/src/components/Player.astro?astro&type=script&index=0&lang.ts")}  `;
}, "/Users/fernando/desarrollo/paellaplayer.upv.es/src/components/Player.astro", void 0);

const $$Astro = createAstro("https://paellaplayer.webs.upv.es");
const $$PlayerExample = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PlayerExample;
  const { title, description, manifest, id } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<article class="astro-yshoaofa"> <header class="astro-yshoaofa"> <h3 class="astro-yshoaofa">${title}</h3> <p class="astro-yshoaofa">${description}</p> </header> <section class="astro-yshoaofa"> ${renderComponent($$result, "Player", $$Player, { "id": id, "manifestId": manifest, "class": "astro-yshoaofa" })} </section> </article> `;
}, "/Users/fernando/desarrollo/paellaplayer.upv.es/src/components/PlayerExample.astro", void 0);

const examples = [
	{
		title: "Dual Stream",
		manifest: "dual-stream-f-t-c",
		description: "This example shows a dual stream video, where the primary video is the whiteboard camera and the secondary video is the screen capture from the teacher's PC. This example includes a frame list extracted from the presentation video. Both streams are in MP4 format. This example includes also frame images extracted from the presentation video, the video timeline and chapters."
	},
	{
		title: "HLS Dual Stream",
		manifest: "hls-multiquality",
		description: "This example is the same video as the Dual Stream example, but served through HLS. In this case, the video supports several quality levels, which by default are automatically selected, but can be forced through the quality selection plugin found within the configuration options. This video does not include the slide list. Note that the behavior and appearance of the progress bar changes slightly when there is no slide list."
	},
	{
		title: "Dual Stream with Chapters",
		manifest: "dual-stream-c",
		description: "This example is the same video as the Dual Stream example with chapters only. Chapters are a way to segment the video into sections, which can be used for navigation and to provide context about the content of the video. The chapters are shown in the timeline preview pop up."
	},
	{
		title: "Dual Stream with Frame List and Chapters",
		manifest: "dual-stream-f-c",
		description: "This example is the same video as the Dual Stream example with frame list and chapters. The frame list is a preview of the slides in the presentation video, which can be used for navigation."
	},
	{
		title: "Dual Stream with Frame List and Thumbnails",
		manifest: "dual-stream-f-t",
		description: "This example is the same video as the Dual Stream example with frame list and thumbnails. The thumbnails are small images extracted from the presenter video, which can be used for navigation. If the manifest includes thumbnails and frame list, the thumbnails are shown when hovering over the frame list."
	},
	{
		title: "Dual Stream with Frame List, Thumbnails and Chapters",
		manifest: "dual-stream-f-t-c",
		description: "This example is the same video as the Dual Stream example with frame list, thumbnails and chapters."
	},
	{
		title: "Audio and images",
		manifest: "audio-and-images",
		description: "This example shows a video with an audio track and a set of presentation images. This example emulates a video, but in reality it only contains images and audio."
	},
	{
		title: "Audio no frames",
		manifest: "audio-no-frames",
		description: "This example shows a video with an audio track and no presentation images.We can determine whether it is possible to lighten the load by using the browser's native components instead of loading Paella Player. Please refer to the documentation for more information.",
		docLinks: [
			{
				text: "Use Native Player",
				link: "/guides/native_player",
				description: "How to determine if the manifest is compatible with a native player"
			}
		]
	}
];

const featuredExamples = [
	{
		title: "Dual Stream",
		manifest: "dual-stream-f-t-c",
		description: "This example shows a dual stream video, where the primary video is the whiteboard camera and the secondary video is the screen capture from the teacher's PC. This example includes a frame list extracted from the presentation video. Both streams are in MP4 format. This example includes also frame images extracted from the presentation video, the video timeline and chapters."
	},
	{
		title: "HLS Dual Stream",
		manifest: "hls-multiquality",
		description: "This example is the same video as the Dual Stream example, but served through HLS. In this case, the video supports several quality levels, which by default are automatically selected, but can be forced through the quality selection plugin found within the configuration options. This video does not include the slide list. Note that the behavior and appearance of the progress bar changes slightly when there is no slide list."
	}
];

export { $$PlayerExample as $, examples as e, featuredExamples as f };
