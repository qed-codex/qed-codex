---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ShiftedGeneratorEqIteSmulAdd.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the quadratic relation for shifted generators of a matrix \(E\) satisfying the general linear commutation relation, and applies it to prove that the quantum minors of \(E\) are alternating in the column variables. The main result is Theorem 4: for every permutation \(\tau\), the quantum minor changes by \(\operatorname{sgn}_A(\tau)\) when the columns are permuted by \(\tau\). The proof reduces the general permutation to adjacent transpositions; the adjacent case is obtained by summing a four-term product identity, which follows from the quadratic relation for shifted generators.

Throughout, \(A\) denotes a ring with unit \(1_A\). For \(n\ge 0\), write \([n]=\{0,\ldots,n-1\}\). For \(t\ge 0\), let \(S_t\) be the symmetric group on \([t]\). For \(\sigma\in S_t\), let \(\operatorname{sgn}(\sigma)\in\{-1,1\}\) be its integer sign, and let \(\operatorname{sgn}_A(\sigma)\in A\) be the image of \(\operatorname{sgn}(\sigma)\) under the canonical ring homomorphism \(\mathbb Z\to A\). When \(A\) is equipped with a \(\mathbb C\)-algebra structure, let \(\iota:\mathbb C\to A\) be the algebra map and write \(z\star X\) for the scalar multiplication of \(X\in A\) by \(z\in\mathbb C\). In that case \(\iota(z)=z\star 1_A\). Natural numbers are identified with their images in \(\mathbb C\) whenever they occur in expressions such as \(u-k\).

For \(n\ge 0\) and an \(n\times n\) matrix \(E=(E_{ij})\) with entries in \(A\), we say that \(E\) satisfies the *general linear commutation relation* if
\[
E_{ij}E_{kl}-E_{kl}E_{ij}
=
(\text{if }j=k\text{ then }E_{il}\text{ else }0)
-
(\text{if }l=i\text{ then }E_{kj}\text{ else }0)
\]
for all \(i,j,k,l\in[n]\).

When \(A\) is a \(\mathbb C\)-algebra, define the shifted generator by
\[
T_E(z;i,j)=
(\text{if }i=j\text{ then }\iota(z)\text{ else }0)+E_{ij},
\qquad z\in\mathbb C,\ i,j\in[n].
\]

<!-- lean: Formalism.REAL.shiftedGenerator_eq_ite_smul_add -->
**Lemma 1 (Scalar form of the shifted generator).** Assume \(A\) is a \(\mathbb C\)-algebra. For every \(z\in\mathbb C\) and \(i,j\in[n]\),
\[
T_E(z;i,j)=
(\text{if }i=j\text{ then }z\text{ else }0)\star 1_A+E_{ij}.
\]

*Proof.* By the definition of \(T_E\) and the identity \(\iota(z)=z\star 1_A\). \(\square\)

<!-- lean: Formalism.REAL.ite_zero_eq_mul_ite -->
**Lemma 2 (Indicator scalar factorization).** For any proposition \(P\) and \(z\in\mathbb C\),
\[
(\text{if }P\text{ then }z\text{ else }0)
=
z\,(\text{if }P\text{ then }1_{\mathbb C}\text{ else }0).
\]

*Proof.* If \(P\) holds, both sides equal \(z\); if \(P\) fails, both sides equal \(0\). \(\square\)

<!-- lean: Formalism.REAL.ite_zero_eq_ite_smul -->
**Lemma 3 (Indicator algebra factorization).** Assume \(A\) is a \(\mathbb C\)-algebra. For any proposition \(P\) and \(X\in A\),
\[
(\text{if }P\text{ then }X\text{ else }0)
=
(\text{if }P\text{ then }1_{\mathbb C}\text{ else }0)\star X.
\]

*Proof.* If \(P\) holds, both sides equal \(X\); if \(P\) fails, both sides equal \(0\). \(\square\)

