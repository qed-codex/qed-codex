---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/CharIdem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(G\) be a finite group and let \(\mathbb C[G]\) be its complex group algebra, with basis elements \(g\in G\) and multiplication extending the group law. For a finite-dimensional complex representation \(U\) of \(G\), let
\[
\pi_U:\mathbb C[G]\longrightarrow \operatorname{End}_{\mathbb C}(U)
\]
be the algebra homomorphism by which \(g\in G\) acts through the representation \(U\). Write \(d_U=\dim_{\mathbb C}U\), and for \(g\in G\) write
\[
\chi_U(g)=\operatorname{tr}_U(g)
\]
for the character of \(U\).

For each finite-dimensional complex representation \(U\), define the character idempotent
\[
e_U=\frac{d_U}{|G|}\sum_{g\in G}\chi_U(g^{-1})\,g\in \mathbb C[G],
\]
where \(g\) in the sum denotes the corresponding basis element of \(\mathbb C[G]\).

The main result is that these character idempotents have the expected central, idempotent, and orthogonality properties.

<!-- lean: orthogonalCentral -->
**Theorem 1 (Central orthogonal character idempotents).** Let \(G\) be a finite group, and let \(V\) and \(W\) be simple finite-dimensional complex representations of \(G\). Then:

1. \(e_V\) acts as the identity on \(V\), i.e.
   \[
   \pi_V(e_V)=1_V,
   \]
   where \(1_V\) is the identity endomorphism of \(V\).

2. If \(V\) is not isomorphic to \(W\), then \(e_V\) acts as zero on \(W\), i.e.
   \[
   \pi_W(e_V)=0_{\operatorname{End}(W)},
   \]
   where \(0_{\operatorname{End}(W)}\) is the zero endomorphism of \(W\).

3. \(e_V\) is idempotent:
   \[
   e_V^2=e_V.
   \]

4. \(e_V\) is central in the group algebra:
   \[
   e_V x=x e_V
   \]
   for every \(x\in\mathbb C[G]\).

5. If \(V\) is not isomorphic to \(W\), then the character idempotents are orthogonal:
   \[
   e_V e_W=0_{\mathbb C[G]},
   \]
   where \(0_{\mathbb C[G]}\) is the zero element of \(\mathbb C[G]\).

Proof. The centrality clause follows from the centrality lemma for character idempotents, which gives
\[
e_V x=x e_V
\]
for every \(x\in\mathbb C[G]\). The action on simple representations follows from the scalar-action theorem, which establishes for all simple representations \(V,W\) that \(\pi_W(e_V)=1_W\) when \(V\cong W\) and \(\pi_W(e_V)=0\) when \(V\ncong W\). From this full two-case scalar action one deduces the product identity: for simple representations \(V,W\), \(e_V e_W = e_W\) when \(V\cong W\) and \(e_V e_W = 0_{\mathbb C[G]}\) when \(V\ncong W\). Applying the general character-idempotent criterion to centrality, the two-case scalar action, and this product identity yields all five assertions: centrality, the identity action on \(V\), the zero action on every nonisomorphic simple representation \(W\), idempotence \(e_V e_V = e_V\), and orthogonality \(e_V e_W = 0_{\mathbb C[G]}\). Finiteness of \(G\) is used in the averaging definition of \(e_V\); simplicity of \(V\) and \(W\) is used for the scalar action and orthogonality.
