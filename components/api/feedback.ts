import { API_ROUTES_URL } from "@/app/constants";
import { handleApiError } from "@/components/api/apiErrorHandling";

export type FeedbackType = "website" | "event" | "general";
export type FeedbackStatus = "NEW" | "REVIEWED" | "ARCHIVED";

export const FEEDBACK_MESSAGE_MIN = 10;
export const FEEDBACK_MESSAGE_MAX = 2000;
export const FEEDBACK_EVENT_NAME_MAX = 200;

export interface FeedbackSubmission {
	type: FeedbackType;
	eventName?: string;
	rating?: number;
	message: string;
	/** Honeypot. Real people never see or fill it. */
	website?: string;
}

export interface FeedbackItem {
	id: string;
	type: FeedbackType;
	eventName: string | null;
	rating: number | null;
	message: string;
	status: FeedbackStatus;
	/** ISO timestamp, rounded down to the hour by the API. */
	createdAt: string;
}

export interface FeedbackPage {
	items: FeedbackItem[];
	/** Zero-based. */
	page: number;
	size: number;
	totalElements: number;
	totalPages: number;
}

export interface FeedbackListParams {
	type?: FeedbackType;
	status?: FeedbackStatus;
	page?: number;
	size?: number;
}

/**
 * Submit anonymous feedback. Sent without cookies so the request can't be tied to a session.
 */
export async function submitFeedback(data: FeedbackSubmission): Promise<void> {
	const res = await fetch(API_ROUTES_URL.feedback_submit, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
		credentials: "omit",
	});

	if (!res.ok) {
		await handleApiError(res);
	}
}

/**
 * List feedback for admins, newest first (requires ROLE_ADMIN).
 */
export async function listFeedback(params: FeedbackListParams = {}): Promise<FeedbackPage> {
	const query = new URLSearchParams();
	if (params.type) query.set("type", params.type);
	if (params.status) query.set("status", params.status);
	query.set("page", String(params.page ?? 0));
	query.set("size", String(params.size ?? 20));

	const res = await fetch(`${API_ROUTES_URL.admin_feedback}?${query.toString()}`, {
		method: "GET",
		credentials: "include",
	});

	if (!res.ok) {
		await handleApiError(res);
	}

	return res.json();
}

/**
 * Set a feedback entry's triage status (requires ROLE_ADMIN).
 */
export async function updateFeedbackStatus(
	id: string,
	status: FeedbackStatus
): Promise<FeedbackItem> {
	const res = await fetch(`${API_ROUTES_URL.admin_feedback}/${encodeURIComponent(id)}`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ status }),
		credentials: "include",
	});

	if (!res.ok) {
		await handleApiError(res);
	}

	return res.json();
}
