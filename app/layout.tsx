import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { getNavPreviews } from "@/lib/navPreviews";
import SiteFooter from "@/components/SiteFooter";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import ClientProviders from "@/components/ClientProviders";

const siteUrl = "https://ubcmmhc.com";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

const manrope = Manrope({
	subsets: ["latin"],
	variable: "--font-manrope",
});

const playfair = Playfair_Display({
	subsets: ["latin"],
	style: ["italic"],
	variable: "--font-playfair",
});

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "UBC Men's Mental Health Club",
		template: "%s | UBC Men's Mental Health Club",
	},
	description:
		"UBC Men's Mental Health Club builds peer support, discussion, and community for men at UBC through events, resources, and conversation.",
	openGraph: {
		type: "website",
		siteName: "UBC Men's Mental Health Club",
		url: siteUrl,
		title: "UBC Men's Mental Health Club",
		description:
			"Peer support, discussion, and community for men at UBC through events, resources, and conversation.",
		images: [{ url: "/mmhc_image1.jpg", alt: "UBC Men's Mental Health Club" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "UBC Men's Mental Health Club",
		description:
			"Peer support, discussion, and community for men at UBC through events, resources, and conversation.",
		images: ["/mmhc_image1.jpg"],
	},
	alternates: { canonical: "/" },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${manrope.variable} ${playfair.variable}`}
			suppressHydrationWarning
		>
			<body>
				<a
					href="#main-content"
					className="focus:bg-surface focus:text-page-fg focus:ring-theme-focus sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:px-4 focus:py-2 focus:ring-2"
				>
					Skip to content
				</a>
				<ClientProviders>
					<Navbar previews={getNavPreviews()} />
					<div id="main-content" className="page-transition min-h-screen">
						{children}
					</div>
					<SiteFooter />
				</ClientProviders>
			</body>
		</html>
	);
}
