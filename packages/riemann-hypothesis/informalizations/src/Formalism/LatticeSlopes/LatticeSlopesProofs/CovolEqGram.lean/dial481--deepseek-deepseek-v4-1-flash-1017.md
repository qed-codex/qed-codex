---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/CovolEqGram.lean"
declarations: ["Formalism.F.covol_eq_gram"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6cf24442d7a541dddac96be7c48c322e7b7235c3d3bbc6e3018571c6b2bca54b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 2, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.F`, with `Module` and `Submodule` opened. There are no global variables or global assumptions; each theorem introduces its own parameters. The type parameters appearing as `Type*` range over arbitrary universes, not only over `Type`; in particular, the types $E$, $\iota$, and $\kappa$ below are universe-polymorphic. The only declarations in the module are the three theorems listed.

---

## D1. `Formalism.F.gram_sum_smul_eq_transpose_mul`

Let $E$ be a type in an arbitrary universe equipped with a normed additive commutative group structure and a real inner product space structure. Let $\iota$ be a finite type, and let $\kappa$ be any type. Let $v:\iota\to E$ be a family of vectors and let $P$ be a real matrix with rows indexed by $\iota$ and columns indexed by $\kappa$. Thus $P_{ij}\in\mathbb R$ for $i\in\iota$, $j\in\kappa$. The parameter $v$ and $P$ are explicit; $E,\iota,\kappa$ and the typeclass assumptions are implicit.

Define the family

$$
w_j=\sum_{i\in\iota} P_{ij}\,v_i \qquad (j\in\kappa).
$$

Let $G(v)$ denote the Gram matrix of $v$, with entries $\langle v_i,v_{i'}\rangle_{\mathbb R}$, and similarly $G(w)$. The theorem states

$$
G(w)=P^{T}G(v)P.
$$

Equivalently, for all $j,k\in\kappa$,

$$
\left\langle \sum_{i\in\iota}P_{ij}v_i,\ \sum_{d\in\iota}P_{dk}v_d\right\rangle_{\mathbb R}
=
\sum_{i\in\iota}\sum_{d\in\iota} P_{ij}\,P_{dk}\,\langle v_i,v_d\rangle_{\mathbb R}.
$$

The proof is entrywise. It unfolds the Gram matrix and matrix multiplication, applies additivity and real scalar-linearity of the inner product in both arguments, rewrites finite sums, and then for each pair of summation indices reduces the equality to a ring identity.

---

## D2. `Formalism.F.det_gram_basis_eq`

Let $E$ be a type in an arbitrary universe with a normed additive commutative group structure and a real inner product space structure. Let $L$ be a $\mathbb Z$-submodule of $E$. Let $\iota$ and $\kappa$ be finite types with decidable equality. Let $b$ be a $\mathbb Z$-basis of $L$ indexed by $\iota$, and let $c$ be a $\mathbb Z$-basis of $L$ indexed by $\kappa$. The submodule $L$, the bases $b$ and $c$, and the index types are as in the signature; the typeclass assumptions are instance implicit. There is no finite-dimensionality assumption on $E$ and no discreteness assumption on $L$.

The theorem states

$$
\det\bigl(\langle b_i,b_j\rangle_{\mathbb R}\bigr)_{i,j\in\iota}
=
\det\bigl(\langle c_k,c_l\rangle_{\mathbb R}\bigr)_{k,l\in\kappa},
$$

where each $b_i$ and $c_k$ is first coerced from $L$ to $E$, and the Gram matrices are real matrices.

The proof proceeds as follows. First choose the basis-index equivalence $e:\iota\simeq\kappa$ between $b$ and $c$, and reindex $c$ by $e^{-1}$ to obtain a basis $c'$ indexed by $\iota$. The Gram matrix of $c'$ is the Gram matrix of $c$ with rows and columns permuted by $e$, so its determinant equals the determinant for $c$ by invariance of the determinant under simultaneous row and column permutation.

Next let $M$ be the integer change-of-basis matrix expressing $b$ in the basis $c'$:

$$
b_i=\sum_{k\in\iota} M_{ki}\,c'_k,
$$

and let $P$ be the real matrix obtained by casting the entries of $M$ to $\mathbb R$. Applying D1 to the family $c'$ and the matrix $P$ gives

$$
G(b)=P^{T}G(c')P.
$$

Taking determinants and using multiplicativity and transposition gives

$$
\det G(b)=\det(P)^2\det G(c').
$$

The integer matrix $M$ is unimodular: its determinant times the determinant of the inverse change-of-basis matrix is $1$. Hence the determinant of $M$ is a unit in $\mathbb Z$, so it is $1$ or $-1$. Therefore $\det(P)=\pm1$, and $\det(P)^2=1$. Thus $\det G(b)=\det G(c')$, and this equals the determinant for $c$.

---

## D3. `Formalism.F.covol_eq_gram`

The theorem `Formalism.F.covol_eq_gram` has no explicit parameters; its statement is exactly the proposition `Formalism.F.CovolEqGram`, with the universe parameters of that proposition.

Concretely, the proposition says: for every type $E$ in an arbitrary universe with a normed additive commutative group structure, a real inner product space structure, and finite-dimensionality over $\mathbb R$; for every $\mathbb Z$-submodule $L$ of $E$ equipped with the discrete topology; for every finite index type $\iota$ with decidable equality; and for every $\mathbb Z$-basis $b$ of $L$ indexed by $\iota$,

$$
\operatorname{covol}(L)
=
\sqrt{\det\bigl(\langle b_i,b_j\rangle_{\mathbb R}\bigr)_{i,j\in\iota}},
$$

where $b_i$ is coerced from $L$ to $E$. Here `Formalism.F.covol` is the reference definition of covolume.

The proof introduces all quantified objects. It unfolds the definition of `Formalism.F.covol`. Because the hypothesis that $L$ has the discrete topology is present, the nontrivial branch of the definition is selected, so the covolume is the square root of the determinant of the Gram matrix of the canonical finite $\mathbb Z$-basis of $L$. The goal is therefore to show that this determinant equals the determinant of the Gram matrix of the arbitrary basis $b$. This is exactly D2, `Formalism.F.det_gram_basis_eq`, applied to $L$, the canonical finite basis of $L$, and $b$. The two determinants are equal, hence their real square roots are equal.
