---
module: "src/Formalism/WeaklyAdmissibleFiltrations/StatementTor.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a definitional setup: it introduces two parallel first-cohomology constructions for a group representation and then cuts out finite-cocycle submodules. The first construction uses the quotient \(T/I\) of the underlying submodule \(T\) of a lattice by a stable submodule \(I\), and the second uses the quotient \(V/T\) of the ambient representation by the underlying submodule \(T\). In each case one forms locally constant crossed homomorphisms, their coboundaries, the resulting cohomology, and a finite part determined by the period datum. The final invariant is the length of the finite divisible cohomology.

We work throughout with the following lattice context. Let \(G\) be a group. Let \(\mathbb{L}\) be a field, let \(O\) be a commutative ring, and let \(O\to \mathbb{L}\) be an algebra structure. Let \(V\) be an additive commutative group equipped with an \(\mathbb{L}\)-module structure and an \(O\)-module structure such that the scalar actions satisfy the tower condition \(O\to \mathbb{L}\to V\). Let \(\rho\) be a representation of \(G\) on \(V\) over \(\mathbb{L}\). A lattice \(\mathcal L\) for \(\rho\) consists of an \(O\)-submodule \(T\subseteq V\) which is stable under every \(\rho(g)\), is finitely generated over \(O\), is free as an \(O\)-module, and whose \(\mathbb{L}\)-span is all of \(V\). We write \(T\) for this underlying submodule.

For the finite-part definitions involving the period datum, we also fix fields \(Q_p,K_0,K\) with algebra structures \(Q_p\to K_0\), \(Q_p\to K\), and \(K_0\to K\) forming a tower \(Q_p\to K_0\to K\). We fix commutative rings \(B,B_{\mathrm{dR}}\) with algebra structures \(Q_p\to B\), \(K_0\to B\) satisfying the tower \(Q_p\to K_0\to B\), and with algebra structures \(Q_p\to B_{\mathrm{dR}}\), \(K_0\to B_{\mathrm{dR}}\), \(K\to B_{\mathrm{dR}}\) satisfying the towers \(Q_p\to K\to B_{\mathrm{dR}}\), \(K_0\to K\to B_{\mathrm{dR}}\), and \(Q_p\to K_0\to B_{\mathrm{dR}}\). We also assume that \(\mathbb{L}\) is a \(Q_p\)-algebra and that \(V\) is a \(Q_p\)-module such that the \(Q_p\)-, \(\mathbb{L}\)-, and \(O\)-actions satisfy the towers \(Q_p\to\mathbb{L}\to V\) and \(O\to\mathbb{L}\to V\). These hypotheses make \(V\otimes_{Q_p}B\) an \(\mathbb{L}\)-module and make the diagonal action well-defined.

