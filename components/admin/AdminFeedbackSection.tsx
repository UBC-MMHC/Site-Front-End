"use client";

import { useCallback, useEffect, useState } from "react";
import { Star } from "lucide-react";
import type { ApiError } from "@/components/api/apiErrorHandling";
import {
	listFeedback,
	updateFeedbackStatus,
	type FeedbackItem,
	type FeedbackPage,
	type FeedbackStatus,
	type FeedbackType,
} from "@/components/api/feedback";
import { FormSelect, formLabelClass } from "@/components/ui/form";
import { dashedEmpty, pillOutline, surfaceCard, textHeading, textMuted } from "@/lib/theme";

const PAGE_SIZE = 10;

const STATUS_LABELS: Record<FeedbackStatus, string> = {
	NEW: "New",
	REVIEWED: "Reviewed",
	ARCHIVED: "Archived",
};

const TYPE_LABELS: Record<FeedbackType, string> = {
	website: "Website",
	event: "Event",
	general: "General",
};

const STATUS_BADGE: Record<FeedbackStatus, string> = {
	NEW: "border-sky-500/40 bg-sky-500/10 text-sky-800 dark:text-sky-300",
	REVIEWED: "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
	ARCHIVED: "border-border bg-surface-elevated text-fg-muted",
};

const badgeBase =
	"inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium";

/** createdAt is rounded to the hour by the API, so show the date and the hour only. */
function formatSubmitted(iso: string): string {
	return new Date(iso).toLocaleString("en-CA", {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		timeZone: "America/Vancouver",
	});
}

function actionsFor(status: FeedbackStatus): { status: FeedbackStatus; label: string }[] {
	switch (status) {
		case "NEW":
			return [
				{ status: "REVIEWED", label: "Mark reviewed" },
				{ status: "ARCHIVED", label: "Archive" },
			];
		case "REVIEWED":
			return [
				{ status: "ARCHIVED", label: "Archive" },
				{ status: "NEW", label: "Mark new" },
			];
		case "ARCHIVED":
			return [{ status: "NEW", label: "Restore" }];
	}
}

function FeedbackCard({
	item,
	busy,
	onUpdate,
}: {
	item: FeedbackItem;
	busy: boolean;
	onUpdate: (item: FeedbackItem, status: FeedbackStatus) => void;
}) {
	return (
		<li className={`p-5 ${surfaceCard}`}>
			<div className="flex flex-wrap items-center gap-2">
				<span className={`${badgeBase} ${STATUS_BADGE[item.status]}`}>
					{STATUS_LABELS[item.status]}
				</span>
				<span className={`${badgeBase} border-border ${textHeading}`}>
					{TYPE_LABELS[item.type]}
				</span>
				{item.rating !== null && (
					<span className={`${badgeBase} border-amber-500/40 bg-amber-500/10 ${textHeading}`}>
						<Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden />
						{item.rating}/5<span className="sr-only"> rating</span>
					</span>
				)}
				<time dateTime={item.createdAt} className={`ml-auto text-xs ${textMuted}`}>
					{formatSubmitted(item.createdAt)}
				</time>
			</div>

			{item.type === "event" && (
				<p className={`mt-3 text-sm font-semibold ${textHeading}`}>
					{item.eventName || "Event not specified"}
				</p>
			)}

			<p
				className={`mt-2 text-sm leading-relaxed break-words whitespace-pre-wrap ${textHeading} ${
					item.status === "ARCHIVED" ? "opacity-70" : ""
				}`}
			>
				{item.message}
			</p>

			<div className="mt-4 flex flex-wrap gap-2">
				{actionsFor(item.status).map((action) => (
					<button
						key={action.status}
						type="button"
						disabled={busy}
						onClick={() => onUpdate(item, action.status)}
						className={`${pillOutline} disabled:cursor-not-allowed disabled:opacity-50`}
					>
						{action.label}
					</button>
				))}
			</div>
		</li>
	);
}

