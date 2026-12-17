---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LDlatLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This note records several compatibility results for polynomial constructions used in a graded Weyl divisibility argument. The main points are: the row action of the identity matrix is the identity; under a row-action multiplicativity law, invertible matrices induce mutually inverse row actions; bideterminants and weighted homogeneity are natural under coefficient change; and linear independence is preserved under extension of scalars from a field, and more generally from a domain that injects into a field. The common idea is functoriality: row operations, determinants, and scalar extension are all compatible with coefficient maps and with passing to a fraction field.

Let \(R\) be a commutative ring. For an \(r\times r\) matrix \(g=(g_{a,d})\) over \(R\), the associated row action \(A_g\) on the polynomial ring \(R[x_{a,e}]\), with \(a,d\) ranging over an \(r\)-element row index set and \(e\) over an \(n\)-element column index set, is the \(R\)-algebra endomorphism determined by
$$
A_g(x_{a,e})=\sum_{d} g_{a,d} x_{d,e}.
$$
The composition \(A_g\circ A_h\) means first apply \(A_h\), then apply \(A_g\).

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_rowAct_one -->
**Lemma 1 (Identity row action).** For every commutative ring \(R\) and all natural numbers \(r,n\), the row action associated with the identity \(r\times r\) matrix is the identity algebra endomorphism.

*Proof.* The commutative-ring structure makes the polynomial ring an \(R\)-algebra, so an \(R\)-algebra endomorphism is determined by its values on the variables. For a variable \(x_{a,e}\),
$$
A_1(x_{a,e})=\sum_{d} \delta_{a,d}x_{d,e}=x_{a,e}.
$$
Thus \(A_1\) agrees with the identity on the algebra generators, hence \(A_1=\mathrm{id}\). \(\square\)

We now assume the row-action multiplicativity law: for every commutative ring \(R\), every pair of \(r\times r\) matrices \(g,h\) over \(R\), and every \(n\),
$$
A_g\circ A_h=A_{h g}.
$$
This is the only extra hypothesis needed for the two inverse statements below.

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_rowAct_inv_left -->
**Lemma 2 (Left inverse row action).** Assume the row-action multiplicativity law. Let \(E\) be a field, let \(g\) be an \(r\times r\) matrix over \(E\), and suppose \(\det g\) is a unit. Then for every polynomial \(P\),
$$
A_g\bigl(A_{g^{-1}}P\bigr)=P.
$$

