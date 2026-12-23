import { w, type Figure, type Stop } from "./work";

const sketch = (n: string, title: string, text: string) => w(`lexora/${n}`, 1200, 900, title, title, text);

export const LEXORA: Stop[] = [
  {
    title: "The case study in one minute",
    cards: [
      { tag: "The problem", title: "Legal help is hard to start and hard to follow", text: "Cost and jargon stop people from asking. Once they hire a lawyer, they are left chasing updates." },
      { tag: "My answer", title: "Ask freely, then stay informed", text: "A free community for the first question, and a Case Desk that keeps files, messages and progress together once a case begins." },
      { tag: "Where it stands", title: "Designed, not yet measured", text: "I have no results to claim. The last two halts cover what I would fix and how I would test it." },
    ],
    parts: [
      {
        title: "What I did",
        points: [
          "Drew the client's journey as a storyboard, from the first question to an open case.",
          "Set the product strategy: Ask, Learn and Manage.",
          "Designed the three screens that carry it: Ask Community, Case Desk and Case Status History.",
          "Defined what success would look like, and what would prove me wrong.",
        ],
      },
    ],
  },
  {
    title: "The worry doesn't end when you find a lawyer",
    thinking: "It is tempting to treat this as a search problem: help people find a lawyer and you are done. The storyboard says otherwise. The third frame, after he has hired someone, is as stressful as the first.",
    figures: [
      sketch("storyboard-1", "1. A question comes up", "He isn't sure it is serious enough to pay for, so he puts it off."),
      sketch("storyboard-2", "2. Getting help feels intimidating", "Searching online brings jargon. Booking a consultation feels like a big step."),
      sketch("storyboard-3", "3. He hires a lawyer and still feels lost", "Documents, messages and updates are scattered, and he doesn't know what happens next."),
      sketch("storyboard-4", "4. What he needs is one place", "Somewhere to ask, reach a verified lawyer and see how the case is going."),
    ],
    after: ["So I designed for two moments: before someone has a case, and while they are waiting on one."],
  },
  {
    title: "One app for two states of mind",
    thinking: "Someone with a question is curious and cautious. Someone with a case is anxious and wants facts. Mixing the two on one screen would serve neither, so Ask and Case Desk each get their own tab.",
    cards: [
      { tag: "Before a case", title: "Ask", text: "Raise a question without a fee or an appointment." },
      { tag: "Before a case", title: "Learn", text: "Read real questions from others, with answers from verified professionals." },
      { tag: "During a case", title: "Manage", text: "Open documents, message the lawyer and follow the timeline." },
    ],
    figures: [
      sketch("strategy-1", "Before Lexora", "He has an everyday legal question and nowhere easy to take it."),
      sketch("strategy-2", "Ask and learn", "He finds people with the same problem, and answers he can read for free."),
      sketch("strategy-3", "Connect", "When he needs more, he talks to his own lawyer in the app."),
      sketch("strategy-4", "Stay in control", "Files and progress sit together, so he doesn't have to chase anyone."),
    ],
    quote: "Legal help shouldn't end with just finding a lawyer. People deserve to stay informed, supported, and in control throughout their journey.",
  },
  {
    title: "Decision 1: let people ask before they commit",
    thinking: "The user's real question here is “Can I ask this without looking foolish?” Seeing that others have asked about loans and online fraud answers it before they type a word.",
    figures: [
      w("lexora/ask-community", 1000, 1250, "Ask community screen with questions from other users", "Ask Community", "The screen opens on other people's questions, not on an empty form.", [
        { title: "Questions first.", text: "Loans, trademarks, fraud and property, in the words people actually use." },
        { title: "Reply counts.", text: "They show at a glance that people do get answers here." },
        { title: "Ask a Question stays at the top.", text: "It is always in reach, but reading comes first." },
        { title: "Unanswered has its own tab.", text: "Open questions stay visible instead of sinking down the list." },
      ]),
    ],
    parts: [
      {
        title: "The trade-off",
        cards: [
          { tag: "The easy option", title: "Lead with “Book a consultation”", text: "It is closer to revenue, but it asks for money at the point where people are least sure." },
          { tag: "My call", title: "Lead with free questions", text: "People get value before they pay, and one answer can help everyone who reads it." },
          { tag: "What it costs", title: "Trust has to be earned", text: "An open forum needs moderation, and it must be clear which answers come from a professional." },
        ],
      },
    ],
  },
  {
    title: "Decision 2: put the whole case on one desk",
    thinking: "A client opens this for one of a few reasons: to find a file, message the lawyer or check progress. I gave each one a button instead of making people learn a menu.",
    figures: [
      w("lexora/case-desk", 1000, 1250, "Case desk screen with documents, lawyer chat, updates and history", "Case Desk", "One home for everything that is usually spread across calls, chats and email.", [
        { title: "Case status first.", text: "The main card says whether a case is active. Here there isn't one, so it offers a way to start." },
        { title: "Four shortcuts.", text: "Documents, Chat with Lawyer, Case Updates and Case History." },
        { title: "Always one tap away.", text: "Case Desk sits in the bottom bar, beside Ask." },
      ]),
    ],
    parts: [
      {
        title: "The trade-off",
        cards: [
          { tag: "The easy option", title: "Keep using the apps people have", text: "Chat and email are familiar, but nobody can see the whole case in either." },
          { tag: "My call", title: "One workspace per client", text: "Files, messages and progress live next to each other, so nothing has to be hunted down." },
          { tag: "What it costs", title: "Lawyers have to use it too", text: "If the lawyer keeps replying elsewhere, the desk goes stale. Their side needs as much design as the client's." },
        ],
      },
    ],
  },
  {
    title: "Decision 3: answer “What's happening?” before they call",
    thinking: "Legal work has long quiet stretches. Silence feels like something has gone wrong, even when it hasn't. I can't make a case move faster, but I can show where it is.",
    figures: [
      w("lexora/case-status", 1000, 1250, "Case status timeline from registration to resolution", "Case Status History", "The case is shown as four stages, from registered to resolved.", [
        { title: "Current status on top.", text: "The short answer comes first. The detail is below for those who want it." },
        { title: "Past, present and next.", text: "Completed stages have a tick and a date. Later ones stay visible, so the end is in sight." },
        { title: "Plain words.", text: "“Under Review” comes with a sentence that explains it." },
        { title: "Updates by choice.", text: "One switch turns notifications on, so people don't need to keep checking." },
      ]),
    ],
    parts: [
      {
        title: "The trade-off",
        cards: [
          { tag: "The easy option", title: "Show every event in a log", text: "Complete, but it hands the client the job of working out what matters." },
          { tag: "My call", title: "Four stages anyone can read", text: "People see where they stand in a few seconds." },
          { tag: "What it costs", title: "Real cases aren't this tidy", text: "They stall and go backwards. The stages need a way to say so honestly." },
        ],
        quote: "I wanted legal support to feel approachable. Ask removes the hesitation around asking early questions, while Case Desk eliminates the uncertainty of active casework.",
      },
    ],
  },
  {
    title: "What I would fix next",
    thinking: "Looking at these screens as a critic, three things stand out. I would sort them out before adding any new feature.",
    cards: [
      { tag: "Privacy", title: "Let people ask anonymously", text: "The community shows full names beside legal problems. For debt or fraud, that alone could stop someone from posting." },
      { tag: "Clarity", title: "Say who acts next, and when", text: "“Next steps are being taken” is reassuring but vague. A name and an expected date would do more to prevent a follow-up call." },
      { tag: "Priority", title: "Shrink the banner once a case is open", text: "On Case Desk it takes the best space on the screen. An active client should see their case there." },
    ],
  },
  {
    title: "How I would know it works",
    thinking: "These are hypotheses, not results. The one I would watch most closely is follow-up calls. If the timeline does its job, clients shouldn't need to ring to ask what is happening.",
    parts: [
      {
        title: "First, watch people use it",
        points: [
          "Find out if someone else has had the same loan problem. Do they read, or go straight to asking?",
          "Tell me what stage this case is at and what comes next. Can they say it in their own words?",
          "Find the last document your lawyer sent. Do they go to Case Desk without help?",
        ],
      },
      {
        title: "Then, measure it",
        table: {
          head: ["Metric", "What it tells me", "Expected"],
          rows: [
            ["Questions asked", "People feel safe enough to ask.", "Up"],
            ["Questions read", "They learn from others' cases.", "Up"],
            ["Case status views", "They check the app for progress.", "Up"],
            ["Messages in the app", "Lawyer and client both use the desk.", "Up"],
            ["Follow-up calls", "The timeline answers the question.", "Down"],
          ],
        },
        after: ["I would be wrong if people view the timeline and still call. That would mean the stages look clear but don't tell them what they need."],
      },
    ],
  },
];

