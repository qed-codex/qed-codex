---
module: "src/Formalism/LocalToGlobal/Divisibility/GoodPartHermitianSpec.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines character idempotents, level idempotents, good idempotents, cut matrices and lattices, and a collection of proposition-valued specifications for Hermitian forms and lattices. Throughout, \(K\) is a field, sometimes a number field with a star operation \(a\mapsto a^\star\). For a group \(G\), \(K[G]\) denotes the monoid algebra; whenever a sum over \(G\) appears, \(G\) is finite. For a field \(K\) with star, \(\operatorname{cmMax}(K)\) is the subfield of elements \(a\in K\) such that for every ring homomorphism \(\sigma:K\to\mathbb C\), one has \(\sigma(a^\star)=\overline{\sigma(a)}\). An infinite place \(v_0\) is conjugation-compatible if \(v_0(a^\star)=\overline{v_0(a)}\) for all \(a\in K\).

A class-sum datum \(S\) consists of a finite set \(\mathrm{Cl}\) of classes, a finite-dimensional \(K\)-vector space \(V\) with a chosen \(K\)-basis \(b_V\) and a compatible \(\mathcal O_K\)-module structure, a pairing \(\langle-,-\rangle_S:V\times V\to K\) that is semilinear in the first variable and linear in the second, finite groups \(\Gamma_c\) with representations \(\rho_c:\Gamma_c\to GL_K(V)\), and \(\mathcal O_K\)-submodules \(N_c,D_c\le V\) for \(c\in\mathrm{Cl}\). The space \(\mathrm{Forms}(S)\) is the subspace of functions \(f:\mathrm{Cl}\to V\) satisfying \(\rho_c(\gamma)(f(c))=f(c)\) for all \(c\in\mathrm{Cl}\) and \(\gamma\in\Gamma_c\). Its dimension is \(d_S=\dim_K\mathrm{Forms}(S)\), and \(b_S\) is the chosen \(K\)-basis of \(\mathrm{Forms}(S)\): it is a basis all of whose coordinates lie in \(\operatorname{cmMax}(K)\) when such a basis exists, and otherwise it is any \(K\)-basis. The class-sum form on \(\mathrm{Forms}(S)\) is
\[
\langle f,g\rangle_{\mathrm{cs}}
=\sum_{c\in\mathrm{Cl}} w(c)^{-1}\langle f(c),g(c)\rangle_S,
\qquad w(c)=|\Gamma_c|,
\]
and \(H_S\) is its matrix in the basis \(b_S\). The map \(I_S:K^{d_S}\to(\mathrm{Cl}\to V)\) sends a coordinate vector to the corresponding form. Set \(N_S=\operatorname{valLatF}(I_S,(N_c)_{c\in\mathrm{Cl}})\) and \(D_S=\operatorname{valLatF}(I_S,(D_c)_{c\in\mathrm{Cl}})\), where \(\operatorname{valLatF}(I,A)=\{x:I(x)(c)\in A_c\text{ for all }c\}\). For a matrix \(E\in M_{n\times d}(K)\) and an \(\mathcal O_K\)-submodule \(A\le K^n\), set \(\operatorname{cutLat}(E,A)=\{x\in K^d:Ex\in A\}\). For a matrix \(Q\), \(\operatorname{hform}(Q)\) denotes the form \(x,y\mapsto x^{\mathsf H}Qy\). A matrix \(H\) is a class-sum matrix for \(I\) and weights \(g(c)\) if \(\langle x,y\rangle_H=\sum_c g(c)^{-1}\langle I(x)(c),I(y)(c)\rangle_S\). The predicate \(\operatorname{IsOrthProj}(H,E,\Pi)\) means \(\Pi E=1\) and \(E^{\mathsf H}H(1-E\Pi)=0\). An \(\mathcal O_K\)-submodule \(L\) of a \(K\)-vector space \(W\) is a *full \(\mathcal O_K\)-lattice* if it is finitely generated over \(\mathcal O_K\) and spans \(W\) over \(K\). For a submodule \(L\subseteq V\) and a form \(B\), the dual lattice is \(L^\vee_B=\{y:B(x,y)\in\mathcal O_K\text{ for all }x\in L\}\). The class-sum datum \(S\) is *good at level \(s\)* (for \(s\in\mathbb N\)) if: \(\langle-,-\rangle_S\) is Hermitian (i.e., \(\langle y,x\rangle_S = \langle x,y\rangle_S^\star\) for all \(x,y\in V\)) and nondegenerate; every \(\rho_c(\gamma)\) is an isometry for \(\langle-,-\rangle_S\); each \(N_c\) is a full \(\mathcal O_K\)-lattice in \(V\); \(D_c\subseteq N_c\); \(D_c\) is stable under every \(\rho_c(\gamma)\); \(0<s\); and for every \(c\), \(y\in N_c^\vee\) implies \(sy\in D_c\), while \(y\in D_c\) implies \(sy\in N_c^\vee\).

