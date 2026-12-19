---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/NoncompactGapAtLeastRange.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the finite labelled gap property is automatic when one of the two block sizes is zero. The module also defines a noncompact gap condition for rational-valued functions on a two-block index set and the numerical threshold used in the finite labelled gap property. The theorem follows directly from the definition: the zero-block cases are the first two alternatives in the finite labelled gap property.

For natural numbers \(p,q\), let \(I_{p,q}\) be the disjoint union of a block with \(p\) elements and a block with \(q\) elements. Two indices in \(I_{p,q}\) are in the same block if they both lie in the first block or both lie in the second block. For a function \(\ell\colon I_{p,q}\to\mathbb Q\), a real number \(r\) is a gap lower bound for \(\ell\) if, for every pair of indices in different blocks, one has \(r\le |\ell(a)-\ell(b)|\), where the rational difference is regarded as a real number. Let
\[
\rho(p,q)=120(p+q)(\min(p,q))^{3/2}
\]
be the real-valued seventh-sum range.

<!-- lean: Formalism.L2.Theta.NoncompactGapAtLeastRange -->
**Definition 1 (Noncompact gap at least the seventh-sum range).** For natural numbers \(p,q\) and a rational-valued function \(\ell\) on \(I_{p,q}\), one says that \(\ell\) has noncompact gap at least the seventh-sum range if there exists a real number \(r\) such that \(r\) is a gap lower bound for \(\ell\) and \(\rho(p,q)\le r\).

<!-- lean: Formalism.L2.Theta.sparBound -->
**Definition 2 (Finite labelled gap threshold).** For natural numbers \(n,p,q\), define
\[
B(n,p,q)=\max\bigl(2n,\,8n\min(p,q)\bigr),
\]
where the right-hand side is evaluated in \(\mathbb R\).

A finite labelled rational set is a finite subset \(S\subseteq \mathbb Q\times\{0,1\}\). For \(x\in S\), write \(x_1\) for its rational coordinate and \(L(x)\in\{0,1\}\) for its label.

<!-- lean: Formalism.L2.Theta.SParGap -->
**Definition 3 (Finite labelled gap property).** Let \(n,p,q\) be natural numbers and let \(S\) be a finite labelled rational set. One says that \(S\) has the finite labelled gap property with parameters \(n,p,q\) if either \(p=0\), or \(q=0\), or there exists a real number \(b\) such that \(B(n,p,q)<b\) and, for all \(x,y\in S\) with \(L(x)\ne L(y)\), one has \(b\le |x_1-y_1|\), where the rational difference is regarded as a real number.

<!-- lean: Formalism.L2.Theta.sParGap_of_definite -->
**Theorem 1 (Degenerate finite labelled gap).** Let \(n,p,q\) be natural numbers. If \(p=0\) or \(q=0\), then every finite labelled rational set \(S\) has the finite labelled gap property with parameters \(n,p,q\).

**Proof.** If \(p=0\), then the first alternative in the definition of the finite labelled gap property holds. If \(q=0\), then the second alternative holds. Hence in either case \(S\) has the finite labelled gap property with parameters \(n,p,q\).