A *period datum* \(PD\) for \((G,Q_p,K_0,K,B,B_{\mathrm{dR}})\) consists of: a prime \(p\) with \(K_0\) and \(K\) finite-dimensional over \(Q_p\), and a \(Q_p\)-algebra automorphism \(\sigma:K_0\to K_0\); a group homomorphism \(\mathrm{act}_B:G\to \operatorname{Aut}_{K_0\text{-alg}}(B)\) into \(K_0\)-algebra automorphisms of \(B\) whose fixed subring is the image of \(K_0\to B\), together with an injective \(Q_p\)-algebra endomorphism \(\varphi:B\to B\) commuting with \(\mathrm{act}_B(g)\) for all \(g\in G\) and extending \(\sigma\) on \(K_0\); a group homomorphism \(\mathrm{act}_{\mathrm{dR}}:G\to \operatorname{Aut}_{K\text{-alg}}(B_{\mathrm{dR}})\) whose fixed subring is the image of \(K\to B_{\mathrm{dR}}\), together with an injective \(K_0\)-algebra homomorphism \(\iota:B\to B_{\mathrm{dR}}\) intertwining \(\mathrm{act}_B\) and \(\mathrm{act}_{\mathrm{dR}}\); a decreasing, exhaustive, separated, \(G\)-stable, multiplicative \(\mathbb Z\)-indexed filtration \(\{\operatorname{Fil}^a B_{\mathrm{dR}}\}_{a\in\mathbb Z}\) by \(K\)-submodules with \(1\in\operatorname{Fil}^0 B_{\mathrm{dR}}\); and a homomorphism \(\chi:G\to Q_p^\times\) with a unit \(t\in B^\times\) satisfying \(\mathrm{act}_B(g)(t)=\chi(g)\cdot t\), \(\varphi(t)=p\cdot t\), \(\iota(t)\in\operatorname{Fil}^1 B_{\mathrm{dR}}\setminus\operatorname{Fil}^2 B_{\mathrm{dR}}\), and the condition that every \(b\in B\) with \(\varphi(b)=b\) and \(\iota(b)\in\operatorname{Fil}^0 B_{\mathrm{dR}}\) lies in the image of \(Q_p\to B\). For \(g\in G\), the diagonal action \(\rho_{V\otimes B}(g)\) is the \(\mathbb{L}\)-linear map \(V\otimes_{Q_p}B\to V\otimes_{Q_p}B\) defined on simple tensors by
\[
 \rho_{V\otimes B}(g)(v\otimes b)=\rho(g)v\otimes \mathrm{act}_B(g)b .
\]
It is well-defined because \(\rho(g)\) is \(Q_p\)-linear by the tower \(Q_p\to\mathbb{L}\to V\), and \(\mathrm{act}_B(g)\) is \(Q_p\)-linear by the tower \(Q_p\to K_0\to B\).

