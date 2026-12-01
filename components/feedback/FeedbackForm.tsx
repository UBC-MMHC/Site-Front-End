"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
import type { ApiError } from "@/components/api/apiErrorHandling";
import {
	FEEDBACK_EVENT_NAME_MAX,
	FEEDBACK_MESSAGE_MAX,
	FEEDBACK_MESSAGE_MIN,
	submitFeedback,
	type FeedbackType,
} from "@/components/api/feedback";
import {
	FormCard,
	FormField,
	FormInput,
	FormSelect,
	FormSubmitButton,
	formHintClass,
	formInputClass,
	formLabelClass,
} from "@/components/ui/form";
import type { FeedbackEventOption } from "@/lib/feedbackEvents";
import { pillOutline, textHeading, textMuted } from "@/lib/theme";

const OTHER_EVENT = "__other__";

const TYPE_OPTIONS: { value: FeedbackType; label: string; hint: string }[] = [
	{ value: "event", label: "An event", hint: "Something we ran" },
	{ value: "general", label: "General suggestion", hint: "Ideas for the club" },
];

const RATING_LABELS = ["Poor", "Fair", "Okay", "Good", "Great"];

type FieldErrors = Partial<Record<"type" | "message", string>>;

/** Radio rendered as a selectable card/pill; the input stays focusable for keyboard users. */
const choiceClass =
	"flex h-full cursor-pointer flex-col rounded-xl border border-zinc-300 bg-white px-4 py-3 transition-colors hover:border-theme-accent-muted peer-checked:border-theme-accent peer-checked:bg-theme-accent/15 peer-checked:ring-2 peer-checked:ring-theme-accent peer-focus-visible:ring-2 peer-focus-visible:ring-theme-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-page peer-disabled:cursor-not-allowed peer-disabled:opacity-50 dark:border-border dark:bg-surface-elevated";

const errorTextClass = "mt-1.5 text-xs text-red-600 dark:text-red-400";

