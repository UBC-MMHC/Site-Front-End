"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { logout as logoutApi } from "@/components/api/auth";
import { pillPrimary } from "@/lib/theme";
import type { NavPreview } from "@/lib/navPreviews";

const NAV_LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/events", label: "Events" },
	{ href: "/blog", label: "Blog" },
	{ href: "/about", label: "About" },
	{ href: "/team", label: "Team" },
] as const;

const AUTH_LINKS = [
	{ href: "/dashboard", label: "Dashboard" },
	{ href: "/profile", label: "Profile" },
] as const;

function NavItem({
	href,
	label,
	onClick,
	onHero = false,
}: {
	href: string;
	label: string;
	onClick?: () => void;
	onHero?: boolean;
}) {
	const pathname = usePathname();
	const isActive = pathname === href;

	return (
		<Link
			href={href}
			onClick={onClick}
			className={`px-3 py-2 text-sm font-medium transition-colors md:px-4 ${
				onHero
					? isActive
						? "text-white"
						: "text-zinc-300 hover:text-white"
					: isActive
						? "text-page-fg"
						: "text-fg-muted hover:text-page-fg"
			}`}
		>
			{label}
		</Link>
	);
}

function NavPreviewPanel({
	preview,
	open,
	onNavigate,
}: {
	preview: NavPreview;
	open: boolean;
	onNavigate: () => void;
}) {
	return (
		<div
			className={`absolute top-full left-1/2 z-50 w-[min(640px,90vw)] -translate-x-1/2 pt-3 transition-all duration-200 ${
				open ? "visible opacity-100" : "invisible opacity-0"
			}`}
		>
			<div className="border-border bg-page text-page-fg rounded-2xl border p-5 shadow-2xl">
				<p className="text-fg-muted mb-3 text-xs font-semibold tracking-widest uppercase">
					{preview.heading}
				</p>
				<ul className="grid grid-cols-3 gap-3">
					{preview.items.map((item) => (
						<li key={item.href + item.title}>
							<Link
								href={item.href}
								onClick={onNavigate}
								{...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
								className="group/card block"
							>
								<div className="bg-surface relative aspect-[4/3] overflow-hidden rounded-lg">
									{item.image && (
										<Image
											src={item.image}
											alt=""
											fill
											sizes="200px"
											className="object-cover transition-transform duration-300 group-hover/card:scale-105"
										/>
									)}
								</div>
								<p className="group-hover/card:text-theme-accent mt-2 line-clamp-2 text-sm leading-snug font-medium">
									{item.title}
								</p>
								{item.meta && <p className="text-fg-muted mt-0.5 truncate text-xs">{item.meta}</p>}
							</Link>
						</li>
					))}
				</ul>
				{preview.links && preview.links.length > 0 && (
					<ul className="border-border mt-4 space-y-1 border-t pt-3">
						{preview.links.map((link) => (
							<li key={link.href}>
								<Link
									href={link.href}
									onClick={onNavigate}
									className="hover:bg-surface flex items-baseline justify-between gap-4 rounded-md px-2 py-1.5 text-sm"
								>
									<span className="truncate">{link.title}</span>
									<span className="text-fg-muted shrink-0 text-xs">{link.meta}</span>
								</Link>
							</li>
						))}
					</ul>
				)}
				<Link
					href={preview.more.href}
					onClick={onNavigate}
					className="text-theme-accent mt-4 inline-block text-sm font-semibold hover:underline"
				>
					{preview.more.label} →
				</Link>
			</div>
		</div>
	);
}

function DesktopNavItem({
	href,
	label,
	preview,
	onHero,
}: {
	href: string;
	label: string;
	preview?: NavPreview;
	onHero: boolean;
}) {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [open]);

	return (
		<div
			className="relative"
			onMouseEnter={() => setOpen(true)}
			onMouseLeave={() => setOpen(false)}
			onFocus={() => setOpen(true)}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
					setOpen(false);
				}
			}}
		>
			<NavItem href={href} label={label} onClick={close} onHero={onHero} />
			{preview && <NavPreviewPanel preview={preview} open={open} onNavigate={close} />}
		</div>
	);
}

