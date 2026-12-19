---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Stabstd.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(R\) and \(A\) be commutative rings, let \(A\) be an \(R\)-algebra with structure map \(\iota:R\to A\), and let \(I\) be a finite set. Write \(A^I\) for the set of functions \(I\to A\), and let \(\mathrm{GL}_I(A)\) act on \(A^I\) by matrix-vector multiplication.

The central object is the standard lattice
\[
L=\{v\in A^I : v_i\in \iota(R)\ \text{for every }i\in I\}.
\]
This is an \(R\)-submodule of \(A^I\), with scalar action through \(\iota\). Let
\[
H=\{g\in \mathrm{GL}_I(A) : v\in L \iff gv\in L\ \text{for all }v\in A^I\}
\]
be the stabilizer of \(L\) in \(\mathrm{GL}_I(A)\). For a ring homomorphism \(\varphi:R\to A\), let \(\beta_\varphi:\mathrm{GL}_I(R)\to\mathrm{GL}_I(A)\) be the base-change homomorphism sending a unit matrix \(u=(u_{ij})\) to the unit matrix with entries \(\varphi(u_{ij})\).

The main theorem states that if the structure map \(\iota:R\to A\) is injective, then the stabilizer \(H\) is exactly the image of \(\beta_\iota\). The proof uses the standard basis vectors to force every entry of a stabilizer element into \(\iota(R)\), then uses injectivity of \(\iota\) to lift the whole matrix to a unit over \(R\).

<!-- lean: Formalism.UG.P.mem_stdLat_iff' -->
**Lemma 1 (Coordinate description of the standard lattice).** For \(v\in A^I\), one has \(v\in L\) if and only if \(v_i\in\iota(R)\) for every \(i\in I\).

This is immediate from the definition of \(L\).

<!-- lean: Formalism.UG.P.map_mulVec_mem_stdLat -->
**Lemma 2 (Matrices over \(R\) preserve the standard lattice after base change).** Let \(P\in \mathrm{Mat}_I(R)\) and let \(w\in L\). Then \(P^\iota w\in L\), where \(P^\iota\) denotes the matrix over \(A\) obtained by applying \(\iota\) entrywise to \(P\).

Indeed, by Lemma 1 choose \(y_j\in R\) with \(w_j=\iota(y_j)\) for each \(j\in I\). For every \(i\in I\),
\[
(P^\iota w)_i=\sum_{j\in I}\iota(P_{ij})\iota(y_j)
=\iota\!\left(\sum_{j\in I}P_{ij}y_j\right),
\]
so \((P^\iota w)_i\in\iota(R)\). Since \(I\) is finite, the sum is finite. Lemma 1 now gives \(P^\iota w\in L\).

<!-- lean: Formalism.UG.P.entries_mem_of_mem_stabGL -->
**Lemma 3 (Entries of a stabilizer element lie in the image of the structure map).** Let \(g\in H\). Then for all \(i,j\in I\), the matrix entry \(g_{ij}\) lies in \(\iota(R)\).

For fixed \(j\in I\), let \(e_j\in A^I\) be the standard vector with \(1\) in the \(j\)-th coordinate and \(0\) elsewhere. Since \(1=\iota(1)\) and \(0=\iota(0)\), Lemma 1 gives \(e_j\in L\). Because \(g\) stabilizes \(L\), we have \(ge_j\in L\). The \(i\)-th coordinate of \(ge_j\) is
\[
(ge_j)_i=\sum_{k\in I}g_{ik}(e_j)_k=g_{ij}.
\]
By Lemma 1, \(g_{ij}\in\iota(R)\).

<!-- lean: Formalism.UG.P.coe_bc -->
**Lemma 4 (Underlying matrix of base change).** Let \(\varphi:R\to A\) be a ring homomorphism and let \(u\in\mathrm{GL}_I(R)\). The underlying matrix of \(\beta_\varphi(u)\) is obtained from the underlying matrix of \(u\) by applying \(\varphi\) entrywise. Thus
\[
\bigl(\beta_\varphi(u)\bigr)_{ij}=\varphi(u_{ij})
\]
for all \(i,j\in I\).

This is the definition of the base-change homomorphism.

<!-- lean: Formalism.UG.P.stabilizer_standard_lattice -->
**Theorem 5 (Stabilizer of the standard lattice).** Assume that the structure map \(\iota:R\to A\) is injective. Then
\[
H=\operatorname{range}(\beta_\iota).
\]
Equivalently, an element \(g\in\mathrm{GL}_I(A)\) stabilizes \(L\) if and only if \(g=\beta_\iota(u)\) for some \(u\in\mathrm{GL}_I(R)\).

First prove \(H\subseteq \operatorname{range}(\beta_\iota)\). Let \(q\in H\). By Lemma 3, every entry \(q_{ij}\) lies in \(\iota(R)\). Since \(\iota\) is injective, there are unique \(c_{ij}\in R\) with \(\iota(c_{ij})=q_{ij}\). Let \(C=(c_{ij})\) be the corresponding matrix over \(R\). Also \(q^{-1}\in H\), because \(H\) is a subgroup of \(\mathrm{GL}_I(A)\). Applying Lemma 3 to \(q^{-1}\), choose \(d_{ij}\in R\) with \(\iota(d_{ij})=(q^{-1})_{ij}\), and let \(D=(d_{ij})\). By construction,
\[
C^\iota=q,\qquad D^\iota=q^{-1}.
\]
Because \(\iota\) is a ring homomorphism, entrywise application of \(\iota\) respects matrix multiplication. Hence
\[
(CD)^\iota=C^\iota D^\iota=q q^{-1}=1.
\]
Injectivity of \(\iota\) implies that the entrywise map on matrices is injective: if two matrices over \(R\) have the same entrywise images under \(\iota\), then all corresponding entries are equal. Therefore \(CD=1\). Similarly,
\[
(DC)^\iota=D^\iota C^\iota=q^{-1}q=1,
\]
so \(DC=1\). Thus \(C\in\mathrm{GL}_I(R)\), and Lemma 4 gives \(\beta_\iota(C)=q\). Therefore \(q\in\operatorname{range}(\beta_\iota)\).

Conversely, let \(s\in\mathrm{GL}_I(R)\). We show that \(\beta_\iota(s)\in H\). Let \(z\in A^I\). If \(z\in L\), then Lemma 2 applied to the underlying matrix of \(s\) gives
\[
\beta_\iota(s)z=s^\iota z\in L.
\]
Conversely, suppose \(\beta_\iota(s)z\in L\). Apply Lemma 2 to the underlying matrix of \(s^{-1}\) and to the vector \(\beta_\iota(s)z\). Then
\[
(s^{-1})^\iota s^\iota z\in L.
\]
But
\[
(s^{-1})^\iota s^\iota=(s^{-1}s)^\iota=1^\iota=1,
\]
so this vector is \(z\). Hence \(z\in L\). Therefore \(z\in L\) if and only if \(\beta_\iota(s)z\in L\), for every \(z\in A^I\). Thus \(\beta_\iota(s)\in H\), proving \(\operatorname{range}(\beta_\iota)\subseteq H\).

Combining both inclusions gives \(H=\operatorname{range}(\beta_\iota)\). Injectivity of \(\iota\) was used precisely to lift entries uniquely and to reflect matrix equalities from \(A\) back to \(R\).