*Proof.* By the multiplicativity law with first matrix \(g\) and second matrix \(g^{-1}\),
$$
A_g\circ A_{g^{-1}}=A_{g^{-1}g}.
$$
The unit condition on \(\det g\) gives the nonsingular inverse identity \(g^{-1}g=1\). Lemma 1 then gives \(A_{g^{-1}g}=A_1=\mathrm{id}\). Hence \(A_g(A_{g^{-1}}P)=P\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_rowAct_inv_right -->
**Lemma 3 (Right inverse row action).** Assume the row-action multiplicativity law. Let \(E\) be a field, let \(g\) be an \(r\times r\) matrix over \(E\), and suppose \(\det g\) is a unit. Then for every polynomial \(P\),
$$
A_{g^{-1}}\bigl(A_g P\bigr)=P.
$$

*Proof.* By the multiplicativity law with first matrix \(g^{-1}\) and second matrix \(g\),
$$
A_{g^{-1}}\circ A_g=A_{g g^{-1}}.
$$
The unit condition on \(\det g\) gives \(g g^{-1}=1\). Lemma 1 then gives \(A_{g g^{-1}}=A_1=\mathrm{id}\). Hence \(A_{g^{-1}}(A_g P)=P\). \(\square\)

Let \(R\) be a commutative ring. Fix natural numbers \(r,n,N\). For each \(t\in\{1,\dots,N\}\), let \(s_t\le n\) and let \(I_t:\{1,\dots,s_t\}\to\{1,\dots,r\}\) be a row selection. The initial minor \(J_t\) is the determinant of the \(s_t\times s_t\) matrix whose \((p,q)\)-entry is \(x_{I_t(p),q}\), where \(q=1,\dots,s_t\). The bideterminant is
$$
\Delta_R(s,I)=\prod_{t=1}^{N} J_t\in R[x_{a,e}],
$$
with the empty product equal to \(1\) when \(N=0\).

For a ring homomorphism \(\varphi:R\to S\), let \(\varphi_*:R[x_{a,e}]\to S[x_{a,e}]\) be the induced coefficient map: it applies \(\varphi\) to coefficients and fixes the variables.

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_map_bidet -->
**Lemma 4 (Naturality of bideterminants).** Let \(\varphi:R\to S\) be a ring homomorphism of commutative rings. With the same data \(r,n,N,s_t,I_t\), we have
$$
\varphi_*\bigl(\Delta_R(s,I)\bigr)=\Delta_S(s,I).
$$

*Proof.* The induced map \(\varphi_*\) is a ring homomorphism, so it commutes with the finite product defining \(\Delta\). For each \(t\), the initial minor over \(R\) is a determinant. A ring homomorphism commutes with determinants entrywise: applying \(\varphi_*\) to the entries of the selected submatrix and then taking the determinant gives the determinant over \(S\). Since \(\varphi_*\) fixes the variables and sends each coefficient through \(\varphi\), the resulting minor is exactly the corresponding initial minor over \(S\). The bound \(s_t\le n\) ensures the same initial columns occur on both sides. Hence the product identity holds. \(\square\)

Let \(M\) be an additive commutative monoid, let \(w:\Sigma\to M\) be a weight function, and let \(f\in R[\Sigma]\). For an exponent vector \(\nu\), write \(w(\nu)=\sum_{s\in\Sigma}\nu(s)w(s)\). A polynomial \(f\) is weighted homogeneous of degree \(\mu\in M\) with respect to \(w\) if
$$
\operatorname{coeff}_\nu(f)\ne 0 \quad\Longrightarrow\quad w(\nu)=\mu
$$
for every exponent vector \(\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_isWH_map -->
**Lemma 5 (Weighted homogeneity under coefficient change).** Let \(\varphi:R\to S\) be a ring homomorphism of commutative rings, let \(M\) be an additive commutative monoid, let \(w:\Sigma\to M\), and let \(f\in R[\Sigma]\). If \(f\) is weighted homogeneous of degree \(\mu\) with respect to \(w\), then \(\varphi_*(f)\in S[\Sigma]\) is weighted homogeneous of degree \(\mu\) with respect to the same \(w\).

*Proof.* For every exponent vector \(\nu\),
$$
\operatorname{coeff}_\nu\bigl(\varphi_*(f)\bigr)=\varphi\bigl(\operatorname{coeff}_\nu(f)\bigr).
$$
If this coefficient is nonzero, then \(\operatorname{coeff}_\nu(f)\ne 0\), because \(\varphi(0)=0\). Weighted homogeneity of \(f\) then gives \(w(\nu)=\mu\). Thus \(\varphi_*(f)\) is weighted homogeneous of degree \(\mu\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_linInd_field -->
**Lemma 6 (Linear independence under field extension).** Let \(F\) and \(K\) be fields, and let \(K\) be an \(F\)-algebra with structure map \(\alpha:F\to K\). Let \((v_i)\) be a family of polynomials in \(F[\Sigma]\). If \((v_i)\) is linearly independent over \(F\), then the family \((\alpha_*(v_i))\) is linearly independent over \(K\).

*Proof.* Suppose
$$
\sum_{i\in T} c_i\,\alpha_*(v_i)=0
$$
is a finite linear relation over \(K\). Choose an \(F\)-basis \(B\) of \(K\) as an \(F\)-vector space. For each basis index \(j\), let \(c_i(j)\in F\) be the coordinate of \(c_i\) in this basis. Taking the coefficient of each monomial and then the \(j\)-th basis coordinate gives
$$
\sum_{i\in T} c_i(j)\,v_i=0
$$
in \(F[\Sigma]\). Here we use that \(\alpha\) and the coordinate functionals are \(F\)-linear. By \(F\)-linear independence of \((v_i)\), we get \(c_i(j)=0\) for all \(i\in T\). Since this holds for every basis index \(j\), each \(c_i=0\). Hence the relation is trivial, and the family \((\alpha_*(v_i))\) is linearly independent over \(K\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldlat_linInd_base -->
**Lemma 7 (Linear independence from a domain into a field).** Let \(D\) be a commutative domain, let \(K\) be a field, and let \(K\) be a \(D\)-algebra whose structure map \(\iota:D\to K\) is injective. Let \((b_i)\) be a family of polynomials in \(D[\Sigma]\). If \((b_i)\) is linearly independent over \(D\), then \((\iota_*(b_i))\) is linearly independent over \(K\).

*Proof.* Let \(L=\operatorname{Frac}(D)\) be the fraction field of \(D\), and let \(\lambda:D\to L\) be the canonical map. Since \(D\) is a domain, \(\lambda\) is injective, so the induced coefficient map \(\lambda_*:D[\Sigma]\to L[\Sigma]\) is injective. Therefore \((\lambda_*(b_i))\) is linearly independent over \(D\). The fraction-field criterion says that if \(L\) is the fraction field of a domain \(D\) and \(W\) is an \(L\)-vector space, then a family in \(W\) is linearly independent over \(L\) if and only if it is linearly independent over \(D\) after restriction of scalars. Applying this to \(W=L[\Sigma]\), the family \((\lambda_*(b_i))\) is linearly independent over \(L\).

Because \(\iota:D\to K\) is injective, the universal property of the fraction field gives a \(D\)-algebra homomorphism \(\psi:L\to K\) such that \(\psi\circ\lambda=\iota\); explicitly, every injective ring homomorphism from \(D\) into a field extends uniquely to a ring homomorphism from \(L\) into that field. Thus \(K\) is an \(L\)-algebra. Applying Lemma 6 to the \(L\)-linearly independent family \((\lambda_*(b_i))\) and the field map \(\psi:L\to K\), we obtain that \(\psi_*(\lambda_*(b_i))\) is linearly independent over \(K\). Since \(\psi_*\circ\lambda_*=\iota_*\), this is exactly the family \((\iota_*(b_i))\). Hence \((\iota_*(b_i))\) is linearly independent over \(K\). \(\square\)
