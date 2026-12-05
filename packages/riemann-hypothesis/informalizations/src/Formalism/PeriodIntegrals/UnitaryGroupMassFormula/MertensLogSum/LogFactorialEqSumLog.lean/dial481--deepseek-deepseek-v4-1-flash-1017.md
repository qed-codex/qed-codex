---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/LogFactorialEqSumLog.lean"
declarations: ["PI.PrimeLogOverPWork.log_factorial_le", "PI.PrimeLogOverPWork.div_sub_one_le", "PI.PrimeLogOverPWork.log_le_of_pow_le", "PI.PrimeLogOverPWork.le_log_of_pow_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9ef9a5555fd1c4b1ff6f7119e45810dce342148cea9b9ed1e377c7605d12ca3f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 1, "verified": 4, "wrong": 3}
---

# Setting

The module is in the namespace `PI.PrimeLogOverPWork`. It opens `Finset`, `ArithmeticFunction`, and `Nat`.

All numeric parameters occurring below are natural numbers, and all real-valued expressions use the real numbers $\mathbb{R}$. Both $\mathbb{N}$ and $\mathbb{R}$ lie in `Type`, not in a higher universe. There are no ambient variables, no global hypotheses, and no universe-polymorphic declarations.

The finite-set notation `Ioc 0 n` denotes the set of natural numbers $k$ with $0<k\le n$. The symbol $\Lambda$ denotes the von Mangoldt function from `ArithmeticFunction`, used as a real-valued function. The real logarithm is denoted by $\log$. In expressions involving natural division such as $n/d$, the quotient is the natural-number quotient unless explicitly written as a real quotient.

The only noncomputable declaration is `PI.PrimeLogOverPWork.S`; the remaining declarations are theorems.

---

## D1. `PI.PrimeLogOverPWork.S`

This is a noncomputable definition with one explicit parameter $n:\mathbb{N}$. It defines

$$
S(n)=\sum_{\substack{p\in\mathbb{N}\\ 0<p\le n\\ p\text{ prime}}}
\frac{\log(p)}{p},
$$

where $p$ is cast to $\mathbb{R}$ in both the logarithm and the denominator. Equivalently, the sum is over all primes $p$ with $p\le n$, since primes are positive. The value $S(n)$ is a real number. For $n=0$, the sum is empty and equals $0$.

---

## D2. `PI.PrimeLogOverPWork.S_mono`

Let $m,n:\mathbb{N}$, with $m,n$ implicit, and let $h:m\le n$ be an explicit hypothesis. The theorem states:

$$
S(m)\le S(n).
$$

Proof: unfold the definition of $S$. Use `Finset.sum_le_sum_of_subset_of_nonneg`. The index set for $S(m)$ is contained in the index set for $S(n)$, because any prime $p$ with $0<p\le m$ also satisfies $0<p\le n$. For the nonnegativity condition, if $0<p\le n$ and $p$ is prime, then $p>0$, so $\log(p)\ge 0$ and $p\ge 0$; hence each summand $\log(p)/p$ is nonnegative. These two facts give the claimed inequality.

---

## D3. `PI.PrimeLogOverPWork.log_factorial_eq_sum_log`

For every explicit $n:\mathbb{N}$,

$$
\log(n!)=\sum_{k\in \operatorname{Ioc}(0,n)}\log(k),
$$

where $n!$ is the natural factorial cast to $\mathbb{R}$, and the sum is over natural $k$ with $0<k\le n$.

Proof: proceed by induction on $n$. The base case $n=0$ is immediate because both sides are empty/zero. For the successor step, split the sum over $\operatorname{Ioc}(0,n+1)$ into the sum over $\operatorname{Ioc}(0,n)$ plus the final term $\log(n+1)$, using `Finset.sum_Ioc_succ_top`. Then rewrite $(n+1)!= (n+1)\,n!$, cast to $\mathbb{R}$, and use the logarithm product formula $\log((n+1)n!)=\log(n+1)+\log(n!)$, justified by positivity and the nonzero factorial. Apply the induction hypothesis to $\log(n!)$, and the resulting real identity is closed by ring simplification.

---

## D4. `PI.PrimeLogOverPWork.log_factorial_eq`

For every explicit $n:\mathbb{N}$,

$$
\log(n!)=\sum_{d\in \operatorname{Ioc}(0,n)}
\Lambda(d)\cdot \left(\frac{n}{d}\right),
$$

where $\Lambda$ is the von Mangoldt function and $n/d$ is the natural-number quotient, cast to $\mathbb{R}$.

Proof: start from D3, `PI.PrimeLogOverPWork.log_factorial_eq_sum_log`. For each $k\in\operatorname{Ioc}(0,n)$, rewrite $\log(k)$ as $\sum_{d\mid k}\Lambda(d)$ using the identity `vonMangoldt_sum` in reverse. This gives a double sum over pairs $(k,d)$ with $0<k\le n$ and $d\mid k$. Interchange the order of summation using `Finset.sum_comm'`; the relevant index equivalence is that $d$ is a divisor of $k$ with $0<k\le n$ if and only if $0<d\le n$, $0<k\le n$, and $d\mid k$. For a fixed $d\in\operatorname{Ioc}(0,n)$, the summand $\Lambda(d)$ is constant in $k$, so the inner sum equals $\Lambda(d)$ times the number of $k\in\operatorname{Ioc}(0,n)$ divisible by $d$. By `Nat.Ioc_filter_dvd_card_eq_div`, that number is the natural quotient $n/d$. Converting the repeated sum to multiplication gives the stated formula.

---

## D5. `PI.PrimeLogOverPWork.log_factorial_le`

Let $n:\mathbb{N}$ and let $h_n:1\le n$ be explicit. The theorem states:

$$
\log(n!)\le n\log n-n+1+\frac{\log n}{2},
$$

where all occurrences of $n$ in the real expression are casts of the natural number $n$ to $\mathbb{R}$.

Proof: write $n=k+1$. Use the antitonicity of the shifted Stirling sequence, via `Stirling.stirlingSeq'_antitone`, to get

$$
\operatorname{stirlingSeq}(k+1)\le \operatorname{stirlingSeq}(1).
$$

The left side is positive by `Stirling.stirlingSeq'_pos`, so applying `Real.log_le_log` gives a logarithmic inequality. Expand the logarithm of the Stirling sequence using `Stirling.log_stirlingSeq_formula`, and expand the value at $1$ using `Stirling.stirlingSeq_one`. Simplify the resulting logarithms using `Real.log_div`, `Real.log_exp`, `Real.log_sqrt`, and `Real.log_mul`, with positivity of $k+1$ where needed. After casting and linear arithmetic, the resulting inequality is exactly

$$
\log((k+1)!)\le (k+1)\log(k+1)-(k+1)+1+\frac{\log(k+1)}{2}.
$$

This is the desired statement.

---

## D6. `PI.PrimeLogOverPWork.div_sub_one_le`

For all explicit $n,d:\mathbb{N}$,

$$
\frac{n}{d}-1\le \left(\frac{n}{d}\right)_{\mathbb{N}},
$$

more precisely,

$$
(n:\mathbb{R})/d-1\le \left(\left(n/d\right)_{\mathbb{N}}:\mathbb{R}\right).
$$

Here the left quotient is real division by the cast of $d$, while the right quotient is natural-number division cast to $\mathbb{R}$. With Lean’s totalized division conventions, when $d=0$ both divisions are zero and the inequality is true.

Proof: split into the cases $d=0$ and $d>0$. If $d=0$, the statement is immediate by simplification. If $d>0$, let $q=n/d$ and $r=n\bmod d$. The identity `Nat.div_add_mod` gives

$$
n=dq+r.
$$

Also `Nat.mod_lt` gives $r<d$, hence $r\le d$. Rewriting the desired inequality using positivity of $d$, it is enough to show

$$
n\le (q+1)d.
$$

But $n=dq+r\le dq+d=(q+1)d$. Linear arithmetic finishes.

---

## D7. `PI.PrimeLogOverPWork.log_le_of_pow_le`

Let $p,a,b:\mathbb{N}$, and let $h_p:0<p$, $h_b:0<b$, and $h:p^b\le 2^a$ be explicit hypotheses. The theorem states:

$$
\log(p)\le \frac{a}{b}\log 2,
$$

where $p,a,b$ are cast to $\mathbb{R}$ in the real expression.

Proof: cast the inequality $p^b\le 2^a$ to $\mathbb{R}$. The left side $p^b$ is positive because $p>0$. Apply `Real.log_le_log` to obtain

$$
\log(p^b)\le \log(2^a).
$$

Rewrite both sides using `Real.log_pow`, giving

$$
b\log p\le a\log 2.
$$

Since $b>0$ in $\mathbb{R}$, divide by $b$. This gives

$$
\log p\le \frac{a\log 2}{b}=\frac{a}{b}\log 2.
$$

The final equality of expressions is handled by `div_mul_eq_mul_div` and linear arithmetic.

---

## D8. `PI.PrimeLogOverPWork.le_log_of_pow_le`

Let $p,a,b:\mathbb{N}$, and let $h_b:0<b$ and $h:2^a\le p^b$ be explicit hypotheses. The theorem states:

$$
\frac{a}{b}\log 2\le \log(p),
$$

where $p,a,b$ are cast to $\mathbb{R}$ in the real expression.

Proof: first derive $p>0$. If $p=0$, then $p^b=0$ because $b>0$, while $2^a\ge 1$, contradicting $2^a\le p^b$. Thus $p>0$. Cast $2^a\le p^b$ to $\mathbb{R}$. Apply `Real.log_le_log`, using positivity of $2^a$, to get

$$
\log(2^a)\le \log(p^b).
$$

Rewrite both sides using `Real.log_pow`, giving

$$
a\log 2\le b\log p.
$$

Since $b>0$ in $\mathbb{R}$, divide by $b$ to obtain

$$
\frac{a}{b}\log 2\le \log p.
$$

The final rearrangement is closed by `div_mul_eq_mul_div`, `div_le_iff₀`, and linear arithmetic.
