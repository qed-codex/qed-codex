---
module: "Minimal/Lemma1.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "45db418e05a1436ab5112ae1728afe8568d398c40965c771b0069f90557538c2", "reformalizer": "gpt-6.2-sol", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module proves the first lemma of the construction, a statement about complex polynomials only: one can choose finitely many "multipliers" $u_0,\dots,u_d$, with $u_0=-1$, $u_d=1$ and all the others as small as we like, such that the product $\prod_t(1-u_tX)$ agrees with the constant polynomial $1$ up to order $q$. Mathlib is imported in full. The single target declaration is in the namespace `IspMinimal`, in a noncomputable section, with only the namespace `Polynomial` open, so $X$ is the polynomial variable, $C(c)$ the constant polynomial and $\mathbb{C}[X]$ the polynomial ring over $\mathbb{C}$. There are no section variables. The source contains a number of private auxiliary lemmas and two private definitions; they are not targets and are described inside the proof.

Notation. $\mathrm{Fin}(d+1)$ is the index type with $d+1$ elements, $0$ its zero and $\ell$ its last element `Fin.last d`. Norms of complex numbers are absolute values. $\binom{a}{i}$ denotes the generalised binomial coefficient `Ring.choose` of a complex number $a$ and a natural number $i$.

# The statement

**D1.** `IspMinimal.exists_multipliers`. Explicit binders, in order: a natural number $q$; a real number $r$; a hypothesis $h_r:0<r$. Conclusion:
$$\exists d:\mathbb{N},\ 2\cdot q\le d\ \wedge\ 1\le d\ \wedge\ \exists u:\mathrm{Fin}(d+1)\to\mathbb{C},\ u_0=-1\ \wedge\ u_\ell=1\ \wedge\ \big(\forall t,\ t\neq0\to t\neq\ell\to\lVert u_t\rVert\le r\big)\ \wedge\ X^q\ \Big|\ \Big(\prod_{t}\big(1-C(u_t)\cdot X\big)\Big)-1 .$$
The conjunctions are right nested in the displayed order; the product is over all $t\in\mathrm{Fin}(d+1)$ (the universal finite set); the divisibility is in $\mathbb{C}[X]$ with $X$ ascribed to that type; inside the product each factor is $1$ minus the product of $C(u_t)$ and $X$; and $1$ is subtracted from the whole product.

# The proof

Idea. Let $\nu\ge1$ and let $g(X)$ be a truncation of the binomial series of $(1+Y)^{-1/\nu}$ evaluated at $Y=-X^2$. Then $g^\nu\cdot(1-X^2)\equiv1$ modulo a high power of $X$, and $1-X^2=(1-X)(1+X)$ supplies the multipliers $1$ and $-1$. The other multipliers are the inverses of the roots of $g$ (each repeated $\nu$ times); they are small when $\nu$ is large because the coefficients of $g$ other than the constant one are of size at most $1/\nu$.

Auxiliary facts, in the order of the source.

1. For $a\in\mathbb{C}$ and $n\in\mathbb{N}$, the evaluation (`smeval`) of the integer descending Pochhammer polynomial of degree $n$ at $a$ is $\prod_{j<n}(a-j)$. Induction with `descPochhammer_succ_right`.

2. For real $0\le\varepsilon\le1$ and $n\ge1$: $\prod_{j<n}(\varepsilon+j)\le n!\cdot\varepsilon$. Induction from $n=1$.

3. For $\nu\ge1$ and $n\ge1$: $\big\lVert\binom{-1/\nu}{n}\big\rVert\le1/\nu$. By `Ring.choose_eq_smul` and fact 1 the coefficient is $\tfrac1{n!}\prod_{j<n}(-\tfrac1\nu-j)$, whose norm is $\tfrac1{n!}\prod_{j<n}(\tfrac1\nu+j)$; apply fact 2 with $\varepsilon=1/\nu$.

4. For $a\in\mathbb{C}$ and $m\in\mathbb{N}$: the $m$-th power of the binomial power series `PowerSeries.binomialSeries` with exponent $a$ is the binomial series with exponent $m\cdot a$. Induction with `PowerSeries.binomialSeries_add`.

5. For $\nu\neq0$: the $\nu$-th power of the binomial series with exponent $-1/\nu$, times $1+X$ (as power series), equals $1$. By fact 4 the power is the series with exponent $-1$; $1+X$ is the series with exponent $1$ (`PowerSeries.binomialSeries_nat`); add exponents.

6. If two polynomials $P,Q$ have equal truncations `PowerSeries.trunc` at order $n$ (as power series), then $X^n$ divides $P-Q$. By `X_pow_dvd_iff` and comparison of coefficients below $n$.

7. For $\nu\neq0$ and any $N$: with $G$ the truncation at order $N$ of the binomial series with exponent $-1/\nu$, $X^N$ divides $G^\nu\cdot(1+X)-1$. By fact 6, `PowerSeries.trunc_trunc_mul`, `PowerSeries.trunc_trunc_pow` and fact 5.

8. If $X^N$ divides $G^\nu\cdot(1+X)-1$ then $X^{2N}$ divides $\big(G\circ(-X^2)\big)^\nu\cdot(1-X^2)-1$, where $\circ$ is polynomial composition `comp`. Substitute $-X^2$ in a witness $Q$ of the divisibility; the new witness is $(-1)^N\cdot Q\circ(-X^2)$.

