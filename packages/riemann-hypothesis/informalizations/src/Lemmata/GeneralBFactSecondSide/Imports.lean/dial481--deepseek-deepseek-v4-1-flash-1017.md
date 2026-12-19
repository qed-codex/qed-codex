---
module: "src/Lemmata/GeneralBFactSecondSide/Imports.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main result gives integer denominators for vectors relative to a lattice in a number-field vector space. More precisely, if \(K\) is a number field, \(\mathcal O_K\) its ring of integers, \(V\) is a \(K\)-vector space and an \(\mathcal O_K\)-module compatibly, and \(M\subseteq V\) is an \(\mathcal O_K\)-lattice in \(V\) over \(K\) (a finitely generated \(\mathcal O_K\)-submodule whose \(K\)-linear span is \(V\)), then every vector of \(V\) has a nonzero integer multiple lying in \(M\). The central idea is to induct on the \(K\)-linear span of \(M\): a single scalar is cleared by passing to an integral multiple, and witnesses for two vectors are combined multiplicatively.

<!-- lean: Bl.general_b_fact_second'''''.goal1 -->
**Theorem 1 (Integer denominators for a lattice spanning a number-field vector space).** Let \(K\) be a number field, equipped with a star-ring structure, and let \(\mathcal O_K\) be its ring of integers. Let \(V\) be an additive commutative group which is both a \(K\)-vector space and an \(\mathcal O_K\)-module, with the two scalar actions compatible through the canonical map \(\mathcal O_K\to K\). Let \(M\subseteq V\) be an \(\mathcal O_K\)-lattice in \(V\) over \(K\), meaning that \(M\) is finitely generated as an \(\mathcal O_K\)-submodule and its \(K\)-linear span is all of \(V\). Then for every \(x\in V\) there exists a nonzero integer \(n\) such that \(n x\in M\).

*Proof.* By the lattice condition, \(\operatorname{span}_K(M)=V\), so \(x\in \operatorname{span}_K(M)\). We prove by induction on the construction of the \(K\)-linear span that for every \(y\in \operatorname{span}_K(M)\) there is a nonzero integer \(n\) with \(n y\in M\).

If \(y\in M\), then \(1\cdot y=y\in M\). If \(y=0\), then \(1\cdot 0=0\in M\). Now suppose \(y\) and \(z\) have witnesses \(a\) and \(b\), respectively, so that \(a y\in M\) and \(b z\in M\) with \(a,b\neq 0\). Since \(M\) is an additive subgroup, \(b(a y)\in M\) and \(a(b z)\in M\). Hence
\[
(ab)(y+z)=b(a y)+a(b z)\in M,
\]
and \(ab\neq 0\).

Finally, suppose \(y\) has witness \(a\), so \(a y\in M\) with \(a\neq 0\), and let \(c\in K\). Since \(K\) is a number field, \(c\) is algebraic over \(\mathbb Q\); hence there is a nonzero integer \(d\) such that \(w=d c\in\mathcal O_K\). Then \(d a\neq 0\). Using the compatibility of the \(K\)- and \(\mathcal O_K\)-scalar actions, and identifying integers with their images in \(\mathcal O_K\) and \(K\), we have
\[
(d a)(c y)=w(a y).
\]
Since \(a y\in M\) and \(w\in\mathcal O_K\), the element \(w(a y)\) lies in \(M\). Thus \(d a\) is a nonzero integer witness for \(c y\).

The induction therefore gives a nonzero integer \(n\) with \(n x\in M\), as required. \(\square\)
