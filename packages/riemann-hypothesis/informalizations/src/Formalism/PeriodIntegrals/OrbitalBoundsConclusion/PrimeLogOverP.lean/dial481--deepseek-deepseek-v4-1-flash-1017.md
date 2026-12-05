---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/PrimeLogOverP.lean"
declarations: ["sum_log_p_over_p"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c22eb01804f9c7b5cdeef7da3c0b1fd01b6a0433430c10cf5f9a4c200077781f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module introduces no ambient variables, no assumptions, and no local namespaces. The single declaration is at the top level, so its full name is exactly `sum_log_p_over_p`. It refers to names in the existing namespaces `PI` and `PI.PrimeLogOverPWork`. No notation is introduced. The module declares only a theorem, not a definition, so there is no computability attribute to report. The objects mentioned are natural numbers and real numbers; there are no universe-polymorphic parameters requiring a special `Type` universe condition.

## D1. `sum_log_p_over_p`

The theorem `sum_log_p_over_p` has type `PI.PrimeLogOverP`. It has no separate explicit parameters; all quantifiers are contained in the proposition. Unfolding the referenced definition, it asserts the following:

For every real number $Y$ with $1 < Y$, and for every finite set $Q$ of natural numbers, if every $p \in Q$ is prime and satisfies $p \le Y$ as a real number, then

$$
\sum_{p \in Q} \frac{\log p}{p} \le \log Y,
$$

where $\log$ denotes the real logarithm and $p$ is coerced to a real number in the summand.

The proof is a direct appeal to the earlier theorem `PI.PrimeLogOverPWork.sum_log_div_prime_le`, whose stated type is exactly `PI.PrimeLogOverP`. Thus the current theorem is obtained by citing that result; no additional hypotheses, transformations, or auxiliary arguments are involved.
