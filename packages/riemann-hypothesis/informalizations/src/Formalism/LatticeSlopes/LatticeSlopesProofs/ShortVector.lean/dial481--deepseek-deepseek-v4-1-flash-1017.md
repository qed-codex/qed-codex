---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/ShortVector.lean"
declarations: ["Formalism.F.covol_eq_of_linearEquiv_inner", "Formalism.F.shortVector_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6e40ac26f18abb9ffb170ee666cd27490d70f4627aac484e8b5acff09d3c2586", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

This module is a `noncomputable` section in the namespace `Formalism.F`. It opens `Module`, `Submodule`, and `MeasureTheory`, and declares a universe `u`. The module contains only the three theorems below. D1 is universe-polymorphic in its ambient spaces $E$ and $F$. D2 uses a type $W$ in universe `u` and assumes a proof of `Formalism.F.CovolEqCovolume.{u}`. D3 also works at universe `u` and concludes `Formalism.F.ShortVector.{u}`. No type is forced to lie specifically in `Type 0`; the only fixed universe parameter is `u` where explicitly indicated. The symbols `Formalism.F.covol`, `Formalism.F.rk`, `Formalism.F.CovolEqCovolume`, and `Formalism.F.ShortVector` are the reference declarations. Real powers are `Real.rpow`.

## D1. `Formalism.F.covol_eq_of_linearEquiv_inner` (theorem)

Let $E$ and $F$ be normed additive commutative groups, real inner product spaces, and finite-dimensional over $\mathbb R$. The ambient types $E,F$ are implicit and universe-polymorphic.

Let $L$ be a $\mathbb Z$-submodule of $E$, and let $M$ be a $\mathbb Z$-submodule of $F$. These are explicit parameters. Assume $L$ and $M$ have the discrete topology as subspaces; these are typeclass assumptions. Let

$$
f : L \to M
$$

be a $\mathbb Z$-linear equivalence, explicitly given. Assume, explicitly, that for all $x,y\in L$,

$$
\langle f(x), f(y)\rangle_F = \langle x, y\rangle_E,
$$

where $f(x),f(y)$ are regarded as elements of $F$, and $x,y$ as elements of $E$. Then

$$
\operatorname{covol}(M)=\operatorname{covol}(L),
$$

where `covol` is `Formalism.F.covol` computed in the respective ambient spaces.

Proof. Choose the finite $\mathbb Z$-basis $b$ of $L$ supplied by `Module.finBasis ℤ L`. Its image under $f$ is a $\mathbb Z$-basis of $M$ with the same index type. Apply `Formalism.F.covol_eq_gram` twice: once to $M$ with the basis $b.map f$, and once to $L$ with the basis $b$. Thus both covolumes are expressed as the square root of the determinant of the corresponding Gram matrix. The entries of the two Gram matrices are

$$
\langle f(b_i), f(b_j)\rangle_F
\quad\text{and}\quad
\langle b_i,b_j\rangle_E,
$$

which are equal by the hypothesis on $f$. Hence the Gram determinants are equal, so the square roots are equal. Since both $L$ and $M$ are discrete, the Gram branch in the definition of `covol` is the relevant one, and the conclusion follows.

## D2. `Formalism.F.exists_short_vector_of_isZLattice` (theorem)

Let $h_C$ be an explicit proof of the proposition `Formalism.F.CovolEqCovolume.{u}`.

Let $W$ be a type in universe `u`, implicitly given, equipped with a normed additive commutative group structure, a real inner product space structure, finite-dimensionality over $\mathbb R$, a measurable space structure, and a compatible Borel-space structure.

Let $L$ be an explicit $\mathbb Z$-submodule of $W$. Assume $L$ has the discrete topology and is an $\mathbb R$-lattice, i.e. `IsZLattice ℝ L`; these are typeclass assumptions. Let $h_n$ be the explicit assumption

$$
0 < \operatorname{finrank}_{\mathbb R}(W).
$$

Then there exists $x\in L$ such that $x\neq 0$ and

$$
\|x\|
\le
\sqrt{\operatorname{finrank}_{\mathbb R}(W)}
\cdot
\operatorname{covol}(L)^{\,1/\operatorname{finrank}_{\mathbb R}(W)},
$$

where the exponent is a real power and $\operatorname{covol}$ is `Formalism.F.covol`.

Proof. Put $n=\operatorname{finrank}_{\mathbb R}(W)$. Choose a $\mathbb Z$-basis $b$ of $L$. Since $L$ is an $\mathbb R$-lattice, `ZLattice.isAddFundamentalDomain` gives an additive fundamental domain for $L$. The theorem `ZLattice.covolume_eq_measure_fundamentalDomain` identifies the lattice covolume with the real volume of that fundamental domain. The hypothesis $h_C$ identifies this lattice covolume with `Formalism.F.covol L`. The fundamental domain is bounded, hence has finite measure, so its measure is the extended nonnegative real number associated to `covol L`. Also $h_C$ together with `ZLattice.covolume_pos` gives $0<\operatorname{covol}(L)$.

Set

$$
t=\operatorname{covol}(L)^{1/n}.
$$

Then $t\ge 0$ and $t^n=\operatorname{covol}(L)$. Choose an orthonormal basis $o$ of $W$, and define the coordinate cube

$$
S=\{x\in W : |o_i(x)|\le t \text{ for every } i\}.
$$

This set is centrally symmetric, convex, closed, and compact. For $x\in S$, the orthonormal-coordinate norm formula gives

$$
\|x\|\le \sqrt n\, t.
$$

Its volume is $(2t)^n$. Using the volume identity for the fundamental domain and $t^n=\operatorname{covol}(L)$, one obtains the measure inequality

$$
\operatorname{vol}(\text{fundamental domain})\cdot 2^n
\le
\operatorname{vol}(S).
$$

Since $n>0$, $W$ is nontrivial. The lattice $L$ is countable because it has a basis. Apply Minkowski’s lattice-point theorem in the form `MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_le_measure` to $L$, the fundamental domain, and the symmetric convex compact set $S$. This gives $x\in L$ with $x\neq 0$ and $x\in S$. The norm bound on $S$ then yields

$$
\|x\|\le \sqrt n\, t
=
\sqrt n\,\operatorname{covol}(L)^{1/n},
$$

as required.

## D3. `Formalism.F.shortVector_of` (theorem)

Let $h_C$ be an explicit proof of `Formalism.F.CovolEqCovolume.{u}`. Then the proposition `Formalism.F.ShortVector.{u}` holds.

Spelled out, `Formalism.F.ShortVector.{u}` says: for every real finite-dimensional inner product space $E$ in universe `u`, for every $\mathbb Z$-submodule $L$ of $E$, if $L$ has the discrete topology and $L\neq \bot$, then there exists $v\in L$ such that $v\neq 0$ and

$$
\|v\|
\le
\sqrt{\operatorname{rk}(L)}
\cdot
\operatorname{covol}(L)^{\,1/\operatorname{rk}(L)},
$$

where $\operatorname{rk}(L)=$ `Formalism.F.rk L` is the $\mathbb Z$-rank and the exponent is a real power.

Proof. Fix $E$, $L$, a proof that $L$ is discrete, and a proof that $L\neq \bot$. Let

$$
S=\operatorname{span}_{\mathbb R}(L)\subseteq E
$$

be the real span of $L$. Define

$$
L_0=\{y\in S : y\in L\},
$$

where the second membership is after regarding $S$ as a subset of $E$. This is a $\mathbb Z$-submodule of $S$. There is a $\mathbb Z$-linear equivalence

$$
e : L \to L_0
$$

which is the identity on underlying elements of $E$. It preserves inner products because both sides have the same ambient vector.

The map $e^{-1}:L_0\to L$ is continuous and injective, so discreteness of $L$ gives discreteness of $L_0$. The image of $L_0$ under the inclusion $S\hookrightarrow E$ is exactly $L$. Therefore the real span of $L_0$ inside $S$ is all of $S$, so $L_0$ is an $\mathbb R$-lattice in $S$. Equip $S$ with its Borel measurable structure.

Apply D1, `Formalism.F.covol_eq_of_linearEquiv_inner`, to $e$. It gives

$$
\operatorname{covol}(L_0)=\operatorname{covol}(L).
$$

Next, using `ZLattice.rank` for $L_0$ and the finrank invariance under the $\mathbb Z$-linear equivalence $e$, one obtains

$$
\operatorname{finrank}_{\mathbb R}(S)=\operatorname{rk}(L).
$$

Since $L\neq \bot$, $L$ is nontrivial as a $\mathbb Z$-module, hence $\operatorname{rk}(L)>0$. Thus

$$
0<\operatorname{finrank}_{\mathbb R}(S).
$$

Now apply D2, `Formalism.F.exists_short_vector_of_isZLattice`, with $h_C$ to the lattice $L_0$ in $S$. It gives $x\in L_0$ with $x\neq 0$ and

$$
\|x\|
\le
\sqrt{\operatorname{finrank}_{\mathbb R}(S)}
\cdot
\operatorname{covol}(L_0)^{1/\operatorname{finrank}_{\mathbb R}(S)}.
$$

Regard $x$ as an element $v\in E$. Then $v\in L$ and $v\neq 0$. Rewriting

$$
\operatorname{finrank}_{\mathbb R}(S)=\operatorname{rk}(L),
\qquad
\operatorname{covol}(L_0)=\operatorname{covol}(L)
$$

in the inequality gives

$$
\|v\|
\le
\sqrt{\operatorname{rk}(L)}
\cdot
\operatorname{covol}(L)^{1/\operatorname{rk}(L)}.
$$

Therefore `Formalism.F.ShortVector.{u}` holds.
