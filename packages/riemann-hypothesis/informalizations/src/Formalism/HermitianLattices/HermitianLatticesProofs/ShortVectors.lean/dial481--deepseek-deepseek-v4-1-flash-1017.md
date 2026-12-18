---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/ShortVectors.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main result is a uniform short-vector theorem for full integer lattices in Euclidean space. It says that if every nonzero vector of a lattice has length at least \(c>0\) and the lattice covolume is at most \(C\), then the lattice contains \(N\) linearly independent vectors of length at most a bound \(B\) depending only on \(N\), \(c\), and \(C\), not on the lattice itself. The central idea is Minkowski’s second theorem: the product of the successive minima is bounded above by \(2^N\) times the covolume divided by the volume of the unit ball, while the lower bound on nonzero lattice vectors forces each successive minimum to be at least \(c\). Thus each individual successive minimum is controlled by the product, yielding a uniform length bound.

For a full \(\mathbb Z\)-lattice \(\Lambda\subset\mathbb R^N\), its covolume \(\operatorname{covol}(\Lambda)\) is the volume of a fundamental domain for the action of \(\Lambda\) on \(\mathbb R^N\). The closed unit ball in \(\mathbb R^N\) is denoted by
\[
K=\{x\in\mathbb R^N:\lVert x\rVert\le 1\},
\]
and \(\operatorname{vol}\) denotes Lebesgue volume.

<!-- lean: Formalism.HermitianLatticesTheory.shortVectors -->
**Theorem 1 (Uniform short vectors).** Let \(N\) be a nonnegative integer and let \(c,C\in\mathbb R\) with \(c>0\). There exists \(B\in\mathbb R\) such that for every discrete full \(\mathbb Z\)-lattice \(\Lambda\subset\mathbb R^N\), if

1. \(\lVert x\rVert\ge c\) for every nonzero \(x\in\Lambda\), and  
2. \(\operatorname{covol}(\Lambda)\le C\),

then there are vectors \(y_1,\ldots,y_N\in\Lambda\) that are linearly independent over \(\mathbb R\) and satisfy
\[
\lVert y_i\rVert\le B
\]
for every \(i\). The proof exhibits
\[
B=\frac{2^N C}{\operatorname{vol}(K)\,c^{\max(N-1,0)}}.
\]
For \(N=0\), the required family is empty.

**Proof.** The case \(N=0\) is immediate because the empty family is linearly independent and there are no norm conditions. Assume \(N\ge1\).

Let \(K\) be the closed unit ball in \(\mathbb R^N\). Since \(\mathbb R^N\) is finite-dimensional, \(K\) is compact; it is also convex, centrally symmetric, and contains \(0\) in its interior because its radius is \(1>0\). Moreover \(\operatorname{vol}(K)>0\), since \(K\) has nonempty interior and finite measure. These are precisely the geometric hypotheses needed for successive minima and Minkowski’s second theorem.

For \(j=1,\ldots,N\), let \(\lambda_j\) be the \(j\)-th successive minimum of \(\Lambda\) with respect to \(K\): the infimum of radii \(r\) such that \(\Lambda\cap rK\) contains \(j\) linearly independent vectors. By the standard successive-minima existence fact, there exist \(x_1,\ldots,x_N\in\Lambda\) that are linearly independent over \(\mathbb R\), satisfy \(x_j\in\lambda_jK\) for every \(j\), and have \(\lambda_j>0\).

The lower bound hypothesis applies to each \(x_j\): linear independence gives \(x_j\ne0\), so \(c\le\lVert x_j\rVert\). Since \(x_j\in\lambda_jK\) and \(\lambda_j>0\), the elementary estimate \(\lVert u\rVert\le t\) for \(u\in tK\) gives \(\lVert x_j\rVert\le\lambda_j\). Hence
\[
\lambda_j\ge c
\]
for every \(j\), and in particular \(\lambda_j\ge0\).

Fix \(j\). The product of the successive minima is \(\lambda_j\) times the product over the other \(N-1\) indices. Each of those other minima is at least \(c\), and \(\lambda_j\ge0\), so
\[
\lambda_j c^{N-1}\le\prod_{i=1}^N \lambda_i.
\]
Minkowski’s second theorem, in the form
\[
\operatorname{vol}(K)\prod_{i=1}^N \lambda_i
\le 2^N\operatorname{covol}(\Lambda),
\]
applies because \(K\) is compact, convex, centrally symmetric, and has \(0\) in its interior, and because \(\Lambda\) is a discrete full lattice. Multiplying the previous inequality by \(\operatorname{vol}(K)>0\) and using the covolume hypothesis \(\operatorname{covol}(\Lambda)\le C\) yields
\[
\operatorname{vol}(K)\lambda_j c^{N-1}
\le 2^N\operatorname{covol}(\Lambda)
\le 2^N C.
\]
Since \(\operatorname{vol}(K)>0\) and \(c^{N-1}>0\), division gives
\[
\lambda_j\le \frac{2^N C}{\operatorname{vol}(K)c^{N-1}}=B.
\]

Finally, the real dimension of \(\mathbb R^N\) is \(N\), so the successive-minima vectors may be identified with a family indexed by \(1,\ldots,N\); this is only a bijective relabeling and preserves linear independence. Each \(x_j\) lies in \(\Lambda\), satisfies \(x_j\in\lambda_jK\), and therefore
\[
\lVert x_j\rVert\le\lambda_j\le B.
\]
Taking these relabeled vectors as \(y_1,\ldots,y_N\) proves the claim.