<!-- lean: Formalism.L2.DIV.IsAbsIrrChar -->
**Definition 1 (Absolutely irreducible character).** Let \(K\) be a field and \(G\) a finite group. A function \(\chi:G\to K\) is an absolutely irreducible character if there are \(n\) and an irreducible representation \(\rho:G\to GL_n(\overline K)\) over an algebraic closure \(\overline K\) of \(K\) such that for every \(t\in G\), the character of \(\rho(t)\) equals \(\chi(t)\) under the map \(K\hookrightarrow\overline K\).

<!-- lean: Formalism.L2.DIV.chiIdem -->
**Definition 2 (Character idempotent).** Let \(G\) be finite and \(\chi:G\to K\). Define
\[
e_\chi=\sum_{t\in G}\frac{\chi(1)}{|G|}\chi(t^{-1})\,t\in K[G],
\]
where \(1\) is the identity of \(G\).

<!-- lean: Formalism.L2.DIV.idemOf -->
**Definition 3 (Sum of character idempotents).** For a finite set \(X\) of functions \(G\to K\), define \(e_X=\sum_{\chi\in X}e_\chi\in K[G]\).

<!-- lean: Formalism.L2.DIV.lvlIdem -->
**Definition 4 (Level idempotent).** For a subgroup \(P\le G\) and a homomorphism \(\psi:P\to K^\times\), define
\[
e_{P,\psi}=\sum_{h\in P}\frac{1}{|P|}\psi(h^{-1})\,h\in K[G],
\]
viewing \(h\) as an element of \(G\) and \(\psi(h^{-1})\) as an element of \(K\).

<!-- lean: Formalism.L2.DIV.goodAt -->
**Definition 5 (Good idempotent at a level).** Define \(e_{X,P,\psi}=e_Xe_{P,\psi}\in K[G]\).

<!-- lean: Formalism.L2.DIV.gaStar -->
**Definition 6 (Star on the group algebra).** For \(u=\sum_{t\in G}u_t t\in K[G]\), define
\[
u^\dagger=\sum_{t\in G}u_t^\star\,t^{-1}.
\]

<!-- lean: Formalism.L2.DIV.subDim -->
**Definition 7 (Dimension of a subspace).** For a \(K\)-subspace \(Z\le K^n\), define \(d_Z=\dim_K Z\).

<!-- lean: Formalism.L2.DIV.SubHasRatBasis -->
**Definition 8 (Rational basis property).** A \(K\)-subspace \(Z\le K^n\) has a rational basis if it admits a \(K\)-basis \(b_1,\dots,b_{d_Z}\) such that every coordinate of every \(b_j\) lies in \(\operatorname{cmMax}(K)\).

<!-- lean: Formalism.L2.DIV.subBasis -->
**Definition 9 (Chosen basis of a subspace).** For \(Z\le K^n\), choose a \(K\)-basis of \(Z\) as follows: if \(Z\) has a rational basis, choose one; otherwise choose any \(K\)-basis. This is the chosen basis \(b^Z_1,\dots,b^Z_{d_Z}\).

<!-- lean: Formalism.L2.DIV.subE -->
**Definition 10 (Basis matrix of a subspace).** For \(Z\le K^n\), let \(E_Z\in M_{n\times d_Z}(K)\) be the matrix whose \(j\)-th column is the coordinate vector of \(b^Z_j\).

<!-- lean: Formalism.L2.DIV.imDim -->
**Definition 11 (Image dimension of a matrix).** For \(Q\in M_n(K)\), define \(d_Q=\dim_K\operatorname{im}(Q)\), where \(Q\) acts on \(K^n\).

<!-- lean: Formalism.L2.DIV.imE -->
**Definition 12 (Image basis matrix).** For \(Q\in M_n(K)\), define \(E_Q=E_{\operatorname{im}Q}\in M_{n\times d_Q}(K)\).

