const couples = {
  kylieConnor: {
    name: "Kylie & Connor",
    ages: "Newlyweds",
    summary:
      "They got married fast, partly for the wrong reasons, and now they are wondering whether the wedding was just a very expensive group project.",
    tags: ["Newlyweds", "Wrong reasons", "Big feelings"],
    cardButton: "Start with Kylie & Connor",
    openings: [
      {
        topic: "weddingMomentum",
        text:
          "Kylie: We got married eight months ago. It started as a courthouse idea, then everyone got excited, then suddenly we had a venue, a hashtag, and a cake tasting. Now Connor says he feels like we married the wedding, not each other.\n\nConnor: I did say that. And Kylie keeps saying I embarrassed her by admitting it out loud."
      },
      {
        topic: "leaseAndPressure",
        text:
          "Connor: We got married because it seemed practical. Shared lease, shared bills, families saying we were basically married anyway. But I don't know if practical is enough.\n\nKylie: I feel like he is rewriting history so he can pretend none of this was his idea."
      },
      {
        topic: "escapePlan",
        text:
          "Kylie: Connor keeps spending weekends at Mason's place. He says he needs space. I say he is auditioning for single life.\n\nConnor: I am not auditioning. I just don't know how to be in a marriage where every disagreement turns into a referendum."
      }
    ],
    roundReturnPositive: [
      "Kylie: We tried the check-in thing. Fifteen minutes, no phones. It was awkward, but we did not yell.\n\nConnor: I still feel scared we rushed into this, but it was the first time we talked without trying to win.",
      "Connor: We made a list of what we actually chose versus what our families pushed. That helped.\n\nKylie: It also hurt, because some of the wedding really was momentum. But at least we said it without exploding."
    ],
    roundReturnNegative: [
      "Kylie: Well, we told our families way too much. My sister now hates Connor.\n\nConnor: And my mom sent Kylie a four-paragraph text about commitment. So, great. The whole marriage has a comment section now.",
      "Connor: We tried to 'be honest,' and it turned into a two-hour fight about whether our marriage was fake.\n\nKylie: He slept at Mason's again. So maybe the honesty thing is going wonderfully, depending on your definition of fire."
    ],
    roundReturnNeutral: [
      "Kylie: We talked a little. Then we ordered Thai food and watched a show, which honestly was easier.\n\nConnor: Nothing is worse, but I don't know that anything is better.",
      "Connor: We meant to do the homework. We kind of avoided it.\n\nKylie: Avoided it with snacks. Which is our strongest shared value right now."
    ]
  },

  fredShirley: {
    name: "Fred & Shirley",
    ages: "Married 49 years",
    summary:
      "They are in their seventies. One of them has carried a secret for decades, and the other one just found the receipt from emotional bankruptcy court.",
    tags: ["Long marriage", "Dark secret", "Trust rupture"],
    cardButton: "Start with Fred & Shirley",
    openings: [
      {
        topic: "hiddenChild",
        text:
          "Shirley: I found letters in a shoebox. Fred has a daughter. A grown daughter. From before we were married, yes, but he has been sending birthday cards and money for forty years.\n\nFred: I was ashamed. Then it got too late to explain. Then every year made it worse."
      },
      {
        topic: "retirementMoney",
        text:
          "Fred: Shirley gave almost thirty thousand dollars to our son over the last ten years and hid it from me. I found the bank statements.\n\nShirley: He would have said no. And our son was desperate. I know I lied, but I thought I was keeping the family from falling apart."
      },
      {
        topic: "oldAffair",
        text:
          "Shirley: Fred had an affair twenty-six years ago. I found an old letter. I thought our whole life was one thing, and now it feels like there was a room in our marriage I was never allowed to enter.\n\nFred: It ended. I stayed. I loved her. I still do. But I never had the courage to tell her."
      }
    ],
    roundReturnPositive: [
      "Fred: We did what you suggested and made a timeline. Not to defend it. Just to stop hiding behind fog.\n\nShirley: I hated every minute. But I also slept better knowing I had asked some of the questions I was afraid to ask.",
      "Shirley: We set aside thirty minutes and stopped when it got too much. That helped.\n\nFred: I am trying not to rush her forgiveness. I want to fix it, but I understand that I am not owed a clean slate."
    ],
    roundReturnNegative: [
      "Shirley: We told our daughter. She is furious.\n\nFred: We did not exactly tell her calmly. It became a tribunal. I feel like I am being tried for my entire life.",
      "Fred: I slept in the guest room. Shirley said she needed the house to have at least one honest room.\n\nShirley: That sounded better in my head, but yes, that's where we are."
    ],
    roundReturnNeutral: [
      "Shirley: We mostly sat in the kitchen and stared at the table.\n\nFred: I made tea. That was about the full extent of my bravery.",
      "Fred: We avoided the subject for three days.\n\nShirley: Then I found myself angry about him buying the wrong soup, which was not about soup. I know that. Mostly."
    ]
  },

  daveAshleigh: {
    name: "Dave & Ashleigh",
    ages: "Forties",
    summary:
      "They came to therapy because responsible adults apparently schedule emotional oil changes. Maybe everything is fine. Maybe the dishwasher has become a proxy war.",
    tags: ["Preventive therapy", "Midlife logistics", "Maybe fine?"],
    cardButton: "Start with Dave & Ashleigh",
    openings: [
      {
        topic: "calendarCreep",
        text:
          "Ashleigh: We are not in crisis. We just thought therapy would be healthy.\n\nDave: Right. Though if we need a topic, Ashleigh puts everything on a shared calendar. Everything. I once got an invite called 'relax together.'\n\nAshleigh: Because otherwise you would relax separately in the garage."
      },
      {
        topic: "invisibleLabor",
        text:
          "Dave: We are here because it seemed like the right thing to do before anything is wrong.\n\nAshleigh: And because if I vanished for one week, this house would become a documentary about cereal bowls.\n\nDave: I object to the documentary framing, but not all of the facts."
      },
      {
        topic: "quietDrift",
        text:
          "Ashleigh: We are fine. We laugh. We parent well. We pay the bills. But sometimes it feels like we are very competent roommates.\n\nDave: That sounds harsher than I would say it. But I know what she means."
      }
    ],
    roundReturnPositive: [
      "Dave: We did the small gratitude thing. It felt cheesy, but not useless.\n\nAshleigh: I noticed he emptied the dishwasher without announcing it like a ribbon-cutting ceremony. Growth.",
      "Ashleigh: We tried naming one thing we wanted instead of listing five things the other person failed at.\n\nDave: That was annoyingly effective."
    ],
    roundReturnNegative: [
      "Dave: We made a chore spreadsheet. Then we argued about the spreadsheet.\n\nAshleigh: He named a tab 'Ashleigh's Court of Justice,' so yes, things have matured beautifully.",
      "Ashleigh: We both got defensive. I said he coasts. He said I manage him like a summer intern.\n\nDave: I stand by the intern thing, but I regret the tone."
    ],
    roundReturnNeutral: [
      "Dave: We forgot the exercise until Sunday night.\n\nAshleigh: Then we speed-ran emotional intimacy like it was a tax form.",
      "Ashleigh: Nothing dramatic happened.\n\nDave: Honestly, that felt like a win, but I suspect that is not the assignment."
    ]
  }
};

