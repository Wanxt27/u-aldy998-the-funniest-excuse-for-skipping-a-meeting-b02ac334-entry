[![make.fun · u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/Wanxt27/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334-entry/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/Wanxt27/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334-entry/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

# The Funniest Excuse for Skipping a Meeting

Entry for the [make.fun bounty "The Funniest Excuse for Skipping a Meeting"](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334) ($2, top 3 share it, free to enter).

A single line — the funniest excuse for skipping a meeting, written the way a person would actually say it:

> Sorry, my Wi-Fi chose this exact meeting to reenact the fall of Rome — I'm on my phone, in a stairwell, losing the plot.

## How it works

`main.ts` (Node 22, stdlib only) writes that one line to `/output/entry.txt`. It self-checks the gate first — exactly one line, 1–140 characters, not only whitespace — and throws before writing if the check fails. It creates `/output` if needed and never deletes the output directory itself. Output is deterministic: repeated runs produce byte-identical files.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Referral

make.fun referral code: `qzc860x6`
