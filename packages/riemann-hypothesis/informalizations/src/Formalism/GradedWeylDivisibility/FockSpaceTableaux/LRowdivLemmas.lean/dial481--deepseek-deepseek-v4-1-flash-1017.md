---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LRowdivLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.rowDiv_add", "Formalism.GradedWeylDivisibility.rowDiv_smul", "Formalism.GradedWeylDivisibility.rowDivL", "Formalism.GradedWeylDivisibility.rowDivL_apply", "Formalism.GradedWeylDivisibility.applyWord_nil", "Formalism.GradedWeylDivisibility.applyWord_cons"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8996b15e9b965085f8332901f9ab064f0ebb1242a875010db1bbe16f57f1705d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

This module is a noncomputable section. It opens the multivariate polynomial namespace and works throughout in the namespace `Formalism.GradedWeylDivisibility`.

Throughout, $R$ denotes a type in an arbitrary universe equipped with a commutative ring structure, i.e. a universe-polymorphic commutative ring, not a ring forced into the specific universe `Type`. For natural numbers $r,n$, the ambient polynomial ring is the multivariate polynomial ring over $R$ with variables indexed by $\operatorname{Fin} r \times \operatorname{Fin} n$. We denote this ring by $P_{r,n,R}$.

The module uses the previously available declarations `Formalism.GradedWeylDivisibility.rowDiv` and `Formalism.GradedWeylDivisibility.applyWord` as in the reference material. No further ambient assumptions are imposed.

---

## D1. `Formalism.GradedWeylDivisibility.rowDiv_add`

Let $R$ be an explicit commutative ring, let $r,n$ be implicit natural numbers, let $a,b:\operatorname{Fin} r$, let $k:\mathbb{N}$, and let

$$
f,g\in P_{r,n,R}.
$$

Then

$$
\operatorname{rowDiv}(R,a,b,k)(f+g)
=
\operatorname{rowDiv}(R,a,b,k)(f)+\operatorname{rowDiv}(R,a,b,k)(g).
$$

The proof unfolds the definition of `rowDiv` and uses that the map `rowGen` is additive, together with additivity of the coefficient functional on polynomials. In Lean the proof is a simplification using `rowDiv`, `map_add`, and `Polynomial.coeff_add`.

---

## D2. `Formalism.GradedWeylDivisibility.rowDiv_smul`

Let $R$ be an explicit commutative ring, let $r,n$ be implicit natural numbers, let $a,b:\operatorname{Fin} r$, let $k:\mathbb{N}$, let $c:R$, and let

$$
f\in P_{r,n,R}.
$$

Then

$$
\operatorname{rowDiv}(R,a,b,k)(c\cdot f)
=
c\cdot \operatorname{rowDiv}(R,a,b,k)(f),
$$

where the scalar multiplication is the usual $R$-module structure on the polynomial ring.

The proof unfolds the definition of `rowDiv` and uses that `rowGen` is $R$-linear, so it sends $c\cdot f$ to $c\cdot \operatorname{rowGen}(f)$, together with the corresponding scalar property of polynomial coefficients. In Lean the proof is a simplification using `rowDiv`, `map_smul`, and `Polynomial.coeff_smul`.

---

## D3. `Formalism.GradedWeylDivisibility.rowDivL`

Let $R$ be an explicit commutative ring, let $r,n$ be implicit natural numbers, let $a,b:\operatorname{Fin} r$, and let $k:\mathbb{N}$. The declaration defines an $R$-linear map

$$
\operatorname{rowDivL}(R,a,b,k):
P_{r,n,R}\longrightarrow P_{r,n,R}.
$$

Its underlying function is

$$
f\longmapsto \operatorname{rowDiv}(R,a,b,k)(f).
$$

Its additivity field is exactly the theorem `Formalism.GradedWeylDivisibility.rowDiv_add`, and its compatibility with scalar multiplication is exactly the theorem `Formalism.GradedWeylDivisibility.rowDiv_smul`.

Thus `rowDivL R a b k` is the linear-map version of the function `rowDiv R a b k`.

---

## D4. `Formalism.GradedWeylDivisibility.rowDivL_apply`

Let $R$ be an explicit commutative ring, let $r,n$ be implicit natural numbers, let $a,b:\operatorname{Fin} r$, let $k:\mathbb{N}$, and let

$$
f\in P_{r,n,R}.
$$

Then

$$
\operatorname{rowDivL}(R,a,b,k)(f)
=
\operatorname{rowDiv}(R,a,b,k)(f).
$$

The proof is by reflexivity: the underlying function of `rowDivL R a b k` was defined to be exactly `rowDiv R a b k`. The theorem is tagged with the `simp` attribute.

---

## D5. `Formalism.GradedWeylDivisibility.applyWord_nil`

Let $R$ be an explicit commutative ring, let $r,n$ be implicit natural numbers, and let

$$
f\in P_{r,n,R}.
$$

Then

$$
\operatorname{applyWord}(R,[])(f)=f,
$$

where $[]$ is the empty list of triples.

The proof is by reflexivity, because `applyWord` is defined by folding a list from the right, and the right fold over the empty list returns the initial polynomial $f$.

---

## D6. `Formalism.GradedWeylDivisibility.applyWord_cons`

Let $R$ be an explicit commutative ring, let $r,n$ be implicit natural numbers, let

$$
x\in \operatorname{Fin} r \times \operatorname{Fin} r \times \mathbb{N}
$$

be a triple, associated as $\operatorname{Fin} r \times (\operatorname{Fin} r \times \mathbb{N})$, let

$$
w:\operatorname{List}(\operatorname{Fin} r \times \operatorname{Fin} r \times \mathbb{N})
$$

be a list of such triples, and let

$$
f\in P_{r,n,R}.
$$

Write the three components of $x$ as

$$
x_1=x.1:\operatorname{Fin} r,\qquad
x_2=x.2.1:\operatorname{Fin} r,\qquad
x_3=x.2.2:\mathbb{N}.
$$

Then

$$
\operatorname{applyWord}(R,x::w)(f)
=
\operatorname{rowDiv}(R,x_1,x_2,x_3)
\bigl(\operatorname{applyWord}(R,w)(f)\bigr).
$$

The proof is by reflexivity, because `applyWord` is defined by folding a list from the right: on a cons $x::w$, the first step applies the `rowDiv` encoded by $x$ to the result of processing the tail $w$.
