export function EventsSkeleton() {
	return (
		<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
			{Array.from({ length: 4 }).map((_, i) => (
				<div key={i} className="border-border bg-surface overflow-hidden rounded-2xl border">
					<div className="dark:bg-surface-elevated aspect-[16/9] animate-pulse bg-zinc-200" />
					<div className="space-y-3 p-6">
						<div className="dark:bg-surface-elevated h-5 w-3/4 animate-pulse rounded bg-zinc-200" />
						<div className="dark:bg-surface-elevated h-4 w-1/2 animate-pulse rounded bg-zinc-200" />
						<div className="dark:bg-surface-elevated/80 h-3 w-full animate-pulse rounded bg-zinc-100" />
					</div>
				</div>
			))}
		</div>
	);
}

export function MonthCalendarSkeleton() {
	return (
		<div className="space-y-6" aria-hidden="true">
			<div className="dark:bg-surface-elevated h-10 w-64 animate-pulse rounded-full bg-zinc-200" />
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
				<div className="border-border bg-surface grid grid-cols-7 overflow-hidden rounded-2xl border">
					{Array.from({ length: 35 }).map((_, i) => (
						<div key={i} className="border-border h-14 border-t border-l p-2 md:h-36">
							<div className="dark:bg-surface-elevated h-5 w-5 animate-pulse rounded-full bg-zinc-200" />
						</div>
					))}
				</div>
				<div className="border-border bg-surface h-64 rounded-2xl border p-5">
					<div className="dark:bg-surface-elevated h-5 w-1/2 animate-pulse rounded bg-zinc-200" />
				</div>
			</div>
		</div>
	);
}
