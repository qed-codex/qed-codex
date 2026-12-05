---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/IdxPsiGood.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.mem_sc", "Formalism.EigenvalueLevelCeiling.idxPsiGood_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c6527aded92a46d557e4cb18f3250fe595938f2e46f957ca9b2724b5f9e36920", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.EigenvalueLevelCeiling`. It opens the namespaces `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`. The notation $\mathcal O_K$ denotes `NumberField.RingOfIntegers K`. The module contains only the two theorems listed below; it introduces no definitions, structures, classes, instances, or noncomputable declarations.

In D1, the ambient variables are: $K$ is a type in `Type` with `Field K`; $Z$ is a type in `Type` with `AddCommGroup Z`, `Module K Z`, `Module (𝒪 K) Z`, and `IsScalarTower (𝒪 K) K Z`. There is no `NumberField K` or `StarRing K` assumption in D1. The parameters $a:K$, $A:\operatorname{Submodule}(𝒪 K,Z)$, and $x:Z$ are explicit.

D2 has no explicit type parameters. Its four hypotheses are the propositions `Formalism.EigenvalueLevelCeiling.IdxMono`, `Formalism.EigenvalueLevelCeiling.IdxScaleIn`, `Formalism.EigenvalueLevelCeiling.IdxCutLe`, and `Formalism.EigenvalueLevelCeiling.LatInter`; its conclusion is `Formalism.EigenvalueLevelCeiling.IdxPsiGood`. All quantified types appearing inside those predicates are in `Type`, as recorded in the reference material.

D1. `Formalism.EigenvalueLevelCeiling.mem_sc` (theorem)

Let $K$ be a field, let $Z$ be an additive commutative group with a $K$-module structure and an $𝒪_K$-module structure compatible via a scalar tower from $𝒪_K$ to $K$. For every $a:K$, every $𝒪_K$-submodule $A\subseteq Z$, and every $x\in Z$, the theorem states

$$
x\in \operatorname{sc}(a,A)
\quad\Longleftrightarrow\quad
\exists y\in A,\; a\cdot y=x .
$$

Here $\operatorname{sc}$ is `Formalism.EigenvalueLevelCeiling.sc`, and the scalar multiplication $a\cdot y$ is the $K$-module action on $Z$.

The proof unfolds the definition of `sc`, rewrites membership in a submodule map as membership in the image of the map $y\mapsto a\cdot y$ restricted to $𝒪_K$-scalars, and then uses the definition of that image. Thus membership on the left is exactly the existence of $y\in A$ with $a\cdot y=x$. No other earlier result is used.

D2. `Formalism.EigenvalueLevelCeiling.idxPsiGood_of` (theorem)

The theorem states that if the four propositions `Formalism.EigenvalueLevelCeiling.IdxMono`, `Formalism.EigenvalueLevelCeiling.IdxScaleIn`, `Formalism.EigenvalueLevelCeiling.IdxCutLe`, and `Formalism.EigenvalueLevelCeiling.LatInter` all hold, then `Formalism.EigenvalueLevelCeiling.IdxPsiGood` holds:

$$
\texttt{IdxMono}\to
\texttt{IdxScaleIn}\to
\texttt{IdxCutLe}\to
\texttt{LatInter}\to
\texttt{IdxPsiGood}.
$$

There are no additional explicit parameters.

The proof begins by unfolding `IdxPsiGood` and introducing the data and hypotheses appearing there. In the proof description below, write

$$
\ell_w(A,B)=\operatorname{lix}(w,A,B),\qquad
v_w(a)=\operatorname{vw}(w,a),\qquad
\operatorname{sc}_a(A)=\operatorname{sc}(a,A),
$$

and write $\operatorname{cut}_W(A)=\operatorname{cut}(W,A)$.

The proof first establishes a cut-composition identity: if $W'\le W$, then

