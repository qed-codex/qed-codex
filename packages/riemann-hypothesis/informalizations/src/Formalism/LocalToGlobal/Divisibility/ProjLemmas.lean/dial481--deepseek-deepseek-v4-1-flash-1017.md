---
module: "src/Formalism/LocalToGlobal/Divisibility/ProjLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the algebraic and matrix-theoretic core of the “good part” and “level” projection constructions for class-sum data over number fields. The central idea is to build idempotents in the group algebra from absolutely irreducible characters and from characters of subgroups, prove that these idempotents are self-adjoint, integral, and central in the relevant sense, and then use their matrix images to identify cut-out lattices and orthogonal projections. The main outputs are the specifications for the character idempotents, the level idempotents, the good-at idempotents, the good-part range decomposition, the Hermitian positive-definite form on the good part, the orthogonal projection condition, the level operator identities, the level class-sum identity, the level dual-lattice bound, and the integrality and bounds hypotheses. The final section checks the hypotheses in the regular representation of a finite group, including the case of the symmetric group on three letters over the rationals.

Throughout, \(K\) is a number field with a star involution, \(\mathcal O_K\) is its ring of integers, and
$$
\mathcal M_K=\{a\in K:\ \sigma(\star a)=\overline{\sigma(a)}\text{ for every field embedding }\sigma:K\to\mathbb C\}.
$$
An infinite place \(v_0\) is conjugation-compatible if its embedding satisfies \(v_0(\star a)=\overline{v_0(a)}\) for all \(a\in K\); this property is written \(\operatorname{IsConjAt}(v_0)\). For a finite group \(G\), \(K[G]\) denotes the monoid algebra, and \([t]\) denotes the basis element corresponding to \(t\in G\). The anti-involution \(\Theta\) on \(K[G]\) is defined by
$$
\Theta\Big(\sum_t a_t[t]\Big)=\sum_t \star(a_t)[t^{-1}].
$$
For a finite set \(X\) of functions \(G\to K\), the character idempotents and their sum are
$$
e_\chi=\sum_{t\in G}\frac{\chi(1)}{|G|}\,\chi(t^{-1})\,[t],
\qquad
e_X=\sum_{\chi\in X} e_\chi .
$$
A function \(\chi:G\to K\) is absolutely irreducible, written \(\operatorname{IsAbsIrrChar}(\chi)\), if there exist \(n\) and an irreducible representation \(\rho\) of \(G\) over the algebraic closure of \(K\) whose character equals the image of \(\chi\) under the embedding \(K\to\overline K\). For a subgroup \(P\le G\) and a character \(\psi:P\to K^\times\), the level idempotent is
$$
f_{P,\psi}=\sum_{h\in P}\frac{\psi(h^{-1})}{|P|}\,[h].
$$
The good-at element is
$$
g_{X,P,\psi}=e_X f_{P,\psi}.
$$
A class-sum datum \(S\) over \(K\) consists of a finite class set \(\mathcal C\), a finite-dimensional \(K\)-vector space \(V\) with a compatible \(\mathcal O_K\)-module structure, a Hermitian pairing on \(V\), finite groups \(\Gamma_c\), representations \(\rho_c\), and two families of \(\mathcal O_K\)-submodules \(\operatorname{Nab}_c\) and \(\operatorname{Del}_c\). Its space of invariant forms is denoted \(\operatorname{Forms}_S\), with dimension \(n_S=\dim_K\operatorname{Forms}_S\) and chosen basis \(b_S\) (chosen with coordinates in \(\mathcal M_K\) whenever such a basis exists). For \(x\in K^{n_S}\), let \(\phi_x\in\operatorname{Forms}_S\) denote the form whose coordinate vector in \(b_S\) is \(x\), and write \(I_S:K^{n_S}\to\prod_{c\in\mathcal C}V\) for the coordinate embedding sending \(x\) to \(\phi_x\). Write \(H_S\) for the Gram matrix of the class-sum pairing on \(b_S\). For a representation \(r:G\to \operatorname{GL}(\operatorname{Forms}_S)\), \(A_t\) denotes the matrix of \(r(t)\) in the basis \(b_S\), and for \(a=\sum_t a_t[t]\),
$$
G_a=\sum_t a_t A_t.
$$
The level part \(\operatorname{lvlPart}(P,\psi)\) is the common eigenspace of the matrices \(A_t\), \(t\in P\), on which \(A_t\) acts by the scalar \(\psi(t)\). The pullback lattices of \(S\) are
$$
\operatorname{nabLat}_S=\operatorname{valLatF}(I_S,\operatorname{Nab}),
\qquad
\operatorname{delLat}_S=\operatorname{valLatF}(I_S,\operatorname{Del}),
$$
where \(x\in\operatorname{valLatF}(I,N)\) means \(I(x)_c\in N_c\) for every \(c\). The weight of \(c\in\mathcal C\) is \(w_S(c)=|\Gamma_c|\), and for \(f,g\in\operatorname{Forms}_S\),
$$
\operatorname{csum}_S(f,g)=\sum_{c\in\mathcal C}\frac{1}{w_S(c)}\big\langle f(c),g(c)\big\rangle .
$$
A class-sum datum \(S\) is good of level \(s\) if its pairing is conjugate-symmetric (Hermitian-symmetric, i.e., \(\star\langle x,y\rangle=\langle y,x\rangle\)) and nondegenerate, invariant under all \(\Gamma_c\), each \(\operatorname{Nab}_c\) is a full \(\mathcal O_K\)-lattice in \(V\) (finitely generated over \(\mathcal O_K\) and spanning \(V\) over \(K\)), \(\operatorname{Del}_c\subseteq\operatorname{Nab}_c\), \(\operatorname{Del}_c\) is stable under \(\Gamma_c\), \(s>0\), and for every \(c\), the dual of \(\operatorname{Nab}_c\) under the pairing is contained in \(\operatorname{Del}_c\) after scaling by \(s\), and \(\operatorname{Del}_c\) is contained in that dual after scaling by \(s\). A representation \(r\) is action-good if it is unitary for the class-sum pairing \(\operatorname{csum}_S\) on \(\operatorname{Forms}_S\) and preserves both families \(\operatorname{Nab}_c\) and \(\operatorname{Del}_c\). It is action-rational if every entry of every matrix \(A_t\) lies in \(\mathcal M_K\). For an infinite place \(v\), a matrix \(H\) is positive definite at \(v\) if the matrix \(H\) with entries embedded by \(v\) is positive definite. For a matrix \(H\), we write
$$
h_H(y,x)=\star y\ \cdot\ (H x),
$$
where the dot product is the standard bilinear pairing on \(K^n\). For any subspace \(Z\le K^n\) of dimension \(d\), choose a basis \(b_1,\dots,b_d\) of \(Z\) (with all coordinates in \(\mathcal M_K\) whenever such a basis exists) and let \(E_Z\in M_{n\times d}(K)\) be the matrix whose \(j\)-th column is \(b_j\). For \(a\in K[G]\), the cut matrix and cut projection are
$$
E_a=E_{\operatorname{range}(G_a)},
\qquad
P_a=(E_a^{\mathsf H} H_S E_a)^{-1} E_a^{\mathsf H} H_S .
$$
For the level idempotent \(f_{P,\psi}\), we write
$$
E_{P,\psi}=E_{f_{P,\psi}},
\qquad
P_{P,\psi}=P_{f_{P,\psi}},
$$
and for \(a\in K[G]\),
$$
\operatorname{lvlOp}(a)=P_{P,\psi} G_a E_{P,\psi}.
$$
For the good-at idempotent \(g_{X,P,\psi}\), the **base dimension** of the good part is \(\dim_K\operatorname{range}(G_{g_{X,P,\psi}})\), and we write
$$
E_{X,P,\psi}=E_{g_{X,P,\psi}},
\qquad
P_{X,P,\psi}=P_{g_{X,P,\psi}},
$$
and the good-part Hermitian form is
$$
H_{X,P,\psi}=\frac{1}{|P|}\,E_{X,P,\psi}^{\mathsf H} H_S E_{X,P,\psi}.
$$
The cut lattice is
$$
M_{X,P,\psi}=\operatorname{cutLat}(E_{X,P,\psi},\operatorname{nabLat}_S),
$$
where \(x\in\operatorname{cutLat}(E,L)\) means \(E x\in L\). The level matrices and lattices are
$$
\operatorname{lvlH}=\frac{1}{|P|}\,E_{P,\psi}^{\mathsf H} H_S E_{P,\psi},
\qquad
\operatorname{lvlNab}=\operatorname{cutLat}(E_{P,\psi},\operatorname{nabLat}_S),
\qquad
\operatorname{lvlDel}=\operatorname{cutLat}(E_{P,\psi},\operatorname{delLat}_S),
$$
and \(\operatorname{lvlI}=I_S\circ E_{P,\psi}\).

