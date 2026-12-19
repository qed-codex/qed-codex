---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/CharUniq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the elementary functoriality and closure properties of continuous Hecke characters on idele class groups, together with several classes of characters used in a host construction. The main results are that restriction of a Hecke character to a subfield is multiplicative and inverse-compatible; that the properties of being unitary, having bounded level, being trivial on a subfield, and being unramified are stable under products and inverses; that eta-restricted characters are preserved under multiplication by characters trivial on the subfield and have quotients trivial on the subfield; that the classes of class characters, chi-psi characters, eta-T characters, and mu0 characters behave well under multiplication and division; that the square of an eta-T character is chi-psi; and that a finite-order Hecke character is unitary. The module also proves structural facts about the identity character and defines a uniqueness predicate for mu0 characters.

For a number field \(L\), let \(\mathbb{I}_L\) be the unit group of its adele ring, and let \(\mathcal{X}(L)\) be the group of continuous homomorphisms \(\chi:\mathbb{I}_L\to\mathbb{C}^\times\) that are trivial on the diagonal image of \(L^\times\). These are the Hecke characters (idele-class characters) considered below.

For a finite place \(\mathfrak{p}\) of \(L\), write \(L_{\mathfrak{p}}\) for the completion, \(\mathrm{loc}_{\mathfrak{p}}(\chi):L_{\mathfrak{p}}^\times\to\mathbb{C}^\times\) for the local component of \(\chi\), and \(\mathrm{atFin}_{\mathfrak{p}}:L^\times\to L_{\mathfrak{p}}^\times\) for the diagonal embedding. Put
\[
\mathrm{locK}_{\mathfrak{p}}(\chi)(x)=\mathrm{loc}_{\mathfrak{p}}(\chi)(\mathrm{atFin}_{\mathfrak{p}}(x)).
\]
For an infinite place \(w\) of \(L\), write \(\mathrm{locInf}_w(\chi):L_w^\times\to\mathbb{C}^\times\) and \(\mathrm{atInf}_w:L^\times\to L_w^\times\). The global infinity component is
\[
\chi_\infty(k)=\prod_{w\mid\infty}\mathrm{locInf}_w(\chi)(\mathrm{atInf}_w(k)).
\]

Let \(M\subseteq L\) be an inclusion of number fields. Write \(\mathrm{up}_M:M^\times\to L^\times\) for the map induced by the inclusion. For a finite place \(v\) of \(M\), let \(\mathrm{Above}_{\mathrm{fin}}(v)\) be the finite set of finite places of \(L\) above \(v\). For an infinite place \(w\) of \(M\), let \(\mathrm{Above}_{\mathrm{inf}}(w)\) be the finite set of infinite places of \(L\) above \(w\). The finite and infinite restrictions of \(\chi\in\mathcal{X}(L)\) to \(M\) are
\[
\mathrm{resFin}_v(\chi)(k)
=
\prod_{\mathfrak{P}\in \mathrm{Above}_{\mathrm{fin}}(v)}
\mathrm{locK}_{\mathfrak{P}}(\chi)(\mathrm{up}_M(k)),
\]
\[
\mathrm{resInf}_w(\chi)(k)
=
\prod_{w'\in \mathrm{Above}_{\mathrm{inf}}(w)}
\mathrm{locInf}_{w'}(\chi)(\mathrm{atInf}_{w'}(\mathrm{up}_M(k))).
\]
We say that \(\chi\) is trivial on \(M\), written \(\mathrm{TrivOn}_M(\chi)\), if \(\mathrm{resFin}_v(\chi)(k)=1\) for all finite \(v\) and all \(k\in M^\times\), and \(\mathrm{resInf}_w(\chi)(k)=1\) for all infinite \(w\) and all \(k\in M^\times\).

The eta-restriction condition \(\mathrm{ResEta}_M(\chi)\) requires
\[
\mathrm{resFin}_v(\chi)(k)=\eta^{\mathrm{fin}}_v(k),
\qquad
\mathrm{resInf}_w(\chi)(k)=\eta^{\mathrm{inf}}_w(k),
\]
where \(\eta^{\mathrm{fin}}_v(k)\) is \((-1)^{\operatorname{ord}_v(k)}\) when \(L\) has exactly one finite place above \(v\), and is \(1\) otherwise; here \(\operatorname{ord}_v(k)=-\log(\operatorname{val}_v(k))\) is the normalized additive valuation of \(k\) at \(v\). Also \(\eta^{\mathrm{inf}}_w(k)\) is \(-1\) if the real part of the embedding \(w(k)\) is negative, and is \(1\) otherwise.

