/**
 * Discussions & Journaling archive.
 *
 * Curated from the club's Google Drive ("Discussions/Journaling", "Book Talks" and the
 * 24/25 event planning folders). Only session content is published here: topics, the
 * framing we presented and the prompts we asked. Never members' answers, names or
 * attendance. Prompts are quoted as written, with light typo fixes.
 */

export type ArchiveType = "discussion" | "journaling" | "book-talk";

export const ARCHIVE_TYPE_LABELS: Record<ArchiveType, { singular: string; plural: string }> = {
	discussion: { singular: "Discussion", plural: "Discussions" },
	journaling: { singular: "Journaling", plural: "Journaling" },
	"book-talk": { singular: "Book talk", plural: "Book talks" },
};

export const ARCHIVE_THEMES = [
	"Purpose",
	"Mindset",
	"Discipline",
	"Stress & anxiety",
	"Self-esteem",
	"Relationships",
	"Reflection",
	"Philosophy",
	"Health",
	"Resilience",
	"Authenticity",
	"Gratitude",
	"Community",
	"Learning",
] as const;

export type ArchiveTheme = (typeof ARCHIVE_THEMES)[number];

export type ArchivePrompt =
	| string
	| {
			text: string;
			/** Short framing read out before the question (definition, quote, analogy). */
			context?: string;
			followUp?: string;
			/** Section heading inside a session (e.g. a journaling technique). */
			group?: string;
	  };

export interface ArchiveResource {
	label: string;
	/** Public URL, or an internal path starting with "/". Never a Drive link. */
	href: string;
	note?: string;
}

export interface ArchiveEntry {
	slug: string;
	type: ArchiveType;
	title: string;
	/** ISO date (YYYY-MM-DD) of the session, when known. */
	date?: string;
	/** True when the date is inferred (e.g. from when the slides were uploaded). */
	dateApprox?: boolean;
	/** Academic year, e.g. "2025/26". */
	year: string;
	/** Term label when there is no exact date. */
	term?: string;
	themes: ArchiveTheme[];
	summary: string;
	quote?: { text: string; attribution: string };
	/** Frameworks, definitions or readings presented in the intro. */
	keyIdeas?: string[];
	prompts: ArchivePrompt[];
	resources?: ArchiveResource[];
	collaborator?: string;
	/** Shown in small print on the expanded card. */
	sourceNote?: string;
	/** The session's cover graphic, saved under public/. */
	graphic?: { src: string; width: number; height: number; instagramUrl?: string };
}

