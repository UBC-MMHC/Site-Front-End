import type { MetadataRoute } from "next";
import { pastEvents } from "@/lib/pastEventsData";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://ubcmmhc.com";
	const now = new Date();

	const staticRoutes: MetadataRoute.Sitemap = [
		{ url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
		{ url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
		{ url: `${baseUrl}/events`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
		{ url: `${baseUrl}/events/past`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
		{
			url: `${baseUrl}/events/archive`,
			lastModified: now,
			changeFrequency: "monthly",
			priority: 0.6,
		},
		{ url: `${baseUrl}/team`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
		{ url: `${baseUrl}/resources`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
		{ url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
		{ url: `${baseUrl}/feedback`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
		{ url: `${baseUrl}/membership`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
	];

	const pastEventRoutes: MetadataRoute.Sitemap = pastEvents.map((e) => ({
		url: `${baseUrl}/events/past/${e.id}`,
		lastModified: now,
		changeFrequency: "monthly",
		priority: 0.5,
	}));

	return [...staticRoutes, ...pastEventRoutes];
}
