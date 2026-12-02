import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Crianza, Mente y Aprendizaje",
	subtitle: "Psicología, Psicopedagogía y Coaching para familias",
	lang: "es",
	themeColor: {
		hue: 250,
		fixed: false,
	},
	banner: {
		enable: false,
		src: "assets/images/demo-banner.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "Consultar (WhatsApp)",
			url: "https://wa.me/5491168295601?text=Hola%20Carina,%20le%C3%AD%20tu%20blog%20y%20quiero%20consultar%20por%20una%20entrevista%20inicial.",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "/img/avatar-carina.jpg",
	name: "Lic. Prof. Psicopedagoga Carina Malavolta",
	bio: "Psicopedagogía unicista, Psicología y Coaching Familiar. Acompaño a familias y escuelas desde una mirada integral y basada en evidencia.",
	links: [
		{
			name: "WhatsApp Consultas",
			icon: "fa6-brands:whatsapp",
			url: "https://wa.me/5491168295601?text=Hola%20Carina,%20quiero%20consultar%20por%20una%20entrevista%20inicial.",
		},
		{
			name: "Facebook @lapsicopecientifica",
			icon: "fa6-brands:facebook",
			url: "https://www.facebook.com/lapsicopecientifica",
		},
		{
			name: "Instagram @lapsicopecientifica",
			icon: "fa6-brands:instagram",
			url: "https://www.instagram.com/lapsicopecientifica/",
		},
		{
			name: "TikTok @lapsicopecientifica",
			icon: "fa6-brands:tiktok",
			url: "https://www.tiktok.com/@lapsicopecientifica",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: false,
	name: "",
	url: "",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
