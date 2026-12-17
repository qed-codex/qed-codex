---
module: "src/Formalism/GL3MeanSquares/ModelCocycleExponent.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module states thirteen named propositions (without proving them) around a model-cocycle calculation. Each definition below packages a mathematical statement as a proposition rather than proving it here. The central device is the defect of a map between additive groups: for an additive group \(G_{\mathrm{cob}}\), an additive group \(H_{\mathrm{cob}}\), and a function \(\phi:G_{\mathrm{cob}}\to H_{\mathrm{cob}}\), set
\[
\Delta_\phi(x,y)=\phi(x+y)-\phi(x)-\phi(y).
\]
This measures the failure of \(\phi\) to be additive. The assertions below use this defect to express adjointness under involutions and scalar actions, vanishing criteria for isotropic combinations, uniqueness of roots of formal power series, integrality of formal logarithms, character identities, Witt-vector Frobenius behavior, and two explicit exponent formulas.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.AdjointFromNorm -->
**Definition 1 (Adjoint-from-norm proposition).** This proposition asserts the following. Let \(Z_1,O_1\) be commutative rings, with \(O_1\) equipped with an involution \(\alpha\mapsto\alpha^*\), and let \(O_1\) be a \(Z_1\)-algebra via \(\mathrm{alg}_1:Z_1\to O_1\). Let \(M_1\) be an \(O_1\)-module, \(Q_1\) a \(Z_1\)-module, \(\phi_1:M_1\to Q_1\), and \(\nu_1:O_1\to Z_1\). Suppose that
\[
\mathrm{alg}_1(\nu_1(\alpha))=\alpha^*\alpha
\]
for every \(\alpha\in O_1\), and that
\[
\Delta_{\phi_1}(a,\mathrm{alg}_1(z)b)=z\,\Delta_{\phi_1}(a,b)
\]
for every \(z\in Z_1\) and \(a,b\in M_1\). Suppose also that for a unit \(\alpha\in O_1^\times\), one has
\[
\phi_1(\alpha u)=\nu_1(\alpha)\phi_1(u)
\]
for every \(u\in M_1\). Then for all \(a,b\in M_1\),
\[
\Delta_{\phi_1}(\alpha a,b)=\Delta_{\phi_1}(a,\alpha^* b).
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.AdjointAdd -->
**Definition 2 (Additivity of adjoint scalars).** Let \(O_2\) be a commutative ring with involution, \(M_2\) an \(O_2\)-module, \(Q_2\) an additive group, and \(\phi_2:M_2\to Q_2\). Assume that \(\Delta_{\phi_2}\) is additive in its first argument:
\[
\Delta_{\phi_2}(a+a',b)=\Delta_{\phi_2}(a,b)+\Delta_{\phi_2}(a',b)
\]
for all \(a,a',b\in M_2\). If \(\alpha,\alpha'\in O_2\) satisfy
\[
\Delta_{\phi_2}(\alpha a,b)=\Delta_{\phi_2}(a,\alpha^* b),
\qquad
\Delta_{\phi_2}(\alpha' a,b)=\Delta_{\phi_2}(a,(\alpha')^* b)
\]
for all \(a,b\in M_2\), then \(\alpha+\alpha'\) satisfies the same identity:
\[
\Delta_{\phi_2}((\alpha+\alpha')a,b)=\Delta_{\phi_2}(a,(\alpha+\alpha')^* b).
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.SplitVanish -->
**Definition 3 (Splitting vanishing).** Let \(Z_3\) be a commutative ring, \(M_3,Q_3\) be \(Z_3\)-modules, \(\phi_3:M_3\to Q_3\), and \(a_3,\bar a_3\in Z_3\). Assume:
1. \(\Delta_{\phi_3}\) is additive in its first argument;
2. \(\Delta_{\phi_3}(z x,y)=z\,\Delta_{\phi_3}(x,y)\) for all \(z\in Z_3\) and \(x,y\in M_3\);
3. \(\Delta_{\phi_3}(a_3 x,y)=\Delta_{\phi_3}(x,\bar a_3 y)\) for all \(x,y\in M_3\);
4. \(a_3-\bar a_3\) is a unit of \(Z_3\);
5. \(\phi_3(-u)=\phi_3(u)\) for all \(u\in M_3\);
6. \(\phi_3(0)=0\);
7. \(Q_3\) has no nonzero \(2\)-torsion: if \(q+q=0\), then \(q=0\).

Then \(\Delta_{\phi_3}(x,y)=0\) for all \(x,y\in M_3\), and \(\phi_3(u)=0\) for all \(u\in M_3\).

<!-- lean: Formalism.HermitianLattices.ModelCocycles.IsotropicZero -->
**Definition 4 (Isotropic sums vanish).** Let \(Z_4,O_4\) be commutative rings, with \(O_4\) a star ring, and let \(O_4\) be a \(Z_4\)-algebra via an injective map \(\mathrm{alg}_4:Z_4\to O_4\). Let \(M_4\) be an \(O_4\)-module, \(Q_4\) a \(Z_4\)-module, \(\phi_4:M_4\to Q_4\), and \(\nu_4:O_4\to Z_4\). Suppose that
\[
\mathrm{alg}_4(\nu_4(\alpha))=\alpha^*\alpha
\]
for all \(\alpha\in O_4\), that \(\Delta_{\phi_4}\) is additive in its first argument, that
\[
\Delta_{\phi_4}(\alpha a,b)=\Delta_{\phi_4}(a,\alpha^* b)
\]
for all \(\alpha\in O_4\) and \(a,b\in M_4\), and that
\[
\phi_4(\alpha u)=\nu_4(\alpha)\phi_4(u)
\]
for all \(\alpha\in O_4\) and \(u\in M_4\). Let \(n_4,\iota_4\) be finite index sets, and let \(f_{e,i}\in O_4\) be indexed by \(e\in\iota_4\), \(i\in n_4\). If
\[
\sum_{i\in n_4} f_{e,i}^* f_{e',i}=0
\]
for all \(e,e'\in\iota_4\), then for every family \(t_e\in M_4\),
\[
\sum_{i\in n_4}\phi_4\!\left(\sum_{e\in\iota_4} f_{e,i} t_e\right)=0.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.CrossTermsVanish -->
**Definition 5 (Cross terms have order two).** Let \(M_5,N_5,Q_5\) be additive abelian groups and \(\Phi_5:M_5\times N_5\to Q_5\). Assume that \(\Delta_{\Phi_5}\) is additive in its first argument on the product group \(M_5\times N_5\), and that
\[
\Phi_5(-x,y)=\Phi_5(x,y)
\]
for all \(x\in M_5\), \(y\in N_5\). Then for all \(x\in M_5\), \(y\in N_5\),
\[
\Delta_{\Phi_5}((x,0),(0,y))+\Delta_{\Phi_5}((x,0),(0,y))=0.
\]
Thus twice the cross defect vanishes.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.EqualPowers -->
**Definition 6 (Unique \(N\)-th roots of formal power series).** Let \(R_6\) be a commutative integral domain of characteristic zero, let \(\Sigma_6\) be any set of variables, and let \(N_6\) be a positive natural number. If \(f_6,g_6\in R_6[[X_{\Sigma_6}]]\) are multivariate formal power series with constant coefficient \(1\) and if
\[
f_6^{N_6}=g_6^{N_6},
\]
then \(f_6=g_6\).

<!-- lean: Formalism.HermitianLattices.ModelCocycles.JetsOfLogUnit -->
**Definition 7 (Integrality of jets of a formal logarithm).** Let \(K_7\) be a field of characteristic zero, \(R_7\subseteq K_7\) a subring, and \(U_7,f_7\in K_7[[x]]\) formal power series. Assume that every coefficient of \(U_7\) lies in \(R_7\), that the constant coefficient of \(U_7\) is \(1\), and that
\[
f_7'\,U_7=U_7'
\]
in \(K_7[[x]]\). Then for every integer \(n\ge 1\),
\[
n!\,[x^n]f_7\in R_7.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.GenusOneCharacter -->
**Definition 8 (Genus-one character identity).** Let \(x_8=(a_8,b_8)\in(\mathbb Z/2)^2\), and let \(\tilde a_8,\tilde b_8\in\{0,1\}\) be the representatives of \(a_8,b_8\). Put \(\varepsilon_8(x_8)=1\) if \(x_8=0\) and \(\varepsilon_8(x_8)=-1\) otherwise. Then
\[
\varepsilon_8(x_8)(-1)^{\tilde a_8+\tilde b_8}=(-1)^{\tilde a_8\tilde b_8}.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.EpsTeichAll -->
**Definition 9 (Double Frobenius on a Teichmüller-type root).** Let \(p_9\) be an odd prime, and let \(\eta_9\) be an element of the Witt vector ring \(W(\overline{\mathbb F}_{p_9})\) over the algebraic closure of \(\mathbb F_{p_9}\). If
\[
\eta_9^{p_9^2-1}=-1,
\]
then the Frobenius on Witt vectors satisfies
\[
\operatorname{Frob}^2(\eta_9)=-\eta_9.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ChiPower -->
**Definition 10 (Powers of a unitary character).** Let \(E_{10}\) be a field with involution, let \(E_{10}^{(1)}\) be its unitary group, and let \(\Psi_{10}\) be a finite set of unital ring homomorphisms \(E_{10}\to\mathbb C\). Let \(A_{10}\) be a commutative group, \(\iota_{10}:E_{10}^{(1)}\to A_{10}\) a group homomorphism, \(K_{10}\le A_{10}\) a subgroup, and \(\chi_{10}:A_{10}\to\mathbb T\) a character into the circle group. Assume that \(\chi_{10}\) is trivial on \(K_{10}\), and that for every unitary \(z\in E_{10}^{(1)}\),
\[
\chi_{10}(\iota_{10}(z))=\prod_{\tau\in\Psi_{10}}\tau(z)^{-1},
\]
with the equality understood in \(\mathbb C\). Then for all \(t\in A_{10}\), all \(h\in\mathbb N\), all \(z\in E_{10}^{(1)}\), and all \(k\in K_{10}\), if
\[
t^h=\iota_{10}(z)k,
\]
then
\[
\chi_{10}(t)^h=\prod_{\tau\in\Psi_{10}}\tau(z)^{-1}.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ChiModulusAll -->
**Definition 11 (Modulus of the character power).** Let \(E_{11}\) be a field with involution, \(\Psi_{11}\) a finite set of unital ring homomorphisms \(E_{11}\to\mathbb C\), \(A_{11}\) a commutative group, \(\iota_{11}:E_{11}^{(1)}\to A_{11}\), \(K_{11}\le A_{11}\), and \(\chi_{11}:A_{11}\to\mathbb T\). Assume that every unital ring homomorphism \(\tau:E_{11}\to\mathbb C\) is star-preserving:
\[
\tau(x^*)=\overline{\tau(x)}
\]
for all \(x\in E_{11}\). Assume also that \(\chi_{11}\) is trivial on \(K_{11}\), and that for every unitary \(z\in E_{11}^{(1)}\),
\[
\chi_{11}(\iota_{11}(z))=\prod_{\tau\in\Psi_{11}}\tau(z)^{-1}.
\]
Then for all \(t\in A_{11}\), all positive \(h\in\mathbb N\), all \(z\in E_{11}^{(1)}\), and all \(k\in K_{11}\), if
\[
t^h=\iota_{11}(z)k,
\]
then for every unital ring homomorphism \(s:\mathbb C\to\mathbb C\),
\[
\lVert s(\chi_{11}(t))\rVert=1,
\]
where the norm is the complex absolute value.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ModelCocycleExponent -->
**Definition 12 (Characteristic-zero model cocycle exponent).** Let \(E_{12}\) be a field of characteristic zero with involution, let \(V_{12}\) be an additive abelian group, let \(h_{12}:V_{12}\times V_{12}\to E_{12}\), and let \(s_{12}\in E_{12}\) satisfy
\[
s_{12}^*=-s_{12}.
\]
Assume that \(h_{12}\) is additive in its first argument,
\[
h_{12}(x+x',y)=h_{12}(x,y)+h_{12}(x',y),
\]
and Hermitian,
\[
h_{12}(x,y)=h_{12}(y,x)^*.
\]
Let \(a_{12},b_{12}\in E_{12}\) be fixed by the involution, and suppose that for some \(x_{12},y_{12}\in V_{12}\),
\[
h_{12}(x_{12},y_{12})=\frac{a_{12}+b_{12}s_{12}}{2}.
\]
Then
\[
\frac{b_{12}}{2}
-\frac{h_{12}(x_{12}+y_{12},x_{12}+y_{12})-h_{12}(x_{12},x_{12})-h_{12}(y_{12},y_{12})}{2}
=\frac{b_{12}-a_{12}}{2}.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ModelCocycleTwo -->
**Definition 13 (2-adic model cocycle identity).** This proposition asserts that for every \(d_{13}\in\mathbb N\) satisfying \(d_{13}\equiv 7\pmod 8\), there exists \(\delta_{13}\in\mathbb Q_2\) with
\[
\delta_{13}^2=-d_{13}.
\]
Moreover, for every such \(\delta_{13}\), the two elements
\[
\frac{1-\delta_{13}}{2\delta_{13}},
\qquad
-\frac{1+\delta_{13}}{2\delta_{13}}
\]
are \(2\)-adically integral, and for all \(u_{13},v_{13}\in\mathbb Q_2\),
\[
\frac{1-\delta_{13}}{2\delta_{13}}\cdot\frac{u_{13}+v_{13}\delta_{13}}{2}
+
\left(-\frac{1+\delta_{13}}{2\delta_{13}}\right)\cdot\frac{u_{13}-v_{13}\delta_{13}}{2}
=
\frac{v_{13}-u_{13}}{2}.
\]
Here the norm used for \(2\)-adic integrality is the \(2\)-adic absolute value.
