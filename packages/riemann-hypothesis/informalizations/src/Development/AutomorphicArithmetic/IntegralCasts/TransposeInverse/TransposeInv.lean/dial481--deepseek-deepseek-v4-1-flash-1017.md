---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/TransposeInverse/TransposeInv.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $n$ is a finite set and $R$ is a commutative ring. Let $\operatorname{GL}_n(R)$ denote the group of invertible $n\times n$ matrices over $R$. For $g\in \operatorname{GL}_n(R)$, write $\operatorname{mat}(g)$ for the underlying $n\times n$ matrix. The central object is the transpose-inverse map

$$
\Theta(g)=(g^{-1})^{\mathsf T},
$$

where the inverse is taken in $\operatorname{GL}_n(R)$ and the transpose is taken on the underlying matrix. The main result is that $\Theta$ is an involutive automorphism of $\operatorname{GL}_n(R)$; it is natural under ring homomorphisms, its determinant is the inverse determinant, and it is continuous for any topology on $R$ when the general linear group carries the units topology.

<!-- lean: Reformulated.TransposeInverseTheory.transposeInvFun -->
**Definition 1 (Transpose-inverse function).** For $g\in \operatorname{GL}_n(R)$, define $\Phi(g)$ to be the element of $\operatorname{GL}_n(R)$ whose underlying matrix is

$$
\operatorname{mat}(\Phi(g))=\operatorname{mat}(g^{-1})^{\mathsf T}.
$$

This is well defined: the inverse of $\Phi(g)$ is the element whose underlying matrix is $\operatorname{mat}(g)^{\mathsf T}$, because transposing the identities $g g^{-1}=1$ and $g^{-1}g=1$ shows that these two matrices are inverse to one another.

<!-- lean: Reformulated.TransposeInverseTheory.transposeInvFun_involutive -->
**Theorem 2 (Involution).** The map $\Phi$ is involutive: for every $g\in \operatorname{GL}_n(R)$,

$$
\Phi(\Phi(g))=g.
$$

Indeed, by Definition 1 the underlying matrix of $\Phi(\Phi(g))$ is the transpose of the underlying matrix of $\Phi(g)^{-1}$. Since $\Phi(g)^{-1}$ has underlying matrix $\operatorname{mat}(g)^{\mathsf T}$, applying transpose twice gives $\operatorname{mat}(g)$.

<!-- lean: Reformulated.TransposeInverseTheory.transposeInv -->
**Definition 3 (Transpose-inverse automorphism).** Let $\Theta:\operatorname{GL}_n(R)\to \operatorname{GL}_n(R)$ be the multiplicative equivalence whose underlying function is $\Phi$. The inverse function is again $\Phi$ by Theorem 2. For $g,h\in \operatorname{GL}_n(R)$,

$$
\Theta(gh)=((gh)^{-1})^{\mathsf T}=(h^{-1}g^{-1})^{\mathsf T}
=(g^{-1})^{\mathsf T}(h^{-1})^{\mathsf T}=\Theta(g)\Theta(h),
$$

using that inversion reverses products and that transpose reverses the order of matrix multiplication. Thus $\Theta$ is a group automorphism of $\operatorname{GL}_n(R)$.

<!-- lean: Reformulated.TransposeInverseTheory.coe_transposeInv -->
**Lemma 4 (Underlying matrix of the automorphism).** For every $g\in \operatorname{GL}_n(R)$,

$$
\operatorname{mat}(\Theta(g))=\operatorname{mat}(g^{-1})^{\mathsf T}.
$$

This is exactly the defining formula for $\Theta$.

<!-- lean: Reformulated.TransposeInverseTheory.coe_transposeInv_inv -->
**Lemma 5 (Underlying matrix of the inverse image).** For every $g\in \operatorname{GL}_n(R)$,

$$
\operatorname{mat}(\Theta(g)^{-1})=\operatorname{mat}(g)^{\mathsf T}.
$$

Indeed, $\Theta(g)$ has underlying matrix $\operatorname{mat}(g^{-1})^{\mathsf T}$, whose inverse is the transpose of the inverse of $\operatorname{mat}(g^{-1})$, namely $\operatorname{mat}(g)^{\mathsf T}$.