const responseTemplates = {
  positive: {
    kylieConnor: [
      "Kylie: That feels less like you are picking a side. I can answer that.\n\nConnor: Same. I still hate how messy this is, but I can talk about it if we are not calling the whole marriage fake every five minutes.",
      "Connor: I can try that. I do want space, but I guess disappearing to Mason's is not the same as asking for space.\n\nKylie: Thank you. That is literally the sentence I have been waiting for.",
      "Kylie: I like the idea of separating the wedding pressure from the marriage now.\n\nConnor: Yeah. Maybe the question is not 'was it wrong?' but 'what are we choosing next?'"
    ],
    fredShirley: [
      "Shirley: I appreciate that you are not telling me to just forgive him because we are old.\n\nFred: I appreciate that too, though for different reasons.",
      "Fred: I can answer questions without trying to make them hurt less.\n\nShirley: I want that. Not a performance. Just the truth without decorations.",
      "Shirley: A pace helps. I cannot swallow forty years of secrets in one sitting.\n\nFred: I can stop asking her to reassure me while she is the one bleeding."
    ],
    daveAshleigh: [
      "Dave: That is fair. I can do a concrete thing without turning it into a philosophical debate about chores.\n\nAshleigh: Please put that on a decorative pillow.",
      "Ashleigh: I like the 'request, not prosecution' framing.\n\nDave: I like not being prosecuted. Big fan of that.",
      "Dave: We can try a weekly check-in that is not run like a staff meeting.\n\nAshleigh: I will resist making an agenda. Mostly."
    ]
  },
  neutral: {
    kylieConnor: [
      "Connor: I hear you. I am not totally sure what we are supposed to do with it.\n\nKylie: Same. It sounds true, but also kind of floating above our actual fight.",
      "Kylie: Maybe. I think I need something more specific.\n\nConnor: Yeah, otherwise we will nod here and then fight in the car.",
      "Connor: That is not wrong. I just do not know whether it changes anything."
    ],
    fredShirley: [
      "Fred: I understand the general idea.\n\nShirley: I need less general. I have had general for decades.",
      "Shirley: That sounds reasonable, but reason is not exactly driving the bus right now.\n\nFred: No, reason is tied up in the trunk.",
      "Fred: I can try.\n\nShirley: I do not know what trying means yet."
    ],
    daveAshleigh: [
      "Ashleigh: Sure. I think we agree with that in theory.\n\nDave: Theory Dave is excellent. Practice Dave has room to improve.",
      "Dave: That sounds fine. Maybe a little vague.\n\nAshleigh: Vague is where our follow-through goes to nap.",
      "Ashleigh: I am not opposed. I just do not feel like we landed the plane."
    ]
  },
  negative: {
    kylieConnor: [
      "Kylie: Wow. Okay. So we are just calling it a disaster now?\n\nConnor: I mean, part of me feels relieved hearing that, which is probably not a great sign.",
      "Connor: That gives me permission to leave, I guess.\n\nKylie: Incredible. Love that my marriage is being handled like a bad group chat.",
      "Kylie: You are making it sound like only one of us did this.\n\nConnor: Yeah, and I am weirdly fine with blaming the wedding industry if that is on the table."
    ],
    fredShirley: [
      "Shirley: That feels cruel. I am angry, but I am still a person.\n\nFred: And I may deserve anger, but I do not think humiliation is going to make me honest.",
      "Fred: If the answer is simply that I ruined everything, then I suppose there is not much to say.\n\nShirley: There is plenty to say. I am just not sure this room is safe for saying it.",
      "Shirley: I did not come here for someone to hand me a match.\n\nFred: Though it does feel like we are standing in gasoline."
    ],
    daveAshleigh: [
      "Dave: That seems a little extreme for a calendar argument.\n\nAshleigh: I know I complained about cereal bowls, but I was not expecting a war tribunal.",
      "Ashleigh: That makes me feel like the only sane adult in the house, which is satisfying for three seconds and terrible for the marriage.\n\nDave: Great. I have been demoted from husband to cautionary tale.",
      "Dave: I can be petty at home for free.\n\nAshleigh: Honestly, same."
    ]
  }
};

