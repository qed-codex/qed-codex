---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/FinIntermediate.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a finiteness statement for subgroup intervals: if \(P \le Q\) are additive subgroups of an abelian group \(W\) and the quotient \(Q/P\) is finite, then only finitely many subgroups lie between \(P\) and \(Q\). The central idea is to encode an intermediate subgroup \(M\) by its image in the finite quotient \(Q/P\); this encoding is injective on the interval.

<!-- lean: Formalism.HermitianLatticesTheory.finIntermediate -->
**Theorem 1 (Finite intermediate subgroups).** Let \(W\) be an abelian group written additively, and let \(P\) and \(Q\) be additive subgroups of \(W\) with \(P \subseteq Q\). If the quotient additive group \(Q/P\) is finite, then the set of additive subgroups \(M\) of \(W\) satisfying
\[
P \subseteq M \subseteq Q
\]
is finite.

**Proof.** Since \(W\) is abelian, \(P\) is a normal subgroup of \(Q\), so the quotient \(Q/P\) exists. Let
\[
\pi : Q \to Q/P
\]
be the quotient homomorphism. For any additive subgroup \(M\) of \(W\), define
\[
\Phi(M)=\pi(M\cap Q),
\]
which is an additive subgroup of \(Q/P\).

For an intermediate subgroup \(M\), with \(P\subseteq M\subseteq Q\), we compute the full preimage in \(Q\) of \(\Phi(M)\). Because the kernel of \(\pi\) is \(P\),
\[
\pi^{-1}(\Phi(M))=(M\cap Q)+P.
\]
The condition \(M\subseteq Q\) gives \(M\cap Q=M\), and the condition \(P\subseteq M\) gives \(M+P=M\). Hence
\[
\pi^{-1}(\Phi(M))=M.
\]
Thus, if \(M\) and \(N\) are intermediate subgroups and \(\Phi(M)=\Phi(N)\), taking preimages under \(\pi\) yields \(M=N\). Therefore \(\Phi\) is injective on the interval of subgroups between \(P\) and \(Q\).

By hypothesis, \(Q/P\) is finite. A finite group has finitely many subsets, hence finitely many subgroups, so the codomain of \(\Phi\) contains only finitely many possible values. Since \(\Phi\) maps the interval between \(P\) and \(Q\) injectively into a finite set, that interval is finite. This proves the theorem.
