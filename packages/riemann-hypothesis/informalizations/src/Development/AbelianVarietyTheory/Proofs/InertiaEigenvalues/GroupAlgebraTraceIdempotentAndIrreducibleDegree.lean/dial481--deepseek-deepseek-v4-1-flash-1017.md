---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/GroupAlgebraTraceIdempotentAndIrreducibleDegree.lean"
declarations: ["GlobalTheory.GLq.TrIdem.zOf_coeff", "GlobalTheory.GLq.TrIdem.coeff_mul_zOf_one", "GlobalTheory.GLq.TrIdem.irr_one_pos"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0bbdd468a9a7e816f20992214fdcdd47dcd539ad4c1f7e1ccfd4be0c5c68a19f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 2, "verified": 3, "wrong": 1}
---

# Setting

The module uses classical logic (`open scoped Classical`). It opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`; these openings add no mathematical assumptions. Declarations D1–D5 lie in the namespace `GlobalTheory.GLq.TrIdem`. After that namespace is closed, D6 lies in the parent namespace `GlobalTheory.GLq`.

All declarations in the module are theorems; there are no new definitions, structures, classes, or instances. No declaration is marked noncomputable. Whenever a group type $G$ occurs below, it is an arbitrary type in Lean’s `Type` (i.e. `Type 0`), not a type living in an arbitrary universe. The scalar field is $\mathbb C$. We write $|G|$ for the cardinality of a finite group, viewed as a complex number, and $1$ for the identity element of a group or the identity coefficient index. We use $\operatorname{tr}(a,\chi)$ for the reference function `GlobalTheory.GLq.tr a χ`, and $zOf(\chi)$ for `GlobalTheory.GLq.zOf χ`.

## D1. `GlobalTheory.GLq.TrIdem.zOf_coeff`

Let $G$ be a type in `Type` with a group structure and a `Fintype` instance. Let $\chi : G \to \mathbb C$ and $y : G$. Then the coefficient of $y$ in $zOf(\chi)$, considered as an element of the monoid algebra $\mathbb C[G]$, is

$$
\operatorname{coeff}_y(zOf(\chi))
=
\frac{\chi(1)}{|G|}\chi(y^{-1}).
$$

The parameters $G$, its group structure, and its finiteness are implicit; $\chi$ and $y$ are explicit.

Proof: expand $zOf(\chi)$ as the finite sum of monoid-algebra basis elements. The coefficient of a sum is the sum of coefficients, and the coefficient of the basis element indexed by $x$, evaluated at $y$, is $1$ when $x=y$ and $0$ otherwise. Only the term with $x=y$ remains, giving the displayed formula. The proof uses the coefficient-of-sum and single-basis-element simplification lemmas, and no earlier result from this module.

## D2. `GlobalTheory.GLq.TrIdem.coeff_mul_zOf_one`

Let $G$ be a type in `Type` with a group structure and a `Fintype` instance. Let $a \in \mathbb C[G]$ and let $\chi : G \to \mathbb C$. Then

$$
\operatorname{coeff}_1(a \cdot zOf(\chi))
=
\frac{\chi(1)}{|G|}\operatorname{tr}(a,\chi).
$$

Here the coefficient is taken at the identity element $1$ of $G$.

Proof: expand the coefficient of the product $a \cdot zOf(\chi)$ using the formula for coefficients of multiplication in the monoid algebra. This gives a finite double sum over group elements $x,y$ with the condition $xy=1$. Rewrite the finite-support sums as sums over all of $G$. Apply D1, `zOf_coeff`, to replace the coefficient of $zOf(\chi)$ at $y$ by $\chi(1)/|G|\,\chi(y^{-1})$. The condition $xy=1$ forces $y=x^{-1}$, and the inverse-inverse simplification turns the term into $\chi(1)/|G|\,\chi(x)$. Factoring the constant $\chi(1)/|G|$ out of the sum leaves $\sum_x a.\mathrm{coeff}_x\,\chi(x)$, which is $\operatorname{tr}(a,\chi)$ by definition. The final rearrangement is by ring identities.

## D3. `GlobalTheory.GLq.TrIdem.trace_asAlgebraHom`

Let $G$ be a type in `Type` with a group structure and a `Fintype` instance. Let $V$ be a finite-dimensional complex representation of $G$, and let $a \in \mathbb C[G]$. Then the trace over $\mathbb C$ of the endomorphism of the underlying vector space $V$ obtained by applying the representation algebra homomorphism associated to $V$ to $a$ equals $\operatorname{tr}(a, V.\mathrm{character})$. In symbols,

$$
\operatorname{trace}_{\mathbb C,V}
\bigl(\operatorname{asAlgebraHom}(V.\rho)(a)\bigr)
=
\operatorname{tr}(a, V.\mathrm{character}).
$$

Proof: unfold the right-hand side $\operatorname{tr}(a,V.\mathrm{character})$ as the finite sum $\sum_x a.\mathrm{coeff}_x \cdot V.\mathrm{character}(x)$. Unfold the left-hand side using the definition of the algebra homomorphism associated to the representation, so that $a$ acts as the finite sum $\sum_x a.\mathrm{coeff}_x \cdot \rho_V(x)$. The trace is linear over finite sums, so it becomes the same finite sum of scalar multiples of traces of $\rho_V(x)$. The character $V.\mathrm{character}(x)$ is by definition the trace of $\rho_V(x)$, so the two sides agree. The proof uses the definitions of `Representation.asAlgebraHom`, `MonoidAlgebra.lift_apply`, and `FDRep.character`, together with finite-sum and `map_sum` simplifications.

## D4. `GlobalTheory.GLq.TrIdem.tr_idem_nat`

Let $G$ be a type in `Type` with a group structure and a `Fintype` instance. Let $a \in \mathbb C[G]$ and let $\chi : G \to \mathbb C$. Assume that $a^2=a$ and that $\chi$ is a character, i.e. $IsChar(\chi)$. Then there exists a natural number $n$ such that

$$
\operatorname{tr}(a,\chi)=n.
$$

Proof: from $IsChar(\chi)$, obtain a finite-dimensional complex representation $V$ whose character equals $\chi$. Let $f$ be the image of $a$ under the representation algebra homomorphism associated to $V$. The idempotence $a^2=a$ implies $f^2=f$. Choose

$$
n=\operatorname{finrank}_{\mathbb C}(\operatorname{range} f).
$$

By D3, `trace_asAlgebraHom`, the trace of $f$ equals $\operatorname{tr}(a,V.\mathrm{character})$. Since $V.\mathrm{character}=\chi$, this is $\operatorname{tr}(a,\chi)$. Because $f$ is an idempotent linear endomorphism, it is the projection onto its range, and the trace of this projection equals the dimension of its range. Hence $\operatorname{tr}(a,\chi)=n$. The proof uses D3 and the trace property of idempotent endomorphisms.

## D5. `GlobalTheory.GLq.TrIdem.irr_one_pos`

Let $G$ be a type in `Type` with a group structure; no finiteness assumption on $G$ is used. Let $\chi : G \to \mathbb C$. Assume that $\chi$ is irreducible, i.e. $IsIrr(\chi)$. Then there exists a natural number $d$ such that

$$
0<d
\quad\text{and}\quad
\chi(1)=d.
$$

Proof: from $IsIrr(\chi)$, obtain a simple finite-dimensional complex representation $V$ whose character is $\chi$. Choose

$$
d=\operatorname{finrank}_{\mathbb C} V.
$$

If $d=0$, then the underlying vector space of $V$ is a subsingleton, so the identity endomorphism of $V$ equals the zero endomorphism. This would make $V$ a zero object in the category of finite-dimensional representations, contradicting simplicity. Hence $d>0$. Finally, the character of a finite-dimensional representation at the identity equals its dimension, i.e. `FDRep.char_one` gives $V.\mathrm{character}(1)=\operatorname{finrank}_{\mathbb C} V=d$. Since $V.\mathrm{character}=\chi$, we get $\chi(1)=d$. The proof uses `FDRep.char_one`, `CategoryTheory.Simple.not_isZero`, `CategoryTheory.Limits.IsZero.iff_id_eq_zero`, and the characterization of zero finrank by subsingleton modules.

## D6. `GlobalTheory.GLq.trIdem`

For every type $G$ in `Type` with a group structure and a `Fintype` instance, every $a \in \mathbb C[G]$, and every $\chi : G \to \mathbb C$, the following right-associated conjunction of three assertions holds, in this order:

1. If $a^2=a$ and $IsChar(\chi)$, then there exists $n:\mathbb N$ such that
   

$$
\operatorname{tr}(a,\chi)=n.
$$

2. If $IsIrr(\chi)$, then there exists $d:\mathbb N$ such that
   

$$
0<d
   \quad\text{and}\quad
   \chi(1)=d.
$$

3. The coefficient identity
   

$$
\operatorname{coeff}_1(a\cdot zOf(\chi))
   =
   \frac{\chi(1)}{|G|}\operatorname{tr}(a,\chi)
$$

   holds.

Proof: this theorem simply packages the three preceding results. The first conjunct is exactly D4, `tr_idem_nat`, applied to $a$ and $\chi$. The second conjunct is exactly D5, `irr_one_pos`, applied to $\chi$. The third conjunct is exactly D2, `coeff_mul_zOf_one`, applied to $a$ and $\chi$. No additional arguments are used.