A continuous cocycle for \(\rho\) is a continuous function \(\varepsilon:G\to V\) satisfying \(\varepsilon(gh)=\varepsilon(g)+\rho(g)\varepsilon(h)\) for all \(g,h\in G\). The lattice cocycles are the continuous cocycles whose values lie in \(T\). A continuous cocycle \(\varepsilon\) is finite if there exists \(x\in V\otimes_{Q_p}B\) such that
\[
 \varepsilon(g)\otimes 1=\rho_{V\otimes B}(g)(x)-x
\]
for every \(g\in G\). The finite cocycles form an \(\mathbb{L}\)-submodule of the continuous cocycles; when needed over \(O\), we restrict scalars along \(O\to\mathbb{L}\). The finite lattice cocycles are the lattice cocycles that are finite; equivalently, they are the intersection of the lattice cocycles with the finite cocycles, regarded as an \(O\)-submodule.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.actT -->
**Definition 1 (Action on the lattice).** Let \(\mathcal L\) be a lattice with underlying submodule \(T\), and let \(g\in G\). The action of \(g\) on \(T\) is the \(O\)-linear map \(T\to T\) obtained by restricting \(\rho(g):V\to V\) to \(T\). It sends \(t\in T\) to \(\rho(g)t\). This map takes values in \(T\) because \(T\) is stable under \(\rho(g)\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.StableSub -->
**Definition 2 (Stable submodule).** An \(O\)-submodule \(I\subseteq T\) is stable if for every \(g\in G\) and every \(y\in I\), one has \(\rho(g)y\in I\). Equivalently, the action of every \(g\in G\) on \(T\) sends \(I\) into itself.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.actQ -->
**Definition 3 (Action on the quotient by a stable submodule).** Let \(I\subseteq T\) be a stable \(O\)-submodule. For \(g\in G\), the induced action on \(T/I\) is the \(O\)-linear map \(\rho_{T/I}(g):T/I\to T/I\) defined by
\[
 \rho_{T/I}(g)(t+I)=\rho(g)t+I .
\]
This is well defined precisely because \(I\) is stable under \(\rho(g)\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.quotientCocycles -->
**Definition 4 (Quotient cocycles).** Assume \(G\) is a topological space, let \(I\subseteq T\) be a stable \(O\)-submodule, and consider functions \(\alpha:G\to T/I\). The quotient cocycles are the \(O\)-submodule of all such functions that are locally constant and satisfy
\[
 \alpha(gh)=\alpha(g)+\rho_{T/I}(g)\bigl(\alpha(h)\bigr)
\]
for all \(g,h\in G\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.BQ -->
**Definition 5 (Quotient coboundaries).** Let \(I\subseteq T\) be a stable \(O\)-submodule. The quotient coboundaries are the \(O\)-submodule of functions \(G\to T/I\) of the form
\[
 g\mapsto \rho_{T/I}(g)(u)-u
\]
for some \(u\in T/I\). Equivalently, this is the image of the \(O\)-linear map \(T/I\to (G\to T/I)\) sending \(u\) to the function \(g\mapsto \rho_{T/I}(g)(u)-u\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.QuotientCohomology -->
**Definition 6 (Quotient cohomology).** Assume \(G\) is a topological space and let \(I\subseteq T\) be a stable \(O\)-submodule. The quotient cohomology is the quotient of the quotient cocycles by the submodule of those quotient cocycles whose underlying function is a quotient coboundary. This is the first cohomology of \(G\) with coefficients in \(T/I\) for the induced action.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.evT -->
**Definition 7 (Evaluation of lattice cocycles).** Assume \(G\) and \(V\) are topological spaces, addition in \(V\) is continuous, and scalar multiplication by each element of \(\mathbb{L}\) is continuous. For \(g\in G\), evaluation at \(g\) is the \(O\)-linear map from the lattice cocycles to \(T\) sending a lattice cocycle \(\alpha\) to \(\alpha(g)\). It takes values in \(T\) because lattice cocycles are defined to have values in \(T\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.redT -->
**Definition 8 (Reduction of lattice cocycles modulo a submodule).** Under the same topological assumptions on \(G\) and \(V\), let \(I\subseteq T\) be an \(O\)-submodule. The reduction map sends a lattice cocycle \(\alpha\) to the function \(G\to T/I\) given by
\[
 g\mapsto \alpha(g)+I .
\]
Thus its value at \(g\) is obtained by first evaluating \(\alpha\) at \(g\) and then applying the quotient map \(T\to T/I\). This map is \(O\)-linear. We write \(\mathrm{red}_I\) for it.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.HfQ -->
**Definition 9 (Finite quotient-cocycle envelope).** Fix a period datum \(PD\), assume \(G\) and \(V\) satisfy the topological hypotheses above, and let \(I\subseteq T\) be a stable \(O\)-submodule. The finite quotient-cocycle envelope \(\mathrm{Hf}_Q(I)\) is the \(O\)-submodule of functions \(G\to T/I\) equal to the sum
\[
 \mathrm{red}_I(\text{finite lattice cocycles})+\mathrm{BQ}(I),
\]
where \(\mathrm{BQ}(I)\) is the submodule of quotient coboundaries from Definition 5. Equivalently, one takes the image under reduction modulo \(I\) of those lattice cocycles that are finite, and adds all quotient coboundaries.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.quotientFiniteCohomology -->
**Definition 10 (Finite quotient cohomology).** With \(PD\), the topological hypotheses, and a stable \(O\)-submodule \(I\subseteq T\) as above, the finite quotient cohomology is the \(O\)-submodule of the quotient cohomology obtained as follows. Take the intersection of the quotient cocycles with the finite quotient-cocycle envelope \(\mathrm{Hf}_Q(I)\), i.e. the preimage of \(\mathrm{Hf}_Q(I)\) under the inclusion of the quotient cocycles into all functions \(G\to T/I\), and then map it to the quotient by the quotient coboundaries.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.Z1urQ -->
**Definition 11 (Quotient cocycles principal on a subgroup).** Assume \(G\) is a topological space, let \(I\subseteq T\) be a stable \(O\)-submodule, and let \(J\subseteq G\) be a subgroup. The \(O\)-submodule of quotient cocycles principal on \(J\) consists of those quotient cocycles \(\gamma:G\to T/I\) for which there exists \(w\in T/I\) such that
\[
 \gamma(j)=\rho_{T/I}(j)(w)-w
\]
for every \(j\in J\). Thus, on the subgroup \(J\), the cocycle is a coboundary determined by the single element \(w\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.actD -->
**Definition 12 (Action on the quotient by the lattice).** Let \(\mathcal L\) be a lattice with underlying submodule \(T\), and let \(g\in G\). The induced action on \(V/T\) is the \(O\)-linear map \(\rho_{V/T}(g):V/T\to V/T\) defined by
\[
 \rho_{V/T}(g)(v+T)=\rho(g)v+T .
\]
This is well defined because \(T\) is stable under \(\rho(g)\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.divisibleCocycles -->
**Definition 13 (Divisible cocycles).** Assume \(G\) is a topological space and let \(\mathcal L\) be a lattice with underlying submodule \(T\). The divisible cocycles are the \(O\)-submodule of functions \(\beta:G\to V/T\) that are locally constant and satisfy
\[
 \beta(gh)=\beta(g)+\rho_{V/T}(g)\bigl(\beta(h)\bigr)
\]
for all \(g,h\in G\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.BD -->
**Definition 14 (Divisible coboundaries).** Let \(\mathcal L\) be a lattice with underlying submodule \(T\). The divisible coboundaries are the \(O\)-submodule of functions \(G\to V/T\) of the form
\[
 g\mapsto \rho_{V/T}(g)(z)-z
\]
for some \(z\in V/T\). Equivalently, this is the image of the \(O\)-linear map \(V/T\to (G\to V/T)\) sending \(z\) to the function \(g\mapsto \rho_{V/T}(g)(z)-z\).

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.DivisibleCohomology -->
**Definition 15 (Divisible cohomology).** Assume \(G\) is a topological space and let \(\mathcal L\) be a lattice with underlying submodule \(T\). The divisible cohomology is the quotient of the divisible cocycles by the submodule of those divisible cocycles whose underlying function is a divisible coboundary. This is the first cohomology of \(G\) with coefficients in \(V/T\) for the induced action.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.HfD -->
**Definition 16 (Finite divisible-cocycle envelope).** Fix a period datum \(PD\). Assume \(G\) and \(V\) are topological spaces, addition in \(V\) is continuous, and scalar multiplication by each element of \(\mathbb{L}\) is continuous. Let \(\mathcal L\) be a lattice with underlying submodule \(T\). The finite divisible-cocycle envelope \(\mathrm{Hf}_D\) is the \(O\)-submodule of functions \(G\to V/T\) equal to the sum
\[
 \mathrm{image}\bigl(\text{finite cocycles under }V\to V/T\bigr)+\mathrm{BD},
\]
where the finite cocycles are restricted from \(\mathbb{L}\)-scalars to \(O\)-scalars and then composed with the quotient map \(V\to V/T\) valuewise, and \(\mathrm{BD}\) is the submodule of divisible coboundaries from Definition 14.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.divisibleFiniteCohomology -->
**Definition 17 (Finite divisible cohomology).** With the same period datum, topological hypotheses, and lattice \(\mathcal L\), the finite divisible cohomology is the \(O\)-submodule of the divisible cohomology obtained as follows. Take the intersection of the divisible cocycles with the finite divisible-cocycle envelope \(\mathrm{Hf}_D\), i.e. the preimage of \(\mathrm{Hf}_D\) under the inclusion of the divisible cocycles into all functions \(G\to V/T\), and then map it to the quotient by the divisible coboundaries.

<!-- lean: Formalism.WeaklyAdmissibleFiltrations.divisibleFiniteCohomologyLength -->
**Definition 18 (Length of finite divisible cohomology).** With the same period datum, topological hypotheses, and lattice \(\mathcal L\), the length of the finite divisible cohomology is the extended natural number given by the \(O\)-module length \(\operatorname{length}_O\) (the supremum of lengths of strictly increasing chains of \(O\)-submodules, valued in \(\mathbb N\cup\{\infty\}\)) of the finite divisible cohomology submodule from Definition 17.
