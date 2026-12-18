---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylRowStable.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(R\) be a commutative ring, let \(r,n\in\mathbb N\), and let \(P_{r,n}=R[x_{i,j}\mid 0\le i<r,\ 0\le j<n]\) be the polynomial ring in \(r n\) variables. Let \(Q_{r,n}=R[t,y_{i,j}\mid 0\le i<r,\ 0\le j<n]\) be the extended polynomial ring with one auxiliary indeterminate \(t\), and let \(\iota:P_{r,n}\to Q_{r,n}\) be the inclusion \(x_{i,j}\mapsto y_{i,j}\). A polynomial \(f\in P_{r,n}\) is column-homogeneous of weight \(\nu=(\nu_j)_{0\le j<n}\in\mathbb N^n\) if every monomial occurring with nonzero coefficient in \(f\) has total degree \(\nu_j\) in the variables of column \(j\) for each \(j\). For \(0\le l<j<n\), let \(\Phi_{l,j}:P_{r,n}\to Q_{r,n}\) be the \(R\)-algebra homomorphism sending \(x_{i,j}\mapsto y_{i,j}+t\,y_{i,l}\) and \(x_{i,k}\mapsto y_{i,k}\) for \(k\ne j\). The dual Weyl submodule \(D_{R,r,n,\nu}\subseteq P_{r,n}\) consists of all \(f\in P_{r,n}\) that are column-homogeneous of weight \(\nu\) and satisfy \(\Phi_{l,j}(f)=\iota(f)\) for all \(l<j\).

For an \(r\times r\) matrix \(g=(g_{a,b})\in M_r(R)\), let \(T_g:P_{r,n}\to P_{r,n}\) be the row action, i.e., the \(R\)-algebra endomorphism given on generators by \(T_g(x_{i,j})=\sum_{b} g_{i,b}\,x_{b,j}\), and let \(\widetilde{T}_g:Q_{r,n}\to Q_{r,n}\) be its lift fixing \(t\) and sending \(y_{i,j}\mapsto \sum_{b} g_{i,b}\,y_{b,j}\). The main result is that every dual Weyl submodule is stable under all such row actions, for every commutative coefficient ring \(R\). The central idea is that \(T_g\) preserves column weights of generators and commutes with both \(\Phi_{l,j}\) and \(\iota\) via \(\widetilde{T}_g\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleRowActionStable -->
**Theorem 1 (Row stability of dual Weyl modules).** Let \(R\) be a commutative ring, let \(r,n\in\mathbb N\), let \(\nu\in\mathbb N^n\), let \(g\in M_r(R)\), and let \(f\in P_{r,n}\). If \(f\in D_{R,r,n,\nu}\), then \(T_g f\in D_{R,r,n,\nu}\).

*Proof.* By definition of \(D_{R,r,n,\nu}\), the hypothesis \(f\in D_{R,r,n,\nu}\) means that \(f\) is column-homogeneous of weight \(\nu\) and satisfies \(\Phi_{l,j}(f)=\iota(f)\) for all \(l<j\).

For every generator \(x_{i,j}\), its image \(T_g(x_{i,j})=\sum_b g_{i,b}\,x_{b,j}\) is a linear combination of variables in column \(j\) alone, so it is column-homogeneous of the same column weight as \(x_{i,j}\) (the \(j\)-th standard basis vector). Since \(T_g\) is an \(R\)-algebra endomorphism sending each generator to a column-homogeneous polynomial of the same column weight, it maps every monomial of column weight \(\nu\) to a column-homogeneous polynomial of weight \(\nu\), and hence by linearity \(T_g f\) is column-homogeneous of weight \(\nu\).

Now fix \(l<j\). Checking on generators shows that the lifted row action \(\widetilde{T}_g\) intertwines \(T_g\) with both \(\Phi_{l,j}\) and \(\iota\):
\[
\Phi_{l,j}(T_g f)=\widetilde{T}_g(\Phi_{l,j}(f)),
\qquad
\iota(T_g f)=\widetilde{T}_g(\iota(f)).
\]
Combining these two identities with \(\Phi_{l,j}(f)=\iota(f)\) yields
\[
\Phi_{l,j}(T_g f)=\widetilde{T}_g(\Phi_{l,j}(f))=\widetilde{T}_g(\iota(f))=\iota(T_g f).
\]
Since \(l<j\) was arbitrary, \(T_g f\) satisfies all column-addition invariance conditions as well.

Therefore \(T_g f\in D_{R,r,n,\nu}\). \(\square\)
