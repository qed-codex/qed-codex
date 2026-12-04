---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/GramBlock.lean"
declarations: ["Formalism.HN.gramBlock_norm_sum_sq", "Formalism.HN.gram_block_determinant"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "af05e354525ac9a1c65e750dc7467efa775a7daef82a0f8ee9a343cdb1b34e48", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HN`, inside a noncomputable section, with `open Module`. There are no ambient variables or hypotheses stated once for all declarations. For a finite index type $I$ and a map $z:I\to V$ into a real inner product space $V$, write $\operatorname{Gram}(z)$ for the real matrix with entries

$$
\operatorname{Gram}(z)_{ij}=\langle z_i,z_j\rangle_{\mathbb R}.
$$

Here $\langle\cdot,\cdot\rangle_{\mathbb R}$ is the real inner product and $\|\cdot\|$ is its induced norm.

D1 and D2 are universe-polymorphic in their type parameters. D3 asserts the proposition `Formalism.HN.GramBlock`; in that proposition the quantified types $P,E,E',\iota$ all lie in `Type` (universe $0$), not in arbitrary universes.

---

## D1. `Formalism.HN.gramBlock_norm_sum_sq`

Let $P$ be a finite type, let $F$ be a real inner product space with a normed additive commutative group structure, and let $y:P\to F$. Assume that the family $y$ is pairwise orthogonal:

$$
\forall v\,w\in P,\quad v\ne w \implies \langle y_v,y_w\rangle_{\mathbb R}=0.
$$

Then

$$
\left\|\sum_{v\in P} y_v\right\|^2=\sum_{v\in P}\|y_v\|^2.
$$

No finite-dimensionality assumption and no decidable equality assumption is required.

Proof: The left side is rewritten as the real inner product of $\sum_v y_v$ with itself using $\|x\|^2=\langle x,x\rangle$. Expanding both arguments by additivity of the inner product gives a double sum

$$
\sum_{v\in P}\sum_{w\in P}\langle y_v,y_w\rangle.
$$

For each fixed $v$, the inner sum over $w$ reduces to the single term $w=v$, because all off-diagonal terms vanish by the orthogonality hypothesis. The remaining diagonal term is rewritten as $\|y_v\|^2$. Summing over $v$ gives the result.

---

## D2. `Formalism.HN.gramBlock_gram_comb`

Let $\iota$ be a finite type. Let $E$ and $F$ be real inner product spaces with normed additive commutative group structures. Let $g:E\to F$ be a real-linear map, let $f:\iota\to E$, and let $M$ be an $\iota\times\iota$ matrix over $\mathbb R$. Then

$$
\operatorname{Gram}\left(j\mapsto g\left(\sum_{i\in\iota} M_{ij}\,f_i\right)\right)
=
M^{\mathsf T}\operatorname{Gram}(i\mapsto g(f_i))\,M.
$$

Equivalently, for all $j,l\in\iota$,

$$
\left\langle g\left(\sum_i M_{ij}f_i\right),
g\left(\sum_k M_{kl}f_k\right)\right\rangle_{\mathbb R}
=
\sum_{i,k} M_{kj}\,M_{il}\,
\langle g(f_k),g(f_i)\rangle_{\mathbb R}.
$$

No finite-dimensionality assumption and no decidable equality assumption is required.

Proof: Compare the two matrices entry by entry. On the left, use linearity of $g$ and of the inner product to expand the two finite sums. On the right, use the definition of matrix multiplication and transpose. The resulting double sums agree; the equality is completed by rearranging the finite summands and using commutativity of multiplication in $\mathbb R$.

---

## D3. `Formalism.HN.gram_block_determinant`

This theorem asserts the proposition `Formalism.HN.GramBlock`. Unfolded, it states the following.

Let $P$ and $\iota$ be finite types with decidable equality. Let $E$ and $E'$ be finite-dimensional real inner product spaces, each with a normed additive commutative group structure. Let

$$
Ev:P\to \operatorname{Sub}_{\mathbb R}(E),\qquad
Ev':P\to \operatorname{Sub}_{\mathbb R}(E')
$$

be families of real submodules, let $T:E\to E'$ be real-linear, let $c:P\to\mathbb R$, let $W\le E$ be a real submodule, and let $u:\iota\to E$.

Assume, in order:

1. The submodules $Ev(v)$ are pairwise orthogonal:
   

$$
\forall v\,w,\ v\ne w \implies
   \forall x\in Ev(v),\ \forall y\in Ev(w),\quad
   \langle x,y\rangle_{\mathbb R}=0.
$$

2. The submodules $Ev'(v)$ are pairwise orthogonal:
   

$$
\forall v\,w,\ v\ne w \implies
   \forall x\in Ev'(v),\ \forall y\in Ev'(w),\quad
   \langle x,y\rangle_{\mathbb R}=0.
$$

3. All $c(v)$ are nonnegative:
   

$$
\forall v\in P,\quad 0\le c(v).
$$

4. The map $T$ sends $Ev(v)$ into $Ev'(v)$ with the stated norm bound:
   

$$
\forall v\in P,\ \forall x\in Ev(v),\quad
   T x\in Ev'(v)
   \quad\text{and}\quad
   \|T x\|\le c(v)\|x\|.
$$

5. The submodule $W$ is the supremum of its intersections with the $Ev(v)$:
   

$$
W=\sup_{v\in P}\bigl(W\cap Ev(v)\bigr).
$$

6. The family $u$ is linearly independent over $\mathbb R$.
7. The span of $u$ is $W$:
   

$$
\operatorname{span}_{\mathbb R}\{u_i:i\in\iota\}=W.
$$

Put

$$
k_v=\operatorname{finrank}_{\mathbb R}\bigl(W\cap Ev(v)\bigr).
$$

Then the following conjunction holds.

First,

$$
\det\operatorname{Gram}(i\mapsto T(u_i))
\le
\left(\prod_{v\in P} c(v)^{2k_v}\right)
\det\operatorname{Gram}(u).
$$

Second, if additionally

$$
\forall v\in P,\ \forall x,y\in Ev(v),\quad
\langle T x,T y\rangle_{\mathbb R}
=
c(v)^2\langle x,y\rangle_{\mathbb R},
$$

then equality holds:

$$
\det\operatorname{Gram}(i\mapsto T(u_i))
=
\left(\prod_{v\in P} c(v)^{2k_v}\right)
\det\operatorname{Gram}(u).
$$

Proof outline: The proof uses an auxiliary private lemma, not among the listed declarations: if $\kappa$ is a finite type with decidable equality, $F$ is a real inner product space, and $w:\kappa\to F$ satisfies

$$
\left\|\sum_{a\in\kappa} x_a w_a\right\|^2\le \sum_{a\in\kappa}x_a^2
$$

for every real coefficient family $x:\kappa\to\mathbb R$, then

$$
\det\operatorname{Gram}(w)\le 1.
$$

That lemma is proved by diagonalizing the positive semidefinite Gram matrix $\operatorname{Gram}(w)$ in an orthonormal eigenbasis: its determinant is the product of its nonnegative eigenvalues, and the eigenvalue equation together with the assumed norm inequality bounds each eigenvalue by $1$.

For the main theorem, first choose for each $v\in P$ an orthonormal basis $B_v$ of the finite-dimensional real space $W\cap Ev(v)$. Let $f$ be the family indexed by the sigma type $\Sigma_{v\in P}\operatorname{Fin}(k_v)$, with $f(v,i)=B_v(i)\in E$. The proof verifies:

- each $f(v,i)$ lies in $W\cap Ev(v)$;
- the family $f$ is orthonormal: within one fiber $v$ this follows from the chosen orthonormal basis, and across distinct fibers $v\ne w$ it follows from the orthogonality hypothesis on the $Ev(v)$;
- the span of $f$ is $W$, using $W=\sup_v(W\cap Ev(v))$ and the orthonormal-basis expansion of each vector in $W\cap Ev(v)$;
- the index type $\Sigma_v\operatorname{Fin}(k_v)$ has the same cardinality as $\iota$, because both the linearly independent family $f$ and the linearly independent family $u$ span the same finite-dimensional space $W$.

Using an equivalence between these two index types, the proof reindexes $f$ as a family $f':\iota\to E$, still orthonormal and spanning $W$. Each $u_j$ is then written as a finite linear combination

$$
u_j=\sum_{i\in\iota} M_{ij}\,f'_i
$$

for a real matrix $M$.

Now apply D2 twice:

- with $g=\operatorname{id}_E$, using that $\operatorname{Gram}(f')$ is the identity matrix, obtain
  

$$
\det\operatorname{Gram}(u)=(\det M)^2;
$$

- with $g=T$, obtain
  

$$
\det\operatorname{Gram}(T\circ u)
  =
  (\det M)^2\det\operatorname{Gram}(T\circ f').
$$

Reindexing $f'$ back to $f$ does not change the determinant of the Gram matrix of $T\circ f'$.

Next, the product is rewritten as

$$
\prod_{v\in P} c(v)^{2k_v}
=
\prod_{a\in\Sigma_v\operatorname{Fin}(k_v)} c(a.1)^2.
$$

For each $a=(v,i)$, the assumptions give $T(f_a)\in Ev'(v)$ and $\|T(f_a)\|\le c(v)$ because $f_a$ is a unit vector.

To prove

$$
\det\operatorname{Gram}(T\circ f)\le
\prod_{a} c(a.1)^2,
$$

the proof splits into two cases. If some relevant $c(a.1)$ is zero, then $T(f_a)=0$, so the corresponding row of the Gram matrix is zero and its determinant is $0$, while the right-hand product is nonnegative. Otherwise all relevant $c(a.1)$ are positive; define

$$
w_a=c(a.1)^{-1}T(f_a).
$$

Then

$$
\operatorname{Gram}(T\circ f)
=
D\,\operatorname{Gram}(w)\,D,
$$

where $D$ is the diagonal matrix with entries $c(a.1)$. To apply the auxiliary lemma to $w$, take arbitrary real coefficients $x_a$, define

$$
z_v=\sum_i x_{(v,i)} f_{(v,i)}\in Ev(v),
\qquad
y_v=c(v)^{-1}T(z_v)\in Ev'(v).
$$

Using the norm bound for $T$, one has $\|y_v\|\le \|z_v\|$ for each $v$. By D1 applied to the orthogonal family $y$, then D1 applied to the orthogonal family $z$, and finally orthonormality of $f$, one obtains

$$
\left\|\sum_a x_a w_a\right\|^2\le \sum_a x_a^2.
$$

Thus the auxiliary lemma gives $\det\operatorname{Gram}(w)\le 1$. Multiplying by the nonnegative diagonal factors yields the desired determinant bound. Combining this with the identities involving $M$ gives the first conclusion, the inequality.

For the equality part, assume

$$
\langle T x,T y\rangle=c(v)^2\langle x,y\rangle
$$

for all $v$ and all $x,y\in Ev(v)$. For two indices in the same fiber $v$, orthonormality of the chosen basis gives

$$
\langle T(f_{v,i}),T(f_{v,j})\rangle
=
c(v)^2\delta_{ij}.
$$

For indices in distinct fibers, the orthogonality hypothesis on the $Ev'(v)$ gives zero. Hence $\operatorname{Gram}(T\circ f)$ is diagonal with diagonal entries $c(a.1)^2$, so its determinant is exactly $\prod_a c(a.1)^2$. Substituting this into the earlier determinant identities and the product identity gives

$$
\det\operatorname{Gram}(T\circ u)
=
\left(\prod_{v\in P}c(v)^{2k_v}\right)
\det\operatorname{Gram}(u),
$$

which is the second conclusion, the equality case.
