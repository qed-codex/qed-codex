---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SSYTExists.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that a peeling property for interlaced multiplicity matrices implies the existence of a column-by-column tableau decomposition with prescribed row lengths and prescribed weight. The central idea is a strong induction on the total number of boxes: if the matrix is nonzero, peel off one admissible column, apply the induction hypothesis to the smaller interlaced matrix, and then prepend the peeled column.

For \(q\in\mathbb N\), write \([q]=\{0,\dots,q-1\}\). Fix \(r,n\in\mathbb N\). A multiplicity matrix is a function
\[
m:[r]\times[n]\to\mathbb N,
\]
where \(m(a,t)\) is the multiplicity of the entry \(a\) in row \(t\). For a function \(\nu:[n]\to\mathbb N\), say that \(m\) has row sums \(\nu\) if
\[
\sum_{a\in[r]} m(a,t)=\nu(t)\qquad\text{for all }t\in[n].
\]
Let \(\mathcal J(m)\) denote the interlacing condition on \(m\): for all \(l,j\in[n]\) with \(j=l+1\) and every \(a\in[r]\),
\[
\sum_{\substack{b\in[r]\\ b\le a}} m(b,j)\le \sum_{\substack{b\in[r]\\ b<a}} m(b,l).
\]
Pointwise order and subtraction of matrices are understood entrywise; if \(u\le m\) pointwise, then \(m-u\) is the ordinary entrywise difference.

For \(h\le n\) and a map \(c:[h]\to[r]\), define the single-column matrix \(\operatorname{col}(c,h):[r]\times[n]\to\mathbb N\) by
\[
\operatorname{col}(c,h)(a,t)=
\begin{cases}
1,& t<h\text{ and }a=c(t),\\
0,& \text{otherwise}.
\end{cases}
\]
Here \(t<h\) means that the integer representative of \(t\) is less than \(h\), in which case \(t\) is regarded as an element of \([h]\).

For \(K\in\mathbb N\), column heights \(s:[K]\to\mathbb N\) with \(s(k)\le n\), and column entries \(I_k:[s(k)]\to[r]\), define the row-length function
\[
\operatorname{sh}(s)(t)=\#\{k\in[K]: t<s(k)\},
\]
and the weight matrix
\[
\operatorname{wt}(s,I)(a,t)=\#\{k\in[K]: t<s(k)\text{ and }I_k(t)=a\}.
\]
Thus \(\operatorname{sh}(s)(t)\) is the length of row \(t\), and \(\operatorname{wt}(s,I)(a,t)\) is the number of occurrences of the entry \(a\) in row \(t\). Each column map \(I_k\) is required to be strictly increasing when it is used as a tableau column.

Definition (Peeling property). The peeling property is the following proposition. For all \(r,n,\nu,m\), if \(m\) has row sums \(\nu\), if \(\mathcal J(m)\) holds, and if \(m\ne0\), then there exist \(h\le n\) and a strictly increasing map \(c:[h]\to[r]\) such that:

1. for every \(t\in[n]\), one has \(t<h\) if and only if \(\nu(t)>0\);
2. \(\operatorname{col}(c,h)\le m\) pointwise;
3. \(\mathcal J\bigl(m-\operatorname{col}(c,h)\bigr)\) holds;
4. for every \(t\in[n]\),
   \[
   \sum_{a\in[r]} \bigl(m-\operatorname{col}(c,h)\bigr)(a,t)
   =\nu(t)-\mathbf 1_{t<h},
   \]
   where \(\mathbf 1_{t<h}=1\) if \(t<h\) and \(0\) otherwise.

Definition (Existence property). The existence property is the following proposition. For all \(r,n,\nu,m\), if \(m\) has row sums \(\nu\) and \(\mathcal J(m)\) holds, then there exist \(K\in\mathbb N\), column heights \(s:[K]\to\mathbb N\) with \(s(k)\le n\) for every \(k\), and strictly increasing column maps \(I_k:[s(k)]\to[r]\) such that
\[
\operatorname{sh}(s)=\nu
\qquad\text{and}\qquad
\operatorname{wt}(s,I)=m.
\]

**Auxiliary induction claim.** Assume the peeling property. Fix \(r,n\in\mathbb N\). For every \(N\in\mathbb N\), the following holds: for every \(\nu:[n]\to\mathbb N\) and every multiplicity matrix \(m:[r]\times[n]\to\mathbb N\), if
\[
\sum_{t\in[n]}\nu(t)=N,
\]
if \(m\) has row sums \(\nu\), and if \(\mathcal J(m)\) holds, then there exist \(K,s,I\) as in the existence property with \(\operatorname{sh}(s)=\nu\) and \(\operatorname{wt}(s,I)=m\).

Proof of the auxiliary claim. Assume the peeling property. We prove the claim by strong induction on \(N\). Assume it is known for all smaller natural numbers and let \(\nu,m\) satisfy \(\sum_t\nu(t)=N\), row sums \(\nu\), and \(\mathcal J(m)\).

