---
module: "src/Formalism/FockGram/StatementLat.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module defines Gram matrices and orthogonal sums for bilinear and sesquilinear forms, and states (as propositions, without proofs in this file) a family of identities about them: the change-of-basis formula and its determinant form, the orthogonal-sum and tensor-product formulas for Gram matrices, integer index formulas for submodules and dual lattices, and the covolume formula for the integer lattice spanned by a real basis. The organizing principle is that forming a Gram matrix is natural under change of basis, direct sums, tensor products, and passage to dual lattices.

<!-- lean: Formalism.E.sgram -->
**Definition 1 (Sesquilinear Gram matrix).** Let $K$ be a commutative semiring with involution $x\mapsto x^\star$, let $M$ be a $K$-module, and let $\Phi:M\times M\to K$ be a form that is star-linear in its first argument and linear in its second. For any family $u:I\to M$, its sesquilinear Gram matrix with respect to $\Phi$ is

$$
S_{\Phi}(u)_{ij}=\Phi(u_i,u_j),
\qquad i,j\in I.
$$

<!-- lean: Formalism.E.bgram -->
**Definition 2 (Bilinear Gram matrix).** Let $K$ be a commutative semiring, let $M$ be a $K$-module, and let $\Phi:M\times M\to K$ be a bilinear form. For any family $u:I\to M$, its bilinear Gram matrix with respect to $\Phi$ is

$$
T_{\Phi}(u)_{ij}=\Phi(u_i,u_j),
\qquad i,j\in I.
$$

<!-- lean: Formalism.E.orthSum -->
**Definition 3 (Orthogonal sum of sesquilinear forms).** Let $K$ be a commutative semiring with involution and let $M_1,M_2$ be $K$-modules. For sesquilinear forms $\Phi_1$ on $M_1$ and $\Phi_2$ on $M_2$, their orthogonal sum is the sesquilinear form on $M_1\times M_2$ given by

$$
(\Phi_1\boxplus\Phi_2)\bigl((x_1,x_2),(y_1,y_2)\bigr)
=
\Phi_1(x_1,y_1)+\Phi_2(x_2,y_2).
$$

Thus the two summands are mutually orthogonal.

<!-- lean: Formalism.E.GramChange -->
**Definition 4 (Change of basis for sesquilinear Gram matrices).** Let $K$ be a commutative ring with involution, let $M$ be a $K$-module, let $I$ be a finite index set, and let $\Phi$ be a sesquilinear form on $M$. Let $e=(e_i)_{i\in I}$ be a basis of $M$, let $J$ be any index set, and let $x:J\to M$. Write $C$ for the $I\times J$ coordinate matrix of $x$ in the basis $e$, so that

$$
x_j=\sum_{i\in I} C_{ij}e_i.
$$

The proposition asserts the congruence transformation

$$
S_{\Phi}(x)
=
C^{\mathsf H}\,
S_{\Phi}(e)\,
C,
$$

where $(C^{\mathsf H})_{ij}=(C_{ji})^\star$.

<!-- lean: Formalism.E.GramChangeDet -->
**Definition 5 (Determinant change of basis).** Let $K$ be a commutative ring with involution, let $M$ be a $K$-module, let $I$ be a finite index set, and let $\Phi$ be a sesquilinear form on $M$. Let $e$ be a basis of $M$ indexed by $I$, and let $y:I\to M$. Let $D$ be the coordinate matrix of $y$ in $e$. The proposition asserts

$$
\det S_{\Phi}(y)
=
(\det D)^\star(\det D)\,
\det S_{\Phi}(e).
$$

<!-- lean: Formalism.E.SubIndexNorm -->
**Definition 6 (Index formula via the $\mathbb Z$-algebra norm).** Let $K$ be a commutative ring that is finite and free as a $\mathbb Z$-module, let $M$ be a $K$-module, and let $I$ be a finite index set. Let $e$ be a $K$-basis of $M$, let $N\subseteq M$ be a $K$-submodule, and let $f$ be a $K$-basis of $N$ indexed by the same set $I$. Let

$$
d=\det_{e}(f)\in K
$$

be the determinant of the coordinate matrix of $f$ in $e$, and let $\operatorname{Norm}_{\mathbb Z}^{K}(d)\in\mathbb Z$ be the determinant of multiplication by $d$ on $K$ viewed as a finite free $\mathbb Z$-module. The proposition asserts

$$
\operatorname{card}(M/N)
=
\left|\operatorname{Norm}_{\mathbb Z}^{K}(d)\right|.
$$

<!-- lean: Formalism.E.SubIndexZ -->
**Definition 7 (Index-square formula for integer Gram determinants).** Let $M$ be an abelian group, let $I$ be a finite index set, and let $\beta$ be a $\mathbb Z$-bilinear form on $M$. Let $e$ be a $\mathbb Z$-basis of $M$, let $N\subseteq M$ be a subgroup, and let $f$ be a $\mathbb Z$-basis of $N$ indexed by $I$. Put

