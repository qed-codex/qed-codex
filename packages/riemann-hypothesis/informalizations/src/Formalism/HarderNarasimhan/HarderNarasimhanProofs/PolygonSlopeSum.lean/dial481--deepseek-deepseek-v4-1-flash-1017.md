---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/PolygonSlopeSum.lean"
declarations: ["Formalism.HN.hnSum_mem_zl", "Formalism.HN.hnSum_zl_mono", "Formalism.HN.hnSum_zl_sup", "Formalism.HN.hnSum_rk_bot", "Formalism.HN.polygon_slope_sum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "196cbfa01518934958ff5b2d979fe1e3448730994dc2ae2d7c610424a0b24f55", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 5, "verified": 5, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.HN`; it opens `Module` and `Submodule`. All types are universe-polymorphic; no type is forced to lie in `Type` rather than an arbitrary universe.

For D1–D3, the ambient data are arbitrary types $R,V,E$ with a ring structure on $R$, an additive commutative group structure on $V$, an $R$-module structure on $V$, a normed additive commutative group structure on $E$, a real inner-product-space structure on $E$, and an additive homomorphism $\rho:V\to E$. For D4–D6, there is the additional assumption that $E$ is finite-dimensional over $\mathbb R$.

For D7–D11, the module uses separate universes $u,v,w,x$, with $R:\mathrm{Type}\ u$, $V:\mathrm{Type}\ v$, $E:\mathrm{Type}\ w$, the same ring/module/normed/inner-product assumptions, and the additional finite-dimensionality assumption on $E$. The universe $x$ occurs in the conclusion of D10 as the fourth universe parameter of `Formalism.HN.HNSum`. D11 has no explicit hypotheses: it is the closed proposition `Formalism.HN.HNSum`.

D1. `Formalism.HN.hnSum_mem_zl`

For a submodule $N\le V$ over $R$ and a vector $y\in E$,

$$
y\in \operatorname{zl}_\rho(N)
\iff
\exists x\in N,\ \rho(x)=y.
$$

The proof is exactly the definition of membership in the image submodule $\operatorname{zl}_\rho(N)$: it is definitional equality, with no further argument.

D2. `Formalism.HN.hnSum_zl_mono`

For submodules $A,B\le V$ over $R$, if $A\le B$, then

$$
\operatorname{zl}_\rho(A)\le \operatorname{zl}_\rho(B).
$$

The proof takes $y\in \operatorname{zl}_\rho(A)$, uses D1 to obtain $x\in A$ with $\rho(x)=y$, uses $A\le B$ to get $x\in B$, and applies D1 again to conclude $y\in \operatorname{zl}_\rho(B)$.

D3. `Formalism.HN.hnSum_zl_sup`

For submodules $A,B\le V$ over $R$,

$$
\operatorname{zl}_\rho(A\sqcup B)
=
\operatorname{zl}_\rho(A)\sqcup \operatorname{zl}_\rho(B).
$$

The proof is by antisymmetry. For the forward inclusion, if $y\in \operatorname{zl}_\rho(A\sqcup B)$, D1 gives $x\in A\sqcup B$ with $\rho(x)=y$. Write $x=a+b$ with $a\in A$ and $b\in B$. Then $\rho(x)=\rho(a)+\rho(b)$, and the two summands lie in $\operatorname{zl}_\rho(A)$ and $\operatorname{zl}_\rho(B)$, respectively. For the reverse inclusion, use D2 with $A\le A\sqcup B$ and $B\le A\sqcup B$, and conclude by the universal property of the supremum.

D4. `Formalism.HN.hnSum_isLat_mono`

Assume $E$ is finite-dimensional. Let $L,N\le V$ over $R$. If $L$ is a lattice for $\rho$, i.e. `Formalism.HN.IsLat ρ L`, and $N\le L$, then $N$ is also a lattice for $\rho$:

$$
\operatorname{IsLat}_\rho(L)\land N\le L
\implies
\operatorname{IsLat}_\rho(N).
$$

The proof separates the two defining properties of `IsLat`. The injectivity on $N$ follows from injectivity on $L$ by restriction along $N\le L$. For discreteness, use D2 to define the continuous inclusion map

$$
\operatorname{zl}_\rho(N)\to \operatorname{zl}_\rho(L),\qquad
y\mapsto y,
$$

whose codomain is discrete by the hypothesis on $L$. This map is injective because its underlying map on $E$ is the identity; hence the domain is discrete by `DiscreteTopology.of_continuous_injective`.

D5. `Formalism.HN.hnSum_orth_zero`

Assume $E$ is finite-dimensional. Let $A\le V$ be a lattice for $\rho$. Let $x\in A$. If

$$
\langle \rho(x),\rho(x)\rangle_{\mathbb R}=0,
$$

then $x=0$.
The proof uses `inner_self_eq_zero` to deduce $\rho(x)=0$. Since $x\in A$ and $0\in A$, and $\rho(0)=0$, the injectivity part of `IsLat ρ A` gives $x=0$.

D6. `Formalism.HN.hnSum_orth`

Assume $E$ is finite-dimensional. Let $A,B\le V$ be lattices for $\rho$. Suppose

$$
\forall x\in A,\ \forall y\in B,\quad
\langle \rho(x),\rho(y)\rangle_{\mathbb R}=0.
$$

Then

$$
\operatorname{IsLat}_\rho(A\sqcup B)
\land
A\sqcap B=\bot
\land
\operatorname{deg}_\rho(A\sqcup B)
=
\operatorname{deg}_\rho(A)+\operatorname{deg}_\rho(B).
$$

The proof first rewrites the orthogonality hypothesis on the $\operatorname{zl}$-images using D1. It then applies the reference result `Formalism.F.orthSum` to the integer submodules $\operatorname{zl}_\rho(A)$ and $\operatorname{zl}_\rho(B)$, using discreteness from the two `IsLat` hypotheses. This gives discreteness of the supremum and the degree additivity after rewriting the supremum by D3. The injectivity of $\rho$ on $A\sqcup B$ is proved by decomposing two elements of $A\sqcup B$ as sums from $A$ and $B$, using the orthogonality and D5 to force the $A$-parts and $B$-parts to agree. The intersection $A\sqcap B$ is trivial: if $x\in A\sqcap B$, orthogonality gives $\langle \rho(x),\rho(x)\rangle=0$, so D5 gives $x=0$. Finally, degree additivity is obtained by unfolding `deg`, rewriting the supremum with D3, and using the additivity supplied by `Formalism.F.orthSum`.

D7. `Formalism.HN.hnSum_rk_bot`

For the zero submodule of $V$,

$$
\operatorname{rk}_\rho(\bot)=0.
$$

The proof first shows $\operatorname{zl}_\rho(\bot)=\bot$ by extensionality, using D1 and the fact that the only element of the zero submodule maps to zero. Then unfold $\operatorname{rk}_\rho$ as the reference rank of the $\operatorname{zl}$-image, rewrite the image of $\bot$ as $\bot$, and simplify.

D8. `Formalism.HN.hnSum_orth_rk`

Let `h1` be a proof of `Formalism.HN.DegSupermod`. Let $A,B\le V$ be lattices for $\rho$, and suppose

$$
\forall x\in A,\ \forall y\in B,\quad
\langle \rho(x),\rho(y)\rangle_{\mathbb R}=0.
$$

Then

$$
\operatorname{rk}_\rho(A\sqcup B)
=
\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(B).
$$

The proof applies D6 to obtain that $A\sqcup B$ is a lattice and that $A\sqcap B=\bot$. It then applies the rank-supermodularity component of `h1` to the triple $(A\sqcup B,A,B)$, whose containment hypotheses are $A\le A\sqcup B$ and $B\le A\sqcup B$. This yields

$$
\operatorname{rk}_\rho(A\sqcup B)+\operatorname{rk}_\rho(A\sqcap B)
=
\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(B).
$$

Using $A\sqcap B=\bot$ and D7, the term $\operatorname{rk}_\rho(A\sqcap B)$ is $0$, giving the claim.

D9. `Formalism.HN.hnSum_split`

Let `h1` be a proof of `Formalism.HN.DegSupermod`. Let $A,B\le V$ be lattices for $\rho$, and suppose

$$
\forall x\in A,\ \forall y\in B,\quad
\langle \rho(x),\rho(y)\rangle_{\mathbb R}=0.
$$

Let $N\le V$ with $N\le A\sqcup B$. Then

$$
\operatorname{deg}_\rho(N)
\le
\operatorname{deg}_\rho(N\sqcap A)
+
\operatorname{deg}_\rho\bigl(B\sqcap(N\sqcup A)\bigr)
$$

and

$$
\operatorname{rk}_\rho(N)
=
\operatorname{rk}_\rho(N\sqcap A)
+
\operatorname{rk}_\rho\bigl(B\sqcap(N\sqcup A)\bigr).
$$

The proof first uses D6 for $A,B$ to get that $A\sqcup B$ is a lattice. It sets $Q=B\sqcap(N\sqcup A)$ and uses D4 to show that $Q$ is a lattice, since $Q\le B$. The orthogonality between $A$ and $Q$ is inherited from the orthogonality between $A$ and $B$. The identity

$$
N\sqcup A
=
A\sqcup \bigl(B\sqcap(N\sqcup A)\bigr)
$$

is established using the modular law and $N\le A\sqcup B$. Then the rank-supermodularity and degree-supermodularity components of `h1` are applied to the triple $(A\sqcup B,N,A)$. Rewriting $N\sqcup A$ by the displayed identity and using D6 and D8 for the orthogonal pair $A,Q$ gives the two stated inequalities after elementary arithmetic.

D10. `Formalism.HN.hnSum_of`

Let `h1` be a proof of `Formalism.HN.DegSupermod` in universes $u,v,w$, let `h2` be a proof of `Formalism.HN.MuChar` in universes $u,v,w$, and let `h3` be a proof of `Formalism.HN.SatBasic` in universes $u,v,w$. Then

$$
\texttt{Formalism.HN.HNSum}_{u,v,w,x}
$$

holds. The proof begins by introducing the quantified data and using classical logic. It establishes the two conjuncts of `HNSum` in order.

For the first conjunct, the goal is a finite-supremum lower bound for `muMin`. The proof is by induction on the finite set $s$. The empty case is impossible because $s$ is assumed nonempty. In the insert step, one writes the supremum over $\operatorname{insert} a s$ as $A(a)\sqcup \bigsqcup_{i\in s} A(i)$. If $s$ is empty, the claim reduces to the hypothesis for $A(a)$. If $s$ is nonempty, the induction hypothesis supplies the required lower bound for the supremum over $s$; the hypotheses also show that this supremum is contained in $L$ and is nonzero. A private auxiliary lemma then combines the lower bound for $A(a)$ with the lower bound for the supremum over $s$ to give the lower bound for their supremum. That private lemma uses `h1` and `h2`: it applies the `MuChar` characterization of `muMin` for the three relevant submodules and the rank/degree supermodularity inequalities from `h1`, then finishes by arithmetic.

For the second conjunct, let $A,B\le V$ be lattices for $\rho$ and orthogonal under $\rho$. D6 gives that $A\sqcup B$ is a lattice and gives degree additivity. For the maximum statement, assuming $A\neq\bot$ and $B\neq\bot$, one proves

$$
\operatorname{muMax}_\rho(A\sqcup B)
=
\max(\operatorname{muMax}_\rho(A),\operatorname{muMax}_\rho(B))
$$

by antisymmetry. The inequality $\le$ uses the `MuChar` characterization of `muMax` for $A\sqcup B$: for $N\le A\sqcup B$, D9 splits $N$ into $N\sqcap A$ and $B\sqcap(N\sqcup A)$, and the `MuChar` characterizations for $A$ and $B$ bound the two pieces by the maximum. The reverse inequality uses the `MuChar` characterization for $A$ and $B$, together with the characterization for $A\sqcup B$ and the containments $N\le A\le A\sqcup B$ and $N\le B\le A\sqcup B$. For the minimum statement, one proves

$$
\operatorname{muMin}_\rho(A\sqcup B)
=
\min(\operatorname{muMin}_\rho(A),\operatorname{muMin}_\rho(B)).
$$

The inequality $\le$ uses a private auxiliary lemma stating that for nonzero orthogonal $A,B$, $\operatorname{muMin}_\rho(A\sqcup B)\le \operatorname{muMin}_\rho(A)$; applying it also with the orthogonality reversed and using commutativity of supremum gives the bound by the minimum. The reverse inequality uses the other private auxiliary lemma: if a real number is at most both $\operatorname{muMin}_\rho(A)$ and $\operatorname{muMin}_\rho(B)$, then it is at most $\operatorname{muMin}_\rho(A\sqcup B)$; taking the minimum gives the desired inequality.

D11. `Formalism.HN.polygon_slope_sum`

The proposition

$$
\texttt{Formalism.HN.HNSum}
$$

holds. The proof is the direct application of D10 `Formalism.HN.hnSum_of` to the three reference theorems `Formalism.HN.degree_supermodular`, `Formalism.HN.slope_characterization`, and `Formalism.HN.saturation_basic_properties`, which supply the `DegSupermod`, `MuChar`, and `SatBasic` hypotheses, respectively.
