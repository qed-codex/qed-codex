---
module: "src/Formalism/RealPlaceAnalysis/FockPairGl.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs a Fock pairing on complex polynomials and uses two index sets with Boolean sign data to define signed annihilation and creation operators. The main assertions are the canonical commutation relations, the gl-relations together with mutual commutation of the two resulting families, adjointness of the operators with respect to the Fock pairing, and a Casimir identity for the associated number operator. The four assertions are stated as propositions; the module does not contain proofs of them.

<!-- lean: Formalism.REAL.fockF -->
**Definition 1 (Fock pairing).** Let \(\Sigma\) be an index set and let \(\mathbb C[x_s:s\in\Sigma]\) be the polynomial algebra in variables indexed by \(\Sigma\). For a polynomial \(u\), let \(\operatorname{supp} u\) be the finite set of exponent vectors with nonzero coefficient, and let \(c_m(u)\) be the coefficient of the monomial \(x^m\). For \(u,v\in\mathbb C[x_s:s\in\Sigma]\), define
\[
\langle u,v\rangle_{\mathrm{Fock}}
=
\sum_{m\in\operatorname{supp} u}
c_m(u)\,\overline{c_m(v)}
\prod_{s\in\operatorname{supp} m} m(s)! .
\]
Here \(m:\Sigma\to\mathbb N\) is finitely supported, and the empty product is \(1\).

We shall use the following imported notation. For a ring \(R\) and an \(r\times r\) matrix \(G=(G_{ab})_{a,b=1}^r\) over \(R\), write \(\mathrm{GlRel}(G)\) for the condition that
\[
G_{ab}G_{cd}-G_{cd}G_{ab}
=
\delta_{bc}G_{ad}-\delta_{da}G_{cb}
\]
for all \(a,b,c,d\in\{1,\dots,r\}\), where \(\delta\) is the Kronecker delta. For a Boolean-valued function \(\varepsilon\) on an index set, define \(\varsigma_\varepsilon(a,b)=1\) if \(\varepsilon_a=\varepsilon_b\), and \(\varsigma_\varepsilon(a,b)=-1\) otherwise. For a square matrix \(H=(H_{ab})_{a,b=1}^r\) over a ring, define
\[
\operatorname{Cas}(H)=\sum_{a,b=1}^r H_{ab}H_{ba}.
\]

Fix nonnegative integers \(M,n\), and let
\[
\mathcal P_{M,n}=\mathbb C[x_{i,a}:1\le i\le M,\ 1\le a\le n].
\]
All operators below are complex-linear endomorphisms of \(\mathcal P_{M,n}\). Let \(D_{i,a}\) denote the formal partial derivative with respect to \(x_{i,a}\), and let \(X_{i,a}\) denote multiplication by \(x_{i,a}\).

<!-- lean: Formalism.REAL.sgnv -->
**Definition 2 (Boolean equality sign).** For functions
\[
\varepsilon:\{1,\dots,M\}\to\{\mathrm{true},\mathrm{false}\},
\qquad
\eta:\{1,\dots,n\}\to\{\mathrm{true},\mathrm{false}\},
\]
define the Boolean value \(\chi^{\varepsilon,\eta}_{i,a}\) to be true exactly when \(\varepsilon_i=\eta_a\), and false otherwise.

<!-- lean: Formalism.REAL.bop -->
**Definition 3 (Signed annihilation operators).** For each \(i\in\{1,\dots,M\}\) and \(a\in\{1,\dots,n\}\), define
\[
A^{\varepsilon,\eta}_{i,a}
=
\begin{cases}
D_{i,a}, & \chi^{\varepsilon,\eta}_{i,a}\text{ is true},\\
X_{i,a}, & \chi^{\varepsilon,\eta}_{i,a}\text{ is false}.
\end{cases}
\]

<!-- lean: Formalism.REAL.bpl -->
**Definition 4 (Signed creation operators).** For each \(i\in\{1,\dots,M\}\) and \(a\in\{1,\dots,n\}\), define
\[
B^{\varepsilon,\eta}_{i,a}
=
\begin{cases}
X_{i,a}, & \chi^{\varepsilon,\eta}_{i,a}\text{ is true},\\
-D_{i,a}, & \chi^{\varepsilon,\eta}_{i,a}\text{ is false}.
\end{cases}
\]

<!-- lean: Formalism.REAL.Eg -->
**Definition 5 (Generators from the first index set).** For \(i,j\in\{1,\dots,M\}\), define
\[
E^{\varepsilon,\eta}_{ij}
=
\sum_{a=1}^{n} B^{\varepsilon,\eta}_{i,a}\circ A^{\varepsilon,\eta}_{j,a}.
\]

