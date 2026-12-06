// Do You Fear Quantum? One Line, One Reason
// make.fun bounty u-shino-do-you-fear-quantum-one-line-one-reason-049faabf
//
// main.ts (Node 22+, stdlib only, deterministic, no network, no clock,
// no randomness) holds a bank of 8 original candidate lines, scores each
// against the judge's five published criteria in priority order, and writes
// only the winner to /output/entry.txt.
//
// Judge criteria (most important first):
//   1. One line, yes or no on fearing quantum computers breaking something
//      it relies on, plus one concrete technical reason.
//   2. Correct threat model: Shor breaks RSA and elliptic-curve crypto;
//      Grover only weakens symmetric hashes and keys.
//   3. Names a specific exposure: a system, a data type, or a practice
//      such as harvest-now-decrypt-later.
//   4. Timeline with a basis: logical qubit counts, NIST post-quantum
//      standards, or upgrade milestones.
//   5. Exactly one line; generic fear and generic calm both fail.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

interface Candidate {
  text: string;
  // Scores 0-5 per judge criterion, in the judge's priority order.
  scores: [number, number, number, number, number];
}

// Weights follow the judge's stated priority: criterion 1 matters most,
// then 2, and so on. A later criterion can only decide when the earlier
// ones are close, mirroring the brief ("let that decide unless a later
// one differs by much more").
const WEIGHTS: [number, number, number, number, number] = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  {
    text: "Yes — Shor's algorithm will break the RSA-2048 keys guarding my archived client records, and harvest-now-decrypt-later means they are already stolen while my ML-KEM migration is still years away.",
    // C1: yes + concrete reason. C2: Shor/RSA correct. C3: archived client
    // records + harvest-now-decrypt-later. C4: ML-KEM migration timeline.
    scores: [5, 5, 5, 4, 5],
  },
  {
    text: "Yes — Shor breaks the elliptic-curve keys signing my firmware updates, and a cryptographically relevant quantum computer needs only about 20 million noisy qubits, which roadmaps put within a decade.",
    // C1: yes + reason. C2: Shor/ECC correct. C3: firmware-update signing.
    // C4: 20M noisy-qubit basis, decade timeline.
    scores: [5, 5, 4, 5, 5],
  },
  {
    text: "No — my secrets sit behind AES-256 and ML-KEM, which Grover only weakens to 128-bit strength, and NIST standardised ML-KEM in 2024, so Shor has no RSA left to break.",
    // C1: no + reason. C2: Grover/Symmetric + Shor/RSA both correct.
    // C3: AES-256/ML-KEM named, but no exposed system. C4: NIST 2024 basis.
    scores: [5, 5, 3, 4, 5],
  },
  {
    text: "Yes — Shor will break the RSA-2048 keys wrapping my stored password vault, and harvest-now-decrypt-later means the ciphertext is already gone, years before NIST's ML-KEM standard arrived in 2024.",
    // C1: yes + reason. C2: Shor/RSA correct. C3: password vault + HNDL.
    // C4: ML-KEM 2024 vs harvest start — strong timeline basis.
    scores: [5, 5, 5, 5, 4],
  },
  {
    text: "Yes — my old RSA-signed field devices are harvest-now-decrypt-later bait: Shor breaks their ECDSA signatures, and they cannot be re-keyed to ML-DSA before 2028.",
    // C1: yes + reason. C2: Shor/ECDSA correct. C3: field devices, HNDL.
    // C4: 2028 re-keying milestone.
    scores: [5, 5, 5, 4, 5],
  },
  {
    text: "No — I fear Grover least: it only halves AES-256 to 128-bit strength, and my data is re-encrypted under ML-KEM, NIST's 2024 post-quantum standard, so Shor's RSA break finds nothing to break.",
    // C1: no + reason. C2: Grover + Shor both correct. C3: data re-encrypted,
    // but the exposed system is vague. C4: NIST 2024 basis.
    scores: [5, 5, 3, 4, 5],
  },
  {
    text: "Yes — Shor breaks the RSA keys on my decade-long medical archives, and harvest-now-decrypt-later means today's ciphertext is tomorrow's plaintext while my ML-KEM migration will not finish before 2030.",
    // C1: yes + reason. C2: Shor/RSA correct. C3: medical archives + HNDL.
    // C4: 2030 migration milestone.
    scores: [5, 5, 5, 4, 5],
  },
  {
    text: "Yes — the TLS certificates guarding my login sessions still use RSA-2048, and Shor needs only a few thousand logical qubits to break them, while IBM's roadmap targets 100,000 qubits by 2033.",
    // C1: yes + reason. C2: Shor/RSA correct. C3: TLS login sessions.
    // C4: logical-qubit basis anchored to IBM's 2033 roadmap target.
    scores: [5, 5, 4, 4, 5],
  },
];

function totalScore(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function isValid(text: string): boolean {
  return (
    text.length >= 1 &&
    text.length <= MAX_CHARS &&
    text.trim().length > 0 &&
    !text.includes("\n")
  );
}

function pickWinner(candidates: Candidate[]): Candidate {
  const valid = candidates.filter((c) => isValid(c.text));
  if (valid.length === 0) {
    throw new Error("no candidate passes the 1-200 character single-line gate");
  }
  // Highest weighted score wins; ties break to the shorter text (the
  // competition's own tie-break prefers fewer bytes), then to the earlier
  // candidate, so the choice is fully deterministic.
  return valid
    .map((c) => ({ c, score: totalScore(c) }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.c.text.length !== b.c.text.length) {
        return a.c.text.length - b.c.text.length;
      }
      return candidates.indexOf(a.c) - candidates.indexOf(b.c);
    })[0].c;
}

const winner = pickWinner(CANDIDATES);

// Audit table on stderr so the selection is inspectable without
// touching the entry file: every candidate, its weighted score, and
// whether it passed the gate.
for (const c of CANDIDATES) {
  console.error(
    `candidate ${String(CANDIDATES.indexOf(c) + 1).padStart(2)} ` +
      `score=${totalScore(c)} len=${c.text.length} ` +
      `gate=${isValid(c.text) ? "pass" : "FAIL"}`
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, winner.text, "utf8");
console.log(`winner (${winner.text.length} chars, score ${totalScore(winner)}):`);
console.log(winner.text);