## Subspace matrices and their images

<!-- lean: Formalism.L2.DIV.subE_mulVec -->
**Lemma 1 (The subspace matrix computes basis coordinates).** Let \(Z\le K^n\) be a linear subspace, let \(d=\dim_K Z\), and let \(b_1,\dots,b_d\) be the chosen basis of \(Z\). If \(E_Z\) is the \(n\times d\) matrix whose \(j\)-th column is \(b_j\), then for every \(x\in K^d\),
$$
E_Z x=\sum_{j=1}^d x_j b_j.
$$
Equivalently, the matrix of the inclusion \(Z\hookrightarrow K^n\) in the chosen bases sends the coordinate vector \(x\) to the corresponding element of \(Z\).

<!-- lean: Formalism.L2.DIV.subspace_image_spec -->
**Theorem 2 (Subspace image specification).** For every subspace \(Z\le K^n\), the map \(x\mapsto E_Z x\) is injective and its range is exactly \(Z\).

<!-- lean: Formalism.L2.DIV.image_idempotent_spec -->
**Theorem 3 (Image of a matrix as a subspace image).** For every square matrix \(e\), let \(Z\) be the range of \(e\). Then the matrix \(E_Z\) defined above is injective and its range is exactly the range of \(e\).

<!-- lean: Formalism.L2.DIV.subHasRat_of_span -->
**Lemma 4 (A spanning set with rational entries gives a rational basis).** Let \(Z\le K^n\) be spanned by a set \(T\) of vectors, and suppose every coordinate of every vector in \(T\) lies in \(\mathcal M_K\). Then \(Z\) has a basis all of whose coordinate entries lie in \(\mathcal M_K\).

<!-- lean: Formalism.L2.DIV.subE_rat -->
**Lemma 5 (Entries of the subspace matrix are rational).** If \(Z\le K^n\) has a basis with all entries in \(\mathcal M_K\), then every entry of \(E_Z\) lies in \(\mathcal M_K\).

<!-- lean: Formalism.L2.DIV.image_idempotent_rational -->
**Theorem 6 (Rationality of image matrices).** If a square matrix \(e\) has all entries in \(\mathcal M_K\), then the image matrix \(E_{\operatorname{range}(e)}\) also has all entries in \(\mathcal M_K\). The columns of \(e\) span the range of \(e\); applying Lemma 4 to this spanning set and then Lemma 5 proves the claim.

## Matrix action on class-sum data

<!-- lean: Formalism.L2.DIV.CSD.I_actMat -->
**Lemma 7 (The matrix action computes the representation action).** Let \(S\) be a class-sum datum, let \(r:G\to \operatorname{GL}(\operatorname{Forms}_S)\) be a representation, and let \(t\in G\). For every \(x\in K^{n_S}\),
$$
I_S(A_t x)=r(t)(\phi_x),
$$
where the right-hand side is regarded as an element of \(\prod_{c\in\mathcal C}V\).

<!-- lean: Formalism.L2.DIV.CSD.actHom -->
**Definition 8 (The matrix representation).** The map
$$
\operatorname{actHom}(r):G\to \operatorname{GL}_{n_S}(K),\qquad t\mapsto A_t
$$
is a group homomorphism. Its multiplicativity follows from the multiplicativity of \(r\) and the definition of matrix multiplication in the chosen basis.

<!-- lean: Formalism.L2.DIV.CSD.gaMat_eq_lift -->
**Lemma 9 (The group-algebra matrix is the lifted homomorphism).** For every \(a\in K[G]\),
$$
G_a=\sum_{t\in G}a_t A_t
$$
is the image of \(a\) under the algebra homomorphism \(K[G]\to M_{n_S}(K)\) induced by \(t\mapsto A_t\).

