---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LFocksLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.LFocks_C_mul_left", "Formalism.GradedWeylDivisibility.LFocks_C_mul_right", "Formalism.GradedWeylDivisibility.LFocks_C_left", "Formalism.GradedWeylDivisibility.LFocks_sub_X", "Formalism.GradedWeylDivisibility.LFocks_sub_C", "Formalism.GradedWeylDivisibility.LFocks_constantCoeff_sub", "Formalism.GradedWeylDivisibility.LFocks_sub_comp", "Formalism.GradedWeylDivisibility.LFocks_sub_one", "Formalism.GradedWeylDivisibility.LFocks_pderiv_sub"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "07625079cee982538d4edb3bc9f6d01fd39cad0d874d4d423bdec81fa16ef9bd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.GradedWeylDivisibility`. It opens the namespaces `MvPolynomial` and `Formalism.REAL`.

Throughout, $\sigma$ is an implicit type variable in an arbitrary universe. We write

$$
P_\sigma=\operatorname{MvPolynomial}(\sigma,\mathbb C)=\mathbb C[X_s:s\in\sigma],
$$

the polynomial ring over $\mathbb C$ in variables indexed by $\sigma$. The symbol $C$ denotes the constant-polynomial map, $X_i$ denotes the variable polynomial for $i\in\sigma$, `constantCoeff` denotes the constant coefficient, and $\partial_i$ denotes the formal partial derivative `pderiv i`. The star operation on $\mathbb C$ is complex conjugation.

The symbols $\operatorname{fockF}$ and $\operatorname{sub}$ refer to the referenced declarations `Formalism.REAL.fockF` and `Formalism.GradedWeylDivisibility.sub`, respectively. For matrices, $*$ denotes matrix multiplication, $1$ denotes the identity matrix, `.comp` denotes composition of algebra homomorphisms, and `AlgHom.id` denotes the identity algebra homomorphism.

For D1–D3, no finiteness or decidable-equality assumption is made on $\sigma$. From D4 onward, $\sigma$ is assumed finite via an implicit `Fintype σ` instance; all sums over $\sigma$ are then finite sums. From D8 onward, $\sigma$ is additionally assumed to have decidable equality via an implicit `DecidableEq σ` instance.

## D1. `Formalism.GradedWeylDivisibility.LFocks_C_mul_left`

For any type $\sigma$, any $c\in\mathbb C$, and any $f,g\in P_\sigma$,

$$
\operatorname{fockF}(C(c)f,g)=c\,\operatorname{fockF}(f,g).
$$

Proof: rewrite $C(c)f$ as the scalar multiple $c\bullet f$ using `MvPolynomial.C_mul'`. Then apply the support-sum formula `Formalism.REAL.fischerInner_eq_sum_of_subset` to the first argument $c\bullet f$ and the finite set $f.\mathrm{support}$, which is valid because the support of $c\bullet f$ is contained in that of $f$, using `support_smul`. After unfolding $\operatorname{fockF}$, distribute the scalar over the finite sum using `Finset.mul_sum`. The equality is reduced termwise using the coefficient formula for scalar multiples, `coeff_smul`, then `smul_eq_mul`, and finally ring simplification.

## D2. `Formalism.GradedWeylDivisibility.LFocks_C_mul_right`

For any type $\sigma$, any $c\in\mathbb C$, and any $f,g\in P_\sigma$,

$$
\operatorname{fockF}(f,C(c)g)=\overline c\,\operatorname{fockF}(f,g),
$$

where $\overline c=\operatorname{star} c$.

Proof: unfold $\operatorname{fockF}$ and use the coefficient rule `coeff_C_mul` for multiplying a polynomial by a constant. Then use compatibility of conjugation with multiplication, `star_mul'`, and distribute the scalar over the finite sum using `Finset.mul_sum`. Each summand is then rearranged by commutativity and ring simplification.

## D3. `Formalism.GradedWeylDivisibility.LFocks_C_left`

For any type $\sigma$, any $a\in\mathbb C$, and any $g\in P_\sigma$,

$$
\operatorname{fockF}(C(a),g)
=
a\,\overline{\operatorname{constantCoeff}(g)}.
$$

Proof: view $C(a)$ as the monomial at the zero exponent, using `C_apply`. Apply the referenced formula `Formalism.REAL.fischerInner_monomial_left` with exponent $0$ and coefficient $a$. The support of the zero exponent is empty, so `Finsupp.support_zero`, `Finset.prod_empty`, and `Nat.cast_one` simplify the factorial product to $1$, and `mul_one` removes it. Finally identify the coefficient at the zero exponent with the constant coefficient via `constantCoeff_eq`.

## D4. `Formalism.GradedWeylDivisibility.LFocks_sub_X`

Let $\sigma$ be a finite type, let $U$ be a complex matrix indexed by $\sigma$, and let $i\in\sigma$. Then

$$
\operatorname{sub}(U)(X_i)
=
\sum_{j\in\sigma} C(U_{ij})\,X_j.
$$

Proof: unfold the referenced definition of `sub` and apply `MvPolynomial.aeval_X`, which gives the value of the corresponding algebra homomorphism on the variable $X_i$.

## D5. `Formalism.GradedWeylDivisibility.LFocks_sub_C`

Let $\sigma$ be a finite type, let $U$ be a complex matrix indexed by $\sigma$, and let $a\in\mathbb C$. Then

$$
\operatorname{sub}(U)(C(a))=C(a).
$$

Proof: unfold the referenced definition of `sub`, then use `MvPolynomial.aeval_C` and `algebraMap_eq` to show that the induced algebra homomorphism fixes constants.