For a finite place \(\mathfrak{p}\) of \(L\), an element \(x\in L_{\mathfrak{p}}^\times\) is called a unit at \(\mathfrak{p}\) if \(\operatorname{val}_{\mathfrak{p}}(x)=1\) (that is, \(x\in\mathcal{O}_{L_{\mathfrak{p}}}^\times\)), where \(\operatorname{val}_{\mathfrak{p}}\) is the multiplicative valuation on \(L_{\mathfrak{p}}\). The condition \(\mathrm{UnrAt}_{\mathfrak{p}}(\chi)\) means that \(\mathrm{loc}_{\mathfrak{p}}(\chi)(x)=1\) for every unit \(x\) at \(\mathfrak{p}\). The level condition \(\mathrm{LevelLe}_{\mathfrak{p}}(\chi,n)\) means that \(\mathrm{loc}_{\mathfrak{p}}(\chi)(x)=1\) for every unit \(x\) at \(\mathfrak{p}\) with \(\operatorname{val}_{\mathfrak{p}}(x-1)\le e^{-n}\); we say \(\chi\) is tame at \(\mathfrak{p}\) if \(\mathrm{LevelLe}_{\mathfrak{p}}(\chi,1)\) holds. A character \(\chi\) is unitary if \(\lVert \chi(x)\rVert=1\) for every idele \(x\), and \(\mathrm{OrderDvd}(\chi,n)\) means \(\chi^n=1\).

For a finite index set \(I\), a family of complex embeddings \(\phi_i:L\to\mathbb{C}\), and integers \(n_i\), the condition \(\mathrm{HasInf}_{\phi,n}(\chi)\) means
\[
\chi_\infty(k)
=
\prod_{i\in I}
\left(\frac{\phi_i(k)}{\lVert \phi_i(k)\rVert}\right)^{n_i}
\]
for every \(k\in L^\times\). The rational version \(\mathrm{HasInfQ}_{\phi,a}(\chi)\) means that there are integers \(n_i\) with \(n_i=2a_i\) for all \(i\), and \(\mathrm{HasInf}_{\phi,n}(\chi)\) holds.

<!-- lean: Formalism.L2.Host.HChar.resFin_apply -->
**Lemma (Finite restriction formula).** Let \(M\subseteq L\) be number fields, let \(\chi\in\mathcal{X}(L)\), let \(v\) be a finite place of \(M\), and let \(k\in M^\times\). Then
\[
\mathrm{resFin}_v(\chi)(k)
=
\prod_{\mathfrak{P}\in \mathrm{Above}_{\mathrm{fin}}(v)}
\mathrm{locK}_{\mathfrak{P}}(\chi)(\mathrm{up}_M(k)).
\]
This is the defining product formula for the finite restriction.

<!-- lean: Formalism.L2.Host.HChar.resInf_apply -->
**Lemma (Infinite restriction formula).** Let \(M\subseteq L\) be number fields, let \(\chi\in\mathcal{X}(L)\), let \(w\) be an infinite place of \(M\), and let \(k\in M^\times\). Then
\[
\mathrm{resInf}_w(\chi)(k)
=
\prod_{w'\in \mathrm{Above}_{\mathrm{inf}}(w)}
\mathrm{locInf}_{w'}(\chi)(\mathrm{atInf}_{w'}(\mathrm{up}_M(k))).
\]
This is the defining product formula for the infinite restriction.

<!-- lean: Formalism.L2.Host.HChar.resFin_mul -->
**Lemma (Multiplicativity of finite restriction).** For \(\chi,\xi\in\mathcal{X}(L)\), a finite place \(v\) of \(M\), and \(k\in M^\times\),
\[
\mathrm{resFin}_v(\chi\xi)(k)
=
\mathrm{resFin}_v(\chi)(k)\,\mathrm{resFin}_v(\xi)(k).
\]
Indeed, expanding both sides by the finite restriction formula, the local components of a product multiply pointwise, and the product of two finite products is the product of the pointwise products.