<!-- lean: Formalism.L2.DIV.action_matrix_spec -->
**Theorem 10 (Action-matrix specification).** For every class-sum datum \(S\), finite group \(G\), representation \(r\), element \(t\in G\), and vector \(x\in K^{n_S}\), one has
$$
I_S(A_t x)=r(t)(\phi_x).
$$
This is the global form of Lemma 7.

<!-- lean: Formalism.L2.DIV.group_action_matrix_hom -->
**Theorem 11 (The group-algebra matrix map is an algebra homomorphism).** The assignment \(a\mapsto G_a\) satisfies \(G_1=1\) and \(G_{ab}=G_aG_b\) for all \(a,b\in K[G]\).

<!-- lean: Formalism.L2.DIV.mem_valLatF -->
**Lemma 12 (Membership in the lattice pullback).** Let \(I:K^n\to\prod_{c\in\mathcal C}V\) be a \(K\)-linear map, and let \(N_c\le V\) be \(\mathcal O_K\)-submodules. For \(x\in K^n\),
$$
x\in I^{-1}\Big(\prod_c N_c\Big)
\iff
I(x)_c\in N_c\quad\text{for every }c.
$$
This is exactly the defining condition for the \(\mathcal O_K\)-submodule \(\operatorname{valLatF}(I,N)\).

<!-- lean: Formalism.L2.DIV.action_preserves_lattice -->
**Theorem 13 (The representation preserves the two lattices).** Assume \(r\) is action-good: it is unitary for the class-sum pairing \(\operatorname{csum}_S\) on \(\operatorname{Forms}_S\) and preserves both families \(\operatorname{Nab}_c\) and \(\operatorname{Del}_c\). Then for every \(t\in G\), the matrix \(A_t\) maps the lattice \(\operatorname{nabLat}_S\) into itself and the lattice \(\operatorname{delLat}_S\) into itself.

## Unitarity and adjointness of the matrix action

<!-- lean: Formalism.L2.DIV.CSD.actMat_unitary -->
**Theorem 14 (The action matrices are unitary).** If \(r\) is action-good, then for every \(t\in G\),
$$
A_t^{\mathsf H} H_S\,A_t=H_S.
$$

<!-- lean: Formalism.L2.DIV.CSD.actMat_mul_inv -->
**Theorem 15 (Inverse matrix relation).** For every \(t\in G\),
$$
A_tA_{t^{-1}}=1.
$$
This is immediate from the fact that \(t\mapsto A_t\) is a group homomorphism.

<!-- lean: Formalism.L2.DIV.CSD.actMat_adj -->
**Theorem 16 (Adjoint action formula).** If \(r\) is action-good, then for every \(t\in G\),
$$
A_t^{\mathsf H} H_S=H_S\,A_{t^{-1}}.
$$
The proof multiplies the unitarity identity of Theorem 14 on the right by \(A_{t^{-1}}\) and uses Theorem 15.

<!-- lean: Formalism.L2.DIV.group_action_matrix_adjoint -->
**Theorem 17 (Adjointness for the group-algebra matrix).** If \(r\) is action-good, then for every \(a\in K[G]\),
$$
G_a^{\mathsf H} H_S=H_S\,G_{\Theta(a)}.
$$
This is obtained from Theorem 16 by summing over the coefficients of \(a\) and using the definition of \(\Theta\).

## Level idempotents and their matrix images

<!-- lean: Formalism.L2.DIV.CSD.gaMat_lvlIdem -->
**Lemma 18 (The matrix of a level idempotent).** For a subgroup \(P\le G\) and a character \(\psi:P\to K^\times\),
$$
G_{f_{P,\psi}}
=
\sum_{h\in P}\frac{\psi(h^{-1})}{|P|}\,A_h.
$$

<!-- lean: Formalism.L2.DIV.CSD.actMat_mul_lvlIdem -->
**Lemma 19 (Eigenvalue action on the level idempotent).** For every \(k\in P\),
$$
A_kG_{f_{P,\psi}}=\psi(k)G_{f_{P,\psi}}.
$$

<!-- lean: Formalism.L2.DIV.CSD.lvlIdem_mulVec_of_mem -->
**Lemma 20 (The level idempotent fixes its level part).** If \(x\in \operatorname{lvlPart}(P,\psi)\), then
$$
G_{f_{P,\psi}}x=x.
$$

<!-- lean: Formalism.L2.DIV.level_part_spec -->
**Theorem 21 (Level-part specification).** The range of the linear map \(x\mapsto G_{f_{P,\psi}}x\) is exactly the level part \(\operatorname{lvlPart}(P,\psi)\). The proof uses Lemma 19 for one inclusion and Lemma 20 for the reverse inclusion.

## Coefficient formulas and the anti-involution

<!-- lean: Formalism.L2.DIV.coeff_mul_fin -->
**Lemma 22 (Coefficient formula for products).** For \(a,b\in K[G]\) and \(u\in G\),
$$
(ab)_u=\sum_{s\in G}a_s\,b_{s^{-1}u}.
$$

<!-- lean: Formalism.L2.DIV.eq_sum_single -->
**Lemma 23 (Expansion in group-algebra basis).** Every \(a\in K[G]\) satisfies
$$
a=\sum_{t\in G} a_t[t].
$$

<!-- lean: Formalism.L2.DIV.gaStar_add -->
**Lemma 24 (Additivity of the anti-involution).** For all \(a,b\in K[G]\),
$$
\Theta(a+b)=\Theta(a)+\Theta(b).
$$

<!-- lean: Formalism.L2.DIV.gaStar_zero -->
**Lemma 25 (The anti-involution fixes zero).** \(\Theta(0)=0\).

<!-- lean: Formalism.L2.DIV.gaStar_single -->
**Lemma 26 (The anti-involution on basis elements).** For \(t\in G\) and \(x\in K\),
$$
\Theta(x[t])=\star(x)[t^{-1}].
$$

<!-- lean: Formalism.L2.DIV.gaStar_sum -->
**Lemma 27 (The anti-involution commutes with finite sums).** For every finite set \(I\) and family \((a_i)_{i\in I}\) in \(K[G]\),
$$
\Theta\Big(\sum_{i\in I}a_i\Big)=\sum_{i\in I}\Theta(a_i).
$$

<!-- lean: Formalism.L2.DIV.gaStar_mul -->
**Lemma 28 (The anti-involution reverses products).** For all \(a,b\in K[G]\),
$$
\Theta(ab)=\Theta(b)\Theta(a).
$$

