---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/LinSubstIsHomogeneous.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results of this module are two algebraic stability theorems. First, the subspace of homogeneous polynomials of degree \(K\) is stable under the polynomial substitution attached to every invertible matrix. Second, the “Weyl” subspace spanned by the multinomial monomials \(\operatorname{mult}(\alpha)X^\alpha\) with \(\deg\alpha=K\) is also stable under the same substitution. The central computation is the multinomial expansion of
\[
\left(\sum_{j\in n} X_j Z_j\right)^K,
\]
which identifies the coefficient of \(Z^\alpha\) as \(\operatorname{mult}(\alpha)X^\alpha\). The module then tracks this identity through the substitution.

Throughout, \(O\) is a commutative ring and \(n\) is a finite set. Write \(O[X]\) for the polynomial ring in variables \(X_i\) for \(i\in n\). We also use a second copy \(Z_i\) of the same finite set of variables when forming the polynomial ring \(O[X][Z]\). Let \(c:O\to O[X]\) be the constant-polynomial embedding, let \(c':O[X]\to O[X][Z]\) be the constant-polynomial embedding in the outer variables, and let \(\phi:O[X]\to O[X][Z]\) be the ring homomorphism determined by \(\phi(X_i)=Z_i\) and by applying \(c\) to coefficients. Thus \(\phi(\sum_\alpha a_\alpha X^\alpha)=\sum_\alpha c(a_\alpha)Z^\alpha\).

For a matrix \(M=(M_{ij})\) over \(O\), let \(\sigma_M\) be the \(O\)-algebra endomorphism of \(O[X]\) given by
\[
\sigma_M(X_i)=\sum_{j\in n} M_{ij}X_j.
\]
For \(g\in GL_n(O)\), define \(\rho_g=\sigma_{g^{-1}}\). Let \(\nabla_K\subseteq O[X]\) be the \(O\)-submodule of homogeneous polynomials of degree \(K\). Let
\[
\mathcal P_K=\left\{\beta:n\to\mathbb N:\sum_{j\in n}\beta_j=K\right\}.
\]
For a finitely supported exponent vector \(\alpha\), write \(\deg\alpha=\sum_i\alpha_i\), \(X^\alpha=\prod_i X_i^{\alpha_i}\), and
\[
\operatorname{monomial}(\alpha,a)=aX^\alpha.
\]
The multinomial coefficient is
\[
\operatorname{mult}(\alpha)=\frac{(\sum_i\alpha_i)!}{\prod_i\alpha_i!}.
\]
Let \(W_K\subseteq O[X]\) be the \(O\)-linear span of all
\[
\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha))
\]
with \(\deg\alpha=K\). All multinomial coefficients are viewed in \(O\), and hence in \(O[X]\), via the natural ring map.

<!-- lean: Formalism.UG.P.linSubst_isHomogeneous -->
**Lemma 1 (Homogeneity under linear substitution).** Let \(M\) be an \(n\times n\) matrix over \(O\), let \(K\in\mathbb N\), and let \(P\in O[X]\) be homogeneous of degree \(K\). Then \(\sigma_M(P)\) is homogeneous of degree \(K\).

Proof. The map \(\sigma_M\) is an \(O\)-algebra homomorphism sending each variable \(X_i\) to the homogeneous linear form \(\sum_j M_{ij}X_j\). The image of a monomial \(aX^\alpha\) with \(|\alpha|=K\) is a product of \(K\) linear forms, hence is homogeneous of degree \(K\). Taking linear combinations preserves homogeneity, so the image of a homogeneous polynomial of degree \(K\) remains homogeneous of degree \(K\). \(\square\)

<!-- lean: Formalism.UG.P.nabla_subspace_stable -->
**Lemma 2 (Stability of the homogeneous subspace).** For every commutative ring \(O\), finite set \(n\), \(K\in\mathbb N\), \(g\in GL_n(O)\), and \(P\in\nabla_K\), one has \(\rho_g(P)\in\nabla_K\). Equivalently, each homogeneous subspace \(\nabla_K\) is stable under every polynomial action \(\rho_g\).

Proof. Since \(g\) is invertible, \(g^{-1}\) exists, and \(\rho_g=\sigma_{g^{-1}}\). If \(P\in\nabla_K\), then \(P\) is homogeneous of degree \(K\). Lemma 1 with \(M=g^{-1}\) gives that \(\sigma_{g^{-1}}(P)\) is homogeneous of degree \(K\), hence lies in \(\nabla_K\). \(\square\)

