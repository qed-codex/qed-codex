---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsEquiv.lean"
declarations: ["Formalism.UG.P.csEquiv_mem", "Formalism.UG.P.csEquiv_main", "Formalism.UG.P.global_lattice_equiv_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e7895b0f4dcb8ac71f898dd179afe81f9a55e7abe5f5bec01b2db4cb5823c4b0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 3, "wrong": 1}
---

# Setting

The module is a `noncomputable section`. It opens `Matrix`, `TensorProduct`, `NumberField`, and `IsDedekindDomain`, and all declarations live in the namespace `Formalism.UG.P`. It also opens `Formalism.UG` and `Formalism.UG.CS`.

The ambient type variables are $F,E,n$, each lying in `Type` (not an arbitrary universe). The assumptions are:

- $F$ is a field and a number field;
- $E$ is a field and a number field;
- $E$ is an $F$-algebra;
- $n$ has a finite type and decidable equality.

Write

$$
\mathcal O_F=\operatorname{NumberField.RingOfIntegers}(F),\qquad
\mathcal O_E=\operatorname{NumberField.RingOfIntegers}(E),
$$

$$
A_F=\operatorname{FiniteAdeleRing}(\mathcal O_F,F),\qquad
A=E\otimes_F A_F.
$$

For a submodule $\Lambda\le_{\mathcal O_E} (n\to E)$, write $L_\Lambda$ for the submodule

$$
L_\Lambda
=
\operatorname{latS}\bigl(A_F,\,
\operatorname{tensInt}(A_F,\operatorname{intOE}(E),\operatorname{intAd}(F)),\,
\Lambda\bigr)
$$

of $n\to A$ appearing in the statements. Also write $\operatorname{inclE}:E\to A$ for the left tensor inclusion $E\to E\otimes_F A_F$.

All four declarations are theorems; there are no new definitions, structures, or classes in this module.

---

## D1. `Formalism.UG.P.csEquiv_bc_mulVec`

Let $\gamma\in GL_n(E)$ and let $x:n\to E$. Then, in $n\to A$,

$$
\bigl(\operatorname{bc}(\operatorname{inclE})(\gamma)\bigr)_{\mathrm{mat}}
\cdot
(\operatorname{inclE}\circ x)
=
\operatorname{inclE}\circ
\bigl(\gamma_{\mathrm{mat}}\cdot x\bigr).
$$

Here $\operatorname{bc}(\operatorname{inclE})(\gamma)$ is viewed as an $n\times n$ matrix over $A$, and $\gamma_{\mathrm{mat}}$ is the underlying matrix of $\gamma$ over $E$.

Proof: the equality is proved coordinatewise. For each coordinate, use that the ring homomorphism $\operatorname{inclE}$ commutes with finite matrix-vector multiplication (`RingHom.map_mulVec`); the result then follows by reflexivity.

---

## D2. `Formalism.UG.P.csEquiv_mem`

Let

$$
\Lambda\le_{\mathcal O_E}(n\to E),\qquad
\gamma\in GL_n(E),\qquad
g,k\in GL_n(A),
$$

and assume

$$
k\in \operatorname{stabGL}(L_\Lambda).
$$

Then for every $x:n\to E$,

$$
x\in
\operatorname{globLat}\bigl(\operatorname{bc}(\operatorname{inclE})(\gamma)\cdot g\cdot k,\Lambda\bigr)
$$

if and only if

$$
(\gamma^{-1})_{\mathrm{mat}}\cdot x
\in
\operatorname{globLat}(g,\Lambda).
$$

All products are in $GL_n(A)$, and $(\gamma^{-1})_{\mathrm{mat}}$ is the underlying matrix over $E$ of the inverse of $\gamma$.

Proof: first use that $\operatorname{stabGL}(L_\Lambda)$ is closed under inversion, so $k^{-1}\in\operatorname{stabGL}(L_\Lambda)$. Unfold the definition of `globLat`. The left-hand membership becomes

$$
\bigl((\operatorname{bc}(\operatorname{inclE})(\gamma)\cdot g\cdot k)^{-1}\bigr)_{\mathrm{mat}}
\cdot (\operatorname{inclE}\circ x)
\in L_\Lambda .
$$

Rewrite the inverse of the product as

$$
k^{-1}g^{-1}(\operatorname{bc}(\operatorname{inclE})(\gamma))^{-1},
$$

use that $\operatorname{bc}$ is a homomorphism so that
$(\operatorname{bc}(\operatorname{inclE})(\gamma))^{-1} =\operatorname{bc}(\operatorname{inclE})(\gamma^{-1})$,
and use associativity of matrix-vector multiplication. Then apply D1 to $\gamma^{-1}$, obtaining

$$
k^{-1}\cdot
\left(
g^{-1}\cdot
\bigl(\operatorname{inclE}\circ((\gamma^{-1})_{\mathrm{mat}}\cdot x)\bigr)
\right)
\in L_\Lambda .
$$

Since $k^{-1}$ stabilizes $L_\Lambda$, this is equivalent to

$$
g^{-1}\cdot
\bigl(\operatorname{inclE}\circ((\gamma^{-1})_{\mathrm{mat}}\cdot x)\bigr)
\in L_\Lambda ,
$$

which is exactly the membership
$(\gamma^{-1})_{\mathrm{mat}}\cdot x\in\operatorname{globLat}(g,\Lambda)$.

---

## D3. `Formalism.UG.P.csEquiv_main`

Let

$$
\Lambda\le_{\mathcal O_E}(n\to E),\qquad
\gamma\in GL_n(E),\qquad
g,k\in GL_n(A),
$$

and assume

$$
k\in \operatorname{stabGL}(L_\Lambda).
$$

Then, as submodules of $n\to E$ over $\mathcal O_E$,

$$
\operatorname{globLat}
\bigl(\operatorname{bc}(\operatorname{inclE})(\gamma)\cdot g\cdot k,\Lambda\bigr)
=
\operatorname{gmap}
\bigl(\operatorname{glEquiv}(\gamma),\,
\operatorname{globLat}(g,\Lambda)\bigr).
$$

Here `gmap` is taken with $K=E$, $R=\mathcal O_E$, and $V=n\to E$, so the right-hand side is the image of the $\mathcal O_E$-submodule $\operatorname{globLat}(g,\Lambda)$ under the linear equivalence $\operatorname{glEquiv}(\gamma)$, restricted to scalars from $\mathcal O_E$.

Proof: prove equality by extensionality on $x:n\to E$. By D2, the left-hand membership is equivalent to

$$
(\gamma^{-1})_{\mathrm{mat}}\cdot x
\in
\operatorname{globLat}(g,\Lambda).
$$

Unfold `gmap` as the image of a submodule under a linear map, so the right-hand membership is

$$
\exists y\in\operatorname{globLat}(g,\Lambda),\quad
\operatorname{glEquiv}(\gamma)(y)=x.
$$

Use `Formalism.UG.P.glEquiv_apply'`, which identifies $\operatorname{glEquiv}(\gamma)(y)$ with matrix multiplication $\gamma_{\mathrm{mat}}\cdot y$.

- If $(\gamma^{-1})_{\mathrm{mat}}\cdot x\in\operatorname{globLat}(g,\Lambda)$, choose
  $y=(\gamma^{-1})_{\mathrm{mat}}\cdot x$. Then
  $\gamma_{\mathrm{mat}}\cdot y=x$ by associativity of matrix-vector multiplication and $\gamma\gamma^{-1}=1$.
- Conversely, if $x=\gamma_{\mathrm{mat}}\cdot y$ for some
  $y\in\operatorname{globLat}(g,\Lambda)$, then
  $(\gamma^{-1})_{\mathrm{mat}}\cdot x=y$ by associativity and $\gamma^{-1}\gamma=1$.

Thus the two submodules have the same elements.

---

## D4. `Formalism.UG.P.global_lattice_equiv_holds`

This theorem states the proposition `Formalism.UG.CS.GlobLatEquiv`. Explicitly, for every choice of

- number fields $F,E$, with $E$ an $F$-algebra;
- a finite type $n$ with decidable equality;
- a submodule $\Lambda\le_{\mathcal O_E}(n\to E)$;
- $\gamma\in GL_n(E)$;
- $g,k\in GL_n(A)$;
- a hypothesis $k\in\operatorname{stabGL}(L_\Lambda)$,

one has

$$
\operatorname{globLat}
\bigl(\operatorname{bc}(\operatorname{inclE})(\gamma)\cdot g\cdot k,\Lambda\bigr)
=
\operatorname{gmap}
\bigl(\operatorname{glEquiv}(\gamma),\,
\operatorname{globLat}(g,\Lambda)\bigr).
$$

All types $F,E,n$ are in `Type`.

Proof: introduce the arbitrary $F,E,n,\Lambda,\gamma,g,k$ and the hypothesis
$k\in\operatorname{stabGL}(L_\Lambda)$, then apply D3, `Formalism.UG.P.csEquiv_main`, with those parameters.
