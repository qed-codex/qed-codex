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
where \(F_g=\{q\in G/H : g\cdot q=q\}\) is the set of left cosets fixed by left translation by \(g\).

*Proof.* The module proves this by directly applying `GlobalTheory.BI.ind_restrict_eq_card_fixedBy_mul`. Fix \(g\in G\). Because \(\chi\) is conjugation-invariant on \(G\), its restriction \(\chi|_H\) is conjugation-invariant on \(H\). By the coset-sum formula for induced class functions (`ind_eq_finsum_cosets`), using characteristic zero to cancel \(|H|\) and finiteness of \(G/H\),
$$
\operatorname{Ind}_H^G(\chi|_H)(g)
=
\sum_{q\in G/H}
(\chi|_H)^\circ\bigl(x_q^{-1}gx_q\bigr),
$$
where \(x_q\in G\) is a chosen representative of each left coset \(q\in G/H\). For each \(q\in G/H\), one has
$$
x_q^{-1}gx_q\in H
\iff
g\cdot q = q.
$$
When \(g\cdot q=q\), the summand equals \(\chi(x_q^{-1}gx_q)=\chi(g)\) by conjugation-invariance; when \(g\cdot q\ne q\), the summand is \(0\). Thus
$$
\operatorname{Ind}_H^G(\chi|_H)(g)
=
\sum_{q\in G/H}\mathbf 1_{g\cdot q=q}\,\chi(g)
=
|F_g|\,\chi(g).
$$ ∎
