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
**Definition 1 (Adjoint-from-norm proposition).** This proposition asserts the following. Let \(Z,O\) be commutative rings, with \(O\) equipped with an involution \(\alpha\mapsto\alpha^*\), and let \(O\) be a \(Z\)-algebra via \(\mathrm{alg}:Z\to O\). Let \(M\) be an \(O\)-module, \(Q\) a \(Z\)-module, \(\phi:M\to Q\), and \(\nu:O\to Z\). Suppose that
\[
\mathrm{alg}(\nu(\beta))=\beta^*\beta
\]
for every \(\beta\in O\), and that
\[
\Delta_{\phi}(a,\mathrm{alg}(z)b)=z\,\Delta_{\phi}(a,b)
\]
for every \(z\in Z\) and \(a,b\in M\). Suppose also that for a unit \(\alpha\in O^\times\), one has
\[
\phi(\alpha u)=\nu(\alpha)\phi(u)
\]
for every \(u\in M\). Then for all \(a,b\in M\),
\[
\Delta_{\phi}(\alpha a,b)=\Delta_{\phi}(a,\alpha^* b).
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.AdjointAdd -->
**Definition 2 (Additivity of adjoint scalars).** Let \(O\) be a commutative ring with involution, \(M\) an \(O\)-module, \(Q\) an additive group, and \(\phi:M\to Q\). Assume that \(\Delta_{\phi}\) is additive in its first argument:
\[
\Delta_{\phi}(a+a',b)=\Delta_{\phi}(a,b)+\Delta_{\phi}(a',b)
\]
for all \(a,a',b\in M\). If \(\alpha,\alpha'\in O\) satisfy
\[
\Delta_{\phi}(\alpha a,b)=\Delta_{\phi}(a,\alpha^* b),
\qquad
\Delta_{\phi}(\alpha' a,b)=\Delta_{\phi}(a,(\alpha')^* b)
\]
for all \(a,b\in M\), then \(\alpha+\alpha'\) satisfies the same identity:
\[
\Delta_{\phi}((\alpha+\alpha')a,b)=\Delta_{\phi}(a,(\alpha+\alpha')^* b).
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.SplitVanish -->
**Definition 3 (Splitting vanishing).** Let \(Z\) be a commutative ring, \(M,Q\) be \(Z\)-modules, \(\phi:M\to Q\), and \(a,\bar a\in Z\). Assume:
1. \(\Delta_{\phi}\) is additive in its first argument;
2. \(\Delta_{\phi}(z x,y)=z\,\Delta_{\phi}(x,y)\) for all \(z\in Z\) and \(x,y\in M\);
3. \(\Delta_{\phi}(a x,y)=\Delta_{\phi}(x,\bar a y)\) for all \(x,y\in M\);
4. \(a-\bar a\) is a unit of \(Z\);
5. \(\phi(-u)=\phi(u)\) for all \(u\in M\);
6. \(\phi(0)=0\);
7. \(Q\) has no nonzero \(2\)-torsion: if \(q+q=0\), then \(q=0\).

Then \(\Delta_{\phi}(x,y)=0\) for all \(x,y\in M\), and \(\phi(u)=0\) for all \(u\in M\).

<!-- lean: Formalism.HermitianLattices.ModelCocycles.IsotropicZero -->
**Definition 4 (Isotropic sums vanish).** Let \(Z,O\) be commutative rings, with \(O\) a star ring, and let \(O\) be a \(Z\)-algebra via an injective map \(\mathrm{alg}:Z\to O\). Let \(M\) be an \(O\)-module, \(Q\) a \(Z\)-module, \(\phi:M\to Q\), and \(\nu:O\to Z\). Suppose that
\[
\mathrm{alg}(\nu(\alpha))=\alpha^*\alpha
\]
for all \(\alpha\in O\), that \(\Delta_{\phi}\) is additive in its first argument, that
\[
\Delta_{\phi}(\alpha a,b)=\Delta_{\phi}(a,\alpha^* b)
\]
for all \(\alpha\in O\) and \(a,b\in M\), and that
\[
\phi(\alpha u)=\nu(\alpha)\phi(u)
\]
for all \(\alpha\in O\) and \(u\in M\). Let \(n,\iota\) be finite index sets, and let \(f_{e,i}\in O\) be indexed by \(e\in\iota\), \(i\in n\). If
\[
\sum_{i\in n} f_{e,i}^* f_{e',i}=0
\]
for all \(e,e'\in\iota\), then for every family \(t_e\in M\),
\[
\sum_{i\in n}\phi\!\left(\sum_{e\in\iota} f_{e,i} t_e\right)=0.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.CrossTermsVanish -->
**Definition 5 (Cross terms have order two).** Let \(M,N,Q\) be additive abelian groups and \(\Phi:M\times N\to Q\). Assume that \(\Delta_{\Phi}\) is additive in its first argument on the product group \(M\times N\), and that
\[
\Phi(-x,y)=\Phi(x,y)
\]
for all \(x\in M\), \(y\in N\). Then for all \(x\in M\), \(y\in N\),
\[
\Delta_{\Phi}((x,0),(0,y))+\Delta_{\Phi}((x,0),(0,y))=0.
\]
Thus twice the cross defect vanishes.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.EqualPowers -->
**Definition 6 (Unique \(N\)-th roots of formal power series).** Let \(R\) be a commutative integral domain of characteristic zero, let \(\Sigma\) be any set of variables, and let \(N\) be a positive natural number. If \(f,g\in R[[X_{\Sigma}]]\) are multivariate formal power series with constant coefficient \(1\) and if
\[
f^{N}=g^{N},
\]
then \(f=g\).

<!-- lean: Formalism.HermitianLattices.ModelCocycles.JetsOfLogUnit -->
**Definition 7 (Integrality of jets of a formal logarithm).** Let \(K\) be a field of characteristic zero, \(R\subseteq K\) a subring, and \(U,f\in K[[x]]\) formal power series. Assume that every coefficient of \(U\) lies in \(R\), that the constant coefficient of \(U\) is \(1\), and that
\[
f'\,U=U'
\]
in \(K[[x]]\). Then for every integer \(n\ge 1\),
\[
n!\,[x^n]f\in R.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.GenusOneCharacter -->
**Definition 8 (Genus-one character identity).** Let \(x=(a,b)\in(\mathbb Z/2)^2\), and let \(\tilde a,\tilde b\in\{0,1\}\) be the representatives of \(a,b\). Put \(\varepsilon(x)=1\) if \(x=0\) and \(\varepsilon(x)=-1\) otherwise. Then
\[
\varepsilon(x)(-1)^{\tilde a+\tilde b}=(-1)^{\tilde a\tilde b}.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.EpsTeichAll -->
**Definition 9 (Double Frobenius on a Teichmüller-type root).** Let \(p\) be an odd prime, and let \(\eta\) be an element of the Witt vector ring \(W(\overline{\mathbb F}_{p})\) over the algebraic closure of \(\mathbb F_{p}\). If
\[
\eta^{p^2-1}=-1,
\]
then the Frobenius on Witt vectors satisfies
\[
\operatorname{Frob}^2(\eta)=-\eta.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ChiPower -->
**Definition 10 (Powers of a unitary character).** Let \(E\) be a field with involution, let \(E^{(1)}\) be its unitary group, and let \(\Psi\) be a finite set of unital ring homomorphisms \(E\to\mathbb C\). Let \(A\) be a commutative group, \(\iota:E^{(1)}\to A\) a group homomorphism, \(K\le A\) a subgroup, and \(\chi:A\to\mathbb T\) a character into the circle group. Assume that \(\chi\) is trivial on \(K\), and that for every unitary \(z\in E^{(1)}\),
\[
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1},
\]
with the equality understood in \(\mathbb C\). Then for all \(t\in A\), all \(h\in\mathbb N\), all \(z\in E^{(1)}\), and all \(k\in K\), if
\[
t^h=\iota(z)k,
\]
then
\[
\chi(t)^h=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ChiModulusAll -->
**Definition 11 (Modulus of the character power).** Let \(E\) be a field with involution, \(\Psi\) a finite set of unital ring homomorphisms \(E\to\mathbb C\), \(A\) a commutative group, \(\iota:E^{(1)}\to A\), \(K\le A\), and \(\chi:A\to\mathbb T\). Assume that every unital ring homomorphism \(\tau:E\to\mathbb C\) is star-preserving:
\[
\tau(x^*)=\overline{\tau(x)}
\]
for all \(x\in E\). Assume also that \(\chi\) is trivial on \(K\), and that for every unitary \(z\in E^{(1)}\),
\[
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1}.
\]
Then for all \(t\in A\), all positive \(h\in\mathbb N\), all \(z\in E^{(1)}\), and all \(k\in K\), if
\[
t^h=\iota(z)k,
\]
then for every unital ring homomorphism \(s:\mathbb C\to\mathbb C\),
\[
\lVert s(\chi(t))\rVert=1,
\]
where the norm is the complex absolute value.

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ModelCocycleExponent -->
**Definition 12 (Characteristic-zero model cocycle exponent).** Let \(E\) be a field of characteristic zero with involution, let \(V\) be an additive abelian group, let \(h:V\times V\to E\), and let \(s\in E\) satisfy
\[
s^*=-s.
\]
Assume that \(h\) is additive in its first argument,
\[
h(u+u',v)=h(u,v)+h(u',v),
\]
and Hermitian,
\[
h(u,v)=h(v,u)^*.
\]
Let \(a,b\in E\) be fixed by the involution, and suppose that for some \(x,y\in V\),
\[
h(x,y)=\frac{a+bs}{2}.
\]
Then
\[
\frac{b}{2}
-\frac{h(x+y,x+y)-h(x,x)-h(y,y)}{2}
=\frac{b-a}{2}.
\]

<!-- lean: Formalism.HermitianLattices.ModelCocycles.ModelCocycleTwo -->
**Definition 13 (2-adic model cocycle identity).** This proposition asserts that for every \(d\in\mathbb N\) satisfying \(d\equiv 7\pmod 8\), there exists \(\delta\in\mathbb Q_2\) with
\[
\delta^2=-d.
\]
Moreover, for every such \(\delta\), the two elements
\[
\frac{1-\delta}{2\delta},
\qquad
-\frac{1+\delta}{2\delta}
\]
are \(2\)-adically integral, and for all \(u,v\in\mathbb Q_2\),
\[
\frac{1-\delta}{2\delta}\cdot\frac{u+v\delta}{2}
+
\left(-\frac{1+\delta}{2\delta}\right)\cdot\frac{u-v\delta}{2}
=
\frac{v-u}{2}.
\]
Here the norm used for \(2\)-adic integrality is the \(2\)-adic absolute value.
