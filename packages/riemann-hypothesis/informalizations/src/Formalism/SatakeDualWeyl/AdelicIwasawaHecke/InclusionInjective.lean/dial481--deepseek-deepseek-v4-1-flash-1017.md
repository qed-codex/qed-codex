---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/InclusionInjective.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that scalar extension from a commutative algebra \(E\) over a field \(F\) to \(E\otimes_F R\), where \(R\) is a nontrivial commutative \(F\)-algebra, induces an injective map on general linear groups of finite rank. The central idea is to reduce injectivity of the induced map on invertible matrices to injectivity of the scalar-extension inclusion \(\iota_{E,R}:E\to E\otimes_F R\), \(x\mapsto x\otimes1_R\). That inclusion is injective because \(F\) is a field and \(R\) is nontrivial: the structure map \(F\to R\) is injective, and tensoring the resulting exact sequence \(0\to F\to R\) over \(F\) with \(E\) preserves exactness. Supporting lemmas describe how entrywise ring homomorphisms interact with a twisted transpose and with the defining equation of certain subgroups of the general linear group.

Throughout, for a commutative ring \(A\) and a finite set \(I\), let \(\operatorname{GL}_I(A)\) be the group of invertible \(I\times I\) matrices over \(A\). For a ring homomorphism \(\varphi:A\to B\) of commutative rings, let \(\varphi(M)\) denote the matrix obtained by applying \(\varphi\) entrywise to a matrix \(M\) over \(A\). This entrywise operation defines a group homomorphism
\[
\operatorname{GL}_I(\varphi):\operatorname{GL}_I(A)\longrightarrow \operatorname{GL}_I(B)
\]
by applying \(\varphi\) to the underlying matrix of an invertible matrix. For an invertible matrix \(u\in\operatorname{GL}_I(A)\), we also write \(\varphi(u)\) for \(\varphi\) applied entrywise to the underlying matrix of \(u\). For a ring endomorphism \(\tau:A\to A\) and a matrix \(M=(m_{ij})\) of size \(P\times Q\) over \(A\), define the \(\tau\)-twisted transpose \(\Theta_\tau(M)\) to be the \(Q\times P\) matrix with entries
\[
\Theta_\tau(M)_{i j}=\tau(M_{j i}).
\]
For a finite set \(I\), a ring endomorphism \(\tau:A\to A\), and a matrix \(J\) of size \(I\times I\) over \(A\), set
\[
\mathcal U_\tau(J)=\{h\in\operatorname{GL}_I(A):\Theta_\tau(h)Jh=J\},
\]
where \(\Theta_\tau(h)\) and the occurrence of \(h\) in the product \(Jh\) denote the underlying matrix of the group element \(h\). This is a subgroup of \(\operatorname{GL}_I(A)\). Finally, for a field \(F\), a commutative \(F\)-algebra \(E\), and a commutative \(F\)-algebra \(R\), let
\[
\iota_{E,R}:E\longrightarrow E\otimes_F R,\qquad x\mapsto x\otimes1_R
\]
be the left scalar-extension inclusion.

<!-- lean: Formalism.UG.P.bc_coe -->
**Lemma 1 (Underlying matrix of the induced general linear map).** Let \(A\) and \(B\) be commutative rings, let \(I\) be a finite set, let \(\varphi:A\to B\) be a ring homomorphism, and let \(u\in\operatorname{GL}_I(A)\). Then the underlying matrix of \(\operatorname{GL}_I(\varphi)(u)\) is \(\varphi(u)\), the matrix obtained by applying \(\varphi\) entrywise to the underlying matrix of \(u\).

*Proof.* By definition, \(\operatorname{GL}_I(\varphi)\) is obtained by applying \(\varphi\) entrywise to the underlying matrix of an invertible matrix and regarding the resulting invertible matrix as an element of \(\operatorname{GL}_I(B)\). Hence the underlying matrix of \(\operatorname{GL}_I(\varphi)(u)\) is exactly the entrywise image \(\varphi(u)\) of the underlying matrix of \(u\). \(\square\)

<!-- lean: Formalism.UG.P.incl_cT_map -->
**Lemma 2 (Twisted transpose commutes with an intertwining ring homomorphism).** Let \(C\) and \(D\) be commutative rings, let \(P\) and \(Q\) be sets, let \(\alpha:C\to C\) and \(\beta:D\to D\) be ring endomorphisms, and let \(\psi:C\to D\) be a ring homomorphism satisfying
\[
\psi\circ\alpha=\beta\circ\psi.
\]
Then for every \(P\times Q\) matrix \(M\) over \(C\),
\[
\Theta_\beta(\psi(M))=\psi(\Theta_\alpha(M)).
\]

*Proof.* Compare entries. For \(i\in Q\) and \(j\in P\), the \((i,j)\)-entry of \(\Theta_\beta(\psi(M))\) is
\[
\beta(\psi(M_{j i})).
\]
The \((i,j)\)-entry of \(\psi(\Theta_\alpha(M))\) is
\[
\psi(\alpha(M_{j i})).
\]
The intertwining relation \(\psi\circ\alpha=\beta\circ\psi\) gives
\[
\beta(\psi(M_{j i}))=(\beta\circ\psi)(M_{j i})=(\psi\circ\alpha)(M_{j i})=\psi(\alpha(M_{j i})).
\]
Hence the two matrices have equal entries and are equal. \(\square\)