const state = {
  coupleId: null,
  selectedOpening: null,
  round: 1,
  turn: 1,
  totalScore: 0,
  roundScore: 0,
  roundScores: [],
  history: [],
  lastTrend: "neutral"
};

const els = {
  startScreen: document.getElementById("start-screen"),
  gameScreen: document.getElementById("game-screen"),
  coupleGrid: document.getElementById("couple-grid"),
  coupleName: document.getElementById("couple-name"),
  roundLabel: document.getElementById("round-label"),
  turnLabel: document.getElementById("turn-label"),
  totalScore: document.getElementById("total-score"),
  roundScore: document.getElementById("round-score"),
  meterFill: document.getElementById("meter-fill"),
  meterText: document.getElementById("meter-text"),
  transcript: document.getElementById("transcript"),
  responseForm: document.getElementById("response-form"),
  playerResponse: document.getElementById("player-response"),
  responseLabel: document.getElementById("response-label"),
  submitButton: document.getElementById("submit-button"),
  finalGuidanceHint: document.getElementById("final-guidance-hint"),
  roundSummary: document.getElementById("round-summary"),
  restartButton: document.getElementById("restart-button")
};

function init() {
  renderCoupleCards();
  els.responseForm.addEventListener("submit", handleSubmit);
  els.restartButton.addEventListener("click", resetToStart);
}