$$
q=\operatorname{card}(M/N).
$$

The proposition asserts

$$
\det T_{\beta}(f)
=
q^2\,\det T_{\beta}(e),
$$

where $q$ is viewed as an integer.

<!-- lean: Formalism.E.OrthSumGram -->
**Definition 8 (Gram matrices of orthogonal sums).** Let $K$ be a commutative ring with involution, let $M_1,M_2$ be $K$-modules, and let $I_1,I_2$ be finite index sets. Let $\Phi_1,\Phi_2$ be sesquilinear forms on $M_1,M_2$, and let $u^{(1)}:I_1\to M_1$ and $u^{(2)}:I_2\to M_2$. Let $w$ be the family indexed by the disjoint union $I_1\sqcup I_2$ whose values are $(u_i^{(1)},0)$ on the first part and $(0,u_j^{(2)})$ on the second. The proposition asserts

$$
S_{\Phi_1\boxplus\Phi_2}(w)
=
\begin{pmatrix}
S_{\Phi_1}(u^{(1)}) & 0\\
0 & S_{\Phi_2}(u^{(2)})
\end{pmatrix},
$$

and

$$
\det S_{\Phi_1\boxplus\Phi_2}(w)
=
\det S_{\Phi_1}(u^{(1)})\,
\det S_{\Phi_2}(u^{(2)}).
$$

<!-- lean: Formalism.E.TensorGram -->
**Definition 9 (Gram matrices of tensor products).** Let $K$ be a commutative ring, let $M_1,M_2$ be $K$-modules, and let $I_1,I_2$ be finite index sets. Let $\beta_1,\beta_2$ be bilinear forms on $M_1,M_2$, and let $u^{(1)}:I_1\to M_1$, $u^{(2)}:I_2\to M_2$. Let $\beta_1\otimes\beta_2$ be the bilinear form on $M_1\otimes_{K}M_2$ determined by

$$
(\beta_1\otimes\beta_2)(x_1\otimes x_2,y_1\otimes y_2)
=
\beta_1(x_1,y_1)\,\beta_2(x_2,y_2),
$$

and let $w_{ij}=u_i^{(1)}\otimes u_j^{(2)}$ for $(i,j)\in I_1\times I_2$. The proposition asserts

$$
T_{\beta_1\otimes\beta_2}(w)_{(i,j),(k,l)}
=
T_{\beta_1}(u^{(1)})_{i,k}\,
T_{\beta_2}(u^{(2)})_{j,l},
$$

so the Gram matrix is the Kronecker product of the two Gram matrices, and

$$
\det T_{\beta_1\otimes\beta_2}(w)
=
\left(\det T_{\beta_1}(u^{(1)})\right)^{|I_2|}
\left(\det T_{\beta_2}(u^{(2)})\right)^{|I_1|}.
$$

<!-- lean: Formalism.E.DualIndexZ -->
**Definition 10 (Dual lattices and the Gram determinant).** Let $V$ be a $\mathbb Q$-vector space, let $I$ be a finite index set, let $\omega$ be a nondegenerate $\mathbb Q$-bilinear form on $V$, and let $e=(e_i)_{i\in I}$ be a $\mathbb Q$-basis of $V$. Let

$$
\Lambda
=
\operatorname{span}_{\mathbb Z}\{e_i:i\in I\},
$$

and let

$$
\Lambda^{\vee}
=
\{x\in V:\omega(x,y)\in\mathbb Z
\text{ for all } y\in\Lambda\}.
$$

The proposition asserts, first,

$$
\Lambda\subseteq\Lambda^{\vee}
\iff
\omega(e_i,e_j)\in\mathbb Z
\text{ for all } i,j\in I.
$$

Second, if $\Lambda\subseteq\Lambda^{\vee}$, then

$$
\operatorname{card}(\Lambda^{\vee}/\Lambda)
=
\left|
\det\bigl(\omega(e_i,e_j)\bigr)_{i,j\in I}
\right|,
$$

and, still under this inclusion,

$$
\Lambda^{\vee}=\Lambda
\iff
\left|
\det\bigl(\omega(e_i,e_j)\bigr)_{i,j\in I}
\right|=1.
$$

<!-- lean: Formalism.E.CovolGram -->
**Definition 11 (Covolume and the Gram determinant).** Let $E$ be a finite-dimensional real inner product space equipped with its Borel structure, let $I$ be a finite index set, and let $e=(e_i)_{i\in I}$ be a real basis of $E$. Let

$$
\Lambda
=
\operatorname{span}_{\mathbb Z}\{e_i:i\in I\},
$$

and let $G$ be the real Gram matrix

$$
G_{ij}=\langle e_i,e_j\rangle.
$$

The proposition asserts

$$
\operatorname{covol}(\Lambda)
=
\sqrt{\det G},
$$

where $\operatorname{covol}(\Lambda)$ denotes the covolume of the lattice $\Lambda$ (the volume of a fundamental domain of $E/\Lambda$ with respect to the canonical Lebesgue measure on the real inner product space $E$).
