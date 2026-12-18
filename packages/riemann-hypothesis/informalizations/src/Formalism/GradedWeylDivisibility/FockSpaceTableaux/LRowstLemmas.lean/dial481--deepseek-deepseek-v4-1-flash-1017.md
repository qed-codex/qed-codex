---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LRowstLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results describe how weighted homogeneity of multivariate polynomials behaves under algebra homomorphisms, how weighted homogeneous components transform, and how these facts apply to a dual Weyl submodule and to row operations on polynomial rings. The central idea is that an \(R\)-algebra homomorphism is determined by its values on variables: if every variable maps to a weighted homogeneous polynomial of the prescribed degree, then monomials, arbitrary weighted homogeneous polynomials, and weighted homogeneous components transform compatibly. In the Weyl-tableaux setting, the dual Weyl conditions are linear conditions on weighted homogeneous polynomials, and row mixing commutes with the column-substitution and variable-embedding operations because the two kinds of operation act independently on rows and columns; this is checked on algebra generators.

Throughout, \(R\) is a commutative ring and \(M\) is an additive commutative monoid. For a set of variable indices \(S\), write \(R[x_s:s\in S]\) for the polynomial ring in commuting variables \(x_s\). Given a weight function \(w:S\to M\), the \(w\)-weight of a monomial \(x^m=\prod_{s\in S}x_s^{m_s}\), with \(m:S\to\mathbb N\) finitely supported, is
\[
\sum_{s\in S} m_s\,w(s),
\]
where \(m_s\in\mathbb N\) acts by repeated addition in \(M\). A polynomial is \(w\)-weighted homogeneous of degree \(d\in M\) if every monomial occurring with nonzero coefficient has \(w\)-weight \(d\). The zero polynomial is homogeneous of every degree. A finite sum of weighted homogeneous polynomials of the same degree is again weighted homogeneous of that degree.

