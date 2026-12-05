---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/PrimeLogOverPWork.lean"
declarations: ["PI.PrimeLogOverPWork.E", "PI.PrimeLogOverPWork.vm4", "PI.PrimeLogOverPWork.vm8", "PI.PrimeLogOverPWork.vm16", "PI.PrimeLogOverPWork.vm9", "PI.PrimeLogOverPWork.vm27", "PI.PrimeLogOverPWork.vm25", "PI.PrimeLogOverPWork.term_ge", "PI.PrimeLogOverPWork.sum_primes_ge", "PI.PrimeLogOverPWork.S_le_large"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4c94bc98e5ed9301117aeb831ffd11bb04d3f43cf6ecc681e06732116c0a0e32", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 2, "verified": 10, "wrong": 0}
---

# Setting

The module is contained in the namespace `PI.PrimeLogOverPWork`. It opens `Finset`, `ArithmeticFunction`, and `Nat`. There are no ambient variables, assumptions, or universe parameters: all quantified variables are concrete natural numbers or real numbers, and all types occurring are concrete types such as `ℕ`, `ℝ`, and `Finset ℕ`, lying in `Type`.

The symbol `Λ` denotes `ArithmeticFunction.vonMangoldt`, applied to natural numbers. Thus `Λ d` is a real number for each `d : ℕ`. The symbol `S` is the function `PI.PrimeLogOverPWork.S` from the reference material, and `θ` denotes `Chebyshev.theta`. In sums, `Ioc 0 n` is the finite set of natural numbers `d` with `0 < d ≤ n`; writing “with `d.Prime`” restricts the sum to prime `d`.

Natural numbers are coerced to real numbers when they occur in real expressions. In particular, an expression `n / d` with both variables natural denotes natural-number division followed by coercion to `ℝ`; an expression written as `(n : ℝ) / d` denotes real division. Also `n !` denotes the natural factorial, coerced to `ℝ` when passed to `Real.log`.

The only definition in the module is `E`, and it is not marked noncomputable.

---

## D1. `PI.PrimeLogOverPWork.E`

`E` is defined to be the finite set of natural numbers

$$
E=\{4,8,16,9,27,25\}.
$$

It has no parameters and is a `Finset ℕ`. The elements are written in the source in the order $4,8,16,9,27,25$.

---

## D2. `PI.PrimeLogOverPWork.vm4`

The theorem states

$$
\Lambda(4)=\log 2.
$$

There are no hypotheses.

In the proof, $4$ is rewritten as $2^2$. Then the formula for the von Mangoldt function on a prime power is applied with base $2$ and exponent $2$, using that $2$ is prime. Finally the numerical expression is simplified.

---

## D3. `PI.PrimeLogOverPWork.vm8`

The theorem states

$$
\Lambda(8)=\log 2.
$$

There are no hypotheses.

The proof rewrites $8=2^3$, applies the prime-power formula for the von Mangoldt function with base $2$, and simplifies.

---

## D4. `PI.PrimeLogOverPWork.vm16`

The theorem states

$$
\Lambda(16)=\log 2.
$$

There are no hypotheses.

The proof rewrites $16=2^4$, applies the prime-power formula with base $2$, and simplifies.

---

## D5. `PI.PrimeLogOverPWork.vm9`

The theorem states

$$
\Lambda(9)=\log 3.
$$

There are no hypotheses.

The proof rewrites $9=3^2$, applies the prime-power formula for the von Mangoldt function with base $3$, using that $3$ is prime, and simplifies.

---

## D6. `PI.PrimeLogOverPWork.vm27`

The theorem states

$$
\Lambda(27)=\log 3.
$$

There are no hypotheses.

The proof rewrites $27=3^3$, applies the prime-power formula with base $3$, and simplifies.

---

## D7. `PI.PrimeLogOverPWork.vm25`

The theorem states

$$
\Lambda(25)=\log 5.
$$

There are no hypotheses.

The proof rewrites $25=5^2$, applies the prime-power formula with base $5$, using that $5$ is prime, and simplifies.

---

## D8. `PI.PrimeLogOverPWork.term_ge`

For all natural numbers $n,d$,

$$
\Lambda(d)\left(\frac{n}{d}-1\right)
\le
\Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N},
$$

