---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SlopesBdd.lean"
declarations: ["Formalism.F.slopesBdd_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "10f687a35236acb3068d4f8cc925787fb63fdbbc15f3f96c3edb19d19b72b98d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 1, "wrong": 1}
---

# Setting

The module is written in the namespace `Formalism.F`, with `open Module Submodule`, inside a `noncomputable section`. It declares a universe variable `u`. The declarations are about real inner product spaces and their integer submodules; `DiscreteTopology L` always refers to the subtype topology on the ℤ-submodule `L`.

The module also contains a private auxiliary lemma, used in D1, stating that for a finite-dimensional real inner product space `E` and a ℤ-submodule `L` of `E` with discrete topology,

$$
\dim_{\mathbb Z} L=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L).
$$

Its proof passes to $V=\operatorname{span}_{\mathbb R}(L)$, identifies $L$ with the preimage of $L$ in $V$, transfers the discrete topology, obtains a ℤ-lattice in $V$, and applies the rank theorem for ℤ-lattices.

Universe details: in D1, the ambient space and index type are universe-polymorphic `Type*`; in D2, the column type is `Type*` while the row type `Fin m` is the standard finite type in `Type`; in D3 the ambient space lies in universe `u`, and the determinant hypothesis is used with universe levels `(u,0,0)`.

## D1. `Formalism.F.linearIndependent_coe_basis'`

**Statement.** Let `E` be a type with a normed additive commutative group structure, an inner product space structure over $\mathbb R$, and finite dimension over $\mathbb R$. Let `L` be a ℤ-submodule of `E`, and assume that the subtype `L` has the discrete topology. Let `ι` be a finite type and let `e` be a ℤ-basis of `L` indexed by `ι`. Then the family

$$
i\mapsto (e_i:E)
$$

is linearly independent over $\mathbb R$.

In the signature, `E` and `ι` are implicit universe-polymorphic type parameters; the normed group, inner product, finite-dimensionality, discrete topology, and finiteness assumptions are typeclass/instance arguments; `L` and `e` are explicit.

**Proof.** The proof first shows that the ℤ-span in `E` of the range of the basis equals `L`. Indeed, the range of the composite inclusion $L\hookrightarrow E$ is the image of the range of `e`; using that a basis spans its module and that the image of the top submodule under the inclusion is `L`, one gets

$$
\operatorname{span}_{\mathbb Z}\{e_i\}=L.
$$

Then it shows that the real span of the same family equals the real span of `L`, using the fact that taking the real span of a set is the same as taking the real span of its ℤ-span:

$$
\operatorname{span}_{\mathbb R}\{e_i\}
=
\operatorname{span}_{\mathbb R}\bigl(\operatorname{span}_{\mathbb Z}\{e_i\}\bigr)
=
\operatorname{span}_{\mathbb R} L.
$$

Finally it uses the finite-family criterion for linear independence: a finite family is ℝ-linearly independent exactly when its index cardinal equals the ℝ-dimension of its ℝ-span. The ℝ-dimension of the span of the $e_i$ is, by the previous identity, the ℝ-dimension of $\operatorname{span}_{\mathbb R}L$. The private auxiliary lemma identifies this with $\dim_{\mathbb Z}L$, and the basis `e` gives $\dim_{\mathbb Z}L=\operatorname{card}\iota$. Hence the criterion applies and the family is ℝ-linearly independent.

## D2. `Formalism.F.gram_intMatrix_eq_map`

**Statement.** Let $m\in\mathbb N$. Let `κ` be a finite type with decidable equality, and let `M` be an integer matrix with rows indexed by `Fin m` and columns indexed by `κ`. For each $j\in\kappa$, let $w_j\in\mathbb R^m$ be the vector whose $i$-th coordinate is the real image of $M_{i,j}$. Then the real Gram matrix of the family $(w_j)_{j\in\kappa}$ equals the real cast of the integer matrix $M^{\mathsf T}M$:

$$
\operatorname{Gram}_{\mathbb R}(w)
=
\iota_{\mathbb R}\bigl(M^{\mathsf T}M\bigr),
$$

where $\iota_{\mathbb R}$ means applying the integer-to-real cast entrywise. Equivalently, for $j,k\in\kappa$,

$$
\langle w_j,w_k\rangle
=
\sum_{i\in \operatorname{Fin} m} (M_{i,j}M_{i,k}:\mathbb R).
$$

In the signature, `m` and `M` are explicit; `κ` is implicit; the finiteness and decidable equality assumptions on `κ` are implicit instance arguments.

**Proof.** The proof extends the matrix equality entrywise. It unfolds the definition of the Gram matrix, matrix multiplication, and the Euclidean inner product on $\mathbb R^m$. The $(j,k)$-entry of the left side is

$$
\sum_{i\in \operatorname{Fin} m} (M_{i,j}:\mathbb R)(M_{i,k}:\mathbb R),
$$

