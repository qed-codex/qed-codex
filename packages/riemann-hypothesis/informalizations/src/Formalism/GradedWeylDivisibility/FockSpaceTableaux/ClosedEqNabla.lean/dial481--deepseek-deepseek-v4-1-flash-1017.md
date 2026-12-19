---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/ClosedEqNabla.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is the implication that a highest-weight inclusion property for row-division-closed submodules of dual Weyl modules forces the corresponding closed-equality property: every row-division-closed submodule of the dual Weyl module that contains the highest-weight vector must be the whole dual Weyl module. The central idea is to use the nondegenerate Fock pairing, together with row-division adjointness, to show that the orthogonal complement of such a submodule inside the dual Weyl module is zero, and then to represent every ambient vector by its orthogonal projection onto the submodule.

Fix natural numbers \(r,n\), and write \(P_{r,n}=\{1,\dots,r\}\times\{1,\dots,n\}\). Polynomials are taken in the variables \(x_{i,j}\) for \((i,j)\in P_{r,n}\). For a finitely supported exponent function \(m:P_{r,n}\to\mathbb N\), define its column weights and total degree by
\[
w_j(m)=\sum_{i=1}^r m(i,j)\qquad (j=1,\dots,n),
\qquad
|m|=\sum_{(i,j)\in P_{r,n}}m(i,j).
\]
For a function \(\nu:\{1,\dots,n\}\to\mathbb N\), let \(V_\nu\) denote the dual Weyl subspace: the weighted homogeneous polynomials whose monomials \(x^m\) satisfy \(w_j(m)=\nu_j\) for every \(j\), cut out by the column-addition relations for all \(l<j\), where column \(l\) is added to column \(j\) and compared with the natural inclusion of the polynomial algebra into the algebra with one auxiliary variable.

The Fock pairing on polynomials in variables \(\sigma\) over \(\mathbb Q\) is
\[
\langle f,g\rangle
=
\sum_{m\in \operatorname{supp} f} f_m\,g_m\prod_{s\in \operatorname{supp} m} m(s)!,
\]
where \(f_m\) and \(g_m\) are the coefficients of the monomial \(x^m\). We use the following properties when they are assumed:

- Positivity: for all \(f,g\), \(\langle f,g\rangle=\langle g,f\rangle\), and \(\langle f,f\rangle>0\) whenever \(f\neq 0\).
- First-slot bilinearity: \(\langle f+f',g\rangle=\langle f,g\rangle+\langle f',g\rangle\) and \(\langle c f,g\rangle=c\langle f,g\rangle\) for all rational \(c\).
- Row-division adjointness: for row indices \(a,b\) and order \(k\in\mathbb N\), let \(\operatorname{rd}_{a,b,k}\) denote the row-division operator extracting the coefficient of \(t^k\) after substituting \(x_{b,j}\mapsto x_{b,j}+t\,x_{a,j}\) for all \(j\) (leaving other rows unchanged); then
  \[
  \langle \operatorname{rd}_{a,b,k}f,g\rangle
  =
  \langle f,\operatorname{rd}_{b,a,k}g\rangle
  \]
  for all \(f,g\).

