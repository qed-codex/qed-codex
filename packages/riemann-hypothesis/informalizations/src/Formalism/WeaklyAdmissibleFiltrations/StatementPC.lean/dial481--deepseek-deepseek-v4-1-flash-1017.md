---
module: "src/Formalism/WeaklyAdmissibleFiltrations/StatementPC.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is definitions-only: it introduces potentially crystalline data, restricted representations, potential crystalline submodules, the potential crystallinity condition, the inertia subgroup, eigencomponents, an inertia decomposition condition, a Frobenius condition at a group element, and Frobenius stability of a finite character set. It contains no theorem statements or proofs; the conditions below are propositions, not established results.

Fix a base field \(F_0\), fields \(K_0,K,K_0',K'\), and commutative rings \(B,B_{\mathrm{dR}}\). The coefficient system carries the following algebra and scalar-tower structures: \(K_0\) and \(K\) are \(F_0\)-algebras with \(K\) a \(K_0\)-algebra and the scalar tower \(F_0\to K_0\to K\); similarly \(K'\) is a \(K_0'\)-algebra over \(F_0\) with tower \(F_0\to K_0'\to K'\). The ring \(B\) is a \(K_0\)-algebra and a \(K_0'\)-algebra over \(F_0\), with the scalar towers \(F_0\to K_0\to B\) and \(F_0\to K_0'\to B\). The ring \(B_{\mathrm{dR}}\) is a \(K_0\)-algebra, a \(K\)-algebra, a \(K_0'\)-algebra, and a \(K'\)-algebra over \(F_0\), with the scalar towers \(F_0\to K_0\to K\to B_{\mathrm{dR}}\) and \(F_0\to K_0'\to K'\to B_{\mathrm{dR}}\). Here \(\mathrm{alg}_{A\to R}\) denotes the algebra structure map \(A\to R\).

We use the imported notion of a period datum over a group \(\Gamma\). Such a datum \(P\) consists of a prime \(p\), finite-dimensionality of \(K_0\) and \(K\) over \(F_0\), a bijective \(F_0\)-algebra endomorphism \(\sigma\) of \(K_0\), an action \(\alpha\) of \(\Gamma\) by \(K_0\)-algebra automorphisms of \(B\) whose fixed elements are exactly the image of \(K_0\), an injective \(F_0\)-algebra endomorphism \(\Phi\) of \(B\) commuting with \(\alpha\) and satisfying \(\Phi(\mathrm{alg}_{K_0\to B}(c))=\mathrm{alg}_{K_0\to B}(\sigma(c))\), an action \(\delta\) of \(\Gamma\) by \(K\)-algebra automorphisms of \(B_{\mathrm{dR}}\) whose fixed elements are exactly the image of \(K\), an injective \(K_0\)-algebra map \(\iota:B\to B_{\mathrm{dR}}\) satisfying \(\iota(\alpha_g(b))=\delta_g(\iota(b))\), a decreasing exhaustive separated multiplicative \(\mathbb Z\)-filtration \(\mathrm{Fil}\) of \(B_{\mathrm{dR}}\) by \(K\)-submodules with \(1\in\mathrm{Fil}(0)\) and stable under \(\delta\), a character \(\chi:\Gamma\to F_0^\times\), and a unit \(t\in B\) such that \(\alpha_g(t)=\chi(g)t\), \(\Phi(t)=pt\), \(\iota(t)\in\mathrm{Fil}(1)\setminus\mathrm{Fil}(2)\), and whenever \(b\in B\) is fixed by \(\Phi\) and \(\iota(b)\in\mathrm{Fil}(0)\), then \(b\) lies in the image of \(F_0\). For a second period datum \(P'\), we write its corresponding objects as \(p',\sigma',\alpha',\Phi',\delta',\iota',\mathrm{Fil}',\chi',t'\).

