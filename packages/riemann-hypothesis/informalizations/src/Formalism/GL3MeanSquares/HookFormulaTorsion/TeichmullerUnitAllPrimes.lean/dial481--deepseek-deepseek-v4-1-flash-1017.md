---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/TeichmullerUnitAllPrimes.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a chain of algebraic and analytic lemmas used to control quadratic coboundaries, unitary characters, power-series logarithms, and a \(2\)-adic model cocycle. Its culminating result is a Teichmüller-unit statement: for every odd prime \(p\), if a Witt vector \(\varepsilon\) over the algebraic closure of \(\mathbb F_p\) satisfies \(\varepsilon^{p^2-1}=-1\), then the Witt-vector Frobenius applied twice sends \(\varepsilon\) to \(-\varepsilon\). The central idea is to compare \(\varepsilon\) with its Frobenius square through the factorization of \(a^{p^2-1}-b^{p^2-1}\), then rule out the geometric-sum factor by reducing modulo \(p\).

Throughout, for a map \(\phi\) from an additive group to an abelian group, write
\[
B_\phi(u,v)=\phi(u+v)-\phi(u)-\phi(v).
\]
This expression is symmetric in \(u,v\). For a star ring, \(x^*\) denotes the involution.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.adjoint_from_norm -->
**Lemma 1 (Adjoint from norm).** Let \(R_1\) be a commutative ring, let \(S_1\) be a commutative ring with involution, and suppose \(S_1\) is an \(R_1\)-algebra with structure map \(\iota_1:R_1\to S_1\). Let \(M_1\) be an \(S_1\)-module and \(Q_1\) an \(R_1\)-module. Let \(\varphi_1:M_1\to Q_1\) and \(\nu_1:S_1\to R_1\). Assume
\[
\iota_1(\nu_1(\alpha))=\alpha^*\alpha\qquad(\alpha\in S_1),
\]
and that for every \(r_1\in R_1\) and \(u_1,v_1\in M_1\),
\[
B_{\varphi_1}(u_1,\iota_1(r_1)v_1)=r_1B_{\varphi_1}(u_1,v_1).
\]
Let \(\alpha_1\in S_1^\times\) satisfy
\[
\varphi_1(\alpha_1 u)=\nu_1(\alpha_1)\varphi_1(u)\qquad(u\in M_1).
\]
Then for all \(u_1,v_1\in M_1\),
\[
B_{\varphi_1}(\alpha_1u_1,v_1)=B_{\varphi_1}(u_1,\alpha_1^*v_1).
\]

