---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/APLogDensity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\Lambda$ be the von Mangoldt function and let $\varphi$ be Euler’s totient. For a positive modulus $q$ and a residue class $a$ modulo $q$, define the residue-class von Mangoldt weight by

$$
\Lambda_a(n)=
\begin{cases}
\Lambda(n), & n\equiv a \pmod q,\\
0, & n\not\equiv a \pmod q.
\end{cases}
$$

The term $n=0$ is always zero. Write $D_a(s)=\sum_{n\ge1}\Lambda_a(n)n^{-s}$ for its Dirichlet series. When $a$ is a unit modulo $q$, $D_a(s)$ has a simple pole at $s=1$ with residue $1/\varphi(q)$. Let $A_a(s)$ denote the regularized residue-class $L$-function, obtained from $D_a(s)$ by removing this principal pole; for nonunit classes the same auxiliary function has no principal pole. The imported residue-class $L$-function theory gives that $A_a$ is continuous on the closed half-plane $\operatorname{Re}s\ge1$.

The central result is that the primes congruent to a unit class modulo $N$ have logarithmic density $1/\varphi(N)$. The proof reduces the von Mangoldt sum in that class to its prime part and its non-prime part, shows that the non-prime part contributes nothing in the limit, and identifies the residue of the remaining principal pole.

<!-- lean: Formalism.HF.P.apld_tsum_residueClass_eq -->
**Lemma 1 (Residue-class von Mangoldt series).** Let $q\ge1$, let $a$ be a unit modulo $q$, and let $x>1$. Then

$$
\sum_{n\ge1}\frac{\Lambda_a(n)}{n^x}
=
\operatorname{Re}A_a(x)+\frac{1}{\varphi(q)(x-1)}.
$$

*Proof.* Since $x>1$, the Dirichlet series converges and equals the value at the real point $x$ of the residue-class $L$-series. The unit hypothesis ensures that the principal pole at $s=1$ has residue $1/\varphi(q)$. Subtracting this pole gives $A_a(x)$, so adding the pole back and taking real parts gives the displayed identity. The nonzero modulus makes $\varphi(q)\neq0$, so the coefficient is defined. $\square$

<!-- lean: Formalism.HF.P.apld_summable -->
**Lemma 2 (Summability).** Let $q\ge1$, let $a$ be any residue class modulo $q$, and let $x>1$. Then

$$
\sum_{n\ge1}\frac{\Lambda_a(n)}{n^x}
$$

is summable.

*Proof.* The absolute abscissa of convergence of the residue-class von Mangoldt series is at most $1$. Since $x>1$, the real point $x$ lies strictly to the right of this abscissa, so the series converges. No unit assumption on $a$ is needed. $\square$

<!-- lean: Formalism.HF.P.residue_class_l_function_tendsto -->
**Lemma 3 (Vanishing of the regular part at $1$).** Let $q\ge1$ and let $a$ be any residue class modulo $q$. Then

$$
\lim_{x\to1^+}(x-1)\operatorname{Re}A_a(x)=0.
$$

*Proof.* The auxiliary function $A_a$ is continuous on $\operatorname{Re}s\ge1$, so $\operatorname{Re}A_a(x)$ has a finite limit as $x\to1^+$. Since $x-1\to0$, the product tends to $0$. The nonzero modulus is the ambient hypothesis; no unit condition on $a$ is used. $\square$

<!-- lean: Formalism.HF.P.apld_nonprime_nonneg -->
**Lemma 4 (Nonnegativity of the non-prime part).** Let $q\ge1$, let $a$ be any residue class modulo $q$, let $x\in\mathbb R$, and let $n\in\mathbb N$. Then

$$
0\le \frac{\mathbf 1_{n\text{ not prime}}\,\Lambda_a(n)}{n^x}.
$$

*Proof.* If $n$ is prime, the numerator is $0$. Otherwise $\Lambda_a(n)\ge0$ because $\Lambda(n)\ge0$ and the residue-class condition only multiplies by $0$ or $1$; also $n^x\ge0$. The case $n=0$ has zero numerator. No hypothesis on $x$ is needed. $\square$

<!-- lean: Formalism.HF.P.apld_nonprime_le -->
**Lemma 5 (Comparison of non-prime parts).** Let $q\ge1$, let $a$ be any residue class modulo $q$, let $x\ge1$, and let $n\in\mathbb N$. Then

$$
\frac{\mathbf 1_{n\text{ not prime}}\,\Lambda_a(n)}{n^x}
\le
\frac{\mathbf 1_{n\text{ not prime}}\,\Lambda_a(n)}{n}.
$$

