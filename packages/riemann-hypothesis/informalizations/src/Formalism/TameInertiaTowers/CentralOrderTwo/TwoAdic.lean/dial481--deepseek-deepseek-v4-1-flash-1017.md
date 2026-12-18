---
module: "src/Formalism/TameInertiaTowers/CentralOrderTwo/TwoAdic.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two main results. First, for an odd integer \(x\) with \(x^2\ne1\) and every positive integer \(u\), it gives the exact \(2\)-adic valuation of \(x^u-1\), with separate formulas according as \(u\) is even or odd, together with a logarithmic upper bound. Second, it computes the multiplicative order of \(x\) modulo \(2^M\) as a power of \(2\) determined by \(M\) and \(\nu_2(x^2-1)\). The central idea is to translate the congruence \(x^u\equiv1\pmod{2^N}\) into the inequality \(N\le\nu_2(x^u-1)\), then apply the valuation formula to the special exponents \(u=2^j\).

For a nonzero integer \(r\), let \(\nu_2(r)\) be the largest nonnegative integer \(k\) such that \(2^k\mid r\). For a positive natural number \(q\), the same notation \(\nu_2(q)\) denotes the largest \(k\) with \(2^k\mid q\). For a nonzero integer \(z\), let \(\operatorname{mult}_2(z)\in\mathbb N\cup\{\infty\}\) be the supremum of all \(k\) such that \(2^k\mid z\). We write \(\lfloor\log_2 u\rfloor\) for the greatest integer \(k\) with \(2^k\le u\). For a natural number \(M\) and an odd integer \(y\), let \(\operatorname{ord}_{2^M}(y)\) denote the multiplicative order of the residue class of \(y\) modulo \(2^M\); since \(y\) is odd, this residue class is a unit.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.vEq -->
**Lemma 1 (The integer valuation is the multiplicity).** If \(z\) is a nonzero integer, then \(\nu_2(z)\), viewed as an extended natural number, equals \(\operatorname{mult}_2(z)\).

**Proof.** This is the standard identification of the \(2\)-adic valuation on \(\mathbb Z\) with the multiplicity of \(2\) in \(z\). The hypothesis \(z\ne0\) ensures that the multiplicity is finite and that both sides are defined. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.vNat -->
**Lemma 2 (The natural valuation is the multiplicity).** If \(q\) is a nonzero natural number, then \(\nu_2(q)\), viewed as an extended natural number, equals the multiplicity of \(2\) in \(q\) regarded as an integer.

**Proof.** This is the natural-number case of the same identification. The hypothesis \(q\ne0\) ensures that the multiplicity is finite. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.pow_sub_one_ne -->
**Lemma 3 (Powers do not equal one).** Let \(w\) be an integer with \(w^2\ne1\), and let \(r\) be a positive natural number. Then \(w^r-1\ne0\).

**Proof.** If \(w^r-1=0\), then \(w^r=1\). Taking absolute values gives \(|w|^r=1\). Since \(r>0\) and \(|w|\ge0\), this forces \(|w|=1\), hence \(w^2=1\), contradicting the hypothesis. Thus \(w^r\ne1\). \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.geom_odd -->
**Lemma 4 (Parity of a geometric sum).** Let \(b\) be an odd integer and let \(h\) be a natural number. Define \(S_h=\sum_{i=0}^{h-1}b^i\), with \(S_0=0\). Then \(S_h\) is odd if and only if \(h\) is odd.

**Proof.** Induct on \(h\). The base case \(S_0=0\) is even, matching the evenness of \(0\). For the induction step, \(S_{h+1}=S_h+b^h\). Since \(b\) is odd, every power \(b^h\) is odd, so adding \(b^h\) flips parity. Thus \(S_{h+1}\) is odd exactly when \(S_h\) is even, which by the induction hypothesis is exactly when \(h\) is even, equivalently when \(h+1\) is odd. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.sq_split -->
**Lemma 5 (Valuation of a difference of squares).** If \(c\) is an integer with \(c^2\ne1\), then
\[
\nu_2(c^2-1)=\nu_2(c-1)+\nu_2(c+1).
\]

**Proof.** Since \(c^2\ne1\), we have \(c\ne1\) and \(c\ne-1\), so both \(c-1\) and \(c+1\) are nonzero. The identity \(c^2-1=(c-1)(c+1)\) and additivity of \(\nu_2\) on products of nonzero integers give the result. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.val_even -->
**Lemma 6 (Even-exponent valuation formula).** Let \(d\) be an odd integer with \(d^2\ne1\), and let \(s\) be a positive even natural number. Then
\[
\nu_2(d^s-1)+1=\nu_2(d^2-1)+\nu_2(s).
\]

**Proof.** We use the standard two-adic lifting formula: for an odd integer \(d\) with \(d^2\ne1\) and a positive even integer \(s\),
\[
\nu_2(d^s-1)=\nu_2(d-1)+\nu_2(d+1)+\nu_2(s)-1.
\]
The hypotheses that \(d\) is odd and \(s\) is positive and even are exactly those needed for this formula; the condition \(d^2\ne1\) ensures the displayed valuations are finite and the factors are nonzero. By Lemma 5, \(\nu_2(d^2-1)=\nu_2(d-1)+\nu_2(d+1)\). Substituting and rearranging gives the claimed identity. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.val_odd -->
**Lemma 7 (Odd-exponent valuation formula).** Let \(f\) be an odd integer with \(f^2\ne1\), and let \(t\) be an odd natural number. Then
\[
\nu_2(f^t-1)=\nu_2(f-1).
\]

