import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	transpilePackages: ["blog-frontend"],
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "developers.google.com",
				pathname: "/identity/images/**",
			},
		],
	},
	async redirects() {
		return [
			{ source: "/past", destination: "/events/past", permanent: true },
			{ source: "/past/:slug", destination: "/events/past/:slug", permanent: true },
		];
	},
	async rewrites() {
		const backendUrl = process.env.NEXT_PUBLIC_BASE_URL_API || "http://localhost:8080";
		return [
			{
				source: "/api/:path*",
				destination: `${backendUrl}/api/:path*`,
			},
			{
				source: "/oauth2/:path*",
				destination: `${backendUrl}/oauth2/:path*`,
			},
		];
	},
};

export default nextConfig;
