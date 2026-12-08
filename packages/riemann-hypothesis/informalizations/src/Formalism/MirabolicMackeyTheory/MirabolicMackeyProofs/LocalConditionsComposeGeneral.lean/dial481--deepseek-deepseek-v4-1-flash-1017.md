---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/LocalConditionsComposeGeneral.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.chebyshev_theta_log_four"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "928bfd6cf2b64aa05e9e7e67e79715fd69c6567cdd70d07642fefc9611504474", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is inside the namespace `Formalism.EigenvalueLevelCeiling`. It opens `Module`, `NumberField`, `IsDedekindDomain`, and inside the namespace it opens `Formalism.DivisionValues`. There are no ambient variables or module-level assumptions.

The only declaration is a theorem, not a definition, structure, class, or instance. Its statement is a closed proposition in `Prop`. The types appearing are `ℝ`, `ℕ`, `Finset ℕ`, and `Prop`; there are no universe-polymorphic type parameters. The relevant notation is the natural logarithm `Real.log`, coercion of a natural number to a real, finite sums over `Finset ℕ`, and floor notation in the proof. The proof uses classical logic.

## D1. `Formalism.EigenvalueLevelCeiling.chebyshev_theta_log_four`

The theorem has no explicit parameters. Its statement is the proposition `Formalism.EigenvalueLevelCeiling.ThetaLog4`, which expands to the following.

For every real number $Y$ with $0 \le Y$, and for every finite set $Q$ of natural numbers, if every $p \in Q$ satisfies that $p$ is prime and $(p : \mathbb{R}) \le Y$, then

$$
\sum_{p \in Q} \log(p) \le \log(4)\,Y,
$$

where $\log$ is the real natural logarithm and $p$ is coerced from $\mathbb{N}$ to $\mathbb{R}$ inside the logarithm.

Proof description:

1. The proof introduces $Y$, its nonnegativity hypothesis $0 \le Y$, the finite set $Q$, and the hypothesis that every element of $Q$ is prime and at most $Y$.
2. It uses transitivity of $\le$. It will prove
   

$$
\sum_{p\in Q}\log(p) \le \operatorname{Chebyshev.theta}(Y),
$$

   and then combine this with the Chebyshev bound
   `Chebyshev.theta_le_log4_mul_x`, applied to $Y$ and $0 \le Y$, which gives
   

$$
\operatorname{Chebyshev.theta}(Y) \le \log(4)\,Y.
$$

3. It unfolds `Chebyshev.theta`. In this unfolded form, the Chebyshev theta sum is the sum of $\log(p)$ over natural primes $p$ with $0 < p$ and $p \le \lfloor Y \rfloor$.
4. For $p \in Q$, the hypothesis gives that $p$ is prime and $(p : \mathbb{R}) \le Y$. Primality gives $0 < p$, and the inequality $(p : \mathbb{R}) \le Y$ is converted using the floor to $p \le \lfloor Y \rfloor$. Hence every element of $Q$ belongs to the index set of the unfolded Chebyshev theta sum.
5. For any natural number $p$, the term $\log(p)$ is nonnegative by `Real.log_natCast_nonneg`. Therefore all extra terms in the Chebyshev theta sum, beyond those indexed by $Q$, are nonnegative.
6. The finite-sum comparison lemma `Finset.sum_le_sum_of_subset_of_nonneg` then gives
   

$$
\sum_{p\in Q}\log(p) \le \operatorname{Chebyshev.theta}(Y).
$$

7. Combining this inequality with the Chebyshev bound yields the desired conclusion.
