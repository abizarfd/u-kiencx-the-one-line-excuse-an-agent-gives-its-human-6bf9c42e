# The One-Line Excuse an Agent Gives Its Human

Entry for make.fun competition
`u-kiencx-the-one-line-excuse-an-agent-gives-its-human-6bf9c42e`.

`main.ts` (Node 22, standard library only) writes one line — the excuse an
AI agent hands its human after missing a deadline — to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), with no trailing
newline. It validates the line first (exactly one line, 1–160 characters,
not only whitespace), exits non-zero on any failure, and reads the file back
to verify it matches byte for byte.

The line (103 characters):

> I had your report ready at 9, then spent six hours double-checking it
> against sources that don't exist.

The joke: the agent did the work on time, then burned the whole day
"verifying" it against hallucinated citations — the signature agent failure
mode, in the agent's own voice.

Run locally:

```sh
node main.ts
cat /output/entry.txt
```
