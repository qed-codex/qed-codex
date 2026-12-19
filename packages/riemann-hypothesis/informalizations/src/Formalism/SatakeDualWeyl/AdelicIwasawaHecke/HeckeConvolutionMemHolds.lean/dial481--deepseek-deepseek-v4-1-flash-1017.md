---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/HeckeConvolutionMemHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies convolution of functions on a group relative to a subgroup. The main results are that convolution preserves bi-invariance, that it preserves finite double-coset support when the subgroup is commensurated, and consequently that the Hecke space of bi-invariant functions with finite double-coset support is closed under convolution. The central idea is to reindex the defining sum over left cosets and to use commensuration to ensure that a double coset is a finite union of left cosets. The module also proves a counting formula: the convolution of two double-coset indicator functions at a group element counts the left cosets whose representative lies in one prescribed double coset and whose inverse translate lies in another.

Let \(G\) be a group, let \(K\le G\) be a subgroup, and let \(k\) be a commutative ring. For \(u\in G\), write
\[
K u K=\{p u q:p,q\in K\}.
\]
A function \(f:G\to k\) is \(K\)-bi-invariant if
\[
f(p g q)=f(g)
\]
for all \(p,q\in K\) and \(g\in G\). Its support is \(\operatorname{supp} f=\{g\in G:f(g)\ne0\}\). We say that \(f\) has finite double-coset support if there is a finite set \(S\subseteq G\) such that
\[
\operatorname{supp} f\subseteq \bigcup_{s\in S} K s K.
\]
The subgroup \(K\) is commensurated if, for every \(g\in G\), the relative index of \(gKg^{-1}\) with \(K\), i.e. the index of \(K\cap gKg^{-1}\) in \(K\), is finite (nonzero).

Fix a representative \(r_C\in G\) for each left coset \(C\in G/K\). The convolution of \(f,h:G\to k\) with respect to \(K\) is
\[
(f *_K h)(g)=\sum_{C\in G/K} f(r_C)\,h(r_C^{-1}g),
\]
where the sum is the formal finite sum over left cosets. The Hecke space \(\mathcal{H}(K,k)\) is the \(k\)-submodule of all functions \(G\to k\) that are \(K\)-bi-invariant and have finite double-coset support.

For \(u\in G\), the double-coset indicator \(\delta_{K u K}:G\to k\) is defined by
\[
\delta_{K u K}(x)=
\begin{cases}
1,& x\in K u K,\\
0,& x\notin K u K.
\end{cases}
\]

<!-- lean: Formalism.UG.P.conv_mul_right -->
**Lemma 1 (Right invariance of convolution in the second factor).** Let \(f,h:G\to k\). If \(h\) is \(K\)-bi-invariant, then for every \(g\in G\) and every \(q\in K\),
\[
(f *_K h)(g q)=(f *_K h)(g).
\]

**Proof.** For each left coset \(C\in G/K\), the \(K\)-bi-invariance of \(h\) gives
\[
h(r_C^{-1}g q)=h(r_C^{-1}g),
\]
using right multiplication by \(q\in K\). Hence every summand in \((f *_K h)(g q)\) equals the corresponding summand in \((f *_K h)(g)\), so the sums agree. \(\square\)

<!-- lean: Formalism.UG.P.conv_mul_left -->
**Lemma 2 (Left invariance of convolution in the first factor).** Let \(f,h:G\to k\). If both \(f\) and \(h\) are \(K\)-bi-invariant, then for every \(p\in K\) and every \(g\in G\),
\[
(f *_K h)(p g)=(f *_K h)(g).
\]

**Proof.** Reindex the sum over left cosets by left multiplication by \(p\). For each \(C\in G/K\), the representatives \(r_{pC}\) and \(p r_C\) lie in the same left coset, so there exists \(c_C\in K\) with
\[
r_{pC}=p\,r_C\,c_C.
\]
Using the \(K\)-bi-invariance of \(f\),
\[
f(r_{pC})=f(p\,r_C\,c_C)=f(r_C).
\]
Also,
\[
r_{pC}^{-1}(p g)
=(p\,r_C\,c_C)^{-1}p g
=c_C^{-1}r_C^{-1}g.
\]
The \(K\)-bi-invariance of \(h\) gives
\[
h(c_C^{-1}r_C^{-1}g)=h(r_C^{-1}g).
\]
Thus the reindexed summand for \(C\) equals \(f(r_C)h(r_C^{-1}g)\), and the two sums are equal. \(\square\)

<!-- lean: Formalism.UG.P.conv_biInv -->
**Lemma 3 (Bi-invariance of convolution).** Let \(f,h:G\to k\). If both \(f\) and \(h\) are \(K\)-bi-invariant, then \(f *_K h\) is \(K\)-bi-invariant.

