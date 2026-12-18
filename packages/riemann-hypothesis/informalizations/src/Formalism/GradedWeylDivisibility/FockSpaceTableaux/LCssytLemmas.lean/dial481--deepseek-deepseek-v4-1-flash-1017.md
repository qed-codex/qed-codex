---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LCssytLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes elementary combinatorial identities for column expansions, shape degrees, and bipartite exponential data attached to finite ordered sets. The central results are the additivity formula for the bipartite construction under adjoining a first block, and the preservation of strict monotonicity under the same assembly. The proofs reduce all assertions to finite sums of point masses and to splitting off the first index of a concatenated shape.

For a natural number \(m\), write \([m]=\{0,1,\dots,m-1\}\) with its natural order, and identify an element of \([m]\) with its underlying natural number. For \(h\le n\), regard \([h]\) as the initial subset of \([n]\) by the inclusion \(p\mapsto p\). Let \(\delta_{(a,t)}\) denote the unit mass at \((a,t)\).

For \(c:[h]\to[r]\) and \(h\le n\), define the column expansion
\[
E_{c,h,n}=\sum_{p\in[h]}\delta_{(c(p),p)}
\]
on \([r]\times[n]\), where the second coordinate \(p\) is viewed in \([n]\). Thus \(E_{c,h,n}\) is the indicator function of the graph of \(c\) placed in the first \(h\) columns.

For a shape \(\sigma:[K]\to\mathbb N\) and \(t\in[n]\), define the shape degree
\[
D_\sigma(t)=|\{k\in[K]:t<\sigma(k)\}|.
\]

For a shape \(\sigma:[K]\to\mathbb N\) with \(\sigma(k)\le n\) for all \(k\), and maps \(I_k:[\sigma(k)]\to[r]\), define the bipartite exponential datum
\[
B_{\sigma,I}=\sum_{k\in[K]}\sum_{p\in[\sigma(k)]}\delta_{(I_k(p),p)}
\]
on \([r]\times[n]\). This is a natural-valued function with multiplicities, given by a finite sum of point masses.

For \(h\in\mathbb N\) and \(\sigma:[K]\to\mathbb N\), write \(h;\sigma:[K+1]\to\mathbb N\) for the concatenated shape with first entry \(h\) and remaining entries \(\sigma(i)\): \((h;\sigma)(0)=h\) and \((h;\sigma)(i+1)=\sigma(i)\).

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_card_initial -->
**Lemma 1 (Downward-closed subsets of an initial chain are initial segments).** Let \(P\subseteq[n]\) be decidable and downward closed: if \(t'\le t\) and \(t\in P\), then \(t'\in P\). Then for every \(t\in[n]\),
\[
t<|P| \iff t\in P.
\]

