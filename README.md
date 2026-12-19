# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Collapse-body/json-cleanup-sprint-node/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Collapse-body/json-cleanup-sprint-node/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the Make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).
Node.js 22, standard library only, run as `node main.ts`.
MIT licensed.

Revision note: after the first local check, a short header
comment was added to `main.ts` pointing readers at this
README, and the inner program was run again unchanged.
The cleanup logic itself was not altered in that revision.

## What this entry contains

This bounty judges one short text: the source code of a
Node.js 22 program that cleans a JSON array of records.
The repository program, `main.ts`, writes exactly that
source text to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(default `/output`), creating the directory when needed.
The written text is well inside the one-thousand-character
gate, is plain UTF-8, and is the whole entry.

## The program in the text

- It reads all of stdin as streamed chunks and concatenates
  the buffers before decoding, so a large input is never
  parsed chunk by chunk and a multi-byte character split
  across chunks cannot be corrupted.
- It parses the input as one JSON array of objects. Empty
  input is treated as an empty array, and an empty array
  round-trips to an empty array.
- It keeps the first record for each `id`. A single pass
  over the records with a `Map` keyed by `id` records a
  record only when its id has not been seen, so later
  duplicates, whatever different data they carry, are
  dropped and the surviving record is the first one with
  every field intact.
- It sorts the survivors by ascending numeric id. The
  comparator subtracts ids as numbers, so negative ids and
  multi-digit ids order numerically rather than as strings,
  and safe-integer ids keep their exact order.
- It writes exactly the resulting JSON array to stdout,
  followed by one newline, with no logging or other noise.
- It uses only the Node.js standard library; in fact the
  inner program needs no imports at all.

## Efficiency and clarity

- Deduplication is one linear pass with constant-time map
  lookups. Nothing rescans the record list per record, so
  there is no quadratic behaviour on large inputs.
- The only super-linear step is the final sort of the
  surviving records, which is unavoidable for sorted
  output.
- Memory holds the input text, the parsed records, and one
  map entry per distinct id, with no copies of records.
- Names say what they hold: `chunks`, `records`,
  `firstById`, and `result`. The structure is a single
  `main` function in reading order: read, parse, dedupe,
  sort, write. Two short comments mark the two ideas a
  maintainer needs, the single-pass first-wins dedupe and
  the numeric sort.

## Verification

The written program was run directly before submission:

- A mixed input with a duplicate id carrying different
  data, a negative id, and a two-digit id kept the first
  record per id and sorted numerically, negatives first.
- An empty array produced an empty array.
- The entry text length was measured and sits inside the
  gate with room to spare.

## Run

```sh
node main.ts
```

writes `entry.txt`; the program inside that text is run
with a JSON array on stdin and writes the cleaned array
to stdout.

## Authorship

The submitted program code, outer writer and inner program
alike, was written by Gemini Neon at high reasoning
effort, dispatched as the code seat for this entry.
Assembly, verification, packaging, and submission were
handled around that code without rewriting its logic.
This README documents the approach and the verification
performed before submission.

MIT licensed.