## D6. `Formalism.GradedWeylDivisibility.LFocks_constantCoeff_sub`

Let $\sigma$ be a finite type, let $U$ be a complex matrix indexed by $\sigma$, and let $g\in P_\sigma$. Then

$$
\operatorname{constantCoeff}(\operatorname{sub}(U)(g))
=
\operatorname{constantCoeff}(g).
$$

Proof: proceed by polynomial induction using `MvPolynomial.induction_on`.

1. For constants $g=C(a)$, use D5, `Formalism.GradedWeylDivisibility.LFocks_sub_C`.

2. For a sum $g=p+q$, use additivity of `sub` and of `constantCoeff`, and then apply the induction hypotheses for $p$ and $q$.

3. For a product of the form $pX_i$, use multiplicativity of `sub` and of `constantCoeff`, rewrite $\operatorname{sub}(U)(X_i)$ using D4, and simplify. Both sides have zero constant coefficient because the resulting expressions contain a positive-degree variable.

## D7. `Formalism.GradedWeylDivisibility.LFocks_sub_comp`

Let $\sigma$ be a finite type, and let $A,B$ be complex matrices indexed by $\sigma$. Then, as $\mathbb C$-algebra endomorphisms of $P_\sigma$,

$$
(\operatorname{sub}(A))\circ(\operatorname{sub}(B))
=
\operatorname{sub}(B A),
$$

where the composition means first applying $\operatorname{sub}(B)$, then $\operatorname{sub}(A)$, and $B A$ is the matrix product with entries $(B A)_{ik}=\sum_j B_{ij}A_{jk}$.

Proof: use `MvPolynomial.algHom_ext`, which reduces equality of algebra homomorphisms to equality on the variables $X_i$. For a fixed $i$, evaluate the left side on $X_i$. By D4 applied to $B$, then by D4 applied to $A$, and using D5 for constants, the left side becomes

$$
\sum_j C(B_{ij})\sum_k C(A_{jk})X_k.
$$

The right side, again by D4, is

$$
\sum_k C\!\left((B A)_{ik}\right)X_k
=
\sum_k C\!\left(\sum_j B_{ij}A_{jk}\right)X_k.
$$

Rewrite matrix multiplication entries with `Matrix.mul_apply`, distribute constants and finite sums, interchange the two finite sums using `Finset.sum_comm`, and finish by ring simplification of coefficients.

## D8. `Formalism.GradedWeylDivisibility.LFocks_sub_one`

Let $\sigma$ be a finite type with decidable equality. Then

$$
\operatorname{sub}(1)
=
\operatorname{AlgHom.id}_{\mathbb C}(P_\sigma),
$$

where $1$ is the identity matrix indexed by $\sigma$.

Proof: use `MvPolynomial.algHom_ext` and check equality on each variable $X_i$. By D4,

$$
\operatorname{sub}(1)(X_i)
=
\sum_j C(1_{ij})X_j.
$$

Using `Matrix.one_apply`, the matrix entry $1_{ij}$ is $1$ when $j=i$ and $0$ otherwise, so the sum simplifies to $X_i$, which is the value of the identity algebra homomorphism.

## D9. `Formalism.GradedWeylDivisibility.LFocks_pderiv_sub`

Let $\sigma$ be a finite type with decidable equality, let $V$ be a complex matrix indexed by $\sigma$, let $i\in\sigma$, and let $g\in P_\sigma$. Then

$$
\partial_i\bigl(\operatorname{sub}(V)(g)\bigr)
=
\sum_{j\in\sigma}
C(V_{ji})\,\operatorname{sub}(V)(\partial_j g).
$$

Proof: proceed by polynomial induction using `MvPolynomial.induction_on`.

1. For a constant $g=C(a)$, both sides vanish: the derivative of a constant is zero, and `sub` fixes constants by D5.

2. For a sum $g=p+q$, use additivity of `sub`, of $\partial_i$, and of finite sums. Then apply the induction hypotheses for $p$ and $q$.

3. For a product $g=pX_k$, first establish two auxiliary facts.

   - One has
     

$$
\partial_i\bigl(\operatorname{sub}(V)(X_k)\bigr)=C(V_{ki}).
$$

     This follows from D4, linearity of the formal derivative over the finite sum, the formula for derivatives of variables, and the Kronecker-delta simplification.

   - For every $j$,
     

$$
\operatorname{sub}(V)(\partial_j X_k)
     =
     \begin{cases}
     1,&j=k,\\
     0,&j\neq k.
     \end{cases}
$$

     Indeed, $\partial_j X_k$ is $1$ when $j=k$ and $0$ otherwise, and `sub` fixes constants by D5.

   Now compute the left side using multiplicativity of `sub` and the product rule for `pderiv`:
   

$$
\partial_i\bigl(\operatorname{sub}(V)(p)\operatorname{sub}(V)(X_k)\bigr)
   =
   \partial_i\bigl(\operatorname{sub}(V)(p)\bigr)\operatorname{sub}(V)(X_k)
   +
   \operatorname{sub}(V)(p)\,
   \partial_i\bigl(\operatorname{sub}(V)(X_k)\bigr).
$$

   Replace the first derivative using the induction hypothesis for $p$, and replace the second factor using the first auxiliary fact above.

   On the right side, expand
   

$$
\partial_j(pX_k)
   =
   (\partial_j p)X_k+p\,\partial_j X_k,
$$

   apply `sub` multiplicatively and additively, and use the second auxiliary fact. After distributing finite sums, the first part matches the first part of the left side via the induction hypothesis and distributivity, while the second part collapses to $C(V_{ki})\operatorname{sub}(V)(p)$. Commutativity and ring simplification finish the equality.
