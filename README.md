# DevAtlas Learning Planner

A dependency-free JavaScript core for building deterministic study plans and recall-based review schedules. The planner originates in DevAtlas, an early-stage developer learning workspace.

## Features
- Eight learning tracks with original resource-link metadata.
- Exact daily time budgeting from 0 to 240 minutes.
- Learn / practice / review task allocation.
- Recall-based review intervals, daily state validation and progress summaries.

## Quick start
Requires Node.js 22 or later. No API keys, backend, package installation or payment is required.

```sh
npm test
```

```js
import { makePlan, reviewInterval } from './index.js';
console.log(makePlan('dsa', 60));
console.log(reviewInterval('independent', 3)); // 6 days
```

## Verified behavior
On 2026-12-30, the isolated extraction passed all eight Node tests, including time-budget conservation over all eight tracks and every minute from 0 to 240. This does not verify the parent app's authentication, deployment or multi-user use.

Pre-release candidate; registry distribution and adoption are not claimed. All learner state is caller-managed; no network requests are made by this library. Linked educational resources remain subject to their own terms.

## License
MIT — see [LICENSE](LICENSE). This license applies to the code and documentation in this repository, not third-party websites or the parent product.
