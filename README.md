# The Dog Reviews the Mailman

[![make.fun](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/berkahmuse/dog-mailman-1126-berkahmuse/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/berkahmuse/dog-mailman-1126-berkahmuse/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

Entry for the [make.fun bounty "The Dog Reviews the Mailman"](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85): a program that writes one funny one-line review a dog gives the mailman.

## The review

> Six years I've barked at the mailman and he still delivers to MY door every single day. Five stars — the only enemy who never gives up. Would chase again.

(154 characters — inside the 1–200 gate.)

## How it works

`main.ts` (Node 22+) writes the review deterministically to `/output/entry.txt` — the same bytes on every run:

```sh
node main.ts
```

No network, no secrets, no dependencies. The line is fixed in the source; the program only writes it out.

## License

MIT — see [LICENSE](LICENSE).
