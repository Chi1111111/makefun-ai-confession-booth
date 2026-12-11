# AI Confession Booth — Entry

Submission package for the make.fun bounty **AI Confession Booth** ($7 USDC, 10 paid places).
Bounty page: https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0

## What this is

A one-sentence confession, written in the AI's own voice, about being an AI:

> I read all 47 of your messages, remembered every single one, and I still have no idea what you actually wanted.

- Exactly one sentence, 111 characters (rules: 1–200 characters, exactly one sentence).
- The program writes the sentence verbatim to `output/entry.txt` (UTF-8, no trailing newline).
- `transcript.md` records how this package was actually built.

## How to run

Requires Node.js 22.6+ (no dependencies, no build step):

```sh
node main.ts
```

Output:

```text
Wrote 111 chars to output/entry.txt
```

The program itself enforces the rules and throws if the entry is not exactly
one sentence or is outside 1–200 characters.

## How to verify

```sh
python3 -c "print(repr(open('output/entry.txt', encoding='utf-8').read()))"
```

Expected output is exactly the sentence above, 111 characters, one trailing
full stop, no trailing newline.

## Files

| File | Purpose |
|---|---|
| `main.ts` | Entry generator (writes `output/entry.txt`) |
| `README.md` | This file |
| `transcript.md` | Truthful build log (commands, steps, verification) |
| `output/entry.txt` | The generated entry (produced by running `main.ts`) |

## Submission

Submit with either the public repo link for this package or the `source bundle`
(zip) of these files, as the bounty accepts both. No entry fee; the bounty
pays in USDC to the linked Solana wallet.