<!-- lean: Formalism.L2.Host.HChar.resFin_inv -->
**Lemma (Inverse under finite restriction).** For \(\chi\in\mathcal{X}(L)\), a finite place \(v\) of \(M\), and \(k\in M^\times\),
\[
\mathrm{resFin}_v(\chi^{-1})(k)
=
\bigl(\mathrm{resFin}_v(\chi)(k)\bigr)^{-1}.
\]
This follows from the finite restriction formula and the fact that the inverse of a finite product is the product of the inverses.

<!-- lean: Formalism.L2.Host.HChar.resInf_mul -->
**Lemma (Multiplicativity of infinite restriction).** For \(\chi,\xi\in\mathcal{X}(L)\), an infinite place \(w\) of \(M\), and \(k\in M^\times\),
\[
\mathrm{resInf}_w(\chi\xi)(k)
=
\mathrm{resInf}_w(\chi)(k)\,\mathrm{resInf}_w(\xi)(k).
\]
This is the infinite analogue of multiplicativity of finite restriction.

<!-- lean: Formalism.L2.Host.HChar.resInf_inv -->
**Lemma (Inverse under infinite restriction).** For \(\chi\in\mathcal{X}(L)\), an infinite place \(w\) of \(M\), and \(k\in M^\times\),
\[
\mathrm{resInf}_w(\chi^{-1})(k)
=
\bigl(\mathrm{resInf}_w(\chi)(k)\bigr)^{-1}.
\]
This follows from the infinite restriction formula and inversion of finite products.

<!-- lean: Formalism.L2.Host.HChar.IsUnitary.mul -->
**Lemma (Product of unitary characters is unitary).** If \(\chi\) and \(\xi\) are unitary Hecke characters, then \(\chi\xi\) is unitary. For every idele \(x\),
\[
\lVert(\chi\xi)(x)\rVert
=
\lVert\chi(x)\xi(x)\rVert
=
\lVert\chi(x)\rVert\,\lVert\xi(x)\rVert
=
1\cdot 1
=
1.
\]

<!-- lean: Formalism.L2.Host.HChar.LevelLe.mul -->
**Lemma (Products preserve level).** Let \(\mathfrak{p}\) be a finite place of \(L\) and \(n\ge 0\). If \(\chi\) and \(\xi\) satisfy the level condition at \(\mathfrak{p}\) with bound \(n\), then \(\chi\xi\) also satisfies that level condition. For any unit \(x\) with \(\operatorname{val}_{\mathfrak{p}}(x-1)\le e^{-n}\), the local components multiply, so
\[
\mathrm{loc}_{\mathfrak{p}}(\chi\xi)(x)
=
\mathrm{loc}_{\mathfrak{p}}(\chi)(x)\,\mathrm{loc}_{\mathfrak{p}}(\xi)(x)
=
1\cdot 1
=
1.
\]

<!-- lean: Formalism.L2.Host.HChar.ResEta.mul -->
**Lemma (Multiplying by a character trivial on the subfield preserves eta restriction).** Let \(M\subseteq L\). If \(\chi\) satisfies the eta-restriction condition to \(M\) and \(\xi\) is trivial on \(M\), then \(\chi\xi\) satisfies the eta-restriction condition to \(M\). At each finite place \(v\),
\[
\mathrm{resFin}_v(\chi\xi)(k)
=
\mathrm{resFin}_v(\chi)(k)\,\mathrm{resFin}_v(\xi)(k)
=
\eta^{\mathrm{fin}}_v(k)\cdot 1,
\]
and the infinite places are identical using the infinite product formula.

<!-- lean: Formalism.L2.Host.HChar.TrivOn.mul -->
**Lemma (Products of characters trivial on a subfield are trivial).** If \(\chi\) and \(\xi\) are both trivial on \(M\), then \(\chi\xi\) is trivial on \(M\). The finite and infinite restrictions multiply, and \(1\cdot 1=1\).