<!-- lean: Formalism.REAL.Eg' -->
**Definition 6 (Generators from the second index set).** For \(a,b\in\{1,\dots,n\}\), define
\[
E'^{\varepsilon,\eta}_{ab}
=
-\sum_{i=1}^{M} B^{\varepsilon,\eta}_{i,b}\circ A^{\varepsilon,\eta}_{i,a}.
\]

<!-- lean: Formalism.REAL.NN -->
**Definition 7 (Number operator).** Define
\[
\mathcal N^{\varepsilon,\eta}
=
\sum_{i=1}^{M} E^{\varepsilon,\eta}_{ii}.
\]

<!-- lean: Formalism.REAL.CCR -->
**Proposition 1 (Canonical commutation relations).** The assertion is that for all \(M,n,\varepsilon,\eta,i,j,a,b\),
\[
A^{\varepsilon,\eta}_{i,a}\circ B^{\varepsilon,\eta}_{j,b}
-
B^{\varepsilon,\eta}_{j,b}\circ A^{\varepsilon,\eta}_{i,a}
=
\delta_{i,j}\delta_{a,b} I,
\]
where \(I\) is the identity endomorphism of \(\mathcal P_{M,n}\), and
\[
A^{\varepsilon,\eta}_{i,a}\circ A^{\varepsilon,\eta}_{j,b}
=
A^{\varepsilon,\eta}_{j,b}\circ A^{\varepsilon,\eta}_{i,a},
\qquad
B^{\varepsilon,\eta}_{i,a}\circ B^{\varepsilon,\eta}_{j,b}
=
B^{\varepsilon,\eta}_{j,b}\circ B^{\varepsilon,\eta}_{i,a}.
\]

<!-- lean: Formalism.REAL.FockPairGl -->
**Proposition 2 (gl-relations and mutual commutation).** The assertion is that for all \(M,n,\varepsilon,\eta\),
\[
\mathrm{GlRel}(E^{\varepsilon,\eta}),
\qquad
\mathrm{GlRel}(E'^{\varepsilon,\eta}),
\]
where the ring multiplication in \(\mathrm{GlRel}\) is composition of endomorphisms, and that for all \(i,j,a,b\),
\[
E^{\varepsilon,\eta}_{ij}\circ E'^{\varepsilon,\eta}_{ab}
=
E'^{\varepsilon,\eta}_{ab}\circ E^{\varepsilon,\eta}_{ij}.
\]

<!-- lean: Formalism.REAL.FockAdj -->
**Proposition 3 (Adjointness of the Fock operators).** The assertion is that for all \(M,n,\varepsilon,\eta\) and all \(f,g\in\mathcal P_{M,n}\), the following hold. For all \(i,a\),
\[
\left\langle A^{\varepsilon,\eta}_{i,a} f,g\right\rangle_{\mathrm{Fock}}
=
\tau^{\varepsilon,\eta}_{i,a}
\left\langle f,B^{\varepsilon,\eta}_{i,a} g\right\rangle_{\mathrm{Fock}},
\]
where \(\tau^{\varepsilon,\eta}_{i,a}=1\) if \(\chi^{\varepsilon,\eta}_{i,a}\) is true and \(\tau^{\varepsilon,\eta}_{i,a}=-1\) otherwise. For all \(i,j\),
\[
\left\langle E^{\varepsilon,\eta}_{ij} f,g\right\rangle_{\mathrm{Fock}}
=
\varsigma_\varepsilon(i,j)
\left\langle f,E^{\varepsilon,\eta}_{ji} g\right\rangle_{\mathrm{Fock}}.
\]
For all \(a,b\),
\[
\left\langle E'^{\varepsilon,\eta}_{ab} f,g\right\rangle_{\mathrm{Fock}}
=
\varsigma_\eta(a,b)
\left\langle f,E'^{\varepsilon,\eta}_{ba} g\right\rangle_{\mathrm{Fock}}.
\]

<!-- lean: Formalism.REAL.FockCas -->
**Proposition 4 (Casimir identity).** The assertion is that for all \(M,n,\varepsilon,\eta\),
\[
\mathcal N^{\varepsilon,\eta}
=
-\sum_{a=1}^{n} E'^{\varepsilon,\eta}_{aa},
\]
and
\[
\operatorname{Cas}(E^{\varepsilon,\eta})
-
M\,\mathcal N^{\varepsilon,\eta}
=
\operatorname{Cas}(E'^{\varepsilon,\eta})
-
n\,\mathcal N^{\varepsilon,\eta},
\]
where \(M\) and \(n\) are regarded as complex scalars, and
\[
\operatorname{Cas}(E^{\varepsilon,\eta})
=
\sum_{i,j=1}^{M} E^{\varepsilon,\eta}_{ij}\circ E^{\varepsilon,\eta}_{ji},
\qquad
\operatorname{Cas}(E'^{\varepsilon,\eta})
=
\sum_{a,b=1}^{n} E'^{\varepsilon,\eta}_{ab}\circ E'^{\varepsilon,\eta}_{ba}.
\]
