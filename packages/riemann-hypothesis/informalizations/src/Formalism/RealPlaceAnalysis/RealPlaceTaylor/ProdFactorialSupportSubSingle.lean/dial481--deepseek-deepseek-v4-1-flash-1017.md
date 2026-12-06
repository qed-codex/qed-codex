---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ProdFactorialSupportSubSingle.lean"
declarations: ["Formalism.REAL.fischerInner_add_left", "Formalism.REAL.fischerInner_add_right", "Formalism.REAL.fischerInner_neg_left", "Formalism.REAL.fischerInner_neg_right", "Formalism.REAL.fischerInner_eq_star", "Formalism.REAL.fischerInner_pderiv_left", "Formalism.REAL.fischerInner_X_mul_left", "Formalism.REAL.fischerInner_oscillatorLower", "Formalism.REAL.fischerInner_oscillatorRaise", "Formalism.REAL.signMatch_mul_left", "Formalism.REAL.signMatch_mul_right", "Formalism.REAL.fischerAdjointness_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "84645afe45d6b8960869c34508dba75fb00829df1b054e8accbbeaa50cfb04a1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 2, "verified": 12, "wrong": 5}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens `MvPolynomial`, and lies in a `noncomputable section`; in particular the two definitions D4 and D5 are noncomputable.

For D1–D14, fix an arbitrary type $\sigma$ in any universe. Write $\mathbb C[\sigma]$ for the polynomial ring in variables indexed by $\sigma$ over $\mathbb C$. For $f,g\in\mathbb C[\sigma]$, write

$$
\langle f,g\rangle_F := \texttt{fockF}(f,g).
$$

For an exponent vector $m:\sigma\to_0\mathbb N$, let

$$
P(m):=\left(\prod_{k\in \operatorname{supp} m} (m_k)!\right)\in\mathbb C,
$$

the natural product of factorials cast to $\mathbb C$. Complex conjugation is denoted by an overline. Coefficients are written $f_m$ or $\operatorname{coeff}(f,m)$. All finite sets are Lean `Finset`s. The type parameter $\sigma$ is arbitrary, not restricted to the lowest universe.

For D15–D19, fix natural numbers $M,n'$, maps $\epsilon:\operatorname{Fin}M\to \mathrm{Bool}$ and $\epsilon':\operatorname{Fin}n'\to\mathrm{Bool}$, and polynomials in variables $\operatorname{Fin}M\times \operatorname{Fin}n'$. The finite types $\operatorname{Fin}M$, $\operatorname{Fin}n'$, and $\operatorname{Fin}M\times\operatorname{Fin}n'$ lie in `Type`. I use the reference-material functions `sgn`, `sgnv`, `bop`, `bpl`, `Eg`, `Eg'`, and the proposition `FockAdj` without restating their definitions.

## D1. `Formalism.REAL.fischerInner_eq_sum_of_subset`

Let $\sigma$ be arbitrary, let $f,g\in\mathbb C[\sigma]$, let $s$ be a finite set of finitely supported functions $\sigma\to\mathbb N$, and assume

$$
\operatorname{supp}(f)\subseteq s.
$$

Then

$$
\langle f,g\rangle_F
=
\sum_{m\in s} f_m\,\overline{g_m}\,P(m).
$$

All parameters $f,g,s$ and the hypothesis $h:\operatorname{supp}(f)\subseteq s$ are explicit; $\sigma$ is implicit.

Proof: unfold the defining sum of `fockF`, which is over $\operatorname{supp}(f)$, and apply `Finset.sum_subset` using the inclusion $h$. For any $m\in s$ outside $\operatorname{supp}(f)$, the coefficient $f_m$ is zero by `MvPolynomial.notMem_support_iff`, so that term vanishes.

## D2. `Formalism.REAL.fischerInner_add_left`

For $f_1,f_2,g\in\mathbb C[\sigma]$,

$$
\langle f_1+f_2,g\rangle_F
=
\langle f_1,g\rangle_F+\langle f_2,g\rangle_F.
$$

The polynomials $f_1,f_2,g$ are explicit; $\sigma$ is implicit.

