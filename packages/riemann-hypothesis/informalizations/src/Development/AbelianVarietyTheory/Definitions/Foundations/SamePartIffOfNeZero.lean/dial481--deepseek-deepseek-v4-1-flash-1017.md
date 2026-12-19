---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/SamePartIffOfNeZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $p$, and work over the finite field $\mathbb F_p$ and its algebraic closure $\overline{\mathbb F}_p$. The central objects are a bad-prime set $\mathcal B(N)$, the same-prime-to-$\ell$ relation on roots, root separation and avoidance conditions, the squarefree polynomial set $S_N$, the torus cardinality $\tau(f)$, the mass $M_N$, and a goodness condition for finite families of polynomials. The main structural facts are: the same-prime-to-$\ell$ relation is equivalent to equality after raising to a sufficiently high power of $\ell$; root avoidance can be tested by absence of equal $\ell^k$-powers; $S_N$ consists exactly of monic degree-$N$ squarefree polynomials with nonzero constant term; $\tau$ is multiplicative and equals $p^{\deg f}-1$ on irreducible polynomials; and every positive degree has a primitive polynomial. These facts support the explicit expansion of the goodness condition used in the bad-share counting argument.

## 1. Prime-to-$\ell$ parts and same-part relations

For any $\ell\in\mathbb N$ and any element $x$ of a multiplicative monoid, let $o=\operatorname{orderOf}(x)\in\mathbb N$ be its multiplicative order (with $o=0$ if $x$ does not have finite order). Let $s$ be the exponent of $\ell$ in the prime factorization of $o$ (so $s=v_\ell(o)$ when $\ell$ is prime and $o>0$, and $s=0$ otherwise), and set $w=o/\ell^s$, so that

$$
o=\ell^s w
$$

(with $s=0$ and $w=0$ when $o=0$, and $\gcd(\ell^s,w)=1$ whenever $o>0$). Let $\rho\in\mathbb N$ be the canonical nonnegative integer representative of $(\ell^s)^{-1}$ in $\mathbb Z/w\mathbb Z$: when $o>0$ (so $w\ge 1$), $\rho$ is the unique integer with $0\le\rho<w$ and $\ell^s\rho\equiv 1\pmod w$; when $o=0$, we have $\ell^s=1$ and $\rho=1$. Define the prime-to-$\ell$ part of $x$ by

$$
\pi_\ell(x)=x^{\ell^s\rho}.
$$

When $\ell$ is prime and $x$ has finite order, $\pi_\ell(x)$ is independent of the choice of nonnegative integer $\rho$ with $\ell^s\rho\equiv 1\pmod w$; when $o=0$ (for instance $x=0$ in a field), $\pi_\ell(x)=x$, and in particular $\pi_\ell(0)=0$.

<!-- lean: GlobalTheory.BadShare.SamePart -->
For any $\ell\in\mathbb N$ and elements $x,y$ of a field, we write $x\sim_\ell y$ when $\pi_\ell(x)=\pi_\ell(y)$.

*Lemma 1.1* (power properties of the prime-to-$\ell$ part). Let $\ell$ be a prime, let $z$ have finite order $o$, and write $o=\ell^s w$ with $\ell\nmid w$. Then:

1. If $k\ge s$, then $\pi_\ell(z)^{\ell^k}=z^{\ell^k}$.
2. $\pi_\ell(z)^w=1$.

Indeed, if $\pi_\ell(z)=z^{\ell^s\rho}$ with $\rho\ge 0$ and $\ell^s\rho\equiv1\pmod w$, then for $k\ge s$ the exponent difference $\ell^k(\ell^s\rho-1)$ is divisible both by $\ell^s$ and by $w$, hence by $o$; this proves the first assertion. The second follows because $w\ell^s\rho$ is a multiple of $o=\ell^s w$.

<!-- lean: GlobalTheory.BadShare.eq_of_pow_eq -->
*Lemma 1.2* (cancellation). Let $\ell\in\mathbb N$ (not necessarily prime), and let $L$ be a nonzero natural number coprime to $\ell$. If $z^L=w^L=1$ and $z^{\ell^k}=w^{\ell^k}$, then $z=w$.

Since $\ell^k$ is invertible modulo $L$, choose a nonnegative integer $\rho$ with $\ell^k\rho\equiv1\pmod L$. Using $z^L=w^L=1$ to reduce exponents modulo $L$, we get

