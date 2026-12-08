---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/APLogDensity.lean"
declarations: ["Formalism.HF.apLogDensity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2b014751bffcc916b703e96bf036ec086c377a034ff990a588a1920f611263db", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 1, "wrong": 6}
---

# Setting

The module is a noncomputable section. Declarations D1–D6 are in the namespace `Formalism.HF.P`; D7 is in the namespace `Formalism.HF`.

For D1–D6, $q$ is an implicit natural number with the typeclass assumption `[NeZero q]`, i.e. $q\neq 0$, and $a$ is an element of $\mathbb Z/q\mathbb Z$. Individual declarations make $a$ implicit or explicit as noted below. All types occurring are concrete: $\mathbb N$, $\mathbb R$, $\mathbb C$, and $\mathbb Z/q\mathbb Z$; there are no universe-polymorphic type variables.

Write

$$
R_a(n):=\texttt{residueClass a n}
$$

for the real-valued von Mangoldt function restricted to the residue class $a\pmod q$: it equals $\Lambda(n)$ when $n\equiv a\pmod q$, and $0$ otherwise. In particular $R_a(n)\ge 0$, $R_a(0)=0$, and for prime $p$,

$$
R_a(p)=
\begin{cases}
\log p,& p\equiv a\pmod q,\\
0,& p\not\equiv a\pmod q.
\end{cases}
$$

Write

$$
L_a(z):=\texttt{LFunctionResidueClassAux a z}
$$

for the complex auxiliary $L$-function of the residue class $a$. For unit $a$, on the half-plane $\Re z>1$, it is related to the $L$-series of $R_a$ by subtracting the pole term $1/(\varphi(q)(z-1))$; this relation is used in D1. Also $\varphi(q)=q.\texttt{totient}$. The filter $\mathcal N[>]1$ means the limit as $x\to 1$ from above. All sums are over $n\in\mathbb N$.

## D1. `Formalism.HF.P.apld_tsum_residueClass_eq`

Let $q$ be a nonzero natural number, let $a\in\mathbb Z/q\mathbb Z$, assume $a$ is a unit, and let $x\in\mathbb R$ satisfy $1<x$. Then

$$
\sum_{n=0}^{\infty}\frac{R_a(n)}{n^x}
=
\Re L_a(x)+\frac{1}{\varphi(q)(x-1)}.
$$

In the declaration, $q$ and $a$ are implicit, the hypothesis `ha : IsUnit a` is explicit, $x$ is implicit, and the hypothesis $1<x$ is explicit.

Proof: The module first records the term identity

$$
\texttt{LSeries.term}((R_a(n))_{\mathbb C},x)_n
=
\left(\frac{R_a(n)}{n^x}:\mathbb C\right).
$$

For $n=0$ this follows from the zero term formula and $R_a(0)=0$; for $n\neq 0$ it follows from the usual $L$-series term formula and casting of real powers. Since $1<x$, the complex point $x$ lies in the half-plane $\Re z>1$. Hence the complex $L$-series at $x$ equals the complex cast of the real sum $\sum R_a(n)/n^x$. The imported relation for `LFunctionResidueClassAux` for a unit $a$ identifies $L_a(x)$ with that $L$-series minus the pole term $1/(\varphi(q)(x-1))$. Substituting the casted sum and rearranging gives

$$
L_a(x)=\left(\sum_{n=0}^{\infty}\frac{R_a(n)}{n^x}
-\frac{1}{\varphi(q)(x-1)}:\mathbb C\right).
$$

Taking real parts and rearranging yields the stated equality.

## D2. `Formalism.HF.P.apld_summable`

Let $q$ be a nonzero natural number, let $a\in\mathbb Z/q\mathbb Z$, and let $x\in\mathbb R$ with $1<x$. Then the real series

$$
\sum_{n=0}^{\infty}\frac{R_a(n)}{n^x}
$$

is summable. In the declaration, $a$ is explicit, $x$ is implicit, and the hypothesis $1<x$ is explicit.

Proof: The module uses the bound that the abscissa of absolute convergence of the $L$-series with coefficients $R_a$ is at most $1$. Since $x>1$, the complex $L$-series of $R_a$ is summable at $x$. The term identity from D1 converts its terms into the complex casts of $R_a(n)/n^x$. Extracting real parts gives summability of the real sequence $R_a(n)/n^x$.

## D3. `Formalism.HF.P.residue_class_l_function_tendsto`

Let $q$ be a nonzero natural number and let $a\in\mathbb Z/q\mathbb Z$. Then

$$
\lim_{x\to 1^+}(x-1)\Re L_a(x)=0.
$$

In the declaration, $a$ is explicit.

Proof: The module uses continuity of $L_a$ on the closed half-plane $\Re z\ge 1$. Composing this with the real embedding $x\mapsto x$ near $1$ from above shows

$$
L_a(x)\to L_a(1)
$$

as $x\to 1^+$, hence also $\Re L_a(x)\to \Re L_a(1)$. Separately, $x-1\to 0$ as $x\to 1^+$. Multiplying a sequence tending to a finite limit by one tending to $0$ gives the claimed limit $0$.

## D4. `Formalism.HF.P.apld_nonprime_nonneg`

Let $q$ be a nonzero natural number, let $a\in\mathbb Z/q\mathbb Z$, let $x\in\mathbb R$, and let $n\in\mathbb N$. Then

