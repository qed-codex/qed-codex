---
module: "src/Formalism/PeriodIntegrals/CharIdem.lean"
declarations: ["PI.CharIdem.charIdem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c8a926528e0602b8487ec702138b470e9cf81fd16895f50ccaadc7896592aaf3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 1, "wrong": 1}
---

# Setting

The module is in the namespace `PI.CharIdem`, with `CategoryTheory` opened. An implicit ambient type variable $G$ is assumed to lie in `Type` (universe $0$), equipped with a group structure and a finite-type structure. Thus, for the first two definitions, $G$ is an implicit finite group, and a finite-dimensional complex representation $V$ of $G$ is an explicit parameter.

The definitions `PI.CharIdem.charIdem` and `PI.CharIdem.act` are noncomputable. The definition `PI.CharIdem.CharIdem` is an ordinary definition of a proposition. The proposition `CharIdem` rebinds its own variable $G$ inside a universal quantifier, so it has no ambient parameters.

## D1. `PI.CharIdem.charIdem`

For an implicit finite group $G$ and an explicit finite-dimensional complex representation $V$ of $G$, `charIdem V` is an element of the group algebra $\mathbb C[G]$, defined by

$$
\operatorname{charIdem}(V)
=
\sum_{g\in G}
\frac{\dim_{\mathbb C} V}{|G|}\,\chi_V(g^{-1})\,g,
$$

where:

- the sum is taken in the monoid algebra $\mathbb C[G]$;
- $\dim_{\mathbb C} V$ is the complex dimension of the underlying vector space of $V$, regarded as a complex number;
- $|G|$ is the cardinality of $G$, regarded as a complex number;
- $\chi_V(g^{-1})$ is the character value of $V$ at $g^{-1}$;
- the coefficient of the basis element $g$ is therefore
  

$$
\frac{\dim_{\mathbb C} V}{|G|}\,\chi_V(g^{-1}).
$$

Equivalently, in Lean's monoid-algebra notation, it is the sum over all $g\in G$ of the basis element at $g$ with coefficient

$$
\left(\frac{\dim_{\mathbb C} V}{|G|}\right)\chi_V(g^{-1}).
$$

## D2. `PI.CharIdem.act`

For an implicit finite group $G$ and an explicit finite-dimensional complex representation $V$ of $G$, `act V` is a $\mathbb C$-algebra homomorphism

$$
\operatorname{act}(V)\colon \mathbb C[G]\longrightarrow \operatorname{End}_{\mathbb C}(V),
$$

where $\operatorname{End}_{\mathbb C}(V)$ is the algebra of $\mathbb C$-linear endomorphisms of $V$.

It is defined from the representation homomorphism

$$
V.\rho\colon G\to \operatorname{End}_{\mathbb C}(V)
$$

by the universal property of the monoid algebra: the unique $\mathbb C$-algebra homomorphism sending each basis element $g\in G$ to the endomorphism $V.\rho(g)$. Thus, for a formal linear combination $\sum_g a_g g$, one has

$$
\operatorname{act}(V)\left(\sum_g a_g g\right)
=
\sum_g a_g\, V.\rho(g).
$$

## D3. `PI.CharIdem.CharIdem`

`CharIdem` is a closed proposition, with no explicit parameters. It states that for every type $G$ in `Type` equipped with a group structure and a finite-type structure, and for every pair of finite-dimensional complex representations $V,W$ of $G$, if $V$ is simple and $W$ is simple, then all five of the following statements hold, in this order:

1. $\operatorname{act}(V)(\operatorname{charIdem}(V)) = 1$, where $1$ is the identity endomorphism of $V$.

2. If the type of isomorphisms $V \cong W$ is empty, then
   

$$
\operatorname{act}(W)(\operatorname{charIdem}(V)) = 0,
$$

   where $0$ is the zero endomorphism of $W$.

3. $\operatorname{charIdem}(V)$ is idempotent:
   

$$
\operatorname{charIdem}(V)\cdot \operatorname{charIdem}(V)
   =
   \operatorname{charIdem}(V)
$$

   in $\mathbb C[G]$.

4. $\operatorname{charIdem}(V)$ is central in $\mathbb C[G]$:
   

$$
\operatorname{charIdem}(V)\cdot x
   =
   x\cdot \operatorname{charIdem}(V)
$$

   for every $x\in \mathbb C[G]$.

5. If the type of isomorphisms $V \cong W$ is empty, then
   

$$
\operatorname{charIdem}(V)\cdot \operatorname{charIdem}(W)=0
$$

   in $\mathbb C[G]$.

Thus `CharIdem` asserts the standard formal properties of the central idempotent associated to a simple finite-dimensional complex representation, for every finite group and every pair of simple representations.
