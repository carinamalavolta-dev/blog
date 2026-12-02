import { getSortedPosts } from "@utils/content-utils";
import type { APIRoute } from "astro";
import { profileConfig, siteConfig } from "../config";

export const GET: APIRoute = async ({ site }) => {
	const posts = await getSortedPosts();
	const base = new URL(import.meta.env.BASE_URL, site).toString().replace(/\/$/, "");

	const lines = [
		`# ${siteConfig.title}`,
		`> ${siteConfig.subtitle}`,
		"",
		`- Firmante: ${profileConfig.name}`,
		`- Bio: ${profileConfig.bio}`,
		"- WhatsApp consultas: +54 11 6829 5601 (https://wa.me/5491168295601)",
		"- Facebook / Instagram / TikTok: @lapsicopecientifica (https://www.facebook.com/lapsicopecientifica)",
		"",
		"## Artículos publicados",
		...posts.map(
			(p) =>
				`- [${p.data.title}](${base}/posts/${p.slug}/): ${p.data.description || p.data.title}`,
		),
	];

	return new Response(lines.join("\n"), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