*Proof.* Suppose \(t\notin P\). If \(u\in P\) and \(t\le u\), downward closure applied to \(t\le u\) and \(u\in P\) would give \(t\in P\), a contradiction. Hence \(P\subseteq\{u:u<t\}\), so \(|P|\le t\), and therefore \(t<|P|\) fails. Conversely, if \(t\in P\), downward closure gives \(\{u:u\le t\}\subseteq P\), so \(t+1\le |P|\), i.e. \(t<|P|\). The decidability of \(P\) is used to form the finite cardinality \(|P|\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_colExp_apply_lt -->
**Lemma 2 (Value of a column expansion inside the active columns).** Let \(c:[h]\to[r]\), let \(h\le n\), let \(a\in[r]\), and let \(t\in[n]\) satisfy \(t<h\). Let \(p_t\in[h]\) be the unique element with underlying value \(t\). Then
\[
E_{c,h,n}(a,t)=
\begin{cases}
1,& c(p_t)=a,\\
0,& c(p_t)\ne a.
\end{cases}
\]
Equivalently, \(E_{c,h,n}(a,t)\) is \(1\) exactly when \(c(p_t)=a\), and \(0\) otherwise.

*Proof.* In the defining sum over \(p\in[h]\), the point mass \(\delta_{(c(p),p)}\) can contribute at \((a,t)\) only when its second coordinate equals \(t\). Since the inclusion \([h]\hookrightarrow[n]\) is injective, this forces \(p=p_t\). The hypothesis \(t<h\) supplies this unique \(p_t\), and \(h\le n\) ensures that its embedded value is exactly \(t\). The remaining condition for contribution is \(c(p_t)=a\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_colExp_apply_ge -->
**Lemma 3 (Value of a column expansion outside the active columns).** Let \(c:[h]\to[r]\), let \(h\le n\), let \(a\in[r]\), and let \(t\in[n]\) satisfy \(t\ge h\). Then
\[
E_{c,h,n}(a,t)=0.
\]

*Proof.* For every \(p\in[h]\), the embedded second coordinate of \(\delta_{(c(p),p)}\) is \(p<h\le t\). Hence no point mass in the defining sum has second coordinate \(t\), so the value at \((a,t)\) is zero. The hypothesis \(h\le n\) is used to regard each \(p\in[h]\) as an element of \([n]\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_colExp_sum_lt -->
**Lemma 4 (Sums of a column expansion over labels inside the active columns).** Let \(c:[h]\to[r]\), let \(h\le n\), let \(S\subseteq[r]\), and let \(t\in[n]\) satisfy \(t<h\). With \(p_t\in[h]\) the element of value \(t\),
\[
\sum_{b\in S} E_{c,h,n}(b,t)=
\begin{cases}
1,& c(p_t)\in S,\\
0,& c(p_t)\notin S.
\end{cases}
\]

*Proof.* By Lemma 2, the term for \(b\in S\) is \(1\) exactly when \(b=c(p_t)\), and is \(0\) otherwise. Therefore the sum over \(S\) is \(1\) precisely when the single label \(c(p_t)\) belongs to \(S\), and is \(0\) otherwise. The hypothesis \(t<h\) is exactly what allows Lemma 2 to be applied. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_colExp_sum_ge -->
**Lemma 5 (Sums of a column expansion over labels outside the active columns).** Let \(c:[h]\to[r]\), let \(h\le n\), let \(S\subseteq[r]\), and let \(t\in[n]\) satisfy \(t\ge h\). Then
\[
\sum_{b\in S} E_{c,h,n}(b,t)=0.
\]

*Proof.* By Lemma 3, each summand \(E_{c,h,n}(b,t)\) is zero. Hence the whole finite sum is zero. The hypothesis \(t\ge h\) is used exactly to apply Lemma 3. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_shapeDeg_cons -->
**Lemma 6 (Shape degree after adjoining a first part).** Let \(h\in\mathbb N\), let \(\sigma:[K]\to\mathbb N\), and let \(t\in[n]\). For the concatenated shape \(h;\sigma\),
\[
D_{h;\sigma}(t)=
\begin{cases}
1,& t<h,\\
0,& t\ge h,
\end{cases}
+D_\sigma(t).
\]
Equivalently, \(D_{h;\sigma}(t)=\mathbf 1_{t<h}+D_\sigma(t)\).

*Proof.* The count defining \(D_{h;\sigma}(t)\) ranges over indices \(k\in[K+1]\). The index \(0\) contributes \(1\) exactly when \(t<h\), and the remaining indices \(i+1\) correspond to the entries \(\sigma(i)\) and contribute exactly the count \(D_\sigma(t)\). This is the decomposition of the cardinality of a finite disjoint union into the first index and the remaining indices. ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_consSz -->
**Lemma 7 (Bounds for a concatenated shape).** Let \(h\le n\), let \(\sigma:[K]\to\mathbb N\), and suppose \(\sigma(k)\le n\) for every \(k\in[K]\). Then every entry of the concatenated shape \(h;\sigma\) is at most \(n\): for every \(k\in[K+1]\),
\[
(h;\sigma)(k)\le n.
\]

*Proof.* For \(k=0\), the entry is \(h\), and \(h\le n\) by hypothesis. For \(k=i+1\), the entry is \(\sigma(i)\), and \(\sigma(i)\le n\) by the assumed bound on all entries of \(\sigma\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_consI -->
**Definition 8 (Assembled family for a concatenated shape).** Let \(\sigma:[K]\to\mathbb N\), let \(c:[h]\to[r]\), and let \(I_k:[\sigma(k)]\to[r]\) for each \(k\in[K]\). Define the assembled family \(c\star I\), indexed by \(k\in[K+1]\), by
\[
(c\star I)_0=c,\qquad (c\star I)_{i+1}=I_i.
\]
Thus the \(0\)-th member is \(c\), with domain \([h]=[(h;\sigma)(0)]\), and the \((i+1)\)-st member is \(I_i\), with domain \([\sigma(i)]=[(h;\sigma)(i+1)]\).

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_bidetExp_cons -->
**Lemma 9 (Additivity of the bipartite exponential datum under concatenation).** Let \(h\le n\), let \(c:[h]\to[r]\), let \(\sigma:[K]\to\mathbb N\), suppose \(\sigma(k)\le n\) for every \(k\in[K]\), and let \(I_k:[\sigma(k)]\to[r]\). Then, as natural-valued functions on \([r]\times[n]\),
\[
B_{h;\sigma,\,c\star I}=E_{c,h,n}+B_{\sigma,I}.
\]
Here the bound for the concatenated shape \(h;\sigma\) is supplied by Lemma 7.

*Proof.* Expand both sides using the defining point-mass sums. The left-hand side is
\[
\sum_{k\in[K+1]}\sum_{p\in[(h;\sigma)(k)]}
\delta_{((c\star I)_k(p),p)}.
\]
Split the outer sum into the first index \(k=0\) and the remaining indices \(k=i+1\). The first summand is
\[
\sum_{p\in[h]}\delta_{(c(p),p)}=E_{c,h,n},
\]
where \(h\le n\) is used to embed \(p\in[h]\) into \([n]\). The remaining summands are
\[
\sum_{i\in[K]}\sum_{p\in[\sigma(i)]}\delta_{(I_i(p),p)}=B_{\sigma,I},
\]
where the hypotheses \(\sigma(i)\le n\) are used to embed each \(p\in[\sigma(i)]\) into \([n]\). Lemma 7 ensures that all domains in the concatenated shape are correctly bounded by \(n\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.lcssyt_consI_strictMono -->
**Lemma 10 (Strict monotonicity of an assembled family).** Let \(\sigma:[K]\to\mathbb N\), let \(c:[h]\to[r]\), and let \(I_k:[\sigma(k)]\to[r]\). If \(c\) is strictly increasing and each \(I_k\) is strictly increasing, then for every \(k\in[K+1]\), the \(k\)-th member \((c\star I)_k\) is strictly increasing.

*Proof.* Consider the index \(k\in[K+1]\). If \(k=0\), then \((c\star I)_0=c\), which is strictly increasing by hypothesis. If \(k=i+1\), then \((c\star I)_{i+1}=I_i\), which is strictly increasing by hypothesis. Thus every member of the assembled family is strictly increasing. ∎
