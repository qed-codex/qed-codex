---
module: "src/Formalism/PeriodIntegrals/PrimeSums.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module states three numerical upper-bound propositions concerning finite sums over prime numbers weighted by the natural logarithm: a bound on the reciprocal-weighted prime logarithm sum \(\sum (\log p)/p\) up to a threshold greater than \(1\), a bound on the prime logarithm sum \(\sum \log q\) up to a threshold greater than \(1\) with constant \(1.02\), and a tail bound on \(\sum (\log r)/r^2\) over primes strictly above a positive threshold with constant \(2.04\). Crucially, the module **only states these three mathematical propositions**. It contains **no proofs** and no implications between the three statements.

## Notation and Background

We recall every notion and symbol used in the three definitions:

- Let \(\mathbb{N} = \{0, 1, 2, \ldots\}\) denote the set of natural numbers and \(\mathbb{R}\) the field of real numbers.
- Each natural number \(n \in \mathbb{N}\) embeds canonically into \(\mathbb{R}\) via the standard coercion, which we write with the same notation \(n\) when viewed as a real number.
- A natural number \(m \in \mathbb{N}\) is called *prime* if \(m \ge 2\) and its only natural-number divisors \(d \in \mathbb{N}\) are \(d = 1\) and \(d = m\). In particular, every prime \(m\) satisfies \(m \ge 2 > 1\) when viewed in \(\mathbb{R}\).
- Given a finite subset \(F \subseteq \mathbb{N}\) and a function \(g : \mathbb{N} \to \mathbb{R}\), the finite sum \(\sum_{k \in F} g(k)\) denotes the sum of \(g(k)\) over all elements \(k \in F\). By convention, when \(F = \varnothing\), the empty sum equals \(0\).
- Denote by \(\log : \mathbb{R} \to \mathbb{R}\) the natural logarithm. On the positive half-line \((0, \infty)\), \(\log\) agrees with the usual natural logarithm: it is strictly increasing with \(\log 1 = 0\), so \(\log t > 0\) for every real number \(t > 1\). (In all three statements below, \(\log\) is evaluated only at real numbers strictly greater than \(1\): either at a threshold greater than \(1\) or at a prime number, which is at least \(2\).)
- Real division \(u / v\) and squaring \(v^2\) are the standard operations in \(\mathbb{R}\). In all three statements below, every denominator is strictly positive (either a prime, the square of a prime, or a strictly positive real cutoff), so no division by zero occurs.
- The decimal constants appearing in the statements represent the exact rational real numbers \(1.02 = \frac{102}{100} = \frac{51}{50}\) and \(2.04 = \frac{204}{100} = \frac{51}{25} = 2 \cdot 1.02\).
- Each definition below names a mathematical proposition without asserting or proving that it holds.

Each of the three definitions below is quantified over its own real threshold, its own finite set of natural numbers, and its own prime summation index; there is no dependence between the variables of separate definitions.

<!-- lean: PI.PrimeLogOverP -->
**Definition 1 (Logarithmic prime reciprocal sum bound).** Define the proposition expressing the following statement:

> For every real number \(Y\) with \(1 < Y\) and every finite set \(Q \subseteq \mathbb{N}\) such that every \(p \in Q\) is prime and satisfies \(p \le Y\) (as a real number),
> \[
> \sum_{p \in Q} \frac{\log p}{p} \le \log Y.
> \]

*Status and remarks.* This declaration is a **stated proposition only**; it is **not proved** in this module. Note the exact hypotheses: the threshold condition is strict (\(1 < Y\)), while the upper bound on each prime is non-strict (\(p \le Y\)). Because every summand \(\frac{\log p}{p}\) is strictly positive for prime \(p \ge 2\), quantifying over all finite subsets \(Q\) of primes at most \(Y\) is logically equivalent to stating the same bound when \(Q\) is the full finite set of all primes \(p \le Y\). When \(Q = \varnothing\) (which is forced whenever \(1 < Y < 2\), since every prime satisfies \(p \ge 2\)), the sum is \(0\), and the inequality holds because \(1 < Y\) implies \(\log Y > 0\).

<!-- lean: PI.ThetaBound -->
**Definition 2 (Linear upper bound on the prime logarithm sum).** Define the proposition expressing the following statement:

> For every real number \(Z\) with \(1 < Z\) and every finite set \(R \subseteq \mathbb{N}\) such that every \(q \in R\) is prime and satisfies \(q \le Z\) (as a real number),
> \[
> \sum_{q \in R} \log q \le 1.02\, Z.
> \]

*Status and remarks.* This declaration is a **stated proposition only**; it is **not proved** in this module. The threshold condition is strict (\(1 < Z\)), the upper bound on each prime is non-strict (\(q \le Z\)), and the constant is the exact rational number \(1.02 = \frac{51}{50}\). Because \(\log q > 0\) for every prime \(q \ge 2\), quantifying over all finite subsets \(R\) of primes at most \(Z\) is logically equivalent to bounding Chebyshev's first function \(\sum_{q \le Z,\, q\text{ prime}} \log q\) by \(1.02\, Z\). When \(R = \varnothing\) (in particular whenever \(1 < Z < 2\)), the sum is \(0 \le 1.02\, Z\) since \(Z > 1 > 0\).

<!-- lean: PI.PrimeLogOverPSqTail -->
**Definition 3 (Tail bound for the prime logarithm-over-square sum).** Define the proposition expressing the following statement:

> For every real number \(X\) with \(0 < X\) and every finite set \(S \subseteq \mathbb{N}\) such that every \(r \in S\) is prime and satisfies \(X < r\) (as a real number),
> \[
> \sum_{r \in S} \frac{\log r}{r^2} \le \frac{2.04}{X}.
> \]

*Status and remarks.* This declaration is a **stated proposition only**; it is **not proved** in this module. Unlike Definitions 1 and 2, the threshold hypothesis here requires only positivity (\(0 < X\), so values \(0 < X \le 1\) are allowed), while the comparison with each prime is strict (\(X < r\)). The constant is the exact rational number \(2.04 = \frac{51}{25} = 2 \cdot 1.02\). Every prime \(r \in S\) satisfies \(r \ge 2\), so \(\log r > 0\) and \(r^2 \ge 4 > 0\); hence every summand is strictly positive, and quantifying over all finite sets \(S\) of primes strictly greater than \(X\) expresses the uniform finite-subsum form of the tail bound \(\sum_{r > X,\, r\text{ prime}} \frac{\log r}{r^2} \le \frac{2.04}{X}\). When \(S = \varnothing\), the sum is \(0 \le \frac{2.04}{X}\) since \(X > 0\). (No derivation of Definition 3 from Definition 2 is given in this module.)