Proof: use D1 with $s=\operatorname{supp}(f_1)\cup\operatorname{supp}(f_2)$ for the sum $f_1+f_2$, using that the support of a sum is contained in the union of the supports. Also apply D1 to $f_1$ and to $f_2$ with the same finite set $s$, using the two subset inclusions into the union. Rewrite by `Finset.sum_add_distrib`, then for each $m\in s$ use `coeff_add` and distributivity/ring operations.

## D3. `Formalism.REAL.fischerInner_add_right`

For $f,g_1,g_2\in\mathbb C[\sigma]$,

$$
\langle f,g_1+g_2\rangle_F
=
\langle f,g_1\rangle_F+\langle f,g_2\rangle_F.
$$

The polynomials $f,g_1,g_2$ are explicit; $\sigma$ is implicit.

Proof: unfold `fockF`, rewrite the sum using `Finset.sum_add_distrib`, and for each $m\in\operatorname{supp}(f)$ use `coeff_add` and `star_add` together with ring distributivity.

## D4. `Formalism.REAL.fischerInnerLeftHom`

For a fixed polynomial $g\in\mathbb C[\sigma]$, this definition gives an additive monoid homomorphism

$$
L_g:\mathbb C[\sigma]\to\mathbb C
$$

from the additive monoid of polynomials to the additive monoid of complex numbers, defined by

$$
L_g(f)=\langle f,g\rangle_F.
$$

The parameter $g$ is explicit; $\sigma$ is implicit. There are no further assumptions. The definition is noncomputable. Its additivity proof is exactly D2, used through `AddMonoidHom.mk'`.

## D5. `Formalism.REAL.fischerInnerRightHom`

For a fixed polynomial $f\in\mathbb C[\sigma]$, this definition gives an additive monoid homomorphism

$$
R_f:\mathbb C[\sigma]\to\mathbb C,
\qquad
R_f(g)=\langle f,g\rangle_F.
$$

The parameter $f$ is explicit; $\sigma$ is implicit. There are no further assumptions. The definition is noncomputable. Its additivity proof is exactly D3.

## D6. `Formalism.REAL.fischerInner_sum_left`

Let $\iota$ be an arbitrary type, let $s$ be a finite set of elements of $\iota$, let $h:\iota\to\mathbb C[\sigma]$, and let $g\in\mathbb C[\sigma]$. Then

$$
\left\langle \sum_{a\in s} h(a),\,g\right\rangle_F
=
\sum_{a\in s}\langle h(a),g\rangle_F.
$$

The parameters $s,h,g$ are explicit; $\sigma$ and $\iota$ are implicit.

Proof: this is `map_sum` applied to the additive homomorphism $L_g$ from D4.

## D7. `Formalism.REAL.fischerInner_sum_right`

Let $\iota$ be an arbitrary type, let $s$ be a finite set of elements of $\iota$, let $f\in\mathbb C[\sigma]$, and let $h:\iota\to\mathbb C[\sigma]$. Then

$$
\left\langle f,\,\sum_{a\in s} h(a)\right\rangle_F
=
\sum_{a\in s}\langle f,h(a)\rangle_F.
$$

The parameters $s,f,h$ are explicit; $\sigma$ and $\iota$ are implicit.

Proof: this is `map_sum` applied to the additive homomorphism $R_f$ from D5.

## D8. `Formalism.REAL.fischerInner_neg_left`

For $f,g\in\mathbb C[\sigma]$,

$$
\langle -f,g\rangle_F=-\langle f,g\rangle_F.
$$

Proof: apply `map_neg` to the additive homomorphism $L_g$ from D4.

## D9. `Formalism.REAL.fischerInner_neg_right`

For $f,g\in\mathbb C[\sigma]$,

$$
\langle f,-g\rangle_F=-\langle f,g\rangle_F.
$$

Proof: apply `map_neg` to the additive homomorphism $R_f$ from D5.

## D10. `Formalism.REAL.fischerInner_eq_star`

For $f,g\in\mathbb C[\sigma]$,

$$
\langle f,g\rangle_F
=
\overline{\langle g,f\rangle_F}.
$$