Let \(P\) be a period datum over a group \(\Gamma\), with coefficient fields \(K_0,K\). Let \(L\) be an \(F_0\)-algebra, let \(V\) be an \(L\)-vector space that is also an \(F_0\)-module such that \(F_0\to L\to V\) is a scalar tower, and let \(\rho\) be an \(L\)-linear representation of \(\Gamma\) on \(V\). For \(g\in\Gamma\), let \(\mathrm{act}^{P}_{V,B}(g)\) be the \(L\)-linear endomorphism of \(V\otimes_{F_0}B\) induced by applying \(\rho(g)\) to the first tensor factor and the action \(\alpha_g\) of \(P\) on \(B\) to the second factor. Define
\[
D_{\mathrm{cris}}(P,\rho)=\bigcap_{g\in\Gamma}\ker\bigl(\mathrm{act}^{P}_{V,B}(g)-\operatorname{id}\bigr).
\]
The crystallinity condition \(\mathrm{IsCrys}(P,\rho)\) is the equality
\[
\dim_L D_{\mathrm{cris}}(P,\rho)=[K_0:F_0]\dim_L V,
\]
where \(K_0\) is the first coefficient field of \(P\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData -->
**Definition 1 (Potentially crystalline datum).** Let \(G\) be a group. A potentially crystalline datum \(\mathcal P\) for \(G\) consists of a normal finite-index subgroup \(H\le G\), a period datum \(P\) over \(G\) with coefficient fields \(K_0,K\), a period datum \(P'\) over \(H\) with coefficient fields \(K_0',K'\), and the following compatibilities. For \(h\in H\) and \(b\in B\), the actions on \(B\) agree:
\[
\alpha'_h(b)=\alpha_h(b).
\]
For \(h\in H\) and \(b\in B_{\mathrm{dR}}\), the actions on \(B_{\mathrm{dR}}\) agree:
\[
\delta'_h(b)=\delta_h(b).
\]
The endomorphisms \(\Phi'\) and \(\Phi\) agree as maps \(B\to B\), the maps \(\iota'\) and \(\iota\) agree as maps \(B\to B_{\mathrm{dR}}\), the filtrations satisfy \(\mathrm{Fil}'(a)=\mathrm{Fil}(a)\) for every integer \(a\), the primes satisfy \(p'=p\), the chosen units satisfy \(t'=t\), and the characters satisfy \(\chi'_h=\chi_h\) for every \(h\in H\). Finally, the action of \(G\) on \(B\) preserves the image of \(K_0'\): for every \(g\in G\) and \(c\in K_0'\), there exists \(c'\in K_0'\) such that
\[
\alpha_g(\mathrm{alg}_{K_0'\to B}(c))=\mathrm{alg}_{K_0'\to B}(c').
\]

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.resH -->
**Definition 2 (Restricted representation).** Let \(\mathcal P\) be a potentially crystalline datum for \(G\), let \(L\) be a field, let \(V\) be an \(L\)-vector space, and let \(\rho\) be an \(L\)-linear representation of \(G\) on \(V\). The restricted representation \(\rho_H\) of \(H\) on \(V\) is the composition \(\rho\circ\iota_H\), where \(\iota_H:H\to G\) is the inclusion map. It is an \(L\)-linear representation of \(H\) on \(V\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Dpcris -->
**Definition 3 (Potential crystalline submodule).** With \(\mathcal P\) and \(\rho\) as in Definition 2, assume additionally that \(L\) is an \(F_0\)-algebra, that \(V\) is an \(F_0\)-module, and that the \(F_0\)-module structure on \(V\) is compatible with the \(L\)-module structure, so that \(F_0\to L\to V\) is a scalar tower. Define
\[
D_{\mathrm{pcris}}(\mathcal P,\rho)=D_{\mathrm{cris}}(P',\rho_H).
\]
Explicitly,
\[
D_{\mathrm{pcris}}(\mathcal P,\rho)
=
\bigcap_{h\in H}\ker\bigl(\mathrm{act}^{P'}_{V,B}(h)-\operatorname{id}\bigr),
\]
where the action on the second tensor factor is the action of \(P'\) on \(B\) and the action on the first factor is \(\rho_H(h)=\rho(h)\). This is an \(L\)-submodule of \(V\otimes_{F_0}B\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.IsPotCrys -->
**Definition 4 (Potential crystallinity condition).** With \(\mathcal P,L,V,\rho\) satisfying the additional assumptions of Definition 3, the condition \(\mathrm{IsPotCrys}(\mathcal P,\rho)\) is the crystallinity condition for the period datum \(P'\) and the restricted representation \(\rho_H\):
\[
\mathrm{IsPotCrys}(\mathcal P,\rho)
\quad\text{is the statement}\quad
\dim_L D_{\mathrm{pcris}}(\mathcal P,\rho)
=
[K_0':F_0]\dim_L V.
\]
This is a proposition, not a proved theorem.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Iner -->
**Definition 5 (Inertia subgroup of the coefficient action).** For a potentially crystalline datum \(\mathcal P\), define
\[
I_{\mathrm{ner}}(\mathcal P)
=
\{\,g\in G:\alpha_g(\mathrm{alg}_{K_0'\to B}(c))=\mathrm{alg}_{K_0'\to B}(c)
\text{ for every }c\in K_0'\,\}.
\]
Here \(\alpha\) is the action of \(P\) on \(B\). This is a subgroup of \(G\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Eig -->
**Definition 6 (Eigencomponent for a character).** Let \(\mathcal P,L,V,\rho\) satisfy the additional assumptions of Definition 3, let \(I\le G\) be a subgroup, and let \(a:I\to L^\times\) be a character. Define
\[
\mathrm{Eig}_{\mathcal P,\rho}(I,a)
=
D_{\mathrm{pcris}}(\mathcal P,\rho)
\cap
\bigcap_{g\in I}
\ker\bigl(\mathrm{act}^{P}_{V,B}(g)-a(g)\operatorname{id}\bigr),
\]
where \(a(g)\) is viewed as an \(L\)-scalar. This is an \(L\)-submodule of \(V\otimes_{F_0}B\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.InertiaThrough -->
**Definition 7 (Inertia decomposition through a finite character set).** Let \(\mathcal P,L,V,\rho\) satisfy the additional assumptions of Definition 3, and let \(\Sigma\) be a finite set of characters \(I_{\mathrm{ner}}(\mathcal P)\to L^\times\). The condition \(\mathrm{InertiaThrough}(\mathcal P,\rho,\Sigma)\) holds if:

1. for every \(a\in\Sigma\), the restriction of \(a\) to \(I_{\mathrm{ner}}(\mathcal P)\cap H\) is trivial;
2. for every \(a\in\Sigma\), the order of \(a\) is coprime to the prime \(p\) of \(P\);
3. the potential crystalline submodule decomposes as the sum of the corresponding eigencomponents:
\[
D_{\mathrm{pcris}}(\mathcal P,\rho)
=
\sum_{a\in\Sigma}\mathrm{Eig}_{\mathcal P,\rho}\bigl(I_{\mathrm{ner}}(\mathcal P),a\bigr).
\]
This is a proposition.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.PotCrysData.IsFrob -->
**Definition 8 (Frobenius condition at a group element).** Let \(\mathcal P\) be a potentially crystalline datum and let \(F\in G\). The condition \(\mathrm{IsFrob}(\mathcal P,F)\) holds if for every \(c\in K_0'\),
\[
\alpha_F(\mathrm{alg}_{K_0'\to B}(c))
=
\mathrm{alg}_{K_0'\to B}(\sigma'(c)),
\]
where \(\alpha\) is the action of \(P\) on \(B\), and \(\sigma'\) is the bijective \(F_0\)-algebra endomorphism of \(K_0'\) that is part of the period datum \(P'\). This is a proposition.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.FrobStable -->
**Definition 9 (Frobenius stability of a finite character set).** Let \(G\) be a group, let \(L\) be a field, let \(I\le G\) be a subgroup, let \(F\in G\), and let \(\Sigma\) be a finite set of characters \(I\to L^\times\). The set \(\Sigma\) is Frobenius stable if for every \(a\in\Sigma\) there exists \(b\in\Sigma\) such that for all \(g,h\in I\),
\[
h=F^{-1}gF
\quad\Longrightarrow\quad
b(g)=a(h).
\]
This is a proposition.