*Proof.* For any \(u,v\in M_1\),
\[
B_{\varphi_1}(\alpha_1u,\alpha_1v)
=\varphi_1(\alpha_1(u+v))-\varphi_1(\alpha_1u)-\varphi_1(\alpha_1v)
=\nu_1(\alpha_1)B_{\varphi_1}(u,v).
\]
Put \(v=\alpha_1^{-1}w\). Using the \(R_1\)-linearity of \(B_{\varphi_1}\) in its second variable and the relation \(\iota_1(\nu_1(\alpha_1))=\alpha_1^*\alpha_1\), we obtain
\[
B_{\varphi_1}(\alpha_1u,w)
=\nu_1(\alpha_1)B_{\varphi_1}(u,\alpha_1^{-1}w)
=B_{\varphi_1}(u,\alpha_1^*\alpha_1\alpha_1^{-1}w)
=B_{\varphi_1}(u,\alpha_1^*w).
\]
The unit hypothesis on \(\alpha_1\) is used exactly to form \(\alpha_1^{-1}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.adjoint_additive -->
**Lemma 2 (Additivity of the adjoint relation).** Let \(S_2\) be a commutative ring with involution, let \(M_2\) be an \(S_2\)-module, let \(Q_2\) be an abelian group, and let \(\varphi_2:M_2\to Q_2\). Suppose \(B_{\varphi_2}\) is additive in its first variable. Let \(\alpha_2,\beta_2\in S_2\). If
\[
B_{\varphi_2}(\alpha_2u,v)=B_{\varphi_2}(u,\alpha_2^*v),\qquad
B_{\varphi_2}(\beta_2u,v)=B_{\varphi_2}(u,\beta_2^*v)
\]
for all \(u,v\in M_2\), then
\[
B_{\varphi_2}((\alpha_2+\beta_2)u,v)
=B_{\varphi_2}(u,(\alpha_2+\beta_2)^*v)
\]
for all \(u,v\in M_2\).

*Proof.* Using additivity in the first variable, symmetry of \(B_{\varphi_2}\), additivity in the first variable again, and symmetry once more,
\[
\begin{aligned}
B_{\varphi_2}((\alpha_2+\beta_2)u,v)
&=B_{\varphi_2}(\alpha_2u,v)+B_{\varphi_2}(\beta_2u,v)\\
&=B_{\varphi_2}(u,\alpha_2^*v)+B_{\varphi_2}(u,\beta_2^*v)\\
&=B_{\varphi_2}(\alpha_2^*v,u)+B_{\varphi_2}(\beta_2^*v,u)\\
&=B_{\varphi_2}((\alpha_2^*+\beta_2^*)v,u)\\
&=B_{\varphi_2}(u,(\alpha_2+\beta_2)^*v).
\end{aligned}
\]
\(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.cross_terms_vanish -->
**Lemma 3 (Cross terms are two-torsion).** Let \(M_3,N_3,Q_3\) be abelian groups and let \(\Phi_3:M_3\times N_3\to Q_3\). Suppose \(B_{\Phi_3}\) is additive in its first variable and that
\[
\Phi_3(-x_3,y_3)=\Phi_3(x_3,y_3)
\]
for all \(x_3\in M_3\), \(y_3\in N_3\). Then for all such \(x_3,y_3\),
\[
2B_{\Phi_3}((x_3,0),(0,y_3))=0.
\]

*Proof.* Additivity in the first variable applied to \((0,0)+(0,0)=(0,0)\) gives
\[
B_{\Phi_3}((0,0),(0,y_3))=0.
\]
Then
\[
B_{\Phi_3}((x_3,0),(0,y_3))+B_{\Phi_3}((-x_3,0),(0,y_3))
=B_{\Phi_3}((0,0),(0,y_3))=0.
\]
The evenness hypothesis gives
\[
B_{\Phi_3}((-x_3,0),(0,y_3))=B_{\Phi_3}((x_3,0),(0,y_3)),
\]
so the displayed sum is \(2B_{\Phi_3}((x_3,0),(0,y_3))\), which therefore vanishes. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.genus_one_character -->
**Lemma 4 (Genus-one character identity).** For every \(x_4=(x_{4,1},x_{4,2})\in(\mathbb Z/2)^2\),
\[
\eta_4(x_4)(-1)^{\rho_4(x_{4,1}+x_{4,2})}
=(-1)^{\rho_4(x_{4,1}x_{4,2})},
\]
where \(\eta_4(x_4)=1\) if \(x_4=0\) and \(\eta_4(x_4)=-1\) otherwise, and \(\rho_4\) denotes the representative in \(\{0,1\}\) of an element of \(\mathbb Z/2\).

*Proof.* There are four cases. At \((0,0)\) both sides are \(1\). At \((1,0)\) and \((0,1)\), the left side is \((-1)(-1)=1\) and the right side is \(1\). At \((1,1)\), the left side is \((-1)\cdot 1=-1\) and the right side is \(-1\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.split_component_vanishes -->
**Lemma 5 (A split component vanishes).** Let \(R_5\) be a commutative ring, let \(M_5,Q_5\) be \(R_5\)-modules, let \(\varphi_5:M_5\to Q_5\), and let \(a_5,\tilde a_5\in R_5\). Assume:
1. \(B_{\varphi_5}\) is additive in its first variable;
2. \(B_{\varphi_5}(r_5u,v)=r_5B_{\varphi_5}(u,v)\) for all \(r_5\in R_5\), \(u,v\in M_5\);
3. \(B_{\varphi_5}(a_5u,v)=B_{\varphi_5}(u,\tilde a_5v)\) for all \(u,v\in M_5\);
4. \(a_5-\tilde a_5\) is a unit of \(R_5\);
5. \(\varphi_5(-u)=\varphi_5(u)\) for all \(u\in M_5\);
6. \(\varphi_5(0)=0\);
7. \(Q_5\) has no nonzero two-torsion: \(q+q=0\) implies \(q=0\).

Then \(B_{\varphi_5}\) vanishes identically and \(\varphi_5\) vanishes identically.

*Proof.* For arbitrary \(u,v\in M_5\), using first-variable linearity, the adjunction relation, symmetry of \(B_{\varphi_5}\), first-variable linearity again, and symmetry,
\[
a_5B_{\varphi_5}(u,v)
=B_{\varphi_5}(a_5u,v)
=B_{\varphi_5}(u,\tilde a_5v)
=B_{\varphi_5}(\tilde a_5v,u)
=\tilde a_5B_{\varphi_5}(v,u)
=\tilde a_5B_{\varphi_5}(u,v).
\]
Thus \((a_5-\tilde a_5)B_{\varphi_5}(u,v)=0\). Since \(a_5-\tilde a_5\) is a unit, \(B_{\varphi_5}(u,v)=0\). Next,
\[
0=B_{\varphi_5}(u,-u)
=\varphi_5(0)-\varphi_5(u)-\varphi_5(-u)
=-2\varphi_5(u),
\]
where we used \(\varphi_5(0)=0\) and evenness. The absence of nonzero two-torsion in \(Q_5\) gives \(\varphi_5(u)=0\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.equal_powers_formula -->
**Lemma 6 (Equal positive powers of unit power series).** Let \(R_6\) be a commutative integral domain of characteristic zero, let \(\Sigma_6\) be a set of variables, let \(N_6>0\), and let \(F_6,G_6\) be formal power series over \(R_6\) in the variables \(\Sigma_6\). If both \(F_6\) and \(G_6\) have constant term \(1\) and
\[
F_6^{N_6}=G_6^{N_6},
\]
then \(F_6=G_6\).

*Proof.* Factor
\[
F_6^{N_6}-G_6^{N_6}
=(F_6-G_6)\sum_{j=0}^{N_6-1}F_6^jG_6^{N_6-1-j}.
\]
The left side is zero. The multivariate power-series ring over an integral domain is an integral domain, so either \(F_6-G_6=0\), or the geometric sum factor is zero. If the sum factor were zero, applying the constant-term map would give
\[
\sum_{j=0}^{N_6-1}1=N_6=0,
\]
because both series have constant term \(1\). This contradicts characteristic zero and \(N_6>0\). Hence the sum factor is nonzero, and therefore \(F_6-G_6=0\). \(\square\)

Let \(\mathbb T=\{w\in\mathbb C:\lVert w\rVert_{\mathbb C}=1\}\) be the circle group, and let \(\mathcal U(E)\) denote the unitary subgroup of the units of a star field \(E\).

<!-- lean: Formalism.HermitianLattices.ModelCocycles.character_power_formula -->
**Lemma 7 (Powers of a character).** Let \(E_7\) be a field with involution, let \(\Psi_7\) be a finite set of ring homomorphisms \(E_7\to\mathbb C\), let \(A_7\) be a commutative group, let \(\iota_7:\mathcal U(E_7)\to A_7\) be a homomorphism, let \(K_7\le A_7\) be a subgroup, and let \(\chi_7:A_7\to\mathbb T\) be a character. Assume that \(\chi_7\) is trivial on \(K_7\), and that for every unitary \(z_7\in\mathcal U(E_7)\),
\[
\chi_7(\iota_7(z_7))=\prod_{\tau\in\Psi_7}\tau(z_7)^{-1}
\]
as complex numbers. Then for all \(t_7\in A_7\), \(h_7\in\mathbb N\), \(z_7\in\mathcal U(E_7)\), and \(k_7\in K_7\), if
\[
t_7^{h_7}=\iota_7(z_7)k_7,
\]
then
\[
\chi_7(t_7)^{h_7}=\prod_{\tau\in\Psi_7}\tau(z_7)^{-1}.
\]

*Proof.* Using multiplicativity and triviality on \(K_7\),
\[
\chi_7(t_7)^{h_7}
=\chi_7(t_7^{h_7})
=\chi_7(\iota_7(z_7)k_7)
=\chi_7(\iota_7(z_7))\chi_7(k_7)
=\chi_7(\iota_7(z_7)).
\]
The stated formula for \(\chi_7(\iota_7(z_7))\) completes the proof. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.character_modulus_all -->
**Lemma 8 (Modulus of the character after arbitrary complex endomorphisms).** Let \(E_8\) be a field with involution, let \(\Psi_8\) be a finite set of ring homomorphisms \(E_8\to\mathbb C\), let \(A_8\) be a commutative group, let \(\iota_8:\mathcal U(E_8)\to A_8\) be a homomorphism, let \(K_8\le A_8\) be a subgroup, and let \(\chi_8:A_8\to\mathbb T\) be a character. Assume that every ring homomorphism \(\tau:E_8\to\mathbb C\) satisfies
\[
\tau(x^*)=\overline{\tau(x)}\qquad(x\in E_8).
\]
Assume also that \(\chi_8\) is trivial on \(K_8\), and that for every unitary \(z_8\in\mathcal U(E_8)\),
\[
\chi_8(\iota_8(z_8))=\prod_{\tau\in\Psi_8}\tau(z_8)^{-1}.
\]
Let \(t_8\in A_8\), \(h_8>0\), \(z_8\in\mathcal U(E_8)\), and \(k_8\in K_8\). If
\[
t_8^{h_8}=\iota_8(z_8)k_8,
\]
then for every ring endomorphism \(s_8:\mathbb C\to\mathbb C\),
\[
\lVert s_8(\chi_8(t_8))\rVert_{\mathbb C}=1.
\]

*Proof.* By Lemma 7,
\[
\chi_8(t_8)^{h_8}=\prod_{\tau\in\Psi_8}\tau(z_8)^{-1}.
\]
Apply \(s_8\) and take complex norms. For each \(\tau\in\Psi_8\), the unitary condition \(z_8^*z_8=1\) and the conjugation-compatibility hypothesis applied to \(s_8\circ\tau\) give
\[
\overline{s_8(\tau(z_8))}\,s_8(\tau(z_8))=1,
\]
hence \(\lVert s_8(\tau(z_8))\rVert_{\mathbb C}=1\). Therefore
\[
\lVert s_8(\chi_8(t_8))\rVert_{\mathbb C}^{h_8}=1.
\]
Since \(h_8>0\) and the norm is nonnegative, \(\lVert s_8(\chi_8(t_8))\rVert_{\mathbb C}=1\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.model_cocycle_exponent -->
**Lemma 9 (The model cocycle exponent identity).** Let \(E_9\) be a field of characteristic zero with involution, let \(V_9\) be an additive group, let \(h_9:V_9\times V_9\to E_9\), and let \(s_9\in E_9\). Assume \(h_9\) is additive in its first variable,
\[
h_9(x,y)=h_9(y,x)^*\qquad(x,y\in V_9),
\]
and \(s_9^*=-s_9\). Let \(x_9,y_9\in V_9\), and let \(a_9,b_9\in E_9\) be fixed by the involution. If
\[
h_9(x_9,y_9)=\frac{a_9+b_9s_9}{2},
\]
then
\[
\frac{b_9}{2}
-\frac{h_9(x_9+y_9,x_9+y_9)-h_9(x_9,x_9)-h_9(y_9,y_9)}{2}
=\frac{b_9-a_9}{2}.
\]

*Proof.* The Hermitian property together with additivity in the first variable gives additivity in the second variable. Hence
\[
h_9(x_9+y_9,x_9+y_9)
=h_9(x_9,x_9)+h_9(x_9,y_9)+h_9(y_9,x_9)+h_9(y_9,y_9).
\]
Also
\[
h_9(y_9,x_9)=h_9(x_9,y_9)^*
=\left(\frac{a_9+b_9s_9}{2}\right)^*
=\frac{a_9-b_9s_9}{2},
\]
because \(a_9,b_9\) are fixed and \(s_9^*=-s_9\). Thus the two cross terms add to \(a_9\), and
\[
\frac{b_9}{2}-\frac{a_9}{2}=\frac{b_9-a_9}{2}.
\]
\(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.isotropic_vector_zero -->
**Lemma 10 (Isotropic vectors give zero).** Let \(R_{10}\) be a commutative ring, let \(S_{10}\) be a commutative ring with involution which is an \(R_{10}\)-algebra via an injective structure map \(\iota_{10}:R_{10}\to S_{10}\). Let \(M_{10}\) be an \(S_{10}\)-module and \(Q_{10}\) an \(R_{10}\)-module. Let \(\varphi_{10}:M_{10}\to Q_{10}\) and \(\nu_{10}:S_{10}\to R_{10}\). Assume:
1. \(\iota_{10}(\nu_{10}(\alpha))=\alpha^*\alpha\) for all \(\alpha\in S_{10}\);
2. \(B_{\varphi_{10}}\) is additive in its first variable;
3. \(B_{\varphi_{10}}(\alpha u,v)=B_{\varphi_{10}}(u,\alpha^*v)\) for all \(\alpha\in S_{10}\), \(u,v\in M_{10}\);
4. \(\varphi_{10}(\alpha u)=\nu_{10}(\alpha)\varphi_{10}(u)\) for all \(\alpha\in S_{10}\), \(u\in M_{10}\).

Let \(I_{10},J_{10}\) be finite sets, let \(c_{e i}\in S_{10}\) for \(e\in I_{10}\), \(i\in J_{10}\), and let \(t_e\in M_{10}\). If for all \(e,e'\in I_{10}\),
\[
\sum_{i\in J_{10}}c_{e i}^*c_{e' i}=0,
\]
then
\[
\sum_{i\in J_{10}}\varphi_{10}\left(\sum_{e\in I_{10}}c_{e i}t_e\right)=0.
\]

*Proof.* First, injectivity of \(\iota_{10}\) and the relation \(\iota_{10}(\nu_{10}(\alpha))=\alpha^*\alpha\) give \(\nu_{10}(0)=0\). Then \(\varphi_{10}(0)=\varphi_{10}(0\cdot0)=\nu_{10}(0)\varphi_{10}(0)=0\).

We prove by induction on finite subsets \(L\subseteq I_{10}\) that
\[
\sum_{i\in J_{10}}\varphi_{10}\left(\sum_{e\in L}c_{e i}t_e\right)=0.
\]
The empty set is handled by \(\varphi_{10}(0)=0\). For the induction step, fix \(a\in I_{10}\setminus L\) and put
\[
w_i=\sum_{e\in L}c_{e i}t_e.
\]
Then
\[
\varphi_{10}(c_{a i}t_a+w_i)
=\varphi_{10}(c_{a i}t_a)+\varphi_{10}(w_i)+B_{\varphi_{10}}(c_{a i}t_a,w_i).
\]
The sum of the middle terms is zero by the induction hypothesis. For the first terms,
\[
\varphi_{10}(c_{a i}t_a)=\nu_{10}(c_{a i})\varphi_{10}(t_a),
\]
and orthogonality with \(e=e'=a\), together with injectivity of \(\iota_{10}\), gives \(\sum_i\nu_{10}(c_{a i})=0\); hence the sum of these first terms is zero. Finally, using the adjunction relation and additivity of \(B_{\varphi_{10}}\) in its second variable,
\[
\sum_i B_{\varphi_{10}}(c_{a i}t_a,w_i)
=\sum_{e\in L}\sum_i B_{\varphi_{10}}\bigl(t_a,c_{a i}^*c_{e i}t_e\bigr)
=\sum_{e\in L}B_{\varphi_{10}}\left(t_a,\left(\sum_i c_{a i}^*c_{e i}\right)t_e\right)=0,
\]
where the last equality is orthogonality for the pair \(a,e\). Thus the induction step holds. Taking \(L=I_{10}\) gives the desired identity. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.model_cocycle_order_two -->
**Lemma 11 (The \(2\)-adic model cocycle of order two).** Let \(d_{11}\in\mathbb N\) satisfy \(d_{11}\equiv7\pmod 8\). Let \(\mathbb Q_2\) be the field of \(2\)-adic numbers and \(\mathbb Z_2\) its ring of \(2\)-adic integers, with \(2\)-adic norm \(\lVert\cdot\rVert_2\). Then:
1. There exists \(\delta_{11}\in\mathbb Q_2\) with \(\delta_{11}^2=-d_{11}\).
2. For every such \(\delta_{11}\), the elements
\[
\lambda_{11}=\frac{1-\delta_{11}}{2\delta_{11}},\qquad
\mu_{11}=-\frac{1+\delta_{11}}{2\delta_{11}}
\]
satisfy \(\lVert\lambda_{11}\rVert_2\le1\), \(\lVert\mu_{11}\rVert_2\le1\), and for all \(a_{11},b_{11}\in\mathbb Q_2\),
\[
\lambda_{11}\frac{a_{11}+b_{11}\delta_{11}}2
+\mu_{11}\frac{a_{11}-b_{11}\delta_{11}}2
=\frac{b_{11}-a_{11}}2.
\]

*Proof.* Write \(d_{11}+1=8m_{11}\). We use Hensel's lemma for \(\mathbb Z_2\): if \(F\in\mathbb Z_2[X]\), \(a\in\mathbb Z_2\), and \(\lVert F(a)\rVert_2<\lVert F'(a)\rVert_2^2\), then \(F\) has a root in \(\mathbb Z_2\). Apply this to \(F(X)=X^2+d_{11}\) and \(a=1\). Then
\[
F(1)=1+d_{11}=8m_{11},\qquad F'(1)=2.
\]
Thus
\[
\lVert F(1)\rVert_2=\lVert8m_{11}\rVert_2\le 2^{-3}<2^{-2}=\lVert2\rVert_2^2=\lVert F'(1)\rVert_2^2,
\]
so Hensel gives \(z_{11}\in\mathbb Z_2\) with \(z_{11}^2+d_{11}=0\). Taking \(\delta_{11}=z_{11}\) gives the first assertion.

Now let \(\delta_{11}\in\mathbb Q_2\) satisfy \(\delta_{11}^2=-d_{11}\). Since \(d_{11}\equiv7\pmod8\), \(d_{11}\) is odd, so \(\lVert d_{11}\rVert_2=1\). Hence \(\lVert\delta_{11}\rVert_2^2=1\), so \(\lVert\delta_{11}\rVert_2=1\); in particular \(\delta_{11}\in\mathbb Z_2\) and \(\delta_{11}\ne0\). In \(\mathbb Z_2\),
\[
(1-\delta_{11})(1+\delta_{11})=1-\delta_{11}^2=1+d_{11}=8m_{11}=2(4m_{11}).
\]
Since \(2\) is prime in \(\mathbb Z_2\), it divides one of \(1-\delta_{11}\) or \(1+\delta_{11}\). If it divides one, it also divides the other because their sum is \(2\). Thus both factors are divisible by \(2\), so
\[
\lVert1-\delta_{11}\rVert_2\le\frac12,\qquad
\lVert1+\delta_{11}\rVert_2\le\frac12.
\]
Therefore
\[
\lVert\lambda_{11}\rVert_2\le\frac{1/2}{\lVert2\rVert_2\lVert\delta_{11}\rVert_2}=1,
\qquad
\lVert\mu_{11}\rVert_2\le1.
\]
For the identity, direct expansion gives
\[
(1-\delta_{11})(a_{11}+b_{11}\delta_{11})
-(1+\delta_{11})(a_{11}-b_{11}\delta_{11})
=2\delta_{11}(b_{11}-a_{11}).
\]
Dividing by \(4\delta_{11}\) and using \(\delta_{11}\ne0\) yields the claimed formula. \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.jets_of_log_unit -->
**Lemma 12 (Jets of a logarithm of a unit).** Let \(K_{12}\) be a field of characteristic zero, let \(R_{12}\subseteq K_{12}\) be a subring, and let \(U_{12},f_{12}\in K_{12}[[X]]\) be formal power series. Suppose every coefficient of \(U_{12}\) lies in \(R_{12}\), the constant term of \(U_{12}\) is \(1\), and
\[
f_{12}'\,U_{12}=U_{12}'.
\]
Then for every \(n_{12}\ge1\),
\[
(n_{12})!\,[X^{n_{12}}]f_{12}\in R_{12}.
\]

*Proof.* Write \(U_{12}=\sum_{j\ge0}u_jX^j\) and \(f_{12}'=\sum_{j\ge0}v_jX^j\). We first show \(v_j\in R_{12}\) for all \(j\), by strong induction on \(j\). Comparing the coefficient of \(X^j\) in \(f_{12}'U_{12}=U_{12}'\) gives
\[
v_j+\sum_{r=0}^{j-1}v_r u_{j-r}=(j+1)u_{j+1},
\]
where we used \(u_0=1\). Hence
\[
v_j=(j+1)u_{j+1}-\sum_{r=0}^{j-1}v_r u_{j-r}.
\]
All terms on the right lie in \(R_{12}\): the coefficients \(u_i\) do by hypothesis, the integers \((j+1)\) lie in \(R_{12}\), and the \(v_r\) for \(r<j\) lie in \(R_{12}\) by induction. Thus \(v_j\in R_{12}\).

Now let \(n_{12}\ge1\) and write \(n_{12}=k+1\). Since \(v_k=(k+1)[X^{k+1}]f_{12}\),
\[
(n_{12})!\,[X^{n_{12}}]f_{12}
=(k+1)!\,[X^{k+1}]f_{12}
=k!\,v_k.
\]
Both \(k!\) and \(v_k\) lie in \(R_{12}\), so the product lies in \(R_{12}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.ModelCocycles.teichmuller_unit_all_primes -->
**Theorem 13 (Teichmüller units for all odd primes).** Let \(p_{13}\) be an odd prime, let \(k_{13}=\overline{\mathbb F}_{p_{13}}\), and let \(W_{p_{13}}(k_{13})\) be the ring of \(p_{13}\)-typical Witt vectors over \(k_{13}\). Let \(F_{13}\) denote the Witt-vector Frobenius. If \(\varepsilon_{13}\in W_{p_{13}}(k_{13})\) satisfies
\[
\varepsilon_{13}^{p_{13}^2-1}=-1,
\]
then
\[
F_{13}^2(\varepsilon_{13})=-\varepsilon_{13}.
\]

*Proof.* Set \(N_{13}=p_{13}^2-1\), \(a_{13}=F_{13}^2(\varepsilon_{13})\), and \(b_{13}=-\varepsilon_{13}\). Since \(p_{13}\) is odd, \(p_{13}^2\) is odd and \(N_{13}\) is even. Also \(N_{13}+1=p_{13}^2\). Because \(F_{13}\) is a ring endomorphism,
\[
a_{13}^{N_{13}}
=F_{13}^2(\varepsilon_{13}^{N_{13}})
=F_{13}^2(-1)=-1,
\]
and, using that \(N_{13}\) is even,
\[
b_{13}^{N_{13}}
=(-\varepsilon_{13})^{N_{13}}
=(-1)^{N_{13}}\varepsilon_{13}^{N_{13}}
=-1.
\]
Thus \(a_{13}^{N_{13}}=b_{13}^{N_{13}}\), so
\[
0=a_{13}^{N_{13}}-b_{13}^{N_{13}}
=(a_{13}-b_{13})\sum_{i=0}^{N_{13}-1}a_{13}^i b_{13}^{N_{13}-1-i}.
\]
The ring \(W_{p_{13}}(k_{13})\) is an integral domain, so either \(a_{13}=b_{13}\), which is the desired conclusion, or the sum factor is zero.

We rule out the second possibility. Let \(c_{13}:W_{p_{13}}(k_{13})\to k_{13}\) be the constant-coefficient reduction modulo \(p_{13}\). It satisfies
\[
c_{13}(F_{13}(x))=c_{13}(x)^{p_{13}}.
\]
Put \(e_{13}=c_{13}(\varepsilon_{13})\). From \(\varepsilon_{13}^{N_{13}}=-1\) we get \(e_{13}^{N_{13}}=-1\), hence
\[
c_{13}(a_{13})=e_{13}^{p_{13}^2}=e_{13}^{N_{13}+1}=-e_{13}=c_{13}(b_{13}).
\]
If the sum factor were zero, applying \(c_{13}\) would give
\[
0=\sum_{i=0}^{N_{13}-1}c_{13}(a_{13})^i c_{13}(b_{13})^{N_{13}-1-i}
=N_{13}c_{13}(b_{13})^{N_{13}-1}.
\]
In \(k_{13}\) one has \(N_{13}=p_{13}^2-1\equiv-1\pmod{p_{13}}\), so
\[
N_{13}c_{13}(b_{13})^{N_{13}-1}
=-c_{13}(b_{13})^{N_{13}-1}.
\]
But \(c_{13}(b_{13})^{N_{13}}=-1\), so \(c_{13}(b_{13})\ne0\), and therefore \(-c_{13}(b_{13})^{N_{13}-1}\ne0\), a contradiction. Hence the sum factor is nonzero, and the integral-domain factorization forces \(a_{13}-b_{13}=0\). Therefore \(F_{13}^2(\varepsilon_{13})=-\varepsilon_{13}\). \(\square\)
