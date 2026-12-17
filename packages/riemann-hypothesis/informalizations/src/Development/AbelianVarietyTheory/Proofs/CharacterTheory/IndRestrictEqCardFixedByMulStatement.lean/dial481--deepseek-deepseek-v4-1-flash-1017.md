---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IndRestrictEqCardFixedByMulStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a Frobenius-type induction formula: for a finite group \(G\), a subgroup \(H\), and a conjugation-invariant function \(\chi\) on \(G\) with values in a characteristic-zero field \(L\), the function induced from the restriction of \(\chi\) to \(H\) is, at each \(g\in G\), the number of left cosets fixed by left translation by \(g\) on \(G/H\), multiplied by \(\chi(g)\).

Let \(G\) be a finite group and \(H\le G\). For a function \(\psi:H\to L\), extend \(\psi\) to a function \(\psi^\circ:G\to L\) by setting \(\psi^\circ(y)=\psi(y)\) when \(y\in H\), and \(\psi^\circ(y)=0\) otherwise. The induced function is defined by
$$
\operatorname{Ind}_H^G \psi(g)
=
\frac{1}{|H|}\sum_{x\in G}\psi^\circ(x^{-1}gx).
$$
Since \(G\) is finite, this is an ordinary finite sum in \(L\). The field \(L\) has characteristic zero, so the positive integer \(|H|\) has nonzero image in \(L\) and is invertible.

**Lemma (Counting conjugates in a subgroup).** Let \(g\in G\), and put
$$
N_g=\{x\in G:x^{-1}gx\in H\},\qquad
F_g=\{xH\in G/H:g xH=xH\},
$$
where \(G/H\) is the set of left cosets and \(G\) acts by left translation. Then
$$
|N_g|=|H|\,|F_g|.
$$

Indeed, the quotient map \(x\mapsto xH\) is surjective, and each fiber has exactly \(|H|\) elements. For \(x\in G\),
$$
x^{-1}gx\in H
\iff
g xH=xH.
$$
Thus the preimage of \(F_g\) under \(x\mapsto xH\) is exactly \(N_g\), and counting fibers gives \(|N_g|=|H||F_g|\).

**Theorem.** Let \(L\) be a field of characteristic zero, let \(G\) be a finite group, let \(H\le G\), and let \(\chi:G\to L\) satisfy
$$
\chi(x^{-1}gx)=\chi(g)
$$
for all \(g,x\in G\). Then for every \(g\in G\),
$$
\operatorname{Ind}_H^G(\chi|_H)(g)
=
|F_g|\,\chi(g),
$$
where \(F_g\) is the set of left cosets \(xH\) fixed by left translation by \(g\).

For the proof, fix \(g\in G\). By the definition of the induced function,
$$
\operatorname{Ind}_H^G(\chi|_H)(g)
=
\frac{1}{|H|}
\sum_{x\in G}
(\chi|_H)^\circ(x^{-1}gx).
$$
The summand is zero whenever \(x^{-1}gx\notin H\), so the sum may be restricted to \(x\in N_g\). For \(x\in N_g\), we have \(x^{-1}gx\in H\), hence the summand equals \(\chi(x^{-1}gx)\), and the conjugation-invariance of \(\chi\) gives
$$
\chi(x^{-1}gx)=\chi(g).
$$
Therefore
$$
\operatorname{Ind}_H^G(\chi|_H)(g)
=
\frac{1}{|H|}\sum_{x\in N_g}\chi(g)
=
\frac{|N_g|}{|H|}\,\chi(g).
$$
Using the counting lemma, \(|N_g|=|H||F_g|\), and hence
$$
\operatorname{Ind}_H^G(\chi|_H)(g)
=
|F_g|\,\chi(g).
$$
The characteristic-zero assumption makes division by \(|H|\) valid in \(L\).