export default function Navbar({ previews = {} }: { previews?: Record<string, NavPreview> }) {
	const { isLoggedIn, isLoading, logout } = useAuth();
	const router = useRouter();
	const pathname = usePathname();
	const isHome = pathname === "/";

	const [scrolled, setScrolled] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const mobileMenuRef = useRef<HTMLDivElement>(null);
	const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

	const isTransparent = isHome && !scrolled && !isOpen;

	const handleLogout = async () => {
		try {
			await logoutApi();
		} catch (error) {
			console.error("Logout failed: ", error);
		} finally {
			logout();
			router.push("/");
		}
	};

	useEffect(() => {
		setIsOpen(false);
	}, [pathname]);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 24);
		handleScroll();
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				isOpen &&
				mobileMenuRef.current &&
				!mobileMenuRef.current.contains(event.target as Node) &&
				!mobileMenuButtonRef.current?.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [isOpen]);

	const closeMobile = () => setIsOpen(false);

	const headerText = isTransparent ? "text-white" : "text-page-fg";

	return (
		<header
			className={`fixed top-0 z-50 w-full transition-all duration-300 ${headerText} ${
				isTransparent ? "bg-transparent" : "bg-nav/95 backdrop-blur-sm"
			}`}
		>
			<nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-6">
				<Link href="/" className="flex shrink-0 items-center gap-2.5">
					<Image
						src="/MMHC_cropped_logo.png"
						alt=""
						width={28}
						height={28}
						className="rounded-full"
					/>
					<span className="text-[15px] font-semibold tracking-tight">UBC MMHC</span>
				</Link>

				<div className="hidden items-center md:flex">
					{NAV_LINKS.map((item) => (
						<DesktopNavItem
							key={item.href}
							href={item.href}
							label={item.label}
							preview={previews[item.href]}
							onHero={isTransparent}
						/>
					))}
					{!isLoading &&
						isLoggedIn &&
						AUTH_LINKS.map((item) => (
							<NavItem key={item.href} href={item.href} label={item.label} onHero={isTransparent} />
						))}
				</div>

				<div className="hidden items-center gap-3 md:flex">
					<ThemeToggle />
					{isLoading ? null : isLoggedIn ? (
						<button
							type="button"
							onClick={handleLogout}
							className={`cursor-pointer text-sm font-medium transition-colors ${
								isTransparent
									? "text-zinc-300 hover:text-white"
									: "text-fg-muted hover:text-page-fg"
							}`}
						>
							Sign Out
						</button>
					) : (
						<Link
							href="/login"
							className={
								isTransparent
									? "rounded-full bg-zinc-50 px-5 py-2.5 text-xs font-semibold tracking-wide text-zinc-950 uppercase transition-all hover:bg-zinc-200"
									: pillPrimary
							}
						>
							Sign In
						</Link>
					)}
				</div>

				<div className="flex items-center gap-2 md:hidden">
					<ThemeToggle />
					<button
						ref={mobileMenuButtonRef}
						type="button"
						className="p-2"
						onClick={() => setIsOpen(!isOpen)}
						aria-label={isOpen ? "Close menu" : "Open menu"}
						aria-expanded={isOpen}
					>
						<span className="text-xl leading-none">{isOpen ? "✕" : "☰"}</span>
					</button>
				</div>
			</nav>

			<div
				ref={mobileMenuRef}
				className={`border-border bg-page overflow-hidden border-t transition-all duration-300 md:hidden ${
					isOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
				}`}
			>
				<div className="text-page-fg flex flex-col px-6 py-4">
					{NAV_LINKS.map((item) => (
						<NavItem key={item.href} href={item.href} label={item.label} onClick={closeMobile} />
					))}
					{!isLoading && isLoggedIn && (
						<>
							{AUTH_LINKS.map((item) => (
								<NavItem
									key={item.href}
									href={item.href}
									label={item.label}
									onClick={closeMobile}
								/>
							))}
							<button
								type="button"
								onClick={() => {
									closeMobile();
									void handleLogout();
								}}
								className="text-fg-muted hover:text-page-fg px-3 py-2 text-left text-sm font-medium"
							>
								Sign Out
							</button>
						</>
					)}
					{!isLoading && !isLoggedIn && (
						<div className="border-border mt-3 border-t pt-4">
							<Link href="/login" className={`${pillPrimary} inline-block`} onClick={closeMobile}>
								Sign In
							</Link>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
