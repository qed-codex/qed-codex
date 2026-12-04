---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/GramDetLe.lean"
declarations: ["Formalism.F.linearCombinationMap", "Formalism.F.linearCombinationMap_apply", "Formalism.F.det_gram_eq_normDet_sq", "Formalism.F.gram_det_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "db20fa66ce573886a8ad09aacaad2401d417c28a778b6c2a22b0cf96d4df25f9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.F` and is a `noncomputable` section. It opens `Module`. No global variables are declared; each declaration introduces its own type and instance parameters. All named type variables are universe-polymorphic in the source, so they are not forced to lie in `Type` rather than an arbitrary universe. The notation used is ordinary norm notation $\|\cdot\|$, real inner product notation, finite rank $\operatorname{finrank}_{\mathbb R}$, determinants, Gram matrices, and finite sums.

## D1. `Formalism.F.normDet_le_pow_finrank`

Let $R$ and $F$ be real inner product spaces, with $R$ finite-dimensional over $\mathbb R$. Let $g:R\to F$ be an $\mathbb R$-linear map, let $K\in\mathbb R$, assume $0\le K$, and assume

$$
\|g(y)\|\le K\|y\|\qquad\text{for all }y\in R.
$$

Then

$$
\operatorname{normDet}(g)\le K^{\operatorname{finrank}_{\mathbb R}R},
$$

where $\operatorname{normDet}$ is `LinearMap.normDet`.

The parameters $R,F$ and their typeclass assumptions are implicit; $g,K,0\le K$, and the operator bound are explicit.

Proof outline: The proof unfolds `LinearMap.normDet`. If the defining condition for `normDet` fails, then `normDet(g)=0`, and the right-hand side is nonnegative because $K\ge0$. Otherwise, choose an orthonormal basis of the range of $g$ of the same cardinality as a basis of $R$, and identify the range of $g$ isometrically with $R$. Let $T:R\to R$ be the composite of this isometry with the range restriction of $g$. The matrix of the range restriction of $g$ in suitable bases equals the matrix of $T$, so `normDet(g)=|\det T|`. Since the chosen isometry preserves norms, $T$ has the same norm as $g$, hence maps the open unit ball into the closed ball of radius $K$. Taking volumes and using the formula for the volume of the image of a ball under a linear map gives

$$
|\det T|\,\operatorname{vol}(B(0,1))\le \operatorname{vol}(\overline B(0,K))
=K^{\operatorname{finrank}_{\mathbb R}R}\operatorname{vol}(B(0,1)).
$$

The unit ball has positive finite volume, so cancellation yields the desired inequality.

## D2. `Formalism.F.linearCombinationMap`

Let $E$ be a real inner product space, let $\iota$ be a finite type, and let $v:\iota\to E$. The definition constructs the $\mathbb R$-linear map

$$
L_v:\operatorname{EuclideanSpace}_{\mathbb R}(\iota)\longrightarrow E
$$

by

$$
L_v(c)=\sum_{i\in\iota} c_i\,v_i.
$$

Here $E$ and $\iota$ are implicit; the function $v$ is explicit. There is no decidable-equality assumption on $\iota$. Linearity is verified using distributivity of finite sums and scalar multiplication.

## D3. `Formalism.F.linearCombinationMap_apply`

With the same assumptions as in D2, for every $v:\iota\to E$ and every

$$
c\in \operatorname{EuclideanSpace}_{\mathbb R}(\iota),
$$

one has

$$
L_v(c)=\sum_{i\in\iota} c_i\,v_i.
$$

The parameters $v$ and $c$ are explicit; $E$ and $\iota$ are implicit. The proof is by definitional equality.

## D4. `Formalism.F.det_gram_eq_normDet_sq`

Let $E$ be a real inner product space, let $\iota$ be a finite type with decidable equality, and let $v:\iota\to E$. Write $L_v$ for `linearCombinationMap v`. Then

$$
\det(\operatorname{Gram}(v))
=
\operatorname{normDet}(L_v)^2,
$$

where $\operatorname{Gram}(v)$ is the real matrix with entries $\langle v_i,v_j\rangle_{\mathbb R}$. The parameter $v$ is explicit; $E$ and $\iota$ and the instances are implicit. No finite-dimensionality of $E$ is assumed.

Proof outline: The proof uses two private auxiliary facts. First, if $c\neq0$ and $L_v(c)=0$, then $\det(\operatorname{Gram}(v))=0$; this is obtained by exhibiting a nonzero vector in the kernel of the Gram matrix. Second, for any orthonormal basis $b$ of $\operatorname{EuclideanSpace}_{\mathbb R}(\iota)$, the Gram matrix of the family $k\mapsto L_v(b_k)$ is the matrix, in the basis $b$, of the endomorphism

$$
L_v|_{\operatorname{range} L_v}^{\dagger}\circ L_v|_{\operatorname{range} L_v},
$$

where the dagger denotes the adjoint. This follows entrywise from the defining property of the adjoint.

The proof then observes that $v_i=L_v(e_i)$, where $e_i$ is the $i$-th standard basis vector. Applying the second auxiliary fact to the standard orthonormal basis and taking determinants gives

$$
\det(\operatorname{Gram}(v))
=
\det\!\left(L_v|_{\operatorname{range} L_v}^{\dagger}\circ L_v|_{\operatorname{range} L_v}\right).
$$

Next the definition of `normDet` is unfolded. If its defining condition holds, choose an orthonormal basis of the range of $L_v$ of the same size as the domain, and let $M$ be the matrix of the range restriction of $L_v$ from the standard basis to that range basis. The Gram matrix of the family $L_v(\text{standard basis vectors})$ is then $M^{T}M$. Hence its determinant is $\det(M)^2$. The true branch of `normDet` is $|\det(M)|$, whose square is again $\det(M)^2$. This proves the equality in this case.

If the defining condition for `normDet` fails, then `normDet(L_v)=0`. Failure of the condition implies that $L_v$ cannot be injective; otherwise its range would have full dimension and the condition would hold. Thus the kernel of $L_v$ is nonzero. Choose $c\neq0$ with $L_v(c)=0$. The first auxiliary fact gives $\det(\operatorname{Gram}(v))=0$, so both sides are zero.

## D5. `Formalism.F.gram_det_le`

The theorem `Formalism.F.gram_det_le` has statement exactly the proposition `Formalism.F.GramDetLe` from the reference material. It has no explicit parameters in its declaration.

Proof outline: Unfolding `GramDetLe`, introduce real inner product spaces $E,F$, a finite type $\iota$ with decidable equality, maps $v,w:\iota\to E$ and $w:\iota\to F$ in the intended roles, a real constant $C$, and the hypothesis

$$
\left\|\sum_i c_i w_i\right\|\le C\left\|\sum_i c_i v_i\right\|
$$

for every coefficient function $c:\iota\to\mathbb R$. Let $L_v$ and $L_w$ be the associated `linearCombinationMap`s. By D3, the hypothesis becomes

$$
\|L_w(c)\|\le C\|L_v(c)\|
$$

for every $c\in\operatorname{EuclideanSpace}_{\mathbb R}(\iota)$.

The proof splits on whether $L_v$ is injective.

If $L_v$ is injective, first handle the case $\iota=\varnothing$, where the Gram matrices are empty and both determinants are $1$. Otherwise, prove $C\ge0$: if $C<0$, evaluate the inequality at a standard basis vector $e_i$; since the left side is nonnegative and $C<0$, this forces $L_v(e_i)=0$, contradicting injectivity. Then let $e:\operatorname{EuclideanSpace}_{\mathbb R}(\iota)\to\operatorname{range}L_v$ be the linear equivalence induced by injectivity, and let $P:E\to\operatorname{range}L_v$ be orthogonal projection. Define $G:E\to F$ by

$$
G(y)=L_w(e^{-1}(P y)).
$$

Then $G\circ L_v=L_w$. On the subspace $\operatorname{range}L_v$, the restriction of $G$ satisfies the same norm bound $C$, because $P$ fixes elements of the range. Applying D1 to this restriction gives

$$
\operatorname{normDet}(G|_{\operatorname{range}L_v})\le C^{\operatorname{Fintype.card}\iota}.
$$

Using multiplicativity of `normDet` for the composition $G\circ L_v=L_w$, one obtains

$$
\operatorname{normDet}(L_w)
\le
C^{\operatorname{Fintype.card}\iota}\operatorname{normDet}(L_v).
$$

Squaring both sides and rewriting both squared norm-determinants by D4 gives

$$
\det(\operatorname{Gram}(w))
\le
C^{2\operatorname{Fintype.card}\iota}\det(\operatorname{Gram}(v)).
$$

If $L_v$ is not injective, its kernel is nonzero. Choose $c\neq0$ with $L_v(c)=0$. The norm inequality gives $L_w(c)=0$. The private kernel lemma used in D4, applied to $w$, gives $\det(\operatorname{Gram}(w))=0$. The right-hand side is nonnegative because $C^{2\operatorname{Fintype.card}\iota}\ge0$ and Gram matrices are positive semidefinite. Hence the desired inequality holds.
