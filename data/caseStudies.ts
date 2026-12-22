import { w, type Figure, type Stop } from "./work";

const sketch = (n: string, title: string, text: string) => w(`lexora/${n}`, 1200, 900, title, title, text);

export const LEXORA: Stop[] = [
  {
    title: "The problem space",
    cards: [
      {
        title: "Product Goal",
        text: "Make legal guidance approachable by letting users ask questions freely, learn from community experiences, and stay informed throughout their journey.",
      },
      {
        title: "User problem",
        text: "People hesitate to seek legal help due to high costs and jargon. When they do take services, tracking documents and communication is fragmented and stressful.",
      },
    ],
    parts: [
      {
        title: "User Journey Storyboard",
        figures: [
          sketch("storyboard-1", "01 — A question comes up", "Faces a legal question but hesitates to consult a lawyer due to uncertainty and costs."),
          sketch("storyboard-2", "02 — Finding the right help isn't easy", "Searching online brings dense jargon, while booking consultations feels intimidating."),
          sketch("storyboard-3", "03 — Even after hiring a lawyer, uncertainty remains", "Once he seeks legal services, he still struggles to get document updates, communicate with his lawyer, and understand what's happening next."),
          sketch("storyboard-4", "04 — Legal support needs to feel simpler", "A centralized space to ask questions, consult verified lawyers, and track case progress."),
        ],
      },
    ],
  },
  {
    title: "Product strategy and vision",
    cards: [
      { tag: "Accessibility", title: "Ask", text: "A free, welcoming space to ask legal questions without intimidation or upfront fees." },
      { tag: "Community", title: "Learn", text: "Explore public queries and learn from real situations and verified answers shared by others." },
      { tag: "Transparency", title: "Manage", text: "A central workspace to access documents, message your lawyer, and follow timeline updates." },
    ],
    parts: [
      {
        title: "The Connected Experience",
        figures: [
          { ...sketch("strategy-1", "01 · Ask", "Has an everyday legal question but doesn't know whom to approach or if it warrants fees."), notes: [{ title: "Before:", text: "No approachable place to start." }] },
          { ...sketch("strategy-2", "02 · Learn", "Ask Lexora lets users post questions and discover real answers from verified community queries."), notes: [{ title: "Solution:", text: "A shared space for legal questions and learning." }] },
          { ...sketch("strategy-3", "03 · Connect", "Clients communicate directly with their assigned lawyer through a dedicated case channel."), notes: [{ title: "Solution:", text: "Direct lawyer communication through Case Desk." }] },
          { ...sketch("strategy-4", "04 · Stay in control", "Access all case documents and live status milestones in one place without chasing updates."), notes: [{ title: "Solution:", text: "A centralized case management experience." }] },
        ],
        quote: "\"Legal help shouldn't end with just finding a lawyer. People deserve to stay informed, supported, and in control throughout their journey.\"",
        after: [
          "Lexora connects two experiences: an open community to discover answers freely, and a dedicated Case Desk for active clients — bringing clarity from the first question to case resolution.",
        ],
      },
    ],
  },
  {
    title: "Core user flows",
    body: ["Primary experience · Case management & community legal support"],
    parts: [
      {
        title: "Two Connected Experiences",
        cards: [
          { title: "Ask Community", text: "Open forum to raise questions freely and learn from real queries." },
          { title: "Case Management", text: "Dedicated workspace for active clients to track milestones and talk to counsel." },
        ],
        figures: [
          w("lexora/ask-community", 1000, 1250, "Ask community screen with questions from other users", "Screen 1 — Ask community", "Users explore real questions, discover answers to similar challenges, and get reliable direction.", [
            { title: "Open access", text: "Explore questions shared by other users." },
            { title: "Everyday concerns", text: "Loans, property, and fraud situations." },
            { title: "Learn from others", text: "Find answers to similar problems." },
            { title: "Ask freely", text: "Raise queries without fear or upfront fees." },
          ]),
          w("lexora/case-desk", 1000, 1250, "Case desk screen with files, messages and case log", "Screen 2 — Case Desk", "Access case documents, updates, and direct lawyer communication without juggling scattered apps.", [
            { title: "One workspace", text: "All case information in one reliable place." },
            { title: "Quick essentials", text: "Files, lawyer messaging, and case log." },
            { title: "Clear overview", text: "Immediate awareness of active cases." },
          ]),
          w("lexora/case-status", 1000, 1250, "Case status timeline from filing to resolution", "Screen 3 — Case Status History", "Users follow progress through a structured timeline from submission to final resolution.", [
            { title: "Know where you stand", text: "Current case stage is clearly highlighted." },
            { title: "Visual timeline", text: "Clear milestones from filing to resolution." },
            { title: "No uncertainty", text: "See completed, ongoing, and next stages." },
            { title: "Live updates", text: "Instant notifications on milestone shifts." },
          ]),
        ],
      },
      {
        tag: "Case Management Outcome",
        title: "Managing an ongoing case",
        body: ["Fewer manual follow-ups and complete certainty across the client journey."],
        cards: [
          { title: "Transparency", text: "Users know where their case stands." },
          { title: "Accessibility", text: "Documents & lawyer in one tap." },
          { title: "Confidence", text: "Control replaces guesswork." },
        ],
        after: ["More visibility, fewer follow-up calls, and greater confidence throughout."],
      },
      {
        tag: "Community Outcome",
        title: "Asking legal questions freely",
        body: ["Users don't just ask questions; they learn from shared experiences."],
        cards: [
          { title: "Accessibility", text: "Easy to ask without hesitation." },
          { title: "Shared learning", text: "Learn from real community queries." },
          { title: "Engagement", text: "A helpful, growing knowledge base." },
        ],
        after: ["Legal knowledge becomes accessible through authentic community answers."],
      },
    ],
  },
  {
    title: "Module breakdown and psychology",
    cards: [
      { tag: "Ask", title: "“Can I ask this without hesitation?”", text: "Legal questions feel intimidating. A dedicated space lets users raise everyday concerns freely and learn from real discussions." },
      { tag: "Track", title: "“What's happening with my case?”", text: "Eliminates repetitive check-ins. A structured timeline makes each stage and upcoming milestone easy to understand." },
      { tag: "Manage", title: "“Where can I find everything?”", text: "Case files, lawyer messaging, and milestone updates stay accessible in one central workspace for peace of mind." },
    ],
    parts: [
      {
        tag: "User Experience Loops",
        title: "Community Experience Loop",
        cards: [
          { title: "Legal concern →", text: "Trigger" },
          { title: "Ask freely →", text: "Engagement" },
          { title: "Explore answers →", text: "Discovery" },
          { title: "Informed action ↺", text: "Next step" },
        ],
      },
      {
        title: "Case Management Loop",
        cards: [
          { title: "Legal service →", text: "Trigger" },
          { title: "Open Case Desk →", text: "Access" },
          { title: "Track progress →", text: "Transparency" },
          { title: "Connect lawyer ↺", text: "Support" },
        ],
      },
      {
        title: "Closing design rationale",
        quote: "I wanted legal support to feel approachable. Ask removes the hesitation around asking early questions, while Case Desk eliminates the uncertainty of active casework — giving users the freedom to ask and the confidence to stay informed.",
      },
    ],
  },
  {
    title: "Outcomes: hypotheses, not results",
    body: ["Validating whether the redesign makes legal support approachable, case progress transparent, and clients confident throughout."],
    table: {
      head: ["Metric", "Question", "Expected"],
      rows: [
        ["Question engagement", "Do users feel comfortable asking legal questions?", "Up"],
        ["Community exploration", "Do users explore questions shared by others?", "Up"],
        ["Case visibility", "Can users clearly understand their case status?", "Up"],
        ["Document access", "Can clients locate case documents immediately?", "Up"],
        ["Lawyer communication", "Can clients connect directly with their lawyer?", "Up"],
        ["Support uncertainty", "Do manual follow-up calls decrease?", "Down"],
      ],
    },
    after: [
      "Success isn't measured by feature count, but by friction reduced. We want to validate whether users ask earlier, understand case progress effortlessly, and feel truly in control of their legal journey.",
    ],
  },
];

