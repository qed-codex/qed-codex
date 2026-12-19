---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SphericalA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module has two parts. The first establishes elementary linear-algebra facts for upper triangular invertible matrices over a field: upper triangularity is exactly vanishing below the diagonal, diagonal entries of products multiply entrywise, the inverse and product of upper triangular invertible matrices are upper triangular, and the diagonal entries of an upper triangular invertible matrix are nonzero. The second part works at a finite place \(v\) of a number field \(F\). It proves additivity of the normalized local order on nonzero elements of the completion, an order-zero criterion for an integral inverse, nonvanishing of the residue-field norm, and then multiplicativity and integrality properties of the spherical character
\[
\chi_\Delta(\alpha,U)=\prod_{i=0}^{n-1}
\alpha_i^{\operatorname{ord}_v(U_{ii})}\,
q_v^{-\operatorname{ord}_v(U_{ii})\,\frac{n-1-2i}{2}}.
\]
The central idea is that on upper triangular matrices the diagonal of a product is the product of the diagonals, and the local order converts this multiplicative diagonal law into additivity of the character’s exponents.

## Upper triangular matrices over a field

Let \(L\) be a field and let \(n\) be a natural number. Write \(\mathrm{GL}_n(L)\) for the group of invertible \(n\times n\) matrices over \(L\), indexed by \(0,\dots,n-1\). For a matrix \(M=(m_{ij})\), call \(M\) upper triangular if \(m_{ij}=0\) whenever \(j<i\).

<!-- lean: Formalism.UG.P.spherical_upper_iff -->
**Theorem 1 (Characterization of upper triangular invertible matrices).** For \(g\in \mathrm{GL}_n(L)\), the underlying matrix of \(g\) is upper triangular if and only if every entry below the diagonal vanishes, that is, \(g_{ij}=0\) whenever \(j<i\). Equivalently, the condition of vanishing below the diagonal is exactly block triangularity for the identity order.

*Proof.* This is the defining equivalence between the entrywise condition \(j<i\Rightarrow g_{ij}=0\) and block triangularity for the identity order on the index set \(\{0,\dots,n-1\}\). No field-specific property is used. \(\square\)

<!-- lean: Formalism.UG.P.spherical_diag_mul -->
**Theorem 2 (Diagonal of a product of upper triangular matrices).** Let \(P\) and \(Q\) be upper triangular \(n\times n\) matrices over \(L\). Then for every index \(i\),
\[
(PQ)_{ii}=P_{ii}Q_{ii}.
\]

*Proof.* By the matrix product formula,
\[
(PQ)_{ii}=\sum_{k=0}^{n-1} P_{ik}Q_{ki}.
\]
If \(k<i\), then \(P_{ik}=0\) because \(P\) is upper triangular. If \(k>i\), then \(Q_{ki}=0\) because \(Q\) is upper triangular. Hence only the term \(k=i\) remains, giving \(P_{ii}Q_{ii}\). \(\square\)

<!-- lean: Formalism.UG.P.spherical_upper_inv -->
**Theorem 3 (Inverse of an upper triangular invertible matrix).** Let \(h\in \mathrm{GL}_n(L)\). If the underlying matrix of \(h\) is upper triangular, then the underlying matrix of \(h^{-1}\) is upper triangular.

*Proof.* Let \(e_0,\dots,e_{n-1}\) be the standard basis, and let \(V_j=\operatorname{span}\{e_0,\dots,e_{j-1}\}\). Upper triangularity of \(h\) means \(h(V_j)\subseteq V_j\) for every \(j\). Since \(h\) is invertible, its restriction \(V_j\to V_j\) is injective; because \(\dim V_j=j\) is finite, the restriction is also surjective. Thus \(h(V_j)=V_j\), so \(h^{-1}(V_j)=V_j\). Therefore \(h^{-1}\) also preserves every \(V_j\), which is precisely upper triangularity. \(\square\)

<!-- lean: Formalism.UG.P.spherical_upper_mul -->
**Theorem 4 (Product of upper triangular invertible matrices).** Let \(g_1,g_2\in \mathrm{GL}_n(L)\). If the underlying matrices of \(g_1\) and \(g_2\) are upper triangular, then the underlying matrix of \(g_1g_2\) is upper triangular.

