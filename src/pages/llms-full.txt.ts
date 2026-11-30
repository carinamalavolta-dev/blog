import { getSortedPosts } from "@utils/content-utils";
import type { APIRoute } from "astro";
import { profileConfig, siteConfig } from "../config";
import { formatDateToYYYYMMDD } from "../utils/date-utils";

export const GET: APIRoute = async ({ site }) => {
	const posts = await getSortedPosts();
	const base = new URL(import.meta.env.BASE_URL, site).toString().replace(/\/$/, "");

	const content = posts
		.map(
			(p) =>
				`# ${p.data.title}\nFecha: ${formatDateToYYYYMMDD(p.data.published)}\nCategoría: ${p.data.category || "General"}\nFirmante: ${profileConfig.name}\nURL: ${base}/posts/${p.slug}/\n\nResumen: ${p.data.description || ""}\n\n${p.body}\n\n---`,
		)
		.join("\n\n");

	return new Response(content || `# ${siteConfig.title}`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