The parameters $f,g$ are explicit; $\sigma$ is implicit.

Proof: use D1 for the pair $(f,g)$ and for the pair $(g,f)$, both with the finite set $\operatorname{supp}(f)\cup\operatorname{supp}(g)$, using the appropriate subset inclusions. Rewrite the conjugate of the finite sum by `star_sum`. For each $m$ in the union, use the identities for conjugation of products and of natural-number casts, $\overline{\overline{x}}=x$, and ring commutativity to show the terms agree.

## D11. `Formalism.REAL.fischerInner_monomial_left`

Let $u:\sigma\to_0\mathbb N$, $c\in\mathbb C$, and $g\in\mathbb C[\sigma]$. Then

$$
\langle cX^u,g\rangle_F
=
c\,\overline{g_u}\,P(u).
$$

The parameters $u,c,g$ are explicit; $\sigma$ is implicit.

Proof: apply D1 with $s=\{u\}$, using `support_monomial_subset`. The sum over the singleton reduces to the term at $u$, and `coeff_monomial` evaluates the coefficient as $c$ because $u=u$.

## D12. `Formalism.REAL.prod_factorial_support_sub_single`

Assume a decidable equality on $\sigma$. Let $u:\sigma\to_0\mathbb N$, let $v:\sigma$, and assume

$$
u_v\ne 0.
$$

Let $\delta_v=\mathrm{single}(v,1)$, the finitely supported function equal to $1$ at $v$ and $0$ elsewhere. Then

$$
\prod_{k\in\operatorname{supp} u}(u_k)!
=
u_v\cdot
\prod_{k\in\operatorname{supp}(u-\delta_v)}
\bigl((u-\delta_v)_k\bigr)!.
$$

Here subtraction is the natural-valued pointwise subtraction on finitely supported functions; since $u_v\ne0$, the coefficient at $v$ decreases by $1$, while coefficients away from $v$ are unchanged. The parameters $u,v$ and the hypothesis $u_v\ne0$ are explicit; the decidable equality on $\sigma$ is an instance argument.

Proof: first show $\operatorname{supp}(u-\delta_v)\subseteq \operatorname{supp}(u)$. Then use `Finset.prod_subset` to replace the product over $\operatorname{supp}(u-\delta_v)$ by the same product over $\operatorname{supp}(u)$, because outside $\operatorname{supp}(u-\delta_v)$ the factors are $0!=1$. Since $u_v\ne0$, $v\in\operatorname{supp}(u)$. Use `Finset.mul_prod_erase` to split off the factor at $v$ in both products. On the erased support, every index $k$ satisfies $k\ne v$, so the coefficients of $u-\delta_v$ and $u$ agree. Finally use the factorial recurrence

$$
(u_v)! = u_v\cdot (u_v-1)!
$$

for $u_v>0$, i.e. `Nat.mul_factorial_pred`.

## D13. `Formalism.REAL.fischerInner_pderiv_left`

Assume a decidable equality on $\sigma$. Let $v:\sigma$ and $f,g\in\mathbb C[\sigma]$. Then

$$
\langle \partial_v f,g\rangle_F
=
\langle f,X_v g\rangle_F,
$$

where $\partial_v$ is formal partial differentiation with respect to $v$ and $X_v$ is the variable polynomial.

Proof: induct on $f$ using `MvPolynomial.induction_on'`.

For the monomial case $f=cX^u$: rewrite $\partial_v(cX^u)$ and apply D11 to both sides, together with the coefficient formula `coeff_X_mul'`. If $u_v=0$, then $v\notin\operatorname{supp}(u)$, and both sides simplify to $0$. If $u_v\ne0$, rewrite the product of factorials using D12 and then finish by casting to $\mathbb C$ and ring normalization.

For the additive case $f=p+q$: use the induction hypotheses for $p$ and $q$, the additivity of `pderiv`, and D2 to distribute $\langle\cdot,g\rangle_F$ over the sum. This gives the result for $p+q$.

## D14. `Formalism.REAL.fischerInner_X_mul_left`

Assume a decidable equality on $\sigma$. Let $v:\sigma$ and $f,g\in\mathbb C[\sigma]$. Then