const FINAL_TAKEAWAY =
	"Going in a circle: what is one key takeaway you got from today's discussion? How will you apply it in your life?";

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
	// ───────────────────────────── 2026/27 ─────────────────────────────
	{
		slug: "naming-wins-and-losses",
		type: "discussion",
		title: "Naming Wins and Losses",
		date: "2026-11-04",
		year: "2026/27",
		graphic: {
			src: "/events/past/discussions-fall-2026/03.jpg",
			width: 1600,
			height: 1600,
		},
		themes: ["Mindset", "Resilience", "Self-esteem"],
		summary:
			"A discussion about why losses stay with us longer than wins, how negativity bias shapes our decisions and self-esteem, and how naming an emotion can help us respond to it with more clarity.",
		keyIdeas: [
			"Negativity bias: our emotional response to a loss usually outweighs our response to a win.",
			"A $20 found is quickly forgotten, while a $20 lost stays vivid. The same asymmetry shows up in how we replay wins and losses.",
			"Negativity bias can make us cautious and help us learn from mistakes, but too much of it keeps us dwelling on the negative, lowering self-esteem and leading to poorer decisions.",
			"Affect labeling: name the emotion attached to a situation. Situation + emotion = labeled feeling (for example, midterms + fear = anxious).",
		],
		prompts: [
			"What is one winning moment that you’re really proud of to this day?",
			"What is one losing moment that you think about often and comfortable enough for you to share?",
			"Think of a really big win that you’ve had for the month of October. Think of a relatively small loss you’ve had this week so far. Which of them would you be thinking in the back of your head more often?",
			{
				group: "Interactive Activity! (Labeling)",
				text: "While going around… What patterns are you noticing within the group? Is there a general explanation we can use to determine ‘wins’ and ‘losses’?",
			},
			"Reflect on a time when you were impacted by a huge loss but needed to push your response back to deal with other responsibilities. How did you navigate through it? Was it helpful or harmful?",
			"Reflect on a moment where labeling a feeling you’re experiencing has helped or could help you. What kind of names did or could you make with it?",
		],
		resources: [
			{
				label: "Session slides",
				href: "/archive/2026-27/naming-wins-and-losses.pdf",
				note: "PDF",
			},
		],
	},
	{
		slug: "reimagining-change",
		type: "discussion",
		title: "Reimagining Change",
		date: "2026-10-21",
		year: "2026/27",
		graphic: {
			src: "/events/past/discussions-fall-2026/covers/reimagining-change.png",
			width: 2380,
			height: 2380,
		},
		themes: ["Mindset", "Resilience", "Reflection"],
		summary:
			"A discussion about change: the parts of ourselves we're afraid to lose, the comfort zones we return to, and whether we can grow through change rather than just recover from it.",
		prompts: [
			{
				group: "Concept-Related Questions",
				text: "What is one part of yourself that you're afraid will change? Why is it important to you for it to stay constant?",
			},
			"Think of a time where you had to consciously change yourself for a situation. Why did you do so? How did it affect you over time?",
			"Imagine you are not in this discussion but in your comfort zone. What does it look like? Where would you be? Imagine the small details that would feel missing without it. Was it the same place you had in mind when you were younger?",
			"Do you think humanity will ever be able to ‘decode’ our brain to change our fearful response to change? If so, why would it be useful to you? If not, why would you want to stay fearful?",
			"Do you think you are antifragile? Describe a moment where you think you have already applied the concept of antifragility.",
			"Is being resilient to change the same as being antifragile to change? How would you describe the two perspectives in the situation you described from the last prompt?",
		],
		resources: [
			{
				label: "Session prompts",
				href: "/archive/2026-27/reimagining-change.pdf",
				note: "PDF",
			},
		],
	},
	{
		slug: "the-mind-in-music",
		type: "discussion",
		title: "The Mind in Music",
		term: "Fall 2026",
		year: "2026/27",
		graphic: {
			src: "/events/past/discussions-fall-2026/02.jpg",
			width: 1600,
			height: 1600,
		},
		themes: ["Health", "Stress & anxiety", "Reflection"],
		summary:
			"A discussion about the sounds we live with: how music can soothe or intensify a mood, why certain songs hold memories, and how closely we listen to what's around us.",
		prompts: [
			"Think of a time when you used music to soothe tense emotions or moods in your mind. a. Describe how it calmed yourself after listening to it. b. Now, think of the usual music genres you listen to. Are they similar/different to it?",
			"Do you think that you, and by extension, others associate with specific genres based on your current mental condition(s)? a. Why or why not would that be the case?",
			"Think of a moment where you were in a really gloomy and difficult to get through situation. a. What feelings were circulating through you that set the mood for you in that period?",
			"If people listen to music to amplify a greater mood for themselves, they also do the opposite; amplifying their gloomy moods and negative emotions. a. Why do you think people do that to themselves? b. Would you do the same to yourself in some situations?",
			"Think of a song that was recommended/reminded to you of a memory of someone else or an experience. a. Have you listened to them lately? What did you like/dislike about them? b. What kind of feelings would evoke from you when imagining that memory with the song on the side?",
			"Keep a song that you really like listening to in the back of your head. a. Share that song with your partner by explaining why they SHOULD listen to the song!",
		],
		resources: [
			{
				label: "Session prompts",
				href: "/archive/2026-27/the-mind-in-music.pdf",
				note: "PDF",
			},
		],
		sourceNote:
			"Title taken from the session's list of potential titles. Date not listed on the slides.",
	},

	// ───────────────────────────── 2025/26 ─────────────────────────────
	{
		slug: "structured-introspection",
		type: "discussion",
		title: "Structured Introspection: Cognitive Behavioural Perspectives",
		date: "2026-03-23",
		year: "2025/26",
		themes: ["Reflection", "Mindset"],
		summary:
			"Thinking about our thinking. We used the cognitive behavioural model of thoughts, emotions and behaviours to look for the patterns, core beliefs and distortions behind how we respond to everyday life.",
		keyIdeas: [
			"Cognitive behavioural models grew out of Aaron Beck's work: our thoughts, emotions and behaviours all influence one another.",
			"Three levels of cognition: conscious thoughts, automatic thoughts, and schemas (core beliefs and personal rules shaped by repeated influences).",
			"Common cognitive distortions: all-or-nothing thinking, catastrophizing and overgeneralization.",
		],
		prompts: [
			{
				text: "Cognitive Behavioural models are built on the premise that our thoughts, behaviours, and emotions all influence one another. Can you think of an example in your daily or personal life in which any one of these three factors significantly influences the other?",
				followUp:
					"Do you find that any of these 3 factors tend to usually precede the others? For example, might you often find that your behaviours or emotions follow your thoughts, or the other way around? Do you find this helpful, unhelpful, or anything in between?",
			},
			{
				context:
					"Conscious thoughts are rational thoughts and choices made with full awareness. Automatic thoughts flow rapidly, so you may not be fully aware of them, or able to check them for accuracy or relevance.",
				text: "Can you think of some examples in your daily life discerning these 2 different levels of cognition?",
				followUp:
					"Do you ever find yourself trying to check your conscious thoughts for accuracy or relevance? Do you ever find yourself trying to check your automatic thoughts for accuracy or relevance?",
			},
			{
				context:
					"The third level of cognition is our schemas: our core beliefs and personal rules for processing information, shaped by repeated influences.",
				text: "Think about some of the examples you thought of in the first and second questions. When you look at the content of your thoughts and the context, do you notice a pattern arising? Do you notice how some of your thoughts surrounding certain situations might be based on one or more schemas?",
				followUp:
					"Where might you think some of these schemas come from? Can you recall experiences which may have influenced them? Do you think the schemas that you have are accurate and/or helpful, or unhelpful?",
			},
			{
				context:
					"Cognitive distortions are unhelpful thinking styles, like all-or-nothing thinking (if I am not perfect I'm a failure), catastrophizing (imagining the worst case scenario) and overgeneralization (seeing a single negative event as a never-ending pattern of defeat).",
				text: "In consideration of the thoughts and schemas that we've discussed so far, can you think of any way in which they might be distorted in these specific ways?",
			},
			"The way we think is not always negatively distorted. Can you think of situations or events that make you feel empowered, positive, fulfilled, purposeful/meaningful, and are generally free from negative distortions or even ameliorate distortions? Why is this the case?",
			"Do you have any takeaways from the self-examination and discussions from today? Feel free to think about this from the perspectives of building awareness, or acceptance of or challenging our awarenesses.",
		],
		resources: [
			{ label: "Read the full write-up on our blog", href: "/blog/cbt-introspection" },
			{
				label: "Cognitive behavioural therapy",
				href: "https://en.wikipedia.org/wiki/Cognitive_behavioral_therapy",
				note: "Wikipedia",
			},
		],
	},
	{
		slug: "life-audit",
		type: "journaling",
		title: "Life Audit",
		date: "2026-03-09",
		graphic: {
			src: "/events/archive/life-audit.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DVpCgvBD9cT/",
		},
		year: "2025/26",
		themes: ["Purpose", "Discipline", "Reflection"],
		summary:
			"A guided, written audit of where you are and where you want to be: release the brake (limiting beliefs and habits), press the gas (define success), preview the destination, then build a daily plan you can actually stick to.",
		keyIdeas: [
			"Two pedals: the brake is what holds you back, the gas is a clear picture of where you're going.",
			"Pick a 6–12 month horizon so the goal feels close enough to act on.",
			"Forget the result and focus on the input: small daily actions that make success close to inevitable.",
		],
		prompts: [
			{ group: "Release the brake", text: "What is holding you back from where you want to be?" },
			{ group: "Release the brake", text: "What limiting belief are you still holding onto?" },
			{
				group: "Release the brake",
				text: "What bad habits are you currently doing that are holding you back?",
			},
			{
				group: "Press the gas",
				text: "What does success look like to you? Think big (ignore thinking “realistic”) and design your life as if it were perfected: your friends, health, finances, where you live, your family and love life.",
			},
			{
				group: "Preview the destination",
				text: "If you knew all of your goals were achievable and would happen in the time frame you set yourself, how would your present self act now?",
			},
			{
				group: "Create the plan",
				text: "What action can you take towards your goal that would make it impossible for you not to succeed? What type of input can you work towards the goal?",
			},
		],
		resources: [{ label: "Read the full Life Audit on our blog", href: "/blog/life-audit" }],
	},
	{
		slug: "importance-of-community",
		type: "discussion",
		title: "The Importance of Community",
		date: "2026-03-02",
		graphic: {
			src: "/events/archive/importance-of-community.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DVZXiFxkqn9/",
		},
		year: "2025/26",
		themes: ["Community", "Relationships"],
		summary:
			"Why community matters for our mental health, why men in particular can struggle to build it, and how self-improvement goes further when we do it together.",
		quote: {
			text: "The key is to keep company only with people who uplift you, whose presence calls forth your best.",
			attribution: "Epictetus",
		},
		keyIdeas: [
			"People today feel more isolated, and prolonged isolation can reinforce negative cycles of thinking that go unchallenged.",
			"Some men idealize self-reliance over interdependence, and self-improvement culture often prizes competition over cooperation.",
			"Being in community eases the fear of doing things alone, helps us understand each other and ourselves, and keeps us accountable.",
		],
		prompts: [
			"Communities can provide numerous mental health benefits (i.e. religious communities providing a sense of meaning to its members). Can you think of a community that you are or were a part of that has improved your mental health?",
			"Some problems, including those relating to mental health, require or are better addressed by people working together rather than just individuals acting on their own. What are some of the ways that communities are better equipped to address mental health problems compared to individual solutions?",
			"What do you think are some potential barriers to forming strong communities? How do you think we can overcome said barriers?",
			"Do you think that men face unique struggles with forming communities? If so, what are some of the ways that may cause men to struggle more at making connections?",
			"What are some ways that communities can negatively impact the mental health of its members? How can we avoid these problems in our pursuits to build community?",
			"Many people today are a part of online communities. What are some key differences between online and face-to-face communities and how do these differences impact our mental health?",
			"Some would say that the culture around self-improvement can feel highly individualistic. How can taking part in activities geared towards self-improvement with other people help us on our own journey to improve ourselves?",
			"What are some important takeaways from this discussion that you can apply to your own efforts at building community?",
		],
	},
	{
		slug: "four-agreements",
		type: "book-talk",
		title: "Book Talk: The Four Agreements",
		date: "2026-02-23",
		graphic: {
			src: "/events/archive/four-agreements.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DVHe8-WEkEX/",
		},
		dateApprox: true,
		year: "2025/26",
		themes: ["Mindset", "Relationships"],
		summary:
			"A book talk on Don Miguel Ruiz's The Four Agreements, and how a few simple commitments about our words, our assumptions and what we take personally shape the reality we live in.",
		keyIdeas: [
			"Be impeccable with your word: mind shapes reality.",
			"Don't take anything personally.",
			"Don't make assumptions.",
			"Related reading: belief shapes habits, and habits shape action.",
		],
		prompts: [],
		resources: [
			{
				label: "The Four Agreements",
				href: "https://en.wikipedia.org/wiki/The_Four_Agreements",
				note: "Wikipedia",
			},
		],
		sourceNote: "Date inferred from when the slides were made.",
	},
	{
		slug: "anxiety-and-freedom",
		type: "discussion",
		title: "Anxiety and Freedom",
		date: "2026-02-02",
		graphic: {
			src: "/events/archive/anxiety-and-freedom.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DUPDiA5D11_/",
		},
		year: "2025/26",
		themes: ["Philosophy", "Stress & anxiety"],
		summary:
			"Inspired by Kierkegaard: can anxiety be a sign that something matters to us, and is the freedom to choose a gift or a burden?",
		quote: {
			text: "Anxiety is the dizziness of freedom.",
			attribution: "Søren Kierkegaard, The Concept of Anxiety",
		},
		keyIdeas: [
			"Anxiety and excitement are closely linked, and both can signal that we have something at stake.",
			"Want to go deeper? UBC's PHIL 385 and PHIL 316 read Kierkegaard, including Either/Or, The Sickness Unto Death and Fear and Trembling.",
		],
		prompts: [
			"How can we reframe anxiety to be something that indicates meaning and stake, in a positive sense, as opposed to a negative emotion?",
			"Have you ever felt guilty from not living up to certain possibilities in your life? How can we use that as fuel going forward, recognizing that with our current & future choices, there is guilt at stake?",
			"If we never felt anxious, would life turn empty or peaceful? Do you think that feeling anxiety correlates to feeling a sense of meaning?",
			"Do you personally thrive off structure and systems, or freedom? Or, if it depends on the situation, try to uncover why.",
			{
				context: "“The self is a relation that relates itself to itself.” — Søren Kierkegaard",
				text: "Kierkegaard states that we have a relation to ourselves. Does that bring about an additional sense of responsibility or anxiety with how we relate to our own reality that we construct?",
			},
			{
				context: "“Man is condemned to be free.” — Jean-Paul Sartre",
				text: "Is freedom in our lives a gift or a burden? How can structure be empowering, whereas freedom be limiting?",
			},
		],
		resources: [
			{
				label: "The Concept of Anxiety",
				href: "https://en.wikipedia.org/wiki/The_Concept_of_Anxiety",
				note: "Wikipedia",
			},
		],
	},
	{
		slug: "daily-stoic",
		type: "book-talk",
		title: "Book Talk: The Daily Stoic",
		date: "2026-01-26",
		graphic: {
			src: "/events/archive/daily-stoic.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DT8tvdpEoNw/",
		},
		year: "2025/26",
		themes: ["Philosophy", "Resilience"],
		summary:
			"Selected passages from Ryan Holiday's The Daily Stoic, from an introduction to Stoicism through the months on right action, pragmatism, and fortitude and resilience.",
		keyIdeas: [
			"Introduction to Stoicism, opening with a quote from Seneca.",
			"May: Right Action.",
			"August: Pragmatism.",
			"September: Fortitude and Resilience.",
		],
		prompts: ["What is Stoicism, to you?"],
		resources: [
			{ label: "The Daily Stoic", href: "https://dailystoic.com/", note: "dailystoic.com" },
		],
	},
	{
		slug: "fear-of-failure",
		type: "discussion",
		title: "Fear of Failure",
		date: "2026-01-19",
		graphic: {
			src: "/events/archive/fear-of-failure.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DTlw_YukobQ/",
		},
		year: "2025/26",
		themes: ["Resilience", "Mindset"],
		summary:
			"How the fear of failing keeps us from committing, practical ways to make failure less scary, and how cognitive restructuring helps us reframe setbacks.",
		quote: {
			text: "The credit belongs to the man who is actually in the arena… who at the worst, if he fails, at least fails while daring greatly.",
			attribution: "Theodore Roosevelt",
		},
		keyIdeas: [
			"Make it less scary: lower the cost of failing while you learn.",
			"Break it into easier steps, so confidence builds one progression at a time.",
			"Make yourself accountable to someone or something outside your head.",
			"Cognitive restructuring: challenge negative or distorted thoughts with more balanced, realistic ones.",
		],
		prompts: [
			"What strategies do you use to reduce your fear of failure? Do they fall into any of these categories: making it less scary, breaking it into easier steps, or making yourself accountable?",
			{
				context:
					"“I've missed more than 9000 shots in my career. I've lost almost 300 games. 26 times, I've been trusted to take the game winning shot and missed. I've failed over and over and over again in my life…” — Michael Jordan",
				text: "How would you reframe this scenario?",
			},
			"How would you reframe this: “I didn't get the job. I'm not good enough. I'm just really bad at talking to people in interviews.”",
			"How would you reframe failing a test? What feedback does it give you about where you can improve?",
			"Is there a time where you reframed failure? What are some ways you can implement this going forward?",
		],
	},
	{
		slug: "being-authentic",
		type: "discussion",
		title: "Being Authentic",
		date: "2025-11-24",
		graphic: {
			src: "/events/archive/being-authentic.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DRbCNdfEdbI/",
		},
		year: "2025/26",
		themes: ["Authenticity", "Relationships"],
		summary:
			"What being authentic really means, when it can work against us, and how knowing ourselves leads to stronger connections and better alignment with our purpose.",
		prompts: [
			"Before we jump into talking about authenticity, what are some counter examples, or situations in which you think being authentic could work against you?",
			"Building off last week's discussion about purpose and meaning, how do you believe knowing yourself can lead to better alignment with your purpose (whether in your career or other things you pursue)?",
			"How can trying to appease others through “saying what you think they want to hear”, whether through dating, interviews, or any new encounter actually sabotage you? In other words, how can being inauthentic work against you?",
			"Do you believe others can sense when you're being authentic or not? Explain how you've personally been able to tell when others are being genuine or not.",
			"How can being authentic lead to stronger connections with others, through friendships, and relationships, or otherwise? How have you personally experienced this?",
			"Do you believe in discovering your true self or cultivating it? Or, is there perhaps a more nuanced way you think of this idea?",
			"What are your main takeaways/thoughts about being authentic?",
		],
	},
	{
		slug: "finding-purpose-and-meaning",
		type: "discussion",
		title: "Finding Purpose and Meaning",
		date: "2025-11-17",
		graphic: {
			src: "/events/archive/finding-purpose-and-meaning.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DRIf1BTEq7S/",
		},
		year: "2025/26",
		themes: ["Purpose", "Philosophy", "Resilience"],
		summary:
			"Inspired by Viktor Frankl's Man's Search for Meaning: finding meaning through what we create, what we experience and even how we suffer, and choosing our attitude in any circumstance.",
		quote: {
			text: "Everything can be taken from a man but one thing: the last of the human freedoms—to choose one's attitude in any given set of circumstances, to choose one's own way.",
			attribution: "Viktor Frankl, Man's Search for Meaning",
		},
		keyIdeas: [
			"Creating: meaning through work, deeds and teaching.",
			"Experiencing: meaning through something, someone or some place.",
			"Suffering: turning a predicament into an achievement.",
			"Life isn't about seeking happiness, avoiding pain or gaining pleasure, but finding meaning.",
		],
		prompts: [
			"Frankl suggests that a person endures their hardest moments by orienting themselves toward the future. What “future task, goal, or responsibility” gives you strength when times are hard (you're ‘suffering’), and how has recalling it helped you?",
			"Instead of asking what more we can expect from life, Frankl proposes we ask what life “expects from us”. While you may not have read the book, how would you interpret this, and how does that shift in perspective influence your approach to suffering, setbacks, or moments when you feel stuck?",
			"Meaning can come not only from achievement but from experiences, relationships, and love. In what areas of your life do you derive meaning from experiencing rather than accomplishing?",
			"Frankl writes that suffering “ceases to be suffering” when you can give it meaning. Can you recall a difficult experience that had a positive effect on you? What helped you reframe that suffering in your mind, and how might that perspective help you with future challenges?",
			"Frankl cautions against believing we are only products of circumstance (like a determinist might think). How might a more agency-driven approach in taking things to be your own responsibility help you gain control? Not to dive too deep into determinism vs. free will, but if you disagree with this approach, why?",
			"Frankl says freedom becomes empty unless it comes with responsibility. How do you personally balance freedom with responsibility to choose wisely?",
			"Frankl suggests that sometimes being hyper-intentional with our actions might lead to the inverse effect, via the anxiety it brings. Can you think of an example wherein that has happened to you? What do you think the ‘right’ approach would be?",
			"In a world that often equates worth with output (hustle culture), how do you remind yourself of your inherent value? What practices help you separate who you are from what you achieve?",
			"Tragic optimism is the ability to remain hopeful despite pain, guilt, and death. How do you cultivate this kind of grounded optimism, when faced with suffering? What habits help you stay resilient in cultivating meaning through suffering?",
		],
		resources: [
			{
				label: "Man's Search for Meaning",
				href: "https://en.wikipedia.org/wiki/Man%27s_Search_for_Meaning",
				note: "Wikipedia",
			},
		],
	},
	{
		slug: "journaling-through-setbacks",
		type: "journaling",
		title: "Journaling Through Setbacks",
		date: "2025-11-03",
		graphic: {
			src: "/events/archive/journaling-through-setbacks.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DQkYVcNkhxw/",
		},
		dateApprox: true,
		year: "2025/26",
		collaborator: "UBC PSC",
		themes: ["Reflection", "Resilience", "Gratitude"],
		summary:
			"A midterm-season journaling workshop co-hosted with UBC PSC: redefining success on our own terms, naming the setbacks of the term, building coping skills, and writing a letter from our best self.",
		keyIdeas: [
			"Why we journal: it enhances mental clarity and emotional processing, fosters mindfulness and self-awareness, encourages reflection and growth, reduces stress and anxiety, and documents our experiences.",
		],
		prompts: [
			{
				group: "Redefining success",
				text: "How can you define success in your own terms? How can you reframe it effectively in a way that speaks to you and your values?",
			},
			{
				group: "Redefining success",
				text: "How can you apply your definition of success to any setbacks that you have faced this term? Can you find success in your efforts and what you learned from them, even if the outcome is not what you wanted?",
			},
			{
				group: "Handling setbacks",
				text: "What are some difficult experiences that you went through this term? Writing it down and naming them can help release them emotionally and offer new perspectives.",
			},
			{
				group: "Handling setbacks",
				text: "Who do you reach out to during difficult times for support? What is it about this connection that gives you some much-needed relief?",
			},
			{
				group: "Handling setbacks",
				text: "There are many circumstances that are beyond our control. But for situations that we can influence, what are some problem-solving strategies that you rely on to help you get through them?",
			},
			{
				group: "Handling setbacks",
				text: "If things get too intense for you and your existing support network, are you willing to consider any professional help? If so, what kind of professional support?",
			},
			{
				group: "Coping skills",
				text: "When things get stressful and tough, what are some things that you do to cope? What are these activities, self-care techniques, and refreshing things that you enjoy?",
			},
			{
				group: "Coping skills",
				text: "Aside from some of your existing coping skills, what are 1–2 new coping skills that you are realistically open to trying?",
			},
			{
				group: "Coping skills",
				text: "What are some unhealthy ways that you deal with emotions? What coping skills can you use to replace them?",
			},
			{
				group: "Letter of affirmation",
				context:
					"Visualize the most capable, skilled, strongest, and best version of yourself, looking back at you now many years from now. As that version of yourself, write a letter to your current self that will uplift you from any difficult circumstances you may be facing.",
				text: "What advice would this best version of yourself give you?",
			},
			{
				group: "Letter of affirmation",
				text: "What are some words of support that this best version of you would say to you during trying times?",
			},
			{
				group: "Letter of affirmation",
				text: "How would this best version of yourself help you celebrate your achievements and your milestones, no matter how small?",
			},
		],
		sourceNote: "Co-hosted with UBC PSC. Date inferred from when the slides were uploaded.",
	},
	{
		slug: "sleep-and-meditation",
		type: "discussion",
		title: "Sleep and Meditation",
		date: "2025-10-27",
		year: "2025/26",
		themes: ["Health", "Stress & anxiety"],
		summary:
			"Why sleep matters more than grind culture admits, what actually affects how well we sleep, and how mindfulness can quiet the thoughts that keep us up at night.",
		keyIdeas: [
			"Habitual short sleep (often defined as under 6 hours a night) is linked to faster mood swings, less emotional control, weaker memory and planning, slower recovery from training, and is a predictor for depression.",
			"In one study, a 6-week mindfulness program improved sleep quality more than standard sleep-hygiene tips.",
			"Regularity matters as much as duration: going to bed and waking up at the same time each day.",
		],
		prompts: [
			"Sometimes we do things intentionally that disrupt our sleep, for a night or for an extended period of time. What do we end up feeling afterwards from the lack of sleep, mentally or physically?",
			"When you choose to cut sleep for something (work, studying, scrolling, social stuff), what story do you tell yourself to justify it? Looking back, was that story true?",
			{
				context:
					"Bryan Johnson brings up the idea of “Grind Culture”, and how it glorifies sacrificing our health for money/status/success. A common phrase that comes from this is “I only got X hours of sleep last night”, under the context that this sacrifice is admirable.",
				text: "Do you believe in “Grind Culture”? Has the idea of it ever influenced your lifestyle choices or the quality of sleep? Can success and health coexist?",
			},
			"How do the people we spend the most time with affect our sleep? Do you find yourself staying up late because of social plans, group chats, gaming, etc.? How can we balance sleep with other commitments?",
			"One aspect of sleep that is just as important as the duration of sleep is the regularity of sleep. Have you ever faced challenges with sticking to a sleep schedule? What changes did you make/would have to make to stay on a schedule?",
			"There are many variables to sleep quality: temperature, noise, diet, exercise, screen time, stress, mood, etc. What are some variables that you've noticed about how long/well you slept? Did you ever make any changes that improved your sleep?",
			"Mindfulness can help acknowledge thoughts in the present without passing judgement. One cause of lack of sleep is when thoughts play over in your head (“What if tomorrow goes badly?” “Why did I say that?”). Have you ever felt that you weren't able to fall asleep because of these thoughts? How might it change if you were to observe those thoughts instead of trying to fight them?",
			"When you look across all of culture, people, schedule, environment, thoughts, which one feels like the biggest lever for you right now if you wanted even slightly better sleep? Why that one?",
			"What is one key takeaway you got from today's discussion? How will you apply it in your life?",
		],
		resources: [
			{
				label: "Huberman Lab Essentials: Master Your Sleep",
				href: "https://www.hubermanlab.com/episode/essentials-master-your-sleep-be-more-alert-when-awake",
				note: "A science-based approach to sleep and alertness",
			},
			{
				label: "Bryan Johnson: 10 Habits for Sleep",
				href: "https://blueprint.bryanjohnson.com/blogs/news/10-habits-for-sleep",
				note: "A quick overview of ten sleep habits",
			},
		],
	},
	{
		slug: "conquering-overthinking",
		type: "discussion",
		title: "Conquering Overthinking",
		date: "2025-10-20",
		graphic: {
			src: "/events/archive/conquering-overthinking.jpg",
			width: 720,
			height: 900,
			instagramUrl: "https://www.instagram.com/p/DQAxL7ej5mh/",
		},
		year: "2025/26",
		themes: ["Mindset", "Stress & anxiety"],
		summary:
			"Where overthinking shows up in our lives, how uncertainty and perfectionism feed it, and how taking imperfect action helps with both opportunities and time management.",
		prompts: [
			{
				group: "General",
				text: "What are the different ways you notice overthinking manifesting in your life, and what do you believe it's preventing you from doing?",
			},
			{
				group: "General",
				text: "Uncertainty is often the cause of overthinking. In which cases do you find yourself left overthinking due to uncertainty? How can we come to terms with life's inherent uncertainty?",
			},
			{
				group: "General",
				text: "How does perfection stifle our progression and lead to worse results? On the contrary, how can taking action and starting to iterate prove to be more effective, understanding our first draft/time will suck?",
			},
			{
				group: "Opportunities",
				context:
					"“Most people aren't held back by stupidity. They're held back by hesitation […] You assume others are smarter, better, more capable. […] So you wait. You research, you plan, you prepare. […] The issue is that you think there's some threshold you need to reach before you're allowed to begin.”",
				text: "What merit do you think this sentiment has, when considering your opportunities?",
			},
			{
				group: "Opportunities",
				text: "I'm sure you can all relate to feeling like an ‘impostor’ in some area of your life or skillset, whether it's through starting a new job, skill, or showing up in a different environment. How do you think the “fake it ‘til you make it” or “blind confidence” approach can be beneficial in silencing our self-doubt and making strides?",
			},
			{
				group: "Time management",
				text: "Oftentimes, we can get caught up trying to orchestrate the perfect day ahead, in the perfect order to do whichever things in. What's an issue you've found with this tendency, and how can we remedy it?",
			},
			{
				group: "Time management",
				text: "Prioritizing what to do with our time, especially amidst conflicting options and a packed schedule (i.e. midterms, interviews, classes, social, exercise) can be tough and lead to overthinking. How do you prioritize what you do? Do you find yourself seeking to implement a more balanced or intense approach, and in which cases?",
			},
			{ group: "Wrap-up", text: FINAL_TAKEAWAY },
		],
	},
	{
		slug: "self-esteem",
		type: "discussion",
		title: "Self-Esteem",
		date: "2025-10-06",
		year: "2025/26",
		themes: ["Self-esteem", "Mindset"],
		summary:
			"The difference between self-esteem and self-confidence, how other people's opinions shape our self-image, and where healthy self-critique ends and harmful self-judgement begins.",
		prompts: [
			{
				context:
					"Self-esteem refers to whether you appreciate and value yourself; it develops and changes as a result of your life experiences and interactions with other people. Self-confidence is your belief in yourself and your abilities, and can change depending on the situation. (Source: University of Queensland)",
				text: "What do you think about these definitions of self-esteem and self-confidence? How do they apply to your life?",
			},
			"How do our long-term relationships with our family & friends affect our self-esteem differently than newly-made friends and acquaintances? How can their view and opinions of us play into our own self-image?",
			{
				text: "An idea from Mark Manson (writer, podcaster): what can happen to our self-esteem when we place a higher importance on the opinions of others than our own opinions of ourselves?",
				followUp:
					"How can placing this value onto others' opinions sway what we pursue, to impress others instead of fulfilling what's valuable to ourselves?",
			},
			"Some people believe in ‘stacking wins’ to build up self-esteem, while others believe that inner work to build our identity and internal belief is the right starting point. How is self-esteem built? Is it via action or belief?",
			"What are daily habits that chip away at our self-esteem? Examples: comparing yourself to others & relying on external validation.",
			"Andrew Huberman has discussed the balance between confidence and self-scrutiny, warning us against being overly harsh on ourselves. Where can we draw the line between self-critique for our growth and self-judgement that damages our self-esteem?",
			"How can we make an effort to see setbacks and failures in our lives as temporary rather than letting them define us? Can you recall a time you bounced back (or didn't) from failure? How did it affect how you felt about yourself and your actions thereafter?",
			FINAL_TAKEAWAY,
		],
	},
	{
		slug: "overcoming-stress",
		type: "discussion",
		title: "Overcoming Stress",
		date: "2025-09-29",
		year: "2025/26",
		themes: ["Stress & anxiety", "Discipline", "Health"],
		summary:
			"Procrastination, small stresses that pile up, and the quick fixes we reach for, plus Naval Ravikant's idea that stress comes from being pulled in two directions at once.",
		quote: {
			text: "Stress is when your mind is being pulled in two different directions at the same time. If you look at an iron beam, when it's under stress, it's because it's being bent in two different directions.",
			attribution: "Naval Ravikant (paraphrased)",
		},
		keyIdeas: [
			"When the mind is under stress, it often has two conflicting desires at once. Acknowledge them, then resolve it, pick one and be okay losing the other, or decide later.",
		],
		prompts: [
			"Oftentimes we can recognize that doing our tasks in advance will lead to less stress, but we procrastinate. What causes this, and how can we avoid procrastination?",
			"Sometimes small inconveniences in our daily lives like messes at home (dishes, clothes, etc.) or notifications on our phone can pile up and feel very stressful to tackle. What's something in your life that you feel builds up more than you'd like it to, and how can you address that?",
			"Stress from many different obligations during our daily lives can cause us to be distracted, and give into temporary fixes like smoking, doomscrolling, etc. to forget about our problems, only to make them worse. How can we avoid this trap?",
			"Thinking back to Naval's idea that stress is your mind being pulled in two directions at once: how do you think we can reconcile this kind of stress of having conflicting desires?",
			"On this idea from Naval, he suggests picking one and being okay with losing the other. How can you apply that to both the small choices and big life decisions you've had to make?",
			"When in your daily life, for example, during this past week, have you had to stick with one of your time commitments? How did it make you feel before and after you made your decision?",
			"How can you strike a balance between trying to maximize what you can fill your plate with and keeping it to a reasonable amount? When do you think it's good to step back from your commitments, and when should you be ambitious with your time?",
			"How can our health impact the stress levels in our lives, through: sleep, eating habits, caffeine, exercise, etc.? What are some key things you do from a health standpoint that help with managing stress?",
			FINAL_TAKEAWAY,
		],
	},
	{
		slug: "reframing-regret",
		type: "discussion",
		title: "Reframing Regret",
		date: "2025-09-22",
		year: "2025/26",
		themes: ["Mindset", "Purpose"],
		summary:
			"Making peace with past regrets, avoiding future ones, and the “life's doors” analogy for how decisions and commitments open up (or close off) opportunities.",
		keyIdeas: [
			"Life's doors: at any time we have doors in front of us representing decisions.",
			"Making decisions means walking through doors, which lead to more doors behind them.",
			"Living without making decisions or commitments often means having doors closed on us.",
		],
		prompts: [
			"What are the kinds of things that you're confident you wouldn't regret doing? Explore why you think those things are immune to regret.",
			"Regret can often manifest as guilt, especially within the context of decisions or actions that are against what we now know or believe. How can we make an effort to be more forgiving to our past selves for regrets that go against our values now?",
			"What decision today are you repeating that you'll regret five years from now?",
			"How can regret for lost time (say, a day of doomscrolling) be counterproductive in regaining that time and getting back on our feet? How can we instead forgive ourselves and move forward effectively?",
			"Do you live your life and make decisions in order to try minimizing regret? This seems to be a common philosophy, especially among our generation, to make the most of our time. What do you personally think of this framework?",
			"One form of regret comes as FOMO (the fear of missing out), especially within social contexts. How can we reconcile with this feeling? When should it teach us to take more opportunities the next time, and when should we try to make peace with it?",
			{
				group: "Life's doors analogy",
				text: "What are your thoughts on this analogy? Do you believe there are problems you find with thinking of life's decisions in this way? Or, how do you find this analogy to be a good framework for decisions?",
			},
			{
				group: "Life's doors analogy",
				text: "How can this analogy apply to life's big decisions: where to live, which school to attend, which major to pick, etc.?",
			},
			{
				group: "Life's doors analogy",
				text: "Ask yourself how this same idea of diminishing opportunities applies to your everyday life, with what you choose to commit your time to. How can being more intentional with your time affect how you feel at the end of the day about how you spent it?",
			},
			{
				group: "Life's doors analogy",
				text: "How can opening doors, and exploring deeper into your areas of interest (career, locations, projects, etc.) be beneficial? How can you strike a balance of making an informed decision with not taking too long to make it?",
			},
		],
	},
	{
		slug: "developing-discipline",
		type: "discussion",
		title: "Developing Discipline",
		date: "2025-09-15",
		graphic: {
			src: "/events/archive/developing-discipline.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DOm9bgtDqIy/",
		},
		year: "2025/26",
		themes: ["Discipline"],
		summary:
			"Following through on the promises we make to ourselves, seeking discomfort in a world built for comfort, and designing our environment so discipline doesn't rely on willpower alone.",
		prompts: [
			"What is one thing you've been implementing or being more aware of that has made you more disciplined recently? Do you think you can apply that to other areas of your life?",
			"What's one area of your life where you could use more discipline? How could you rephrase the way you see yourself such that you'd become more aligned with the ‘type of person’ you want to be in that area?",
			"Our modern world is full of comfort, through food delivery services, short-form content (e.g. Reels), and other traps for our mental health. How can you actively seek discomfort and avoid the temptation of these easy-access technologies to avoid their side-effects that come with over-consumption?",
			"Think of the promises you haven't been able to uphold during this past week, either to yourself or others. Then, explain whether it was in or out of your control. Finally, what is in your control that you can do to follow through with it the next time?",
			"How can we combat the urge to sleep in past our alarms, eat unhealthy when trying to do the opposite, and avoid other pleasures that our natural instincts drive us towards, instead of our goals?",
			"What are your thoughts on accountability partners for sticking with your goals and habits you're trying to adopt? When might it be better to work without announcing your goals to friends and others?",
			"Discipline often requires saying “no.” What's something you've learned to say no to (or want to) that protects your time, energy, or focus?",
			"Oftentimes, we experience hard feelings that are truly indicators of growth. For example, feeling afraid of doing something turns into bravery once conquered, as does feeling weak while exercising before you become stronger. How have you experienced this sort of change in feelings from what you've overcome in your own life? What can you take from that experience as a reminder into your future endeavours?",
			"Often intertwined with discipline is perseverance. What are some areas of your life that have tested your perseverance, or that you'd like to adopt more perseverance for? What can persevering unlock for you?",
			"What role does environment design play in discipline? For example, how could changing the layout of your room, workspace, or phone settings make discipline easier without relying purely on willpower?",
			"When has discipline felt effortless for you? What conditions made that possible, and how could you re-apply them to other areas of life?",
			"Some people view discipline as restriction, others as freedom. How do you see it? Does thinking of discipline as a form of “self-respect” or “long-term freedom” change how you approach it?",
			"Imagine your future self five years from now who is highly disciplined. What daily practices or mindsets would that version of you have mastered that you could start experimenting with today?",
		],
	},
	{
		slug: "open-up-fall-2025",
		type: "discussion",
		title: "Open Up: Fall 2025 Kickoff",
		date: "2025-09-08",
		year: "2025/26",
		themes: ["Self-esteem", "Purpose", "Discipline", "Relationships"],
		summary:
			"Our first discussion of the year: an icebreaker, then a sampler of questions from the topics coming up that term, from pride and validation to discipline and mortality.",
		keyIdeas: [
			"It's not a debate: there is endless nuance in self-improvement, and what works for one person may not work for another.",
			"Stay action-oriented: name the struggle, then look for next steps instead of dwelling on it.",
			"Listening matters as much as sharing, and you're always welcome to pass on a question.",
		],
		prompts: [
			{
				group: "Icebreaker",
				text: "What is the version of you 10 years from now doing at this very moment?",
			},
			{
				group: "Power of self-esteem",
				text: "Do you respect yourself? If the answer is no, then why not? What steps can you take tonight to start respecting yourself? What steps can you take this week to respect yourself?",
			},
			{
				group: "Kill your pride",
				text: "How often do you think you're too good for something, anything? Be honest, why do you feel this way?",
			},
			{
				group: "External vs. internal validation",
				text: "Is your identity attached to too many external characteristics e.g. club roles, GPA, and if so, why do we let external features define who we are?",
			},
			{
				group: "The power of contentment",
				text: "Is self acceptance with continuous self improvement possible or can you only have one and not the other?",
			},
			{
				group: "The confident self",
				text: "When was the last time you were embarrassed, and how did it actually help you learn or improve?",
				followUp:
					"How would embracing embarrassment more intentionally strengthen your confidence?",
			},
			{
				group: "Finding your why",
				text: "Imagine there was a magical “shortcut pill” you could take that would instantly make you competent at anything. Would you take it to reach your why?",
				followUp:
					"What does your answer reveal about whether your why is about the result or the process?",
			},
			{
				group: "Relationships",
				text: "Which relationships in your life challenge you to grow, and why?",
				followUp: "How do you show up for others in ways that matter, even when it's inconvenient?",
			},
			{
				group: "Developing discipline",
				text: "If someone observed your life for a week, what would they think about your ability to follow through on your commitments, both to yourself and others?",
				followUp:
					"What small changes to your lifestyle would make your actions more aligned with how you'd want to be seen by this observer?",
			},
			{
				group: "Facing mortality",
				text: "Imagine looking back on your life at 80. What would make you feel like you lived fully instead of safely?",
				followUp: "Which “safe choices” today might create future regrets?",
			},
			{
				group: "Final question",
				text: "Go in a circle, what is one thing you've learned from today's discussion? How will you apply it?",
			},
		],
	},

	// ───────────────────────────── 2024/25 ─────────────────────────────
	{
		slug: "power-of-reflection",
		type: "discussion",
		title: "The Power of Reflection",
		date: "2025-03-31",
		graphic: {
			src: "/events/archive/power-of-reflection.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DHw1WtwShF0/",
		},
		year: "2024/25",
		themes: ["Reflection", "Purpose"],
		summary:
			"Our end-of-year discussion: reflection as one of the most powerful tools for growth, asking “why” until we reach the root, and memento mori as a reminder to live deliberately.",
		keyIdeas: [
			"Reflection means looking back on our lives to learn from mistakes, affirm successes, and understand why we did those things.",
			"The key is to stay self-aware and ask yourself questions, not to overthink or overly criticize yourself.",
			"Memento mori: none of us are immortal, and because we die, our lives have meaning. Ask: “If I were to die right now, would I be okay with that?”",
		],
		prompts: [
			{
				group: "Warm-up",
				text: "Quietly think about who you were at the beginning of the year: the challenges you underwent, the things or people you've lost or gained, and who you are now as a result. How does that make you feel?",
			},
			"If we are our actions, who are you becoming, and is that who you want to be?",
			"What is a belief, value, or principle that you unlearned recently that you once let define you?",
			"How do you accept rejection? How can you improve your process to better handle rejection?",
			"What was the process of turning your weaknesses into strengths?",
			"Who are you when no one else is watching?",
			"What's an action or step you've taken to become the person you want to become?",
			"Is there something you've been avoiding or afraid of doing? If you died tomorrow would you regret not doing or saying it?",
			"What's something you've learned from this discussion about reflecting, and about yourself? Is there something you're hoping to change?",
		],
	},
	{
		slug: "epictetus-stoicism-in-action",
		type: "discussion",
		title: "Epictetus: Stoicism in Action",
		date: "2025-03-25",
		graphic: {
			src: "/events/archive/epictetus-stoicism-in-action.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DHgzkNySBio/",
		},
		year: "2024/25",
		themes: ["Philosophy", "Resilience"],
		summary:
			"Lessons from Epictetus, who was enslaved for the first 30 years of his life and still lived out his Stoic principles: focusing on what we control, letting challenges reveal our character, and putting ideas into practice.",
		quote: {
			text: "If you didn't learn these things in order to demonstrate them in practice, what did you learn them for?",
			attribution: "Epictetus",
		},
		keyIdeas: [
			"“Circumstances don't make the man; they only reveal him to himself.”",
			"“Don't put your purpose into one place, and expect to see progress made somewhere else.”",
			"“If you will live the life you deem meaningful, then you will not worry about day to day setbacks.”",
			"“Do not ask things to happen as you wish, but wish them to happen as they do happen, and your life will go smoothly.”",
		],
		prompts: [
			"What's your pettiest recent reaction that Epictetus would 100% roast you for?",
			"How do you measure what kind of person you are? What really reveals character?",
			"Have you ever actively sought out discomfort or challenge to grow? What did you learn?",
			"What challenge are you grateful for because it made you stronger or more self-aware?",
			"What's an example of a time when accepting a situation helped you find peace or clarity?",
			"Are there areas of your life that feel neglected because your focus is elsewhere?",
			"What's something difficult in your life right now that might actually be shaping you for the better? Or what lesson has life been trying to teach you lately?",
			"What do you fear losing control over? And why does that fear hold power over you?",
			"What's something you've handled recently that your past self would be proud of?",
			"What's one thing you've learned from this discussion that can help you put stoicism into action?",
		],
		resources: [
			{
				label: "Discourses of Epictetus",
				href: "https://en.wikipedia.org/wiki/Discourses_of_Epictetus",
				note: "Wikipedia",
			},
		],
	},
	{
		slug: "earn-your-dopamine",
		type: "discussion",
		title: "Rewiring Rewards: How to Earn Your Dopamine",
		date: "2025-03-11",
		graphic: {
			src: "/events/archive/earn-your-dopamine.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DG9gJc0vVlB/",
		},
		year: "2024/25",
		themes: ["Health", "Discipline"],
		summary:
			"Earned versus unearned dopamine: why quick, fleeting pleasures are so hard to resist, and how rest, movement and delayed gratification help us refuel instead of burning out.",
		keyIdeas: [
			"Earned dopamine comes from a workout or any progress toward a worthwhile goal; unearned dopamine comes from quick hits like social media or junk food.",
			"Delayed gratification is resisting an immediate reward for an even greater reward later.",
		],
		prompts: [
			{
				group: "Preview",
				text: "Why is it so hard to stop chasing quick and fleeting pleasures like social media or junk food and focus on activities that are better for us, like exercising or working toward goals? If we know what's good for us, why don't we choose it more often?",
			},
			"What techniques can we employ to triumph against difficult and overwhelming challenges?",
			"Take a moment and reflect on your day by day actions. What do you do to reward yourself? How frequently do you reward yourself? How hard would it be to live without this reward?",
			"We can drain ourselves of energy before the day even ends, so how do we pace ourselves throughout the day? How can we properly refuel ourselves?",
			"What is the difference between burnout and laziness? How do we win in both circumstances?",
			{
				text: "When we take a break we do it to allow our brains to reset. What do you do when you take breaks? Is your brain still consuming/engaged?",
				followUp: "Bonus: is doom scrolling a healthy way of relaxing?",
			},
			"What type(s) of physical activity do you implement in your life, and what has its impact been? Do you feel that it helps regulate your dopamine levels?",
			"Delayed gratification is resisting an immediate reward for an even greater reward later. What are some other ways to build willpower?",
			"How do we say no to ourselves? Is there a time when you forced yourself to do the hard thing when you really didn't want to? What was your thought process?",
			"What's one thing you've learned from this discussion that can help manage your dopamine levels?",
		],
	},
	{
		slug: "meditations-master-yourself",
		type: "discussion",
		title: "Meditations: Master Yourself",
		date: "2025-03-04",
		graphic: {
			src: "/events/archive/meditations-master-yourself.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DGq1r9ky8We/",
		},
		year: "2024/25",
		themes: ["Philosophy", "Purpose"],
		summary:
			"A talk inspired by Marcus Aurelius's Meditations on self-mastery, and on what really drives us to keep going.",
		prompts: [
			"What fuel drives you? The motivation to prove others wrong? The fear of failing your bloodline? Discuss if your fuels are sustainable.",
		],
		resources: [
			{
				label: "Meditations",
				href: "https://en.wikipedia.org/wiki/Meditations",
				note: "Wikipedia",
			},
		],
		sourceNote:
			"The full prompt sheet wasn't in our archive; this preview question is from that term's opening discussion.",
	},
	{
		slug: "navigating-relationships",
		type: "discussion",
		title: "Navigating Relationships",
		date: "2025-02-25",
		graphic: {
			src: "/events/archive/navigating-relationships.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DGZnzeoRCow/",
		},
		year: "2024/25",
		themes: ["Relationships", "Self-esteem"],
		summary:
			"Friends, family, partners and, most importantly, the relationship with ourselves. Rather than dwelling on people who hurt us, we focused on the common variable in all of our relationships: us.",
		quote: {
			text: "No man ever steps in the same river twice, for it's not the same river and he's not the same man.",
			attribution: "Heraclitus",
		},
		prompts: [
			{
				group: "Preview",
				text: "Can you be kind to others if you're not kind to yourself? Can you love someone if you don't love yourself? Discuss.",
			},
			"How do you know when you can trust someone?",
			"Do you feel comfortable being emotionally honest in your relationships? Why or why not?",
			"What makes a relationship truly fulfilling for you?",
			"Do you think people sometimes lose themselves in relationships? How can we keep our independence?",
			"How can you tell when a relationship (romantic or platonic) is no longer working? How do you walk away?",
			"How do you stay committed when things get tough in a relationship?",
			"How do your insecurities or self-respect influence the way you show up in relationships?",
			"What's the most valuable lesson you've learned from a past relationship?",
			"How do you show appreciation for the people in your life?",
			"What's one thing you've learned in this discussion that you think can help your relationships?",
		],
	},
	{
		slug: "how-to-stop-overthinking",
		type: "discussion",
		title: "How to Stop Overthinking",
		date: "2025-01-28",
		graphic: {
			src: "/events/archive/how-to-stop-overthinking.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DFMOYifPTkp/",
		},
		year: "2024/25",
		themes: ["Mindset", "Stress & anxiety"],
		summary:
			"The cycle of overthinking, from rumination about the past to worry about the future, and practical ways out: mindfulness, confronting negative thoughts, taking action, talking it through, and knowing when to seek professional help.",
		keyIdeas: [
			"Overthinking is obsessive dwelling on situations without reaching a solution. It shows up as rumination (replaying the past) and worry (fearing the future).",
			"Common triggers: comparison, caring deeply about others' opinions, insecurity, perfectionism, stress and fear.",
			"Ways out: practice mindfulness, question whether the worry is even true, limit decision time, take action for two minutes, journal or confide in someone, exercise, and seek a counsellor when you need one.",
		],
		prompts: [
			"Can you effectively think your way out of a state of procrastination? If not, how can you get yourself to take action? Give examples.",
			"Identify the most common triggers of overthinking in your lives. Where do they come from? How can you prevent them?",
			"Should we take action when someone may have the wrong idea about us or something in general, or are we attempting to control the thoughts of others?",
			"How much of overthinking is based in self confidence? Do we doubt ourselves because we don't believe in ourselves?",
			"What's your tried and true way of overcoming your fears?",
			"Reflect on your overthinking behaviour. Is there a pattern?",
			"Has there ever been a time when you overthought a social interaction? What made you think something was wrong? What did you tell yourself?",
			"Why do we procrastinate? Fear? Easier to do than work? What's your reason?",
			"Can we control our thoughts? How do we acknowledge our thoughts without dwelling on them longer than we should?",
			"What's the importance of living in the moment? What can we limit in our lives to prioritize this?",
			"Do you have anyone to talk to about personal matters? Does sharing with them bring clarity? Does it change your perspective?",
			"Do you feel guilty and worse after you overthink/procrastinate? What could you tell yourself instead of beating yourself up?",
			"Share your thoughts on this quote: “Overthinking: the art of creating problems that weren't even there.”",
		],
	},
	{
		slug: "learn-to-be-yourself",
		type: "discussion",
		title: "Learn to Be Yourself",
		date: "2025-01-21",
		graphic: {
			src: "/events/archive/learn-to-be-yourself.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DFBLwygy7MY/",
		},
		year: "2024/25",
		themes: ["Authenticity", "Self-esteem"],
		summary:
			"Five ideas for being yourself: think for yourself, be multifaceted, master your inner compass, accept yourself as a work in progress, and face discomfort to grow.",
		keyIdeas: [
			"Think for yourself: form opinions through your own reflection, and align your actions with your words.",
			"Be multifaceted: don't rest your identity on a single passion or achievement.",
			"Master your inner compass: you are not your impulsive thoughts, you're the one who decides what to do with them.",
			"Self-awareness and acceptance: who you are evolves, and you're defined more by how you keep improving than by your failures.",
			"Face fear and discomfort: growth comes from stepping outside your comfort zone.",
		],
		prompts: [
			{
				group: "Preview",
				text: "How can you know that when you say “your opinion” it is actually your own personal view, and not copying something you heard from someone else?",
			},
			"What's one thing you wish people knew about you that they might not notice right away?",
			"What are some interests or passions you have that are unrelated to your studies, job or primary focus in life?",
			"What's the hardest truth you've had to accept about yourself? How do you balance accepting your flaws with striving for self-improvement?",
			"How do you differentiate between being open-minded and being too easily influenced?",
			"Can you think of a time when you acted in a way that didn't feel true to yourself? What would you do differently now?",
			"Think of a quality you admire in others or someone you've met. How are you cultivating that quality in yourself? Or how can you start to do so?",
			"Can you remember a time when you realized you were agreeing with others just to avoid conflict? When should we conform and when should we speak up?",
			"What's something you've always wanted to try but avoided out of fear, laziness, or procrastination? How can you take the first step?",
			"What's one thing you've learned in this discussion that you think can help you better be yourself?",
		],
	},
	{
		slug: "open-up-winter-2025",
		type: "discussion",
		title: "Open Up: Become a Better Man",
		date: "2025-01-14",
		graphic: {
			src: "/events/archive/open-up-winter-2025.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DEqTX4Pyrgl/",
		},
		year: "2024/25",
		themes: ["Authenticity", "Relationships", "Philosophy", "Reflection"],
		summary:
			"Kicking off the winter term with an icebreaker and one preview question from each talk coming up, from being yourself and overthinking to Stoicism and reflection.",
		keyIdeas: [
			"A judgment-free zone: what's said at MMHC discussions stays at MMHC discussions.",
			"Identifying problems is the first step; the goal is to leave with solutions and next steps, not to ruminate.",
		],
		prompts: [
			{ group: "Icebreaker", text: "What's the weirdest or funniest thing you've seen on campus?" },
			{
				group: "Learn to be yourself",
				text: "How can you know that when you say “your opinion” it is actually your own personal view? And not copying something you heard from someone else?",
			},
			{
				group: "How to stop overthinking",
				text: "Can you effectively think your way out of a state of procrastination? If not, how can you get yourself to take action? Give examples.",
			},
			{
				group: "Navigating relationships",
				text: "Can you be kind to others if you're not kind to yourself? Can you love someone if you don't love yourself? Discuss.",
			},
			{
				group: "Meditations: master yourself",
				text: "What fuel drives you? The motivation to prove others wrong? The fear of failing your bloodline? Discuss if your fuels are sustainable.",
			},
			{
				group: "Earn your dopamine",
				text: "Why is it so hard to stop chasing quick and fleeting pleasures like social media or junk food and focus on activities that are better for us, like exercising or working toward goals? If we know what's good for us, why don't we choose it more often?",
			},
			{
				group: "Stoicism in action",
				context:
					"“If you were already in possession of the truth, it would be reflected in your flawless behaviour.” — Epictetus",
				text: "Given that we are not flawless, how can we stay curious in life instead of being a “know-it-all”?",
			},
			{
				group: "The power of reflection",
				text: "Take a moment to reflect and practice gratitude. Name one thing you are particularly grateful for today and one person you are grateful for and why. If you can't think of anything or anyone, you're not thinking hard enough!",
			},
			{
				group: "Final question",
				text: "What's one thing you've learned in this discussion that you'd like to try or think more about in your own life?",
			},
		],
	},
	{
		slug: "quote-unquote",
		type: "discussion",
		title: "Quote Unquote: Exploring Perspectives",
		date: "2024-12-03",
		graphic: {
			src: "/events/archive/quote-unquote.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DDD-cJwRCX-/",
		},
		year: "2024/25",
		themes: ["Philosophy", "Mindset"],
		summary:
			"Our last discussion of the fall term: quotes with no context, for each group to unpack, agree with or argue against.",
		keyIdeas: ["For each quote: do you agree or disagree? Why? Where does it fall short?"],
		prompts: [
			"“The things you think about determine the quality of your mind. Your soul takes on the colour of your thoughts.” — Marcus Aurelius",
			"“Putting things off is the biggest waste of life: it snatches away each day as it comes and denies us the present by promising the future.” — Seneca",
			"“If a man knows not to which port he sails, no wind is favourable.” — Seneca",
			"“Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.” — Rumi",
			"“Everyone thinks of changing the world but no one thinks of changing himself.” — Leo Tolstoy",
			"“A great man is hard on himself; a small man is hard on others.” — Confucius",
			"“Act with kindness but do not expect gratitude.” — Confucius",
			"“Judge a man by his questions rather than by his answers.” — Voltaire",
			"“If you focus on the hurt, you will continue to suffer. If you focus on the lesson, you will continue to grow.”",
			"“Anything you can't control is teaching you how to let go.”",
			"“You wouldn't plant a seed and then dig it up every few minutes to see if it had grown.”",
			"“Success is not just about reaching the goal itself. It's about who we become in the process.”",
		],
	},
	{
		slug: "matching-actions-to-words",
		type: "discussion",
		title: "Matching Actions to Words",
		date: "2024-11-26",
		graphic: {
			src: "/events/archive/matching-actions-to-words.jpg",
			width: 720,
			height: 720,
			instagramUrl: "https://www.instagram.com/p/DCui0f4zuoJ/",
		},
		year: "2024/25",
		themes: ["Discipline", "Authenticity"],
		summary:
			"Self-accountability: taking ownership of our problems, confronting uncomfortable truths, and following through on the promises we make to ourselves. Big goals don't make you different, big work does.",
		prompts: [
			"If procrastination were an Olympic sport, what would you win the gold medal for?",
			"“If you don't take ownership for the problem, the problem is not going to get solved.” Do you agree? What happens if we don't take ownership or responsibility for our lives?",
			"It is likely that the journey toward self-accountability involves confronting uncomfortable truths about ourselves. Maybe our self-perceptions or insecurities are holding us back. What is holding you back? Name a personal example.",
			"How do you differentiate between taking responsibility for your actions and being overly self-critical? When should we not take accountability?",
			"How often do you reflect on why your goals matter? Does this make a difference in your commitment to them?",
			"At times we all find ourselves making excuses instead of taking action. How can we break the cycle?",
			"How often do you actually say what you think or what you want to say, instead of saying what you think others want to hear from you? Should you ever refrain from saying what you think or believe?",
			"How does following through on your promises to yourself affect your self-respect and confidence?",
			"Go in a circle and ask your group for advice on anything revolving around the theme of self-accountability and matching your actions to your words.",
		],
	},
	{
		slug: "how-to-beat-addiction",
		type: "discussion",
		title: "How to Beat Addiction",
		date: "2024-11-19",
		year: "2024/25",
		themes: ["Health", "Discipline"],
		summary:
			"The common threads behind compulsive habits, from phones to substances: reward loops, reaching for pleasure to numb stress or pain, and finding a deeper reason to change.",
		keyIdeas: [
			"There are many layers and severities of addiction, and no one-size-fits-all solution.",
			"Addictive behaviour is reinforced by reward, and often used to numb stress or pain.",
			"Make the behaviour harder and less attractive (see Atomic Habits), and find a deeper reason to stop, or something more meaningful to replace it with.",
		],
		prompts: [
			{
				group: "Preview",
				text: "Do you have any addictions that affect other parts of your life? What strategies can help you start overcoming them?",
			},
			"What would you say to the “functioning addict” (i.e. someone who is able to maintain a satisfactory standard in their life despite their addictions) to help them get over their addiction?",
			"What sort of environmental triggers cause you to leap towards your addiction/compulsive behaviour? How can you avoid those environments altogether?",
			"Do you ever make excuses for your addictions? For example, many might say they smoke to help with their stress, or they drink to be more social. Ask the people around you what they think about your reasons/excuses.",
			"What consequences have your vices/compulsions/addictions caused you to have in your life? Be as blunt and honest as you can be.",
			"Do the people around you enable your addictions? Would you spend the same amount of time with them if you weren't engaging in your vices with them? If not, should you be spending the same amount of time with them? Why or why not?",
			"What self-care practices or coping mechanisms could you incorporate into your life to manage stress and emotional pain?",
			"How do you deal with shame over your compulsive behaviours? Has the shame ever helped you get over the behaviours, or has it made it worse? What would you tell a friend who does feel ashamed over their actions?",
			"How much time would you gain if you stopped your addiction? What would you use that time for?",
			"Do you believe in yourself? Do you believe you can break the chains of addiction? If yes, why not start today? If not, what could you do to convince yourself that you can?",
		],
	},
	{
		slug: "journaling-to-dig-deeper",
		type: "journaling",
		title: "Journaling to Dig Deeper",
		date: "2024-11-05",
		year: "2024/25",
		themes: ["Reflection", "Self-esteem", "Discipline"],
		summary:
			"Part two of our journaling series: checking in on goals, rewriting negative self-talk with affirmations, and intuitive journaling to find the root of a feeling. First run in 2023/24.",
		keyIdeas: [
			"Goal setting and progress tracking: check in weekly on what's working. No specific goals? Start with the person you wish to be.",
			"Affirmation journaling: restate the qualities you want as “I am” sentences. It supports action; it isn't a substitute for it.",
			"Intuitive journaling: identify the feeling, find the root cause, then a potential solution. Focus on emotions and thought patterns, not just events.",
		],
		prompts: [
			{
				group: "Goal setting and progress tracking",
				text: "Check in on a personal goal for yourself, and the progress you've made so far. Are you satisfied with your progress so far? If not, why? How can you improve your strategy to achieve this goal?",
			},
			{
				group: "Goal setting and progress tracking",
				text: "What's a meaningful goal you could set right now? What kind of person would you be if you achieved it? What steps can you take to work towards and maintain your focus on this goal?",
			},
			{
				group: "Goal setting and progress tracking",
				text: "Discuss your goal progress, the goal you set, or both. Was it difficult to write about your goals? How did you feel during and after writing? Is your path towards your goal more clear?",
			},
			{
				group: "Affirmation journaling",
				context:
					"“I wish I did my work faster” → “I am an efficient and organized student.” “I am shy” → “I am confident and personable.”",
				text: "What are your best qualities? Think about the qualities you wish you had more of, and restate them as “I am” sentences. Think of qualities you're not too proud of and want to address, and reframe them as the positive counterpart of them.",
			},
			{
				group: "Affirmation journaling",
				text: "Did this feel unnatural? Why? Do you often have negative self-talk? Does this motivate you or debilitate you? Can self-affirmation help you reduce self-doubt and make you more confident or improve your general self-perception?",
			},
			{
				group: "Intuitive journaling",
				text: "Identify: How do you feel about where you are in life right now? What emotions are you regularly experiencing?",
			},
			{
				group: "Intuitive journaling",
				text: "Root cause: When and where did they arise? What is making you feel this way? Is it a specific event or an underlying insecurity?",
			},
			{
				group: "Intuitive journaling",
				text: "Finding a solution: What are things you struggle to accept, why is it difficult to accept those things? How would you prefer to feel? Do you need to reframe the way you think, or make changes to your daily habits and routines?",
			},
			{
				group: "Closing",
				text: "Which type of journaling did you find the best for you? Did you gain insight into thoughts you didn't realize before?",
			},
		],
	},
	{
		slug: "escape-negative-thinking",
		type: "discussion",
		title: "Escape Negative Thinking",
		date: "2024-10-22",
		year: "2024/25",
		themes: ["Mindset", "Resilience", "Self-esteem"],
		summary:
			"How a negative frame can make us fail before we even try, and two ways to flip the script: reframing the situation, and doing something that lifts our outlook.",
		keyIdeas: [
			"The situation often hasn't changed, but how we frame it changes our confidence and results.",
			"Telling yourself “don't think negatively” rarely works. Flip the script instead.",
			"Reframe by asking “what's the silver lining, how do I benefit from this?”, or improve your state by working out, walking, journaling or talking to people you trust.",
		],
		prompts: [
			"What's something small that you've learned to appreciate or celebrate about yourself, even when times are tough?",
			"When faced with a difficult situation, we may assume the worst. How can you challenge those negative assumptions and look at the situation from a more balanced perspective? Can you think of a time when reality turned out better than your initial fears?",
			"Do you ever avoid taking action because you're anxious of what might come? How can you reframe your mindset to take action despite fear and anxiety for the future?",
			"If you could send your future self a one phrase message of encouragement for tough times, what would it say? And why does this message motivate you?",
			"How would you describe the relationship you have with yourself? Are you easy or tough on yourself? When is it appropriate to be kind, and when is it appropriate to be tough? Discuss.",
			"Instead of feeling down when you compare yourself to others, how can you use those comparisons as motivation? Can you think of someone who inspires you, and how can you use that inspiration constructively?",
			"What specific strategies do you use to build a more positive mindset? Are there habits or routines you've found helpful in staying optimistic even during difficult times?",
			"How can we train ourselves to bounce back more quickly from negative thinking that may arise from failure? What small, daily practices can help build long-term mental resilience?",
			"Go in a circle and ask your group for advice on anything you may be going through, struggling with, or trying to improve on.",
		],
	},
	{
		slug: "crack-the-code",
		type: "discussion",
		title: "Crack the Code: How to Get Higher Grades",
		date: "2024-10-15",
		year: "2024/25",
		themes: ["Learning", "Discipline"],
		summary:
			"Four ideas for doing your best academically: believe you can reach your goal, build grit, escape procrastination by shrinking the first step, and plan your days.",
		keyIdeas: [
			"Self-belief: set a clear target and find your own “why”.",
			"Grit: passion and perseverance for long-term goals. Even 10–30 minutes of study a day builds the foundation.",
			"Procrastination: break the work into a first task small enough to start. One hour a day beats one night of cramming.",
			"Scheduling: map out deadlines and break big assignments into daily checklists.",
		],
		prompts: [
			"Which of the presented factors (self-belief, grit, avoiding procrastination, or scheduling) do you think you struggle with the most? Why?",
			"How important is setting a clear goal (ex: aiming for a specific grade or average) to help give you clarity and self-belief? Share your own academic goals or set some new ones.",
			"How do you maintain grit and discipline when the long-term goal seems far off or unattainable?",
			"What's the hardest part of starting a study session (or triggers that make you procrastinate) and how can you overcome that initial resistance?",
			"Oftentimes, our motivation to study starts to slowly increase as the deadline or pressure of the assignment/exam creeps up. How can we find that motivation to study earlier on our own?",
			"Do you use specific tools or apps to schedule your tasks/routine? How do they help you stay on track?",
			"How do you approach time management when faced with competing priorities, like a major assignment vs a personal commitment that comes up? How do you handle a situation like this?",
			"How do you define “success” in the context of your academics? Is it only based on grades, or are there other factors (personal growth, skill acquisition, networking, etc.) that are equally important?",
			"Go in a circle and ask your group members for advice on anything to do with your academics (self-belief, discipline, procrastination, scheduling, or other).",
		],
	},
	{
		slug: "atomic-habits",
		type: "discussion",
		title: "Atomic Habits",
		date: "2024-10-08",
		year: "2024/25",
		themes: ["Discipline", "Health"],
		summary:
			"Building good habits and breaking bad ones with the four laws from James Clear's Atomic Habits, starting with identity: who do you want to become?",
		keyIdeas: [
			"To build a habit: make it obvious, attractive, easy and satisfying.",
			"To break one, invert the rules: make it invisible, unattractive, difficult and unsatisfying.",
			"Identity comes first: you need a reason why before techniques for how.",
			"Walk before you run, and compare yourself only to who you were yesterday.",
		],
		prompts: [
			{
				group: "Identity",
				text: "Think about what you do on a daily/weekly basis: what kind of person does that make you? Think about the kind of person you want to be. What do they do on a daily/weekly basis and how is that different from what you do?",
			},
			{
				group: "Make it obvious",
				text: "Take the time to recount your daily schedule, start to end, and be as specific as you can be (including the things you are not so proud of). Now take turns suggesting places in that schedule you can conveniently add a new habit (habit linking).",
			},
			{
				group: "Make it attractive",
				text: "Do you surround yourself with people that enable your good habits or your bad habits? How can you find groups of people that motivate/pressure you to adopt better habits?",
			},
			{
				group: "Make it easy",
				text: "How do you shape your environment (physically) to reduce friction/effort between you and your desired habit (ex: setting a book on your bedside)? How do you shape your environment to increase friction/effort between you and a negative habit (ex: unplugging and stowing away the TV/PS5 after use)?",
			},
			{
				group: "Make it easy",
				text: "Think about new habits you want to develop: how can you shrink that habit down to a 2 minute activity?",
			},
			{
				group: "Make it satisfying",
				text: "How do you reward yourself after a hard task/good habit to ensure you stay consistent with it?",
			},
			{
				group: "Make it satisfying",
				text: "Do you have people/groups of people that you find keep you accountable? What are some ways you can keep your friends accountable to their habits and vice-versa?",
			},
		],
		resources: [
			{ label: "Atomic Habits by James Clear", href: "https://jamesclear.com/atomic-habits" },
		],
	},
	{
		slug: "health-is-wealth",
		type: "discussion",
		title: "Health Is Wealth",
		date: "2024-10-01",
		year: "2024/25",
		themes: ["Health"],
		summary:
			"A healthy lifestyle (diet, exercise and sleep) and its effects on our mood and mental health.",
		prompts: [
			"What's one thing you do that is physically/mentally “healthy”? Why? And one thing you do that is physically/mentally “unhealthy”? Why?",
		],
		sourceNote:
			"The full prompt sheet wasn't in our archive; this preview question is from that term's opening discussion.",
	},
	{
		slug: "journaling-foundations",
		type: "journaling",
		title: "Journaling Foundations",
		date: "2024-09-24",
		year: "2024/25",
		themes: ["Reflection", "Gratitude", "Stress & anxiety"],
		summary:
			"Our introduction to journaling: why it helps, why pen and paper, and three simple methods to try (traditional, reflective and gratitude), plus thought dumping for when you're stuck. First run in fall 2023.",
		keyIdeas: [
			"Benefits: less stress and anxiety, better focus and clarity, more awareness of events and emotions, and a constructive outlet for negative thoughts instead of brooding.",
			"There's no wrong way to journal. Write as simply or as prosaically as you like; the point is to write and reflect.",
			"Traditional journaling recounts your day. Reflective journaling asks how those experiences affect you. Gratitude journaling documents the positives.",
			"Stuck? Try thought dumping: write your thoughts as they come, without analysing them.",
		],
		prompts: [
			{
				group: "Getting started",
				text: "Discuss your overall thoughts on journaling. Have you journalled before? Do you do it consistently? Does it help?",
			},
			{
				group: "Traditional journaling",
				text: "Walk yourself through your day: what experiences did you have? Which ones stand out? Write it down.",
			},
			{
				group: "Traditional journaling",
				text: "How does it feel to recount your day? Is it easy? Do you find yourself remembering smaller details of the day, or do larger events stand out more?",
			},
			{
				group: "Reflective journaling",
				text: "What is an aspect of your daily routine that you would like to change, remove or add? Why?",
			},
			{
				group: "Reflective journaling",
				text: "What is an experience in your life that has changed you for better or worse? How has that experience impacted you and what have you learned about yourself from it?",
			},
			{
				group: "Reflective journaling",
				text: "What do you usually reflect about? If you don't reflect much, what in your life could use more reflection?",
			},
			{
				group: "Gratitude journaling",
				text: "What experience, event or encounter from this week or month are you most grateful for? Why?",
			},
			{
				group: "Gratitude journaling",
				text: "Write notes (can be bullet points) of gratitude to at least 3 events or people in your life. Why are you grateful for them?",
			},
			{
				group: "Gratitude journaling",
				text: "Do you think it's important to take the time to be grateful (even if life seems to be against you)?",
			},
		],
	},
	{
		slug: "finding-purpose-2024",
		type: "discussion",
		title: "Finding Purpose",
		date: "2024-09-17",
		year: "2024/25",
		themes: ["Purpose"],
		summary:
			"Why purpose gives us a reason to take on responsibility, and how to switch between “big picture” purposes and the “small picture” aims that get us through the day.",
		keyIdeas: [
			"Big-picture purposes (like a career) help in times of crisis; small-picture purposes (like tomorrow's quiz) help when you're procrastinating or anxious.",
			"Struggling to find purpose? Ask how you can become a better friend, brother, partner or student, and start there.",
		],
		prompts: [
			"What does your dream life look like? (Are you traveling? Do you have kids? What's your career? etc.)",
			"Is it easy or difficult to get up in the morning? Why?",
			"How do you uncover what truly matters to you? What methods have you found effective in exploring your interests or passions?",
			"How can you be more present in the moment and give 100% to the tasks you need to get done? (i.e. how can you live with intention and purpose, instead of floating through life?)",
			"How do your values influence your sense of purpose? Are there any specific values that guide your decisions and actions?",
			"How do you handle periods of feeling lost or unmotivated? What techniques or strategies do you use to regain focus and direction?",
			"How do other people's opinions or advice affect your purpose? Have you ever had others' perspectives help you clarify or shift your goals?",
			"What is your purpose? In other words, what do you hope to achieve or become in the next 5–10 years (“big picture”) AND what are the smaller steps you can take towards getting there (“small picture”)?",
		],
	},
	{
		slug: "open-up-fall-2024",
		type: "discussion",
		title: "Open Up: Fall 2024 Kickoff",
		date: "2024-09-10",
		year: "2024/25",
		themes: ["Purpose", "Discipline", "Health", "Mindset"],
		summary:
			"The first open-up of 2024/25: an icebreaker, then one preview question from each discussion planned for the term.",
		prompts: [
			{
				group: "Icebreaker",
				text: "If you got kicked out of UBC tomorrow morning, what's the first thing you would do?",
			},
			{
				group: "Finding purpose",
				text: "What is a long-term goal that you have, and how do you consistently work towards it? If you're unsure of your path, what steps can you take in the near future to explore your interests and direction?",
			},
			{
				group: "Atomic habits",
				text: "What is a habit you've struggled to build, and what has been your biggest roadblock?",
			},
			{
				group: "Health is wealth",
				text: "What's one thing you do that is physically/mentally “healthy”? Why? And one thing you do that is physically/mentally “unhealthy”? Why?",
			},
			{
				group: "Crack the code",
				text: "Do you cram for exams/assignments? Do you have a study strategy that works well for you? Discuss.",
			},
			{
				group: "Escape negative thinking",
				text: "How often do you think negatively (about yourself, the world, etc.)? How can you recognize and manage when self-criticism becomes excessive?",
			},
			{
				group: "How to beat addiction",
				text: "Do you have any addictions that affect other parts of your life? What strategies can help you start overcoming them?",
			},
			{
				group: "Quote unquote",
				text: "“Asking for help isn't giving up, it's refusing to give up.” Do you agree or disagree? Discuss.",
			},
			{
				group: "Final question",
				text: "Go in a circle and ask your group for advice on anything you may be going through, struggling with, or trying to improve on.",
			},
		],
	},

	// ───────────────────────────── 2023/24 ─────────────────────────────
	{
		slug: "journaling-as-a-tool",
		type: "journaling",
		title: "Journaling as a Tool",
		year: "2023/24",
		term: "Winter term",
		themes: ["Reflection", "Relationships", "Resilience"],
		summary:
			"The final session of our first journaling series: combining techniques in a bullet journal, expressing hard feelings creatively, and writing letters you never send.",
		keyIdeas: [
			"Bullet journaling: short bullet points that combine any techniques you like into a system that's easy to keep up.",
			"Creative journaling: a poem, story, metaphor or drawing for when you feel “lost for words”.",
			"Unsent letters: say what you wish you could to someone who shaped your life, to let off steam, find closure or express grief.",
		],
		prompts: [
			{
				group: "Bullet journaling",
				text: "Incorporate one or more of your favourite journaling techniques (traditional, reflective, gratitude, goal setting, affirmation, intuition) into a bullet system. If this is your first time, have a section for recounting the events of your day, another for reflecting on how you've felt throughout the day, and a third for things you are grateful for.",
			},
			{
				group: "Bullet journaling",
				text: "Which techniques did you incorporate? Was it useful to write in bullet form? How might this help you in achieving productivity/personal goals?",
			},
			{
				group: "Creative journaling",
				text: "Think of a feeling, goal or general situation that deeply affects you, or that you struggle to communicate. Reconstruct it in some creative way (i.e. poem, story, metaphor, drawing, comic, etc.). If you can't think of a creative way, use stream of consciousness to write words or phrases associated with the feeling.",
			},
			{
				group: "Creative journaling",
				text: "Did you find it helpful to incorporate a creative element in your journaling? Did it offer a new perspective or help you to understand the feeling better?",
			},
			{
				group: "Unsent letter",
				text: "Write a letter to someone who has greatly impacted your life or still has an effect on you. Say every single thing you wish you could have said to them, and use it as a step towards building closure. If no such person exists in your life, write a letter of appreciation or forgiveness to someone else, to a loved one who has passed away, or to a past or future version of yourself.",
			},
			{
				group: "Unsent letter",
				text: "Why did you choose to write to them? Did you approach it from a place of anger or forgiveness? Why? Did it help?",
			},
			{
				group: "Closing",
				text: "How does combining different techniques help to gain important insights? How can we implement journaling to make it into a regular habit for self improvement?",
			},
		],
	},
];