export default function AdminFeedbackSection() {
	const [typeFilter, setTypeFilter] = useState<FeedbackType | "">("");
	const [statusFilter, setStatusFilter] = useState<FeedbackStatus | "">("");
	const [page, setPage] = useState(0);
	const [data, setData] = useState<FeedbackPage | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [announcement, setAnnouncement] = useState("");
	const [busyId, setBusyId] = useState<string | null>(null);

	const load = useCallback(async () => {
		setLoading(true);
		try {
			const result = await listFeedback({
				type: typeFilter || undefined,
				status: statusFilter || undefined,
				page,
				size: PAGE_SIZE,
			});
			setData(result);
			setError(null);
		} catch (err) {
			const apiErr = err as ApiError;
			setError(
				apiErr?.status === 401 || apiErr?.status === 403
					? "You don't have permission to view feedback."
					: "Couldn't load feedback. Try again."
			);
		} finally {
			setLoading(false);
		}
	}, [typeFilter, statusFilter, page]);

	useEffect(() => {
		void load();
	}, [load]);

	const handleUpdate = async (item: FeedbackItem, status: FeedbackStatus) => {
		setBusyId(item.id);
		try {
			await updateFeedbackStatus(item.id, status);
			setAnnouncement(`Feedback marked ${STATUS_LABELS[status].toLowerCase()}.`);
			await load();
		} catch (err) {
			setAnnouncement(err instanceof Error ? err.message : "Couldn't update feedback.");
		} finally {
			setBusyId(null);
		}
	};

	const totalPages = data?.totalPages ?? 0;

	return (
		<section className="mb-12" aria-labelledby="admin-feedback-heading">
			<div className="mb-4 flex flex-wrap items-end justify-between gap-4">
				<div>
					<h2 id="admin-feedback-heading" className={`text-2xl font-medium ${textHeading}`}>
						Anonymous Feedback
					</h2>
					<p className={`mt-1 text-sm ${textMuted}`}>
						{data ? `${data.totalElements} matching` : "Loading…"} · newest first
					</p>
				</div>
				<div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto" data-form-ui>
					<div className="min-w-0 sm:w-40">
						<label htmlFor="feedback-filter-type" className={formLabelClass}>
							Type
						</label>
						<FormSelect
							id="feedback-filter-type"
							value={typeFilter}
							onChange={(e) => {
								setTypeFilter(e.target.value as FeedbackType | "");
								setPage(0);
							}}
						>
							<option value="">All types</option>
							<option value="website">Website</option>
							<option value="event">Event</option>
							<option value="general">General</option>
						</FormSelect>
					</div>
					<div className="min-w-0 sm:w-40">
						<label htmlFor="feedback-filter-status" className={formLabelClass}>
							Status
						</label>
						<FormSelect
							id="feedback-filter-status"
							value={statusFilter}
							onChange={(e) => {
								setStatusFilter(e.target.value as FeedbackStatus | "");
								setPage(0);
							}}
						>
							<option value="">All statuses</option>
							<option value="NEW">New</option>
							<option value="REVIEWED">Reviewed</option>
							<option value="ARCHIVED">Archived</option>
						</FormSelect>
					</div>
				</div>
			</div>

			<p className="sr-only" role="status" aria-live="polite">
				{announcement}
			</p>

			{error ? (
				<div className="flex flex-wrap items-center gap-4 rounded-lg bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-400">
					<span role="alert">{error}</span>
					<button type="button" onClick={() => void load()} className={pillOutline}>
						Retry
					</button>
				</div>
			) : !data && loading ? (
				<p className={textMuted}>Loading feedback…</p>
			) : data && data.items.length === 0 ? (
				<div className={dashedEmpty}>
					<p className={textMuted}>No feedback matches these filters.</p>
				</div>
			) : (
				<ul className={`space-y-3 ${loading ? "opacity-60" : ""}`} aria-busy={loading}>
					{data?.items.map((item) => (
						<FeedbackCard
							key={item.id}
							item={item}
							busy={busyId === item.id}
							onUpdate={handleUpdate}
						/>
					))}
				</ul>
			)}

			{totalPages > 1 && (
				<nav
					aria-label="Feedback pages"
					className="mt-4 flex items-center justify-between gap-4 text-sm"
				>
					<button
						type="button"
						onClick={() => setPage((p) => Math.max(p - 1, 0))}
						disabled={page === 0 || loading}
						className={`${pillOutline} disabled:cursor-not-allowed disabled:opacity-50`}
					>
						Previous
					</button>
					<span className={textMuted}>
						Page {page + 1} of {totalPages}
					</span>
					<button
						type="button"
						onClick={() => setPage((p) => p + 1)}
						disabled={page + 1 >= totalPages || loading}
						className={`${pillOutline} disabled:cursor-not-allowed disabled:opacity-50`}
					>
						Next
					</button>
				</nav>
			)}
		</section>
	);
}
