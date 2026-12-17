---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/T2SpaceGeneralLinearGroup.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $k$ be a nonarchimedean local field, let $O$ be its valuation ring, and let $n$ be a finite index set. Write $G=\mathrm{GL}_n(k)$ and let $K$ be the image in $G$ of the natural map $\mathrm{GL}_n(O)\to \mathrm{GL}_n(k)$. The central object is this compact open subgroup $K$: it controls Haar measure on $G$, and together with the modular character it shows that every Haar measure on $G$ is also right-invariant. The module also proves that $G$ is Hausdorff, second countable, locally compact, and has the expected Borel structure, and it constructs Haar measures normalized on open subgroups of $K$.

## The compact open subgroup $K$

<!-- lean: GlobalTheory.SplitFlip.mem_KO_iff -->
For $g\in G$, one has

$$
K=\{\,g\in G : g_{ij}\in O \text{ and } (g^{-1})_{ij}\in O \text{ for all } i,j \,\}.
$$

Indeed, if $g$ is the image of an element of $\mathrm{GL}_n(O)$, then both $g$ and $g^{-1}$ have entries in $O$. Conversely, if $g$ and $g^{-1}$ have entries in $O$, form matrices $A$ and $B$ over $O$ whose reductions to $k$ are $g$ and $g^{-1}$. The map from matrices over $O$ to matrices over $k$ is injective, and since $g g^{-1}=g^{-1}g=I$, injectivity gives $AB=BA=I$. Thus $A$ is invertible over $O$, so $g$ lies in the image of $\mathrm{GL}_n(O)$.

<!-- lean: GlobalTheory.SplitFlip.isOpen_intMatrix -->
For finite row and column sets $R,S$, the set

$$
C_{R,S}=\{\,A\in \mathrm{Mat}_{R,S}(k): A_{rs}\in O \text{ for all } r,s\,\}
$$

is open in the matrix space. This follows because the valuation ring $O$ is open in $k$, and $C_{R,S}$ is a finite intersection of coordinate preimages of $O$.

<!-- lean: GlobalTheory.SplitFlip.isCompact_intMatrix -->
For arbitrary row and column sets $R,S$, the same set $C_{R,S}$ is compact. It is identified with the product $O^{R\times S}$; the valuation ring $O$ is compact in $k$, and a product of compact spaces is compact.

<!-- lean: GlobalTheory.SplitFlip.isOpen_KO -->
From these two facts, $K$ is both open and compact in $G$. Openness follows from the membership criterion: $K$ is the intersection of the preimages of $C_{n,n}$ under the continuous maps $g\mapsto g$ and $g\mapsto g^{-1}$.

<!-- lean: GlobalTheory.SplitFlip.isCompact_KO -->
Compactness follows from the closed embedding

$$
\kappa:G\longrightarrow \mathrm{Mat}_{n,n}(k)\times \mathrm{Mat}_{n,n}(k),\qquad
\kappa(g)=(g,g^{-1}),
$$

whose image is the closed set of pairs $(A,B)$ satisfying $AB=BA=I$. Since $K=\kappa^{-1}(C_{n,n}\times C_{n,n})$ and $C_{n,n}$ is compact, $K$ is compact.

## Topological and Borel structure of $G$

<!-- lean: GlobalTheory.SplitFlip.isEmbedding_val_GL -->
The map $g\mapsto g$ from $G$ to $\mathrm{Mat}_{n,n}(k)$ is a topological embedding. Inversion is continuous on the open set of invertible matrices, because the inverse is given by the adjugate divided by the determinant, and inversion in $k^\times$ is continuous. Hence the group topology of $G$ agrees with the subspace topology inherited from the matrix algebra.

Consequently:

<!-- lean: GlobalTheory.SplitFlip.t2Space_general_linear_group -->
- $G$ is Hausdorff, since the matrix algebra is a finite product of the Hausdorff field $k$.
<!-- lean: GlobalTheory.SplitFlip.secondCountable_GL -->
- $G$ is second countable, since $k$ is second countable and the matrix algebra is a finite product of copies of $k$.
<!-- lean: GlobalTheory.SplitFlip.locallyCompact_GL -->
- $G$ is locally compact. The map $g\mapsto (g,g^{-1})$ is a closed embedding of $G$ into a finite product of copies of $k$, which is locally compact; a closed subspace of a locally compact space is locally compact.

<!-- lean: GlobalTheory.SplitFlip.borel_GL -->
Assume now that $k$ carries a measurable space structure compatible with its topology. The Borel sigma-algebra on $G$ is the subspace Borel sigma-algebra induced by the embedding $g\mapsto g$ into the matrix algebra. The matrix algebra has the product Borel structure, and the embedding is measurable and induces the topology, so the Borel structure on $G$ is the expected one.

## Diagonal matrices

<!-- lean: GlobalTheory.SplitFlip.diagGL -->
For $c=(c_i)_{i\in n}\in (k^\times)^n$, let $D(c)$ be the diagonal matrix with diagonal entries $c_i$.

<!-- lean: GlobalTheory.SplitFlip.diagGL_val -->
It is an element of $G$, and its underlying matrix is exactly $\operatorname{diag}(c_i)$.

<!-- lean: GlobalTheory.SplitFlip.det_diagGL -->
Its determinant, as an element of $k^\times$, is

$$
\det D(c)=\prod_{i\in n} c_i.
$$

<!-- lean: GlobalTheory.SplitFlip.diagHom -->
The map

$$
(k^\times)^n\longrightarrow G,\qquad c\longmapsto D(c),
$$

