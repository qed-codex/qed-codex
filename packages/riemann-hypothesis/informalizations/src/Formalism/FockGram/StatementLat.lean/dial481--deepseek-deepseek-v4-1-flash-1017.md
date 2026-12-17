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
**Definition 1 (Sesquilinear Gram matrix).** Let $K_1$ be a commutative semiring with involution $x\mapsto x^\star$, let $M_1$ be a $K_1$-module, and let $\Phi_1:M_1\times M_1\to K_1$ be a form that is star-linear in its first argument and linear in its second. For any family $u^{(1)}:I_1\to M_1$, the associated sesquilinear Gram matrix is

$$
S_{\Phi_1}(u^{(1)})_{ij}=\Phi_1(u_i^{(1)},u_j^{(1)}),
\qquad i,j\in I_1.
$$

<!-- lean: Formalism.E.bgram -->
**Definition 2 (Bilinear Gram matrix).** Let $K_2$ be a commutative semiring, let $M_2$ be a $K_2$-module, and let $\Phi_2:M_2\times M_2\to K_2$ be a bilinear form. For any family $u^{(2)}:I_2\to M_2$, the associated bilinear Gram matrix is

$$
T_{\Phi_2}(u^{(2)})_{ij}=\Phi_2(u_i^{(2)},u_j^{(2)}),
\qquad i,j\in I_2.
$$

<!-- lean: Formalism.E.orthSum -->
**Definition 3 (Orthogonal sum of sesquilinear forms).** Let $K_3$ be a commutative semiring with involution and let $M_{3,1},M_{3,2}$ be $K_3$-modules. For sesquilinear forms $\Phi_{3,1}$ on $M_{3,1}$ and $\Phi_{3,2}$ on $M_{3,2}$, their orthogonal sum is the sesquilinear form on $M_{3,1}\times M_{3,2}$ given by

$$
(\Phi_{3,1}\boxplus\Phi_{3,2})\bigl((x_1,x_2),(y_1,y_2)\bigr)
=
\Phi_{3,1}(x_1,y_1)+\Phi_{3,2}(x_2,y_2).
$$

Thus the two summands are mutually orthogonal.

<!-- lean: Formalism.E.GramChange -->
**Definition 4 (Change of basis for sesquilinear Gram matrices).** Let $K_4$ be a commutative ring with involution, let $M_4$ be a $K_4$-module, let $I_4$ be a finite index set, and let $\Phi_4$ be a sesquilinear form on $M_4$. Let $e^{(4)}=(e_i)_{i\in I_4}$ be a basis of $M_4$, let $J_4$ be any index set, and let $x^{(4)}:J_4\to M_4$. Write $C^{(4)}$ for the $I_4\times J_4$ coordinate matrix of $x^{(4)}$ in the basis $e^{(4)}$, so that

$$
x_j^{(4)}=\sum_{i\in I_4} C^{(4)}_{ij}e_i.
$$

The proposition asserts the congruence transformation

$$
S_{\Phi_4}(x^{(4)})
=
(C^{(4)})^{\mathsf H}\,
S_{\Phi_4}(e^{(4)})\,
C^{(4)},
$$

where $(C^{(4)})^{\mathsf H}_{ij}=(C^{(4)}_{ji})^\star$.

<!-- lean: Formalism.E.GramChangeDet -->
**Definition 5 (Determinant change of basis).** Let $K_5$ be a commutative ring with involution, let $M_5$ be a $K_5$-module, let $I_5$ be a finite index set, and let $\Phi_5$ be a sesquilinear form on $M_5$. Let $e^{(5)}$ be a basis of $M_5$ indexed by $I_5$, and let $y^{(5)}:I_5\to M_5$. Let $D^{(5)}$ be the coordinate matrix of $y^{(5)}$ in $e^{(5)}$. The proposition asserts

$$
\det S_{\Phi_5}(y^{(5)})
=
(\det D^{(5)})^\star(\det D^{(5)})\,
\det S_{\Phi_5}(e^{(5)}).
$$