export default function FeedbackForm({ recentEvents }: { recentEvents: FeedbackEventOption[] }) {
	const [type, setType] = useState<FeedbackType | "">("");
	const [eventChoice, setEventChoice] = useState("");
	const [otherEvent, setOtherEvent] = useState("");
	const [rating, setRating] = useState<number | null>(null);
	const [message, setMessage] = useState("");
	const [website, setWebsite] = useState("");
	const [errors, setErrors] = useState<FieldErrors>({});
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [status, setStatus] = useState("");
	const [isSending, setIsSending] = useState(false);
	const [isSent, setIsSent] = useState(false);

	const typeGroupRef = useRef<HTMLInputElement>(null);
	const messageRef = useRef<HTMLTextAreaElement>(null);
	const successHeadingRef = useRef<HTMLHeadingElement>(null);

	useEffect(() => {
		if (isSent) successHeadingRef.current?.focus();
	}, [isSent]);

	const trimmedLength = message.trim().length;
	const hasEventPicker = recentEvents.length > 0;
	const showOtherEventInput = !hasEventPicker || eventChoice === OTHER_EVENT;

	const validate = (): FieldErrors => {
		const next: FieldErrors = {};
		if (!type) next.type = "Choose what your feedback is about.";
		if (trimmedLength < FEEDBACK_MESSAGE_MIN) {
			next.message =
				trimmedLength === 0
					? "Please write your feedback."
					: `Please write at least ${FEEDBACK_MESSAGE_MIN} characters.`;
		} else if (trimmedLength > FEEDBACK_MESSAGE_MAX) {
			next.message = `Please keep it under ${FEEDBACK_MESSAGE_MAX.toLocaleString()} characters.`;
		}
		return next;
	};

	const resetForm = () => {
		setType("");
		setEventChoice("");
		setOtherEvent("");
		setRating(null);
		setMessage("");
		setWebsite("");
		setErrors({});
		setSubmitError(null);
		setStatus("");
		setIsSent(false);
	};

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (isSending) return;

		setSubmitError(null);
		const nextErrors = validate();
		setErrors(nextErrors);
		const errorCount = Object.keys(nextErrors).length;
		if (errorCount > 0) {
			setStatus(
				errorCount === 1 ? "Please fix 1 field to continue." : `Please fix ${errorCount} fields.`
			);
			if (nextErrors.type) typeGroupRef.current?.focus();
			else messageRef.current?.focus();
			return;
		}

		const eventName =
			type === "event"
				? (showOtherEventInput ? otherEvent.trim() : eventChoice) || undefined
				: undefined;

		setIsSending(true);
		setStatus("Sending your feedback…");
		try {
			await submitFeedback({
				type: type as FeedbackType,
				eventName,
				rating: rating ?? undefined,
				message: message.trim(),
				website,
			});
			setStatus("Feedback sent. Thank you.");
			setIsSent(true);
		} catch (err) {
			const apiErr = err as ApiError;
			const text =
				apiErr?.status !== undefined
					? apiErr.message
					: "We couldn't reach the server. Check your connection and try again.";
			setSubmitError(text);
			setStatus("");
		} finally {
			setIsSending(false);
		}
	};

	if (isSent) {
		return (
			<FormCard className="text-center">
				<div className="mb-5 flex justify-center">
					<div className="dark:bg-surface-elevated flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:text-emerald-400">
						<CircleCheck className="h-8 w-8" aria-hidden />
					</div>
				</div>
				<h2
					ref={successHeadingRef}
					tabIndex={-1}
					className={`text-2xl font-semibold tracking-tight outline-none ${textHeading}`}
				>
					Thanks for your feedback
				</h2>
				<p className={`mx-auto mt-3 max-w-[26rem] text-sm leading-relaxed ${textMuted}`}>
					It was sent anonymously. The exec team reads every response and uses it to plan
					what&apos;s next.
				</p>
				<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
					<button type="button" onClick={resetForm} className={pillOutline}>
						Send more feedback
					</button>
					<Link href="/events" className={pillOutline}>
						See upcoming events
					</Link>
				</div>
				<p className="sr-only" role="status" aria-live="polite">
					{status}
				</p>
			</FormCard>
		);
	}

	return (
		<FormCard className="!p-6 sm:!p-8">
			<form data-form-ui noValidate onSubmit={handleSubmit} className="space-y-7">
				{/* Out-of-flow helpers first so the last visible block ends the card. */}
				<p className="sr-only" role="status" aria-live="polite">
					{status}
				</p>

				{/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped. */}
				<div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
					<label htmlFor="feedback-website">Website</label>
					<input
						id="feedback-website"
						type="text"
						name="website"
						tabIndex={-1}
						autoComplete="off"
						value={website}
						onChange={(e) => setWebsite(e.target.value)}
					/>
				</div>

				<fieldset
					aria-describedby={errors.type ? "feedback-type-error" : undefined}
					disabled={isSending}
				>
					<legend className={formLabelClass}>What&apos;s this about?</legend>
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						{TYPE_OPTIONS.map((option, index) => (
							<label key={option.value} className="relative block">
								<input
									ref={index === 0 ? typeGroupRef : undefined}
									type="radio"
									name="type"
									value={option.value}
									checked={type === option.value}
									onChange={() => {
										setType(option.value);
										setErrors((prev) => ({ ...prev, type: undefined }));
									}}
									className="peer sr-only"
								/>
								<span className={choiceClass}>
									<span className={`text-sm font-semibold ${textHeading}`}>{option.label}</span>
									<span className={`mt-0.5 text-xs ${textMuted}`}>{option.hint}</span>
								</span>
							</label>
						))}
					</div>
					{errors.type && (
						<p id="feedback-type-error" className={errorTextClass}>
							{errors.type}
						</p>
					)}
				</fieldset>

				{type === "event" && (
					<div className="space-y-4">
						{hasEventPicker && (
							<FormField label="Which event?" htmlFor="feedback-event" optional>
								<FormSelect
									id="feedback-event"
									value={eventChoice}
									onChange={(e) => setEventChoice(e.target.value)}
									disabled={isSending}
								>
									<option value="">Choose a recent event</option>
									{recentEvents.map((event) => (
										<option key={event.value} value={event.value}>
											{event.label}
										</option>
									))}
									<option value={OTHER_EVENT}>Other / not listed</option>
								</FormSelect>
							</FormField>
						)}
						{showOtherEventInput && (
							<FormField
								label={hasEventPicker ? "Event name" : "Which event?"}
								htmlFor="feedback-event-name"
								optional
							>
								<FormInput
									id="feedback-event-name"
									type="text"
									value={otherEvent}
									onChange={(e) => setOtherEvent(e.target.value)}
									maxLength={FEEDBACK_EVENT_NAME_MAX}
									disabled={isSending}
									placeholder="e.g. Journaling night"
									autoComplete="off"
								/>
							</FormField>
						)}
					</div>
				)}

				<fieldset disabled={isSending}>
					<legend className={formLabelClass}>
						{type === "general" ? "How are we doing overall?" : "How was it?"}
						<span className="font-normal text-zinc-500"> (optional)</span>
					</legend>
					<div className="flex flex-wrap items-center gap-2">
						{RATING_LABELS.map((label, index) => {
							const value = index + 1;
							return (
								<label key={value} className="relative">
									<input
										type="radio"
										name="rating"
										value={value}
										checked={rating === value}
										onChange={() => setRating(value)}
										className="peer sr-only"
									/>
									<span
										className={`${choiceClass} !h-11 !w-11 items-center justify-center !rounded-full !px-0 !py-0 text-sm font-semibold ${textHeading} peer-checked:!bg-pill peer-checked:!text-pill-fg`}
									>
										{value}
										<span className="sr-only"> out of 5, {label.toLowerCase()}</span>
									</span>
								</label>
							);
						})}
						{rating !== null && (
							<button
								type="button"
								onClick={() => setRating(null)}
								className={`ml-1 rounded-md px-2 py-1 text-xs underline-offset-4 hover:underline ${textMuted}`}
							>
								Clear rating
							</button>
						)}
					</div>
					<p className={formHintClass} aria-hidden>
						1 = poor, 5 = great
					</p>
				</fieldset>

				<div>
					<label htmlFor="feedback-message" className={formLabelClass}>
						Your feedback
					</label>
					<textarea
						id="feedback-message"
						ref={messageRef}
						value={message}
						onChange={(e) => {
							setMessage(e.target.value);
							if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
						}}
						rows={6}
						maxLength={FEEDBACK_MESSAGE_MAX}
						disabled={isSending}
						required
						aria-invalid={errors.message ? true : undefined}
						aria-describedby={`feedback-message-hint${errors.message ? " feedback-message-error" : ""}`}
						placeholder="What worked, what didn't, what you'd like to see next…"
						className={`${formInputClass} min-h-40 resize-y leading-relaxed ${
							errors.message ? "!border-red-500 dark:!border-red-400" : ""
						}`}
					/>
					<div className="mt-1.5 flex items-start justify-between gap-4">
						<p id="feedback-message-hint" className="dark:text-fg-muted text-xs text-zinc-500">
							At least {FEEDBACK_MESSAGE_MIN} characters. Please leave out names and other personal
							details.
						</p>
						<p
							className={`shrink-0 text-xs tabular-nums ${
								message.length > FEEDBACK_MESSAGE_MAX * 0.9
									? "text-amber-700 dark:text-amber-400"
									: "dark:text-fg-muted text-zinc-500"
							}`}
							aria-hidden
						>
							{message.length.toLocaleString()} / {FEEDBACK_MESSAGE_MAX.toLocaleString()}
						</p>
					</div>
					{errors.message && (
						<p id="feedback-message-error" className={errorTextClass}>
							{errors.message}
						</p>
					)}
				</div>

				{submitError && (
					<div
						role="alert"
						className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
					>
						{submitError}
					</div>
				)}

				<div>
					<FormSubmitButton disabled={isSending} aria-disabled={isSending}>
						{isSending ? "Sending…" : "Send anonymously"}
					</FormSubmitButton>
					<p className={`mt-3 text-center text-xs ${textMuted}`}>
						No sign-in. We don&apos;t store your name, email or IP address.
					</p>
				</div>
			</form>
		</FormCard>
	);
}