is a monoid homomorphism.

These statements use only that $k$ is a field and $n$ is finite.

## A center-triviality lemma for multiplicative maps

<!-- lean: GlobalTheory.SplitFlip.hom_eq_one_of_center -->
Let $\phi:G\to \mathbb R_{\ge0}$ be a multiplicative map. Suppose $\phi$ is identically $1$ on the center of $G$. Then $\phi$ is identically $1$ on all of $G$.

The proof uses the standard diagonal-transvection decomposition of invertible matrices.

First, $\phi$ is invariant under conjugation: if $p x = y p$, then applying $\phi$ gives $\phi(p)\phi(x)=\phi(y)\phi(p)$. Since $\phi(p)\neq0$, we may cancel to get $\phi(x)=\phi(y)$.

For a diagonal element $D(c)$, let $\sigma$ run over all permutations of $n$. The matrices $D(c)$ and $D(c\circ\sigma)$ are conjugate by the permutation matrix of $\sigma$, so $\phi(D(c))=\phi(D(c\circ\sigma))$. The product over all $\sigma$ of the matrices $D(c\circ\sigma)$ is a scalar matrix, hence central, so its $\phi$-value is $1$. Multiplicativity gives

$$
\phi(D(c))^{|n|!}=1.
$$

Because $\phi(D(c))\ge 0$, this forces $\phi(D(c))=1$. The empty index set case is trivial.

Next, let $T_{ij}(a)=I+aE_{ij}$ be a transvection with $i\neq j$. Conjugating by the diagonal matrix with $-1$ in position $i$ and $1$ elsewhere sends $T_{ij}(a)$ to its inverse. Hence $\phi(T_{ij}(a))=\phi(T_{ij}(a)^{-1})$, and therefore

$$
\phi(T_{ij}(a))^2=\phi(T_{ij}(a))\phi(T_{ij}(a)^{-1})=\phi(I)=1.
$$

Again nonnegativity gives $\phi(T_{ij}(a))=1$.

Finally, every invertible matrix is a product of a diagonal matrix and transvections. Since $\phi$ is multiplicative and is $1$ on every such factor, $\phi(g)=1$ for all $g\in G$.

## The modular character

For a left Haar measure $\mu$ on $G$, right translation by $g$ scales $\mu$ by the modular character:

$$
(R_g)_*\mu=\chi(g)\mu,
$$

where $R_g(x)=xg$.

## Every Haar measure is right-invariant

<!-- lean: GlobalTheory.SplitFlip.isMulRightInvariant_of_haar -->
Let $\mu$ be a Haar measure on $G$. We show that every right translation preserves $\mu$.

First let $z$ be central in $G$. Then right translation by $z$ equals left translation by $z$. Since $\mu$ is left-invariant, $(R_z)_*\mu=\mu$. On the other hand, the modular-character formula gives $(R_z)_*\mu=\chi(z)\mu$. Evaluating both measures on the compact open subgroup $K$, we get

$$
\chi(z)\mu(K)=\mu(K).
$$

Now $K$ is open and nonempty, so $\mu(K)>0$, and $K$ is compact, so $\mu(K)<\infty$. Since $0<\mu(K)<\infty$, we may cancel $\mu(K)$ to obtain $\chi(z)=1$. Thus the modular character is trivial on the center.

Applying the center-triviality lemma to $\phi=\chi$, we obtain $\chi(g)=1$ for every $g\in G$. The modular-character formula then gives $(R_g)_*\mu=\mu$ for every $g$. Hence $\mu$ is right-invariant.

Therefore every Haar measure on $G$ is both left- and right-invariant.

## Normalized Haar measures on open subgroups of $K$

<!-- lean: GlobalTheory.SplitFlip.haarVol -->
Fix a reference Haar measure $\lambda$ on $G$. For a subgroup $J\le G$, define the normalized measure

$$
\nu_J=\lambda(J)^{-1}\lambda.
$$

<!-- lean: GlobalTheory.SplitFlip.haar_ne_zero_ne_top -->
Let $\mu$ be any Haar measure on $G$. If $J$ is open and $J\le K$, then

$$
0<\mu(J)<\infty.
$$

Indeed, $J$ is a nonempty open set containing the identity, so a Haar measure gives it positive measure; and $J\subseteq K$ with $K$ compact gives $\mu(J)\le \mu(K)<\infty$.

<!-- lean: GlobalTheory.SplitFlip.isHaarMeasure_haarVol -->
Now let $J$ be open and contained in $K$. Since $\lambda(J)$ is finite and nonzero, scaling $\lambda$ by $\lambda(J)^{-1}$ preserves the Haar property. Thus $\nu_J$ is a Haar measure on $G$.

<!-- lean: GlobalTheory.SplitFlip.haarVol_self -->
Moreover,

$$
\nu_J(J)=\lambda(J)^{-1}\lambda(J)=1.
$$

<!-- lean: GlobalTheory.SplitFlip.eq_haarVol -->
If a Haar measure $\mu$ on $G$ satisfies $\mu(J)=1$ (for an open subgroup $J\le K$), then $\mu=\nu_J$. Indeed, since $\nu_J$ is a Haar measure, $\mu$ is a positive scalar multiple of $\nu_J$; evaluating at $J$ and using $\nu_J(J)=1$ shows the scalar must be $1$.

<!-- lean: GlobalTheory.SplitFlip.isHaarMeasure_haarVol_KO -->
In particular, taking $J=K$, the normalized measure $\nu_K$ is a Haar measure on $G$, since $K$ is open and $K\subseteq K$.