$$
\langle X_v f,g\rangle_F
=
\langle f,\partial_v g\rangle_F.
$$

The parameters $v,f,g$ are explicit; the decidable equality on $\sigma$ is an instance argument.

Proof: use D10 twice and D13. More explicitly,

$$
\langle X_v f,g\rangle_F
=
\overline{\langle g,X_v f\rangle_F}
=
\overline{\langle \partial_v g,f\rangle_F}
=
\langle f,\partial_v g\rangle_F.
$$

The middle equality is D13 applied with $f$ replaced by $g$ and $g$ replaced by $f$.

## D15. `Formalism.REAL.fischerInner_oscillatorLower`

Let $M,n'\in\mathbb N$, $\epsilon:\operatorname{Fin}M\to\mathrm{Bool}$, $\epsilon':\operatorname{Fin}n'\to\mathrm{Bool}$, $i\in\operatorname{Fin}M$, $a\in\operatorname{Fin}n'$, and $f,g$ be complex polynomials in variables $\operatorname{Fin}M\times\operatorname{Fin}n'$. Then

$$
\langle \mathrm{bop}_{\epsilon,\epsilon',i,a}(f),g\rangle_F
=
s_{i,a}\,\langle f,\mathrm{bpl}_{\epsilon,\epsilon',i,a}(g)\rangle_F,
$$

where

$$
s_{i,a}=
\begin{cases}
1\in\mathbb C,&\text{if }\mathrm{sgnv}(\epsilon,\epsilon',i,a)\text{ is true},\\
-1\in\mathbb C,&\text{otherwise}.
\end{cases}
$$

All displayed parameters are explicit; $M,n'$ are implicit natural-number parameters.

Proof: unfold `bop` and `bpl` and split on the Boolean condition $\mathrm{sgnv}(\epsilon,\epsilon',i,a)$.

If the condition is true, then `bop` is the formal partial derivative $\partial_{(i,a)}$ and `bpl` is multiplication by the variable $X_{(i,a)}$. The sign is $1$, and the identity is exactly D13 with $v=(i,a)$.

If the condition is false, then `bop` is multiplication by $X_{(i,a)}$, while `bpl` is the negative of $\partial_{(i,a)}$. The sign is $-1$. Use D14 to rewrite

$$
\langle X_{(i,a)}f,g\rangle_F=\langle f,\partial_{(i,a)}g\rangle_F,
$$

and use D9 to account for the negative derivative inside the second argument. Ring normalization finishes.

## D16. `Formalism.REAL.fischerInner_oscillatorRaise`

With the same parameters as D15,

$$
\langle \mathrm{bpl}_{\epsilon,\epsilon',i,a}(f),g\rangle_F
=
s_{i,a}\,\langle f,\mathrm{bop}_{\epsilon,\epsilon',i,a}(g)\rangle_F,
$$

where $s_{i,a}$ is the same complex sign $1$ or $-1$ determined by $\mathrm{sgnv}(\epsilon,\epsilon',i,a)$.

Proof: unfold `bop` and `bpl` and split on $\mathrm{sgnv}(\epsilon,\epsilon',i,a)$.

If true, then `bpl` is multiplication by $X_{(i,a)}$, `bop` is $\partial_{(i,a)}$, and the sign is $1$. The identity is D14.

If false, then `bpl` is $-\partial_{(i,a)}$, `bop` is multiplication by $X_{(i,a)}$, and the sign is $-1$. Use D13 to move the derivative from the left argument to the right, and use D8 to move the negative sign on the left outside $\langle\cdot,g\rangle_F$. Ring normalization finishes.

## D17. `Formalism.REAL.signMatch_mul_left`

Let $\epsilon:\operatorname{Fin}M\to\mathrm{Bool}$, $\epsilon':\operatorname{Fin}n'\to\mathrm{Bool}$, $i,j\in\operatorname{Fin}M$, and $a\in\operatorname{Fin}n'$. In $\mathbb C$,

$$
(\text{sign of }\mathrm{sgnv}(\epsilon,\epsilon',i,a))
\cdot
(\text{sign of }\mathrm{sgnv}(\epsilon,\epsilon',j,a))
=
\iota(\operatorname{sgn}_\epsilon(i,j)),
$$

where each first factor is the complex number $1$ if the corresponding `sgnv` is true and $-1$ otherwise, $\operatorname{sgn}_\epsilon(i,j)\in\mathbb R$ is $1$ if $\epsilon_i=\epsilon_j$ and $-1$ otherwise, and $\iota:\mathbb R\to\mathbb C$ is the canonical cast.

Proof: unfold `sgnv` and `sgn`. Generalize the three Boolean values $\epsilon_i,\epsilon_j,\epsilon'_a$ and split into all cases; in each case `norm_num` verifies the equality.

## D18. `Formalism.REAL.signMatch_mul_right`

Let $\epsilon:\operatorname{Fin}M\to\mathrm{Bool}$, $\epsilon':\operatorname{Fin}n'\to\mathrm{Bool}$, $i\in\operatorname{Fin}M$, and $a,b\in\operatorname{Fin}n'$. In $\mathbb C$,

$$
(\text{sign of }\mathrm{sgnv}(\epsilon,\epsilon',i,b))
\cdot
(\text{sign of }\mathrm{sgnv}(\epsilon,\epsilon',i,a))
=
\iota(\operatorname{sgn}_{\epsilon'}(a,b)),
$$

where again the left factors are the complex signs $1$ or $-1$ determined by the corresponding `sgnv` values, and $\operatorname{sgn}_{\epsilon'}(a,b)\in\mathbb R$ is $1$ if $\epsilon'_a=\epsilon'_b$ and $-1$ otherwise.

Proof: unfold `sgnv` and `sgn`. Generalize the three Boolean values $\epsilon_i,\epsilon'_a,\epsilon'_b$ and split into all cases; `norm_num` checks each case.

## D19. `Formalism.REAL.fischerAdjointness_holds`

This theorem has no explicit arguments and concludes the proposition

$$
\texttt{FockAdj}.
$$

Thus it asserts that all adjointness identities collected in `FockAdj` hold.

Proof: expand `FockAdj` and fix arbitrary $M,n'$, $\epsilon,\epsilon'$, and $f,g$. The conclusion is a triple conjunction.

The first conjunct is exactly D15, applied for every $i\in\operatorname{Fin}M$ and $a\in\operatorname{Fin}n'$.

For the second conjunct, fix $i,j$. Expand `Eg` as the finite sum of compositions of the corresponding `bpl` and `bop` operators. Use the additivity results D6 and D7 to pull $\langle\cdot,\cdot\rangle_F$ through the finite sum and through the composition. For each summand indexed by $a$, first apply D16 to the outer `bpl` operator, then apply D15 to the inner `bop` operator. This produces the product of the two complex signs. D17 identifies that product with the complex cast of $\operatorname{sgn}_\epsilon(i,j)$. This yields

$$
\langle Eg_{\epsilon,\epsilon'}(i,j)(f),g\rangle_F
=
\iota(\operatorname{sgn}_\epsilon(i,j))\,
\langle f,Eg_{\epsilon,\epsilon'}(j,i)(g)\rangle_F.
$$

For the third conjunct, fix $a,b$. Expand `Eg'` as the negative of a finite sum of compositions of the corresponding `bpl` and `bop` operators. Use D8 and D9 to handle the outer negative signs, and D6 and D7 to distribute $\langle\cdot,\cdot\rangle_F$ through the finite sum. For each summand indexed by $i$, apply D16 to the `bpl` factor and then D15 to the `bop` factor, producing a product of two complex signs. D18 identifies that product with the complex cast of $\operatorname{sgn}_{\epsilon'}(a,b)$. Moving the overall negative sign through the finite sum gives

$$
\langle Eg'_{\epsilon,\epsilon'}(a,b)(f),g\rangle_F
=
\iota(\operatorname{sgn}_{\epsilon'}(a,b))\,
\langle f,Eg'_{\epsilon,\epsilon'}(b,a)(g)\rangle_F.
$$

Together these three conjuncts prove `FockAdj`.