<!-- lean: Reformulated.TransposeInverseTheory.transposeInv_apply -->
**Lemma 6 (Entry formula).** For every $g\in \operatorname{GL}_n(R)$ and all $i,j\in n$,

$$
\operatorname{mat}(\Theta(g))_{ij}=\operatorname{mat}(g^{-1})_{ji}.
$$

This is the entrywise meaning of the transpose in Lemma 4.

<!-- lean: Reformulated.TransposeInverseTheory.transposeInv_transposeInv -->
**Corollary 7 (Double application).** For every $g\in \operatorname{GL}_n(R)$,

$$
\Theta(\Theta(g))=g.
$$

This is the involutivity of the underlying function $\Phi$ from Theorem 2.

<!-- lean: Reformulated.TransposeInverseTheory.transposeInv_symm -->
**Corollary 8 (Self-inverse equivalence).** The inverse multiplicative equivalence of $\Theta$ is $\Theta$ itself. Equivalently, the automorphism $\Theta$ has order at most two.

<!-- lean: Reformulated.TransposeInverseTheory.det_transposeInv -->
**Theorem 9 (Determinant).** Let $\det:\operatorname{GL}_n(R)\to R^\times$ be the determinant homomorphism, where $R^\times$ is the group of units of $R$. For every $g\in \operatorname{GL}_n(R)$,

$$
\det(\Theta(g))=\det(g)^{-1}.
$$

Indeed, the determinant of $\Theta(g)$ is the determinant of the transpose of $\operatorname{mat}(g^{-1})$, which equals the determinant of $\operatorname{mat}(g^{-1})$, and this is $\det(g)^{-1}$.

<!-- lean: Reformulated.TransposeInverseTheory.map_transposeInv -->
**Theorem 10 (Naturality under ring homomorphisms).** Let $S$ be a commutative ring and let $f:R\to S$ be a ring homomorphism. Let $\operatorname{GL}_n(f):\operatorname{GL}_n(R)\to \operatorname{GL}_n(S)$ be the map obtained by applying $f$ entrywise to matrices. Write $\Theta_R$ and $\Theta_S$ for the transpose-inverse automorphisms over $R$ and over $S$, respectively. For every $g\in \operatorname{GL}_n(R)$,

$$
\operatorname{GL}_n(f)(\Theta_R(g))=\Theta_S(\operatorname{GL}_n(f)(g)).
$$

In words, applying transpose-inverse over $R$ and then extending entries by $f$ gives the same result as first extending entries by $f$ and then applying transpose-inverse over $S$. Both sides have underlying matrix obtained by applying $f$ entrywise to $\operatorname{mat}(g^{-1})^{\mathsf T}$, which equals $\bigl(f(\operatorname{mat}(g))^{-1}\bigr)^{\mathsf T}$, since $f$ preserves multiplication and unit.

<!-- lean: Reformulated.TransposeInverseTheory.continuous_transposeInv -->
**Theorem 11 (Continuity).** Suppose $R$ carries a topology. Give the matrix space the product topology and give $\operatorname{GL}_n(R)$ the units topology, namely the initial topology induced by the two maps

$$
g\mapsto \operatorname{mat}(g),\qquad g\mapsto \operatorname{mat}(g^{-1}).
$$

Then $\Theta:\operatorname{GL}_n(R)\to \operatorname{GL}_n(R)$ is continuous. Indeed, the underlying matrix of $\Theta(g)$ is $\operatorname{mat}(g^{-1})^{\mathsf T}$, which is the composition of the second coordinate map with transpose, and the underlying matrix of $\Theta(g)^{-1}$ is $\operatorname{mat}(g)^{\mathsf T}$, which is the composition of the first coordinate map with transpose. Transpose is continuous because it merely permutes the finitely many matrix entries. Hence both coordinate maps of $\Theta$ are continuous, and by the defining property of the initial topology on $\operatorname{GL}_n(R)$, the map $\Theta$ is continuous.
