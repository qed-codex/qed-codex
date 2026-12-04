---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SaturationProperties.lean"
declarations: ["Formalism.F.rank_eq_finrank_span", "Formalism.F.saturation_properties", "Formalism.F.covol_anti_same_rank"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9259f4e92010784088c6f07c927817a6feae45b964fb8577e5ff90b5ea8f42cf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.F`, with the namespaces `Module` and `Submodule` opened. There are no ambient variables stated once for all declarations; each theorem introduces its own type `E` and its own submodules. In every declaration, `E` is a universe-polymorphic type, not a type restricted to `Type`. It is equipped with a normed additive commutative group structure, a real inner product space structure, and finite-dimensionality over `ℝ`. A submodule written as `N`, `L`, etc. is a `ℤ`-submodule of `E`. The condition `DiscreteTopology N` means that the subtype topology on `N` is discrete. The function `rk` is `Formalism.F.rk`, so `rk N = Module.finrank ℤ N`. The functions `covol`, `satur`, and the propositions `IsSaturated`, `SaturProps`, `CovolAntiSameRank` are those from the reference material.

---

## D1. `Formalism.F.rank_eq_finrank_span`

Let `E` be a universe-polymorphic type with a normed additive commutative group structure, a real inner product space structure, and finite dimension over `ℝ`. Let `N` be a `ℤ`-submodule of `E`, and assume that the subtype topology on `N` is discrete. Then

$$
\operatorname{rk}(N)
=
\dim_{\mathbb R}\bigl(\operatorname{span}_{\mathbb R}(N)\bigr),
$$

where the right-hand side is the real finrank of the real-linear span in `E` of the underlying set of `N`, and `rk N = Module.finrank ℤ N`. In the statement, `E` and its structures are implicit, `N` is explicit, and the discreteness hypothesis is an implicit instance.

Proof. Let $V=\operatorname{span}_{\mathbb R}(N)$ as a real subspace of `E`. Let $N'$ be the `ℤ`-submodule of $V$ obtained by pulling back `N` along the inclusion $V\hookrightarrow E$, with scalars restricted to `ℤ`. There is a `ℤ`-linear equivalence $N'\simeq N$ sending an element of $N'$ to its image in `E`; its inverse sends $y\in N$ to the same vector regarded as an element of $V$, using $y\in \operatorname{span}_{\mathbb R}(N)$.

The proof transfers discreteness from `N` to `N'`: the natural map $N'\to N$ is continuous and injective, so `N'` is discrete. It then shows that `N'` is a `ℤ`-lattice in the real space $V$, using that the real span of $N'$ inside $V$ is all of $V$. The lattice rank theorem for `N'` gives

$$
\operatorname{finrank}_{\mathbb Z}(N')=\dim_{\mathbb R}(V).
$$

The linear equivalence $N'\simeq N$ gives

$$
\operatorname{finrank}_{\mathbb Z}(N)=\operatorname{finrank}_{\mathbb Z}(N').
$$

Combining these equalities yields the claimed equality.

---

## D2. `Formalism.F.saturation_properties`

This theorem has no explicit arguments and asserts the proposition `Formalism.F.SaturProps`. Expanded, it says: for every universe-polymorphic real inner product space `E` finite-dimensional over `ℝ`, for all `ℤ`-submodules `L` and `N` of `E`, if `L` has discrete subtype topology and $N\le L$, then, with

$$
S=\operatorname{satur}(L,N),
$$

the following three statements hold:

1. `S` is saturated relative to `L`: $S\le L$, and every $x\in L$ which lies in the real span of `S` already lies in `S`.
2. $N\le S$.
3. $\operatorname{rk}(S)=\operatorname{rk}(N)$.

Here `satur L N` is the reference definition: the intersection of `L` with the `ℤ`-restriction of the real span of `N`.

Proof. Let $S=\operatorname{satur}(L,N)$. From the definition, $S\le L$. Also $N\le S$, because $N\le L$ and every element of `N` lies in its real span.

Next the proof shows

$$
\operatorname{span}_{\mathbb R}(S)=\operatorname{span}_{\mathbb R}(N).
$$

The inclusion $\operatorname{span}_{\mathbb R}(S)\le \operatorname{span}_{\mathbb R}(N)$ follows because every element of $S$ already lies in the real span of `N`; equivalently, the real span of `S` is contained in that of `N`. The reverse inclusion follows from $N\le S$ and monotonicity of the real span.

Now take $x\in L$ with $x\in \operatorname{span}_{\mathbb R}(S)$. By the span equality, $x\in \operatorname{span}_{\mathbb R}(N)$. Since also $x\in L$, it follows from the definition of $S$ that $x\in S$. Hence $S$ is saturated relative to `L`.

For the rank equality, both `S` and `N` are subsets of the discrete submodule `L`, so their subtype topologies are discrete. Applying the preceding theorem `Formalism.F.rank_eq_finrank_span` to `S` and to `N` expresses both ranks as real finranks of their real spans. The span equality above then gives $\operatorname{rk}(S)=\operatorname{rk}(N)$.

---

## D3. `Formalism.F.covol_anti_same_rank`

This theorem has no explicit arguments and asserts the proposition `Formalism.F.CovolAntiSameRank`. Expanded, it says: for every universe-polymorphic real inner product space `E` finite-dimensional over `ℝ`, for all `ℤ`-submodules `N` and `N'` of `E`, if

1. `N'` has discrete subtype topology,
2. $N\le N'$,
3. $\operatorname{rk}(N)=\operatorname{rk}(N')$,

then

$$
\operatorname{covol}(N')\le \operatorname{covol}(N).
$$

Thus, under an inclusion of equal rank, the covolume of the larger submodule is at most the covolume of the smaller one.

Proof. The discreteness of `N'` implies discreteness of `N`, since `N` is a subset of `N'`. Let $d=\operatorname{rk}(N')$. Choose a `ℤ`-basis $e$ of `N'`, indexed by the standard finite set of size $d$, and choose a `ℤ`-basis $f$ of `N`, reindexed by the same finite set using the equality of ranks. Since $N\le N'$, each $f_j$ is an element of `N'`. Define an integer matrix $M$ whose $i,j$-entry is the $i$-th coordinate of $f_j$ when expanded in the basis $e$ of `N'`.

For every $j$, the vector $f_j$, regarded in `E`, satisfies

$$
f_j=\sum_i M_{i,j}\, e_i
$$

with the integer coefficients $M_{i,j}$ regarded as real scalars. Applying the reference theorem `Formalism.F.gram_sum_smul_eq_transpose_mul` to the basis $e$ and the real-cast matrix of $M$ gives the Gram-matrix identity

$$
G_f = M_{\mathbb R}^{T}\, G_e\, M_{\mathbb R},
$$

where $G_e$ and $G_f$ are the Gram matrices of the images of the bases $e$ and $f$ in `E`, and $M_{\mathbb R}$ is $M$ with entries cast to `ℝ`.

Taking determinants, using multiplicativity of determinant and invariance under transpose, and using that the determinant of the real-cast matrix equals the real cast of the integer determinant of $M$, gives

$$
\det(G_f)=\bigl((\det M)_{\mathbb R}\bigr)^2\det(G_e).
$$

The proof also uses the private auxiliary fact that, for a discrete `ℤ`-submodule of a finite-dimensional real inner product space, the images in `E` of any `ℤ`-basis are linearly independent over `ℝ`. This auxiliary fact is proved by comparing the `ℤ`-span of the basis with the submodule, passing to real spans, and then using `Formalism.F.rank_eq_finrank_span` together with the fact that a `ℤ`-basis has cardinality equal to the `ℤ`-finrank. Applying this fact to `N'` with basis $e$, and to `N` with basis $f$, shows that $G_e$ and $G_f$ are Gram matrices of real-linearly independent families. Hence both are positive definite and have positive determinants.

Since $\det(G_f)>0$, the determinant formula forces $\det M\ne 0$. A nonzero integer has absolute value at least $1$, so its square is at least $1$. Therefore

$$
1\le \bigl((\det M)_{\mathbb R}\bigr)^2.
$$

Finally, the covolume formulas are identified. Since `N'` is discrete and $e$ is its chosen `ℤ`-basis,

$$
\operatorname{covol}(N')=\sqrt{\det(G_e)}.
$$

For `N`, the definition of covolume uses its chosen `ℤ`-basis; the reference theorem `Formalism.F.det_gram_basis_eq` shows that the determinant of the Gram matrix is independent of the choice of `ℤ`-basis of `N`, so

$$
\operatorname{covol}(N)=\sqrt{\det(G_f)}.
$$

Using $\det(G_f)=c^2\det(G_e)$ with $c^2\ge 1$ and $\det(G_e)>0$, we get

$$
\det(G_e)\le \det(G_f).
$$

The monotonicity of the real square root then gives

$$
\operatorname{covol}(N')\le \operatorname{covol}(N).
$$