$$
z=z^{\ell^k\rho}=(z^{\ell^k})^\rho=(w^{\ell^k})^\rho=w^{\ell^k\rho}=w.
$$

<!-- lean: GlobalTheory.BadShare.samePart_iff -->
**Theorem 1.3** (same-part criterion). Let $\ell$ be prime, and let $x,y$ have finite order. Then

$$
x\sim_\ell y
\quad\Longleftrightarrow\quad
\exists k\ge0,\quad x^{\ell^k}=y^{\ell^k}.
$$

For the forward implication, take $k$ at least the $\ell$-adic valuations of the orders of $x$ and $y$. Lemma 1.1 gives $x^{\ell^k}=\pi_\ell(x)^{\ell^k}$ and $y^{\ell^k}=\pi_\ell(y)^{\ell^k}$, and these are equal because $\pi_\ell(x)=\pi_\ell(y)$.

Conversely, suppose $x^{\ell^k}=y^{\ell^k}$. Choose $K\ge k$ also at least those two $\ell$-adic valuations. Then $x^{\ell^K}=y^{\ell^K}$. Let $w_x,w_y$ be the $\ell$-free parts of the orders of $x$ and $y$. By Lemma 1.1, $\pi_\ell(x)^{w_x}=1$ and $\pi_\ell(y)^{w_y}=1$. Thus both $\pi_\ell(x)$ and $\pi_\ell(y)$ have order dividing $L=w_xw_y$, and $L$ is coprime to $\ell$. Lemma 1.1 also gives

$$
\pi_\ell(x)^{\ell^K}=x^{\ell^K}=y^{\ell^K}=\pi_\ell(y)^{\ell^K}.
$$

Lemma 1.2 with modulus $L$ yields $\pi_\ell(x)=\pi_\ell(y)$.

*Lemma 1.4* (finite order in the algebraic closure). If $x\in\overline{\mathbb F}_p$ is nonzero, then $x$ has finite multiplicative order.

Since $x$ is algebraic over the finite field $\mathbb F_p$, it lies in a finite extension of $\mathbb F_p$. The multiplicative group of that finite field is finite, so some positive power of $x$ equals $1$.

<!-- lean: GlobalTheory.BadShare.samePart_iff_of_ne_zero -->
**Theorem 1.5** (same-part criterion for nonzero algebraic elements). Let $\ell$ be prime, and let $x,y\in\overline{\mathbb F}_p$ be nonzero. Then

$$
x\sim_\ell y
\quad\Longleftrightarrow\quad
\exists k\ge0,\quad x^{\ell^k}=y^{\ell^k}.
$$

This follows from Lemma 1.4 and Theorem 1.3. The nonzero hypotheses are used precisely to obtain finite order.

## 2. Bad primes

<!-- lean: GlobalTheory.BadShare.BB -->
For arbitrary natural numbers $g,N,\ell\in\mathbb N$, define the bad-prime predicate $\operatorname{BB}(g,N,\ell)$ to hold when $\ell$ belongs to the set

$$
\{g\}\cup\left\{q\in\mathbb N:\exists e\in\mathbb N,\ 1\le e\le N,\ q\text{ prime},\text{ and }g^e<q^{\,4v_q(g^e-1)}\right\},
$$

where $v_q$ is the $q$-adic valuation. For our fixed prime $p$, let $\mathcal B(N)=\{\ell\in\mathbb N:\operatorname{BB}(p,N,\ell)\}$ (every element of $\mathcal B(N)$ is necessarily prime).

<!-- lean: GlobalTheory.BadShare.bb_iff -->
For all $g,N,\ell\in\mathbb N$, the bad-prime criterion is the equivalence that $\operatorname{BB}(g,N,\ell)$ holds if and only if either $\ell=g$, or $\ell$ is prime and there exists $e\in\mathbb N$ with

$$
1\le e\le N
\qquad\text{and}\qquad
g^e<\ell^{\,4v_\ell(g^e-1)}.
$$

<!-- lean: GlobalTheory.BadShare.bb_of_dvd -->
**Lemma 2.1** (divisibility criterion for bad primes). Let $g,N,e,\ell\in\mathbb N$ with $\ell$ prime. Suppose $1\le e\le N$, $g^e-1\ne0$, $\ell\mid g^e-1$, and $g^e<\ell^4$. Then $\operatorname{BB}(g,N,\ell)$ holds (and in particular, for $g=p$, $\ell\in\mathcal B(N)$).