If \(m=0\), then the row-sum condition gives \(\nu(t)=0\) for every \(t\). Take \(K=0\), with empty height and entry data. The empty shape is the zero function, and the empty weight is the zero matrix, so the required identities hold. Each column condition is vacuous.

Now suppose \(m\ne0\). Then some entry is positive: choose \(a_0,t_0\) with \(m(a_0,t_0)>0\). Since \(m(a_0,t_0)>0\) and all summands are nonnegative, the row sum at \(t_0\) is positive; by the row-sum condition this row sum equals \(\nu(t_0)\), so \(\nu(t_0)>0\). Apply the peeling property to obtain \(h\le n\) and a strictly increasing \(c:[h]\to[r]\). Define
\[
m'=m-\operatorname{col}(c,h),
\qquad
\nu'(t)=\nu(t)-\mathbf 1_{t<h}.
\]
By the peeling property, \(m'\) has row sums \(\nu'\), and \(\mathcal J(m')\) holds. Also, because \(\nu(t_0)>0\), the initial-segment condition gives \(t_0<h\). Hence \(\nu'(t_0)=\nu(t_0)-1<\nu(t_0)\), while \(\nu'(t)=\nu(t)-\mathbf 1_{t<h}\le \nu(t)\) for every \(t\). Therefore
\[
\sum_{t\in[n]}\nu'(t)<\sum_{t\in[n]}\nu(t)=N.
\]
By the induction hypothesis applied to \(\nu'\) and \(m'\), there exist \(K\), column heights \(s:[K]\to\mathbb N\) with \(s(k)\le n\), and strictly increasing column maps \(I_k:[s(k)]\to[r]\), such that
\[
\operatorname{sh}(s)=\nu'
\qquad\text{and}\qquad
\operatorname{wt}(s,I)=m'.
\]

Construct new tableau data with \(K+1\) columns as follows. Put
\[
s_{\mathrm{new}}(0)=h,\qquad s_{\mathrm{new}}(k+1)=s(k),
\]
and
\[
I_{\mathrm{new},0}=c,\qquad I_{\mathrm{new},k+1}=I_k.
\]
The height bounds \(s_{\mathrm{new}}(k)\le n\) follow from \(h\le n\) and \(s(k)\le n\). The new first column is strictly increasing because \(c\) is, and all old columns remain strictly increasing.

For each row \(t\), the new column contributes exactly \(1\) when \(t<h\) and contributes \(0\) otherwise, so
\[
\operatorname{sh}(s_{\mathrm{new}})(t)
=\operatorname{sh}(s)(t)+\mathbf 1_{t<h}
=\nu'(t)+\mathbf 1_{t<h}
=\nu(t).
\]
The last equality uses the initial-segment condition: if \(t<h\), then \(\nu(t)>0\), so \(\nu'(t)=\nu(t)-1\) and subtracting and adding \(1\) recovers \(\nu(t)\); if \(t\ge h\), the indicator is \(0\), so \(\nu'(t)=\nu(t)\).

For each entry \(a\) and row \(t\), the new first column contributes exactly \(\operatorname{col}(c,h)(a,t)\), while the old columns contribute \(\operatorname{wt}(s,I)(a,t)\). Hence
\[
\operatorname{wt}(s_{\mathrm{new}},I_{\mathrm{new}})(a,t)
=\operatorname{col}(c,h)(a,t)+\operatorname{wt}(s,I)(a,t)
=\operatorname{col}(c,h)(a,t)+(m-\operatorname{col}(c,h))(a,t)
=m(a,t).
\]
The final equality uses the pointwise inequality \(\operatorname{col}(c,h)\le m\) entrywise. Thus the constructed data satisfy \(\operatorname{sh}(s_{\mathrm{new}})=\nu\) and \(\operatorname{wt}(s_{\mathrm{new}},I_{\mathrm{new}})=m\). This completes the strong induction and proves the auxiliary claim.

<!-- lean: Formalism.GradedWeylDivisibility.sSYTExists_of -->
**Theorem 1 (Peeling implies tableau existence).** Assume the peeling property. Then the existence property holds: for all \(r,n,\nu,m\), if \(m\) has row sums \(\nu\) and \(\mathcal J(m)\) holds, then there exist \(K\), column heights \(s:[K]\to\mathbb N\) with \(s(k)\le n\), and strictly increasing column maps \(I_k:[s(k)]\to[r]\) such that
\[
\operatorname{sh}(s)=\nu
\qquad\text{and}\qquad
\operatorname{wt}(s,I)=m.
\]

Proof. Assume the peeling property. Fix arbitrary \(r,n,\nu,m\) with row sums \(\nu\) and \(\mathcal J(m)\). Set
\[
N=\sum_{t\in[n]}\nu(t).
\]
The auxiliary induction claim, applied with this \(N\) and the assumed peeling property, gives the required \(K,s,I\). Therefore the existence property holds, so the peeling property implies the existence property.