<!-- lean: Formalism.GradedWeylDivisibility.isWH_algHom_monomial -->
**Theorem 1 (Monomials under an algebra homomorphism).** Let \(\Phi:R[x_s:s\in\sigma]\to R[x_t:t\in\tau]\) be an \(R\)-algebra homomorphism. Let \(w:\sigma\to M\) and \(w':\tau\to M\) be weight functions. Assume that for every \(s\in\sigma\), the polynomial \(\Phi(x_s)\) is \(w'\)-weighted homogeneous of degree \(w(s)\). Then for every finitely supported \(m:\sigma\to\mathbb N\) and every coefficient \(c\in R\), the image
\[
\Phi(c x^m)
\]
is \(w'\)-weighted homogeneous of degree \(\sum_{s\in\sigma}m_s w(s)\).

**Proof.** Because \(\Phi\) is an \(R\)-algebra homomorphism, it fixes constants: \(\Phi(c)=c\). Writing the monomial as a product over its finite support,
\[
c x^m=c\prod_{s\in\sigma}x_s^{m_s},
\]
we get
\[
\Phi(c x^m)=c\prod_{s\in\sigma}\Phi(x_s)^{m_s}.
\]
The constant \(c\) is homogeneous of degree \(0\). By hypothesis, each \(\Phi(x_s)\) is homogeneous of degree \(w(s)\); hence its \(m_s\)-th power is homogeneous of degree \(m_s w(s)\). The product of homogeneous factors has degree equal to the sum of their degrees. Therefore the total degree is \(\sum_s m_s w(s)\). This uses the additivity of \(M\) and the hypothesis on the variable images.

<!-- lean: Formalism.GradedWeylDivisibility.isWH_algHom -->
**Theorem 2 (Preservation of weighted homogeneity).** With the same data and the same hypothesis on the variable images, if \(f\in R[x_s:s\in\sigma]\) is \(w\)-weighted homogeneous of degree \(d\), then \(\Phi(f)\) is \(w'\)-weighted homogeneous of degree \(d\).

**Proof.** Write \(f\) as its finite monomial expansion
\[
f=\sum_{m}\alpha_m x^m,
\]
where \(\alpha_m\in R\) is the coefficient of \(x^m\). Applying \(\Phi\),
\[
\Phi(f)=\sum_m \Phi(\alpha_m x^m).
\]
For every monomial occurring in \(f\), the hypothesis that \(f\) is homogeneous of degree \(d\) gives \(\sum_s m_s w(s)=d\). By Theorem 1, each \(\Phi(\alpha_m x^m)\) is \(w'\)-weighted homogeneous of degree \(d\). A finite sum of polynomials homogeneous of the same degree \(d\) is again homogeneous of degree \(d\). Hence \(\Phi(f)\) is \(w'\)-weighted homogeneous of degree \(d\). The hypothesis on \(f\) is used precisely to replace each monomial weight by \(d\).

For a weight function \(w:S\to M\), let \(\pi^w_\mu\) denote the \(w\)-weighted homogeneous component of degree \(\mu\): it keeps exactly the monomials of \(w\)-weight \(\mu\) and deletes all others.

<!-- lean: Formalism.GradedWeylDivisibility.algHom_weightedHomogeneousComponent -->
**Theorem 3 (Components commute with algebra homomorphisms).** Let \(\Phi\), \(w\), and \(w'\) be as above, and assume again that \(\Phi(x_s)\) is \(w'\)-weighted homogeneous of degree \(w(s)\) for every \(s\). Then for every \(\mu\in M\) and every \(f\in R[x_s:s\in\sigma]\),
\[
\Phi\bigl(\pi^w_\mu(f)\bigr)=\pi^{w'}_\mu\bigl(\Phi(f)\bigr).
\]

**Proof.** Write \(f=\sum_m \alpha_m x^m\). For a fixed monomial \(p=\alpha_m x^m\), let \(\delta=\sum_s m_s w(s)\). Then \(p\) is \(w\)-weighted homogeneous of degree \(\delta\), and by Theorem 1, \(\Phi(p)\) is \(w'\)-weighted homogeneous of degree \(\delta\). For a weighted homogeneous polynomial of degree \(\delta\), its \(\mu\)-component is the polynomial itself when \(\mu=\delta\), and is zero when \(\mu\ne\delta\). Applying this to both \(p\) and \(\Phi(p)\), we obtain
\[
\Phi(\pi^w_\mu(p))=\pi^{w'}_\mu(\Phi(p))
\]
for each monomial \(p\). Summing over the finitely many monomials of \(f\) and using additivity of \(\Phi\) and of the component maps gives the desired identity. The hypothesis on the variable images is used through Theorem 1.

We now specialize to polynomials in variables indexed by pairs \((a,t)\in\operatorname{Fin}(r)\times\operatorname{Fin}(n)\). Write \(x_{a,t}\) for the variable with row index \(a\) and column index \(t\). Define the column weight
\[
\omega:\operatorname{Fin}(r)\times\operatorname{Fin}(n)\to\mathbb N^n,
\qquad
\omega(a,t)=\epsilon_t,
\]
where \(\epsilon_t\in\mathbb N^n\) is the standard unit vector with \(1\) in the \(t\)-th coordinate. Thus a polynomial is \(\omega\)-weighted homogeneous of degree \(\nu:\operatorname{Fin}(n)\to\mathbb N\) exactly when, for every column \(t\), the total degree in all variables \(x_{a,t}\) with that fixed \(t\) is \(\nu_t\).

Let \(z\) be one additional variable, corresponding to the extra option value. Let
\[
\iota:R[x_{a,t}]\to R[x_{a,t},z]
\]
be the \(R\)-algebra embedding sending each old variable \(x_{a,t}\) to the corresponding variable in the extended ring. For column indices \(i,j\in\operatorname{Fin}(n)\), define the column-addition map
\[
C_{i,j}:R[x_{a,t}]\to R[x_{a,t},z]
\]
on variables by
\[
C_{i,j}(x_{a,t})=
\begin{cases}
x_{a,j}+z\,x_{a,i}, & t=j,\\[2mm]
x_{a,t}, & t\ne j.
\end{cases}
\]
Equivalently, when the column index is \(j\), the variable \(x_{a,j}\) is replaced by \(x_{a,j}+z\,x_{a,i}\), and all other variables are left unchanged.

For \(\nu:\operatorname{Fin}(n)\to\mathbb N\), let \(D_\nu\) be the \(R\)-submodule of \(R[x_{a,t}]\) consisting of all polynomials \(f\) that are \(\omega\)-weighted homogeneous of degree \(\nu\) and satisfy
\[
C_{i,j}(f)=\iota(f)
\]
for all \(i,j\in\operatorname{Fin}(n)\) with \(i<j\). This is the dual Weyl submodule under the column-weight grading.

<!-- lean: Formalism.GradedWeylDivisibility.rowst_mem_dualWeyl_iff -->
**Theorem 4 (Membership in the dual Weyl submodule).** For every \(f\in R[x_{a,t}]\),
\[
f\in D_\nu
\]
if and only if \(f\) is \(\omega\)-weighted homogeneous of degree \(\nu\) and
\[
C_{i,j}(f)=\iota(f)
\]
for all \(i,j\in\operatorname{Fin}(n)\) with \(i<j\).

**Proof.** By definition, \(D_\nu\) is the intersection of the \(\omega\)-weighted homogeneous part of degree \(\nu\) with the kernels of the linear maps \(C_{i,j}-\iota\), taken over all \(i<j\). Membership in that intersection is exactly the conjunction of the two stated conditions: membership in the weighted homogeneous part gives the first condition, and membership in each kernel gives \(C_{i,j}(f)-\iota(f)=0\), i.e. \(C_{i,j}(f)=\iota(f)\), for every \(i<j\). No further hypotheses are needed beyond commutativity of \(R\).

For a matrix \(G=(G_{a,b})\in\mathrm{Mat}_r(R)\), define the row action
\[
A_G:R[x_{a,t}]\to R[x_{a,t}]
\]
by
\[
A_G(x_{a,t})=\sum_{b\in\operatorname{Fin}(r)}G_{a,b}\,x_{b,t}.
\]
Thus the new row \(a\) is a linear combination of the old rows, with coefficients given by the \(a\)-th row of \(G\).

<!-- lean: Formalism.GradedWeylDivisibility.rowActO -->
**Definition 5 (Extended row action).** For \(G\in\mathrm{Mat}_r(R)\), define
\[
B_G:R[x_{a,t},z]\to R[x_{a,t},z]
\]
to be the \(R\)-algebra endomorphism determined by
\[
B_G(z)=z,
\qquad
B_G(x_{a,t})=\sum_{b\in\operatorname{Fin}(r)}G_{a,b}\,x_{b,t}.
\]
Thus \(B_G\) fixes the additional variable \(z\) and applies the same row mixing to every old variable.

<!-- lean: Formalism.GradedWeylDivisibility.colAddGen_rowAct -->
**Theorem 6 (Row action commutes with column addition).** For every \(G\in\mathrm{Mat}_r(R)\), every \(i,j\in\operatorname{Fin}(n)\), and every \(f\in R[x_{a,t}]\),
\[
C_{i,j}\bigl(A_G(f)\bigr)=B_G\bigl(C_{i,j}(f)\bigr).
\]
In words: applying the row action first and then column addition gives the same result as applying column addition first and then the extended row action.

**Proof.** Both sides are \(R\)-algebra homomorphisms in \(f\), since they are compositions of \(R\)-algebra homomorphisms. Therefore it suffices to check equality on the algebra generators \(x_{a,t}\). If \(t\ne j\), then
\[
C_{i,j}\bigl(A_G(x_{a,t})\bigr)
=
C_{i,j}\left(\sum_b G_{a,b}x_{b,t}\right)
=
\sum_b G_{a,b}x_{b,t},
\]
and
\[
B_G\bigl(C_{i,j}(x_{a,t})\bigr)
=
B_G(x_{a,t})
=
\sum_b G_{a,b}x_{b,t}.
\]
If \(t=j\), then
\[
C_{i,j}\bigl(A_G(x_{a,j})\bigr)
=
C_{i,j}\left(\sum_b G_{a,b}x_{b,j}\right)
=
\sum_b G_{a,b}\bigl(x_{b,j}+z\,x_{b,i}\bigr),
\]
while
\[
B_G\bigl(C_{i,j}(x_{a,j})\bigr)
=
B_G\bigl(x_{a,j}+z\,x_{a,i}\bigr)
=
\sum_b G_{a,b}x_{b,j}
+
z\sum_b G_{a,b}x_{b,i}.
\]
The two expressions agree by distributivity. Hence the algebra homomorphisms agree on all variables and therefore on all polynomials. Commutativity of \(R\) is used in the usual polynomial-algebra structure and in the distributivity calculation.

<!-- lean: Formalism.GradedWeylDivisibility.rename_rowAct -->
**Theorem 7 (Row action commutes with the variable embedding).** For every \(G\in\mathrm{Mat}_r(R)\) and every \(f\in R[x_{a,t}]\),
\[
\iota\bigl(A_G(f)\bigr)=B_G\bigl(\iota(f)\bigr).
\]
Thus embedding the old variables into the extended ring after row mixing is the same as embedding first and then applying the extended row action.

**Proof.** Both sides are \(R\)-algebra homomorphisms in \(f\), so it suffices to check on a variable \(x_{a,t}\). We have
\[
\iota\bigl(A_G(x_{a,t})\bigr)
=
\iota\left(\sum_b G_{a,b}x_{b,t}\right)
=
\sum_b G_{a,b}\iota(x_{b,t})
=
\sum_b G_{a,b}x_{b,t},
\]
where in the last step we identify \(\iota(x_{b,t})\) with the corresponding variable of the extended ring. On the other hand,
\[
B_G\bigl(\iota(x_{a,t})\bigr)
=
B_G(x_{a,t})
=
\sum_b G_{a,b}x_{b,t}.
\]
The two sides agree on every variable, hence on every polynomial.

<!-- lean: Formalism.GradedWeylDivisibility.rowAct_X_isWH -->
**Theorem 8 (Row action sends variables to weighted homogeneous polynomials).** For every \(G\in\mathrm{Mat}_r(R)\) and every \(a\in\operatorname{Fin}(r)\), \(t\in\operatorname{Fin}(n)\), the polynomial
\[
A_G(x_{a,t})=\sum_{b\in\operatorname{Fin}(r)}G_{a,b}\,x_{b,t}
\]
is \(\omega\)-weighted homogeneous of degree \(\epsilon_t=\omega(a,t)\).

**Proof.** For each \(b\), the summand \(G_{a,b}x_{b,t}\) is a constant coefficient times the variable \(x_{b,t}\). The constant coefficient has weight \(0\), and \(x_{b,t}\) has weight \(\omega(b,t)=\epsilon_t\). Hence each summand is \(\omega\)-weighted homogeneous of degree \(\epsilon_t\); if \(G_{a,b}=0\), the zero polynomial is homogeneous of that degree as well. A finite sum of polynomials homogeneous of the same degree \(\epsilon_t\) is again homogeneous of degree \(\epsilon_t\). Thus \(A_G(x_{a,t})\) has the claimed weighted degree. This is exactly the variable condition needed in Theorem 2 when both source and target weights are taken to be \(\omega\).

<!-- lean: Formalism.GradedWeylDivisibility.rowWO -->
**Definition 9 (Row weight on extended variables).** Define
\[
\varpi:\operatorname{Option}\bigl(\operatorname{Fin}(r)\times\operatorname{Fin}(n)\bigr)\to\mathbb N^r
\]
by
\[
\varpi(z)=0,
\qquad
\varpi(a,t)=\varepsilon_a,
\]
where \(z\) denotes the additional variable and \(\varepsilon_a\in\mathbb N^r\) is the standard unit vector with \(1\) in the \(a\)-th row coordinate. Thus the new variable has row-weight zero, while each old variable \(x_{a,t}\) has row-weight concentrated in row \(a\), independently of its column \(t\).
