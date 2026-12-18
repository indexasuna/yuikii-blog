import animeData from "./data/anime.json";
import friendsData from "./data/friends.json";
import momentsData from "./data/moments.json";
import musicData from "./data/music.json";
import type {
	AnimeItem,
	ExpressiveCodeConfig,
	FriendItem,
	GiscusConfig,
	LicenseConfig,
	MomentItem,
	MusicConfig,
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
		{
			src: "/favicon/kita-32.png",
			sizes: "32x32",
		},
		{
			src: "/favicon/kita-128.png",
			sizes: "128x128",
		},
		{
			src: "/favicon/kita-180.png",
			sizes: "180x180",
		},
		{
			src: "/favicon/kita-192.png",
			sizes: "192x192",
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		{
			name: "碎碎念",
			url: "/moments/",
		},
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
	bio: "写代码，追番，偶尔记点别的。",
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

export const friendsConfig: FriendItem[] = friendsData.items as FriendItem[];

export const animeConfig: AnimeItem[] = animeData.items as AnimeItem[];

export const giscusConfig: GiscusConfig = {
	enable: true,
	repo: "indexasuna/yuikii-blog",
	repoId: "R_kgDOWMrPTQ",
	category: "Announcements",
	categoryId: "DIC_kwDOWMrPTc4DNC9c",
	mapping: "pathname",
	lang: "zh-CN",
};

export const siteStatsConfig: SiteStatsConfig = {
	launchDate: "2026-12-09",
	enableVisitorStats: true,
};

export const momentsConfig: MomentItem[] = momentsData.items as MomentItem[];

export const musicConfig: MusicConfig = musicData as MusicConfig;
