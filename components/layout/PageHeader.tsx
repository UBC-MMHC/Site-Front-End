import { textHeading, textMuted } from "@/lib/theme";

export default function PageHeader({
	title,
	description,
}: {
	title: string;
	description?: string;
}) {
	return (
		<header className="mb-12 md:mb-16">
			<h1 className={`text-3xl font-semibold tracking-tight md:text-5xl ${textHeading}`}>
				{title}
			</h1>
			{description && (
				<p className={`max-w-copy mt-4 text-base leading-relaxed md:text-lg ${textMuted}`}>
					{description}
				</p>
			)}
		</header>
	);
}