$$
0\le \frac{(1-\mathbf 1_{\mathbb P}(n))R_a(n)}{n^x},
$$

where $\mathbf 1_{\mathbb P}(n)$ is $1$ when $n$ is prime and $0$ otherwise. In the declaration, $a,x,n$ are explicit.

Proof: Split on whether $n$ is prime. If $n$ is prime, the numerator is $0$, so the inequality is trivial. If $n$ is not prime, the numerator is $R_a(n)$, which is nonnegative, and $n^x\ge 0$ for real $x$. Hence the quotient is nonnegative.

## D5. `Formalism.HF.P.apld_nonprime_le`

Let $q$ be a nonzero natural number, let $a\in\mathbb Z/q\mathbb Z$, let $x\in\mathbb R$ with $1\le x$, and let $n\in\mathbb N$. Then

$$
\frac{(1-\mathbf 1_{\mathbb P}(n))R_a(n)}{n^x}
\le
\frac{(1-\mathbf 1_{\mathbb P}(n))R_a(n)}{n}.
$$

In the declaration, $a$ is explicit, $x$ is implicit, the hypothesis $1\le x$ is explicit, and $n$ is explicit.

Proof: Split on whether $n$ is prime. If $n$ is prime, both numerators are zero. If $n$ is not prime, the numerator is $R_a(n)\ge 0$. For $n=0$, one has $R_a(0)=0$, so both sides are zero. For $n>0$, the real number $n$ is positive, and $1\le x$ gives

$$
n=n^1\le n^x.
$$

Dividing the nonnegative numerator by the larger positive denominator $n^x$ gives a value at most the value obtained by dividing by $n$.

## D6. `Formalism.HF.P.apld_prime_part_eq`

Let $q$ be a nonzero natural number, let $a\in\mathbb Z/q\mathbb Z$, let $x\in\mathbb R$, and let $n\in\mathbb N$. Then

$$
\frac{\mathbf 1_{\mathbb P}(n)R_a(n)}{n^x}
=
\mathbf 1_{\{p\in\mathbb N:\ p\text{ prime and }p\equiv a\pmod q\}}(n)\,
\frac{\log n}{n^x}.
$$

In the declaration, $a,x,n$ are explicit.

Proof: Split on whether $n$ is prime. If $n$ is not prime, then the left numerator is zero, and $n$ is not in the indicated set, so the right side is zero. If $n$ is prime, split on whether $n\equiv a\pmod q$. If it is congruent, then $n$ lies in the indicated set and $R_a(n)=\Lambda(n)=\log n$ for prime $n$. Both sides equal $\log n/n^x$. If it is not congruent, then $R_a(n)=0$ and $n$ is not in the indicated set, so both sides are zero.

## D7. `Formalism.HF.apLogDensity`

The theorem states the proposition `Formalism.HF.APLogDensity`. Equivalently, for every nonzero natural number $N$, every unit $a\in\mathbb Z/N\mathbb Z$, the set

$$
S_{N,a}=\{p\in\mathbb N:\ p\equiv a\pmod N\}
$$

has logarithmic density $1/\varphi(N)$, in the sense of

$$
\texttt{Formalism.HF.LogDensity}(S_{N,a},\,1/\varphi(N)).
$$

The declaration has no explicit parameters; all quantifiers occur inside `Formalism.HF.APLogDensity`.

Proof: Fix nonzero $N$ and a unit $a\in\mathbb Z/N\mathbb Z$. For $x>1$, define

$$
P_x(n)=\frac{\mathbf 1_{\mathbb P}(n)R_a(n)}{n^x},
\qquad
Q_x(n)=\frac{(1-\mathbf 1_{\mathbb P}(n))R_a(n)}{n^x}.
$$

Then $R_a(n)/n^x=P_x(n)+Q_x(n)$. Both $P_x$ and $Q_x$ are nonnegative; for $Q_x$ this is D4. By D2, the total series $\sum R_a(n)/n^x$ is summable, so comparison with the nonnegative decomposition gives summability of $P_x$ and $Q_x$.

Let

$$
B=\sum_{n=0}^{\infty}\frac{(1-\mathbf 1_{\mathbb P}(n))R_a(n)}{n}.
$$

The imported lemma `summable_residueClass_non_primes_div a` shows that this series is summable. By D5, for $x>1$ one has $Q_x(n)\le (1-\mathbf 1_{\mathbb P}(n))R_a(n)/n$ for every $n$, hence

$$
\sum_n Q_x(n)\le B.
$$

Using D1 for the total sum, D6 to identify the prime part with the indicator of primes congruent to $a$, and summability of the prime and nonprime parts, the module obtains for $x>1$

$$
(x-1)\sum_n \mathbf 1_{\{p:\ p\text{ prime},\,p\equiv a\pmod N\}}(n)\frac{\log n}{n^x}
=
(x-1)\Re L_a(x)
+\frac{1}{\varphi(N)}
-(x-1)\sum_n Q_x(n).
$$

Now let $x\to 1^+$. The first term tends to $0$ by D3. The middle term is the constant $1/\varphi(N)$. The last term tends to $0$: indeed

$$
0\le (x-1)\sum_n Q_x(n)\le (x-1)B,
$$

and $x-1\to 0$, so the squeeze theorem applies. Therefore the left-hand side tends to $1/\varphi(N)$. This is exactly the logarithmic density statement for the primes congruent to the unit $a$ modulo $N$.
