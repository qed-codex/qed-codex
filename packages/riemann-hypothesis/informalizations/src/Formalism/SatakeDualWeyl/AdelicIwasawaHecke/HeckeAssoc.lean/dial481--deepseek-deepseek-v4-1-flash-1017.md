---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/HeckeAssoc.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that convolution on the Hecke module is associative when the subgroup \(K\) is commensurated. The central idea is to expand both triple convolutions as double sums over left cosets of \(K\), use a chosen-representative identity to change the inner summation variable, and then interchange two finite sums. The key representative identity is isolated first.

We use the following terminology. Let \(G\) be a group and \(K\le G\) a subgroup. Write \(G/K\) for the set of left cosets \(gK\), with \(G\) acting on the left by \(h\cdot(gK)=(hg)K\). For each coset \(z\in G/K\), let \(\operatorname{out}(z)\in G\) be its chosen representative, so \(z=\operatorname{out}(z)K\). For subgroups \(J,L\le G\), the relative index of \(J\) with respect to \(L\) is the index of \(J\cap L\) in \(L\), taken to be \(0\) when infinite. A subgroup \(K\) is commensurated if for every \(h\in G\), the image of \(K\) under the inner automorphism determined by \(h\) has nonzero relative index with respect to \(K\).

Let \(k\) be a commutative ring. A function \(f:G\to k\) is bi-invariant under \(K\) if
\[
f(\alpha g\beta)=f(g)
\]
for all \(\alpha,\beta\in K\) and \(g\in G\). It has finite double-coset support if there is a finite set \(S\subset G\) such that \(f(g)\neq 0\) implies \(g=\alpha s\beta\) for some \(s\in S\) and \(\alpha,\beta\in K\). For functions \(f_1,f_2:G\to k\), their convolution is
\[
(f_1 *_K f_2)(g)
=
\sum_{u\in G/K} f_1(\operatorname{out}(u))\, f_2(\operatorname{out}(u)^{-1}g),
\]
interpreted as the finite sum over the support; under the hypotheses below it is a finite sum. The Hecke module \(\mathcal H(G,K;k)\) is the \(k\)-submodule of all functions \(G\to k\) that are bi-invariant under \(K\) and have finite double-coset support.

<!-- lean: Formalism.UG.P.out_smul_out -->
**Lemma 1 (Representatives of translated cosets).** Let \(h\in G\) and \(z\in G/K\). There exists \(c\in K\) such that
\[
\operatorname{out}(h\cdot z)=h\,\operatorname{out}(z)\,c.
\]

**Proof.** Since \(z=\operatorname{out}(z)K\), we have \(h\cdot z=(h\operatorname{out}(z))K\). The chosen representative of this left coset differs from \(h\operatorname{out}(z)\) on the right by an element of \(K\), so it has the stated form. \(\square\)

<!-- lean: Formalism.UG.P.conv_assoc -->
**Theorem 2 (Associativity of convolution).** Let \(K\le G\) be commensurated. Let \(f_1,f_2,f_3:G\to k\). Assume \(f_1\) has finite double-coset support, \(f_2\) is bi-invariant under \(K\), \(f_3\) is bi-invariant under \(K\), and \(f_3\) has finite double-coset support. Then
\[
(f_1 *_K f_2) *_K f_3
=
f_1 *_K (f_2 *_K f_3).
\]

**Proof.** Fix \(g\in G\), and write \(\bar u=\operatorname{out}(u)\). The left-hand side is
\[
L_g
=
\sum_{y\in G/K}
\left(
\sum_{x\in G/K} f_1(\bar x)f_2(\bar x^{-1}\bar y)
\right)
f_3(\bar y^{-1}g),
\]
while the right-hand side is
\[
R_g
=
\sum_{x\in G/K}
f_1(\bar x)
\left(
\sum_{w\in G/K} f_2(\bar w)f_3(\bar w^{-1}\bar x^{-1}g)
\right).
\]
For \(x,w\in G/K\), Lemma 1 applied to \(\bar x\in G\) and \(w\in G/K\) gives \(d\in K\) with
\[
\overline{\bar x\cdot w}=\bar x\,\bar w\,d.
\]
Using the bi-invariance of \(f_2\) under right multiplication by \(d\), and the bi-invariance of \(f_3\) under left multiplication by \(d^{-1}\), we obtain
\[
f_2(\bar w)f_3(\bar w^{-1}\bar x^{-1}g)
=
f_2(\bar x^{-1}\overline{\bar x\cdot w})
f_3(\overline{\bar x\cdot w}^{-1}g).
\]
As \(w\) runs over \(G/K\), the coset \(y=\bar x\cdot w\) runs over \(G/K\), because left multiplication by \(\bar x\) is a bijection of the quotient. Hence
\[
R_g
=
\sum_{x,y\in G/K}
f_1(\bar x)f_2(\bar x^{-1}\bar y)f_3(\bar y^{-1}g).
\]
Expanding \(L_g\) gives the same double sum with the order of summation reversed.

The finite double-coset support of \(f_1\) and \(f_3\), together with the commensuration hypothesis, gives finite sets \(A,B\subset G/K\) such that \(f_1(\bar x)=0\) for \(x\notin A\) and \(f_3(\bar y^{-1}g)=0\) for \(y\notin B\). Thus both iterated sums reduce to finite sums over \(A\times B\), and interchanging the two finite sums gives \(L_g=R_g\). Since \(g\) was arbitrary, the two functions are equal. \(\square\)

<!-- lean: Formalism.UG.P.hecke_assoc -->
**Theorem 3 (Associativity of the Hecke algebra).** For every group \(G\), every subgroup \(K\le G\), and every commutative ring \(k\), if \(K\) is commensurated, then convolution is associative on \(\mathcal H(G,K;k)\): for all \(\phi,\psi,\chi\in\mathcal H(G,K;k)\),
\[
(\phi *_K \psi) *_K \chi
=
\phi *_K (\psi *_K \chi).
\]

**Proof.** Let \(\phi,\psi,\chi\in\mathcal H(G,K;k)\). By the definition of the Hecke module, \(\phi\) has finite double-coset support, \(\psi\) is bi-invariant under \(K\), and \(\chi\) is both bi-invariant under \(K\) and has finite double-coset support. Applying Theorem 2 with \(f_1=\phi\), \(f_2=\psi\), and \(f_3=\chi\) gives the stated associativity. \(\square\)