A submodule \(M\subseteq V_\nu\) is row-division closed if \(\operatorname{rd}_{a,b,k}f\in M\) whenever \(f\in M\). For \(n\le r\) and a nonincreasing \(\nu:\{1,\dots,n\}\to\mathbb N\), let \(h_\nu=\prod_{s=1}^n \bigl(\det(x_{i,j})_{1\le i,j\le s}\bigr)^{\nu_s-\nu_{s+1}}\) (with \(\nu_{n+1}=0\)) denote the distinguished nonzero highest-weight vector in \(V_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_weight_sum -->
**Lemma 1 (Sum of column weights).** For every \(r,n\) and every finitely supported \(m:P_{r,n}\to\mathbb N\),
\[
\sum_{j=1}^n w_j(m)=|m|.
\]

*Proof.* By definition,
\[
\sum_{j=1}^n w_j(m)
=
\sum_{j=1}^n\sum_{i=1}^r m(i,j)
=
\sum_{(i,j)\in P_{r,n}}m(i,j)
=
|m|.
\]
The middle equality is just interchanging the two finite sums. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_fd -->
**Lemma 2 (Finite-dimensionality of the dual Weyl space).** For every \(r,n\) and every \(\nu:\{1,\dots,n\}\to\mathbb N\), the \(\mathbb Q\)-vector space underlying \(V_\nu\) is finite-dimensional.

*Proof.* Let \(S_\nu\) be the set of finitely supported exponent functions \(m:P_{r,n}\to\mathbb N\) such that \(w_j(m)=\nu_j\) for all \(j\). If \(m\in S_\nu\), then for every pair \((i,j)\),
\[
m(i,j)\le w_j(m)=\nu_j.
\]
Thus every \(m\in S_\nu\) is bounded coordinatewise by the finitely supported exponent function \((i,j)\mapsto \nu_j\). Hence \(S_\nu\) is finite. The weighted homogeneous component of column weight \(\nu\) is spanned by the monomials \(x^m\) with \(m\in S_\nu\), so it is finite-dimensional. The dual Weyl space \(V_\nu\) is a submodule of this weighted homogeneous component, and therefore it is finite-dimensional as well. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_B -->
**Definition 3 (Fock bilinear form).** Assume the positivity and first-slot bilinearity properties of the Fock pairing. For every variable set \(\sigma\), the formula
\[
\mathcal B_\sigma(f,g)=\langle f,g\rangle
\]
defines a \(\mathbb Q\)-bilinear form on the polynomial algebra in the variables \(\sigma\).

Indeed, first-slot additivity and scalar linearity are exactly the assumed bilinearity property. Symmetry of the pairing, together with first-slot linearity, gives additivity and scalar linearity in the second slot:
\[
\mathcal B_\sigma(f,g+g')=\mathcal B_\sigma(f,g)+\mathcal B_\sigma(f,g'),
\qquad
\mathcal B_\sigma(f,cg)=c\,\mathcal B_\sigma(f,g).
\]
Thus \(\mathcal B_\sigma\) is bilinear.

<!-- lean: Formalism.GradedWeylDivisibility.closedEqNabla_of -->
**Theorem 4 (Closed equality from highest-weight inclusion).** Assume:

- the highest-weight inclusion property: for every \(r,n\) with \(n\le r\), every nonincreasing \(\nu:\{1,\dots,n\}\to\mathbb N\), and every nonzero row-division-closed submodule \(M\subseteq V_\nu\), one has \(h_\nu\in M\);
- positivity of the Fock pairing;
- first-slot bilinearity of the Fock pairing;
- row-division adjointness of the Fock pairing.

Then the following closed-equality property holds: for every \(r,n\) with \(n\le r\), every nonincreasing \(\nu:\{1,\dots,n\}\to\mathbb N\), and every row-division-closed submodule \(M\subseteq V_\nu\) that contains \(h_\nu\), one has \(M=V_\nu\).

*Proof.* Fix \(r,n\) with \(n\le r\), a nonincreasing \(\nu\), and a row-division-closed submodule \(M\subseteq V_\nu\) with \(h_\nu\in M\). We must prove \(M=V_\nu\).

By Lemma 2, \(V_\nu\) is finite-dimensional over \(\mathbb Q\). Since \(M\subseteq V_\nu\), the submodule \(M\) is finite-dimensional as well. Let \(\mathcal B=\mathcal B_{P_{r,n}}\) be the Fock bilinear form on \(\mathbb Q[x_{i,j}]\).

Define
\[
N=\{x\in V_\nu : \mathcal B(x,g)=0 \text{ for every } g\in M\}.
\]
This is the orthogonal complement of \(M\) inside \(V_\nu\). It is a \(\mathbb Q\)-submodule because \(\mathcal B\) is linear in its first slot.

We claim that \(N\) is row-division closed. Take \(x\in N\) and row indices \(a,b\) and order \(k\). The dual Weyl subspace \(V_\nu\) is stable under row division, so \(\operatorname{rd}_{a,b,k}x\in V_\nu\). If \(g\in M\), then row-division closure of \(M\) gives \(\operatorname{rd}_{b,a,k}g\in M\). Using row-division adjointness,
\[
\mathcal B(\operatorname{rd}_{a,b,k}x,g)
=
\langle \operatorname{rd}_{a,b,k}x,g\rangle
=
\langle x,\operatorname{rd}_{b,a,k}g\rangle
=
\mathcal B(x,\operatorname{rd}_{b,a,k}g)
=
0.
\]
Thus \(\operatorname{rd}_{a,b,k}x\in N\), so \(N\) is row-division closed.

Suppose for contradiction that \(N\neq 0\). By the highest-weight inclusion property, \(h_\nu\in N\). Since \(h_\nu\in M\) by hypothesis, the defining condition of \(N\) gives \(\langle h_\nu,h_\nu\rangle=0\). But positivity of the Fock pairing and the fact that \(h_\nu\neq 0\) give \(\langle h_\nu,h_\nu\rangle>0\), a contradiction. Therefore \(N=0\).

It remains to show that every \(f\in V_\nu\) lies in \(M\). Restrict \(\mathcal B\) to \(M\), obtaining a bilinear form \(\mathcal B_M\) on the finite-dimensional space \(M\). This restricted form is nondegenerate. Indeed, if \(x\in M\) and \(\mathcal B_M(x,y)=0\) for all \(y\in M\), then in particular \(\langle x,x\rangle=0\). If \(x\neq 0\), positivity gives \(\langle x,x\rangle>0\), a contradiction; hence \(x=0\). By symmetry of the Fock pairing, this also gives nondegeneracy in the second variable.

Because \(M\) is finite-dimensional and \(\mathcal B_M\) is nondegenerate, the map
\[
M\longrightarrow M^*, \qquad p\longmapsto \mathcal B_M(p,-)
\]
is an isomorphism. Therefore the linear functional \(g\mapsto \mathcal B(f,g)=\langle f,g\rangle\) on \(M\) is represented by a unique \(p\in M\) such that
\[
\mathcal B(p,g)=\mathcal B(f,g)
\qquad\text{for all } g\in M.
\]
Now \(f-p\in V_\nu\), since both \(f\) and \(p\) lie in \(V_\nu\). For every \(g\in M\),
\[
\mathcal B(f-p,g)=\mathcal B(f,g)-\mathcal B(p,g)=0.
\]
Hence \(f-p\in N\). Since \(N=0\), we get \(f=p\), and therefore \(f\in M\). Thus \(V_\nu\subseteq M\). Together with \(M\subseteq V_\nu\), this gives \(M=V_\nu\). \(\square\)
