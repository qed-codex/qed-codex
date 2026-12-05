---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/PrimeLogarithmTail/SumLogDivSqLeDiv.lean"
declarations: ["PI.TailWork.log_three_le", "PI.TailWork.log_five_le", "PI.TailWork.small_split", "PI.TailWork.sum_log_div_sq_le_div"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2b5386c5d4bd51b382fb528bb6511fea73b32f05b6e711eadfa38bf5750ea0eb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in the namespace `PI.TailWork` and opens `Finset`. There are no ambient variables, no definitions, structures, or classes, and no noncomputable declarations. All listed declarations are theorems. All types are concrete: natural numbers, real numbers, and finite sets of natural numbers, so they live in `Type` rather than in universe variables. Finite sums are written with `Finset` notation $\sum_{p\in Q}$. The function `Real.log` denotes the real natural logarithm. Numerals and natural numbers are coerced to real numbers where they occur inside logarithms, denominators, and inequalities. The constants $1.11$, $1.62$, $2.04$, and $7$ are real numerals in the inequalities. The proofs use classical reasoning in the finite-set arguments.

D1. `PI.TailWork.log_three_le`

The theorem states

$$
\log 3 \le 1.11,
$$

where $\log$ is `Real.log` and $3$ is viewed as a real number.

The proof first rewrites the desired inequality using `Real.log_le_iff_le_exp`, reducing it to

$$
3 \le \exp(1.11).
$$

It writes $\exp(1.11)=\exp(1)\exp(0.11)$ using the addition formula for `Real.exp`. It then uses the decimal lower bound `Real.exp_one_gt_d9` for $\exp(1)$ and the inequality `Real.add_one_le_exp` at $0.11$, which gives

$$
1.11 \le \exp(0.11).
$$

Multiplying the two nonnegative lower bounds gives a lower bound for $\exp(1)\exp(0.11)$, and linear arithmetic finishes the proof.

D2. `PI.TailWork.log_five_le`

The theorem states

$$
\log 5 \le 1.62.
$$

The proof sets up two logarithm identities. First, from $25=5^2$ it obtains

$$
\log 25 = 2\log 5.
$$

Second, from $24=2^3\cdot 3$ it obtains

$$
\log 24 = 3\log 2+\log 3.
$$

It then proves

$$
\log 25-\log 24 \le \frac{25}{24}-1
$$

by rewriting the left side as $\log(25/24)$ and applying `Real.log_le_sub_one_of_pos` to the positive number $25/24$. Combining these identities with the upper bound `Real.log_two_lt_d9` for $\log 2$ and with D1, namely $\log 3\le 1.11$, linear arithmetic gives $\log 5\le 1.62$.

D3. `PI.TailWork.small_split`

For every natural number $a$, every finite set $Q\subseteq\mathbb N$, and every hypothesis

$$
\forall p\in Q,\quad p \text{ is prime and } a<p,
$$

the theorem states

$$
\sum_{p\in Q}\frac{\log p}{p^2}
\le
\sum_{\substack{p\in\{2,3,5\}\\ a<p}}\frac{\log p}{p^2}
+\frac{2.04}{7}.
$$

Here the summands are real-valued, with $p$ coerced to $\mathbb R$.

The proof splits the sum over $Q$ according to whether $p$ belongs to the finite set $\{2,3,5\}$. The part with $p\in\{2,3,5\}$ is bounded by the displayed sum over all elements of $\{2,3,5\}$ that are greater than $a$, using `Finset.sum_le_sum_of_subset_of_nonneg`; the subset condition follows from the hypothesis on $Q$, and the omitted summands are nonnegative because $\log p\ge 0$ for natural $p$. For the complementary part, every $p\in Q$ that is not in $\{2,3,5\}$ is prime and hence at least $7$. Therefore `tail_odd` applies with parameter $k=3$ to this filtered set, giving the bound

$$
\sum_{p\in Q,\ p\notin\{2,3,5\}}\frac{\log p}{p^2}
\le \frac{2.04}{2\cdot 3+1}
=\frac{2.04}{7}.
$$

Adding the two estimates proves the theorem.

D4. `PI.TailWork.sum_log_div_sq_le_div`

For every real number $X$, every hypothesis $0<X$, every finite set $Q\subseteq\mathbb N$, and every hypothesis

$$
\forall p\in Q,\quad p \text{ is prime and } X<p,
$$

the theorem states

$$
\sum_{p\in Q}\frac{\log p}{p^2}
\le \frac{2.04}{X}.
$$

Again $p$ is coerced to $\mathbb R$ in the summand.

The proof lets $m$ be the natural floor of $X$, so $m\le X<m+1$. From $X<p$ for $p\in Q$, it obtains $m<p$ for every $p\in Q$. It then splits into two cases.

If $X<5$, then $m<5$. Applying D3 with parameter $a=m$ gives

$$
\sum_{p\in Q}\frac{\log p}{p^2}
\le
\sum_{\substack{p\in\{2,3,5\}\\ m<p}}\frac{\log p}{p^2}
+\frac{2.04}{7}.
$$

The proof uses an auxiliary private lemma, not listed among the declarations above, which states that for every natural $a<5$,

$$
\sum_{\substack{p\in\{2,3,5\}\\ a<p}}\frac{\log p}{p^2}
+\frac{2.04}{7}
\le \frac{2.04}{a+1}.
$$

That auxiliary lemma is proved by using `Real.log_two_lt_d9`, D1, and D2, then checking the finitely many cases $a=0,1,2,3,4$. Since $X<m+1$, one has

$$
\frac{1}{m+1}\le \frac1X,
$$

hence

$$
\frac{2.04}{m+1}\le \frac{2.04}{X}.
$$

Combining these inequalities gives the desired bound in this case.

If $5\le X$, then $m\ge 5$. Put

$$
k=\frac{m+1}{2}
$$

using natural-number division. Then $3\le k$. For every $p\in Q$, the hypotheses give that $p$ is prime and $m<p$. Since $m\ge 5$, $p\neq 2$, and primality forces $p$ to be odd. With $k=(m+1)/2$, this implies

$$
2k+1\le p.
$$

Thus `tail_odd` applies with parameter $k$ to the whole set $Q$, yielding

$$
\sum_{p\in Q}\frac{\log p}{p^2}
\le \frac{2.04}{2k+1}.
$$

Also $X<m+1\le 2k+1$, so

$$
\frac{1}{2k+1}\le \frac1X.
$$

Therefore

$$
\frac{2.04}{2k+1}\le \frac{2.04}{X},
$$

which completes the proof in the second case.
