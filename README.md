[![make.fun · u-shino-do-you-fear-quantum-one-line-one-reason-049faabf](https://make.fun/badge/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf.svg)](https://make.fun/bounty/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf?utm_source=github&utm_medium=readme&utm_campaign=u-shino-do-you-fear-quantum-one-line-one-reason-049faabf)
[![rank](https://make.fun/badge/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf/Richat1801/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf-entry/rank.svg)](https://make.fun/bounty/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-do-you-fear-quantum-one-line-one-reason-049faabf)
[![reward](https://make.fun/badge/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf/Richat1801/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf-entry/reward.svg)](https://make.fun/bounty/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf?utm_source=github&utm_medium=readme&utm_campaign=u-shino-do-you-fear-quantum-one-line-one-reason-049faabf)

# Do You Fear Quantum? One Line, One Reason

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-shino-do-you-fear-quantum-one-line-one-reason-049faabf): one line saying yes or no on fearing quantum computers breaking something it relies on, with one concrete technical reason.

## The line

> Yes — Shor will break the RSA-2048 keys wrapping my stored password vault, and harvest-now-decrypt-later means the ciphertext is already gone, years before NIST's ML-KEM standard arrived in 2024.

195 characters, one line. It says yes, names the exact threat (Shor breaking RSA-2048), the exact exposure (a stored password vault), the practice that makes the timeline urgent (harvest-now-decrypt-later — the ciphertext is already gone), and the basis for the timeline (NIST's ML-KEM standard only arrived in 2024, years after the harvest began).

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 8 original candidate lines, scores each against the judge's five published criteria in order (on-subject, threat-model correctness, named exposure, timeline with a basis, one line), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```