<!-- lean: Formalism.UG.P.bc_mem -->
**Lemma 3 (The induced general linear map preserves the defining subgroup).** Let \(R_0\) and \(S_0\) be commutative rings, let \(K\) be a finite set, let \(\mu:R_0\to R_0\) and \(\nu:S_0\to S_0\) be ring endomorphisms, and let \(\chi:R_0\to S_0\) be a ring homomorphism satisfying
\[
\chi\circ\mu=\nu\circ\chi.
\]
Let \(J\) be a \(K\times K\) matrix over \(R_0\). If \(h\in\mathcal U_\mu(J)\), then
\[
\operatorname{GL}_K(\chi)(h)\in\mathcal U_\nu(\chi(J)).
\]

*Proof.* Since \(h\in\mathcal U_\mu(J)\), the underlying matrix of \(h\) satisfies
\[
\Theta_\mu(h)Jh=J.
\]
By Lemma 1, the underlying matrix of \(\operatorname{GL}_K(\chi)(h)\) is \(\chi(h)\). By Lemma 2 applied to the intertwining relation \(\chi\circ\mu=\nu\circ\chi\), we have
\[
\Theta_\nu(\chi(h))=\chi(\Theta_\mu(h)).
\]
Because \(\chi\) is a ring homomorphism, entrywise application of \(\chi\) respects matrix multiplication, so
\[
\Theta_\nu(\chi(h))\,\chi(J)\,\chi(h)
=\chi(\Theta_\mu(h))\,\chi(J)\,\chi(h)
=\chi(\Theta_\mu(h)Jh)
=\chi(J).
\]
Thus the underlying matrix of \(\operatorname{GL}_K(\chi)(h)\) satisfies the defining equation of \(\mathcal U_\nu(\chi(J))\), as required. \(\square\)

<!-- lean: Formalism.UG.P.inclE_injective -->
**Lemma 4 (Injectivity of the scalar-extension inclusion).** Let \(F\) be a field, let \(E\) be a commutative \(F\)-algebra, and let \(R\) be a nontrivial commutative \(F\)-algebra. Then the map
\[
\iota_{E,R}:E\longrightarrow E\otimes_F R,\qquad x\mapsto x\otimes1_R
\]
is injective.

*Proof.* The structure map \(F\to R\), \(c\mapsto c\cdot1_R\), is injective. Indeed, its kernel is an ideal of the field \(F\). If the kernel were all of \(F\), then \(1_F\) would map to \(0_R\), forcing \(1_R=0_R\), contrary to the nontriviality of \(R\). Hence the kernel is \(0\), so \(F\to R\) is injective. Thus
\[
0\longrightarrow F\longrightarrow R
\]
is an exact sequence of \(F\)-modules. Since \(F\) is a field, all \(F\)-vector spaces are free, so tensoring over \(F\) with \(E\) preserves exactness. We therefore obtain the exact sequence
\[
0\longrightarrow E\otimes_F F\longrightarrow E\otimes_F R.
\]
Under the canonical isomorphism \(E\otimes_F F\cong E\), \(e\otimes c\mapsto c e\), the induced map is \(x\mapsto x\otimes1_R\). Hence \(\iota_{E,R}\) is injective. \(\square\)

**Definition (The proposition \(\mathrm{InclInj}\)).** Let \(\mathrm{InclInj}\) be the proposition that for every field \(F\), every commutative \(F\)-algebra \(E\), every finite set \(N\), and every nontrivial commutative \(F\)-algebra \(R\), the induced map
\[
\operatorname{GL}_N(\iota_{E,R}):\operatorname{GL}_N(E)\longrightarrow \operatorname{GL}_N(E\otimes_F R)
\]
is injective.

<!-- lean: Formalism.UG.P.UG_inclusion_injective -->
**Theorem 5 (Injectivity of the inclusion of general linear groups under scalar extension).** The proposition \(\mathrm{InclInj}\) holds.

*Proof.* Unfold \(\mathrm{InclInj}\). Let \(F\) be a field, let \(E\) be a commutative \(F\)-algebra, let \(N\) be a finite set, and let \(R\) be a nontrivial commutative \(F\)-algebra. Let \(g,g'\in\operatorname{GL}_N(E)\) and suppose that
\[
\operatorname{GL}_N(\iota_{E,R})(g)=\operatorname{GL}_N(\iota_{E,R})(g').
\]
Taking underlying matrices and using Lemma 1, we obtain
\[
\iota_{E,R}(g_{i j})=\iota_{E,R}(g'_{i j})
\]
for every \(i,j\in N\), where \(g_{i j}\) and \(g'_{i j}\) denote the entries of the underlying matrices. By Lemma 4, the map \(\iota_{E,R}\) is injective because \(R\) is nontrivial. Hence \(g_{i j}=g'_{i j}\) for all \(i,j\in N\). Thus the underlying matrices of \(g\) and \(g'\) are equal. Two units with the same underlying matrix are equal, so \(g=g'\). Therefore \(\operatorname{GL}_N(\iota_{E,R})\) is injective. This proves \(\mathrm{InclInj}\). \(\square\)