$$
\operatorname{cut}_{W'}\bigl(\operatorname{cut}_W(A)\bigr)
=
\operatorname{cut}_{W'}(A).
$$

It then sets

$$
L=Z_\psi\cap V_0,\qquad
N=M\cap \operatorname{sc}_{a^{-1}}(\mathrm{Th}).
$$

It invokes `Formalism.DivisionValues.valuation_basic_properties` for $w$, and later uses it to compute $v_w(a\sigma^{-1})$.

Using `LatInter` applied to $M$, $\mathrm{Th}$, and the nonzero scalar $a^{-1}$, it obtains that $N$ is a lattice in the whole space, i.e. `IsLatIn ⊤ N`. Using `IdxCutLe` repeatedly, it obtains the lattice assertions for the cuts of $M,N,\mathrm{Th}_K$ to $L$ and to $Z_\psi$. In particular it proves that $\operatorname{cut}_L(M)$, $\operatorname{cut}_L(N)$, $\operatorname{cut}_{Z_\psi}(M)$, $\operatorname{cut}_{Z_\psi}(N)$, and $\operatorname{cut}_{Z_\psi}(\mathrm{Th}_K)$ are lattices over the appropriate spaces.

Next it shows that $\mathrm{Th}_0$ is a lattice in $Z_\psi$. The finite-generation part is the given hypothesis `Th0.FG`. For the span equality, one inclusion follows from $\mathrm{Th}_0\le Z_\psi$. For the reverse inclusion, it applies `IdxScaleIn` to the scalar $u$ and the lattice $\operatorname{cut}_{Z_\psi}(\mathrm{Th}_K)$, using $u\neq0$. This shows that

$$
\operatorname{sc}_u\bigl(\operatorname{cut}_{Z_\psi}(\mathrm{Th}_K)\bigr)
$$

is a lattice in $Z_\psi$, so its $K$-span is $Z_\psi$. The hypothesis

$$
\operatorname{sc}_u\bigl(\operatorname{cut}_{Z_\psi}(\mathrm{Th}_K)\bigr)\le \mathrm{Th}_0
$$

then gives the reverse span inclusion. Hence $\mathrm{Th}_0$ is a lattice in $Z_\psi$.

Because $\mathrm{Th}_0\le Z_\psi$, it proves

$$
\operatorname{cut}_{V_0}(\mathrm{Th}_0)
=
\operatorname{cut}_{L}(\mathrm{Th}_0).
$$

Applying `IdxCutLe` with $W=Z_\psi$, $W'=L$, and both lattices equal to $\mathrm{Th}_0$, it obtains the first conjunct of `IdxPsiGood`:

$$
\operatorname{IsLatIn}\bigl(L,\operatorname{cut}_{V_0}(\mathrm{Th}_0)\bigr).
$$

For the inequality, the proof applies `IdxScaleIn` twice. First, with scalar $a\sigma^{-1}$ and lattice $N$ cut to $L$, it obtains a lattice assertion and the equality

$$
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{sc}_{a\sigma^{-1}}(\operatorname{cut}_L(N))\bigr)
=
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{cut}_L(N)\bigr)
+\dim_K L\cdot v_w(a\sigma^{-1}).
$$

Second, with scalar $u$ and the already scaled lattice, it obtains another lattice assertion and the equality

$$
\ell_w\bigl(\operatorname{cut}_L(M),
\operatorname{sc}_u(\operatorname{sc}_{a\sigma^{-1}}(\operatorname{cut}_L(N)))\bigr)
=
\ell_w\bigl(\operatorname{cut}_L(M),
\operatorname{sc}_{a\sigma^{-1}}(\operatorname{cut}_L(N))\bigr)
+\dim_K L\cdot v_w(u).
$$

It then proves the inclusion

$$
\operatorname{sc}_u\bigl(\operatorname{sc}_{a\sigma^{-1}}(\operatorname{cut}_L(N))\bigr)
\le
\operatorname{cut}_{V_0}(\mathrm{Th}_0).
$$