<!-- lean: Formalism.E.SubIndexNorm -->
**Definition 6 (Index formula via the $\mathbb Z$-algebra norm).** Let $K_6$ be a commutative ring that is finite and free as a $\mathbb Z$-module, let $M_6$ be a $K_6$-module, and let $I_6$ be a finite index set. Let $e^{(6)}$ be a $K_6$-basis of $M_6$, let $N_6\subseteq M_6$ be a $K_6$-submodule, and let $f^{(6)}$ be a $K_6$-basis of $N_6$ indexed by the same set $I_6$. Let

$$
d_6=\det_{e^{(6)}}(f^{(6)})\in K_6
$$

be the determinant of the coordinate matrix of $f^{(6)}$ in $e^{(6)}$, and let $\operatorname{Norm}_{\mathbb Z}^{K_6}(d_6)\in\mathbb Z$ be the determinant of multiplication by $d_6$ on $K_6$ viewed as a finite free $\mathbb Z$-module. The proposition asserts

$$
\operatorname{card}(M_6/N_6)
=
\left|\operatorname{Norm}_{\mathbb Z}^{K_6}(d_6)\right|.
$$

<!-- lean: Formalism.E.SubIndexZ -->
**Definition 7 (Index-square formula for integer Gram determinants).** Let $M_7$ be an abelian group, let $I_7$ be a finite index set, and let $\beta_7$ be a $\mathbb Z$-bilinear form on $M_7$. Let $e^{(7)}$ be a $\mathbb Z$-basis of $M_7$, let $N_7\subseteq M_7$ be a subgroup, and let $f^{(7)}$ be a $\mathbb Z$-basis of $N_7$ indexed by $I_7$. Put

$$
q_7=\operatorname{card}(M_7/N_7).
$$

The proposition asserts

$$
\det T_{\beta_7}(f^{(7)})
=
q_7^2\,\det T_{\beta_7}(e^{(7)}),
$$

where $q_7$ is viewed as an integer.

<!-- lean: Formalism.E.OrthSumGram -->
**Definition 8 (Gram matrices of orthogonal sums).** Let $K_8$ be a commutative ring with involution, let $M_{8,1},M_{8,2}$ be $K_8$-modules, and let $I_{8,1},I_{8,2}$ be finite index sets. Let $\Phi_{8,1},\Phi_{8,2}$ be sesquilinear forms on $M_{8,1},M_{8,2}$, and let $u^{(8,1)}:I_{8,1}\to M_{8,1}$ and $u^{(8,2)}:I_{8,2}\to M_{8,2}$. Let $w^{(8)}$ be the family indexed by the disjoint union $I_{8,1}\sqcup I_{8,2}$ whose values are $(u_i^{(8,1)},0)$ on the first part and $(0,u_j^{(8,2)})$ on the second. The proposition asserts

$$
S_{\Phi_{8,1}\boxplus\Phi_{8,2}}(w^{(8)})
=
\begin{pmatrix}
S_{\Phi_{8,1}}(u^{(8,1)}) & 0\\
0 & S_{\Phi_{8,2}}(u^{(8,2)})
\end{pmatrix},
$$

and

$$
\det S_{\Phi_{8,1}\boxplus\Phi_{8,2}}(w^{(8)})
=
\det S_{\Phi_{8,1}}(u^{(8,1)})\,
\det S_{\Phi_{8,2}}(u^{(8,2)}).
$$

<!-- lean: Formalism.E.TensorGram -->
**Definition 9 (Gram matrices of tensor products).** Let $K_9$ be a commutative ring, let $M_{9,1},M_{9,2}$ be $K_9$-modules, and let $I_{9,1},I_{9,2}$ be finite index sets. Let $\beta_{9,1},\beta_{9,2}$ be bilinear forms on $M_{9,1},M_{9,2}$, and let $u^{(9,1)}:I_{9,1}\to M_{9,1}$, $u^{(9,2)}:I_{9,2}\to M_{9,2}$. Let $\beta_{9,1}\otimes\beta_{9,2}$ be the bilinear form on $M_{9,1}\otimes_{K_9}M_{9,2}$ determined by