const phone = (n: string, title: string, text: string, notes?: Figure["notes"]) =>
  w(`paytm/flow-${n}`, 630, n.startsWith("established") ? 1263 : 1323, `Paytm phone screen: ${title}`, title, text, notes);

export const PAYTM: Stop[] = [
  {
    title: "The case study in one minute",
    cards: [
      { tag: "The problem", title: "Random rewards get ignored", text: "A scratch card hides its value and often misses. After enough misses, people stop opening them." },
      { tag: "My answer", title: "Choose the reward, then earn it", text: "People pick what they want, and everyday payments move them towards it." },
      { tag: "Where it stands", title: "A concept, not a launch", text: "I made this on my own, without Paytm or its data. The last two halts cover the risks and how I would test it." },
    ],
    parts: [
      {
        title: "What I did",
        points: [
          "Followed one user, Shriram, from a ₹500 kirana payment to a coupon he can't use.",
          "Set a strategy in three stages: Choose, Build and Play.",
          "Designed 13 screens for first-time, returning and established users.",
          "Planned a staged test, with one number that must not get worse.",
        ],
      },
    ],
  },
  {
    title: "Random rewards teach people to stop looking",
    thinking: "It would be easy to blame the size of the reward. What stood out to me is that Shriram has no say at any point. A bigger random coupon would still be random.",
    cards: [
      { tag: "What the business wants", title: "The next payment", text: "Most UPI apps work the same way, so rewards are one of the few reasons to prefer one." },
      { tag: "What Shriram wants", title: "Something he can use", text: "He gets rewards he didn't ask for, with conditions he finds out about last." },
    ],
    parts: [
      {
        title: "The flow today",
        phones: true,
        figures: [
          w("paytm/flow-shriram", 630, 546, "Shriram Kumar, who pays via Paytm UPI", "Shriram pays", "He is a regular Paytm user, paying ₹500 at a kirana store."),
          phone("problem-1", "He gets a scratch card", "It says congratulations, but not what he has won."),
          phone("problem-2", "He scratches it", "Nothing he does changes what is underneath."),
          phone("problem-3", "It doesn't suit him", "Jewellery, from a brand he doesn't shop with, and only above ₹3,999."),
        ],
      },
      {
        title: "What that does over time",
        figures: [
          w("paytm/storyboard-1", 487, 423, "Shriram at the kirana", "1. He has a choice of apps", "He pays with whichever UPI app he opens first."),
          w("paytm/storyboard-2", 501, 423, "Shriram makes a ₹500 payment", "2. The payment goes well", "₹500 for the week's groceries. Quick, like always."),
          w("paytm/storyboard-3", 483, 424, "A scratch card pops up", "3. The card gets his hopes up", "He is excited and starts scratching."),
          w("paytm/storyboard-4", 489, 411, "An irrelevant jewellery coupon", "4. The reward lets him down", "32% off jewellery is no use to him."),
          w("paytm/storyboard-5", 501, 411, "Shriram swipes the card away", "5. He learns to ignore it", "A few misses later, he swipes the card away unopened."),
          w("paytm/storyboard-6", 480, 409, "Shriram has no reason to prefer Paytm", "6. Any app will do", "The reward gave him nothing to come back for."),
        ],
      },
    ],
  },
  {
    title: "Choice first, progress second, variety last",
    thinking: "The order matters more than the ideas. Choice answers the actual complaint, so it goes first. Progress and categories only make sense once people believe the reward is real.",
    cards: [
      { tag: "New user", title: "Choose", text: "Pick a reward and claim it after one eligible payment." },
      { tag: "Returning user", title: "Build", text: "Pick a reward and earn it over more than one payment." },
      { tag: "Regular, later", title: "Play", text: "Set favourite categories. Progress varies, but the reward doesn't." },
    ],
    figures: [
      w("paytm/strategy-1", 596, 409, "Shriram picks headphones as his reward", "Choose", "After paying at the kirana, he picks headphones."),
      w("paytm/strategy-2", 596, 409, "Shriram enjoying his headphones", "Choose", "He wanted them, so he uses them."),
      w("paytm/strategy-3", 596, 409, "A first payment gets the next reward partway", "Build", "The next reward takes more than one payment. The first gets him partway."),
      w("paytm/strategy-4", 596, 409, "Shriram paying at a cafe", "Build", "He has a reason to pay with Paytm at the café too."),
      w("paytm/strategy-5", 596, 409, "Everyday payments moving him to the next reward", "Play", "As a regular, his usual payments keep moving him forward."),
      w("paytm/strategy-6", 596, 409, "Shriram choosing reward categories", "Play", "He sets the categories. The app only sets the progress."),
    ],
    quote: "I'd earn the right to add complexity. First, make the reward clear and let people choose it. If a controlled test shows a clear, repeatable improvement in repeat payments and D7/D14 retention, I'd test visible progress. Only after that would I explore categories.",
  },
  {
    title: "Decision 1: replace chance with choice",
    thinking: "The user's question here is “Is this for me?” He should be able to answer it before he commits, so the offer and its minimum spend are on the card, and the terms are one tap away.",
    phones: true,
    figures: [
      phone("first-1", "He's told he can choose", "The receipt offers a choice instead of a mystery."),
      phone("first-2", "Three real offers", "He swipes between cards. Each one names the brand, the discount and the minimum spend.", [
        { title: "One task.", text: "Choose a card. Nothing else competes with it." },
      ]),
      phone("first-3", "He picks one", "The button says “Confirm boAt voucher”, so he knows what he is agreeing to."),
      phone("first-4", "It's his", "The reward he chose, ready to claim after one payment.", [
        { title: "No surprises.", text: "The conditions are repeated before he claims." },
      ]),
    ],
    parts: [
      {
        title: "The trade-off",
        cards: [
          { tag: "The easy option", title: "Make the random reward bigger", text: "It costs more and can still miss." },
          { tag: "My call", title: "Let him pick from three", text: "Enough to feel like a choice, few enough to decide on quickly." },
          { tag: "What it costs", title: "An extra step after paying", text: "He can close it at any time, and the payment is already complete before it appears." },
        ],
      },
    ],
  },
  {
    title: "Decision 2: give the next payment a reason",
    thinking: "Now the question is “Am I getting closer?” I only ask for a second payment once the first reward has kept its promise. And I start him at halfway, because he has already paid once.",
    phones: true,
    figures: [
      phone("returning-1", "Halfway already", "His payment counts straight away. One more finishes it."),
      phone("returning-2", "He picks the goal", "It is the same picker as before, with the extra payment explained up front."),
      phone("returning-3", "1 of 2 payments", "The locked reward shows what he is working towards."),
      phone("returning-4", "A reminder on Home", "Progress sits where he already goes to pay.", [
        { title: "Proof.", text: "The kirana payment is marked “Counted”, so he can trust the total." },
      ]),
      phone("returning-5", "Payment 2 completes it", "He was buying chai anyway."),
      phone("returning-6", "Ready to claim", "The same reward he chose at the start."),
    ],
    parts: [
      {
        title: "The trade-off",
        cards: [
          { tag: "The easy option", title: "Send more notifications", text: "They bring people back for a moment, then get muted." },
          { tag: "My call", title: "Show progress on Home", text: "It is there when he needs it and silent when he doesn't." },
          { tag: "What it costs", title: "Fewer people will see it", text: "A quiet reminder reaches fewer people than a loud one. I would accept that to keep their trust." },
        ],
        quote: "The reminder should prompt, not pressure. The payment should be one the user already intends to make. That's the loop I'd want to test.",
      },
    ],
  },
  {
    title: "Decision 3: vary the progress, never the reward",
    thinking: "Regular users may get bored of a fixed pattern. Some surprise helps, but surprise is also what broke the scratch card. So I let only the speed vary. What he wins is never in doubt.",
    phones: true,
    figures: [
      phone("established-1", "His goal on Home", "He sees the reward, how far along it is, and that each payment adds a different amount."),
      phone("established-2", "He sets his preferences", "Categories, not brands. He still picks the exact reward.", [
        { title: "The rule is stated.", text: "“Bills and recharges add more.”" },
      ]),
      phone("established-3", "Progress varies", "This recharge added 30% and took him to 70%."),
    ],
    parts: [
      {
        title: "The trade-off",
        cards: [
          { tag: "The easy option", title: "Bring back a random prize", text: "Exciting once, and then the original problem returns." },
          { tag: "My call", title: "A fixed prize at a varying pace", text: "There is something to look forward to, without the letdown." },
          { tag: "What it costs", title: "It is harder to explain", text: "If the amounts feel unfair, trust goes. That is why this stage comes last, and only if the first two work." },
        ],
      },
    ],
  },
  {
    title: "Where this could go wrong",
    thinking: "A rewards loop can easily work for the company and against the user. These are the four things I would check before calling it good design.",
    cards: [
      { tag: "Weak offers", title: "Choice can't fix a bad list", text: "The sample boAt offer still needs a ₹5,000 order. If every option asks for a big spend, he has only chosen his own disappointment." },
      { tag: "Pressure", title: "Paying just to finish the bar", text: "The loop should follow payments he already means to make. If people split or invent payments, it is doing harm." },
      { tag: "Speed", title: "Rewards getting in the way", text: "People open Paytm to pay. If this slows them down, it has failed, whatever else improves." },
      { tag: "Cost", title: "A lift that isn't worth it", text: "If people choose rewards more often, the bill grows. Extra payments have to justify it." },
    ],
  },
  {
    title: "How I would test it",
    thinking: "These are hypotheses, not results. I would test one idea at a time against today's scratch card. If everything launched together, I couldn't tell which part worked.",
    parts: [
      {
        title: "Three tests, in order",
        cards: [
          { tag: "Test 1", title: "Does choice help?", text: "Scratch card against pick-your-reward. If redemption doesn't move, I stop here and rethink the offers." },
          { tag: "Test 2", title: "Does progress help?", text: "Choice alone against choice with a second payment. I am looking for more repeat payments." },
          { tag: "Test 3", title: "Does variety help?", text: "Fixed progress against varying progress, for regular users only." },
        ],
      },
      {
        title: "What I would measure",
        table: {
          head: ["Metric", "Question", "Want"],
          rows: [
            ["Selection", "After paying, do people choose a reward?", "Up"],
            ["Redemption", "Do they use the reward they chose?", "Up"],
            ["Repeat payments", "Do people come back to pay with Paytm?", "Up"],
            ["D7 / D14 retention", "Does the test group stay longer?", "Up"],
            ["Payment completion", "Guardrail: rewards must never slow paying.", "Hold"],
            ["Reward cost", "Is the lift worth what the rewards cost?", "Watch"],
          ],
        },
      },
    ],
  },
];