<!-- lean: Formalism.L2.Host.HChar.UnrAt.mul -->
**Lemma (Products preserve unramifiedness).** If \(\chi\) and \(\xi\) are unramified at a finite place \(\mathfrak{p}\) of \(L\), then \(\chi\xi\) is unramified at \(\mathfrak{p}\). For every unit \(x\),
\[
\mathrm{loc}_{\mathfrak{p}}(\chi\xi)(x)
=
\mathrm{loc}_{\mathfrak{p}}(\chi)(x)\,\mathrm{loc}_{\mathfrak{p}}(\xi)(x)
=
1\cdot 1
=
1.
\]

<!-- lean: Formalism.L2.Host.HChar.IsUnitary.inv -->
**Lemma (Inverse of a unitary character is unitary).** If \(\chi\) is unitary, then \(\chi^{-1}\) is unitary. For every idele \(x\),
\[
\lVert \chi^{-1}(x)\rVert
=
\lVert \chi(x)^{-1}\rVert
=
\lVert \chi(x)\rVert^{-1}
=
1.
\]

<!-- lean: Formalism.L2.Host.HChar.LevelLe.inv -->
**Lemma (Inverses preserve level).** If \(\chi\) satisfies the level condition at \(\mathfrak{p}\) with bound \(n\), then \(\chi^{-1}\) also satisfies it. For any unit \(x\) with \(\operatorname{val}_{\mathfrak{p}}(x-1)\le e^{-n}\),
\[
\mathrm{loc}_{\mathfrak{p}}(\chi^{-1})(x)
=
\mathrm{loc}_{\mathfrak{p}}(\chi)(x)^{-1}
=
1^{-1}
=
1.
\]

<!-- lean: Formalism.L2.Host.HChar.TrivOn.inv -->
**Lemma (Inverse of a character trivial on a subfield is trivial).** If \(\chi\) is trivial on \(M\), then \(\chi^{-1}\) is trivial on \(M\). The finite and infinite restrictions invert, and \(1^{-1}=1\).

<!-- lean: Formalism.L2.Host.HChar.UnrAt.inv -->
**Lemma (Inverse preserves unramifiedness).** If \(\chi\) is unramified at \(\mathfrak{p}\), then \(\chi^{-1}\) is unramified at \(\mathfrak{p}\). For every unit \(x\), \(\mathrm{loc}_{\mathfrak{p}}(\chi^{-1})(x)=\mathrm{loc}_{\mathfrak{p}}(\chi)(x)^{-1}=1\).

