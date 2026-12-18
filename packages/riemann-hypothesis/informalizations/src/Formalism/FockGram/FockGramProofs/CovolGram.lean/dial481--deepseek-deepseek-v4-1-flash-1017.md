---
module: "src/Formalism/FockGram/FockGramProofs/CovolGram.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the covolume–Gram determinant formula: for a lattice spanned by an integral basis of a finite-dimensional real inner product space, its covolume equals the square root of the determinant of the Gram matrix of that basis. The central idea is to compare the given basis with an orthonormal basis. The covolume is then the absolute determinant of the change-of-basis matrix, while the Gram determinant is the square of that determinant.

<!-- lean: Formalism.E.covolumeEqSqrtDetGram -->
**Theorem 1 (Covolume–Gram determinant formula).** Let $E$ be a finite-dimensional real inner product space, equipped with its Borel structure and canonical volume measure. Let $I$ be a finite index set and let $(b_i)_{i\in I}$ be an $\mathbb R$-basis of $E$. Then

$$
\operatorname{covol}\!\left(\sum_{i\in I}\mathbb Z\, b_i\right)
=
\sqrt{\det\bigl(\langle b_i,b_j\rangle\bigr)_{i,j\in I}}.
$$

Here the covolume of a full-rank lattice is the volume of any fundamental domain for its translation action.

**Proof.** Set $n=\dim_{\mathbb R}E$. Since $(b_i)_{i\in I}$ is a basis and $I$ is finite, $I$ has cardinality $n$. By finite-dimensionality and the real inner product structure, choose an orthonormal basis $(o_i)_{i\in I}$ of $E$.

Let $L_o=\sum_{i\in I}\mathbb Z\,o_i$. The standard half-open fundamental parallelepiped for $L_o$ consists of the vectors $\sum_i t_i o_i$ with $0\le t_i<1$. Because the $o_i$ are orthonormal, this parallelepiped has side lengths $1$ and mutually orthogonal directions, so its volume is $1$. Hence $\operatorname{covol}(L_o)=1$. This is where the Borel volume structure on $E$ is used.

Write

$$
b_i=\sum_{k\in I} c_{ki}\,o_k
$$

and let $C=(c_{ki})$ be the change-of-basis matrix from the orthonormal basis $(o_k)$ to $(b_i)$. Both are bases, so $C$ is invertible. The half-open fundamental parallelepiped for the lattice $L_b=\sum_i\mathbb Z\,b_i$ is the image under the linear map sending $o_i$ to $b_i$ of the corresponding parallelepiped for $L_o$, up to a boundary set of volume zero. Therefore volumes scale by the absolute determinant of that linear map, giving

$$
\operatorname{covol}(L_b)=|\det C|\,\operatorname{covol}(L_o)=|\det C|.
$$

The real determinant and absolute value enter here through this volume-scaling factor.

Now let $G$ be the Gram matrix of $(b_i)$, with entries $G_{ij}=\langle b_i,b_j\rangle$. Expanding both basis vectors in the orthonormal basis $(o_k)$ and using orthonormality gives

$$
G_{ij}
=
\left\langle \sum_k c_{ki}o_k,\sum_\ell c_{\ell j}o_\ell\right\rangle
=
\sum_k c_{ki}c_{kj}.
$$

Thus $G=C^{T}C$. Taking determinants,

$$
\det G=\det(C^{T}C)=\det(C)^{2},
$$

so

$$
\sqrt{\det G}=\sqrt{\det(C)^{2}}=|\det C|.
$$

Combining this with $\operatorname{covol}(L_b)=|\det C|$ yields the desired identity.
