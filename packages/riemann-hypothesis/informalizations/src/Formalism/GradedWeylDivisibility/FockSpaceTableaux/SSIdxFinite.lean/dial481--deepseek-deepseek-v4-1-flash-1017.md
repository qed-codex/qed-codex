---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SSIdxFinite.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(I_k=\{0,\ldots,k-1\}\) and \(J_n=\{0,\ldots,n-1\}\). A function \(m:I_k\times J_n\to\mathbb N\) is called *interlaced* if for all adjacent columns \(l,j\in J_n\) with \(j=l+1\) and every row \(a\in I_k\),
\[
\sum_{\substack{b\in I_k\\ b\le a}} m(b,j)\le \sum_{\substack{b\in I_k\\ b<a}} m(b,l).
\]
For a function \(\nu:J_n\to\mathbb N\), let \(S_{k,n,\nu}\) denote the set of finitely supported natural-valued functions \(m\) on \(I_k\times J_n\) which are interlaced and whose column sums are prescribed by \(\nu\):
\[
S_{k,n,\nu}
=
\left\{
m:I_k\times J_n\to\mathbb N
\;\middle|\;
m \text{ is interlaced and }
\sum_{a\in I_k} m(a,t)=\nu(t)
\text{ for every } t\in J_n
\right\}.
\]
Since \(I_k\times J_n\) is finite, finite support is automatic. Let \(g_\nu:I_k\times J_n\to\mathbb N\) be the finitely supported function
\[
g_\nu(a,t)=\nu(t).
\]
Also let \([0,g_\nu]\) be the principal lower interval in the pointwise order:
\[
[0,g_\nu]
=
\left\{
m:I_k\times J_n\to\mathbb N
\;\middle|\;
m(a,t)\le g_\nu(a,t)
\text{ for all } a\in I_k,\ t\in J_n
\right\}.
\]
The two main results are that \(S_{k,n,\nu}\) is contained in this lower interval, and that \(S_{k,n,\nu}\) is finite. The central observation is that nonnegativity of the natural-number entries makes every summand in a column at most the whole column sum, so the fixed column sums give a uniform entrywise bound.

<!-- lean: Formalism.GradedWeylDivisibility.ldbasis_ssIdx_subset_Iic -->
**Theorem 1 (Column-sum bound).** For all natural numbers \(k,n\) and every \(\nu:J_n\to\mathbb N\), one has
\[
S_{k,n,\nu}\subseteq [0,g_\nu].
\]

**Proof.** Let \(m\in S_{k,n,\nu}\). Fix \(a\in I_k\) and \(t\in J_n\). Since every entry \(m(a',t)\) is a natural number, all summands are nonnegative. Hence
\[
m(a,t)\le \sum_{a'\in I_k} m(a',t)=\nu(t)=g_\nu(a,t),
\]
where the middle equality is the defining column-sum equation for \(m\). Thus \(m\in[0,g_\nu]\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.semistandard_index_finite -->
**Theorem 2 (Finiteness of semistandard indices).** For all natural numbers \(k,n\) and every \(\nu:J_n\to\mathbb N\), the set \(S_{k,n,\nu}\) is finite.

**Proof.** Fix \(k,n,\nu\). By Theorem 1, \(S_{k,n,\nu}\subseteq [0,g_\nu]\). It remains to see that \([0,g_\nu]\) is finite. The function \(g_\nu\) has finite support because its domain \(I_k\times J_n\) is finite. If \(m\in[0,g_\nu]\), then \(m(x)=0\) for every \(x\) outside the support of \(g_\nu\), while for each \(x\) in the finite support of \(g_\nu\), the value \(m(x)\) lies in the finite set \(\{0,1,\ldots,g_\nu(x)\}\). Thus an element of \([0,g_\nu]\) is determined by finitely many choices among finite sets, so \([0,g_\nu]\) is finite. A subset of a finite set is finite, hence \(S_{k,n,\nu}\) is finite. \(\square\)
