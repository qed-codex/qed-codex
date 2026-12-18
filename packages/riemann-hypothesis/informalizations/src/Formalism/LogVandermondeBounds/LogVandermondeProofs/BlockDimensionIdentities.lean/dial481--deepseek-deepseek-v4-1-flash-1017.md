---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/BlockDimensionIdentities.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Below we establish the elementary combinatorial and algebraic identities needed for a logarithmic Vandermonde variation bound. The main items are a count of ordered pairs, a family of block-dimension identities, a factorial-product splitting identity, a Vandermonde product factorization after appending a negated block, Euler-product bounds, and the order properties of the two block inclusions.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.two_mul_card_lt_pairs -->
**Theorem 1 (Counting ordered pairs).** For every natural number \(n\),
\[
2\cdot \#\{(p,q):0\le p,q<n,\ p<q\}=n(n-1),
\]
where \(\#\) denotes cardinality.

**Proof.** For each \(q=0,\dots,n-1\), there are exactly \(q\) choices of \(p<q\). Hence the cardinality is \(\sum_{q=0}^{n-1}q=n(n-1)/2\). Multiplying by \(2\) gives the claim.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.blockDimensionIdentities -->
**Theorem 2 (Block dimension identities).** Let \(k,m,s,r\) be natural numbers with \(m\ge2\), \(m\) even, \(s=m/2-1\), and \(r=k+1+2s\). Define a block map \(\beta\) on natural numbers by
\[
\beta(i)=
\begin{cases}
i, & i<s,\\
s, & s\le i<s+k+1,\\
i-k, & i\ge s+k+1,
\end{cases}
\]
and set
\[
D=\#\{(p,q):0\le p,q<r,\ p<q,\ \beta(p)\ne \beta(q)\}.
\]
Then the following identities hold in \(\mathbb{Z}\), with all natural numbers identified with their images:
\[
\begin{aligned}
r&=k+m-1,\\
2D&=r^2-(k+1)^2-2s,\\
2(r^2-D)-k(k-1)&=r^2+3k+1+2s,\\
2k^2-k(k-1)&=k(k+1),\\
(r^2+3k+1+2s)-k(k+1)&=m(2k+m-1).
\end{aligned}
\]

**Proof.** From \(m\ge2\), \(m\) even, and \(s=m/2-1\), we get \(m=2s+2\). Together with \(r=k+1+2s\), this gives the first identity:
\[
r=k+1+2s=k+(2s+2)-1=k+m-1.
\]

For the second identity, count the ordered pairs \(p<q\) in \(\{0,\dots,r-1\}\). By Theorem 1, their total number is \(r(r-1)/2\). The map \(\beta\) is injective on the first block \(\{0,\dots,s-1\}\) and on the last block \(\{s+k+1,\dots,r-1\}\), while it is constant equal to \(s\) on the middle block \(\{s,\dots,s+k\}\). These three sets of values are disjoint. Therefore the pairs \(p<q\) with \(\beta(p)=\beta(q)\) are exactly the pairs with both entries in the middle block. The middle block has \(k+1\) elements, so there are \(k(k+1)/2\) such pairs. Hence
\[
D=\frac{r(r-1)}2-\frac{k(k+1)}2,
\]
or
\[
2D=r(r-1)-k(k+1).
\]
Using \(r=k+1+2s\), a direct expansion gives
\[
2D=r^2-(k+1)^2-2s.
\]

The third identity follows from the second and \(r=k+1+2s\):
\[
2(r^2-D)-k(k-1)=r^2+3k+1+2s.
\]
The fourth identity is the elementary algebraic identity
\[
2k^2-k(k-1)=k(k+1).
\]
Finally, substituting \(r=k+1+2s\) and \(m=2s+2\) into the left side of the fifth identity gives
\[
(r^2+3k+1+2s)-k(k+1)=m(2k+m-1).
\]
This proves all five identities.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.prodFactorialShift -->
**Theorem 3 (Splitting a product of factorials).** For natural numbers \(k\le r\),
\[
\left(\prod_{M=k+1}^{r}(M-1)!\right)
\left(\prod_{i=0}^{k-1}i!\right)
=
\prod_{i=0}^{r-1}i!.
\]

**Proof.** Induct on \(r\ge k\). For \(r=k\), the first product is empty and both sides equal \(\prod_{i=0}^{k-1}i!\). In the induction step from \(r\) to \(r+1\), the first product gains the factor \(r!\), while the right-hand product also gains the factor \(r!\); the second product on the left is unchanged. Thus the identity is preserved.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandermondeAppendNeg -->
**Theorem 4 (Vandermonde product after appending a negated block).** Let \(R\) be a commutative ring, let \(a,m\) be natural numbers, and let \(v:\{0,\dots,a-1\}\to R\) and \(b:\{0,\dots,m-1\}\to R\). Define \(w:\{0,\dots,a+m-1\}\to R\) by
\[
w(t)=
\begin{cases}
v(t), & 0\le t<a,\\
-b(t-a), & a\le t<a+m.
\end{cases}
\]
Then
\[
\prod_{0\le p<q<a+m}(w(p)-w(q))
=
\left(\prod_{0\le i<j<a}(v(i)-v(j))\right)
\left(\prod_{0\le r<s<m}(b(s)-b(r))\right)
\left(\prod_{i=0}^{a-1}\prod_{j=0}^{m-1}(v(i)+b(j))\right).
\]

**Proof.** Partition the index set \(\{0,\dots,a+m-1\}\) into the first block \(0\le t<a\) and the second block \(a\le t<a+m\). For pairs both in the first block, \(w(i)-w(j)=v(i)-v(j)\). For pairs both in the second block, writing \(i=a+r\) and \(j=a+s\) with \(r<s\), we have
\[
w(i)-w(j)=(-b(r))-(-b(s))=b(s)-b(r).
\]
For a pair with the first index in the first block and the second index in the second block, we have
\[
w(i)-w(a+j)=v(i)-(-b(j))=v(i)+b(j).
\]
Because the product is ordered by \(p<q\), there are no pairs with the first index in the second block and the second index in the first block. Multiplying over the three types of pairs and using commutativity of \(R\) to rearrange the factors gives the stated factorization.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.eulerProductBounds -->
**Theorem 5 (Euler-product bounds).** Let \(q\ge3\) be a real number and let \(n\) be a natural number. Then
\[
\frac12
\le
\prod_{i=0}^{n-1}\left(1-\left(\frac1{q}\right)^{i+1}\right)
\le 1.
\]

**Proof.** Put \(x=1/q\). Since \(q\ge3\), we have \(0<x\le1/3\) and \(x\le1\). Let
\[
P_t=\prod_{i=0}^{t-1}\left(1-x^{i+1}\right)
\]
for \(t\ge0\). Each factor \(1-x^{i+1}\) lies in \([0,1]\), so \(P_t\le1\) and \(P_t\ge0\).

For the lower bound, we first prove by induction on \(t\) that
\[
1-2x+x^{t+1}\le(1-x)P_t.
\]
The base case \(t=0\) is an equality. In the induction step, set \(y=x^{t+1}\). Since \(0\le y\le x\le1\), multiplying the induction hypothesis by \(1-y\ge0\) and using \(y^2\le xy\) gives the inequality for \(t+1\).

Now suppose, for contradiction, that \(P_n<1/2\). Since \(1-x>0\),
\[
(1-x)P_n<\frac{1-x}{2}.
\]
Combining this with the induction inequality gives
\[
1-2x+x^{n+1}<\frac{1-x}{2}.
\]
Equivalently,
\[
1-3x+2x^{n+1}<0.
\]
But \(1-3x\ge0\) because \(x\le1/3\), and \(2x^{n+1}>0\) because \(x>0\). This is a contradiction. Hence \(P_n\ge1/2\), completing the proof.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.castAdd_lt_castAdd_iff' -->
**Lemma 6 (First-block inclusion preserves order).** Let \(a,m\) be natural numbers and let \(i,j\in\{0,\dots,a-1\}\). Regard both \(i\) and \(j\) as elements of the longer block \(\{0,\dots,a+m-1\}\) by the first-block inclusion \(t\mapsto t\). Then
\[
i<j
\quad\text{in the longer block}
\iff
i<j
\quad\text{in the original block}.
\]

**Proof.** The first-block inclusion does not change the underlying natural-number value, so the two inequalities are literally the same comparison.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.castAdd_lt_natAdd' -->
**Lemma 7 (First-block elements precede second-block elements).** Let \(a,m\) be natural numbers, let \(i\in\{0,\dots,a-1\}\), and let \(j\in\{0,\dots,m-1\}\). Under the first-block inclusion \(i\mapsto i\) and the second-block inclusion \(j\mapsto a+j\), one always has
\[
i<a+j.
\]

**Proof.** Since \(i<a\) and \(a\le a+j\), the inequality \(i<a+j\) follows immediately.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.natAdd_lt_natAdd_iff' -->
**Lemma 8 (Second-block inclusion preserves order).** Let \(a,m\) be natural numbers and let \(i,j\in\{0,\dots,m-1\}\). Under the second-block inclusion \(t\mapsto a+t\),
\[
a+i<a+j
\iff
i<j.
\]

**Proof.** Adding the same natural number \(a\) to both sides preserves and reflects the strict order.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.not_natAdd_lt_castAdd' -->
**Lemma 9 (Second-block elements do not precede first-block elements).** Let \(a,m\) be natural numbers, let \(i\in\{0,\dots,m-1\}\), and let \(j\in\{0,\dots,a-1\}\). Under the second-block inclusion \(i\mapsto a+i\) and the first-block inclusion \(j\mapsto j\), one has
\[
\neg\,(a+i<j).
\]

**Proof.** Since \(j<a\) and \(a\le a+i\), we have \(j<a+i\). Hence \(a+i<j\) is impossible.
