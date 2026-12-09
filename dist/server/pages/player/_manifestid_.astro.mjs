import { d as createAstro, c as createComponent, r as renderComponent, a as renderTemplate } from '../../chunks/astro/server_DSs_TwnX.mjs';
import 'piccolore';
import { $ as $$StarlightPage } from '../../chunks/StarlightPage_SjwmQwcl.mjs';
import { f as featuredExamples, e as examples, $ as $$PlayerExample } from '../../chunks/featured-examples_DcfAL51D.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://paellaplayer.webs.upv.es");
const prerender = false;
const $$manifestId = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$manifestId;
  const { manifestId } = Astro2.params;
  const data = [...featuredExamples, ...examples].find((example) => example.manifest === manifestId);
  return renderTemplate`${renderComponent($$result, "StarlightPage", $$StarlightPage, { "frontmatter": { title: data?.title || "Paella Player 8", template: "splash" } }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "PlayerExample", $$PlayerExample, { "manifest": manifestId, "id": "player-container" })} ` })}`;
}, "/Users/fernando/desarrollo/paellaplayer.upv.es/src/pages/player/[manifestId].astro", void 0);

const $$file = "/Users/fernando/desarrollo/paellaplayer.upv.es/src/pages/player/[manifestId].astro";
const $$url = "/player/[manifestId]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$manifestId,
    file: $$file,
    prerender,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