**Proof.** Since \(t\) is odd, it is positive. By Lemma 4, the geometric sum
\[
T=1+f+\cdots+f^{t-1}
\]
is odd. Hence \(T\ne0\) and \(\nu_2(T)=0\). Also \(f^2\ne1\) gives \(f-1\ne0\). Factoring \(f^t-1=(f-1)T\) and using additivity of \(\nu_2\) on nonzero products yields
\[
\nu_2(f^t-1)=\nu_2(f-1)+\nu_2(T)=\nu_2(f-1).
\]
\(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.TwoAdicValuation.powEq -->
**Lemma 8 (Congruence criterion).** Let \(N\) and \(m\) be natural numbers, and let \(g\) be an integer with \(g^m-1\ne0\). Then
\[
(g\bmod 2^N)^m=1\ \text{in}\ \mathbb Z/2^N\mathbb Z
\quad\Longleftrightarrow\quad
N\le\nu_2(g^m-1).
\]

**Proof.** The congruence \((g\bmod 2^N)^m=1\) is equivalent to \(g^m\equiv1\pmod{2^N}\), hence to \(2^N\mid g^m-1\). Since \(g^m-1\ne0\), divisibility by \(2^N\) is equivalent to \(N\le\nu_2(g^m-1)\). \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.twoAdicVal -->
**Theorem 9 (The two-adic valuation formula for odd bases).** Let \(x\) be an odd integer with \(x^2\ne1\), and let \(u\) be a positive natural number. Then
\[
\nu_2(x^u-1)=
\begin{cases}
\nu_2(x^2-1)+\nu_2(u)-1, & u\ \text{even},\\[2mm]
\nu_2(x-1), & u\ \text{odd},
\end{cases}
\]
and moreover
\[
\nu_2(x^u-1)\le \nu_2(x^2-1)+\lfloor\log_2 u\rfloor.
\]

**Proof.** If \(u\) is even, Lemma 6 gives
\[
\nu_2(x^u-1)+1=\nu_2(x^2-1)+\nu_2(u),
\]
which is the stated equality after rearranging. For the inequality, \(u>0\) implies \(2^{\nu_2(u)}\le u\), so \(\nu_2(u)\le\lfloor\log_2 u\rfloor\); hence the even-case equality gives the claimed upper bound.

If \(u\) is odd, Lemma 7 gives \(\nu_2(x^u-1)=\nu_2(x-1)\). By Lemma 5,
\[
\nu_2(x^2-1)=\nu_2(x-1)+\nu_2(x+1),
\]
so \(\nu_2(x-1)\le\nu_2(x^2-1)\). Since \(u>0\), we also have \(\lfloor\log_2 u\rfloor\ge0\), and the inequality follows. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.twoAdicOrder -->
**Theorem 10 (Order modulo powers of two).** Let \(M\) be a natural number and let \(y\) be an odd integer with \(y^2\ne1\). Then
\[
\operatorname{ord}_{2^M}(y)=
\begin{cases}
1, & y\equiv1\pmod{2^M},\\[2mm]
2^{\max\{1,\;M+1-\nu_2(y^2-1)\}}, & y\not\equiv1\pmod{2^M}.
\end{cases}
\]

**Proof.** Let \(V=\nu_2(y^2-1)\) and \(K=\max\{1,M+1-V\}\). If \(y\equiv1\pmod{2^M}\), its residue class is the identity, so its order is \(1\).

Assume now \(y\not\equiv1\pmod{2^M}\). Since \(K\ge1\), write \(K=n+1\) with \(n\ge0\). We will show
\[
y^{2^n}\not\equiv1\pmod{2^M}
\qquad\text{and}\qquad
y^{2^{n+1}}\equiv1\pmod{2^M}.
\]
Because \(y\) is odd, its residue class is a unit modulo \(2^M\). The elementary order criterion says that if an element \(h\) satisfies \(h^{2^n}\ne1\) and \(h^{2^{n+1}}=1\), then its order is \(2^{n+1}\). Thus these two congruences will prove that the order is \(2^K\).

For every \(j\ge1\), Lemma 6 applied to \(d=y\) and \(s=2^j\) gives
\[
\nu_2(y^{2^j}-1)+1=V+j. \tag{1}
\]
Also, Lemma 3 ensures \(y^{2^j}-1\ne0\), so Lemma 8 converts the relevant congruences modulo \(2^M\) into the inequalities \(M\le\nu_2(y^{2^j}-1)\).

If \(n=0\), then \(K=1\), so \(M+1-V\le1\), hence \(M\le V\). Therefore \(y^2\equiv1\pmod{2^M}\) by Lemma 8, while \(y\not\equiv1\pmod{2^M}\) by assumption. The order criterion gives order \(2=2^K\).

If \(n>0\), then \(K>1\), so the maximum defining \(K\) must be \(M+1-V\); hence \(K=n+1=M+1-V\), that is, \(M=V+n\). Taking \(j=n\) in (1) gives
\[
\nu_2(y^{2^n}-1)=V+n-1<M,
\]
so \(y^{2^n}\not\equiv1\pmod{2^M}\). Taking \(j=n+1\) in (1) gives
\[
\nu_2(y^{2^{n+1}}-1)=V+n=M,
\]
so \(y^{2^{n+1}}\equiv1\pmod{2^M}\). The order criterion now gives order \(2^{n+1}=2^K\). This proves the stated formula in all cases. \(\square\)