Since $\ell\mid g^e-1$ and $g^e-1\ne 0$, we have $v_\ell(g^e-1)\ge1$. Hence $\ell^4\le \ell^{4v_\ell(g^e-1)}$. From $g^e<\ell^4$ we get

$$
g^e<\ell^{4v_\ell(g^e-1)},
$$

so the bad-prime criterion with exponent $e$ gives $\operatorname{BB}(g,N,\ell)$.

## 3. Roots, separation, and avoidance

Let $f\in\mathbb F_p[X]$. A root of $f$ means an element of $\overline{\mathbb F}_p$ at which $f$ vanishes.

<!-- lean: GlobalTheory.BadShare.root_ne_zero -->
**Theorem 3.1** (nonzero roots). If $f(0)\ne0$ and $x\in\overline{\mathbb F}_p$ is a root of $f$, then $x\ne0$.

If $x=0$ were a root, then $f(0)=0$, contradicting the hypothesis.

<!-- lean: GlobalTheory.BadShare.RootsApart -->
For a natural number $N$ and a polynomial $f$, let $\operatorname{RootsApart}(N,f)$ mean: for every prime $\ell\notin\mathcal B(N)$, and all roots $x,y$ of $f$, if $x\sim_\ell y$, then $x=y$.

<!-- lean: GlobalTheory.BadShare.RootsAvoid -->
For a unit $c\in\mathbb F_p^\times$, let $\operatorname{RootsAvoid}(c,f)$ mean: for every prime $\ell\ne p$, and every root $x$ of $f$,

$$
\pi_\ell(x)\ne \pi_\ell(\iota(c)),
$$

where $\iota:\mathbb F_p\to\overline{\mathbb F}_p$ is the canonical embedding.

<!-- lean: GlobalTheory.BadShare.rootsAvoid_iff -->
**Theorem 3.2** (avoidance criterion). Suppose $f(0)\ne0$. Then $\operatorname{RootsAvoid}(c,f)$ holds if and only if for every prime $\ell\ne p$, every root $x$ of $f$, and every $k\ge0$,

$$
x^{\ell^k}\ne \iota(c)^{\ell^k}.
$$

By Theorem 3.1, every root $x$ is nonzero; also $\iota(c)\ne0$ because $c$ is a unit. Thus Theorem 1.5 applies to $x$ and $\iota(c)$. Equality $\pi_\ell(x)=\pi_\ell(\iota(c))$ is equivalent to the existence of some $k\ge0$ with $x^{\ell^k}=\iota(c)^{\ell^k}$. Negating this equivalence gives the stated criterion.

## 4. Squarefree polynomials and torus cardinalities

For $N\ge0$ and a coefficient vector $\mathbf z=(z_0,\dots,z_{N-1})\in\mathbb F_p^N$, define

$$
P_{\mathbf z}(X)=X^N+\sum_{i=0}^{N-1} z_iX^i.
$$

<!-- lean: GlobalTheory.BadShare.sqSet -->
Let

$$
S_N=\left\{P_{\mathbf z}:\mathbf z\in\mathbb F_p^N,\ P_{\mathbf z}\text{ squarefree},\ P_{\mathbf z}(0)\ne0\right\}.
$$

<!-- lean: GlobalTheory.BadShare.sqSet_eq_monicOf -->
Thus $S_N$ is exactly the filtered image of the coefficient map $\mathbf z\mapsto P_{\mathbf z}$.

<!-- lean: GlobalTheory.BadShare.mem_sqSet -->
**Theorem 4.1** (membership in $S_N$). For $f\in\mathbb F_p[X]$,

$$
f\in S_N
\quad\Longleftrightarrow\quad
f\text{ is monic},\quad \deg f=N,\quad f\text{ is squarefree},\quad f(0)\ne0.
$$

If $f=P_{\mathbf z}$, then it is monic and has degree $N$ by construction, and the remaining two conditions hold by definition of $S_N$. Conversely, if $f$ is monic of degree $N$, write

$$
f(X)=X^N+\sum_{i=0}^{N-1} f_iX^i.
$$

Then $f=P_{\mathbf z}$ for $\mathbf z=(f_0,\dots,f_{N-1})$. If moreover $f$ is squarefree and $f(0)\ne0$, then $f\in S_N$.