export const DOCONLINE: Stop[] = [
  {
    title: "Case Study Breakdown",
    body: [
      "Healthcare UX Case Study • Core Flow Teardowns",
      "A systematic audit of healthcare access friction, complex appointment hierarchies, and scattered vital tracking, redesigned into streamlined, patient-centric workflows.",
    ],
    parts: [
      {
        tag: "Flow 01",
        title: "Homepage & Appointment Hierarchy Redesign",
        body: ["Redesigning the DocOnline mobile home experience to streamline doctor appointments, consolidate vital health metrics, and eliminate clutter from low-priority promotional content."],
        points: ["Action-first home hierarchy", "Unified appointment overview", "Consolidated vitals & records", "Reduced cognitive overload"],
        figures: [w("doconline/home", 1080, 1350, "Before and after of the DocOnline home screen")],
      },
      {
        tag: "Flow 02",
        title: "Symptom Discovery & Daily Health Progress Tracking",
        body: ["Restructuring symptom discovery into intuitive quick-access chips and transforming fragmented health metrics into a cohesive daily tracking dashboard."],
        points: ["Visual symptom chips", "Goal-oriented progress tracker", "Curated wellness reading feed", "Scannable typography & cards"],
        figures: [w("doconline/symptoms", 1080, 1350, "Before and after of symptom discovery and daily progress")],
      },
    ],
  },
  {
    title: "A UX/UI redesign focused on making healthcare access simpler, faster, and more intuitive.",
    body: [
      "A modern healthcare experience redesigned to simplify appointments, health tracking, medical access, and symptom discovery.",
      "Make a feature-rich healthcare app easier to navigate while helping users quickly find important health actions.",
    ],
  },
  {
    title: "Design Architecture & Engineering Method",
    parts: [
      {
        title: "Materials & Finish",
        points: [
          "Custom tokenized typography system using Instrument Serif and Inter.",
          "High-contrast dark color palette engineered for readability and long sessions.",
          "Custom vector iconography and tactile card micro-interactions.",
          "Tested and verified against WCAG AAA contrast standards.",
        ],
      },
      {
        title: "Production Method",
        points: [
          "Next.js App Router architecture with optimized server-side asset delivery.",
          "Strict zero-latency UI interactions with hardware-accelerated animations.",
          "Responsive fluid layout spanning mobile through ultrawide displays.",
          "Iterative user feedback loops integrated through rapid prototyping.",
        ],
      },
    ],
  },
];