<!-- lean: Formalism.REAL.shiftedGenerator_quadratic -->
**Lemma 4 (Quadratic relation for shifted generators).** Assume \(A\) is a \(\mathbb C\)-algebra and \(E\) satisfies the general linear commutation relation. Let \(x,y\in\mathbb C\) satisfy \(x-y=1\). Then for all \(p,q,c,d\in[n]\),
\[
\begin{aligned}
&T_E(x;p,c)T_E(y;q,d)-T_E(x;q,c)T_E(y;p,d)\\
&\qquad +T_E(x;p,d)T_E(y;q,c)-T_E(x;q,d)T_E(y;p,c)=0.
\end{aligned}
\]

*Proof.* Expand each shifted generator using Lemma 1 as \(T_E(z;i,j)=(z\delta_{ij})\star 1_A+E_{ij}\), where \(\delta_{ij}\) is the Kronecker delta. The scalar terms cancel identically without using \(x-y=1\). The terms linear in \(E\) collect to \((x-y)\star(\delta_{pc}E_{qd}-\delta_{qd}E_{pc}-\delta_{qc}E_{pd}+\delta_{pd}E_{qc})\). The quadratic terms pair into commutators \((E_{pc}E_{qd}-E_{qd}E_{pc})+(E_{pd}E_{qc}-E_{qc}E_{pd})\), which by the general linear commutation relation simplify to \(\delta_{qc}E_{pd}-\delta_{pd}E_{qc}+\delta_{qd}E_{pc}-\delta_{pc}E_{qd}\). Because \(x-y=1\), this cancels the linear part exactly. No commutativity of \(A\) is assumed; the displayed products are kept in their given order. \(\square\)

<!-- lean: Formalism.REAL.prod_ofFn_split_pair -->
**Lemma 5 (Splitting a product around a pair).** Let \(M\) be a monoid, let \(t\ge 0\), and let \(f:[t]\to M\). If \(i+1<t\), then
\[
\prod_{k=0}^{t-1}f(k)
=
\left(\prod_{k=0}^{i-1}f(k)\right)
\bigl(f(i)f(i+1)\bigr)
\left(\prod_{k=i+2}^{t-1}f(k)\right).
\]

*Proof.* Split the finite sequence at the two positions \(i\) and \(i+1\). \(\square\)

<!-- lean: Formalism.REAL.take_ofFn_congr -->
**Lemma 6 (Initial segments depend only on initial values).** Let \(\alpha\) be any type, let \(t\ge 0\), let \(f,g:[t]\to\alpha\), and let \(i\ge 0\). If \(f(k)=g(k)\) for every \(k\in[t]\) with \(k<i\), then the initial segment of length \(i\) of the list \((f(0),\ldots,f(t-1))\) equals the initial segment of length \(i\) of the list \((g(0),\ldots,g(t-1))\).

*Proof.* Compare the entries of the two truncated sequences; the hypothesis applies exactly to the retained positions. \(\square\)

<!-- lean: Formalism.REAL.drop_ofFn_congr -->
**Lemma 7 (Tails depend only on tail values).** Let \(\alpha\) be any type, let \(t\ge 0\), let \(f,g:[t]\to\alpha\), and let \(i\ge 0\). If \(f(k)=g(k)\) for every \(k\in[t]\) with \(i\le k\), then the tail starting at position \(i\) of the list \((f(0),\ldots,f(t-1))\) equals the tail starting at position \(i\) of the list \((g(0),\ldots,g(t-1))\).

*Proof.* Compare the entries of the two dropped sequences; the hypothesis applies exactly to the retained positions. \(\square\)

<!-- lean: Formalism.REAL.sandwich_alternating_sum -->
**Lemma 8 (Sandwiching an alternating sum).** For any \(L,R,a_1,a_2,a_3,a_4\in A\),
\[
L a_1 R-L a_2 R+L a_3 R-L a_4 R
=
L(a_1-a_2+a_3-a_4)R.
\]

*Proof.* Expand by distributivity. \(\square\)