*Proof.* Suppose \(i>j\). Then
\[
(g_1g_2)_{ij}=\sum_{k=0}^{n-1} (g_1)_{ik}(g_2)_{kj}.
\]
If a summand is nonzero, then \((g_1)_{ik}\neq0\), so upper triangularity of \(g_1\) forces \(k\ge i\); and \((g_2)_{kj}\neq0\), so upper triangularity of \(g_2\) forces \(j\ge k\). Hence \(j\ge k\ge i>j\), a contradiction. Thus every summand is zero, so \((g_1g_2)_{ij}=0\). \(\square\)

<!-- lean: Formalism.UG.P.spherical_diag_ne_zero -->
**Theorem 5 (Diagonal entries of an upper triangular invertible matrix are nonzero).** Let \(u\in \mathrm{GL}_n(L)\). If the underlying matrix of \(u\) is upper triangular, then \(u_{ii}\neq0\) for every \(i\).

*Proof.* The determinant of an upper triangular matrix is the product of its diagonal entries. Since \(u\) is invertible, \(\det(u)\neq0\). Over the field \(L\), a product is nonzero if and only if each factor is nonzero, so each \(u_{ii}\) is nonzero. \(\square\)

## Local orders and the spherical character at a finite place

Now let \(F\) be a number field, let \(\mathcal O_F\) be its ring of integers, and let \(v\) be a height-one prime of \(\mathcal O_F\), i.e. a nonzero prime ideal. Let \(F_v\) be the completion of \(F\) at \(v\). Put
\[
q_v=|\mathcal O_F/v|,
\]
the absolute norm of \(v\). Let \(w_v\) be the canonical multiplicative valuation on \(F_v\), normalized so that \(w_v(\varpi_v)=q_v^{-1}\) for a uniformizer \(\varpi_v\), with \(w_v(0)=0\). The integer-valued order is defined by
\[
w_v(x)=q_v^{-\operatorname{ord}_v(x)}\quad (x\neq0),
\]
and by convention \(\operatorname{ord}_v(0)=0\). Let
\[
\mathcal O_v=\{x\in F_v:w_v(x)\le1\}
\]
be the valuation ring of \(F_v\).

<!-- lean: Formalism.UG.P.spherical_ordV_mul -->
**Theorem 6 (Additivity of the local order on nonzero elements).** For nonzero \(x,y\in F_v\),
\[
\operatorname{ord}_v(xy)=\operatorname{ord}_v(x)+\operatorname{ord}_v(y).
\]

*Proof.* The valuation \(w_v\) is multiplicative: \(w_v(xy)=w_v(x)w_v(y)\) for nonzero \(x,y\). Writing \(w_v(x)=q_v^{-\operatorname{ord}_v(x)}\) and \(w_v(y)=q_v^{-\operatorname{ord}_v(y)}\), we get
\[
w_v(xy)=q_v^{-(\operatorname{ord}_v(x)+\operatorname{ord}_v(y))}.
\]
By uniqueness of the exponent, \(\operatorname{ord}_v(xy)=\operatorname{ord}_v(x)+\operatorname{ord}_v(y)\). The assumptions \(x\neq0\) and \(y\neq0\) ensure that the valuation values are nonzero and that the exponents are defined. \(\square\)

<!-- lean: Formalism.UG.P.spherical_ordV_unit -->
**Theorem 7 (Order-zero criterion for an integral inverse).** Let \(r,s\in F_v\). If \(r,s\in\mathcal O_v\) and \(sr=1\), then
\[
\operatorname{ord}_v(r)=0.
\]

*Proof.* Since \(r,s\in\mathcal O_v\), we have \(w_v(r)\le1\) and \(w_v(s)\le1\). Multiplicativity and \(sr=1\) give
\[
w_v(s)w_v(r)=w_v(1)=1.
\]
Because \(w_v(r),w_v(s)\le1\) and their product is \(1\), we must have \(w_v(r)=1\). Therefore \(\operatorname{ord}_v(r)=0\). \(\square\)

<!-- lean: Formalism.UG.P.spherical_qV_ne_zero -->
**Theorem 8 (Nonvanishing of the residue-field norm).** The integer \(q_v=|\mathcal O_F/v|\) is nonzero; equivalently, its image in \(\mathbb C\) is nonzero.

*Proof.* Since \(v\) is a nonzero prime ideal, the residue field \(\mathcal O_F/v\) is finite and nonzero, so its cardinality \(q_v\) is a positive integer. Hence its complex image is nonzero. \(\square\)