*Proof.* If $n$ is prime, both sides are $0$. If $n=0$, both sides are $0$. If $n\ge1$ is not prime, then $n^x\ge n$ because $x\ge1$, and $\Lambda_a(n)\ge0$; dividing a nonnegative numerator by the larger positive denominator gives the inequality. Thus $x\ge1$ is used precisely in the estimate $n^x\ge n$. $\square$

<!-- lean: Formalism.HF.P.apld_prime_part_eq -->
**Lemma 6 (Prime part as an indicator).** Let $q\ge1$, let $a$ be any residue class modulo $q$, let $x\in\mathbb R$, and let $n\in\mathbb N$. Then

$$
\frac{\mathbf 1_{n\text{ prime}}\,\Lambda_a(n)}{n^x}
=
\mathbf 1_{S_a}(n)\frac{\log n}{n^x},
$$

where

$$
S_a=\{p\in\mathbb N: p\text{ is prime and }p\equiv a\pmod q\}.
$$

*Proof.* If $n$ is prime, then $\Lambda(n)=\log n$, and $\Lambda_a(n)$ equals $\log n$ exactly when $n\equiv a\pmod q$, and $0$ otherwise. If $n$ is not prime, the left side is $0$, while $n\notin S_a$, so the right side is also $0$. $\square$

<!-- lean: Formalism.HF.apLogDensity -->
**Theorem (Logarithmic density of primes in a residue class).** Let $N\ge1$, let $a$ be a unit modulo $N$, and let

$$
S_a=\{p\in\mathbb N: p\text{ is prime and }p\equiv a\pmod N\}.
$$

Then the set $S_a$ has logarithmic density $1/\varphi(N)$. In the analytic form used by the development,

$$
\lim_{x\to1^+}(x-1)\sum_{p\in S_a}\frac{\log p}{p^x}
=
\frac{1}{\varphi(N)}.
$$

*Proof.* For $x>1$, split the residue-class von Mangoldt term into its prime and non-prime parts:

$$
P_x(n)=\frac{\mathbf 1_{n\text{ prime}}\,\Lambda_a(n)}{n^x},
\qquad
Q_x(n)=\frac{\mathbf 1_{n\text{ not prime}}\,\Lambda_a(n)}{n^x}.
$$

Then

$$
\frac{\Lambda_a(n)}{n^x}=P_x(n)+Q_x(n).
$$

By Lemma 6,

$$
\sum_{n\ge1}P_x(n)
=
\sum_{p\in S_a}\frac{\log p}{p^x}.
$$

By Lemma 2 the full series $\sum_n\Lambda_a(n)/n^x$ converges. Since both $P_x$ and $Q_x$ are nonnegative and bounded termwise by the full term, the series of $P_x$ and of $Q_x$ also converge, and the sum splits:

$$
\sum_{n\ge1}\frac{\Lambda_a(n)}{n^x}
=
\sum_{n\ge1}P_x(n)+\sum_{n\ge1}Q_x(n).
$$

Lemma 1, applied to the unit class $a$, gives

$$
\sum_{n\ge1}\frac{\Lambda_a(n)}{n^x}
=
\operatorname{Re}A_a(x)+\frac{1}{\varphi(N)(x-1)}.
$$

Hence

$$
(x-1)\sum_{n\ge1}P_x(n)
=
(x-1)\operatorname{Re}A_a(x)
+\frac{1}{\varphi(N)}
-(x-1)\sum_{n\ge1}Q_x(n).
$$

Now let $x\to1^+$. The first term tends to $0$ by Lemma 3. For the third term, Lemma 4 gives $Q_x(n)\ge0$, and Lemma 5 gives $Q_x(n)\le Q_1(n)$ for all $x\ge1$. The series $\sum_n Q_1(n)$ converges: it is the non-prime part of the von Mangoldt series, supported on prime powers with exponent at least $2$. Therefore

$$
0\le (x-1)\sum_n Q_x(n)\le (x-1)\sum_n Q_1(n)\to0,
$$

so the third term also tends to $0$. Thus

$$
(x-1)\sum_{n\ge1}P_x(n)\longrightarrow \frac{1}{\varphi(N)}.
$$

Using the identification of $\sum_n P_x(n)$ with $\sum_{p\in S_a}\log p/p^x$, this is exactly

$$
(x-1)\sum_{p\in S_a}\frac{\log p}{p^x}\longrightarrow \frac{1}{\varphi(N)}.
$$

The unit hypothesis on $a$ is used precisely in Lemma 1 to identify the residue of the principal pole as $1/\varphi(N)$. The nonzero modulus ensures $\varphi(N)\neq0$, so $1/\varphi(N)$ is defined. This proves the logarithmic-density assertion. $\square$