<!-- lean: Formalism.UG.P.pow_sum_expand -->
**Lemma 3 (Multinomial expansion for polynomial coefficients).** Let \(a,b:n\to O[X]\) and \(K\in\mathbb N\). In \(O[X][Z]\),
\[
\left(\sum_{j\in n} c'(a_j)\phi(b_j)\right)^K
=
\sum_{\beta\in\mathcal P_K}
c'\!\left(\operatorname{mult}(\beta)\prod_{j\in n} a_j^{\beta_j}\right)
\phi\!\left(\prod_{j\in n} b_j^{\beta_j}\right).
\]

Proof. This is the multinomial theorem applied to the finite sum \(\sum_j c'(a_j)\phi(b_j)\). The coefficient of a multiindex \(\beta\) with \(\sum_j\beta_j=K\) is \(\operatorname{mult}(\beta)\). Since \(c'\) and \(\phi\) are ring homomorphisms, powers and products distribute as
\[
\prod_j c'(a_j)^{\beta_j}\phi(b_j)^{\beta_j}
=
c'\!\left(\prod_j a_j^{\beta_j}\right)
\phi\!\left(\prod_j b_j^{\beta_j}\right),
\]
and the multinomial coefficient factors out. Commutativity of \(O[X]\) allows the scalar factor to be moved as written. \(\square\)

<!-- lean: Formalism.UG.P.coeff_pow_sum_expand -->
**Lemma 4 (Coefficient expansion).** Let \(a,b:n\to O[X]\), \(K\in\mathbb N\), and let \(\alpha\) be an exponent vector. Then
\[
\operatorname{coeff}_{Z^\alpha}\!\left(\left(\sum_{j\in n} c'(a_j)\phi(b_j)\right)^K\right)
=
\sum_{\beta\in\mathcal P_K}
\left(\operatorname{mult}(\beta)\prod_{j\in n} a_j^{\beta_j}\right)
c\!\left(\operatorname{coeff}_{X^\alpha}\!\left(\prod_{j\in n} b_j^{\beta_j}\right)\right).
\]

Proof. Apply coefficient extraction in the \(Z\)-variables to the expansion of Lemma 3. For each \(\beta\), the coefficient of \(Z^\alpha\) in
\[
c'\!\left(\operatorname{mult}(\beta)\prod_j a_j^{\beta_j}\right)
\phi\!\left(\prod_j b_j^{\beta_j}\right)
\]
is the constant factor \(\operatorname{mult}(\beta)\prod_j a_j^{\beta_j}\) times the coefficient of \(Z^\alpha\) in \(\phi(\prod_j b_j^{\beta_j})\). By the definition of \(\phi\), that coefficient is \(c(\operatorname{coeff}_{X^\alpha}(\prod_j b_j^{\beta_j}))\). Summing over \(\beta\) gives the formula. \(\square\)

<!-- lean: Formalism.UG.P.prod_X_pow_fun -->
**Lemma 5 (Products of powers as monomials).** For every \(\beta:n\to\mathbb N\),
\[
\prod_{j\in n} X_j^{\beta_j}
=
\operatorname{monomial}(\widetilde\beta,1),
\]
where \(\widetilde\beta\) is the finitely supported exponent vector with values \(\beta_j\) (automatic because \(n\) is finite).

Proof. The monomial with exponent vector \(\widetilde\beta\) and coefficient \(1\) is by definition \(\prod_j X_j^{\widetilde\beta_j}=\prod_j X_j^{\beta_j}\). \(\square\)

<!-- lean: Formalism.UG.P.weyl_gen_eq -->
**Lemma 6 (Multinomial monomials as coefficients).** Let \(\alpha\) be a finitely supported exponent vector and let \(K\in\mathbb N\) with \(\deg\alpha=K\). Then
\[
\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha))
=
\operatorname{coeff}_{Z^\alpha}\!\left(\left(\sum_{j\in n} c'(X_j)Z_j\right)^K\right).
\]

Proof. Apply Lemma 4 with \(a_j=b_j=X_j\). Then
\[
\operatorname{coeff}_{Z^\alpha}\!\left(\left(\sum_j c'(X_j)\phi(X_j)\right)^K\right)
=
\sum_{\beta\in\mathcal P_K}
\operatorname{mult}(\beta)\prod_j X_j^{\beta_j}\,
c\!\left(\operatorname{coeff}_{X^\alpha}\!\left(\prod_j X_j^{\beta_j}\right)\right).
\]
For \(\beta\in\mathcal P_K\), the coefficient of \(X^\alpha\) in \(\prod_j X_j^{\beta_j}\) is \(1\) if \(\beta=\alpha\) and \(0\) otherwise. Since \(\deg\alpha=K\), we have \(\alpha\in\mathcal P_K\). Thus only the term \(\beta=\alpha\) survives, giving
\[
\operatorname{mult}(\alpha)\prod_j X_j^{\alpha_j}
=
\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha)).
\]
\(\square\)

<!-- lean: Formalism.UG.P.map_polyAct_pow -->
**Lemma 7 (Action on the multinomial expansion).** Let \(g\in GL_n(O)\) and \(K\in\mathbb N\). Let \(E=\sum_{j\in n} c'(X_j)Z_j\). Then
\[
\operatorname{map}(\rho_g)(E^K)
=
\left(
\sum_{i\in n} c'(X_i)\,
\phi\!\left(\sum_{j\in n} c((g^{-1})_{ji})X_j\right)
\right)^K.
\]

Proof. The map \(\operatorname{map}(\rho_g)\) applies \(\rho_g\) to the coefficients in \(O[X]\) and fixes the outer variables \(Z_i\). On the base \(E\),
\[
\operatorname{map}(\rho_g)(E)
=
\sum_{j\in n} c'(\rho_g(X_j))Z_j
=
\sum_{j\in n} c'\!\left(\sum_{k\in n} c((g^{-1})_{jk})X_k\right)Z_j.
\]
Interchanging the two finite sums and renaming the indices rewrites this as
\[
\sum_{i\in n} c'(X_i)\,
\phi\!\left(\sum_{j\in n} c((g^{-1})_{ji})X_j\right).
\]
Indeed, the coefficient of \(Z_j\) on the left is \(\sum_k c((g^{-1})_{jk})X_k\), while on the right it is \(\sum_i c((g^{-1})_{ji})X_i\). Since \(\operatorname{map}(\rho_g)\) is a ring homomorphism, it preserves \(K\)-th powers. \(\square\)

<!-- lean: Formalism.UG.P.polyAct_weyl_gen -->
**Lemma 8 (Action sends multinomial monomials into the Weyl subspace).** Let \(g\in GL_n(O)\), let \(K\in\mathbb N\), and let \(\alpha\) be a finitely supported exponent vector with \(\deg\alpha=K\). Then
\[
\rho_g\!\left(\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha))\right)\in W_K.
\]

Proof. By Lemma 6,
\[
\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha))
=
\operatorname{coeff}_{Z^\alpha}\!\left(E^K\right),
\]
where \(E=\sum_j c'(X_j)Z_j\). Since \(\rho_g\) acts only on coefficients and not on the outer variables \(Z_i\), it commutes with coefficient extraction:
\[
\rho_g\!\left(\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha))\right)
=
\operatorname{coeff}_{Z^\alpha}\!\left(\operatorname{map}(\rho_g)(E^K)\right).
\]
By Lemma 7, this is the coefficient of \(Z^\alpha\) in
\[
\left(
\sum_{i\in n} c'(X_i)\,
\phi\!\left(\sum_{j\in n} c((g^{-1})_{ji})X_j\right)
\right)^K.
\]
Apply Lemma 4 with
\[
a_i=X_i,
\qquad
b_i=\sum_{j\in n} c((g^{-1})_{ji})X_j.
\]
The result is a finite sum over \(\beta\in\mathcal P_K\):
\[
\sum_{\beta\in\mathcal P_K}
\left(\operatorname{mult}(\beta)\prod_i X_i^{\beta_i}\right)
c(d_\beta),
\]
where
\[
d_\beta
=
\operatorname{coeff}_{X^\alpha}\!\left(\prod_{i\in n} b_i^{\beta_i}\right)\in O.
\]
Thus the summand equals
\[
d_\beta\cdot \operatorname{monomial}(\beta,\operatorname{mult}(\beta)).
\]
Since \(\beta\in\mathcal P_K\), we have \(\deg\beta=K\), so \(\operatorname{monomial}(\beta,\operatorname{mult}(\beta))\in W_K\) by definition. The subspace \(W_K\) is an \(O\)-submodule, so each scalar multiple and the entire finite sum lie in \(W_K\). \(\square\)

<!-- lean: Formalism.UG.P.weyl_module_stable -->
**Theorem 9 (Stability of the Weyl subspace).** For every commutative ring \(O\), finite set \(n\), \(K\in\mathbb N\), \(g\in GL_n(O)\), and \(P\in W_K\), one has \(\rho_g(P)\in W_K\). Equivalently, every Weyl subspace \(W_K\) is stable under every polynomial action \(\rho_g\).

Proof. The subspace \(W_K\) is, by definition, the \(O\)-linear span of the multinomial monomials \(\operatorname{monomial}(\alpha,\operatorname{mult}(\alpha))\) with \(\deg\alpha=K\). The map \(\rho_g\) is an \(O\)-algebra homomorphism, hence in particular \(O\)-linear, so the preimage of \(W_K\) under \(\rho_g\) is an \(O\)-submodule. By Lemma 8, this preimage contains every spanning generator of \(W_K\). Therefore it contains all of \(W_K\), which means \(\rho_g(W_K)\subseteq W_K\). \(\square\)
