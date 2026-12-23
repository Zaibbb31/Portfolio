/** Good advice for passengers on top, and the design rule it stands for below. */
export interface Board {
  hindi: string;
  lines: [string, string?];
  rule: string;
  paint: "yellow" | "blue" | "maroon" | "green" | "cream";
}

/** Hoardings beside each footbridge, in the order he walks past them. */
export const HOARDINGS: Board[][] = [
  [
    { hindi: "रास्ता भूल गए? ऊपर देखें", lines: ["LOST?", "LOOK UP."], rule: "Always show people where they are.", paint: "blue" },
    { hindi: "ट्रेन लेट है? बताइए", lines: ["TRAIN LATE?", "SAY SO."], rule: "Waiting is easier when people know why.", paint: "maroon" },
    { hindi: "मदद चाहिए? 139 मिलाएँ", lines: ["NEED HELP?", "DIAL 139."], rule: "Put help where people get stuck.", paint: "yellow" },
  ],
  [
    { hindi: "गलत प्लेटफ़ॉर्म? वापस मुड़ें", lines: ["WRONG PLATFORM?", "TURN BACK."], rule: "Every mistake needs a way out.", paint: "green" },
    { hindi: "कम सामान, आसान सफ़र", lines: ["TRAVEL LIGHT."], rule: "If it doesn't help the journey, leave it out.", paint: "cream" },
    { hindi: "पहले टिकट जाँचें", lines: ["CHECK YOUR", "TICKET FIRST."], rule: "Catch mistakes before they cost people.", paint: "blue" },
  ],
];

/** Enamel boards in the hall: above the counters, and above the book stall. */
export const HALL_BOARDS: [Board, Board] = [
  { hindi: "एक कतार, एक काउंटर", lines: ["ONE QUEUE,", "ONE COUNTER."], rule: "One screen, one main action.", paint: "blue" },
  { hindi: "निकास खाली रखें", lines: ["KEEP THE", "EXIT CLEAR."], rule: "Never trap a passenger, or a user.", paint: "green" },
];

/** Painted on the floor of each platform, left and right of where he stands. */
export const FLOOR_LINES: [string, string][] = [
  ["STAND BEHIND THE YELLOW LINE", "MIND THE 8PX GAP"],
  ["LET PEOPLE OFF FIRST", "KEEP YOUR MARGINS"],
  ["LOOK BEFORE YOU STEP", "ALIGN, THEN BOARD"],
];

/** Small enamel notices on the two roof posts of each platform. */
export const POST_NOTICES: { hindi: string; text: string }[][] = [
  [{ hindi: "कतार में रहें", text: "ONE STEP AT A TIME" }, { hindi: "साफ़ रखें", text: "KEEP IT CLEAN" }],
  [{ hindi: "बेझिझक पूछें", text: "NO SILLY QUESTIONS" }, { hindi: "धक्का न दें", text: "DON'T PUSH USERS" }],
  [{ hindi: "साफ़ लिखें", text: "MAKE IT READABLE" }, { hindi: "रास्ता न रोकें", text: "NO DEAD ENDS" }],
];

/** On the railing of each footbridge. */
export const BRIDGE_NOTICES = [
  { hindi: "सीढ़ी देखकर चढ़ें", text: "WATCH EACH STEP" },
  { hindi: "जल्दी न करें", text: "DON'T RUSH USERS" },
];