const phone = (n: string, title: string, text: string, notes?: Figure["notes"]) =>
  w(`paytm/flow-${n}`, 630, n.startsWith("established") ? 1263 : 1323, `Paytm phone screen: ${title}`, title, text, notes);

export const PAYTM: Stop[] = [
  {
    title: "Random rewards make users stop caring.",
    body: [
      "Most UPI apps work the same way, so rewards are one of the few ways to stand out. Paytm gives a scratch card after some eligible payments, but the reward is random and often irrelevant. After enough misses, people stop opening the cards.",
    ],
    phones: true,
    figures: [
      w("paytm/flow-shriram", 630, 546, "Shriram Kumar, who pays via Paytm UPI", "Shriram pays", "A regular Paytm UPI user pays ₹500 at a kirana store."),
      phone("problem-1", "He gets a scratch card", "Its value stays hidden until he scratches it, with no guarantee it's something he wants. That alone is reason enough not to redeem it.", [
        { title: "Uncertain value", text: "What's inside stays hidden until it's scratched" },
      ]),
      phone("problem-2", "He scratches it", "The reward is random. Nothing he does changes it.", [
        { title: "No control", text: "Nothing he does changes what he gets" },
      ]),
      phone("problem-3", "It doesn't suit him", "A jewellery coupon with a ₹3,999 minimum, from a brand he doesn't shop with.", [
        { title: "Irrelevant", text: "A brand he doesn't shop with, and a ₹3,999 minimum" },
      ]),
    ],
    parts: [
      {
        tag: "What users end up with",
        title: "A random coupon they'll probably never use",
        body: ["Next time, the card goes unopened."],
        cards: [
          { title: "He closes the card", text: "Next time, he has no particular reason to choose Paytm." },
          { title: "Ignored", text: "After enough misses, the next card goes unopened" },
        ],
      },
    ],
  },
  {
    title: "The problem space",
    cards: [
      { title: "Business goal", text: "Bring users back to make their next payment with Paytm UPI, and build a lasting preference for the app." },
      { title: "User problem", text: "Users get rewards they can't use, with no say in what they receive. So they have little reason to open the next card, or to choose Paytm next time." },
    ],
    figures: [
      w("paytm/storyboard-1", 487, 423, "Shriram at the kirana", "1", "Shriram is a regular at his local kirana. He pays with whichever UPI app he opens first."),
      w("paytm/storyboard-2", 501, 423, "Shriram makes a ₹500 payment", "2", "₹500 for the week's groceries. Quick and easy, like always."),
      w("paytm/storyboard-3", 483, 424, "A scratch card pops up", "3", "A scratch card pops up after the payment. He's excited and starts scratching."),
      w("paytm/storyboard-4", 489, 411, "An irrelevant jewellery coupon", "4", "He gets a reward card of no use: 32% off jewellery, irrelevant to him."),
      w("paytm/storyboard-5", 501, 411, "Shriram swipes the card away", "5", "A few payments later, the cards keep missing. This time he swipes it away without opening it."),
      w("paytm/storyboard-6", 480, 409, "Shriram has no reason to prefer Paytm", "6", "No reason to prefer Paytm, so he picks another UPI app. The reward construct gave him nothing to come back for."),
    ],
  },
  {
    title: "Product strategy and vision",
    cards: [
      { tag: "Onboarding", title: "Choose →", text: "After an eligible payment, users pick a reward that's ready to claim." },
      { tag: "Activation", title: "Build →", text: "Once they understand the experience, they can work towards a chosen reward over multiple payments." },
      { tag: "Power user · Later", title: "Play", text: "Test category choice and variation in progress, not a random reward." },
    ],
    figures: [
      w("paytm/strategy-1", 596, 409, "Shriram picks headphones as his reward", "1 · Choose", "After paying at the kirana, Shriram picks the reward he actually wants: headphones."),
      w("paytm/strategy-2", 596, 409, "Shriram enjoying his headphones", "2 · Choose", "The headphones arrive. He chose them, so he uses them and enjoys them."),
      w("paytm/strategy-3", 596, 409, "A first payment gets the next reward partway", "3 · Build", "Next time, a reward unlocks over more than one payment. The first payment gets it partway."),
      w("paytm/strategy-4", 596, 409, "Shriram paying at a cafe", "4 · Build", "He pays at the café with Paytm too. Each payment brings the reward closer, and paying with Paytm becomes a habit."),
      w("paytm/strategy-5", 596, 409, "Everyday payments moving him to the next reward", "5 · Play", "As a regular, everyday payments keep moving him towards the next reward."),
      w("paytm/strategy-6", 596, 409, "Shriram choosing reward categories", "6 · Play", "He picks categories and rewards freely. Only the progress is set by the app, by payment type and amount."),
    ],
    quote: "I'd earn the right to add complexity. First, make the reward clear and let people choose it. If a controlled test shows a clear, repeatable improvement in repeat payments and D7/D14 retention, I'd test visible progress. Only after that would I explore categories.",
    after: ["Onboarding is the early period of use, not one payment. Users get time to understand the simple version first."],
  },
  {
    title: "The 3-Step Selection & Progress Loop",
    body: ["Choice architecture · From payment success to goal redemption"],
    parts: [
      {
        tag: "Onboarding",
        title: "First-time user",
        body: ["One eligible payment, choose a card, and the reward they chose is unlocked and ready to claim."],
        phones: true,
        figures: [
          phone("first-1", "He's told he can choose", "The receipt says up front that he gets to pick the reward.", [
            { title: "Choice up front", text: "Tell users they get to pick the reward" },
          ]),
          phone("first-2", "Real offers, side by side", "Each card shows the product and the exact offer.", [
            { title: "One clear ask", text: "Choose a card. Nothing else." },
            { title: "Terms first", text: "Visible before confirming" },
          ]),
          phone("first-3", "He picks one", "The button names the brand he's confirming.", [
            { title: "Offer visible", text: "Product and offer shown before picking" },
          ]),
          phone("first-4", "Unlocked, ready to claim", "The reward he chose, after one eligible payment.", [
            { title: "No surprises", text: "The exact reward they picked" },
          ]),
        ],
      },
      {
        tag: "What users end up with",
        title: "The reward they picked, ready to claim",
        body: ["A reward he chose is one he's more likely to use."],
        cards: [
          { title: "Chosen", text: "The exact reward they picked, ready to claim." },
          { title: "Relevant", text: "Something they wanted, so it gets used." },
          { title: "Clear", text: "Value and terms were visible before they started." },
        ],
        after: ["A reward they wanted is more likely to be redeemed."],
      },
      {
        tag: "Activation",
        title: "Returning user",
        body: ["Choose a new reward. The first payment starts progress; the next one completes it. The two-payment split is an example."],
        phones: true,
        figures: [
          phone("returning-1", "Payment 1 starts progress", "He's told one more payment completes the reward.", [
            { title: "Progress started", text: "Half a card, and what the rest needs." },
          ]),
          phone("returning-2", "He chooses the next reward", "The same picker, with the payments needed shown up front."),
          phone("returning-3", "1 of 2 payments", "Progress is visible straight away; the locked half stays grey.", [
            { title: "Locked half", text: "Stays grey until the next payment" },
          ]),
          phone("returning-4", "A reminder on Home", "Progress sits next to Scan & pay, without pressure.", [
            { title: "Reminder", text: "Progress card on Home" },
            { title: "Counted payments", text: "Shows which payments counted" },
          ]),
          phone("returning-5", "Payment 2 completes it", "An eligible payment he already meant to make.", [
            { title: "Completion", text: "The second half fills in here" },
          ]),
          phone("returning-6", "Ready to claim", "The reward he chose, fully unlocked."),
        ],
      },
      {
        tag: "What users end up with",
        title: "A goal they set, and finished",
        body: ["Two small moments of progress, one reward he chose."],
        cards: [
          { title: "Clear goal", text: "Terms and payments needed shown before choosing." },
          { title: "Progress", text: "Payment 1 starts it, payment 2 completes it." },
          { title: "Reminder", text: "Visible on Home, so the next payment has a reason." },
        ],
        after: ["The reward they picked is what they claim, so they come back to finish it."],
      },
      {
        tag: "Future",
        title: "Established user",
        body: ["Choose categories, then see each payment move the goal by a different amount. The reward is never random; only the progress varies."],
        phones: true,
        figures: [
          phone("established-1", "His goal on Home", "An active reward, how far along it is, and a way to set preferences.", [
            { title: "Active goal", text: "Progress carried over from earlier payments" },
            { title: "Preferences", text: "One tap to set what he shops for" },
          ]),
          phone("established-2", "He sets his preferences", "He picks the categories his future rewards come from.", [
            { title: "Categories, not brands", text: "He sets the pool; the exact reward is still his pick" },
          ]),
          phone("established-3", "Progress varies", "This payment added 30%. The next might add more or less.", [
            { title: "Variable step", text: "A different amount each time; the reward itself never changes" },
          ]),
        ],
      },
    ],
  },
  {
    title: "Module breakdown and psychology",
    cards: [
      { tag: "Choose", title: "“Is this for me?”", text: "A reward he picked feels relevant, so he comes back for it." },
      { tag: "Build", title: "“Am I getting closer?”", text: "“1 of 2 payments” shows the goal is underway." },
      { tag: "Play", title: "“What's next?”", text: "Reminder, payment, progress, then a new goal." },
    ],
    parts: [
      {
        cards: [
          { title: "Home reminder →", text: "Trigger" },
          { title: "Eligible payment →", text: "Action" },
          { title: "Visible progress →", text: "Reward" },
          { title: "Choose the next reward ↺", text: "Investment" },
        ],
        quote: "The reminder should prompt, not pressure. The payment should be one the user already intends to make. That's the loop I'd want to test.",
      },
    ],
  },
  {
    title: "Outcomes: hypotheses, not results",
    body: ["Relevant choices should lift selection and redemption. Visible progress may lift repeat payments and D7/D14 retention. Tested against the current scratch-card flow."],
    table: {
      head: ["Metric", "Question", "Want"],
      rows: [
        ["Repeat payments", "Do people come back to pay with Paytm?", "Up"],
        ["D7 / D14 retention", "Does the test group stay longer?", "Up"],
        ["Selection", "After paying, do people choose a reward?", "Up"],
        ["Redemption", "Do they use the reward they chose?", "Up"],
        ["Payment completion", "Guardrail: rewards must never slow paying.", "Hold"],
        ["Reward cost", "Is the lift worth what the rewards cost?", "Watch"],
      ],
    },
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