<!-- lean: GlobalTheory.BadShare.degType -->
For a polynomial $f$, let $\operatorname{DegType}(f)$ be the multiset of degrees of the normalized irreducible factors of $f$, counted with multiplicity.

<!-- lean: GlobalTheory.BadShare.torusCard -->
The torus cardinality is

$$
\tau(f)=\prod_{d\in\operatorname{DegType}(f)}(p^d-1).
$$

<!-- lean: GlobalTheory.BadShare.torusCard_irreducible -->
**Theorem 4.2** (irreducible torus cardinality). If $f$ is irreducible, then

$$
\tau(f)=p^{\deg f}-1.
$$

The normalized irreducible factorization of an irreducible polynomial has a single factor, namely $f$ divided by its leading coefficient. Normalization does not change the degree, so the degree type is the singleton $\{\deg f\}$.

<!-- lean: GlobalTheory.BadShare.torusCard_mul -->
**Theorem 4.3** (multiplicativity of torus cardinality). If $f,h\ne0$, then

$$
\tau(fh)=\tau(f)\tau(h).
$$

The nonzero hypotheses ensure that the normalized irreducible factors of $fh$ are the multiset sum of those of $f$ and $h$. The multiset of factor degrees is therefore additive under multiplication, and the product defining $\tau$ splits accordingly.

## 5. Mass

<!-- lean: GlobalTheory.BadShare.mass -->
For a property $U$ of polynomials, define the mass

$$
M_N(U)=\sum_{\substack{f\in S_N\\ U(f)}}\frac{1}{\tau(f)}\in\mathbb R.
$$

The sum is finite because $S_N$ is finite.

<!-- lean: GlobalTheory.BadShare.mass_nonneg -->
**Theorem 5.1** (nonnegativity of mass). For every $N$ and every property $U$,

$$
0\le M_N(U).
$$

Each $\tau(f)$ is a natural number, so each reciprocal $1/\tau(f)$ is nonnegative. A sum of nonnegative terms is nonnegative.

<!-- lean: GlobalTheory.BadShare.mass_mono -->
**Theorem 5.2** (monotonicity of mass). If $U(f)\Rightarrow V(f)$ for every $f\in S_N$, then

$$
M_N(U)\le M_N(V).
$$

The index set for the sum defining $M_N(U)$ is a subset of the index set for $M_N(V)$. Since all summands are nonnegative, the sum over the subset is at most the sum over the larger set.

## 6. Divisor conditions and good families

<!-- lean: GlobalTheory.BadShare.HasDiv -->
For a natural number $a$ and polynomial $f$, let $\operatorname{HasDiv}(a,f)$ mean that there exists a divisor $h\mid f$ with $\deg h=a$.

<!-- lean: GlobalTheory.BadShare.HasPrimeFactor -->
For a natural number $N$ and polynomial $f$, let $\operatorname{HasPrimeFactor}(N,f)$ mean that there exists an irreducible divisor $h\mid f$ such that $\deg h$ is prime,

$$
N<2\deg h,
\qquad\text{and}\qquad
\deg h+3\le N.
$$

<!-- lean: GlobalTheory.BadShare.Good -->
Let $I$ be an index set and $m\ge0$. Let

$$
\chi=(\chi_{i,j})_{i\in I,\ j\in\operatorname{Fin} m}
$$

be a family of units in $\mathbb F_p^\times$, and let $F=(F_i)_{i\in I}$ be a family of polynomials. The base goodness condition for $F$ with respect to $N$ and $\chi$ requires that: (i) each $F_i$ is monic of degree $N$ with $F_i(0)\ne0$ and squarefree; (ii) $\operatorname{RootsApart}(N,F_i)$ holds for every $i\in I$; (iii) $\operatorname{RootsAvoid}(\chi_{i,j},F_i)$ holds for every $i\in I$ and $j\in\operatorname{Fin} m$; (iv) for every $a\ge1$ with $2a\le N$, some $F_i$ has no divisor of degree $a$; and (v) some $F_i$ satisfies $\operatorname{HasPrimeFactor}(N,F_i)$. The good condition for $F$ with characters $\chi$ requires this base goodness condition both for $\chi$ and for the reciprocal character family $\chi^{-1}$.

<!-- lean: GlobalTheory.BadShare.good_iff -->
**Theorem 6.1** (explicit form of goodness). The family $F$ is good for $N$ and $\chi$ if and only if all of the following hold:

