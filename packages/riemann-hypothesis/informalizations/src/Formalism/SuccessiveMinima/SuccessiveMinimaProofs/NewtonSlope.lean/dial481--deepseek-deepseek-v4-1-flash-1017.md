---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/NewtonSlope.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(K\) be a normed field. For a sequence \(a=(a_k)_{k\ge 0}\) in \(K\) and a real number \(r\), define the weighted norms
\[
f_k=\lVert a_k\rVert\,r^k \qquad (k\ge 0).
\]
We say that \(a\) is convergent at \(r\) if \(f_k\to 0\) as \(k\to\infty\). Define the weighted supremum and weighted degree by
\[
G(a,r)=\sup_{k\ge 0} f_k,
\qquad
d(a,r)=\sup\{\,k\in\mathbb N : f_k=G(a,r)\,\}.
\]
The main results are that convergence at \(r\) forces the weighted norms to be bounded above, and that if \(r>0\), \(a\) is convergent at \(r\), and \(a\) is not the zero sequence, then the weighted supremum is positive and is attained at the weighted degree \(d(a,r)\). The central idea is that convergence to zero makes all sufficiently large weighted norms smaller than any fixed positive weighted norm, so a maximum must occur in a finite initial segment; the set of maximizers is then nonempty and bounded above, so its natural-number supremum is itself a maximizer.

<!-- lean: Formalism.FN.gNorm_bdd_of_conv -->
**Theorem 1 (Convergent weighted norms are bounded above).** Let \(K\) be a normed field, let \(a:\mathbb N\to K\), and let \(r\in\mathbb R\). If \(f_k=\lVert a_k\rVert r^k\) tends to \(0\) as \(k\to\infty\), then the set \(\{f_k:k\in\mathbb N\}\) is bounded above.

**Proof.** Since \(f_k\to 0\), there is \(N\) such that \(f_k<1\) for all \(k\ge N\). The finitely many terms \(f_0,\dots,f_{N-1}\) have an upper bound \(C\) (take \(C=0\) if there are none). Then every \(f_k\) is at most \(\max(C,1)\), so the range is bounded above. \(\square\)

<!-- lean: Formalism.FN.wdeg_spec -->
**Theorem 2 (The weighted supremum is attained at the weighted degree).** Let \(K\) be a normed field, let \(a:\mathbb N\to K\), and let \(r\in\mathbb R\). Suppose \(r>0\), \(a\) is convergent at \(r\), and \(a\) is not the zero sequence. Then
\[
\lVert a_{d(a,r)}\rVert\,r^{d(a,r)}=G(a,r)
\qquad\text{and}\qquad
G(a,r)>0.
\]

**Proof.** Since \(a\) is not the zero sequence, choose \(k_0\) with \(a_{k_0}\ne 0\). Because \(r>0\), we have \(r^{k_0}>0\), and since the norm of a nonzero element is positive, \(f_{k_0}=\lVert a_{k_0}\rVert r^{k_0}>0\). Since \(f_k\to 0\), there is \(M_0\) such that \(f_k<f_{k_0}\) for all \(k\ge M_0\). Put \(M=\max(M_0,k_0+1)\). Then \(k_0<M\), and \(f_k<f_{k_0}\) for every \(k\ge M\).

On the finite nonempty set \(\{0,\dots,M-1\}\), choose \(k_1\) maximizing \(f\). Thus \(f_k\le f_{k_1}\) for \(k<M\), and also \(f_{k_0}\le f_{k_1}\). If \(k\ge M\), then
\[
f_k<f_{k_0}\le f_{k_1}.
\]
Hence \(f_{k_1}\) is an upper bound for all \(f_k\). By Theorem 1 the set of all \(f_k\) is bounded above, so \(G(a,r)\) is a finite supremum. Therefore
\[
G(a,r)=f_{k_1}.
\]

Let
\[
S=\{\,k\in\mathbb N : f_k=G(a,r)\,\}.
\]
Then \(k_1\in S\), so \(S\) is nonempty. If \(k\ge M\) and \(k\in S\), then \(f_k=G(a,r)=f_{k_1}\), but the inequality above gives \(f_k<f_{k_0}\le f_{k_1}=f_k\), a contradiction. Thus every element of \(S\) is less than \(M\), so \(S\) is bounded above. A nonempty bounded-above subset of \(\mathbb N\) has its supremum as an element, so \(d(a,r)\in S\). Therefore
\[
\lVert a_{d(a,r)}\rVert\,r^{d(a,r)}=f_{d(a,r)}=G(a,r).
\]
Finally,
\[
G(a,r)=f_{k_1}\ge f_{k_0}>0.
\]
Here \(a\ne 0\) was used to choose \(k_0\), \(r>0\) was used to make \(f_{k_0}\) positive, and convergence to zero was used to make all sufficiently large terms smaller than \(f_{k_0}\). \(\square\)
