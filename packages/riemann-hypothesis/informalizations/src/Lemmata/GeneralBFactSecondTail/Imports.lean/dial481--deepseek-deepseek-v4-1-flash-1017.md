---
module: "src/Lemmata/GeneralBFactSecondTail/Imports.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The sole result is a clearing-denominators theorem for the \(K\)-linear span of an integral submodule. Let \(K\) be a number field and let \(O\) be its ring of integers. If \(V\) carries compatible \(O\)-module and \(K\)-vector-space structures, then every element of the \(K\)-linear span of an \(O\)-submodule \(A\subseteq V\) can be returned to \(A\) by multiplying it by a single nonzero element of \(O\). The proof is an induction on the \(K\)-linear span: addition multiplies the two clearing denominators, while scalar multiplication clears the denominator of the scalar using that \(K\) is the fraction field of \(O\).

Throughout, \(\iota:O\to K\) denotes the inclusion. The compatibility of the \(O\)-module and \(K\)-vector-space structures on \(V\) means that for \(a\in O\), \(\lambda\in K\), and \(v\in V\),
\[
a\cdot(\lambda\cdot v)=(\iota(a)\lambda)\cdot v.
\]
In particular, the \(O\)-action is the restriction of the \(K\)-action along \(\iota\).

<!-- lean: Bl.general_b_fact_second''''''.goal1 -->
**Theorem 1 (Clearing denominators for the integral span).** Let \(K\) be a number field, let \(O\) be its ring of integers, and let \(V\) be an abelian group equipped with a \(K\)-vector-space structure and a compatible \(O\)-module structure. Let \(A\subseteq V\) be an \(O\)-submodule, and let \(x\in V\) lie in the \(K\)-linear span of \(A\). Then there exists a nonzero \(\delta\in O\) such that \(\delta\cdot x\in A\).

*Proof.* Induct on the construction of \(x\) in the \(K\)-linear span of \(A\).

If \(x\in A\), take \(\delta=1\). If \(x=0\), again take \(\delta=1\), since \(0\in A\).

For the addition step, suppose \(x=y+z\), where \(y\) and \(z\) lie in the \(K\)-linear span of \(A\). By induction, there are nonzero \(\delta_y,\delta_z\in O\) with \(\delta_y\cdot y\in A\) and \(\delta_z\cdot z\in A\). Let \(\delta=\delta_y\delta_z\). Since \(O\) is an integral domain, \(\delta\neq 0\). Because \(A\) is an \(O\)-submodule, both \(\delta_z\cdot(\delta_y\cdot y)\) and \(\delta_y\cdot(\delta_z\cdot z)\) belong to \(A\). By the module axioms and commutativity of \(O\),
\[
\delta\cdot(y+z)
=\delta_z\cdot(\delta_y\cdot y)+\delta_y\cdot(\delta_z\cdot z),
\]
so \(\delta\cdot x\in A\).

For the scalar step, suppose \(x=c\cdot y\) with \(c\in K\) and \(y\) in the \(K\)-linear span of \(A\). By induction, there is a nonzero \(\delta_y\in O\) with \(\delta_y\cdot y\in A\). Since \(K\) is the fraction field of \(O\), write \(c=n/m\) with \(n\in O\) and nonzero \(m\in O\), equivalently \(\iota(m)c=\iota(n)\). Let \(\delta=m\delta_y\). Since \(O\) is an integral domain and both \(m\) and \(\delta_y\) are nonzero, \(\delta\neq 0\). Using the compatibility of the \(O\)-module and \(K\)-vector-space structures and the commutativity of \(O\),
\[
\delta\cdot(c\cdot y)
=n\cdot(\delta_y\cdot y).
\]
The right-hand side lies in \(A\) because \(A\) is an \(O\)-submodule and \(\delta_y\cdot y\in A\). Hence \(\delta\cdot x\in A\). This completes the induction. \(\square\)
