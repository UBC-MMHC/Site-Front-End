import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	const baseUrl = "https://ubcmmhc.com";
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: [
				"/admin",
				"/dashboard",
				"/profile",
				"/login",
				"/register",
				"/forgot-password",
				"/reset-password",
				"/auth",
			],
		},
		sitemap: `${baseUrl}/sitemap.xml`,
	};
}