For an element of the left-hand side, it uses D1 (`mem_sc`) twice to write the element as $u\cdot(a\sigma^{-1}\cdot z)$ with $z\in\operatorname{cut}_L(N)$. From $z\in N$ it writes $z=a^{-1}\cdot t$ with $t\in\mathrm{Th}$. From $t\in\mathrm{Th}\le\operatorname{sc}_\sigma(\mathrm{Th}_K)$ it writes $t=\sigma\cdot k$ with $k\in\mathrm{Th}_K$. The calculation

$$
(a\sigma^{-1})\cdot z=k
$$

shows that $k\in Z_\psi$ and $k\in V_0$, because $z\in L$. Hence $u\cdot k\in\mathrm{Th}_0$ by the hypothesis

$$
\operatorname{sc}_u(\operatorname{cut}_{Z_\psi}(\mathrm{Th}_K))\le \mathrm{Th}_0,
$$

and also $u\cdot k\in V_0$. Thus the original element lies in $\operatorname{cut}_{V_0}(\mathrm{Th}_0)$.

Using `IdxMono` with $W=L$, $A=\operatorname{cut}_L(M)$, $B=\operatorname{sc}_u(\operatorname{sc}_{a\sigma^{-1}}(\operatorname{cut}_L(N)))$, and $B'=\operatorname{cut}_{V_0}(\mathrm{Th}_0)$, the proof obtains

$$
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{cut}_{V_0}(\mathrm{Th}_0)\bigr)
\le
\ell_w\bigl(\operatorname{cut}_L(M),
\operatorname{sc}_u(\operatorname{sc}_{a\sigma^{-1}}(\operatorname{cut}_L(N)))\bigr).
$$

Since $N\le M$, it has $\operatorname{cut}_{Z_\psi}(N)\le\operatorname{cut}_{Z_\psi}(M)$. Applying `IdxCutLe` with $W=Z_\psi$, $W'=L$, and the two cuts of $M,N$, and then rewriting by the cut-composition identity, it obtains

$$
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{cut}_L(N)\bigr)
\le
\ell_w\bigl(\operatorname{cut}_{Z_\psi}(M),\operatorname{cut}_{Z_\psi}(N)\bigr).
$$

Using `valuation_basic_properties`, the proof computes

$$
v_w(a\sigma^{-1})=v_w(a)+v_w(\sigma^{-1})=E-v_w(\sigma),
$$

because $v_w(a)=E$ by hypothesis. Substituting the two `IdxScaleIn` equalities and this valuation identity into the `IdxMono` inequality gives

$$
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{cut}_{V_0}(\mathrm{Th}_0)\bigr)
\le
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{cut}_L(N)\bigr)
+\dim_K L\cdot\bigl(E-v_w(\sigma)+v_w(u)\bigr).
$$

The hypothesis

$$
\delta\cdot
\ell_w\bigl(\operatorname{cut}_{Z_\psi}(M),\operatorname{cut}_{Z_\psi}(N)\bigr)
\le
\ell_w(M,N)+\dim_K Z\cdot v_w(u)
$$

is cast to real numbers. Since $\delta>0$, and since the hypothesis

$$
\ell_w(M,N)\le r
$$

is available, the proof divides by $\delta$ to obtain

$$
\ell_w\bigl(\operatorname{cut}_{Z_\psi}(M),\operatorname{cut}_{Z_\psi}(N)\bigr)
\le
\frac{r+\dim_K Z\cdot v_w(u)}{\delta}.
$$

Finally, the proof combines the inequality from `IdxMono`, the cut comparison inequality, and this last bound by linear arithmetic. This yields

$$
\ell_w\bigl(\operatorname{cut}_L(M),\operatorname{cut}_{V_0}(\mathrm{Th}_0)\bigr)
\le
\bigl(E-v_w(\sigma)+v_w(u)\bigr)\dim_K L
+
\frac{r+\dim_K Z\cdot v_w(u)}{\delta}.
$$

Together with the already established lattice assertion for $\operatorname{cut}_{V_0}(\mathrm{Th}_0)$, this proves the second conjunct of `IdxPsiGood`. Thus `IdxPsiGood` holds.