where the first fraction is real division and the second is the natural-number quotient $n/d$, coerced to $\mathbb R$.

The proof uses the reference inequality

$$
\frac{n}{d}-1 \le \left(\frac{n}{d}\right)_{\mathbb N},
$$

namely `PI.PrimeLogOverPWork.div_sub_one_le`. Since `Λ d ≥ 0` by `vonMangoldt_nonneg`, multiplying that inequality by `Λ d` preserves it. This is the monotonicity of multiplication by a nonnegative real.

---

## D9. `PI.PrimeLogOverPWork.sum_E_ge`

For every natural number $n$,

$$
\log 2\left(\frac{7n}{16}-3\right)
+\log 3\left(\frac{4n}{27}-2\right)
+\log 5\left(\frac n{25}-1\right)
\le
\sum_{d\in E}\Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N}.
$$

Here again $n/d$ in the summand is natural-number division followed by coercion to $\mathbb R$.

The proof first uses a private auxiliary lemma,
`vonMangoldt_mul_div_sub_one_le_floor_div`. It says that for natural $n,d$ and real $c,x$, if $\Lambda(d)=c$ and $d=x$, then

$$
c\left(\frac{n}{x}-1\right)
\le
c\left(\frac{n}{d}\right)_{\mathbb N}.
$$

This auxiliary lemma follows directly from D8, `term_ge`, after substituting $c=\Lambda(d)$ and $x=d$.

Then the sum over $E$ is expanded in the order $4,8,16,9,27,25$. The values of the von Mangoldt function at these elements are replaced using D2–D7:

$$
\Lambda(4)=\Lambda(8)=\Lambda(16)=\log 2,\qquad
\Lambda(9)=\Lambda(27)=\log 3,\qquad
\Lambda(25)=\log 5.
$$

The auxiliary lemma is then applied six times, for $d=4,8,16$ with $c=\log 2$, for $d=9,27$ with $c=\log 3$, and for $d=25$ with $c=\log 5$. The left-hand sides add up to

$$
\log 2\left(n\left(\frac14+\frac18+\frac1{16}\right)-3\right)
+\log 3\left(n\left(\frac19+\frac1{27}\right)-2\right)
+\log 5\left(\frac n{25}-1\right),
$$

which simplifies to the left-hand side in the statement. Linear arithmetic finishes the proof.

---

## D10. `PI.PrimeLogOverPWork.sum_primes_ge`

For every natural number $n$,

$$
n\,S(n)-\theta(n)
\le
\sum_{\substack{0<d\le n\\ d\text{ prime}}}
\Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N}.
$$

Here $S$ is `PI.PrimeLogOverPWork.S`, $\theta(n)$ is `Chebyshev.theta n`, and the sum is over primes $d\le n$.

The proof first uses a private equality

$$
\theta(n)=\sum_{\substack{0<p\le n\\ p\text{ prime}}}\log p,
$$

proved directly from the definition of `Chebyshev.theta`. Then $S(n)$ is rewritten as

$$
S(n)=\sum_{\substack{0<p\le n\\ p\text{ prime}}}\frac{\log p}{p}.
$$

Multiplying by $n$ and subtracting the theta sum gives

$$
nS(n)-\theta(n)
=
\sum_{\substack{0<p\le n\\ p\text{ prime}}}
\left(n\frac{\log p}{p}-\log p\right).
$$

For each prime $p$ in the sum, the von Mangoldt value is $\Lambda(p)=\log p$. Applying D8, `term_ge`, with $d=p$ gives

$$
\log p\left(\frac{n}{p}-1\right)
\le
\log p\left(\frac{n}{p}\right)_{\mathbb N}.
$$

The summand on the left is equal to

$$
n\frac{\log p}{p}-\log p
=
\log p\left(\frac{n}{p}-1\right)
$$

by elementary algebra. Summing the inequalities over all primes $p\le n$ yields the desired result.

---

## D11. `PI.PrimeLogOverPWork.log_factorial_ge`

For every natural number $n$ with $27\le n$,

