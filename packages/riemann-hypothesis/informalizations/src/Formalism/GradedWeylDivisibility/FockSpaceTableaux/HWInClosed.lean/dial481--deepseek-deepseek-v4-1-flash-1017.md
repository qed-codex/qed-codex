---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWInClosed.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is an implication between three structural properties in the theory of dual Weyl modules. If the highest-weight line property holds and the row-division-closed submodules are stable under the row grading, then every nonzero row-division-closed submodule of the dual Weyl module contains the highest-weight vector. The central idea is to find a nonzero vector annihilated by all raising row-division operators (\(a<b\), \(k\ge1\)), use the highest-weight line property to identify it as a nonzero scalar multiple of the highest-weight vector, and then invert that scalar inside the submodule.

Let \(K\) be a field, let \(r,n\) be natural numbers with \(n\le r\), and let \(\nu\) be a weakly decreasing function from an \(n\)-element ordered index set to \(\mathbb N\). Inside the polynomial algebra \(K[x_{i,j}]\) in variables indexed by pairs \((i,j)\) from an \(r\)-element set and an \(n\)-element set, write \(\mathcal D_{K,r,n,\nu}\) for the dual Weyl module of column weight \(\nu\): the \(K\)-submodule of polynomials homogeneous of degree \(\nu_j\) in column \(j\) for each \(j\) and invariant under the formal column-addition maps \(x_{i,j}\mapsto x_{i,j}+u x_{i,l}\) for all \(l<j\) (with an adjoined indeterminate \(u\)). For row indices \(a,b\) and \(k\in\mathbb N\), write \(R^{(K)}_{a,b,k}\) for the row-division operator extracting the coefficient of \(t^k\) after substituting \(x_{b,j}\mapsto x_{b,j}+t\,x_{a,j}\) for all \(j\) (leaving other rows unchanged); a submodule is row-division-closed if it is stable under \(R^{(K)}_{a,b,k}\) for all \(a,b\) and all \(k\in\mathbb N\). Write \(w_{r,n,\nu}=\prod_{s=1}^n \bigl(\det(x_{i,j})_{1\le i,j\le s}\bigr)^{\nu_s-\nu_{s+1}}\) (with \(\nu_{n+1}=0\)) for the highest-weight vector.

The highest-weight line property asserts that for every infinite field \(K\), every \(r,n\) with \(n\le r\), every weakly decreasing \(\nu\), and every \(f\in\mathcal D_{K,r,n,\nu}\), if \(R^{(K)}_{a,b,k}f=0\) for all \(a<b\) and all \(k\ge1\), then there is a scalar \(\lambda\in K\) such that \(f=\lambda w_{r,n,\nu}\).

The graded row-division closure property asserts that for every \(r,n\), every \(\mathbb Q\)-submodule \(M\) of the polynomial algebra in these variables, if \(M\) is row-division-closed, then for every \(f\in M\) and every weight \(\mu\) on the row indices, the row-weighted homogeneous component of \(f\) of weight \(\mu\)—defined as the sum of all terms \(c_m x^m\) of \(f\) whose row-degree vector \((\sum_j m_{i,j})_{1\le i\le r}\) equals \(\mu\)—also lies in \(M\).

The highest-weight inclusion property asserts that for every \(r,n\) with \(n\le r\), every weakly decreasing \(\nu\), and every nonzero row-division-closed \(\mathbb Q\)-submodule \(M\subseteq\mathcal D_{\mathbb Q,r,n,\nu}\), the highest-weight vector \(w_{r,n,\nu}\) belongs to \(M\).

The proof uses the following auxiliary existence statement from the same development: under the graded row-division closure property, for every \(r,n\) and every nonzero row-division-closed \(\mathbb Q\)-submodule \(M\) of the polynomial algebra, there exists a nonzero vector \(v\in M\) such that \(R^{(\mathbb Q)}_{a,b,k}v=0\) for all \(a<b\) and all \(k\ge1\).

<!-- lean: Formalism.GradedWeylDivisibility.hwInClosed_of -->
**Theorem 1 (Highest-weight inclusion from the two structural hypotheses).** Assume the highest-weight line property and graded row-division closure. Then the highest-weight inclusion property holds.

Proof. Let \(r,n\) with \(n\le r\), let \(\nu\) be weakly decreasing, and let \(M\subseteq\mathcal D_{\mathbb Q,r,n,\nu}\) be a nonzero row-division-closed \(\mathbb Q\)-submodule. By the auxiliary existence statement, using graded row-division closure, row-division closure of \(M\), and the fact that \(M\) is nonzero, choose \(v\in M\) with \(v\neq0\) such that \(R^{(\mathbb Q)}_{a,b,k}v=0\) for all \(a<b\) and all \(k\ge1\). Since \(M\subseteq\mathcal D_{\mathbb Q,r,n,\nu}\), we have \(v\in\mathcal D_{\mathbb Q,r,n,\nu}\). The highest-weight line property applies with \(K=\mathbb Q\), which is infinite, and gives a scalar \(\alpha\in\mathbb Q\) such that \(v=\alpha w_{r,n,\nu}\). If \(\alpha=0\), then \(v=0\), contradicting \(v\neq0\); hence \(\alpha\neq0\). Therefore \(w_{r,n,\nu}=\alpha^{-1}v\). Since \(M\) is a \(\mathbb Q\)-submodule and \(v\in M\), the scalar multiple \(\alpha^{-1}v\) lies in \(M\). Thus \(w_{r,n,\nu}\in M\). As \(r,n,\nu,M\) were arbitrary, the highest-weight inclusion property holds.