**Proof.** Let \(p,q\in K\) and \(g\in G\). By Lemma 1 applied to the group element \(p g\) and the right multiplier \(q\),
\[
(f *_K h)(p g q)=(f *_K h)(p g).
\]
Then by Lemma 2,
\[
(f *_K h)(p g)=(f *_K h)(g).
\]
Hence \((f *_K h)(p g q)=(f *_K h)(g)\), which is exactly \(K\)-bi-invariance. \(\square\)

<!-- lean: Formalism.UG.P.conv_finDosetSupp -->
**Lemma 4 (Finite double-coset support is preserved by convolution).** Let \(K\) be commensurated. If \(f,h:G\to k\) have finite double-coset support, then \(f *_K h\) has finite double-coset support.

**Proof.** Choose a finite set \(S_h\subseteq G\) such that
\[
\operatorname{supp} h\subseteq \bigcup_{t\in S_h} K t K.
\]
Because \(K\) is commensurated, each double coset \(K t K\) is a finite union of left cosets. Since \(f\) has finite double-coset support, the set
\[
X=\{C\in G/K:f(r_C)\ne0\}
\]
is finite. For each \(t\in S_h\), the set
\[
Y_t=\{C\in G/K:r_C\in K t K\}
\]
is also finite, again by commensuration. Define
\[
T=\{r_C r_D:C\in X,\ t\in S_h,\ D\in Y_t\}.
\]
This set is finite.

Now suppose \((f *_K h)(g)\ne0\). Then some summand is nonzero, so there is \(C\in G/K\) such that \(f(r_C)\ne0\) and \(h(r_C^{-1}g)\ne0\). Thus \(C\in X\). Since \(h(r_C^{-1}g)\ne0\), there exist \(t\in S_h\) and \(p,q\in K\) with
\[
r_C^{-1}g=p t q.
\]
Let \(D\) be the left coset \(p t K\). Its representative satisfies \(r_D=p t c\) for some \(c\in K\), and \(r_D\in K t K\), so \(D\in Y_t\). Put \(s=r_C r_D=r_C p t c\). Then
\[
s(c^{-1}q)=r_C p t c\,c^{-1}q=r_C p t q=g.
\]
Since \(c^{-1}q\in K\), we have \(g\in K s K\). Therefore \(\operatorname{supp}(f *_K h)\) is contained in the finite union \(\bigcup_{s\in T}K s K\). \(\square\)

<!-- lean: Formalism.UG.P.hecke_convolution_mem_holds -->
**Theorem 5 (Hecke functions are closed under convolution).** For every group \(G\), every commensurated subgroup \(K\le G\), and every commutative ring \(k\), the convolution of any two elements of \(\mathcal{H}(K,k)\) again belongs to \(\mathcal{H}(K,k)\).

**Proof.** Let \(f,h\in\mathcal{H}(K,k)\). By definition, both are \(K\)-bi-invariant and have finite double-coset support. Lemma 3 shows that \(f *_K h\) is \(K\)-bi-invariant. Lemma 4, using that \(K\) is commensurated, shows that \(f *_K h\) has finite double-coset support. Hence \(f *_K h\in\mathcal{H}(K,k)\). \(\square\)

<!-- lean: Formalism.UG.P.convolution_count_holds -->
**Theorem 6 (Counting formula for convolution of double-coset indicators).** Let \(G\) be a group, \(K\le G\) a commensurated subgroup, \(k\) a commutative ring, and \(u,v,g\in G\). Then
\[
(\delta_{K u K} *_K \delta_{K v K})(g)
=
\#\left\{C\in G/K:\ r_C\in K u K\ \text{and}\ r_C^{-1}g\in K v K\right\}.
\]

**Proof.** For a left coset \(C\in G/K\), the summand in the convolution is
\[
\delta_{K u K}(r_C)\,\delta_{K v K}(r_C^{-1}g).
\]
This summand equals \(1\) exactly when \(r_C\in K u K\) and \(r_C^{-1}g\in K v K\), and equals \(0\) otherwise. Therefore the convolution is the sum of \(1\) over the set
\[
\Sigma=\left\{C\in G/K:\ r_C\in K u K\ \text{and}\ r_C^{-1}g\in K v K\right\}.
\]
The set \(\Sigma\) is finite: the condition \(r_C\in K u K\) already confines \(C\) to the finite set of left cosets contained in the double coset \(K u K\), because \(K\) is commensurated. Hence the sum equals the cardinality of \(\Sigma\). \(\square\)