9. Definition: for $\nu,N'$ let $g=g_{\nu,N'}$ be the truncation at order $N'+1$ of the binomial series with exponent $-1/\nu$, composed with $-X^2$. By facts 7 and 8, for $\nu\neq0$: $X^{2(N'+1)}$ divides $g^\nu\cdot(1-X^2)-1$. Its values are $g(z)=\sum_{i\le N'}\binom{-1/\nu}{i}(-z^2)^i$ (`PowerSeries.eval₂_trunc_eq_sum_range`, `PowerSeries.binomialSeries_coeff`), and its constant coefficient is $1$.

10. Let $c:\mathbb{N}\to\mathbb{C}$ with $c_0=1$ and $\lVert c_i\rVert\le\varepsilon$ for $i\ge1$, let $B\ge1$ and $\lVert w\rVert\le B$. If $\sum_{i\le N'}c_iw^i=0$ then $1\le N'\cdot B^{N'}\cdot\varepsilon$. Indeed $-1=\sum_{1\le i\le N'}c_iw^i$ and each term has norm at most $\varepsilon B^{N'}$.

11. Let $\nu\ge1$, $0<\tau\le1$ and suppose $N'\cdot(\tau^{-2})^{N'}<\nu$. Then every root $\rho$ of $g_{\nu,N'}$ (member of the multiset `roots`) satisfies $\lVert\rho^{-1}\rVert\le\tau$. First $g\neq0$ and $\rho\neq0$ since the constant coefficient is $1$. If $\lVert\rho^{-1}\rVert>\tau$ then $\lVert\rho\rVert<\tau^{-1}$, so $w=-\rho^2$ has $\lVert w\rVert\le\tau^{-2}=:B\ge1$; fact 10 with $c_i=\binom{-1/\nu}{i}$, $\varepsilon=1/\nu$ (fact 3) gives $1\le N'B^{N'}/\nu<1$, a contradiction.

12. If $p\in\mathbb{C}[X]$ has constant coefficient $1$, then $p$ equals the product over its multiset of roots of the factors $1-C(\rho^{-1})\cdot X$. Since $\mathbb{C}$ is algebraically closed, $p$ is its leading coefficient times $\prod(X-C(\rho))$ (`C_leadingCoeff_mul_prod_multiset_X_sub_C`, `IsAlgClosed.card_roots_eq_natDegree`); no root is $0$; $X-C(\rho)=C(-\rho)\cdot(1-C(\rho^{-1})\cdot X)$; comparing constant coefficients shows the accumulated constant is $1$.

13. Definition: for a real $r$ call a polynomial $p$ *good for* $r$ if there is a list $l$ of complex numbers, all of norm at most $r$, with $p=\prod_{v\in l}(1-C(v)\cdot X)$ (the product of the mapped list). Then $1$ is good (empty list), products and powers of good polynomials are good (concatenate lists), and the product over a multiset of numbers of norm at most $r$ is good (convert the multiset to a list).

Main argument.

Step 1. Put $\tau=\min(r,1)$, so $0<\tau\le1$ and $\tau\le r$.

Step 2. Take $N'=(q-1)/2$ (natural division), so that $q\le2(N'+1)$.

Step 3. Take $\nu=\lfloor N'\cdot(\tau^{-2})^{N'}\rfloor+1$ (natural floor), so that $\nu\ge1$ and $N'\cdot(\tau^{-2})^{N'}<\nu$ (`Nat.lt_floor_add_one`).

Step 4. By facts 12 and 9, $g=\prod_{\rho}(1-C(\rho^{-1})\cdot X)$ over the roots of $g$; by fact 11 all $\rho^{-1}$ have norm at most $\tau$; hence $g$ is good for $\tau$, and so is $g^\nu$ (fact 13). Let $l$ be a list witnessing this for $g^\nu$.

Step 5. Let $L$ be $l$ followed by $2q-1$ copies of $0$ (`List.replicate`). Then $2q\le\mathrm{length}(L)+1$, every member of $L$ has norm at most $r$ (members of $l$ at most $\tau\le r$, and $0\le r$), and $\prod_{v\in L}(1-C(v)\cdot X)=g^\nu$ because the extra factors are $1$.

Step 6. Take $d=\mathrm{length}(L)+1$; then $2q\le d$ and $1\le d$. Define $u:\mathrm{Fin}(d+1)\to\mathbb{C}$ by prepending $-1$ (`Fin.cons`) to the tuple obtained by appending $1$ (`Fin.snoc`) to the tuple of entries of $L$. Then $u_0=-1$; $u_\ell=1$ since the last index is the successor of the last index one level down (`Fin.succ_last`, `Fin.snoc_last`); and for $t$ different from $0$ and $\ell$ the value $u_t$ is an entry of $L$ (case analysis with `Fin.cases` and `Fin.lastCases`), so $\lVert u_t\rVert\le r$.

Step 7. Splitting off the first and the last factor (`Fin.prod_univ_succ`, `Fin.prod_univ_castSucc`) and using `Fin.prod_univ_fun_getElem`,
$$\prod_t\big(1-C(u_t)X\big)=\big(1-C(-1)X\big)\cdot g^\nu\cdot\big(1-C(1)X\big)=g^\nu\cdot(1-X^2).$$
By fact 9, $X^{2(N'+1)}$ divides this minus $1$, and $X^q$ divides $X^{2(N'+1)}$ by Step 2 (`pow_dvd_pow`). This is the last conjunct.
