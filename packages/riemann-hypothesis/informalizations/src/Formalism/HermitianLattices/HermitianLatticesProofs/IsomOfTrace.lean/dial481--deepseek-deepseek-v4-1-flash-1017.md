---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/IsomOfTrace.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a trace criterion for the isometry group `isom h` of a sesquilinear form \(h\). Let \(K\) be a number field equipped with a star-ring structure, let \(V\) be a \(K\)-vector space, let
\[
h\colon V \to \operatorname{Hom}_K(V,K)
\]
be star-linear in the first variable and \(K\)-linear in the second, and write \(h(x,y)\) for \(h(x)(y)\). Let `isom h` denote the group of \(K\)-linear automorphisms \(g\) of \(V\) preserving \(h\), i.e., satisfying \(h(gx,gy)=h(x,y)\) for all \(x,y\in V\). Let \(g\) be a \(K\)-linear automorphism of \(V\). The theorem says that if
\[
\operatorname{tr}_{K/\mathbb Q}\bigl(h(gx,gy)\bigr)
=
\operatorname{tr}_{K/\mathbb Q}\bigl(h(x,y)\bigr)
\]
for every \(x,y\in V\), then \(g\) belongs to `isom h`.

**Lemma.** If \(K\) is a number field, then
\[
\operatorname{tr}_{K/\mathbb Q}(1_K)=[K:\mathbb Q].
\]
In particular, this trace is a positive rational number.

*Proof.* The trace of \(1_K\) is the trace of the identity operator on \(K\) viewed as a finite-dimensional \(\mathbb Q\)-vector space, hence equals the dimension \([K:\mathbb Q]\). Since \(K\) is a number field, this dimension is finite and positive. \(\square\)

**Theorem.** Let \(K\) be a number field with a star-ring structure, let \(V\) be a \(K\)-vector space, let \(h\) be as above, and let \(g\) be a \(K\)-linear automorphism of \(V\). If
\[
\operatorname{tr}_{K/\mathbb Q}\bigl(h(gx,gy)\bigr)
=
\operatorname{tr}_{K/\mathbb Q}\bigl(h(x,y)\bigr)
\]
for all \(x,y\in V\), then \(g\in\) `isom h`.

*Proof.* Fix \(x,y\in V\). Suppose, for contradiction, that
\[
h(gx,gy)\neq h(x,y).
\]
Set
\[
d=h(gx,gy)-h(x,y).
\]
Then \(d\neq 0\). Because \(K\) is a field, \(d^{-1}\) exists. Apply the assumed trace equality to the pair \(x\) and \(d^{-1}y\). Using the \(K\)-linearity of \(g\) and the \(K\)-linearity of \(h\) in its second variable, we get
\[
\operatorname{tr}_{K/\mathbb Q}\bigl(d^{-1}h(gx,gy)\bigr)
=
\operatorname{tr}_{K/\mathbb Q}\bigl(d^{-1}h(x,y)\bigr).
\]
Since the trace is \(\mathbb Q\)-linear, subtracting the two sides gives
\[
0
=
\operatorname{tr}_{K/\mathbb Q}\bigl(d^{-1}(h(gx,gy)-h(x,y))\bigr)
=
\operatorname{tr}_{K/\mathbb Q}(1_K).
\]
But by the lemma,
\[
\operatorname{tr}_{K/\mathbb Q}(1_K)=[K:\mathbb Q]>0,
\]
a contradiction. Hence \(h(gx,gy)=h(x,y)\) for all \(x,y\in V\), which proves \(g\in\) `isom h`. \(\square\)