1. For every $i\in I$, $F_i\in S_N$.
2. For every $i\in I$, $\operatorname{RootsApart}(N,F_i)$.
3. For every $i\in I$ and $j\in\operatorname{Fin} m$, both $\operatorname{RootsAvoid}(\chi_{i,j},F_i)$ and $\operatorname{RootsAvoid}(\chi_{i,j}^{-1},F_i)$.
4. There do not exist $a\ge1$ with $2a\le N$ such that every $F_i$ has a divisor of degree $a$.
5. There exists $i\in I$ such that $\operatorname{HasPrimeFactor}(N,F_i)$.

The first goodness condition supplies membership in $S_N$, root separation, avoidance for $\chi$, the divisor condition, and the prime-factor condition. The second goodness condition, for $\chi^{-1}$, supplies avoidance for the reciprocal characters. The divisor condition in the standard goodness condition says that for every $a\ge1$ with $2a\le N$, some $F_i$ has no divisor of degree $a$; this is equivalent to the negation of the existence of an $a$ for which every $F_i$ has such a divisor. Conversely, the five listed conditions assemble the two standard goodness conditions, using that quantifier equivalence for the divisor condition.

<!-- lean: GlobalTheory.BadShare.goodSet -->
When $I$ is finite, the good set is

$$
\mathcal G(N,\chi)=\prod_{i\in I}S_N
$$

filtered by the good condition.

<!-- lean: GlobalTheory.BadShare.mem_goodSet_iff_good -->
**Theorem 6.2** (membership in the good set). Let $I$ be finite. For $F:I\to\mathbb F_p[X]$,

$$
F\in\mathcal G(N,\chi)
\quad\Longleftrightarrow\quad
F\text{ is good for }N\text{ and }\chi.
$$

Membership in the finite product means precisely that each $F_i\in S_N$; the additional filter imposes the good condition.

## 7. Primitive polynomials and arithmetic lemmas

<!-- lean: GlobalTheory.BadShare.exists_primitive -->
**Theorem 7.1** (existence of primitive polynomials). For every $d\ne0$, there exists a monic irreducible polynomial $R\in\mathbb F_p[X]$ of degree $d$ such that for every root $x\in\overline{\mathbb F}_p$ of $R$ and every $t\ge0$,

$$
x^t=1
\quad\Longleftrightarrow\quad
p^d-1\mid t.
$$

The finite field $\mathbb F_{p^d}$ exists and its multiplicative group is cyclic. Choose a generator $\theta$. Its minimal polynomial $R$ over $\mathbb F_p$ is monic and irreducible. Since $\theta$ generates the whole field, $R$ has degree $d$. The order of $\theta$ is $p^d-1$. Every root of $R$ is a conjugate of $\theta$, hence also has order $p^d-1$. Therefore $x^t=1$ exactly when $p^d-1\mid t$.

<!-- lean: GlobalTheory.BadShare.factPrimeThree -->
The number $3$ is prime.

<!-- lean: GlobalTheory.BadShare.not_two_primes -->
**Theorem 7.2** (a prime power cannot have two distinct prime divisors). Let $\ell$ and $r$ be primes with $r\ne2$. If $n$ is divisible by $2$ and by $r$, then for every $b\ge0$,

$$
n\nmid \ell^b.
$$

If $n\mid\ell^b$, then both $2$ and $r$ divide $\ell^b$. Since $\ell$ is prime, any prime divisor of $\ell^b$ must equal $\ell$. Hence $2=\ell$ and $r=\ell$, so $r=2$, contradicting the hypothesis.

## 8. The numerical bound

<!-- lean: GlobalTheory.BadShare.badBound -->
For real parameters $\alpha,\beta,\gamma,\delta,\varepsilon$, define

$$
\operatorname{BBound}(\alpha,\beta,\gamma,\delta,\varepsilon)
=
\frac{3\beta}{\alpha}
+\frac{23\beta\log\alpha}{\sqrt{\alpha}}
+2\beta\gamma\left(\frac{1}{4\varepsilon}
+\frac{1+\log\delta}{\alpha-1}\right)
+\frac{\delta}{2}\left(\frac78\right)^{\beta}
+\exp\left(-\frac{\beta}{10\log\delta}\right).
$$

This is the real-valued bound used in the counting estimates.