export const SETTLR: Stop[] = [
  {
    title: "The screens",
    figures: [
      w("settlr/screen-1", 1400, 933, "Settlr welcome, dashboard and sign-in screens"),
      w("settlr/credit-score", 1400, 1120, "Settlr credit score guidance screens"),
    ],
    parts: [
      { figures: [w("settlr/landscape", 1528, 860, "Settlr home screen on a phone")] },
      {
        figures: [
          w("settlr/flowchart", 1400, 1120, "Settlr user flow chart"),
          w("settlr/screen-2", 1400, 933, "Settlr statistics and query screens"),
        ],
      },
    ],
  },
  {
    title: "Bringing Clarity to Debt Management",
    body: [
      "Managing multiple loans, tracking outstanding balances, understanding repayment options, and finding trustworthy guidance can quickly become overwhelming.",
      "Settlr is designed to simplify that journey by bringing loan tracking, financial education, and access to legal assistance into one intuitive experience.",
    ],
    parts: [
      {
        title: "The problem I solve",
        body: [
          "When people struggle with debt, the challenge isn't just repayment. It's the uncertainty around what they owe, what their options are, and what steps to take next. Scattered financial information, confusing terminology, and limited access to guidance can make an already stressful situation harder to navigate.",
          "I designed Settlr around a simple idea: make complex financial information easier to understand, help users make more informed decisions, and give them a clearer path toward managing their debt.",
        ],
      },
    ],
  },
  {
    title: "Design Strategy & Product Engineering",
    parts: [
      {
        title: "Design System & UX",
        points: [
          "Structured information hierarchy to make loan balances, repayments, and financial insights easier to understand.",
          "Consistent typography, spacing, and reusable components for a clean, trustworthy fintech experience.",
          "Intuitive dashboard layouts that help users navigate loan statistics and track their financial progress.",
          "Clear visual cues and simplified language to make complex financial information more accessible.",
        ],
      },
      {
        title: "Product Experience & Implementation",
        points: [
          "Designed user flows for onboarding, authentication, loan tracking, and profile management.",
          "Organized financial education into digestible cards covering loan types, credit scores, FAQs, and repayment guidance.",
          "Integrated a query-support flow to help users seek guidance from an assigned legal professional.",
          "Designed a responsive, scalable interface focused on usability, accessibility, and reducing cognitive overload.",
        ],
      },
    ],
  },
];