<!-- lean: Formalism.REAL.prod_ofFn_alternating_sum -->
**Lemma 9 (Alternating product sum from a local cancellation).** Let \(f_1,f_2,f_3,f_4:[t]\to A\), and let \(i+1<t\). Assume that \(f_2,f_3,f_4\) agree with \(f_1\) at every index \(k\in[t]\) with \(k\ne i\) and \(k\ne i+1\). If
\[
f_1(i)f_1(i+1)-f_2(i)f_2(i+1)+f_3(i)f_3(i+1)-f_4(i)f_4(i+1)=0,
\]
then
\[
\prod_{k=0}^{t-1}f_1(k)-\prod_{k=0}^{t-1}f_2(k)
+\prod_{k=0}^{t-1}f_3(k)-\prod_{k=0}^{t-1}f_4(k)=0.
\]

*Proof.* Split each of the four products around the pair \(i,i+1\) using Lemma 5. The agreement hypotheses show that the factors before \(i\) and after \(i+1\) are the same for all four products. Lemma 8 factors these common outer terms out, and the remaining two-factor alternating sum vanishes by the assumed local cancellation. \(\square\)

<!-- lean: Formalism.REAL.exchangeTwo_self_eq_one -->
**Definition 1 (Quantum minor term).** Assume \(A\) is a \(\mathbb C\)-algebra. For \(E\), maps \(a,b:[t]\to[n]\), \(u\in\mathbb C\), and \(\sigma\in S_t\), set
\[
M_E(a,b,u,\sigma)=\prod_{k=0}^{t-1}T_E(u-k;a(\sigma(k)),b(k)).
\]

For \(a,b:[t]\to[n]\) and \(u\in\mathbb C\), the quantum minor is
\[
Q_E(a,b,u)=\sum_{\sigma\in S_t}\operatorname{sgn}_A(\sigma)M_E(a,b,u,\sigma).
\]

<!-- lean: Formalism.REAL.quantumMinor_eq_sum_term -->
**Theorem 1 (Permutation expansion of the quantum minor).** Assume \(A\) is a \(\mathbb C\)-algebra. For all \(E\), \(a,b:[t]\to[n]\), and \(u\in\mathbb C\),
\[
Q_E(a,b,u)
=
\sum_{\sigma\in S_t}\operatorname{sgn}_A(\sigma)M_E(a,b,u,\sigma).
\]

*Proof.* This is the defining formula for \(Q_E\) together with Definition 1. \(\square\)

<!-- lean: Formalism.REAL.quantumMinorTerm_adjacent_swap -->
**Theorem 2 (Adjacent column swap identity for terms).** Assume \(A\) is a \(\mathbb C\)-algebra and \(E\) satisfies the general linear commutation relation. Let \(m\ge 0\), let \(a,b:[m+1]\to[n]\), let \(r\in[m]\), let \(u\in\mathbb C\), and let \(\sigma\in S_{m+1}\). Let \(s_r\in S_{m+1}\) be the adjacent transposition of \(r\) and \(r+1\). Then
\[
\begin{aligned}
&M_E(a,b,u,\sigma)-M_E(a,b,u,\sigma\circ s_r)\\
&\qquad +M_E(a,b\circ s_r,u,\sigma)-M_E(a,b\circ s_r,u,\sigma\circ s_r)=0.
\end{aligned}
\]
Here \(\sigma\circ s_r\) means \(k\mapsto\sigma(s_r(k))\), and \(b\circ s_r\) means \(k\mapsto b(s_r(k))\).

*Proof.* Apply Lemma 9 to the four products defining the four terms. Outside the two positions \(r,r+1\), the transposition \(s_r\) fixes the index, so the corresponding factors agree. At the two positions \(r,r+1\), the local alternating sum is exactly the left-hand side of Lemma 4 with
\[
p=a(\sigma(r)),\quad q=a(\sigma(r+1)),\quad c=b(r),\quad d=b(r+1),
\]
and with \(x=u-r\), \(y=u-(r+1)\). Since \(x-y=1\), Lemma 4 gives the required local cancellation. The general linear commutation relation for \(E\) is used through Lemma 4. \(\square\)

<!-- lean: Formalism.REAL.eq_zero_of_add_self_eq_zero -->
**Lemma 10 (A self-opposite element is zero).** Assume \(A\) is a \(\mathbb C\)-algebra. If \(X\in A\) satisfies \(X+X=0\), then \(X=0\).