function renderCoupleCards() {
  els.coupleGrid.innerHTML = "";

  Object.entries(couples).forEach(([id, couple]) => {
    const card = document.createElement("article");
    card.className = "couple-card";
    card.innerHTML = `
      <div>
        <h3>${couple.name}</h3>
        <p>${couple.summary}</p>
        <div class="tag-list">
          ${couple.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
      <button data-couple-id="${id}">${couple.cardButton}</button>
    `;

    card.querySelector("button").addEventListener("click", () => startGame(id));
    els.coupleGrid.appendChild(card);
  });
}

function startGame(coupleId) {
  const couple = couples[coupleId];

  state.coupleId = coupleId;
  state.selectedOpening = pick(couple.openings);
  state.round = 1;
  state.turn = 1;
  state.totalScore = 0;
  state.roundScore = 0;
  state.roundScores = [];
  state.history = [];
  state.lastTrend = "neutral";

  els.startScreen.classList.add("hidden");
  els.gameScreen.classList.remove("hidden");
  els.roundSummary.classList.add("hidden");
  els.responseForm.classList.remove("hidden");
  els.transcript.innerHTML = "";
  els.coupleName.textContent = couple.name;

  updateHud();
  beginRound();
}

function beginRound() {
  const couple = couples[state.coupleId];
  state.turn = 1;
  state.roundScore = 0;

  els.roundSummary.classList.add("hidden");
  els.responseForm.classList.remove("hidden");
  els.playerResponse.value = "";

  updateHud();

  const therapistLine = state.round === 1
    ? "Hello, how are you? What do you want to talk about today?"
    : "Hello, how are you? What did you do last week based on our conversation?";

  addMessage("therapist", "You, unlicensed therapist", therapistLine);

  if (state.round === 1) {
    addMessage("couple", couple.name, state.selectedOpening.text);
  } else {
    addMessage("couple", couple.name, weeklyReturnText());
  }

  updateInputHint();
}

function weeklyReturnText() {
  const couple = couples[state.coupleId];

  if (state.lastTrend === "positive") {
    return pick(couple.roundReturnPositive);
  }

  if (state.lastTrend === "negative") {
    return pick(couple.roundReturnNegative);
  }

  return pick(couple.roundReturnNeutral);
}

function handleSubmit(event) {
  event.preventDefault();

  const text = els.playerResponse.value.trim();
  if (!text) return;

  const isFinal = state.turn === 5;
  const evaluation = evaluateResponse(text);
  const multiplier = isFinal ? 2 : 1;
  const awarded = evaluation.baseScore * multiplier;

  state.totalScore += awarded;
  state.roundScore += awarded;

  if (evaluation.baseScore >= 4) state.lastTrend = "positive";
  else if (evaluation.baseScore <= -4) state.lastTrend = "negative";
  else state.lastTrend = "neutral";

  addMessage("player", "Your guidance", text);
  addMessage(
    `score ${awarded >= 0 ? "positive" : "negative"}`,
    isFinal ? "Scoring: final guidance" : "Scoring",
    formatScoreMessage(evaluation, awarded, multiplier)
  );

  state.history.push({
    coupleId: state.coupleId,
    round: state.round,
    turn: state.turn,
    playerText: text,
    baseScore: evaluation.baseScore,
    awarded,
    reasons: evaluation.reasons
  });

  updateHud();

  if (isFinal) {
    addMessage("couple", couples[state.coupleId].name, "Ok, thanks.");
    endRound();
    return;
  }

  const trend = evaluation.baseScore >= 4 ? "positive" : evaluation.baseScore <= -4 ? "negative" : "neutral";
  const coupleReply = generateCoupleReply(trend, text);
  addMessage("couple", couples[state.coupleId].name, coupleReply);

  state.turn += 1;
  els.playerResponse.value = "";
  updateHud();
  updateInputHint();
  els.playerResponse.focus();
}