<!-- lean: Formalism.L2.DIV.orthPr -->
**Definition 13 (Oblique projection matrix).** For \(H\in M_n(K)\) and \(E\in M_{n\times d}(K)\), define
\[
\Pi(H,E)=(E^{\mathsf H}HE)^{-1}E^{\mathsf H}H\in M_{d\times n}(K),
\]
where \(E^{\mathsf H}\) is the conjugate transpose and the inverse is formal.

<!-- lean: Formalism.L2.DIV.CSD.actMat -->
**Definition 14 (Matrix of a group action).** Let \(S\) be a class-sum datum, let \(G\) be a group, and let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\). For \(t\in G\), let \(A_r(t)\) be the matrix of \(r(t)\) in the chosen basis \(b_S\) of \(\mathrm{Forms}(S)\).

<!-- lean: Formalism.L2.DIV.CSD.gaMat -->
**Definition 15 (Group-algebra action matrix).** Assume \(G\) is finite. For \(u=\sum_{t\in G}u_t t\in K[G]\), define \(M_r(u)=\sum_{t\in G}u_t A_r(t)\).

<!-- lean: Formalism.L2.DIV.CSD.ActGood -->
**Definition 16 (Good action).** Let \(S\) be a class-sum datum, let \(G\) be a group, and let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\). The action \(r\) is good if the following hold. First, for all \(t\in G\) and \(f,g\in\mathrm{Forms}(S)\),
\[
\langle r(t)f,r(t)g\rangle_{\mathrm{cs}}=\langle f,g\rangle_{\mathrm{cs}}.
\]
Second, for every \(t\in G\), if \(f\in\mathrm{Forms}(S)\) satisfies \(f(c)\in N_c\) for all \(c\), then \((r(t)f)(c)\in N_c\) for all \(c\). Third, the same stability holds with \(D_c\) in place of \(N_c\).

<!-- lean: Formalism.L2.DIV.CSD.ActRat -->
**Definition 17 (Rational action).** Let \(S\) be a class-sum datum, let \(G\) be a group, and let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\). The action \(r\) is rational if every entry of \(A_r(t)\) lies in \(\operatorname{cmMax}(K)\) for all \(t\in G\).

<!-- lean: Formalism.L2.DIV.CSD.cutDim -->
**Definition 18 (Cut dimension).** Assume \(G\) is finite. For \(u\in K[G]\), define \(d_{\mathrm{cut}}(u)=d_{M_r(u)}\).

<!-- lean: Formalism.L2.DIV.CSD.cutE -->
**Definition 19 (Cut basis matrix).** For \(u\in K[G]\), define \(E_{\mathrm{cut}}(u)=E_{M_r(u)}\in M_{d_S\times d_{\mathrm{cut}}(u)}(K)\).

<!-- lean: Formalism.L2.DIV.CSD.cutPr -->
**Definition 20 (Cut projection).** For \(u\in K[G]\), define \(\Pi_{\mathrm{cut}}(u)=\Pi(H_S,E_{\mathrm{cut}}(u))\in M_{d_{\mathrm{cut}}(u)\times d_S}(K)\).

<!-- lean: Formalism.L2.DIV.CSD.cutH -->
**Definition 21 (Cut Hermitian matrix).** For \(u\in K[G]\), define
\[
H_{\mathrm{cut}}(u)=E_{\mathrm{cut}}(u)^{\mathsf H}H_S E_{\mathrm{cut}}(u).
\]

<!-- lean: Formalism.L2.DIV.CSD.cutNab -->
**Definition 22 (Cut \(N\)-lattice).** For \(u\in K[G]\), define \(N_{\mathrm{cut}}(u)=\operatorname{cutLat}(E_{\mathrm{cut}}(u),N_S)\).

<!-- lean: Formalism.L2.DIV.CSD.cutDel -->
**Definition 23 (Cut \(D\)-lattice).** For \(u\in K[G]\), define \(D_{\mathrm{cut}}(u)=\operatorname{cutLat}(E_{\mathrm{cut}}(u),D_S)\).

<!-- lean: Formalism.L2.DIV.CSD.lvlPart -->
**Definition 24 (Level eigenspace).** Let \(S\) be a class-sum datum, let \(G\) be a finite group, let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\), let \(P\le G\), and let \(\psi:P\to K^\times\). Define
\[
W_{\mathrm{lvl}}(P,\psi)=\{x\in K^{d_S}: A_r(h)x=\psi(h)x\text{ for all }h\in P\},
\]
where \(h\in P\) is viewed in \(G\).

