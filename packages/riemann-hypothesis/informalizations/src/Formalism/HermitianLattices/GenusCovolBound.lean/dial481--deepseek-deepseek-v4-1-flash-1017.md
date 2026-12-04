---
module: "src/Formalism/HermitianLattices/GenusCovolBound.lean"
declarations: ["Formalism.HermitianLatticesTheory.tdualSub", "Formalism.HermitianLatticesTheory.GenusCovolBound", "Formalism.HermitianLatticesTheory.AutFinite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "eb6b5accd71cffa24c88624a3c360a02451e201283fc6087fdda10f840f996c9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.HermitianLatticesTheory`, and it opens the `Module` namespace. There are no ambient variables or global hypotheses: each declaration introduces its own variables. For a number field $K$, write $\mathcal O_K$ for its ring of integers. A map of the form

$$
h:V\to_{\star K}(V\to_K K)
$$

is a star-linear map from $V$ to the $K$-linear dual of $V$; we write $h(x,y)$ for its value on $x,y\in V$. The trace from $K$ to $\mathbb Q$ is written $\operatorname{tr}_{K/\mathbb Q}$.

In D1, the types $K$ and $V$ are universe-polymorphic. In D2 and D3, the types $K$ and $V$ lie in `Type`, i.e. in universe $0$, not in arbitrary universes.

---

## D1. `Formalism.HermitianLatticesTheory.tdualSub`

This definition has the following parameters, in order:

- implicit types $K$ and $V$;
- implicit assumptions that $K$ is a field, a number field, and a star ring;
- implicit assumptions that $V$ is an additive commutative group, a $K$-module, and an $\mathcal O_K$-module;
- an explicit star-linear map $h:V\to_{\star K}(V\to_K K)$;
- an explicit $\mathcal O_K$-submodule $M\subseteq V$.

There is no scalar-tower assumption and no finite-dimensionality assumption in this definition.

The definition returns an $\mathcal O_K$-submodule of $V$. It is the $\mathcal O_K$-span of the set of all $y\in V$ such that, for every $x\in M$, there exists an integer $z\in\mathbb Z$ satisfying

$$
\operatorname{tr}_{K/\mathbb Q}\bigl(h(x,y)\bigr)=z,
$$

where $z$ is regarded as an element of $\mathbb Q$. Equivalently, the defining set is

$$
\left\{\, y\in V \;\middle|\; \forall x\in M,\ \exists z\in\mathbb Z,\ 
\operatorname{tr}_{K/\mathbb Q}(h(x,y))=z \,\right\},
$$

and `tdualSub h M` is its $\mathcal O_K$-span. The definition is noncomputable and contains no proof.

---

## D2. `Formalism.HermitianLatticesTheory.GenusCovolBound`

This declaration defines a proposition, with no external parameters. It states the following.

For every pair of types $K,V$ in `Type` (universe $0$), suppose:

- $K$ is a field, a number field, and a star ring;
- $V$ is an additive commutative group and a $K$-module;
- $V$ is finite-dimensional over $K$;
- $V$ is an $\mathcal O_K$-module;
- the $\mathcal O_K$-module structure on $V$ is compatible with the $K$-module structure, i.e. the scalar-tower condition from $\mathcal O_K$ through $K$ to $V$ holds.

Let

$$
h:V\to_{\star K}(V\to_K K)
$$

be a star-linear map. Assume that $h$ is symmetric, and assume that for every nonzero $x\in V$,

$$
0<\operatorname{tr}_{K/\mathbb Q}\bigl(h(x,x)\bigr).
$$

Then for every natural number $N$ and every additive homomorphism

$$
\iota:V\to^+\operatorname{EuclideanSpace}\mathbb R(\operatorname{Fin}N),
$$

assume the inner-product compatibility

$$
\operatorname{inner}_{\mathbb R}(\iota x,\iota y)
=
\left(\operatorname{tr}_{K/\mathbb Q}(h(x,y))\right)_{\mathbb R}
$$

for all $x,y\in V$, where the rational trace is coerced to a real number. Then for every $\mathcal O_K$-submodule $L\subseteq V$ satisfying the lattice predicate `Submodule.IsLattice` over $K$, there exists a real number $C$ such that for every

$$
M\in \operatorname{genus}(h,L),
$$

and for every pair of typeclass assumptions

$$
[\operatorname{DiscreteTopology}(\operatorname{zmap}(\iota,M))]
\quad\text{and}\quad
[\operatorname{IsZLattice}\ \mathbb R\ (\operatorname{zmap}(\iota,M))],
$$

one has

$$
\operatorname{ZLattice.covolume}(\operatorname{zmap}(\iota,M))\le C.
$$

Here `genus` and `zmap` are the already referenced declarations; the definition of `GenusCovolBound` uses them without redefining them.

The quantifier order is exactly as described: $K,V$, the listed structures, $h$, the symmetry assumption on $h$, the positivity assumption, $N$, $\iota$, the inner-product compatibility, $L$, the lattice assumption on $L$, the existence of $C$, then all $M$ in the genus of $L$, then the two typeclass assumptions on $\operatorname{zmap}(\iota,M)$, and finally the covolume inequality. This is a definition of a proposition, so it has no proof.

---

## D3. `Formalism.HermitianLatticesTheory.AutFinite`

This declaration defines a proposition, with no external parameters. It states the following.

For every pair of types $K,V$ in `Type` (universe $0$), suppose:

- $K$ is a field, a number field, and a star ring;
- $V$ is an additive commutative group and a $K$-module;
- $V$ is finite-dimensional over $K$;
- $V$ is an $\mathcal O_K$-module;
- the scalar-tower condition from $\mathcal O_K$ through $K$ to $V$ holds.

Let

$$
h:V\to_{\star K}(V\to_K K)
$$

be a star-linear map. Assume that $h$ is symmetric, and assume that for every nonzero $x\in V$,

$$
0<\operatorname{tr}_{K/\mathbb Q}\bigl(h(x,x)\bigr).
$$

Then for every $\mathcal O_K$-submodule $L\subseteq V$ satisfying the lattice predicate `Submodule.IsLattice` over $K$, the set

$$
\left\{\, g:V\simeq_K V \;\middle|\; 
g\in \operatorname{isom}(h)
\ \text{and}\ 
\operatorname{gmap}(g,L)=L 
\,\right\}
$$

is finite.

Here $g$ ranges over $K$-linear automorphisms of $V$, `isom` is the already referenced subgroup of automorphisms preserving $h$, and `gmap` is the already referenced image operation on submodules. The conclusion is the finiteness of that set. The quantifier order is exactly: $K,V$, the listed structures, $h$, symmetry, positivity, $L$, the lattice assumption on $L$, and then finiteness. This is a definition of a proposition, so it has no proof.