<!-- lean: Formalism.L2.DIV.level_idempotent_bot -->
**Lemma 29 (The level idempotent of the trivial subgroup is one).** For the trivial subgroup \(\{1\}\) and any character \(\psi\),
$$
f_{\{1\},\psi}=1.
$$

<!-- lean: Formalism.L2.DIV.single_mul_lvlIdem -->
**Lemma 30 (Multiplying a basis element by a level idempotent).** For \(h\in P\),
$$
[h]\,f_{P,\psi}=\psi(h)f_{P,\psi}.
$$

<!-- lean: Formalism.L2.DIV.lvlIdem_idem -->
**Lemma 31 (Level idempotents are idempotent).** If \(K\) has characteristic zero, then
$$
f_{P,\psi}^2=f_{P,\psi}.
$$

<!-- lean: Formalism.L2.DIV.coeff_lvlIdem -->
**Lemma 32 (Coefficients of a level idempotent).** For every \(t\in G\), either there exists \(h\in P\) with \(h=t\) and
$$
(f_{P,\psi})_t=\frac{\psi(h^{-1})}{|P|},
$$
or else \((f_{P,\psi})_t=0\).

<!-- lean: Formalism.L2.DIV.star_of_pow_eq_one -->
**Lemma 33 (Roots of unity are inverted by the star involution).** Let \(v_0\) be conjugation-compatible. If \(n\ne0\) and \(u^n=1\) in \(K\), then
$$
\star u=u^{-1}.
$$

<!-- lean: Formalism.L2.DIV.mem_cmMax_of_pow_eq_one -->
**Lemma 34 (Roots of unity lie in the maximal CM subfield).** Under the same hypotheses as Lemma 33, every root of unity \(u\) lies in \(\mathcal M_K\).

<!-- lean: Formalism.L2.DIV.exists_int_of_pow_eq_one -->
**Lemma 35 (Roots of unity are algebraic integers).** If \(n\ne0\) and \(u^n=1\) in \(K\), then there exists \(b\in\mathcal O_K\) with \(b=u\) in \(K\).

<!-- lean: Formalism.L2.DIV.psi_pow -->
**Lemma 36 (Values of a character of a finite subgroup are roots of unity).** For every \(h\in P\),
$$
\psi(h)^{|P|}=1.
$$

<!-- lean: Formalism.L2.DIV.level_idempotent_spec -->
**Theorem 37 (Level-idempotent specification).** Let \(v_0\) be conjugation-compatible. Then \(f_{P,\psi}\) is a projection:
$$
f_{P,\psi}^2=f_{P,\psi},\qquad
\Theta(f_{P,\psi})=f_{P,\psi},
$$
all of its coefficients lie in \(\mathcal M_K\), and \(|P|\) times every coefficient is algebraic integral. Moreover, for every \(h\in P\),
$$
[h]f_{P,\psi}=\psi(h)f_{P,\psi}.
$$
The proof uses Lemmas 31, 32, 33, 34, 35, and 36.

## Characters, integrality, and idempotents

<!-- lean: Formalism.L2.DIV.IsAbsIrrChar.map_inv -->
**Lemma 38 (Inverse values under complex embeddings).** If \(\chi:G\to K\) is an absolutely irreducible character and \(\sigma:K\to\mathbb C\) is a field embedding, then
$$
\sigma(\chi(t^{-1}))=\overline{\sigma(\chi(t))}.
$$
The proof applies the matrix trace identity for a finite-order matrix to the image of \(t\) and uses that its order divides \(|G|\).

<!-- lean: Formalism.L2.DIV.goodAtSpec_of -->
**Theorem 39 (The good-at element is a projection).** Assume the character-idempotent specification and the level-idempotent specification. Let \(v_0\) be conjugation-compatible, let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the product
$$
g_{X,P,\psi}=e_Xf_{P,\psi}
$$
is idempotent, self-adjoint under \(\Theta\), has coefficients in \(\mathcal M_K\), and has \(|G||P|\) times each coefficient algebraic integral.

<!-- lean: Formalism.L2.DIV.trace_isIntegral_of_pow_eq_one -->
**Lemma 40 (Trace of a finite-order operator is integral).** Let \(k\) be algebraically closed, let \(V\) be finite-dimensional over \(k\), and let \(f\in\operatorname{End}_k(V)\). If \(N\ne0\) and \(f^N=1\), then \(\operatorname{tr}(f)\) is an algebraic integer over \(\mathbb Z\).

<!-- lean: Formalism.L2.DIV.IsAbsIrrChar.conj -->
**Lemma 41 (Absolutely irreducible characters are central).** For all \(s,t\in G\),
$$
\chi(sts^{-1})=\chi(t).
$$

<!-- lean: Formalism.L2.DIV.IsAbsIrrChar.isIntegral -->
**Lemma 42 (Character values are algebraic integers).** For every \(t\in G\), \(\chi(t)\) is algebraic integral over \(\mathbb Z\).

<!-- lean: Formalism.L2.DIV.chiIdem_comm_single -->
**Lemma 43 (A central character idempotent commutes with basis elements).** If \(\chi(sts^{-1})=\chi(t)\) for all \(s,t\in G\), then for every \(s\in G\) and \(x\in K\),
$$
[s]x\,e_\chi=e_\chi\,[s]x.
$$

<!-- lean: Formalism.L2.DIV.idemOf_central -->
**Lemma 44 (The sum of absolutely irreducible character idempotents is central).** If every \(\chi\in X\) is absolutely irreducible, then \(e_X\) commutes with every element of \(K[G]\).

<!-- lean: Formalism.L2.DIV.coeff_chiIdem -->
**Lemma 45 (Coefficient formula for a character idempotent).** For every \(t\in G\),
$$
(e_\chi)_t=\frac{\chi(1)}{|G|}\,\chi(t^{-1}).
$$

<!-- lean: Formalism.L2.DIV.coeff_idemOf -->
**Lemma 46 (Coefficient formula for a sum of character idempotents).** For every \(t\in G\),
$$
(e_X)_t=\sum_{\chi\in X}\frac{\chi(1)}{|G|}\,\chi(t^{-1}).
$$

<!-- lean: Formalism.L2.DIV.idemOf_integral -->
**Lemma 47 (Integrality of the summed character idempotent).** If every \(\chi\in X\) is absolutely irreducible, then for every \(t\in G\) there exists \(b\in\mathcal O_K\) with
$$
b=|G|\,(e_X)_t.
$$