while the corresponding entry of $M^{\mathsf T}M$ is the cast of

$$
\sum_{i\in \operatorname{Fin} m} M_{i,j}M_{i,k}.
$$

The two sums agree termwise by commutativity of multiplication in $\mathbb R$. The proof uses `Matrix.gram`, `Matrix.mul_apply`, `PiLp.inner_apply`, `RingHom.mapMatrix_apply`, and `Matrix.map_apply`, and finishes with a sum congruence using `mul_comm`.

## D3. `Formalism.F.slopesBdd_of`

**Statement.** Assume `Formalism.F.GramDetLe.{u,0,0}`: the determinant comparison statement for real inner product spaces, with the first space in universe `u` and the second space and index type in universe `0`. Then `Formalism.F.SlopesBdd.{u}` holds. Explicitly, for every real finite-dimensional inner product space `E` in universe `u` and every ℤ-submodule `L` of `E` with discrete topology, the set

$$
\operatorname{slopes}(L)
=
\{\operatorname{slope}(N)\mid N\le L,\ N\ne \bot\}
$$

is bounded above in $\mathbb R$.

In the signature, the determinant hypothesis `hG` is an explicit argument; the theorem has no other explicit parameters.

**Proof.** Fix `E`, `L`, and a discrete-topology assumption on `L`. Let $e_1,\dots,e_r$ be a finite ℤ-basis of `L`, where $r=\operatorname{rk}(L)=\dim_{\mathbb Z}L$. By D1, the underlying vectors $e_i\in E$ are ℝ-linearly independent.

Define the ℝ-linear map

$$
S:\mathbb R^r\to E,\qquad
S(x)=\sum_{i=1}^r x_i e_i.
$$

Because the $e_i$ are ℝ-linearly independent, $S$ is injective. The finite-dimensional antilipschitz theorem for injective linear maps gives a positive real number $K>0$ such that

$$
\|x\|\le K\|S(x)\|
$$

for all $x\in\mathbb R^r$.

Now take any nonzero ℤ-submodule $N\le L$. Since $N\subseteq L$ and $L$ is discrete, $N$ is discrete as well. Let $f_1,\dots,f_s$ be a finite ℤ-basis of $N$, where $s=\operatorname{rk}(N)=\dim_{\mathbb Z}N$. Since $N\ne\bot$, we have $s>0$. Express each $f_j$ in the ℤ-basis of $L$:

$$
f_j=\sum_{i=1}^r M_{i,j}e_i
$$

with integers $M_{i,j}$. Define $w_j\in\mathbb R^r$ by $w_j=(M_{1,j},\dots,M_{r,j})$. Then $S(w_j)=f_j$. The antilipschitz inequality for $S$ gives, for every choice of real coefficients $c_j$,

$$
\left\|\sum_{j=1}^s c_j w_j\right\|
\le
K\left\|\sum_{j=1}^s c_j f_j\right\|.
$$

Apply the assumed determinant comparison `GramDetLe` with $v_j=f_j$ and $w_j=w_j$, constant $C=K$. This yields

$$
\det\operatorname{Gram}(w)
\le
K^{2s}\det\operatorname{Gram}(f).
$$

By D2, applied to the integer matrix $M$, the matrix $\operatorname{Gram}(w)$ is the real cast of $M^{\mathsf T}M$. Hence its determinant is the real cast of $\det(M^{\mathsf T}M)$.

The vectors $w_j$ are ℝ-linearly independent: if $\sum_j c_j w_j=0$, applying $S$ gives $\sum_j c_j f_j=0$, and D1 applied to the ℤ-basis $f_j$ of $N$ gives all $c_j=0$. Therefore $\operatorname{Gram}(w)$ is positive definite, so its determinant is positive. Thus $\det(M^{\mathsf T}M)$ is a positive integer, and its real cast is at least $1$. Consequently

$$
1\le K^{2s}\det\operatorname{Gram}(f).
$$

Set $g=\det\operatorname{Gram}(f)$. The inequality implies $g>0$. Taking real logarithms gives

$$
0\le 2s\log K+\log g,
$$

so

$$
-2s\log K\le \log g.
$$

Because $N$ is discrete, the definition of `covol` gives

$$
\operatorname{covol}(N)=\sqrt g.
$$

Therefore

$$
\operatorname{slope}(N)
=
\frac{-\log(\operatorname{covol} N)}{\operatorname{rk} N}
=
\frac{-\log(\sqrt g)}{s}
=
\frac{-\log g}{2s}.
$$

Using the logarithmic inequality and $s>0$, this yields

$$
\operatorname{slope}(N)\le \log K.
$$

Thus every element of $\operatorname{slopes}(L)$ is at most $\log K$, so $\log K$ is an upper bound. This proves that $\operatorname{slopes}(L)$ is bounded above.