$$
nS(n)-\theta(n)
+
\left[
\log 2\left(\frac{7n}{16}-3\right)
+\log 3\left(\frac{4n}{27}-2\right)
+\log 5\left(\frac n{25}-1\right)
\right]
\le
\log(n!).
$$

Here $\log(n!)$ means the real logarithm of the natural factorial $n!$, coerced to $\mathbb R$.

The proof rewrites $\log(n!)$ using the reference identity `log_factorial_eq`:

$$
\log(n!)
=
\sum_{d\in Ioc(0,n)}
\Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N}.
$$

Let

$$
P=\{d\in Ioc(0,n): d\text{ is prime}\}.
$$

The proof shows that $P$ and $E$ are disjoint, because every element of $E$ is composite. It also shows that $P\cup E\subseteq Ioc(0,n)$; for the elements of $E$, this uses the hypothesis $27\le n$, which ensures in particular that $27\le n$ and hence all of $4,8,16,9,27,25$ are at most $n$.

The summand

$$
d\mapsto \Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N}
$$

is nonnegative, because $\Lambda(d)\ge 0$ and the cast of a natural number is nonnegative. Therefore the sum over the subset $P\cup E$ is at most the sum over all of $Ioc(0,n)$. Since $P$ and $E$ are disjoint, the sum over $P\cup E$ equals the sum over $P$ plus the sum over $E$.

Now D10, `sum_primes_ge`, gives

$$
nS(n)-\theta(n)\le \sum_{d\in P}\Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N},
$$

and D9, `sum_E_ge`, gives

$$
\log 2\left(\frac{7n}{16}-3\right)
+\log 3\left(\frac{4n}{27}-2\right)
+\log 5\left(\frac n{25}-1\right)
\le
\sum_{d\in E}\Lambda(d)\left(\frac{n}{d}\right)_{\mathbb N}.
$$

Adding these two inequalities and using the subset sum comparison above gives the desired bound by $\log(n!)$.

---

## D12. `PI.PrimeLogOverPWork.S_le_large`

For every natural number $n$ with $64\le n$,

$$
S(n)\le \log n.
$$

Here $\log n$ is the real logarithm of the coerced natural number $n$.

Before this theorem, the module proves a private lemma

$$
\theta(n)\le 2n\log 2
$$

for all natural $n$. That lemma is proved by rewriting the theta sum as the logarithm of the primorial of $n$, using the bound $\operatorname{primorial}(n)\le 4^n$, positivity of the primorial, and monotonicity of the real logarithm; then $\log(4^n)=2n\log 2$.

For D12, from $64\le n$ one gets $64\le n$ as a real inequality and $0<n$. The proof uses:

1. D11, `log_factorial_ge n`, since $64\le n$ implies $27\le n$;
2. the reference theorem `log_factorial_le n`, since $n\ge 1$;
3. the private theta bound $\theta(n)\le 2n\log 2$.

It then establishes several numerical estimates. First,

$$
\log 2<0.6931471808
\quad\text{and}\quad
0.6931471803<\log 2,
$$

using the Mathlib bounds `Real.log_two_lt_d9` and `Real.log_two_gt_d9`. Next, using the reference lemma `le_log_of_pow_le`,

$$
\frac{19}{12}\log 2\le \log 3
$$

because $2^{19}\le 3^{12}$, and

$$
\frac{51}{22}\log 2\le \log 5
$$

because $2^{51}\le 5^{22}$. Also

$$
\log 64=6\log 2.
$$

From the standard inequality $\log(n/64)\le n/64-1$, applied with $n/64>0$, the proof obtains

$$
\log n\le \frac n{64}-1+6\log 2.
$$

It also records

$$
n\log 2\le n\cdot 0.6931471808.
$$

The inequalities for $\log 3$ and $\log 5$ are multiplied by the nonnegative factors

$$
\frac{4n}{27}-2
\quad\text{and}\quad
\frac n{25}-1,
$$

which are nonnegative for $n\ge 64$. Combining these estimates with D11, the reference upper bound for $\log(n!)$, and the theta bound, linear arithmetic yields

$$
n\,S(n)\le n\log n.
$$

Since $n>0$, division by $n$ gives

$$
S(n)\le \log n.
$$

This proves the theorem.