For \(n\ge0\), let \(\alpha=(\alpha_0,\dots,\alpha_{n-1})\in(\mathbb C^\times)^n\), and let \(U\in\mathrm{GL}_n(F_v)\). Define
\[
\chi_\Delta(\alpha,U)
=
\prod_{i=0}^{n-1}
\alpha_i^{\operatorname{ord}_v(U_{ii})}\,
q_v^{-\operatorname{ord}_v(U_{ii})\,\frac{n-1-2i}{2}},
\]
where the powers of \(\alpha_i\) are integer powers and the power of \(q_v\) is the principal complex power on the positive real number \(q_v\). The same formula is used for arbitrary tuples in Theorem 10, where only the exponent \(0\) occurs.

<!-- lean: Formalism.UG.P.spherical_chiDelta_mul -->
**Theorem 9 (Multiplicativity of the spherical character on upper triangular matrices).** Let \(\alpha\in(\mathbb C^\times)^n\). If \(U,V\in\mathrm{GL}_n(F_v)\) have upper triangular underlying matrices, then
\[
\chi_\Delta(\alpha,UV)=\chi_\Delta(\alpha,U)\chi_\Delta(\alpha,V).
\]

*Proof.* By Theorem 2,
\[
(UV)_{ii}=U_{ii}V_{ii}.
\]
Theorem 5 gives \(U_{ii}\neq0\) and \(V_{ii}\neq0\), so Theorem 6 applies and yields
\[
\operatorname{ord}_v((UV)_{ii})
=
\operatorname{ord}_v(U_{ii})+\operatorname{ord}_v(V_{ii}).
\]
Since every \(\alpha_i\neq0\), the integer powers split:
\[
\alpha_i^{\operatorname{ord}_v(U_{ii})+\operatorname{ord}_v(V_{ii})}
=
\alpha_i^{\operatorname{ord}_v(U_{ii})}
\alpha_i^{\operatorname{ord}_v(V_{ii})}.
\]
Since \(q_v\neq0\) by Theorem 8, the complex powers also split:
\[
q_v^{-\bigl(\operatorname{ord}_v(U_{ii})+\operatorname{ord}_v(V_{ii})\bigr)c_i}
=
q_v^{-\operatorname{ord}_v(U_{ii})c_i}
q_v^{-\operatorname{ord}_v(V_{ii})c_i},
\]
where \(c_i=\frac{n-1-2i}{2}\). Multiplying these identities over \(i\) gives
\[
\chi_\Delta(\alpha,UV)=\chi_\Delta(\alpha,U)\chi_\Delta(\alpha,V). \qquad \square
\]

Let \(\Gamma_v\) be the image in \(\mathrm{GL}_n(F_v)\) of \(\mathrm{GL}_n(\mathcal O_v)\) under the entrywise inclusion \(\mathcal O_v\hookrightarrow F_v\). Thus an element of \(\Gamma_v\) is obtained by base change from an invertible matrix over the valuation ring \(\mathcal O_v\).

<!-- lean: Formalism.UG.P.spherical_chiDelta_int -->
**Theorem 10 (Triviality of the spherical character on upper triangular integral matrices).** Let \(W\in\mathrm{GL}_n(F_v)\). If the underlying matrix of \(W\) is upper triangular and \(W\in\Gamma_v\), then for every tuple \(\beta\in\mathbb C^n\),
\[
\chi_\Delta(\beta,W)=1.
\]

*Proof.* Since \(W\in\Gamma_v\), it is the image of some \(K\in\mathrm{GL}_n(\mathcal O_v)\). Then \(W^{-1}\) is the image of \(K^{-1}\in\mathrm{GL}_n(\mathcal O_v)\), so both \(W\) and \(W^{-1}\) have all entries in \(\mathcal O_v\). By Theorem 3, \(W^{-1}\) is also upper triangular. For each \(i\), Theorem 2 applied to \(W^{-1}\) and \(W\) gives
\[
(W^{-1}W)_{ii}=W^{-1}_{ii}W_{ii}.
\]
But \(W^{-1}W=I\), so \((W^{-1}W)_{ii}=1\). Both \(W^{-1}_{ii}\) and \(W_{ii}\) lie in \(\mathcal O_v\), hence Theorem 7 gives
\[
\operatorname{ord}_v(W_{ii})=0.
\]
Therefore each factor in the product defining \(\chi_\Delta(\beta,W)\) equals
\[
\beta_i^{0}q_v^{0}=1.
\]
Multiplying over all \(i\) yields \(\chi_\Delta(\beta,W)=1\). \(\square\)