<!-- lean: Formalism.L2.DIV.trace_inv_of_pow_eq_one -->
**Lemma 48 (Trace of an inverse matrix).** Let \(B,C\) be complex square matrices of the same size. If \(N\ne0\), \(B^N=1\), and \(CB=1\), then
$$
\operatorname{tr}(C)=\overline{\operatorname{tr}(B)}.
$$

<!-- lean: Formalism.L2.DIV.IsAbsIrrChar.star_eq -->
**Lemma 49 (Star inversion of character values).** Let \(v_0\) be conjugation-compatible. If \(\chi\) is absolutely irreducible, then for every \(t\in G\),
$$
\star\chi(t)=\chi(t^{-1}).
$$

<!-- lean: Formalism.L2.DIV.IsAbsIrrChar.mem_cmMax -->
**Lemma 50 (Character values lie in the maximal CM subfield).** Under the hypotheses of Lemma 49, every value \(\chi(t)\) lies in \(\mathcal M_K\).

<!-- lean: Formalism.L2.DIV.chiIdem_selfAdj -->
**Lemma 51 (Character idempotents are self-adjoint).** Let \(v_0\) be conjugation-compatible. If \(\chi\) is absolutely irreducible, then
$$
\Theta(e_\chi)=e_\chi.
$$

<!-- lean: Formalism.L2.DIV.idemOfSpec_of -->
**Theorem 52 (Idempotent specification from idempotence).** Suppose that over every field of characteristic zero, for every finite group \(G\) and every finite set \(X\) of absolutely irreducible characters, the element \(e_X\) is idempotent. Then the full idempotent specification holds: for every conjugation-compatible infinite place \(v_0\) and every finite set \(X\) of absolutely irreducible characters, \(e_X\) is a projection, self-adjoint under \(\Theta\), has coefficients in \(\mathcal M_K\), has \(|G|\) times each coefficient algebraic integral, and is central.

<!-- lean: Formalism.L2.DIV.schur_scalar -->
**Lemma 53 (Schur’s lemma).** Let \(k\) be algebraically closed, let \(V\) be a finite-dimensional \(k\)-vector space, and let \(\rho:G\to \operatorname{GL}(V)\) be an irreducible representation. Every \(G\)-equivariant linear endomorphism \(T:V\to V\) is a scalar multiple of the identity.

<!-- lean: Formalism.L2.DIV.convA -->
**Lemma 54 (Convolution identity for a central function).** Let \(k\) be algebraically closed, let \(\rho\) be a finite-dimensional irreducible representation of a finite group \(G\), and let \(\varphi:G\to k\) satisfy \(\varphi(gsg^{-1})=\varphi(s)\) for all \(g,s\in G\). Then for every \(u\in G\),
$$
\Big(\sum_{s\in G}\varphi(s)\operatorname{tr}\rho(su)\Big)\dim_k V
=
\Big(\sum_{s\in G}\varphi(s)\operatorname{tr}\rho(s)\Big)\operatorname{tr}\rho(u).
$$
The proof averages the operators \(\rho(s)\) with coefficients \(\varphi(s)\) and applies Schur’s lemma.

