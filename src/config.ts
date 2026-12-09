import type {
	AnimeItem,
	ExpressiveCodeConfig,
	FriendItem,
	GiscusConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
	SiteStatsConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Yuikii",
	subtitle: "个人博客",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 220, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: true,
		src: "assets/images/anime-banner.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		// {
		//   src: '/favicon/icon.png',    // Path of the favicon, relative to the /public directory
		//   theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
		//   sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		// }
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		{
			name: "追番",
			url: "/anime/",
		},
		{
			name: "友链",
			url: "/friends/",
		},
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/indexasuna", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/anime-avatar.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Yuikii",
	bio: "记录技术、想法与生活。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/indexasuna",
		},
		{
			name: "RSS",
			icon: "fa6-solid:rss",
			url: "/rss.xml",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};

export const friendsConfig: FriendItem[] = [
	{
		name: "Astro",
		desc: "面向内容驱动网站的现代极速静态框架。",
		url: "https://astro.build",
		tag: "框架",
	},
	{
		name: "Fuwari",
		desc: "清新优雅的 Astro 博客主题模板，本站基于它定制。",
		url: "https://github.com/saicaca/fuwari",
		tag: "主题",
	},
	{
		name: "Cloudflare Pages",
		desc: "全球边缘网络静态托管与自动部署平台。",
		url: "https://pages.cloudflare.com",
		tag: "托管",
	},
];

export const animeConfig: AnimeItem[] = [
	{
		title: "葬送的芙莉莲",
		type: "番剧",
		status: "推荐",
		rating: 5,
		year: "2023",
		comment: "关于时间、记忆与同行者的温柔史诗，配乐与画面都极具治愈感。",
		link: "https://bgm.tv/subject/400602",
	},
	{
		title: "紫罗兰永恒花园",
		type: "番剧",
		status: "已看",
		rating: 5,
		year: "2018",
		comment: "京阿尼美学的巅峰之作，每一封代笔信都像是一首写给温柔的诗。",
		link: "https://bgm.tv/subject/183878",
	},
	{
		title: "孤独摇滚！",
		type: "番剧",
		status: "推荐",
		rating: 5,
		year: "2022",
		comment: "社恐也能在舞台上发光，演出创意爆棚、笑点与热血兼备。",
		link: "https://bgm.tv/subject/328609",
	},
	{
		title: "你的名字。",
		type: "电影",
		status: "已看",
		rating: 5,
		year: "2016",
		comment: "新海诚光影与黄昏之时，每当抬头看积雨云总会想起的故事。",
		link: "https://bgm.tv/subject/160209",
	},
];

export const giscusConfig: GiscusConfig = {
	enable: false, // 开启仓库 GitHub Discussions 并填入 repoId / categoryId 后改为 true 即可启用评论区
	repo: "indexasuna/yuikii-blog",
	repoId: "",
	category: "Announcements",
	categoryId: "",
	mapping: "pathname",
	lang: "zh-CN",
};

export const siteStatsConfig: SiteStatsConfig = {
	launchDate: "2026-12-09",
	enableVisitorStats: true,
};
