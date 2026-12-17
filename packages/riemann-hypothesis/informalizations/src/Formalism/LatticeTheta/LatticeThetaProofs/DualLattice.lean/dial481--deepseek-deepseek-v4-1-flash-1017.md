---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/DualLattice.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the basic duality theory for lattices in a finite-dimensional real inner-product space. The main result is that the dual of the integer lattice spanned by a real basis is again the integer lattice spanned by the dual basis. The supporting facts are that the real inner product is symmetric and nondegenerate, that every discrete `IsZLattice` integer submodule (a discrete $\mathbb{Z}$-submodule whose $\mathbb{R}$-span is the whole space) admits a real basis whose integer span is the submodule, and conversely that the integer span of any real basis is a discrete `IsZLattice`.

Throughout, \(V\) denotes a real inner-product space with its normed additive structure. For an integer submodule \(N\subseteq V\), define its dual lattice by
\[
N^*=\{v\in V:\langle v,n\rangle\in \mathbb Z \text{ for every } n\in N\}.
\]
This is again an integer submodule of \(V\). In the lattice statements, \(V\) is additionally finite-dimensional.

## Lemma: Symmetry of the Inner Product Form

The real inner-product form \(\langle\cdot,\cdot\rangle\) is symmetric:
\[
\langle x,y\rangle=\langle y,x\rangle
\]
for all \(x,y\in V\). This is the usual symmetry of a real inner product.

## Lemma: Nondegeneracy of the Inner Product Form

The real inner-product form is nondegenerate: if a vector \(x\in V\) satisfies \(\langle x,y\rangle=0\) for every \(y\in V\), then \(x=0\). Indeed, taking \(y=x\) gives \(\langle x,x\rangle=0\), and positive definiteness of the real inner product forces \(x=0\). Since the form is symmetric, the same conclusion holds with the roles of the two variables exchanged.

## Theorem: A Discrete Z-Lattice Has a Real Basis Adapted to It

Let \(\Lambda\subseteq V\) be an integer submodule. Assume that \(\Lambda\) is discrete in the subspace topology and satisfies the imported Z-lattice condition `IsZLattice`. Then there exist a finite index set \(J\), a real basis \(\{e_j\}_{j\in J}\) of \(V\), and an equality of integer submodules
\[
\Lambda=\operatorname{span}_{\mathbb Z}\{e_j:j\in J\}.
\]
Equivalently, every vector of \(\Lambda\) is a finite integer linear combination of the basis vectors, and every such combination lies in \(\Lambda\).

The proof uses the `IsZLattice` hypothesis to obtain a finite integer basis of \(\Lambda\) and to promote it to a real basis of \(V\). The discreteness of \(\Lambda\) is part of the lattice hypotheses ensuring that this integer basis gives the subspace topology on \(\Lambda\). The resulting real basis has the stated integer span.

## Theorem: Integer Spans of Real Bases Are Discrete Z-Lattices

Let \(L\subseteq V\) be an integer submodule, let \(I\) be a finite index set, and let \(\{b_i\}_{i\in I}\) be a real basis of \(V\). Suppose
\[
L=\operatorname{span}_{\mathbb Z}\{b_i:i\in I\}.
\]
Then \(L\) is discrete in the subspace topology. Moreover, under this discreteness, \(L\) satisfies the imported Z-lattice condition `IsZLattice`.

For discreteness, use the basis \(\{b_i\}\) to identify \(V\) linearly and homeomorphically with \(\mathbb R^I\). Under this identification, \(L\) corresponds to \(\mathbb Z^I\), which is discrete; hence \(L\) is discrete. The second assertion is the corresponding Z-lattice instance: because \(L\) is the integer span of a real basis, it has full real span and, together with discreteness, satisfies `IsZLattice`.

## Theorem: Dual of a Basis-Generated Lattice

Let \(I\) be a finite index set, let \(\{e_i\}_{i\in I}\) be a real basis of \(V\), and set
\[
\Gamma=\operatorname{span}_{\mathbb Z}\{e_i:i\in I\}.
\]
Let \(\{f_i\}_{i\in I}\) be the basis dual to \(\{e_i\}\) with respect to the inner product, characterized by
\[
\langle e_i,f_j\rangle=\delta_{ij}
\]
for all \(i,j\in I\). Such a dual basis exists because the inner product is nondegenerate and \(V\) is finite-dimensional. Then
\[
\Gamma^*=\operatorname{span}_{\mathbb Z}\{f_i:i\in I\}.
\]

Indeed, if \(m=\sum_i n_i e_i\in \Gamma\) with \(n_i\in\mathbb Z\), then
\[
\langle m,f_j\rangle=n_j\in\mathbb Z
\]
for every \(j\), so each \(f_j\) lies in \(\Gamma^*\), and therefore the integer span of the \(f_j\) is contained in \(\Gamma^*\).

Conversely, take \(v\in\Gamma^*\) and write \(v=\sum_j c_j f_j\) with real coefficients \(c_j\). For each \(i\), using symmetry of the inner product,
\[
c_i=\langle v,e_i\rangle.
\]
Since \(e_i\in\Gamma\) and \(v\in\Gamma^*\), each \(c_i\) is an integer. Hence \(v\) is an integer linear combination of the \(f_i\). Thus \(\Gamma^*\) is exactly the integer span of the dual basis.
