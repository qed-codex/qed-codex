---
module: "src/Formalism/LocalRingCardinality/DataCD.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies a finite-dimensional complex matrix model attached to a pair of natural numbers \(P,Q\). It packages the imported subgroup `Upq P Q` of the complex general linear group as a group \(G_{P,Q}\), equips it with its inherited topology and Borel measurable structure, and introduces the real matrix space \(\mathfrak g_{P,Q}\) cut out by the equation \(X^*J_{P,Q}+J_{P,Q}X=0\). The central constructions are an Ω-Lebesgue measure on \(\mathfrak g_{P,Q}\), a small-exponential-ball density called Ω-density, and a `CDHaar` datum bundling compatible Haar measures. The main results assert that any such datum gives Haar measures on all \(G_{P,Q}\), probability measures on the slices \(G_{N,0}\), and a common nonzero finite density constant for the pair \(G_{P,Q}\) and \(G_{P+Q,0}\).

Let \(J_{P,Q}\) denote the imported block matrix `Jpq P Q`,
$$
J_{P,Q}=\begin{pmatrix} I_P & 0 \\ 0 & -I_Q \end{pmatrix},
$$
relative to the decomposition of the index set into \(P\) and \(Q\) parts. The group \(G_{P,Q}\) is the indefinite unitary subgroup `Upq P Q` of the complex general linear group on this index set, defined via `UJ` as the subgroup of invertible complex matrices \(g\) satisfying \(g^* J_{P,Q} g = J_{P,Q}\). The group structure on \(G_{P,Q}\) is inherited from this subgroup, the topology is inherited from the ambient general linear group, and the measurable sets are the Borel sets of that topology. Thus \(G_{P,Q}\) is a topological group with a Borel measurable structure for every \(P,Q\). The matrix representation map sends \(g\in G_{P,Q}\) to the underlying invertible complex matrix \(\operatorname{Mat}_{P,Q}(g)\).

The real vector space \(\mathfrak g_{P,Q}\) is the real submodule of all complex matrices on the same index set consisting of those \(X\) satisfying
$$
X^*J_{P,Q}+J_{P,Q}X=0,
$$
where \(X^*\) is the conjugate transpose. It is closed under addition and under multiplication by real scalars: for real \(a\), the identity
$$
(aX)^*J_{P,Q}+J_{P,Q}(aX)=a\bigl(X^*J_{P,Q}+J_{P,Q}X\bigr)
$$
uses \(a^*=a\). This real-scalar restriction is essential; the space is not being treated as a complex vector space. The subtype of matrices belonging to \(\mathfrak g_{P,Q}\) is equipped with the Borel sigma-algebra coming from its subspace topology inside the finite-dimensional complex matrix space. This is the measurable structure used for measures on the real matrix space.

For any complex matrix \(Z=(Z_{ij})_{i,j}\), define the entry map \(E(Z)\) by
$$
E(Z)(i,j)=Z_{ij}.
$$
Thus \(E\) identifies a matrix with a complex-valued function on pairs of indices.

An additive Haar measure \(\lambda\) on \(\mathfrak g_{P,Q}\) is called Ω-Lebesgue if the map
$$
\Phi(X,Y)=E(X+iY),\qquad \Phi(X,Y)(i,j)=X_{ij}+iY_{ij},
$$
from \(\mathfrak g_{P,Q}\times\mathfrak g_{P,Q}\) to the complex vector space of all matrix entries pushes the product measure \(\lambda\otimes\lambda\) to the standard volume measure:
$$
(\Phi)_*(\lambda\otimes\lambda)=\operatorname{vol}.
$$
In other words, the real and imaginary entry coordinates coming from two independent copies of \(\mathfrak g_{P,Q}\) give the standard Lebesgue measure on the complex matrix-entry space.

For real \(r\), define the entry ball
$$
B_r=\left\{X\in\mathfrak g_{P,Q}:\sum_{i,j}\lVert X_{ij}\rVert<r\right\}.
$$
This is the set of matrices in \(\mathfrak g_{P,Q}\) whose sum of entry moduli is less than \(r\). It is the small-radius neighborhood used in the density definition.

Let \(\mu\) be a measure on \(G_{P,Q}\), and let \(c\in[0,\infty]\). The measure \(\mu\) has Ω-density \(c\) if there exists an Ω-Lebesgue measure \(\lambda\) on \(\mathfrak g_{P,Q}\) such that
$$
\frac{\mu\bigl(\{g\in G_{P,Q}:\exists X\in B_r,\ \operatorname{Mat}_{P,Q}(g)=\exp X\}\bigr)}
{\lambda(B_r)}
\longrightarrow c
\qquad (r\downarrow 0).
$$
Here \(\exp\) is the matrix exponential, and the limit is taken as positive real radii tend to zero from the right. In this definition the constant \(c\) is allowed to be \(0\) or infinite.

A `CDHaar` datum \(M\) consists of a measure \(\mu_{P,Q}\) on \(G_{P,Q}\) for every pair \(P,Q\), subject to three conditions. First, every \(\mu_{P,Q}\) is a Haar measure. Second, for every natural number \(N\), the measure \(\mu_{N,0}\) on \(G_{N,0}\) is a probability measure. Third, for every \(P,Q\) there exists a constant \(c\in[0,\infty]\) with \(c\neq0\) and \(c\neq\infty\) such that both \(\mu_{P,Q}\) and \(\mu_{P+Q,0}\) have Ω-density \(c\). The selector \(M(P,Q)\) is the measure assigned to \(G_{P,Q}\).

For any `CDHaar` datum \(M\), the following properties hold. For every \(P,Q\), the selected measure \(\mu_{P,Q}=M(P,Q)\) is a Haar measure on \(G_{P,Q}\). For every \(N\), the selected measure \(\mu_{N,0}\) is a probability measure on \(G_{N,0}\). For every \(P,Q\), there is a finite positive extended real constant \(c\) such that \(\mu_{P,Q}\) has Ω-density \(c\) and \(\mu_{P+Q,0}\) has the same Ω-density \(c\). This common-density assertion is the “trick” of the package.

Finally, there is an auxiliary constructor-index map from the `CDHaar` package to the natural numbers. Since the package has exactly one constructor, this map is identically zero.