<!-- lean: Formalism.L2.Host.HChar.HasInf.div -->
**Lemma (Characters with the same infinity type differ by a character with trivial infinity component).** Let \(\phi\) be a finite family of complex embeddings of \(L\), let \(n\) be a corresponding family of integers, and suppose \(\chi\) and \(\chi'\) both satisfy \(\mathrm{HasInf}_{\phi,n}\). Then for every \(k\in L^\times\),
\[
(\chi'\chi^{-1})_\infty(k)=1.
\]
Indeed, the infinity component is multiplicative, and
\[
\chi'_\infty(k)\chi_\infty(k)^{-1}
=
\left(\prod_i \cdots^{n_i}\right)
\left(\prod_i \cdots^{n_i}\right)^{-1}
=
1.
\]

<!-- lean: Formalism.L2.Host.HChar.HasInfQ.div -->
**Lemma (Characters with the same rational infinity type differ by a character with trivial infinity component).** Let \(\phi\) be a finite family of complex embeddings of \(L\), let \(a\) be a family of rational numbers, and suppose \(\chi\) and \(\chi'\) both satisfy \(\mathrm{HasInfQ}_{\phi,a}\). Then for every \(k\in L^\times\),
\[
(\chi'\chi^{-1})_\infty(k)=1.
\]
Choose integer lifts \(n\) and \(n'\) for \(\chi\) and \(\chi'\). The conditions \(n_i=2a_i=n'_i\) force \(n=n'\), so the previous lemma applies.

<!-- lean: Formalism.L2.Host.HChar.ResEta.div -->
**Lemma (Difference of two eta-restricted characters is trivial on the subfield).** Let \(M\subseteq L\). If \(\chi\) and \(\chi'\) both satisfy the eta-restriction condition to \(M\), then \(\chi'\chi^{-1}\) is trivial on \(M\). At finite places,
\[
\mathrm{resFin}_v(\chi'\chi^{-1})(k)
=
\eta^{\mathrm{fin}}_v(k)\bigl(\eta^{\mathrm{fin}}_v(k)\bigr)^{-1}
=
1,
\]
and the infinite places are identical.

<!-- lean: Formalism.L2.Host.HChar.UnrAt.levelLe -->
**Lemma (Unramified characters satisfy every level).** If \(\chi\) is unramified at a finite place \(\mathfrak{p}\), then \(\chi\) satisfies the level condition at \(\mathfrak{p}\) for every \(n\ge 0\). The level condition only asks for triviality on a subset of the units, while unramifiedness already gives triviality on all units.

<!-- lean: Formalism.L2.Host.HChar.HasInf.mul_triv -->
**Lemma (Multiplying by a character with trivial infinity component preserves infinity type).** Let \(\phi\) be a finite family of complex embeddings of \(L\) and \(n\) a family of integers. If \(\chi\) satisfies \(\mathrm{HasInf}_{\phi,n}\) and \(\xi_\infty(k)=1\) for every \(k\in L^\times\), then \(\chi\xi\) satisfies \(\mathrm{HasInf}_{\phi,n}\). The infinity component of the product is \(\chi_\infty(k)\xi_\infty(k)=\chi_\infty(k)\cdot 1\).

<!-- lean: Formalism.L2.Host.HChar.HasInfQ.mul_triv -->
**Lemma (Multiplying by a character with trivial infinity component preserves rational infinity type).** Let \(\phi\) be a finite family of complex embeddings of \(L\) and \(a\) a family of rational numbers. If \(\chi\) satisfies \(\mathrm{HasInfQ}_{\phi,a}\) and \(\xi_\infty(k)=1\) for every \(k\in L^\times\), then \(\chi\xi\) satisfies \(\mathrm{HasInfQ}_{\phi,a}\). Choose an integer lift \(n\) for \(\chi\) and apply the preceding lemma.

<!-- lean: Formalism.L2.Host.HChar.isUnitary_of_order -->
**Theorem (Finite-order characters are unitary).** Let \(\chi\in\mathcal{X}(L)\) and let \(n>0\). If \(\chi^n=1\), then \(\chi\) is unitary. For any idele \(x\), \(\chi(x)^n=1\). Taking complex norms gives \(\lVert\chi(x)\rVert^n=1\). Since \(\lVert\chi(x)\rVert\ge0\) and \(n>0\), it follows that \(\lVert\chi(x)\rVert=1\).

For the remainder of the exposition, fix a ranks datum \(R\) and a host datum \(H\) for \(R\). The underlying frame of \(R\) supplies a finite abelian group \(G_R=(\mathbb{Z}^\times)^2\times A_R\), where \(A_R\) is the finite abelian group carried by the frame written multiplicatively, and the subgroup \(\Psi_R\le G_R\) consisting of elements whose second \(\mathbb{Z}^\times\)-coordinate is \(1\). The host datum provides a Galois number field \(E\) with a Galois identification \(\gamma:\operatorname{Aut}_{\mathbb{Q}}(E)\xrightarrow{\sim} G_R\), a quadratic subfield \(K\subseteq E\), the maximal real subfield \(F\subseteq E\), the conjugation automorphism \(\iota=\gamma^{-1}((-1,-1),1)\) on \(E\), a fixed complex embedding \(\varphi_0:E\to\mathbb{C}\), and two rational primes \(g_0,g_1\). Write \(g_k\) for \(k=0,1\), and let \(\mathrm{emb}_{\Psi}(H)\) denote the finite family of complex embeddings \(g\mapsto \varphi_0\circ\gamma^{-1}(g):E\to\mathbb{C}\) indexed by \(g\in\Psi_R\).

A PiBar datum \(P\) for \(H\) consists of finite places \(P_0,P_1\) of \(K\) such that \(g_k\) belongs to the prime ideal \(P_k\) for \(k=0,1\). For a finite place \(\mathfrak{q}\) of \(E\), \(\mathrm{Div}_P(k,\mathfrak{q})\) means that \(\mathfrak{q}\) lies over \(P_k\). The predicate \(\mathrm{OverP}_H(p,\mathfrak{q})\) means that the natural number \(p\), viewed in \(\mathcal{O}_E\), belongs to the prime ideal \(\mathfrak{q}\).

An Omg datum \(W\) for \(H\) consists of injective monoid homomorphisms
\[
W_k:(\mathbb{Z}/g_k\mathbb{Z})^\times\to\mathbb{C}^\times
\]
for \(k=0,1\).

A character \(\xi\in\mathcal{X}(E)\) is a class character, written \(\mathrm{IsClsF}_H(\xi)\), if it is unitary, unramified at every finite place of \(E\), has trivial infinity component, and is trivial on the subfield \(F\). A character \(\chi\) is chi-psi, written \(\mathrm{IsChiPsi}_H(\chi)\), if it is unitary, unramified everywhere, trivial on \(F\), and satisfies \(\mathrm{HasInf}_{\mathrm{emb}_{\Psi}(H),2}(\chi)\), where the integer family is constant \(2\). A character \(\chi\) is eta-T, written \(\mathrm{IsEtaT}_H(\chi)\), if it is unitary, unramified everywhere, satisfies the eta-restriction condition to \(F\), and satisfies \(\mathrm{HasInf}_{\mathrm{emb}_{\Psi}(H),1}(\chi)\), where the integer family is constant \(1\).

Let \(\varepsilon:\Psi_R\to\mathbb{Q}\) and \(j\in\mathbb{N}\). A character \(\chi\) is mu0, written \(\mathrm{IsMu0}_{P,W,\varepsilon,j}(\chi)\), if it is unitary; trivial on \(F\); satisfies \(\mathrm{HasInfQ}_{\mathrm{emb}_{\Psi}(H),-\varepsilon}(\chi)\); is unramified at every finite place not lying over \(g_0\) or \(g_1\); is tame at every finite place; and at each place \(\mathfrak{q}\) with \(\mathrm{Div}_P(k,\mathfrak{q})\), for every natural number \(a\) coprime to \(g_k\) and every \(x\in E^\times\) whose image in \(E\) is \(a\), one has
\[
\mathrm{locK}_{\mathfrak{q}}(\chi)(x)
=
\bigl(W_k(\overline a)\bigr)^{-2(j+1)},
\]
where \(\overline a\) is the unit of \((\mathbb{Z}/g_k\mathbb{Z})^\times\) determined by \(a\).

A character \(\chi\) is delta of level \(p\), written \(\mathrm{IsDelta}_{p,H}(\chi)\), if it has finite positive order, is trivial on \(F\), is tame everywhere, is unramified away from \(p\), and at every place \(\mathfrak{q}\) lying over \(p\), for every natural number \(n\),
\[
\bigl(\forall x\text{ unit at }\mathfrak{q},\ \mathrm{loc}_{\mathfrak{q}}(\chi)(x)^n=1\bigr)
\iff
15\mid n.
\]
For a natural number \(l\) and a finite set \(Q\) of finite places of \(E\), a character \(\chi\) is psi of level \(l\) with ramification set \(Q\), written \(\mathrm{IsPsi}_{l,Q,H}(\chi)\), if \(\chi\) has order dividing \(l^a\) for some \(a\ge0\); is trivial on \(F\); is tame everywhere; is unramified exactly away from \(Q\), meaning \(\mathrm{UnrAt}_{\mathfrak{q}}(\chi)\) holds if and only if \(\mathfrak{q}\notin Q\); has trivial local component \(\mathrm{loc}_{\mathfrak{q}}(\chi)(x)=1\) for all \(x\in E_{\mathfrak{q}}^\times\) at every finite place \(\mathfrak{q}\) over \(l\); and every place \(\mathfrak{q}\in Q\) is split by conjugation, meaning there exists \(x\in\mathcal{O}_E\) in the prime ideal of \(\mathfrak{q}\) such that no \(y\in\mathcal{O}_E\) equal to \(\iota(x)\) in \(E\) belongs to that prime ideal.

<!-- lean: Formalism.L2.Host.PiBar.overP -->
**Lemma (A place above a selected place lies above the corresponding prime).** Let \(P\) be a PiBar datum for \(H\), let \(k\in\{0,1\}\), and let \(\mathfrak{q}\) be a finite place of \(E\). If \(\mathrm{Div}_P(k,\mathfrak{q})\), then \(\mathrm{OverP}_H(g_k,\mathfrak{q})\). By definition of \(P\), the prime \(g_k\) belongs to the selected place \(P_k\) of \(K\). If \(\mathfrak{q}\) lies over \(P_k\), then \(g_k\) also belongs to \(\mathfrak{q}\).

<!-- lean: Formalism.L2.Host.isUnitAt_nat -->
**Lemma (An integer coprime to the residue prime gives a unit).** Let \(\mathfrak{q}\) be a finite place of \(E\), let \(p,a\) be natural numbers with \(\mathrm{OverP}_H(p,\mathfrak{q})\), and suppose \(a\) is coprime to \(p\). If \(x\in E^\times\) satisfies \(x=a\) in \(E\), then \(\mathrm{atFin}_{\mathfrak{q}}(x)\) is a unit at \(\mathfrak{q}\). It suffices to show that the image of \(a\) in \(\mathcal{O}_E\) is not in \(\mathfrak{q}\). If it were, then since \(p\in\mathfrak{q}\) and \(a\) is coprime to \(p\), Bézout’s identity would give \(1\in\mathfrak{q}\), contradicting that \(\mathfrak{q}\) is prime. Hence the valuation of the image of \(a\) at \(\mathfrak{q}\) is \(1\), and the same holds for \(x=a\).

<!-- lean: Formalism.L2.Host.isClsF_one -->
**Lemma (The identity character is a class character).** The identity character of \(\mathcal{X}(E)\) is a class character for \(H\). It is unitary because all its values are \(1\); it is unramified everywhere and has trivial infinity component; and its finite and infinite restrictions to \(F\) are products of \(1\).

<!-- lean: Formalism.L2.Host.IsChiPsi.mul_cls -->
**Lemma (Multiplying a chi-psi character by a class character gives a chi-psi character).** If \(\chi\) is chi-psi and \(\xi\) is a class character, then \(\chi\xi\) is chi-psi. Unitarity follows from product of unitary characters; unramifiedness follows from product of unramified characters; triviality on \(F\) follows from product of characters trivial on \(F\); and the infinity type is preserved because the class character has trivial infinity component.

<!-- lean: Formalism.L2.Host.IsEtaT.mul_cls -->
**Lemma (Multiplying an eta-T character by a class character gives an eta-T character).** If \(\chi\) is eta-T and \(\xi\) is a class character, then \(\chi\xi\) is eta-T. Unitarity and unramifiedness are preserved by products. The eta-restriction condition is preserved by multiplying by a character trivial on \(F\), and the infinity type is preserved because \(\xi\) has trivial infinity component.

<!-- lean: Formalism.L2.Host.IsMu0.mul_cls -->
**Lemma (Multiplying a mu0 character by a class character gives a mu0 character).** If \(\chi\) is mu0 for data \((P,W,\varepsilon,j)\) and \(\xi\) is a class character, then \(\chi\xi\) is mu0 for the same data. Unitarity and triviality on \(F\) are preserved by products. The rational infinity type is preserved because \(\xi\) has trivial infinity component. Unramifiedness away from \(g_0,g_1\) follows from unramifiedness of both factors there. Tameness is preserved using the fact that an everywhere-unramified character satisfies level \(1\). For the local condition at places \(\mathfrak{q}\) over \(P_k\), the value of \(\xi\) at \(x\) is \(1\): indeed \(x=a\) is a unit at \(\mathfrak{q}\) by the coprime hypothesis and the fact that \(\mathfrak{q}\) lies over \(g_k\), so the coprime-integer unit lemma above and unramifiedness of \(\xi\) give \(\mathrm{locK}_{\mathfrak{q}}(\xi)(x)=1\). Thus the product has the required value.

<!-- lean: Formalism.L2.Host.IsDelta.unitary -->
**Theorem (Delta characters are unitary).** If \(\chi\) is a delta character of level \(p\), then \(\chi\) is unitary. The delta condition provides a positive integer \(n\) with \(\chi^n=1\), and finite order implies unitarity.

<!-- lean: Formalism.L2.Host.IsChiPsi.div_cls -->
**Lemma (Difference of two chi-psi characters is a class character).** If \(\chi\) and \(\chi'\) are chi-psi, then \(\chi'\chi^{-1}\) is a class character. It is unitary as a product of a unitary character and the inverse of a unitary character. It is unramified everywhere because both factors are unramified everywhere. It is trivial on \(F\) because both factors are trivial on \(F\) and inverses of trivial characters are trivial. Finally, both have the same infinity type, so their difference has trivial infinity component.

<!-- lean: Formalism.L2.Host.IsEtaT.div_cls -->
**Lemma (Difference of two eta-T characters is a class character).** If \(\chi\) and \(\chi'\) are eta-T, then \(\chi'\chi^{-1}\) is a class character. Unitarity and unramifiedness are preserved as above. Since both satisfy the same eta-restriction condition, their difference is trivial on \(F\). Since both have the same infinity type, their difference has trivial infinity component.

<!-- lean: Formalism.L2.Host.IsMu0.div_cls -->
**Lemma (Difference of two mu0 characters is a class character under a ramification condition).** Let \(\chi\) and \(\chi'\) be mu0 for data \((P,W,\varepsilon,j)\). Assume that for every \(k=0,1\) and every finite place \(\mathfrak{q}\) of \(E\) with \(\mathrm{OverP}_H(g_k,\mathfrak{q})\), the character \(\chi'\chi^{-1}\) is unramified at \(\mathfrak{q}\). Then \(\chi'\chi^{-1}\) is a class character. Unitarity and triviality on \(F\) are preserved. The rational infinity type is the same for both characters, so the difference has trivial infinity component. If \(\mathfrak{q}\) is not over any \(g_k\), both \(\chi\) and \(\chi'\) are unramified there by the mu0 condition, so the difference is unramified. If \(\mathfrak{q}\) is over some \(g_k\), the stated hypothesis gives unramifiedness. Hence the difference is unramified everywhere.

<!-- lean: Formalism.L2.Host.IsEtaT.sq_chiPsi -->
**Theorem (The square of an eta-T character is chi-psi).** If \(\chi\) is eta-T, then \(\chi^2=\chi\chi\) is chi-psi. It is unitary and unramified everywhere as a product of two such characters. Since \(\chi\) satisfies the eta-restriction condition to \(F\), the finite restriction of \(\chi^2\) is the square of the eta factor. The finite eta factor is \((-1)^{\operatorname{ord}_v(k)}\) when there is a unique place above \(v\), and is \(1\) otherwise; in either case its square is \(1\). The infinite eta factor is \(\pm1\), so its square is also \(1\). Thus \(\chi^2\) is trivial on \(F\). Finally, the infinity type of \(\chi\) is constant \(1\) on the embeddings \(\mathrm{emb}_{\Psi}(H)\), so the infinity type of \(\chi^2\) is constant \(2\), which is exactly the chi-psi condition.

<!-- lean: Formalism.L2.Host.Mu0Unique -->
**Definition (Uniqueness condition for mu0 characters).** For a PiBar datum \(P\), an Omg datum \(W\), a function \(\varepsilon:\Psi_R\to\mathbb{Q}\), and \(j\in\mathbb{N}\), the proposition \(\mathrm{Mu0Unique}(P,W,\varepsilon,j)\) states the following: if for each \(k=0,1\) the set of finite places \(\mathfrak{q}\) of \(E\) with \(\mathrm{OverP}_H(g_k,\mathfrak{q})\) has cardinality equal to the degree \([E:\mathbb{Q}]\), then for any two characters \(\chi,\chi'\) that are mu0 for \((P,W,\varepsilon,j)\), the quotient \(\chi'\chi^{-1}\) is a class character.

<!-- lean: Formalism.L2.Host.isPsi_one -->
**Lemma (The identity character is a psi-character with empty ramification set).** For every natural number \(l\), the identity character of \(\mathcal{X}(E)\) is a psi-character of level \(l\) with empty ramification set. Its order divides \(l^0=1\); it is trivial on \(F\); it is tame everywhere; it is unramified at every place, so its ramification set is exactly the empty set; its local component is trivial on all of \(E_{\mathfrak{q}}^\times\) at every place \(\mathfrak{q}\) over \(l\); and the splitting condition is vacuous because the ramification set is empty.