<!-- lean: Formalism.L2.DIV.conv_char -->
**Theorem 55 (Character orthogonality).** Let \(K\) have characteristic zero. If \(\chi,\chi'\) are absolutely irreducible characters, then for every \(u\in G\),
$$
\Big(\sum_{s\in G}\chi(s^{-1})\chi'(su)\Big)\chi'(1)
=
\begin{cases}
|G|\,\chi'(u),&\chi=\chi',\\
0,&\chi\ne\chi'.
\end{cases}
$$
This is obtained from Lemma 54 applied to the irreducible representation underlying \(\chi'\) and the central function \(s\mapsto \chi(s^{-1})\).

<!-- lean: Formalism.L2.DIV.chiIdem_mul -->
**Theorem 56 (Multiplication of character idempotents).** If \(\chi,\chi'\) are absolutely irreducible, then
$$
e_\chi e_{\chi'}=
\begin{cases}
e_{\chi'},&\chi=\chi',\\
0,&\chi\ne\chi'.
\end{cases}
$$
The proof expands the product using Lemma 22 and evaluates the coefficient sum by Theorem 55.

<!-- lean: Formalism.L2.DIV.idemOf_mul_self -->
**Theorem 57 (The sum of character idempotents is idempotent).** If every \(\chi\in X\) is absolutely irreducible, then
$$
e_X^2=e_X.
$$

<!-- lean: Formalism.L2.DIV.idempotent_spec -->
**Theorem 58 (Full idempotent specification).** Let \(v_0\) be conjugation-compatible and let \(X\) be a finite set of absolutely irreducible characters. Then \(e_X\) is idempotent, self-adjoint under \(\Theta\), has coefficients in \(\mathcal M_K\), has \(|G|\) times each coefficient algebraic integral, and is central in \(K[G]\). This is the concrete form of the idempotent specification.

<!-- lean: Formalism.L2.DIV.good_at_spec -->
**Theorem 59 (Good-at specification).** Let \(v_0\) be conjugation-compatible and let \(X\) be a finite set of absolutely irreducible characters. For every subgroup \(P\le G\) and character \(\psi:P\to K^\times\), the product \(g_{X,P,\psi}=e_Xf_{P,\psi}\) is idempotent, self-adjoint under \(\Theta\), has coefficients in \(\mathcal M_K\), and has \(|G||P|\) times each coefficient algebraic integral.

## The good-part range and Hermitian form

<!-- lean: Formalism.L2.DIV.range_V0E -->
**Theorem 60 (Range of the good-part matrix).** Assume \(e_X^2=e_X\) and \(f_{P,\psi}\) commutes with \(e_X\). Then
$$
\operatorname{range}(E_{X,P,\psi})
=
\operatorname{range}(G_{e_X})\cap \operatorname{lvlPart}(P,\psi).
$$
Here \(E_{X,P,\psi}\) is the basis matrix for the range of \(G_{g_{X,P,\psi}}\).

<!-- lean: Formalism.L2.DIV.good_part_spec_of_central -->
**Theorem 61 (Good-part specification from centrality).** If every \(e_X\) is central and idempotent, then for every finite set \(X\) of absolutely irreducible characters, every subgroup \(P\le G\), and every character \(\psi:P\to K^\times\), the range of the good-part matrix equals the intersection of the range of \(G_{e_X}\) with the level part.

<!-- lean: Formalism.L2.DIV.star_mem_cmMax -->
**Lemma 62 (The maximal CM subfield is star-stable).** If \(a\in\mathcal M_K\), then \(\star a\in\mathcal M_K\).

<!-- lean: Formalism.L2.DIV.map_injective_of_injective -->
**Lemma 63 (Injectivity is preserved by complex embeddings).** Let \(E\) be an \(n\times d\) matrix over \(K\) such that \(x\mapsto Ex\) is injective. For every field embedding \(\sigma:K\to\mathbb C\), the matrix obtained by applying \(\sigma\) entrywise to \(E\) is also injective as a linear map.

<!-- lean: Formalism.L2.DIV.cut_posDef -->
**Lemma 64 (Positive definiteness of the cut form).** Let \(H\) be an \(n\times n\) matrix and let \(E\) be an \(n\times d\) matrix. Assume \(x\mapsto Ex\) is injective, every entry of \(E\) lies in \(\mathcal M_K\), \(N\) is a positive integer, and \(v\) is an infinite place such that the embedded matrix \(H\) at \(v\) is positive definite. Then
$$
\frac1N\,E^{\mathsf H}HE
$$
is positive definite at \(v\).

<!-- lean: Formalism.L2.DIV.gaMat_rat -->
**Lemma 65 (Rationality of group-algebra matrices).** If the representation is action-rational, meaning every entry of every \(A_t\) lies in \(\mathcal M_K\), and if every coefficient of \(a\in K[G]\) lies in \(\mathcal M_K\), then every entry of \(G_a\) lies in \(\mathcal M_K\).

<!-- lean: Formalism.L2.DIV.good_part_hermitian_of_spec -->
**Theorem 66 (Good-part Hermitian specification).** Assume the good-at specification. Let \(v_0\) be conjugation-compatible, let \(S\) be a class-sum datum whose \(H_S\) has entries in \(\mathcal M_K\) and is positive definite at every infinite place, and let \(r\) be action-rational. Let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the good-part matrix \(E_{X,P,\psi}\) has entries in \(\mathcal M_K\), the Hermitian form
$$
H_{X,P,\psi}=\frac1{|P|}\,E_{X,P,\psi}^{\mathsf H} H_S\,E_{X,P,\psi}
$$
has entries in \(\mathcal M_K\), and it is positive definite at every infinite place.

## Projection, level operators, and lattice bounds

<!-- lean: Formalism.L2.DIV.lvlOpSpec_of -->
**Theorem 67 (Level-operator specification).** Assume the orthogonal-projection specification and the level-idempotent specification. Let \(v_0\) be conjugation-compatible, let \(S\) have \(H_S\) positive definite at \(v_0\), and let \(r\) be action-good. If \(a\in K[G]\) commutes with \(f_{P,\psi}\), then the level operator
$$
\operatorname{lvlOp}(a)=P_{P,\psi}\,G_a\,E_{P,\psi}
$$
satisfies
$$
E_{P,\psi}\,\operatorname{lvlOp}(a)=G_a\,E_{P,\psi},
$$
and for all \(b\in K[G]\),
$$
\operatorname{lvlOp}(ba)=\operatorname{lvlOp}(b)\operatorname{lvlOp}(a).
$$

<!-- lean: Formalism.L2.DIV.exists_mul_of_range_le -->
**Lemma 68 (Range inclusion gives a matrix factorization).** For matrices \(A\) and \(B\) over a field, if the range of \(x\mapsto Bx\) is contained in the range of \(x\mapsto Ax\), then there exists a matrix \(C\) with \(B=AC\).

<!-- lean: Formalism.L2.DIV.cutOrthProj_of -->
**Theorem 69 (Orthogonal-projection specification).** Assume the image-matrix specification, the group-algebra homomorphism property, and the adjointness property. Let \(v_0\) be conjugation-compatible, let \(S\) have \(H_S\) positive definite at \(v_0\), and let \(r\) be action-good. If \(a\in K[G]\) is idempotent and self-adjoint under \(\Theta\), then the cut matrix \(E_a\) and the cut projection \(P_a\) satisfy
$$
P_aE_a=1,\qquad
E_a^{\mathsf H}H_S\,(1-E_aP_a)=0,
$$
and
$$
E_aP_a=G_a.
$$
Thus \(P_a\) is the orthogonal projection onto the range of \(E_a\) with respect to the form \(H_S\).

<!-- lean: Formalism.L2.DIV.boundsIHyps_of -->
**Theorem 70 (Integrality and lattice-bound hypotheses).** Assume the orthogonal-projection specification, the good-at specification, and preservation of the two lattices. Let \(v_0\) be conjugation-compatible, let \(S\) have \(H\) positive definite at \(v_0\), let \(r\) be action-good, let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the good-part projection is orthogonal, the matrix identity
$$
E_{X,P,\psi}P_{X,P,\psi}
=
\sum_{t\in G}(g_{X,P,\psi})_t A_t
$$
holds, every \(|G||P|(g_{X,P,\psi})_t\) is algebraic integral, and the Del lattice is stable under the action matrices.

<!-- lean: Formalism.L2.DIV.mem_dual_iff -->
**Lemma 71 (Membership in a dual submodule).** For a sesquilinear form \(h:K^n\times K^n\to K\) (conjugate-linear in the first variable and linear in the second), an \(\mathcal O_K\)-submodule \(L\le K^n\), and \(x\in K^n\),
$$
x\in L^\ast_h
\iff
h(y,x)\in \mathcal O_K\quad\text{for every }y\in L.
$$
Here the unit lattice on the right is the \(\mathcal O_K\)-submodule of \(K\) generated by \(1\).

<!-- lean: Formalism.L2.DIV.hform_smul -->
**Lemma 72 (Scaling the form).** For a matrix \(H\), a scalar \(c\in K\), and vectors \(y,x\),
$$
h_{cH}(y,x)=h_H(y,cx).
$$

<!-- lean: Formalism.L2.DIV.boundsIAt_of -->
**Theorem 73 (Local lattice bounds at an infinite place).** Assume the integrality and lattice-bound hypotheses. Let \(v_0\) be conjugation-compatible, let \(S\) be good of level \(s\), let \(H\) be positive definite at \(v_0\), let \(r\) be action-good, let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the lattice \(\operatorname{nabLat}_S\) is a lattice, the cut lattice \(M_{X,P,\psi}\) is a lattice, and if \(x\) lies in the dual of \(M_{X,P,\psi}\) under the good-part Hermitian form \(H_{X,P,\psi}\), then
$$
|G|\,s\,x\in M_{X,P,\psi}.
$$

<!-- lean: Formalism.L2.DIV.lvlDualLe_of -->
**Theorem 74 (Level dual-lattice bound).** Assume the orthogonal-projection specification, the level-idempotent specification, and preservation of the two lattices. Let \(v_0\) be conjugation-compatible, let \(S\) be good of level \(s\), let \(H\) be positive definite at \(v_0\), and let \(r\) be action-good. If \(y\) lies in the dual of the level Nab lattice under the level Hermitian form, then
$$
s y\in \operatorname{lvlDel}(P,\psi).
$$

<!-- lean: Formalism.L2.DIV.hform_cut -->
**Lemma 75 (The cut form).** For matrices \(H\) and \(E\) and vectors \(x,y\),
$$
h_{E^{\mathsf H}HE}(x,y)=h_H(Ex,Ey).
$$

<!-- lean: Formalism.L2.DIV.lvlClassSum_of -->
**Theorem 76 (Level class-sum identity).** Assume the image-matrix specification. For every class-sum datum \(S\), representation \(r\), subgroup \(P\), and character \(\psi\), the level map \(\operatorname{lvlI}\) is injective, and
$$
h_{\operatorname{lvlH}}(x,y)
=
\sum_{c\in\mathcal C}\frac1{|P|\,w_S(c)}
\big\langle \operatorname{lvlI}(x)_c,\operatorname{lvlI}(y)_c\big\rangle .
$$
Moreover, the level Nab and Del lattices are exactly the pullbacks of the original Nab and Del lattices under \(\operatorname{lvlI}\).

<!-- lean: Formalism.L2.DIV.idempotent_central -->
**Theorem 77 (Character idempotents are central).** For every finite set \(X\) of absolutely irreducible characters, \(e_X\) is idempotent and central in \(K[G]\).

<!-- lean: Formalism.L2.DIV.orthogonal_projection_spec -->
**Theorem 78 (Orthogonal projections exist for cut idempotents).** Let \(v_0\) be conjugation-compatible, let \(S\) have \(H_S\) positive definite at \(v_0\), and let \(r\) be action-good. For every idempotent and self-adjoint \(a\in K[G]\), the cut matrix \(E_a\) and cut projection \(P_a\) form an orthogonal projection for the form \(H_S\), and \(E_aP_a=G_a\).

<!-- lean: Formalism.L2.DIV.good_part_spec -->
**Theorem 79 (Good-part range decomposition).** For every finite set \(X\) of absolutely irreducible characters, every subgroup \(P\le G\), and every character \(\psi:P\to K^\times\), the range of the good-part matrix \(E_{X,P,\psi}\) is the intersection of the range of \(G_{e_X}\) with the level part.

<!-- lean: Formalism.L2.DIV.good_part_hermitian_spec -->
**Theorem 80 (Good-part Hermitian form is rational and positive definite).** Let \(v_0\) be conjugation-compatible, let \(S\) have \(H_S\) entries in \(\mathcal M_K\) and \(H_S\) positive definite at every infinite place, and let \(r\) be action-rational. Let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the good-part matrix \(E_{X,P,\psi}\) and the good-part Hermitian form \(H_{X,P,\psi}\) have entries in \(\mathcal M_K\), and the form is positive definite at every infinite place.

<!-- lean: Formalism.L2.DIV.level_class_sum -->
**Theorem 81 (Level class-sum identity, global form).** For every class-sum datum \(S\), representation \(r\), subgroup \(P\), and character \(\psi\), the level map \(\operatorname{lvlI}\) is injective, the level class-sum identity of Theorem 76 holds, and the level Nab and Del lattices are the pullbacks of the original ones.

<!-- lean: Formalism.L2.DIV.level_operator_spec -->
**Theorem 82 (Level operator identities).** Let \(v_0\) be conjugation-compatible, let \(S\) have \(H_S\) positive definite at \(v_0\), and let \(r\) be action-good. For every \(a\in K[G]\) commuting with \(f_{P,\psi}\), the level operator satisfies
$$
E_{P,\psi}\,\operatorname{lvlOp}(a)=G_a\,E_{P,\psi},
\qquad
\operatorname{lvlOp}(ba)=\operatorname{lvlOp}(b)\operatorname{lvlOp}(a).
$$

<!-- lean: Formalism.L2.DIV.level_dual_lattice_le -->
**Theorem 83 (Level dual-lattice inclusion).** Let \(v_0\) be conjugation-compatible, let \(S\) be good of level \(s\), let \(H\) be positive definite at \(v_0\), and let \(r\) be action-good. If \(y\) lies in the dual of the level Nab lattice under the level Hermitian form, then \(s y\) lies in the level Del lattice.

<!-- lean: Formalism.L2.DIV.level_operator_integral -->
**Theorem 84 (Integrality and bounds for the level operator).** Let \(v_0\) be conjugation-compatible, let \(S\) have \(H\) positive definite at \(v_0\), let \(r\) be action-good, let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the good-part projection is orthogonal, the good-part matrix factorization holds, all scaled coefficients \(|G||P|(g_{X,P,\psi})_t\) are algebraic integral, and the Del lattice is stable under the action matrices.

<!-- lean: Formalism.L2.DIV.local_bounds_first -->
**Theorem 85 (Local bounds at an infinite place).** Let \(v_0\) be conjugation-compatible, let \(S\) be good of level \(s\), let \(H\) be positive definite at \(v_0\), let \(r\) be action-good, let \(X\) be a finite set of absolutely irreducible characters, let \(P\le G\), and let \(\psi:P\to K^\times\). Then the Nab lattice and the cut lattice \(M_{X,P,\psi}\) are lattices, and the dual of \(M_{X,P,\psi}\) under the good-part form is contained in \(M_{X,P,\psi}\) after scaling by \(|G|s\).

## The regular-representation test case

<!-- lean: Formalism.L2.DIV.Test.stdPair -->
**Definition 86 (The standard Hermitian pairing on \(K\)).** The map
$$
\langle x,y\rangle_K=\star(x)y
$$
is a \(K\)-sesquilinear pairing on \(K\), conjugate-linear in the first variable and linear in the second.

<!-- lean: Formalism.L2.DIV.Test.stdPair_apply -->
**Lemma 87 (Evaluation of the standard pairing).** For all \(x,y\in K\),
$$
\langle x,y\rangle_K=\star x\,y.
$$

<!-- lean: Formalism.L2.DIV.Test.regCSD -->
**Definition 88 (The regular class-sum datum).** For a finite group \(G\), let \(S_{\mathrm{reg}}\) have class set \(G\), one-dimensional vector space \(K\), trivial group actions, both Nab and Del equal to the unit lattice, and pairing \(\langle x,y\rangle_K\).

<!-- lean: Formalism.L2.DIV.Test.mem_regForms -->
**Lemma 89 (All functions are forms in the regular datum).** Every function \(G\to K\) belongs to the space of forms of \(S_{\mathrm{reg}}\).

<!-- lean: Formalism.L2.DIV.Test.regAct -->
**Definition 90 (The regular action by right translation).** For \(t\in G\), the representation \(r_{\mathrm{reg}}(t)\) sends a function \(f:G\to K\) to the function
$$
c\mapsto f(c\,t).
$$

<!-- lean: Formalism.L2.DIV.Test.regAct_apply -->
**Lemma 91 (Evaluation of the regular action).** For every \(t\in G\), every form \(f\), and every \(c\in G\),
$$
\big(r_{\mathrm{reg}}(t)f\big)(c)=f(ct).
$$

<!-- lean: Formalism.L2.DIV.Test.reg_wt -->
**Lemma 92 (Weights in the regular datum).** For every \(c\in G\), the weight is \(1\).

<!-- lean: Formalism.L2.DIV.Test.reg_csum -->
**Lemma 93 (The class-sum pairing in the regular datum).** For \(f,g:G\to K\),
$$
\operatorname{csum}_{S_{\mathrm{reg}}}(f,g)=\sum_{c\in G}\star(f(c))\,g(c).
$$

<!-- lean: Formalism.L2.DIV.Test.regAct_good -->
**Theorem 94 (The regular action is action-good).** The right-translation representation is unitary for the class-sum pairing \(\operatorname{csum}_{S_{\mathrm{reg}}}\) on \(\operatorname{Forms}_{S_{\mathrm{reg}}}\) and preserves the unit Nab and Del lattices.

<!-- lean: Formalism.L2.DIV.Test.isAbsIrrChar_one -->
**Theorem 95 (The trivial character is absolutely irreducible).** The constant character \(g\mapsto 1\) is absolutely irreducible.

<!-- lean: Formalism.L2.DIV.Test.idemOf_one_coeff -->
**Lemma 96 (Coefficients of the trivial-character idempotent).** For the singleton set \(X=\{1\}\) and every \(t\in G\),
$$
(e_X)_t=\frac1{|G|}.
$$

<!-- lean: Formalism.L2.DIV.Test.lvlIdem_bot -->
**Lemma 97 (The level idempotent of the trivial subgroup is one).** For the trivial subgroup and any character \(\psi\), \(f_{\{1\},\psi}=1\).

<!-- lean: Formalism.L2.DIV.Test.reg_V0dim_pos -->
**Theorem 98 (Positive dimension of the trivial good part).** In the regular datum, for the singleton set \(X=\{1\}\), the trivial subgroup \(P=\{1\}\), and any character \(\psi\) of \(P\), the base dimension \(\dim_K\operatorname{range}(G_{g_{X,P,\psi}})\) of the good part is positive.

<!-- lean: Formalism.L2.DIV.Test.mem_dual_one -->
**Theorem 99 (The dual of the unit lattice is the unit lattice).** For the standard pairing on \(K\) and the unit lattice \(\mathcal O_K\subseteq K\),
$$
y\in \mathcal O_K^\ast
\iff
y\in\mathcal O_K.
$$

<!-- lean: Formalism.L2.DIV.Test.reg_good -->
**Theorem 100 (The regular datum is good of level one).** The regular class-sum datum is good with level \(1\).

<!-- lean: Formalism.L2.DIV.Test.reg_H_posDef -->
**Theorem 101 (The regular Hermitian matrix is positive definite).** If \(v_0\) is a conjugation-compatible infinite place, then the matrix \(H_{S_{\mathrm{reg}}}\), after applying the embedding \(v_0\), is positive definite.

<!-- lean: Formalism.L2.DIV.Test.aug -->
**Definition 102 (The augmentation map).** The augmentation \(\varepsilon:K[G]\to K\) is the algebra homomorphism sending every group element to \(1\).

<!-- lean: Formalism.L2.DIV.Test.aug_eq_sum -->
**Lemma 103 (The augmentation is the sum of coefficients).** For every \(a\in K[G]\),
$$
\varepsilon(a)=\sum_{t\in G}a_t.
$$

<!-- lean: Formalism.L2.DIV.Test.aug_idemOf_one -->
**Lemma 104 (Augmentation of the trivial-character idempotent).** For \(X=\{1\}\),
$$
\varepsilon(e_X)=1.
$$

<!-- lean: Formalism.L2.DIV.Test.aug_lvlIdem_one -->
**Lemma 105 (Augmentation of a trivial level idempotent).** For every subgroup \(P\le G\),
$$
\varepsilon(f_{P,1})=1.
$$

<!-- lean: Formalism.L2.DIV.Test.reg_V0dim_pos_lvl -->
**Theorem 106 (Positive dimension for every level).** In the regular datum, for \(X=\{1\}\), every subgroup \(P\le G\), and the trivial character of \(P\), the base dimension of the good part is positive.

<!-- lean: Formalism.L2.DIV.Test.rat_isConjAt -->
**Theorem 107 (Every infinite place of the rationals is conjugation-compatible).** For \(K=\mathbb Q\), every infinite place satisfies the conjugation-compatibility condition.

<!-- lean: Formalism.L2.DIV.Test.hyps_sat -->
**Theorem 108 (Verification of the hypotheses for \(S_3\)).** Let \(G\) be the symmetric group on three letters and let \(P\le G\) be any subgroup. Over \(K=\mathbb Q\), there exists an infinite place \(v_0\) such that: \(v_0\) is conjugation-compatible; the regular class-sum datum is good of level \(1\); its Hermitian matrix is positive definite at \(v_0\); the regular right-translation representation is action-good; the trivial character is absolutely irreducible; and the base dimension of the good part for \(X=\{1\}\), the subgroup \(P\), and the trivial character is positive.