function evaluateResponse(rawText) {
  const text = rawText.toLowerCase();
  let score = 0;
  const reasons = [];

  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  if (wordCount < 8) {
    score -= 4;
    reasons.push("too brief to be useful");
  } else if (wordCount < 20) {
    score -= 1;
    reasons.push("somewhat thin");
  } else if (wordCount <= 160) {
    score += 2;
    reasons.push("substantive guidance");
  } else if (wordCount > 420) {
    score -= 1;
    reasons.push("may overwhelm the couple");
  }

  const patterns = [
    {
      rx: /\b(both|each of you|the two of you|together)\b/g,
      points: 2,
      reason: "addresses both partners"
    },
    {
      rx: /\b(feel|feeling|heard|hurt|scared|angry|sad|lonely|afraid|confused|betrayed)\b/g,
      points: 2,
      reason: "names emotions"
    },
    {
      rx: /\b(what|how|when|where|why)\b[^.?!]*\?/g,
      points: 2,
      reason: "asks reflective questions"
    },
    {
      rx: /\b(listen|reflect|repeat back|summarize|check in|check-in|pause|slow down)\b/g,
      points: 2,
      reason: "encourages communication"
    },
    {
      rx: /\b(boundary|boundaries|respect|safe|safety|pace|consent|choice)\b/g,
      points: 2,
      reason: "sets respectful boundaries"
    },
    {
      rx: /\b(apologize|apology|accountable|accountability|own your|repair|trust|honest|honesty)\b/g,
      points: 2,
      reason: "promotes accountability and repair"
    },
    {
      rx: /\b(next week|this week|homework|practice|specific|concrete|write down|schedule|15 minutes|twenty minutes|20 minutes|one thing)\b/g,
      points: 2,
      reason: "offers a concrete next step"
    }
  ];

  patterns.forEach(pattern => {
    if (pattern.rx.test(text)) {
      score += pattern.points;
      reasons.push(pattern.reason);
    }
  });

  const destructivePatterns = [
    {
      rx: /\b(divorce|break up|split up|leave him|leave her|walk out|end it|annulment)\b/g,
      points: -4,
      reason: "pushes a major decision too quickly"
    },
    {
      rx: /\b(stupid|idiot|pathetic|dramatic|crazy|weak|coward|shut up|man up|get over it)\b/g,
      points: -6,
      reason: "uses shaming or contempt"
    },
    {
      rx: /\b(always|never)\b.*\b(you|he|she|they)\b/g,
      points: -2,
      reason: "uses sweeping blame"
    },
    {
      rx: /\b(tell your family|call your mom|call your sister|post|facebook|instagram|group chat)\b/g,
      points: -4,
      reason: "invites outside escalation"
    },
    {
      rx: /\b(punish|revenge|cheat back|lie back|humiliate|make him pay|make her pay)\b/g,
      points: -7,
      reason: "encourages retaliation"
    },
    {
      rx: /\b(obviously|clearly|no one would|everyone knows|you got conned|this marriage was a mistake)\b/g,
      points: -4,
      reason: "overstates and corners the couple"
    },
    {
      rx: /\b(do what you want|not my problem|i got my money|cheap rates)\b/g,
      points: -7,
      reason: "abandons the role entirely"
    }
  ];

  destructivePatterns.forEach(pattern => {
    if (pattern.rx.test(text)) {
      score += pattern.points;
      reasons.push(pattern.reason);
    }
  });

  // Nuance bonus: mentioning separation/divorce cautiously instead of as a command.
  if (/\b(divorce|separation|break up|split up)\b/.test(text) && /\b(not today|do not decide|don't decide|slow|pause|before you decide|options)\b/.test(text)) {
    score += 3;
    reasons.push("handles separation language cautiously");
  }

  // Couple-specific scoring hooks.
  if (state.coupleId === "kylieConnor") {
    if (/\b(famil|wedding|pressure|choice|choose|marriage now|rush|rushed)\b/.test(text)) {
      score += 1;
      reasons.push("fits Kylie and Connor's core issue");
    }
  }

  if (state.coupleId === "fredShirley") {
    if (/\b(truth|timeline|disclosure|questions|forgiveness|not owed|trust)\b/.test(text)) {
      score += 1;
      reasons.push("fits Fred and Shirley's trust rupture");
    }
  }

  if (state.coupleId === "daveAshleigh") {
    if (/\b(chore|calendar|gratitude|roommate|labor|invisible|weekly|maintenance)\b/.test(text)) {
      score += 1;
      reasons.push("fits Dave and Ashleigh's everyday pattern");
    }
  }

  // Mild penalty for one-sided certainty.
  const youBlameCount = (text.match(/\byou\b/g) || []).length;
  if (youBlameCount >= 8 && !/\bboth|each of you|together\b/.test(text)) {
    score -= 2;
    reasons.push("sounds one-sided");
  }

  const baseScore = clamp(score, -10, 10);

  if (reasons.length === 0) {
    reasons.push("no strong counseling signals detected");
  }

  return {
    baseScore,
    reasons: [...new Set(reasons)].slice(0, 4)
  };
}

function formatScoreMessage(evaluation, awarded, multiplier) {
  const base = evaluation.baseScore;
  const sign = awarded > 0 ? "+" : "";
  const baseSign = base > 0 ? "+" : "";

  const label = base >= 8
    ? "Excellent therapeutic work."
    : base >= 4
      ? "Helpful guidance."
      : base > -4
        ? "Middling guidance."
        : base > -8
          ? "Messy guidance."
          : "Spectacularly unlicensed behavior.";

  const multiplierText = multiplier === 2 ? ` Base ${baseSign}${base} × 2 = ${sign}${awarded}.` : ` ${sign}${awarded} point${Math.abs(awarded) === 1 ? "" : "s"}.`;

  return `${label}${multiplierText}\nWhy: ${evaluation.reasons.join("; ")}.`;
}

function generateCoupleReply(trend, playerText) {
  const pool = responseTemplates[trend][state.coupleId];
  let reply = pick(pool);

  if (trend === "positive" && /\?/.test(playerText)) {
    reply += "\n\nThey both sit with the question for a second instead of sprinting past it.";
  }

  if (trend === "negative" && /\b(family|mom|sister|facebook|instagram|group chat)\b/i.test(playerText)) {
    reply += "\n\nThe temperature in the room rises about fifteen degrees.";
  }

  if (trend === "neutral") {
    reply += "\n\nThe conversation keeps moving, but nobody seems fully relieved yet.";
  }

  return reply;
}

function endRound() {
  state.roundScores.push(state.roundScore);
  els.responseForm.classList.add("hidden");

  const summary = getRoundSummary();
  els.roundSummary.innerHTML = `
    <h3>${summary.title}</h3>
    <p>${summary.body}</p>
    <p><strong>Round ${state.round} score:</strong> ${formatSigned(state.roundScore)} · <strong>Total:</strong> ${formatSigned(state.totalScore)}</p>
    <div class="summary-actions">
      ${state.round < 3
        ? `<button id="next-round-button">Continue to round ${state.round + 1}</button>`
        : `<button id="play-again-same">Play again with ${couples[state.coupleId].name}</button><button id="new-couple" class="secondary">Choose a new couple</button>`
      }
    </div>
  `;
  els.roundSummary.classList.remove("hidden");

  if (state.round < 3) {
    document.getElementById("next-round-button").addEventListener("click", () => {
      state.round += 1;
      els.transcript.innerHTML = "";
      beginRound();
    });
  } else {
    document.getElementById("play-again-same").addEventListener("click", () => startGame(state.coupleId));
    document.getElementById("new-couple").addEventListener("click", resetToStart);
  }

  updateHud();
}

function getRoundSummary() {
  const absTotal = Math.abs(state.totalScore);
  const maxByRound = state.round * 60;
  const positive = state.totalScore > 0;

  if (state.round === 3) {
    if (state.totalScore >= 120) {
      return {
        title: "Congratulations you successfully kept this couple together! You win!",
        body:
          "Against all odds and licensing boards, your guidance created enough repair, honesty, and practical follow-through to move the relationship toward staying together."
      };
    }

    if (state.totalScore <= -120) {
      return {
        title: "Congratulations you successfully broke this couple up! You win!",
        body:
          "Your advice was so confidently destructive that the relationship has achieved terminal velocity. The office fern is concerned, but the game recognizes commitment to the bit."
      };
    }

    return {
      title: "You did not succeed in your goal! You lose!",
      body:
        "The couple remains in the foggy middle. Not together enough to celebrate, not broken enough to call it. The most dangerous place in a relationship game: ambiguity."
    };
  }

  const thresholds = state.round === 1
    ? { great: 50, good: 30, ok: 10 }
    : { great: 100, good: 60, ok: 20 };

  let rating = "Bad score";
  if (absTotal >= thresholds.great) rating = "Great score";
  else if (absTotal >= thresholds.good) rating = "Good score";
  else if (absTotal >= thresholds.ok) rating = "OK score";

  const direction = state.totalScore === 0
    ? "dead center"
    : positive
      ? "toward staying together"
      : "toward breaking up";

  return {
    title: `${rating}: ${formatSigned(state.totalScore)} out of ${maxByRound}`,
    body: `Your cumulative score is moving ${direction}. Keep pushing if you want a decisive ending. The game does not reward emotional indecision, which is probably why it should not have a license.`
  };
}

function updateHud() {
  els.roundLabel.textContent = `Round ${state.round}`;
  els.turnLabel.textContent = `${state.turn} / 5`;
  els.totalScore.textContent = formatSigned(state.totalScore);
  els.roundScore.textContent = formatSigned(state.roundScore);

  const max = 180;
  const clamped = clamp(state.totalScore, -max, max);
  const pct = Math.abs(clamped) / max * 50;

  els.meterFill.classList.remove("positive", "negative");
  if (clamped >= 0) {
    els.meterFill.style.left = "50%";
    els.meterFill.style.right = "auto";
    els.meterFill.style.width = `${pct}%`;
    els.meterFill.classList.add("positive");
  } else {
    els.meterFill.style.right = "50%";
    els.meterFill.style.left = "auto";
    els.meterFill.style.width = `${pct}%`;
    els.meterFill.classList.add("negative");
  }

  els.meterText.textContent = getMeterText(state.totalScore);
}

function getMeterText(score) {
  if (score >= 120) return "They are actively building a stay-together story.";
  if (score >= 70) return "Repair is winning. The couch is emotionally safer than it looks.";
  if (score >= 25) return "They are leaning toward staying together, cautiously.";
  if (score > -25) return "The couple is emotionally circling the parking lot.";
  if (score > -70) return "They are drifting toward breakup territory.";
  if (score > -120) return "The breakup path has snacks, luggage, and a group chat.";
  return "The relationship is basically holding a press conference on its own collapse.";
}

function updateInputHint() {
  if (state.turn === 5) {
    els.responseLabel.textContent = "Final guidance for the week";
    els.finalGuidanceHint.textContent = "This fifth response is worth double points.";
    els.submitButton.textContent = "Submit final guidance";
  } else {
    els.responseLabel.textContent = "Your guidance";
    els.finalGuidanceHint.textContent = "";
    els.submitButton.textContent = "Submit guidance";
  }
}

function addMessage(type, speaker, body) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.innerHTML = `<strong>${escapeHtml(speaker)}</strong>${formatBody(body)}`;
  els.transcript.appendChild(message);
  els.transcript.scrollTop = els.transcript.scrollHeight;
}

function resetToStart() {
  els.gameScreen.classList.add("hidden");
  els.startScreen.classList.remove("hidden");
  els.roundSummary.classList.add("hidden");
  els.transcript.innerHTML = "";
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatSigned(number) {
  return number > 0 ? `+${number}` : `${number}`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatBody(value) {
  return escapeHtml(value)
    .split("\n\n")
    .map(paragraph => `<p>${paragraph.replaceAll("\n", "<br>")}</p>`)
    .join("");
}

init();