$$
(\beta_{9,1}\otimes\beta_{9,2})(x_1\otimes x_2,y_1\otimes y_2)
=
\beta_{9,1}(x_1,y_1)\,\beta_{9,2}(x_2,y_2),
$$

and let $w^{(9)}_{ij}=u_i^{(9,1)}\otimes u_j^{(9,2)}$ for $(i,j)\in I_{9,1}\times I_{9,2}$. The proposition asserts

$$
T_{\beta_{9,1}\otimes\beta_{9,2}}(w^{(9)})_{(i,j),(k,l)}
=
T_{\beta_{9,1}}(u^{(9,1)})_{i,k}\,
T_{\beta_{9,2}}(u^{(9,2)})_{j,l},
$$

so the Gram matrix is the Kronecker product of the two Gram matrices, and

$$
\det T_{\beta_{9,1}\otimes\beta_{9,2}}(w^{(9)})
=
\left(\det T_{\beta_{9,1}}(u^{(9,1)})\right)^{|I_{9,2}|}
\left(\det T_{\beta_{9,2}}(u^{(9,2)})\right)^{|I_{9,1}|}.
$$

<!-- lean: Formalism.E.DualIndexZ -->
**Definition 10 (Dual lattices and the Gram determinant).** Let $V_{10}$ be a $\mathbb Q$-vector space, let $I_{10}$ be a finite index set, let $\omega_{10}$ be a nondegenerate $\mathbb Q$-bilinear form on $V_{10}$, and let $e^{(10)}=(e_i^{(10)})_{i\in I_{10}}$ be a $\mathbb Q$-basis of $V_{10}$. Let

$$
\Lambda_{10}
=
\operatorname{span}_{\mathbb Z}\{e_i^{(10)}:i\in I_{10}\},
$$

and let

$$
\Lambda_{10}^{\vee}
=
\{x\in V_{10}:\omega_{10}(x,y)\in\mathbb Z
\text{ for all } y\in\Lambda_{10}\}.
$$

The proposition asserts, first,

$$
\Lambda_{10}\subseteq\Lambda_{10}^{\vee}
\iff
\omega_{10}(e_i^{(10)},e_j^{(10)})\in\mathbb Z
\text{ for all } i,j\in I_{10}.
$$

Second, if $\Lambda_{10}\subseteq\Lambda_{10}^{\vee}$, then

$$
\operatorname{card}(\Lambda_{10}^{\vee}/\Lambda_{10})
=
\left|
\det\bigl(\omega_{10}(e_i^{(10)},e_j^{(10)})\bigr)_{i,j\in I_{10}}
\right|,
$$

and, still under this inclusion,

$$
\Lambda_{10}^{\vee}=\Lambda_{10}
\iff
\left|
\det\bigl(\omega_{10}(e_i^{(10)},e_j^{(10)})\bigr)_{i,j\in I_{10}}
\right|=1.
$$

<!-- lean: Formalism.E.CovolGram -->
**Definition 11 (Covolume and the Gram determinant).** Let $E_{11}$ be a finite-dimensional real inner product space equipped with its Borel structure, let $I_{11}$ be a finite index set, and let $e^{(11)}=(e_i^{(11)})_{i\in I_{11}}$ be a real basis of $E_{11}$. Let

$$
\Lambda_{11}
=
\operatorname{span}_{\mathbb Z}\{e_i^{(11)}:i\in I_{11}\},
$$

and let $G_{11}$ be the real Gram matrix

$$
(G_{11})_{ij}=\langle e_i^{(11)},e_j^{(11)}\rangle.
$$

The proposition asserts

$$
\operatorname{covol}(\Lambda_{11})
=
\sqrt{\det G_{11}},
$$

where $\operatorname{covol}(\Lambda_{11})$ denotes the covolume of the lattice $\Lambda_{11}$ (the volume of a fundamental domain of $E_{11}/\Lambda_{11}$ with respect to the canonical Lebesgue measure on the real inner product space $E_{11}$).
