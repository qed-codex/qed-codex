---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/AutFinite.lean"
declarations: ["Formalism.HermitianLatticesTheory.autFinite_short", "Formalism.HermitianLatticesTheory.autFinite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "67efcd51a8ff8073c52142e8fb3c32f5e858ffb43460dfcb694d76001812a4ea", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.HermitianLatticesTheory`; it opens `Module` and `Matrix`. All declarations below are noncomputable.

For D1, the ambient variables are $K$ and $V$, both ordinary types in `Type` (Lean’s `Type 0`, not arbitrary universes), with implicit assumptions

$$
[\text{Field }K],\ [\text{NumberField }K],\ [\text{StarRing }K],\ [\text{AddCommGroup }V],\ [\text{Module }K\,V],
$$

$$
[\text{Module }(\mathcal O_K)\,V],\quad [\text{IsScalarTower }\mathcal O_K\,K\,V],
$$

where $\mathcal O_K$ denotes `NumberField.RingOfIntegers K`. D1 does not assume finite-dimensionality of $V$ over $K$.

D2 is a closed theorem whose conclusion is the proposition `AutFinite`. That proposition quantifies over $K,V:\text{Type}$ with the same assumptions as above and additionally $[\text{FiniteDimensional }K\,V]$. The quantified types are again in `Type` (universe $0$).

---

## D1. `Formalism.HermitianLatticesTheory.autFinite_short`

Let $K,V$ be as in the Setting, with the ambient typeclass assumptions listed there. Let

$$
h : V \to_{\star K} V \to_K K
$$

be a star-linear map. Let

$$
h_{\mathrm{pos}} : \forall x:V,\ x\ne 0 \implies 0 < \operatorname{Tr}_{K/\mathbb Q}\bigl(h(x,x)\bigr),
$$

where $\operatorname{Tr}_{K/\mathbb Q}$ is `Algebra.trace ℚ K` and the inequality is in $\mathbb Q$. Let $L$ be a submodule of $V$ over $\mathcal O_K$, with the implicit assumption `Submodule.IsLattice K L`. Let $R:\mathbb Q$ be explicit. Then the set

$$
\{\,v\in V \mid v\in L \ \text{and}\ \operatorname{Tr}_{K/\mathbb Q}(h(v,v))\le R\,\}
$$

is finite.

In the proof, one applies `thetaSummable_main` to $h$, $h_{\mathrm{pos}}$, $L$, $\gamma=0$, and $\tau=\mathbb i$. Since $\Im(\mathbb i)=1>0$, this gives summability over $L$ of the family

$$
x \longmapsto \exp\bigl(\pi\,\mathbb i\,\mathbb i\,\operatorname{Tr}_{K/\mathbb Q}(h(x,x))\bigr).
$$

A summable family tends to zero along the cofinite filter, so the norms of these terms tend to $0$. For $x\in L$, one computes

$$
\left\|\exp\bigl(\pi\,\mathbb i\,\mathbb i\,\operatorname{Tr}_{K/\mathbb Q}(h(x,x))\bigr)\right\|
=
\exp\left(-\pi\,\bigl(\operatorname{Tr}_{K/\mathbb Q}(h(x,x))\bigr)_{\mathbb R}\right),
$$

using $\pi\,\mathbb i\,\mathbb i=-\pi$ and the formula for the norm of a complex exponential. Since $\exp(-\pi R)>0$, eventually these norms are $<\exp(-\pi R)$; equivalently, the set of $x\in L$ for which the norm is $\ge \exp(-\pi R)$ is finite. If $v\in L$ and $\operatorname{Tr}(h(v,v))\le R$, then

$$
-\pi\,\operatorname{Tr}(h(v,v)) \ge -\pi R,
$$

so the corresponding norm is at least $\exp(-\pi R)$. Hence the desired set of $v$ is contained in the image under the inclusion $L\hookrightarrow V$ of the finite exceptional set, and is therefore finite.

---

## D2. `Formalism.HermitianLatticesTheory.autFinite`

The theorem `autFinite` proves the proposition `AutFinite`. Expanded, it states the following. For all types $K,V$ in `Type` with

$$
[\text{Field }K],\ [\text{NumberField }K],\ [\text{StarRing }K],\ [\text{AddCommGroup }V],\ [\text{Module }K\,V],
$$

$$
[\text{FiniteDimensional }K\,V],\ [\text{Module }(\mathcal O_K)\,V],\quad [\text{IsScalarTower }\mathcal O_K\,K\,V],
$$

for every

$$
h : V \to_{\star K} V \to_K K,
$$

if $h$ satisfies `h.IsSymm` and

$$
h_{\mathrm{pos}} : \forall x:V,\ x\ne 0 \implies 0 < \operatorname{Tr}_{K/\mathbb Q}(h(x,x)),
$$

then for every $\mathcal O_K$-submodule $L\le V$ with `Submodule.IsLattice K L`, the set

$$
\{\,g : V \simeq_K V \mid g\in \operatorname{isom}(h)\ \text{and}\ \operatorname{gmap}(g,L)=L\,\}
$$

is finite. Here $g\in \operatorname{isom}(h)$ means

$$
\forall x\,y:V,\quad h(g x)(g y)=h(x,y),
$$

and $\operatorname{gmap}(g,L)$ is the image of $L$ under the underlying $K$-linear map of $g$, regarded as an $\mathcal O_K$-submodule via restriction of scalars.

The proof proceeds as follows. First, using `Submodule.IsLattice.fg`, choose a finite set $S\subseteq V$ spanning $L$ over $\mathcal O_K$:

$$
L=\operatorname{span}_{\mathcal O_K}(S).
$$

Define

$$
R=\sum_{s\in S}\operatorname{Tr}_{K/\mathbb Q}(h(s,s))\in\mathbb Q.
$$

By `thetaSummable_nonneg`, applied with $h_{\mathrm{pos}}$, every term $\operatorname{Tr}(h(x,x))$ is nonnegative. Hence each single summand is at most the whole sum $R$:

$$
\forall s\in S,\quad \operatorname{Tr}_{K/\mathbb Q}(h(s,s))\le R.
$$

Applying D1, `autFinite_short`, to $h$, $h_{\mathrm{pos}}$, $L$, and $R$, gives that

$$
T=\{\,v\in V \mid v\in L\ \text{and}\ \operatorname{Tr}_{K/\mathbb Q}(h(v,v))\le R\,\}
$$

is finite.

Next, one shows that the $K$-span of $S$ is all of $V$. Since $L$ is a $K$-lattice, `Submodule.IsLattice.span_eq_top` gives $\operatorname{span}_K(L)=V$. Since $S$ spans $L$ over $\mathcal O_K$, every element of $L$ lies in the $K$-span of $S$ by `Submodule.span_le_restrictScalars`. Therefore

$$
\operatorname{span}_K(S)=V.
$$

Now define the evaluation map

$$
\Phi : (V\simeq_K V)\to (S\to V),\qquad \Phi(g)(s)=g(s).
$$

For $g$ in the set under consideration, $g$ preserves $h$, and $\operatorname{gmap}(g,L)=L$. For each $s\in S$, since $s\in L$, the element $g(s)$ lies in $\operatorname{gmap}(g,L)=L$. Also

$$
\operatorname{Tr}_{K/\mathbb Q}(h(g(s),g(s)))
=
\operatorname{Tr}_{K/\mathbb Q}(h(s,s))\le R,
$$

because $g$ preserves $h$. Thus $\Phi(g)$ lies in the finite product $\prod_{s\in S}T$. Hence the image of the set of such $g$ under $\Phi$ is finite.

Finally, $\Phi$ is injective on this set. If two such equivalences $g_1,g_2$ have the same values on every $s\in S$, then their underlying $K$-linear maps agree on $S$. Since $S$ spans $V$ over $K$, they agree on all of $V$, so $g_1=g_2$. Therefore the set of such $g$ is finite by `Set.Finite.of_finite_image`. The symmetry assumption `h.IsSymm` is present in the statement but is not used in the proof.