*Proof.* Since \(2\neq 0\) in \(\mathbb C\), we have \(2^{-1}\cdot 2=1\). Therefore
\[
X=(2^{-1}\cdot 2)\star X
=2^{-1}\star(2\star X)
=2^{-1}\star(X+X)
=2^{-1}\star 0
=0.
\]
Here \(2\star X=X+X\). \(\square\)

<!-- lean: Formalism.REAL.quantumMinor_adjacent_col_swap -->
**Theorem 3 (Adjacent column swap changes sign).** Assume \(A\) is a \(\mathbb C\)-algebra and \(E\) satisfies the general linear commutation relation. Let \(a,b:[m+1]\to[n]\), let \(r\in[m]\), and let \(u\in\mathbb C\). Let \(s_r\in S_{m+1}\) be the adjacent transposition of \(r\) and \(r+1\). Then
\[
Q_E(a,b\circ s_r,u)=-Q_E(a,b,u).
\]

*Proof.* Sum the identity of Theorem 2 over all \(\sigma\in S_{m+1}\) with weights \(\operatorname{sgn}_A(\sigma)\). For the two sums involving \(\sigma\circ s_r\), reindex by \(\sigma\mapsto\sigma\circ s_r\). Since \(s_r\circ s_r=1\), this is a bijection of \(S_{m+1}\). For each \(\sigma\),
\[
\operatorname{sgn}(\sigma\circ s_r)
=
\operatorname{sgn}(\sigma)\operatorname{sgn}(s_r)
=
-\operatorname{sgn}(\sigma),
\]
so these reindexed sums are the negatives of the corresponding quantum minors. Hence the summed identity becomes
\[
(Q_E(a,b,u)+Q_E(a,b\circ s_r,u))
+
(Q_E(a,b,u)+Q_E(a,b\circ s_r,u))=0.
\]
Lemma 10 then gives \(Q_E(a,b,u)+Q_E(a,b\circ s_r,u)=0\), which is the desired identity. The general linear commutation relation for \(E\) is used through Theorem 2. \(\square\)

<!-- lean: Formalism.REAL.quantumMinorColSkew_holds -->
**Theorem 4 (Quantum minors are alternating in columns).** For every \(\mathbb C\)-algebra \(A\), every \(n,t\ge 0\), every \(E:[n]\times[n]\to A\) satisfying the general linear commutation relation, every \(a,b:[t]\to[n]\), every \(\tau\in S_t\), and every \(u\in\mathbb C\),
\[
Q_E(a,b\circ\tau,u)=\operatorname{sgn}_A(\tau)Q_E(a,b,u).
\]
Here \(b\circ\tau\) means \(k\mapsto b(\tau(k))\).

*Proof.* If \(t=0\), the symmetric group \(S_0\) is trivial and \(b\circ\tau=b\); also \(\operatorname{sgn}_A(\tau)=1\), so both sides are equal. For \(t=m+1\), the adjacent transpositions \(s_r\), \(0\le r<m\), generate \(S_{m+1}\). Prove the claim by induction on a word expressing \(\tau\) as a composition of adjacent transpositions. The identity permutation is immediate. If the claim holds for \(\upsilon\in S_{m+1}\) and \(\tau=\upsilon\circ s_r\), then
\[
\begin{aligned}
Q_E(a,b\circ\tau,u)
&=
Q_E(a,(b\circ\upsilon)\circ s_r,u)\\
&=
-Q_E(a,b\circ\upsilon,u)\\
&=
-\operatorname{sgn}_A(\upsilon)Q_E(a,b,u)\\
&=
\operatorname{sgn}_A(\upsilon\circ s_r)Q_E(a,b,u),
\end{aligned}
\]
where the adjacent case is Theorem 3 and the sign identity is
\[
\operatorname{sgn}_A(\upsilon\circ s_r)
=
\operatorname{sgn}_A(\upsilon)\operatorname{sgn}_A(s_r)
=
-\operatorname{sgn}_A(\upsilon).
\]
The general linear commutation relation for \(E\) is used through Theorem 3. \(\square\)