<!-- lean: Formalism.L2.DIV.CSD.lvlDim -->
**Definition 25 (Level dimension).** Assume \(G\) is finite. Define \(d_{\mathrm{lvl}}(P,\psi)=d_{\mathrm{cut}}(e_{P,\psi})\).

<!-- lean: Formalism.L2.DIV.CSD.lvlE -->
**Definition 26 (Level basis matrix).** Define \(E_{\mathrm{lvl}}(P,\psi)=E_{\mathrm{cut}}(e_{P,\psi})\).

<!-- lean: Formalism.L2.DIV.CSD.lvlPr -->
**Definition 27 (Level projection).** Define \(\Pi_{\mathrm{lvl}}(P,\psi)=\Pi_{\mathrm{cut}}(e_{P,\psi})\).

<!-- lean: Formalism.L2.DIV.CSD.lvlH -->
**Definition 28 (Level Hermitian matrix).** Define
\[
H_{\mathrm{lvl}}(P,\psi)=|P|^{-1}H_{\mathrm{cut}}(e_{P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.CSD.lvlNab -->
**Definition 29 (Level \(N\)-lattice).** Define \(N_{\mathrm{lvl}}(P,\psi)=N_{\mathrm{cut}}(e_{P,\psi})\).

<!-- lean: Formalism.L2.DIV.CSD.lvlDel -->
**Definition 30 (Level \(D\)-lattice).** Define \(D_{\mathrm{lvl}}(P,\psi)=D_{\mathrm{cut}}(e_{P,\psi})\).

<!-- lean: Formalism.L2.DIV.CSD.lvlI -->
**Definition 31 (Level inclusion map).** Define
\[
I_{\mathrm{lvl}}(P,\psi)=I_S\circ E_{\mathrm{lvl}}(P,\psi),
\]
where on the right \(E_{\mathrm{lvl}}(P,\psi)\) denotes the linear map \(x\mapsto E_{\mathrm{lvl}}(P,\psi)x\).

<!-- lean: Formalism.L2.DIV.CSD.lvlOp -->
**Definition 32 (Level operator).** For \(u\in K[G]\), define
\[
L_{\mathrm{lvl}}(P,\psi,u)
=\Pi_{\mathrm{lvl}}(P,\psi)M_r(u)E_{\mathrm{lvl}}(P,\psi).
\]

<!-- lean: Formalism.L2.DIV.CSD.BaseDimension -->
**Definition 33 (Good-part dimension).** Define
\[
d_0(X,P,\psi)=d_{\mathrm{cut}}(e_{X,P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.CSD.V0E -->
**Definition 34 (Good-part basis matrix).** Define
\[
E_0(X,P,\psi)=E_{\mathrm{cut}}(e_{X,P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.CSD.goodPartProjection -->
**Definition 35 (Good-part projection).** Define
\[
\Pi_0(X,P,\psi)=\Pi_{\mathrm{cut}}(e_{X,P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.CSD.goodPartHermitianForm -->
**Definition 36 (Good-part Hermitian matrix).** Define
\[
H_0(X,P,\psi)=|P|^{-1}H_{\mathrm{cut}}(e_{X,P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.CSD.Mt -->
**Definition 37 (Good-part \(N\)-lattice).** Define
\[
N_0(X,P,\psi)=N_{\mathrm{cut}}(e_{X,P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.CSD.MtDel -->
**Definition 38 (Good-part \(D\)-lattice).** Define
\[
D_0(X,P,\psi)=D_{\mathrm{cut}}(e_{X,P,\psi}).
\]

<!-- lean: Formalism.L2.DIV.IsProjElt -->
**Definition 39 (Projection element of level \(N\)).** For \(u\in K[G]\) and \(N\in\mathbb N\), say that \(u\) is a projection element of level \(N\) if \(u^2=u\), \(u^\dagger=u\), every coefficient \(u_t\) of \(u\) lies in \(\operatorname{cmMax}(K)\), and for every \(t\in G\) there exists \(b\in\mathcal O_K\) such that \(b=Nu_t\) in \(K\).

The following propositions are the named proposition-valued specifications of the module. They are stated, not proved.

<!-- lean: Formalism.L2.DIV.IdemOfSpec -->
**Proposition 40 (Character idempotent projection and centrality).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(G\) be finite, and let \(X\) be a finite set of absolutely irreducible characters \(G\to K\). Then \(e_X\) is a projection element of level \(|G|\), and \(e_X\) is central in \(K[G]\): \(u e_X=e_X u\) for every \(u\in K[G]\).

<!-- lean: Formalism.L2.DIV.IdemOfCentral -->
**Proposition 41 (Centrality in characteristic zero).** Let \(K\) be a field of characteristic zero, let \(G\) be finite, and let \(X\) be a finite set of absolutely irreducible characters \(G\to K\). Then \(e_X^2=e_X\), and \(e_X\) is central in \(K[G]\).

<!-- lean: Formalism.L2.DIV.IdemOfOrth -->
**Proposition 42 (Orthogonality of character idempotents).** Let \(K\) be a field of characteristic zero, let \(G\) be finite, and let \(X,Y\) be disjoint finite sets of absolutely irreducible characters \(G\to K\). Then \(e_Xe_Y=0\).

<!-- lean: Formalism.L2.DIV.LvlIdemSpec -->
**Proposition 43 (Level idempotent projection and eigencharacter).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(G\) be finite, let \(P\le G\), and let \(\psi:P\to K^\times\). Then \(e_{P,\psi}\) is a projection element of level \(|P|\), and for every \(h\in P\),
\[
h\,e_{P,\psi}=\psi(h)e_{P,\psi}
\]
in \(K[G]\), where \(h\) on the left denotes the basis element with coefficient \(1\).

<!-- lean: Formalism.L2.DIV.LvlIdemBot -->
**Proposition 44 (Trivial level at the bottom subgroup).** Let \(K\) be a field, let \(G\) be finite, and let \(\psi:\perp\to K^\times\) be a character of the trivial subgroup. Then \(e_{\perp,\psi}=1\).

<!-- lean: Formalism.L2.DIV.GoodAtSpec -->
**Proposition 45 (Good idempotent is a projection element).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(G\) be finite, let \(X\) be a finite set of absolutely irreducible characters \(G\to K\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then \(e_{X,P,\psi}\) is a projection element of level \(|G||P|\).

<!-- lean: Formalism.L2.DIV.SubESpec -->
**Proposition 46 (Subspace basis matrix realizes the subspace).** Let \(K\) be a field with star, let \(n\ge0\), and let \(Z\le K^n\) be a \(K\)-subspace. Then the linear map \(x\mapsto E_Zx\) is injective and has image \(Z\).

<!-- lean: Formalism.L2.DIV.ImESpec -->
**Proposition 47 (Image basis matrix realizes the image).** Let \(K\) be a field with star, let \(n\ge0\), and let \(Q\in M_n(K)\). Then the linear map \(x\mapsto E_Qx\) is injective and has image \(\operatorname{im}Q\).

<!-- lean: Formalism.L2.DIV.ImERat -->
**Proposition 48 (Rationality of image basis).** Let \(K\) be a field with star, let \(n\ge0\), and let \(Q\in M_n(K)\). If every entry of \(Q\) lies in \(\operatorname{cmMax}(K)\), then every entry of \(E_Q\) lies in \(\operatorname{cmMax}(K)\).

<!-- lean: Formalism.L2.DIV.ActMatSpec -->
**Proposition 49 (Matrix of the action intertwines the coordinate map).** Let \(S\) be a class-sum datum, let \(G\) be finite, let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\), let \(t\in G\), and let \(x\in K^{d_S}\). Then
\[
I_S(A_r(t)x)=r(t)\bigl(b_S^{-1}(x)\bigr),
\]
where \(b_S^{-1}(x)\) is the form in \(\mathrm{Forms}(S)\) whose coordinate vector in \(b_S\) is \(x\).

<!-- lean: Formalism.L2.DIV.GaMatHom -->
**Proposition 50 (Group-algebra action is unital and multiplicative).** Let \(S\) be a class-sum datum, let \(G\) be finite, and let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\). Then \(M_r(1)=I\), and for all \(u,v\in K[G]\),
\[
M_r(uv)=M_r(u)M_r(v).
\]

<!-- lean: Formalism.L2.DIV.GaMatAdj -->
**Proposition 51 (Adjointness of the group-algebra action).** Let \(S\) be a class-sum datum, let \(G\) be finite, and let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\). If \(r\) is good, then for every \(u\in K[G]\),
\[
M_r(u)^{\mathsf H}H_S=H_S M_r(u^\dagger).
\]

<!-- lean: Formalism.L2.DIV.ActLat -->
**Proposition 52 (Good actions preserve the lattices).** Let \(S\) be a class-sum datum, let \(G\) be finite, and let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\). If \(r\) is good, then for every \(t\in G\), the matrix \(A_r(t)\) preserves \(N_S\) and \(D_S\): if \(x\in N_S\), then \(A_r(t)x\in N_S\), and if \(x\in D_S\), then \(A_r(t)x\in D_S\).

<!-- lean: Formalism.L2.DIV.CutOrthProj -->
**Proposition 53 (Cut projection is orthogonal and reconstructs the idempotent).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(S\) be a class-sum datum such that \(H_S\) is positive definite after \(v_0\), let \(G\) be finite, let \(r\) be a good representation of \(G\) on \(\mathrm{Forms}(S)\), and let \(u\in K[G]\) satisfy \(u^2=u\) and \(u^\dagger=u\). Then
\[
\operatorname{IsOrthProj}\bigl(H_S,E_{\mathrm{cut}}(u),\Pi_{\mathrm{cut}}(u)\bigr)
\]
holds, and
\[
E_{\mathrm{cut}}(u)\Pi_{\mathrm{cut}}(u)=M_r(u).
\]

<!-- lean: Formalism.L2.DIV.LvlPartSpec -->
**Proposition 54 (Image of level idempotent is the level eigenspace).** Let \(S\) be a class-sum datum, let \(G\) be finite, let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then the range of the linear map \(x\mapsto M_r(e_{P,\psi})x\) is \(W_{\mathrm{lvl}}(P,\psi)\).

<!-- lean: Formalism.L2.DIV.LvlClassSum -->
**Proposition 55 (Class-sum formula and lattices at a level).** Let \(S\) be a class-sum datum, let \(G\) be finite, let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then \(I_{\mathrm{lvl}}(P,\psi)\) is injective; the matrix \(H_{\mathrm{lvl}}(P,\psi)\) is a class-sum matrix for \(I_{\mathrm{lvl}}(P,\psi)\) with weights \(g(c)=|P|w(c)\); and
\[
N_{\mathrm{lvl}}(P,\psi)=\operatorname{valLatF}\bigl(I_{\mathrm{lvl}}(P,\psi),(N_c)_{c\in\mathrm{Cl}}\bigr),
\qquad
D_{\mathrm{lvl}}(P,\psi)=\operatorname{valLatF}\bigl(I_{\mathrm{lvl}}(P,\psi),(D_c)_{c\in\mathrm{Cl}}\bigr).
\]

<!-- lean: Formalism.L2.DIV.LvlOpSpec -->
**Proposition 56 (Level operator intertwines and is multiplicative on the commutant).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(S\) be a class-sum datum such that \(H_S\) is positive definite after \(v_0\), let \(G\) be finite, let \(r\) be a good representation of \(G\) on \(\mathrm{Forms}(S)\), let \(P\le G\), let \(\psi:P\to K^\times\), and let \(u\in K[G]\) satisfy \(u e_{P,\psi}=e_{P,\psi}u\). Then
\[
E_{\mathrm{lvl}}(P,\psi)L_{\mathrm{lvl}}(P,\psi,u)
=M_r(u)E_{\mathrm{lvl}}(P,\psi),
\]
and for every \(v\in K[G]\),
\[
L_{\mathrm{lvl}}(P,\psi,vu)
=L_{\mathrm{lvl}}(P,\psi,v)L_{\mathrm{lvl}}(P,\psi,u).
\]

<!-- lean: Formalism.L2.DIV.LvlOpIntegral -->
**Proposition 57 (Integrality of the level operator on the lattices).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(S\) be a class-sum datum such that \(H_S\) is positive definite after \(v_0\), let \(G\) be finite, let \(r\) be a good representation of \(G\) on \(\mathrm{Forms}(S)\), let \(X\) be a finite set of absolutely irreducible characters \(G\to K\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then for every \(x\in N_{\mathrm{lvl}}(P,\psi)\),
\[
|G|\,L_{\mathrm{lvl}}(P,\psi,e_X)x\in N_{\mathrm{lvl}}(P,\psi),
\]
and for every \(x\in D_{\mathrm{lvl}}(P,\psi)\),
\[
|G|\,L_{\mathrm{lvl}}(P,\psi,e_X)x\in D_{\mathrm{lvl}}(P,\psi).
\]

<!-- lean: Formalism.L2.DIV.LvlDualLe -->
**Proposition 58 (Dual lattice inclusion at a level).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(S\) be a class-sum datum that is good at level \(s\) for some \(s\in\mathbb N\), and suppose \(H_S\) is positive definite after \(v_0\). Let \(G\) be finite, let \(r\) be a good representation of \(G\) on \(\mathrm{Forms}(S)\), let \(P\le G\), and let \(\psi:P\to K^\times\). If \(y\) lies in the dual of \(N_{\mathrm{lvl}}(P,\psi)\) with respect to \(\operatorname{hform}(H_{\mathrm{lvl}}(P,\psi))\), then \(sy\in D_{\mathrm{lvl}}(P,\psi)\).

<!-- lean: Formalism.L2.DIV.GoodPartSpec -->
**Proposition 59 (Good part as intersection).** Let \(S\) be a class-sum datum, let \(G\) be finite, let \(r\) be a representation of \(G\) on \(\mathrm{Forms}(S)\), let \(X\) be a finite set of absolutely irreducible characters \(G\to K\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then the range of the linear map \(x\mapsto E_0(X,P,\psi)x\) equals
\[
\operatorname{im}M_r(e_X)\cap W_{\mathrm{lvl}}(P,\psi).
\]

<!-- lean: Formalism.L2.DIV.GoodPartHermitianSpec -->
**Proposition 60 (Rationality and positivity of the good-part Hermitian form).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, and let \(S\) be a class-sum datum such that every entry of \(H_S\) lies in \(\operatorname{cmMax}(K)\) and \(H_S\) is positive definite at every infinite place. Let \(G\) be finite, let \(r\) be a rational representation of \(G\) on \(\mathrm{Forms}(S)\), let \(X\) be a finite set of absolutely irreducible characters \(G\to K\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then every entry of \(E_0(X,P,\psi)\) lies in \(\operatorname{cmMax}(K)\), every entry of \(H_0(X,P,\psi)\) lies in \(\operatorname{cmMax}(K)\), and for every infinite place \(v\), the matrix \(H_0(X,P,\psi)\) is positive definite after applying \(v\).

<!-- lean: Formalism.L2.DIV.BoundsIHyps -->
**Proposition 61 (Projection, integrality, and lattice-stability bounds).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(S\) be a class-sum datum such that \(H_S\) is positive definite after \(v_0\), let \(G\) be finite, let \(r\) be a good representation of \(G\) on \(\mathrm{Forms}(S)\), let \(X\) be a finite set of absolutely irreducible characters \(G\to K\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then the following hold.
First,
\[
\operatorname{IsOrthProj}\bigl(H_S,E_0(X,P,\psi),\Pi_0(X,P,\psi)\bigr).
\]
Second,
\[
E_0(X,P,\psi)\Pi_0(X,P,\psi)
=\sum_{t\in G}c_t A_r(t),
\]
where \(c_t\) is the coefficient of \(t\) in \(e_{X,P,\psi}\).
Third, for every \(t\in G\) there exists \(b\in\mathcal O_K\) such that \(b=|G||P|c_t\) in \(K\).
Fourth, for every \(t\in G\), the matrix \(A_r(t)\) preserves \(\operatorname{valLatF}(I_S,(D_c)_{c\in\mathrm{Cl}})\).

<!-- lean: Formalism.L2.DIV.BoundsIAt -->
**Proposition 62 (Lattice bounds for the good part).** Let \(K\) be a number field with star, let \(v_0\) be a conjugation-compatible infinite place, let \(S\) be a class-sum datum that is good at level \(s\) for some \(s\in\mathbb N\), and suppose \(H_S\) is positive definite after \(v_0\). Let \(G\) be finite, let \(r\) be a good representation of \(G\) on \(\mathrm{Forms}(S)\), let \(X\) be a finite set of absolutely irreducible characters \(G\to K\), let \(P\le G\), and let \(\psi:P\to K^\times\). Then \(N_S\) and \(N_0(X,P,\psi)\) are full \(\mathcal O_K\)-lattices; moreover, for every \(x\) in the dual of \(N_0(X,P,\psi)\) with respect to \(\operatorname{hform}(H_0(X,P,\psi))\), one has
\[
|G|s\,x\in N_0(X,P,\psi).
\]
