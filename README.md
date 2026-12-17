# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/funtoons/json-cleanup-20261217-v1/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/funtoons/json-cleanup-20261217-v1/reward.svg)](https://make.fun/c/u-kiencup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun competition
[u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` (Node.js 22, standard library only) writes the entry text to
`/output/entry.txt`: a JavaScript program that reads a JSON array of objects
from stdin, keeps the first record for each `id`, sorts the surviving records
by ascending numeric `id`, and writes the resulting JSON array to stdout with
every field preserved.

Run it with:

```sh
node main.ts
```
