---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/LogVandermondeVariationUnbounded.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results are two bounds for the change in the logarithmic Vandermonde sum \(V(u)\) when a word \(u\) is replaced by another word \(u'\) that is close to it pointwise and has the same endpoints. The central estimate is a pairwise bound (Lemma 8): each logarithmic difference \(\log(u(a)-u(b))-\log(u'(a)-u'(b))\) is controlled by a harmonic kernel \(2/((b-a-1)+1)\) plus endpoint corrections involving \(\log(1+\Delta)\). Summing over all pairs and using harmonic-sum estimates gives the global variation bound. Under the additional condition \(\log(1+\Delta)\le n+2\), the endpoint correction is absorbed and one obtains the simpler bound with constant \(8\).

**Terminology (word pairs and the logarithmic Vandermonde sum).**  
For \(N\in\mathbb N\), write \([N]=\{0,1,\dots,N-1\}\). For a function \(w:[N]\to\mathbb R\), define
\[
V(w)=\sum_{0\le a<b<N}\log(w(a)-w(b)).
\]
For \(n\in\mathbb N\), \(\Delta\in\mathbb R\), and \(u,u':[n+2]\to\mathbb R\), we call \((n,\Delta,u,u')\) a word pair if:

1. \(0<\Delta\);
2. for all \(a<b\) in \([n+2]\), one has \(u(a)-u(b)\ge1\) and \(u'(a)-u'(b)\ge1\);
3. for every \(i\in[n+2]\), one has \(|u(i)-u'(i)|\le\Delta\);
4. \(u(0)=u'(0)\) and \(u(n+1)=u'(n+1)\);
5. for every \(i,j\in[n+2]\) with \(1\le i\), \(j=i+1\), and \(j\le n\), one has
\[
u(i)-u(j)\ge3\Delta,\qquad u'(i)-u'(j)\ge3\Delta.
\]

**Terminology (harmonic sums).**  
For \(N\in\mathbb N\), set
\[
H_N=\sum_{i=0}^{N-1}\frac{1}{i+1}.
\]
For \(N=0\) this is the empty sum.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.abs_log_sub_le_of -->
**Lemma 1 (Logarithmic difference controlled by a lower bound).** Let \(p,q,r,s\in\mathbb R\) with \(0<r\), \(r\le p\), \(r\le q\), and \(|p-q|\le s\). Then
\[
|\log p-\log q|\le \frac{s}{r}.
\]

Proof. Since \(p,q>0\), apply the inequality \(\log t\le t-1\) for \(t>0\) to \(t=p/q\) and to \(t=q/p\). This gives
\[
\log p-\log q\le \frac{p-q}{q},\qquad
\log q-\log p\le \frac{q-p}{p}.
\]
From \(|p-q|\le s\) and \(r\le p,q\), both right-hand sides are at most \(s/r\). Hence both \(\log p-\log q\) and its negative are at most \(s/r\), so \(|\log p-\log q|\le s/r\). The hypothesis \(0<r\) and \(r\le p,q\) ensures all denominators are positive.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.abs_log_sub_le_log -->
**Lemma 2 (Logarithmic difference near one).** Let \(P,Q,S\in\mathbb R\) with \(1\le P\), \(1\le Q\), and \(|P-Q|\le S\). Then
\[
|\log P-\log Q|\le \log(1+S).
\]

Proof. Since \(|P-Q|\le S\), we have \(S\ge0\). From \(P-Q\le S\) and \(Q\ge1\), we get \(P/Q\le1+S/Q\le1+S\). Similarly \(Q/P\le1+S\). Both ratios are positive, so monotonicity of the logarithm gives
\[
\log P-\log Q\le \log(1+S),\qquad
\log Q-\log P\le \log(1+S).
\]
Thus \(|\log P-\log Q|\le \log(1+S)\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.gap_sum -->
**Lemma 3 (Telescoping lower bound for separated indices).** Let \(n\in\mathbb N\), \(w:[n+2]\to\mathbb R\), and \(g\in\mathbb R\). Suppose that for every \(i,j\in[n+2]\) with \(1\le i\), \(j=i+1\), and \(j\le n\), one has
\[
g\le w(i)-w(j).
\]
Then for every \(a\in[n+2]\) with \(1\le a\), every \(m\in\mathbb N\), and every \(b\in[n+2]\) with \(b=a+m\) and \(b\le n\), one has
\[
g m\le w(a)-w(b).
\]

Proof. Induct on \(m\). For \(m=0\), \(b=a\) and both sides are zero. For the step from \(m\) to \(m+1\), put \(c=a+m\). Then \(c+1=b\le n\), so the adjacent-gap hypothesis applies to \(c\) and \(b\):
\[
g\le w(c)-w(b).
\]
The induction hypothesis gives \(g m\le w(a)-w(c)\). Adding these inequalities yields \(g(m+1)\le w(a)-w(b)\). The index \(c\) lies in \([n+2]\) because \(c=a+m=b-1\le n-1\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.ind_sum_le -->
**Lemma 4 (Single indicator pair contributes at most its mass).** Let \(N\in\mathbb N\), \(a_0,b_0\in[N]\), and \(L\in\mathbb R\) with \(L\ge0\). Then
\[
\sum_{a\in[N]}\sum_{\substack{b\in[N]\\a<b}}
\begin{cases}
L,& a=a_0\text{ and }b=b_0,\\
0,&\text{otherwise}
\end{cases}
\le L.
\]

Proof. Fix \(a\). The inner sum over \(b\) with \(a<b\) contains at most one nonzero term, namely when \(a=a_0\) and \(b=b_0\). It is therefore at most \(L\) when \(a=a_0\), and it is \(0\) otherwise; nonnegativity of \(L\) is used when the relevant \(b_0\) is not admissible. Summing over \(a\), only \(a=a_0\) can contribute, so the total is at most \(L\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.inner_harm_le -->
**Lemma 5 (Harmonic bound for pairs above a fixed index).** Let \(N\in\mathbb N\) and \(c\in[N]\). Then
\[
\sum_{\substack{b\in[N]\\c<b}}\frac{1}{(b-c-1)+1}\le H_N,
\]
where \(b-c-1\) is the natural-number difference.

Proof. For \(b>c\), the map \(b\mapsto b-c-1\) is injective, and its image is contained in \(\{0,1,\dots,N-1\}\). Reindexing the left-hand sum gives a sum of nonnegative terms over a subset of \(\{0,1,\dots,N-1\}\), hence it is at most the full harmonic sum \(H_N\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.harm_le -->
**Lemma 6 (Harmonic sum bounded by logarithm).** For every \(N\ge1\),
\[
H_N=\sum_{i=0}^{N-1}\frac{1}{i+1}\le 1+\log N.
\]
For \(N=0\) the sum is empty and the assertion is trivial.

Proof. This is the standard harmonic estimate \(H_N\le1+\log N\), obtained by comparing the sum with the integral of \(1/x\) from \(1\) to \(N\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.dist_cast -->
**Lemma 7 (Arithmetic of index gaps).** Let \(N\in\mathbb N\), \(i,j\in[N]\), and \(i<j\). Then
\[
((j-i-1)+1)=j-i
\]
as real numbers, where \(j-i-1\) is the natural-number difference.

Proof. Since \(i<j\), in natural numbers we have \(j-i-1+1=j-i\). Casting this equality to \(\mathbb R\) gives the claim.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.pair_bound -->
**Lemma 8 (Pairwise logarithmic difference bound).** Let \(n\in\mathbb N\), \(\Delta\in\mathbb R\), \(u,u':[n+2]\to\mathbb R\), and suppose \((n,\Delta,u,u')\) is a word pair. For all \(a<b\) in \([n+2]\),
\[
\begin{aligned}
&\left|\log(u(a)-u(b))-\log(u'(a)-u'(b))\right|\\
&\le \frac{2}{(b-a-1)+1}
+ \left(\mathbf{1}_{a=0,\,b=1}\log(1+\Delta)
+\mathbf{1}_{a=n,\,b=n+1}\log(1+\Delta)\right),
\end{aligned}
\]
where \(\mathbf{1}_{E}\) is \(1\) when \(E\) holds and \(0\) otherwise, and \(b-a-1\) is the natural-number difference.

Proof. The following alternatives exhaust all possibilities for \(a<b\) (taking the first applicable in overlap cases).

1. \(a=0\) and \(b=n+1\). The endpoint equalities give \(u(a)-u(b)=u'(a)-u'(b)\), so the left-hand side is \(0\). The right-hand side is nonnegative because \(\Delta>0\) implies \(\log(1+\Delta)\ge0\).

2. \(a=0\) and \(b=1\). The word-pair condition gives \(u(0)-u(1)\ge1\) and \(u'(0)-u'(1)\ge1\). Also \(u(0)=u'(0)\), so
\[
|(u(0)-u(1))-(u'(0)-u'(1))|=|u(1)-u'(1)|\le\Delta.
\]
By Lemma 2, the logarithmic difference is at most \(\log(1+\Delta)\). The harmonic term is \(2/((1-0-1)+1)=2\), and the right-hand side contains the first indicator term \(\log(1+\Delta)\) (and possibly another nonnegative indicator term). Hence the bound holds.

3. \(a=n\) and \(b=n+1\). Similarly, \(u(n+1)=u'(n+1)\), so
\[
|(u(n)-u(n+1))-(u'(n)-u'(n+1))|=|u(n)-u'(n)|\le\Delta.
\]
Lemma 2 gives a logarithmic difference at most \(\log(1+\Delta)\). The harmonic term is \(2\), and the second indicator term is present. Done.

4. \(a=0\) and \(2\le b\le n\). Apply Lemma 3 to \(u\) and \(u'\) starting at index \(1\), with \(m=b-1\) and \(g=3\Delta\). The internal-gap condition gives
\[
u(1)-u(b)\ge3\Delta(b-1),\qquad u'(1)-u'(b)\ge3\Delta(b-1).
\]
Since \(u(0)-u(1)\ge1\) and \(u'(0)-u'(1)\ge1\), we get
\[
u(0)-u(b)\ge3\Delta(b-1),\qquad u'(0)-u'(b)\ge3\Delta(b-1).
\]
Also \(u(0)=u'(0)\), so
\[
|(u(0)-u(b))-(u'(0)-u'(b))|=|u(b)-u'(b)|\le\Delta.
\]
Apply Lemma 1 with lower bound \(3\Delta(b-1)>0\) and error \(\Delta\). The logarithmic difference is at most
\[
\frac{\Delta}{3\Delta(b-1)}=\frac{1}{3(b-1)}\le\frac{2}{b}
\]
because \(b\ge2\). The harmonic term is \(2/((b-0-1)+1)=2/b\), and the indicator terms vanish.

5. \(1\le a\le n-1\) and \(b=n+1\). Apply Lemma 3 to \(u\) and \(u'\) starting at \(a\), with \(m=n-a\) and \(g=3\Delta\). The internal-gap condition gives
\[
u(a)-u(n)\ge3\Delta(n-a),\qquad u'(a)-u'(n)\ge3\Delta(n-a).
\]
Adding \(u(n)-u(n+1)\ge1\) and \(u'(n)-u'(n+1)\ge1\), we obtain
\[
u(a)-u(n+1)\ge3\Delta(n-a),\qquad u'(a)-u'(n+1)\ge3\Delta(n-a).
\]
Since \(u(n+1)=u'(n+1)\),
\[
|(u(a)-u(n+1))-(u'(a)-u'(n+1))|=|u(a)-u'(a)|\le\Delta.
\]
Lemma 1 with lower bound \(3\Delta(n-a)>0\) and error \(\Delta\) gives a logarithmic difference at most
\[
\frac{\Delta}{3\Delta(n-a)}=\frac{1}{3(n-a)}\le\frac{2}{n+1-a}.
\]
The harmonic term is \(2/((n+1-a-1)+1)=2/(n+1-a)\), and the indicators vanish.

6. \(1\le a\) and \(b\le n\). Apply Lemma 3 to \(u\) and \(u'\) starting at \(a\), with \(m=b-a\) and \(g=3\Delta\). Then
\[
u(a)-u(b)\ge3\Delta(b-a),\qquad u'(a)-u'(b)\ge3\Delta(b-a).
\]
The closeness condition at both endpoints gives
\[
|(u(a)-u(b))-(u'(a)-u'(b))|
\le |u(a)-u'(a)|+|u(b)-u'(b)|\le2\Delta.
\]
Lemma 1 with lower bound \(3\Delta(b-a)>0\) and error \(2\Delta\) gives a logarithmic difference at most
\[
\frac{2\Delta}{3\Delta(b-a)}=\frac{2}{3(b-a)}\le\frac{2}{b-a}.
\]
The harmonic term is \(2/((b-a-1)+1)=2/(b-a)\), and the indicators vanish.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.harm_double -->
**Lemma 9 (Double harmonic sum bound).** For every \(N\in\mathbb N\),
\[
\sum_{c\in[N]}\sum_{\substack{d\in[N]\\c<d}}\frac{2}{(d-c-1)+1}
\le 2N(1+\log N),
\]
where \(d-c-1\) is the natural-number difference.

Proof. For fixed \(c\), Lemma 5 gives
\[
\sum_{d>c}\frac{2}{(d-c-1)+1}
=2\sum_{d>c}\frac{1}{(d-c-1)+1}
\le 2H_N.
\]
By Lemma 6, \(H_N\le1+\log N\). Summing over the \(N\) choices of \(c\) yields \(2N(1+\log N)\). For \(N=0\) the sum is empty and the inequality is trivial.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.variation_exponent_bound -->
**Theorem 10 (Uniform bound for logarithmic Vandermonde variation).** For every \(n\in\mathbb N\), \(\Delta\in\mathbb R\), and \(u,u':[n+2]\to\mathbb R\), if \((n,\Delta,u,u')\) is a word pair, then
\[
|V(u)-V(u')|
\le 6(n+2)(1+\log(n+2))+2\log(1+\Delta).
\]

Proof. Write \(N=n+2\). By linearity of finite sums,
\[
V(u)-V(u')=\sum_{a<b}\bigl(\log(u(a)-u(b))-\log(u'(a)-u'(b))\bigr).
\]
The triangle inequality and Lemma 8 give
\[
\begin{aligned}
|V(u)-V(u')|
&\le \sum_{a<b}\frac{2}{(b-a-1)+1}\\
&\quad+\sum_{a<b}\mathbf{1}_{a=0,b=1}\log(1+\Delta)
+\sum_{a<b}\mathbf{1}_{a=n,b=n+1}\log(1+\Delta).
\end{aligned}
\]
By Lemma 9 with \(N=n+2\), the first sum is at most \(2(n+2)(1+\log(n+2))\). Since \(\Delta>0\), the number \(L=\log(1+\Delta)\) is nonnegative. Lemma 4 shows that each indicator double sum is at most \(L\). Hence
\[
|V(u)-V(u')|
\le 2(n+2)(1+\log(n+2))+2\log(1+\Delta).
\]
Because \((n+2)(1+\log(n+2))\ge0\), this is at most the stated bound with coefficient \(6\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.variation_in_context -->
**Theorem 11 (Variation bound under a logarithmic size condition).** For every \(n\in\mathbb N\), \(\Delta\in\mathbb R\), and \(u,u':[n+2]\to\mathbb R\), if \((n,\Delta,u,u')\) is a word pair and
\[
\log(1+\Delta)\le n+2,
\]
then
\[
|V(u)-V(u')|\le 8(n+2)(1+\log(n+2)).
\]

Proof. By Theorem 10,
\[
|V(u)-V(u')|
\le 6(n+2)(1+\log(n+2))+2\log(1+\Delta).
\]
The hypothesis gives \(2\log(1+\Delta)\le2(n+2)\). Since \(n+2\ge2\), we have \(\log(n+2)\ge0\), hence
\[
2(n+2)\le2(n+2)(1+\log(n+2)).
\]
Therefore
\[
|V(u)-V(u')|
\le 6(n+2)(1+\log(n+2))+2(n+2)(1+\log(n+2))
=8(n+2)(1+\log(n+2)).
\]
This completes the proof.
