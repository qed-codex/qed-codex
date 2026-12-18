---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/TrPowSumFilterZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result (Theorem 4) is a diagonal-power formula for a family of endomorphisms satisfying the gl-commutation relation and a highest-weight condition. Under an additional diagonal-recurrence hypothesis \(\mathcal H\), the diagonal \(k\)-th power of the family acts on the highest-weight vector by the scalar \(T_{\Lambda_\nu}(k,a)\), where \(T\) is a triangular scalar recurrence. The central idea is that this recurrence subtracts exactly the higher-index diagonal contributions appearing in \(\mathcal H\). The module also records the zeroth and successor clauses of the recurrence \(T\).

Fix \(n\ge 0\) and the index set \(I_n=\{0,\dots,n-1\}\) with its usual order; write \(i<j\) for this order. All sums below are finite sums over indices in \(I_n\) satisfying the displayed inequality.

<!-- lean: Formalism.REAL.TrPow_m -->
**Definition 1 (Triangular power sums).** For a function \(z:I_n\to\mathbb C\), define \(T_z(k,i)\) for \(k\ge0\) and \(i\in I_n\) by \(T_z(0,i)=1\) and
\[
T_z(k+1,i)=z(i)T_z(k,i)-\sum_{\substack{j\in I_n\\ i<j}}T_z(k,j).
\]

<!-- lean: Formalism.REAL.TrPow_m_zero -->
**Lemma 2 (Zeroth triangular power sum).** For every \(n\), every \(z:I_n\to\mathbb C\), and every \(i\in I_n\), one has \(T_z(0,i)=1\).

Proof. This is the first clause of Definition 1. \(\square\)

<!-- lean: Formalism.REAL.TrPow_m_succ -->
**Lemma 3 (Successor formula for triangular power sums).** For every \(n\), every \(z:I_n\to\mathbb C\), every \(k\ge0\), and every \(i\in I_n\),
\[
T_z(k+1,i)=z(i)T_z(k,i)-\sum_{\substack{j\in I_n\\ i<j}}T_z(k,j).
\]

Proof. This is the second clause of Definition 1. \(\square\)

For a ring \(A\) and an \(n\times n\) array \(G=(G_{ij})\) over \(A\), let \(\mathcal R(G)\) denote the condition
\[
G_{ij}G_{rs}-G_{rs}G_{ij}
=\mathbf 1_{j=r}G_{is}-\mathbf 1_{s=i}G_{rj}
\]
for all \(i,j,r,s\in I_n\), where \(\mathbf 1\) denotes \(1\) or \(0\) in \(A\).

For a ring \(B\), an \(n\times n\) array \(F=(F_{ij})\) over \(B\), and \(k\ge0\), let \(F^{(k)}\) be the \(k\)-th power array of \(F\), with \(F^{(0)}\) the identity array. Thus \(F^{(k)}_{ij}\) is the \((i,j)\)-entry of \(F^k\).

For \(\mu:I_n\to\mathbb C\), define \(\Lambda_\mu(i)=\mu(i)+n-1-i\), identifying \(i\) with its integer value and regarding the right-hand side in \(\mathbb C\).

For a complex vector space \(V\), an \(n\times n\) array \(E=(E_{ij})\) of complex-linear endomorphisms of \(V\), a function \(\nu:I_n\to\mathbb C\), and \(v\in V\), let \(\mathcal W(E,\nu,v)\) denote the highest-weight condition: \(E_{ii}(v)=\nu(i)v\) for every \(i\), and \(E_{ij}(v)=0\) whenever \(i<j\).

The diagonal-recurrence hypothesis \(\mathcal H\) is the assertion that for every complex vector space \(U\), every \(n\), every \(n\times n\) array \(F=(F_{ij})\) of complex-linear endomorphisms of \(U\), every \(\mu:I_n\to\mathbb C\), and every \(w\in U\), if \(\mathcal R(F)\) and \(\mathcal W(F,\mu,w)\) hold, then for all \(k\ge0\) and all \(i\in I_n\),
\[
F^{(k+1)}_{ii}(w)=\Lambda_\mu(i)\,F^{(k)}_{ii}(w)
-\sum_{\substack{j\in I_n\\ i<j}}F^{(k)}_{jj}(w).
\]

<!-- lean: Formalism.REAL.TrPow_diag -->
**Theorem 4 (Diagonal powers act by triangular power sums).** Assume \(\mathcal H\). Let \(V\) be a complex vector space, let \(E=(E_{ij})\) be an \(n\times n\) array of complex-linear endomorphisms of \(V\), let \(\nu:I_n\to\mathbb C\), and let \(v\in V\). Suppose \(\mathcal R(E)\) and \(\mathcal W(E,\nu,v)\). Then for every \(k\ge0\) and every \(a\in I_n\),
\[
E^{(k)}_{aa}(v)=T_{\Lambda_\nu}(k,a)\,v.
\]

Proof. We prove by induction on \(k\) that the identity holds for every \(a\in I_n\). For \(k=0\), \(E^{(0)}\) is the identity array, so \(E^{(0)}_{aa}(v)=v\), while \(T_{\Lambda_\nu}(0,a)=1\) by Lemma 2; hence the identity holds.

Assume it holds for \(k\) and every index. Fix \(a\). The defining implication of \(\mathcal H\), applied to the complex vector space \(V\), the array \(E\), the function \(\nu\), the vector \(v\), and the hypotheses \(\mathcal R(E)\) and \(\mathcal W(E,\nu,v)\), gives
\[
E^{(k+1)}_{aa}(v)=\Lambda_\nu(a)\,E^{(k)}_{aa}(v)
-\sum_{\substack{b\in I_n\\ a<b}}E^{(k)}_{bb}(v).
\]
By the induction hypothesis applied to each summand, the right-hand side is
\[
\Lambda_\nu(a)\,(T_{\Lambda_\nu}(k,a)v)
-\sum_{\substack{b\in I_n\\ a<b}}(T_{\Lambda_\nu}(k,b)v).
\]
Using the complex vector-space structure, this equals
\[
\Bigl(\Lambda_\nu(a)T_{\Lambda_\nu}(k,a)
-\sum_{\substack{b\in I_n\\ a<b}}T_{\Lambda_\nu}(k,b)\Bigr)v.
\]
By Lemma 3, the scalar in parentheses is \(T_{\Lambda_\nu}(k+1,a)\). Therefore \(E^{(k+1)}_{aa}(v)=T_{\Lambda_\nu}(k+1,a)v\), completing the induction. \(\square\)
