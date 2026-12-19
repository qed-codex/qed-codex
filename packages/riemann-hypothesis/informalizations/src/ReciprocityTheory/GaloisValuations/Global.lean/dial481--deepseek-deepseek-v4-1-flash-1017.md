---
module: "src/ReciprocityTheory/GaloisValuations/Global.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(F\) be a number field and let \(\Omega\) be a field equipped with an \(F\)-algebra structure. Write
\[
G=\operatorname{Aut}_F(\Omega)
\]
for the group of \(F\)-algebra automorphisms of \(\Omega\). For a valuation subring \(A\subseteq\Omega\), let \(v_A\) be the associated valuation, normalized so that \(x\in A\) exactly when \(v_A(x)\le 1\). For \(\sigma\in G\), write \(\sigma A=\{\sigma(a):a\in A\}\). When continuity is discussed, \(G\) carries the Krull topology, in which a neighborhood basis of the identity is given by the fixing subgroups of finite-dimensional intermediate extensions \(E/F\) inside \(\Omega\) (when \(\Omega/F\) is algebraic, this coincides with the topology of pointwise convergence for the discrete topology on \(\Omega\)).

The module develops decomposition and inertia theory for valuation subrings of \(\Omega\), constructs cyclotomic characters and Frobenius elements at height-one primes of the ring of integers of a number field, and proves closedness of decomposition and inertia subgroups when \(\Omega\) is an algebraic closure of \(F\). The central ideas are the congruence definition of Frobenius, the comparison of the cyclotomic character with reduction modulo powers of a prime, and the closedness of stabilizers of finite subextensions.

<!-- lean: ReciprocityTheory.Gal.Dec -->
**Definition 1 (Decomposition subgroup).** For any number field \(F\), any field \(\Omega\) with an \(F\)-algebra structure, and any valuation subring \(A\subseteq\Omega\), the decomposition subgroup is
\[
\operatorname{Dec}(A)=\{\sigma\in G:\sigma A=A\}.
\]
It is the stabilizer of \(A\) under the action of \(G\) on valuation subrings.

<!-- lean: ReciprocityTheory.Gal.mem_Dec -->
**Lemma 2 (Membership in the decomposition subgroup).** Let \(F\) be a number field. For \(\sigma\in G\),
\[
\sigma\in \operatorname{Dec}(A)\quad\Longleftrightarrow\quad \sigma A=A.
\]
This is immediate from the definition.

<!-- lean: ReciprocityTheory.Gal.apply_mem_iff_of_mem_Dec -->
**Lemma 3 (Decomposition preserves membership in the valuation ring).** Let \(F\) be a number field. If \(\sigma\in\operatorname{Dec}(A)\), then for every \(x\in\Omega\),
\[
\sigma x\in A\quad\Longleftrightarrow\quad x\in A.
\]
Indeed, \(\sigma A=A\), so applying \(\sigma\) gives \(\sigma x\in \sigma A=A\) exactly when \(x\in A\).

<!-- lean: ReciprocityTheory.Gal.valuation_lt_one_iff' -->
**Lemma 4 (Characterization of valuation less than one).** For any field \(\Omega\), any valuation subring \(A\subseteq\Omega\), and any \(y\in\Omega\),
\[
v_A(y)<1
\quad\Longleftrightarrow\quad
y\in A\ \text{and}\ \bigl(y=0\ \text{or}\ y^{-1}\notin A\bigr).
\]
If \(y=0\), both sides hold. If \(y\ne0\), then \(v_A(y)\le1\) means \(y\in A\), and \(v_A(y)<1\) is equivalent to \(v_A(y^{-1})>1\), which by the same valuation-ring property is equivalent to \(y^{-1}\notin A\).

<!-- lean: ReciprocityTheory.Gal.valuation_apply_lt_one_iff -->
**Lemma 5 (Decomposition preserves the maximal ideal).** Let \(F\) be a number field. If \(\sigma\in\operatorname{Dec}(A)\), then for every \(y\in\Omega\),
\[
v_A(\sigma y)<1\quad\Longleftrightarrow\quad v_A(y)<1.
\]
Using Lemma 4, this follows from Lemma 3 together with the identities \(\sigma(y^{-1})=(\sigma y)^{-1}\) and \(\sigma y=0\iff y=0\).

<!-- lean: ReciprocityTheory.Gal.mul_inv_apply -->
**Lemma 6 (Inverse cancellation).** Let \(F\) be a number field. For \(\sigma\in G\) and \(x\in\Omega\),
\[
\sigma\bigl(\sigma^{-1}x\bigr)=x.
\]
This is the usual group-action identity.

For a valuation subring \(A\subseteq\Omega\), define the inertia set
\[
\operatorname{Inertia}(A)
=
\left\{
\sigma\in\operatorname{Dec}(A):
\forall x\in\Omega,\ v_A(x)\le1\Rightarrow v_A(\sigma x-x)<1
\right\}.
\]
Thus inertia elements act trivially on the residue field.

<!-- lean: ReciprocityTheory.Gal.Ine -->
**Definition 7 (Inertia subgroup).** Let \(F\) be a number field. The inertia subgroup \(I(A)\subseteq G\) is the subgroup whose underlying set is \(\operatorname{Inertia}(A)\).

It is indeed a subgroup. The identity lies in \(\operatorname{Inertia}(A)\). If \(\sigma,\tau\in\operatorname{Inertia}(A)\), then for \(x\) with \(v_A(x)\le1\),
\[
(\sigma\tau)x-x=\sigma(\tau x-x)+(\sigma x-x),
\]
and both summands have valuation \(<1\), so the sum does as well. If \(\sigma\in\operatorname{Inertia}(A)\), then \(\sigma^{-1}\in\operatorname{Dec}(A)\). For \(x\) with \(v_A(x)\le1\), put \(y=\sigma^{-1}x\). Lemma 3 gives \(v_A(y)\le1\), hence \(v_A(\sigma y-y)<1\), and therefore
\[
v_A(\sigma^{-1}x-x)=v_A(-(\sigma y-y))<1.
\]

<!-- lean: ReciprocityTheory.Gal.mem_Ine -->
**Lemma 8 (Membership in inertia).** Let \(F\) be a number field. For \(\sigma\in G\),
\[
\sigma\in I(A)\quad\Longleftrightarrow\quad \sigma\in\operatorname{Inertia}(A).
\]
This is the definition of \(I(A)\).

<!-- lean: ReciprocityTheory.Gal.Ine_le_Dec -->
**Lemma 9 (Inertia lies in decomposition).** Let \(F\) be a number field. Then
\[
I(A)\le \operatorname{Dec}(A).
\]
Indeed, every element of \(\operatorname{Inertia}(A)\) is by definition in \(\operatorname{Dec}(A)\).

<!-- lean: ReciprocityTheory.Gal.conj_mem_Ine -->
**Lemma 10 (Decomposition normalizes inertia).** Let \(F\) be a number field. If \(g\in\operatorname{Dec}(A)\) and \(\sigma\in I(A)\), then
\[
g\sigma g^{-1}\in I(A).
\]
First, \(g\sigma g^{-1}\in\operatorname{Dec}(A)\) because \(\operatorname{Dec}(A)\) is a subgroup. Let \(x\in\Omega\) with \(v_A(x)\le1\), and set \(y=g^{-1}x\). Since \(g\in\operatorname{Dec}(A)\), Lemma 3 gives \(v_A(y)\le1\). Hence \(v_A(\sigma y-y)<1\). Because \(g\in\operatorname{Dec}(A)\), Lemma 5 gives
\[
v_A\bigl(g(\sigma y-y)\bigr)<1.
\]
But \(g(\sigma y-y)=g\sigma g^{-1}x-x\), so \(g\sigma g^{-1}\in I(A)\).

<!-- lean: ReciprocityTheory.Gal.normal_Ine_subgroupOf -->
**Theorem 11 (Inertia is normal in decomposition).** Let \(F\) be a number field. The subgroup \(I(A)\) is normal in \(\operatorname{Dec}(A)\). This follows directly from Lemma 10.

For a prime number \(l\), write \(\mathbb Z_l\) for the ring of \(l\)-adic integers and \(\mathbb Q_l^{\mathrm{alg}}\) for the algebraic closure of \(\mathbb Q_l\) used in the module. Let
\[
\chi_l:G\longrightarrow (\mathbb Q_l^{\mathrm{alg}})^\times
\]
be the cyclotomic character obtained by composing the cyclotomic character of \(\operatorname{Aut}(\Omega)\) with the action homomorphism \(G\to\operatorname{Aut}(\Omega)\).

<!-- lean: ReciprocityTheory.Gal.cycZ -->
**Definition 12 (Integral cyclotomic character).** For any number field \(F\), any field \(\Omega\) with an \(F\)-algebra structure, and any prime \(l\), the integral cyclotomic character is the monoid homomorphism
\[
\chi_{\mathbb Z,l}:G\longrightarrow \mathbb Z_l^\times
\]
obtained by composing the cyclotomic character of \(\operatorname{Aut}(\Omega)\) with the action \(G\to\operatorname{Aut}(\Omega)\).

<!-- lean: ReciprocityTheory.Gal.cyc_eq_map_cycZ -->
**Lemma 13 (Relation between the cyclotomic characters).** Let \(F\) be a number field. For every prime \(l\) and every \(\sigma\in G\), \(\chi_l(\sigma)\) is the image of \(\chi_{\mathbb Z,l}(\sigma)\) under the unit-group map induced by the composite
\[
\mathbb Z_l\longrightarrow \mathbb Q_l\longrightarrow \mathbb Q_l^{\mathrm{alg}},
\]
where the first map is the natural inclusion of \(\mathbb Z_l\) into \(\mathbb Q_l\) and the second is the algebra map.

<!-- lean: ReciprocityTheory.Gal.continuous_cycZ -->
**Theorem 14 (Continuity of the integral cyclotomic character).** Let \(F\) be a number field. For every prime \(l\), the map
\[
\chi_{\mathbb Z,l}:G\to\mathbb Z_l^\times
\]
is continuous. This is the continuity of the cyclotomic character composed with the continuous action map.

<!-- lean: ReciprocityTheory.Gal.cycMod -->
**Definition 15 (Modular cyclotomic character).** For any number field \(F\), any prime \(l\), and any \(r\ge0\), the modular cyclotomic character is the monoid homomorphism
\[
\chi_{l,r}:G\longrightarrow (\mathbb Z/l^r\mathbb Z)^\times
\]
obtained by reducing \(\chi_{\mathbb Z,l}\) modulo \(l^r\).

<!-- lean: ReciprocityTheory.Gal.IsCC -->
**Definition 16 (Complex conjugation element).** For any number field \(F\) and any field \(\Omega\) with an \(F\)-algebra structure, an element \(c\in G\) is a complex conjugation if there exists a ring homomorphism
\[
j:\Omega\longrightarrow \mathbb C
\]
such that
\[
j(c x)=\overline{j(x)}
\]
for every \(x\in\Omega\).

For a height-one prime \(\mathfrak p\) of the ring of integers \(\mathcal O_F\) of a number field \(F\), write \(N(\mathfrak p)=|\mathcal O_F/\mathfrak p|\) for its norm. We say that a valuation subring \(A\subseteq\Omega\) lies over \(\mathfrak p\), written \(A\mid\mathfrak p\), if for every \(x\in\mathcal O_F\),
\[
v_A(x)<1\quad\Longleftrightarrow\quad x\in\mathfrak p,
\]
where \(x\) is viewed in \(\Omega\) through the \(F\)-algebra structure. For \(q\in\mathbb N\), an element \(\sigma\in G\) is a \(q\)-Frobenius for \(A\) if \(\sigma\in\operatorname{Dec}(A)\) and for every \(x\in\Omega\) with \(v_A(x)\le1\),
\[
v_A(\sigma x-x^q)<1.
\]

<!-- lean: ReciprocityTheory.Gal.placeOf -->
**Definition 17 (Chosen place above a prime).** For a number field \(F\) and a height-one prime \(\mathfrak p\) of \(\mathcal O_F\), let \(A_{\mathfrak p}\) be the valuation subring of \(\Omega\) chosen by classical choice to lie over \(\mathfrak p\), with the top valuation subring as default. The existence of such a valuation subring is proved in Theorem 35.

<!-- lean: ReciprocityTheory.Gal.frobOf -->
**Definition 18 (Chosen Frobenius above a prime).** For a number field \(F\) and a height-one prime \(\mathfrak p\) of \(\mathcal O_F\), let \(\varphi_{\mathfrak p}\in G\) be the element chosen by classical choice to be a \(N(\mathfrak p)\)-Frobenius for \(A_{\mathfrak p}\), with the identity as default. The existence of such an element is proved in Theorem 38.

<!-- lean: ReciprocityTheory.Gal.NS -->
**Definition 19 (Subgroup unramified outside a set of primes).** Let \(F\) be a number field, let \(\Omega\) be an \(F\)-algebra field, and let \(S\) be a set of height-one primes of \(\mathcal O_F\). Define
\[
\operatorname{NS}(S)
=
\overline{
\left\langle
\bigcup_{\mathfrak p\notin S}
\bigcup_{A:\ A\mid\mathfrak p}
\operatorname{Inertia}(A)
\right\rangle^{\mathrm{norm}}
},
\]
where \(\langle\ \cdot\ \rangle^{\mathrm{norm}}\) denotes the normal closure in \(G\), and the outer bar denotes topological closure in \(G\).

<!-- lean: ReciprocityTheory.Gal.normal_NS -->
**Lemma 20 (Normality of the unramified-outside subgroup).** For any \(S\), the subgroup \(\operatorname{NS}(S)\) is normal in \(G\). Indeed, it is the topological closure of a normal subgroup, and the topological closure of a normal subgroup is normal.

<!-- lean: ReciprocityTheory.Gal.isClosed_NS -->
**Theorem 21 (Closedness of the unramified-outside subgroup).** Let \(F\) be a number field. For every set \(S\) of height-one primes of \(\mathcal O_F\), the subgroup \(\operatorname{NS}(S)\) is closed in \(G\). This is immediate because it is defined as a topological closure.

<!-- lean: ReciprocityTheory.Gal.GS -->
**Definition 22 (Quotient by the unramified-outside subgroup).** For any \(S\), set
\[
G_S=G/\operatorname{NS}(S).
\]

<!-- lean: ReciprocityTheory.Gal.toGS -->
**Definition 23 (Quotient map).** Let
\[
\pi_S:G\longrightarrow G_S
\]
be the canonical quotient homomorphism.

<!-- lean: ReciprocityTheory.Gal.continuous_toGS -->
**Lemma 24 (Continuity of the quotient map).** Let \(F\) be a number field. The quotient map \(\pi_S:G\to G_S\) is continuous. This is the standard continuity of the quotient map.

<!-- lean: ReciprocityTheory.Gal.locHom -->
**Definition 25 (Local restriction map).** For a valuation subring \(A\subseteq\Omega\), define
\[
\operatorname{loc}_A:\operatorname{Dec}(A)\longrightarrow G_S
\]
as the composite of the inclusion \(\operatorname{Dec}(A)\hookrightarrow G\) followed by the quotient map \(\pi_S:G\to G_S\).

<!-- lean: ReciprocityTheory.Gal.continuous_locHom -->
**Lemma 26 (Continuity of the local restriction map).** Let \(F\) be a number field. For every valuation subring \(A\subseteq\Omega\), the map \(\operatorname{loc}_A\) is continuous. It is a composite of the continuous inclusion \(\operatorname{Dec}(A)\hookrightarrow G\) and the continuous quotient map \(\pi_S\).

<!-- lean: ReciprocityTheory.Gal.UnramOutside -->
**Definition 27 (Unramified outside \(S\)).** Let \(H\) be a group and let \(\rho:G\to H\) be a homomorphism. We say that \(\rho\) is unramified outside \(S\) if
\[
\rho(\sigma)=1
\]
for every \(\sigma\in\operatorname{NS}(S)\).

<!-- lean: ReciprocityTheory.Gal.unramOutside_iff -->
**Theorem 28 (Criterion for being unramified outside \(S\)).** Let \(F\) be a number field, let \(H\) be a Hausdorff topological group, and let \(\rho:G\to H\) be a continuous homomorphism. Then \(\rho\) is unramified outside \(S\) if and only if for every \(\mathfrak p\notin S\), every valuation subring \(A\) lying over \(\mathfrak p\), and every \(\sigma\in\operatorname{Inertia}(A)\), one has
\[
\rho(\sigma)=1.
\]
If the latter condition holds, then the kernel of \(\rho\) is a closed normal subgroup containing every \(\operatorname{Inertia}(A)\) with \(\mathfrak p\notin S\). Hence it contains their normal closure, and by closedness it contains its topological closure \(\operatorname{NS}(S)\). Thus \(\rho\) is trivial on \(\operatorname{NS}(S)\). Conversely, each \(\operatorname{Inertia}(A)\) with \(\mathfrak p\notin S\) is contained in \(\operatorname{NS}(S)\) by construction, so triviality on \(\operatorname{NS}(S)\) gives the displayed condition.

<!-- lean: ReciprocityTheory.Gal.valuation_natCast_le_one -->
**Lemma 29 (Natural numbers have valuation at most one).** For any field \(\Omega\), any valuation subring \(A\subseteq\Omega\), and any \(n\in\mathbb N\),
\[
v_A(n)\le1.
\]
Indeed, every natural number lies in the prime subring, hence in \(A\), and \(A=\{x:v_A(x)\le1\}\).

<!-- lean: ReciprocityTheory.Gal.not_valuation_lt_one_of_isPlaceOver -->
**Lemma 30 (Prime-to-\(\mathfrak p\) powers are not in the maximal ideal).** Let \(F\) be a number field. Let \(l\in\mathbb N\), let \(A\subseteq\Omega\) be a valuation subring, and let \(\mathfrak p\) be a height-one prime of \(\mathcal O_F\). If \(l\notin\mathfrak p\) and \(A\) lies over \(\mathfrak p\), then for every \(n\in\mathbb N\),
\[
v_A(l^n)\not<1.
\]
If \(v_A(l^n)<1\), then the defining property of lying over \(\mathfrak p\) would give \(l^n\in\mathfrak p\). Since \(\mathfrak p\) is prime, this implies \(l\in\mathfrak p\), contrary to the hypothesis.

<!-- lean: ReciprocityTheory.Gal.cycZ_toZModPow_eq -->
**Theorem 31 (Cyclotomic character modulo powers of \(l\)).** Let \(F\) be a number field, let \(\Omega\) be an algebraic closure of \(F\), let \(l\) be a prime, let \(A\subseteq\Omega\) lie over \(\mathfrak p\), and assume \(l\notin\mathfrak p\). Let \(\sigma\in G\) and \(q\in\mathbb N\). Suppose that for every \(x\in\Omega\) with \(v_A(x)\le1\),
\[
v_A(\sigma x-x^q)<1.
\]
Then for every \(n\ge0\),
\[
\chi_{\mathbb Z,l}(\sigma)\equiv q \pmod{l^n}
\]
in \(\mathbb Z/l^n\mathbb Z\). Equivalently, the reduction of the \(l\)-adic unit \(\chi_{\mathbb Z,l}(\sigma)\) modulo \(l^n\) equals the reduction of \(q\) modulo \(l^n\).

For the proof, choose a primitive \(l^n\)-th root of unity \(\zeta\) in \(\Omega\). The cyclotomic character gives
\[
\sigma\zeta=\zeta^m,
\]
where \(m\) is the reduction of \(\chi_{\mathbb Z,l}(\sigma)\) modulo \(l^n\). The hypothesis gives \(v_A(\sigma\zeta-\zeta^q)<1\), so \(\zeta^m\equiv\zeta^q\) modulo the maximal ideal of \(A\). Because \(l\notin\mathfrak p\), Lemma 30 shows that \(l^n\) is not in the maximal ideal, so \(\zeta\) remains a primitive \(l^n\)-th root of unity modulo that ideal. Hence \(m\equiv q\pmod{l^n}\).

<!-- lean: ReciprocityTheory.Gal.eq_of_isPlaceOver -->
**Lemma 32 (A valuation ring lies over at most one prime).** Let \(F\) be a number field. If a valuation subring \(A\subseteq\Omega\) lies over both \(\mathfrak p\) and \(\mathfrak p'\), then \(\mathfrak p=\mathfrak p'\). Indeed, for every \(x\in\mathcal O_F\),
\[
x\in\mathfrak p
\Longleftrightarrow
v_A(x)<1
\Longleftrightarrow
x\in\mathfrak p',
\]
so the two prime ideals are equal.

<!-- lean: ReciprocityTheory.Gal.inv_mul_mem_Ine_of_isFrob -->
**Lemma 33 (Two Frobenius elements differ by inertia).** Let \(F\) be a number field. If \(\sigma\) and \(\tau\) are \(q\)-Frobenius elements for the same valuation subring \(A\), then
\[
\sigma^{-1}\tau\in I(A).
\]
Both \(\sigma\) and \(\tau\) lie in \(\operatorname{Dec}(A)\), so \(\sigma^{-1}\tau\in\operatorname{Dec}(A)\). For \(x\) with \(v_A(x)\le1\),
\[
\sigma\bigl((\sigma^{-1}\tau)x-x\bigr)
=
(\tau x-x^q)-(\sigma x-x^q).
\]
The two terms on the right have valuation \(<1\), hence so does their difference. Since \(\sigma\in\operatorname{Dec}(A)\), Lemma 5 gives \(v_A((\sigma^{-1}\tau)x-x)<1\). Thus \(\sigma^{-1}\tau\in\operatorname{Inertia}(A)=I(A)\).

<!-- lean: ReciprocityTheory.Gal.isFrob_mul_of_mem_Ine -->
**Lemma 34 (Multiplying a Frobenius by inertia).** Let \(F\) be a number field. If \(\sigma\) is a \(q\)-Frobenius for \(A\) and \(\eta\in I(A)\), then \(\sigma\eta\) is also a \(q\)-Frobenius for \(A\). The product lies in \(\operatorname{Dec}(A)\). For \(x\) with \(v_A(x)\le1\),
\[
(\sigma\eta)x-x^q
=
\sigma(\eta x-x)+(\sigma x-x^q).
\]
Since \(\eta\in I(A)\), we have \(v_A(\eta x-x)<1\), and because \(\sigma\in\operatorname{Dec}(A)\), Lemma 5 gives \(v_A(\sigma(\eta x-x))<1\). The second summand has valuation \(<1\) by the Frobenius property of \(\sigma\). Their sum also has valuation \(<1\).

<!-- lean: ReciprocityTheory.Gal.exists_isPlaceOver -->
**Theorem 35 (Existence of a place above a prime).** Let \(F\) be a number field. For every height-one prime \(\mathfrak p\) of \(\mathcal O_F\), there exists a valuation subring \(A\subseteq\Omega\) lying over \(\mathfrak p\). The local ring of \(\mathcal O_F\) at \(\mathfrak p\) maps into \(\Omega\); by the standard extension theorem for local subrings of a field, this local subring is contained in a valuation subring \(A\subseteq\Omega\). The construction gives exactly the condition \(v_A(x)<1\iff x\in\mathfrak p\) for \(x\in\mathcal O_F\).

<!-- lean: ReciprocityTheory.Gal.isPlaceOver_placeOf -->
**Corollary 36 (The chosen place lies above the prime).** Let \(F\) be a number field. For every height-one prime \(\mathfrak p\) of \(\mathcal O_F\), the chosen valuation subring \(A_{\mathfrak p}\) lies over \(\mathfrak p\). This follows from the choice defining \(A_{\mathfrak p}\) together with Theorem 35.

<!-- lean: ReciprocityTheory.Gal.exists_smul_eq_of_isPlaceOver -->
**Theorem 37 (Transitivity of the Galois action on places).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). If valuation subrings \(A,A'\subseteq\Omega\) both lie over the same height-one prime \(\mathfrak p\), then there exists \(\sigma\in G\) such that
\[
\sigma A=A'.
\]
This follows from the Galois transitivity result for valuations over a fixed prime: the valuation subrings \(A\) and \(A'\) induce prime ideals \(P_A\) and \(P_{A'}\) in the integral closure \(\mathcal I\) of \(\mathcal O_F\) in \(\Omega\) that both contract to \(\mathfrak p\); by profinite Galois transitivity on prime ideals of \(\mathcal I\) lying over \(\mathfrak p\), there exists \(\sigma\in G\) with \(\sigma\cdot P_A=P_{A'}\), which implies that \(\sigma A\) and \(A'\) agree on the valuation-less-than-one locus of elements integral over \(\mathbb Z\) and therefore \(\sigma A=A'\).

<!-- lean: ReciprocityTheory.Gal.exists_isFrob -->
**Theorem 38 (Existence of a Frobenius element).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). If a valuation subring \(A\subseteq\Omega\) lies over \(\mathfrak p\), then there exists \(\sigma\in G\) such that \(\sigma\) is an \(N(\mathfrak p)\)-Frobenius for \(A\). This is the standard existence of a lift of the Frobenius automorphism of the residue field to the algebraic closure.

<!-- lean: ReciprocityTheory.Gal.isFrob_frobOf -->
**Corollary 39 (The chosen Frobenius is a Frobenius).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). For every height-one prime \(\mathfrak p\), the chosen element \(\varphi_{\mathfrak p}\) is an \(N(\mathfrak p)\)-Frobenius for \(A_{\mathfrak p}\). This follows from the choice defining \(\varphi_{\mathfrak p}\), Corollary 36, and Theorem 38.

<!-- lean: ReciprocityTheory.Gal.cyc_eq_one_of_mem_Ine -->
**Theorem 40 (Cyclotomic character is trivial on inertia).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). Let \(l\) be a prime, let \(A\subseteq\Omega\) lie over \(\mathfrak p\), and assume \(l\notin\mathfrak p\). If \(\sigma\in I(A)\), then
\[
\chi_l(\sigma)=1.
\]
Indeed, \(\sigma\in\operatorname{Inertia}(A)\) means that for every \(x\) with \(v_A(x)\le1\), \(v_A(\sigma x-x)<1\). Applying Theorem 31 with \(q=1\) gives \(\chi_{\mathbb Z,l}(\sigma)\equiv1\pmod{l^n}\) for every \(n\). Since the reduction maps separate points of \(\mathbb Z_l\), we get \(\chi_{\mathbb Z,l}(\sigma)=1\). Lemma 13 then gives \(\chi_l(\sigma)=1\).

<!-- lean: ReciprocityTheory.Gal.cycZ_of_isFrob -->
**Theorem 41 (Cyclotomic character of a Frobenius element).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). Let \(l\) be a prime, let \(A\subseteq\Omega\) lie over \(\mathfrak p\), and assume \(l\notin\mathfrak p\). If \(\sigma\) is an \(N(\mathfrak p)\)-Frobenius for \(A\), then
\[
\chi_{\mathbb Z,l}(\sigma)=N(\mathfrak p)
\]
in \(\mathbb Z_l\). The Frobenius property is exactly the hypothesis of Theorem 31 with \(q=N(\mathfrak p)\). Hence \(\chi_{\mathbb Z,l}(\sigma)\equiv N(\mathfrak p)\pmod{l^n}\) for every \(n\), and the reduction maps separate points of \(\mathbb Z_l\).

We now turn to closedness. We use the following elementary observation. Since \(\Omega\) is algebraic over \(F\), for each \(x\in\Omega\) the extension \(F(x)/F\) is finite. The fixing subgroup of \(F(x)\) in \(G\) is open. Consequently, for any property \(P\) of elements of \(\Omega\), the set
\[
\{\tau\in G:P(\tau x)\}
\]
is closed: if \(\sigma\) lies outside it, then the open neighborhood
\[
\{\tau\in G:\sigma^{-1}\tau\ \text{fixes}\ F(x)\}
\]
consists of elements \(\tau\) with \(\tau x=\sigma x\), hence also outside the set.

<!-- lean: ReciprocityTheory.Gal.isClosed_Dec -->
**Theorem 42 (Decomposition subgroup is closed).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). For every valuation subring \(A\subseteq\Omega\), the decomposition subgroup \(\operatorname{Dec}(A)\) is closed in \(G\). Indeed,
\[
\operatorname{Dec}(A)
=
\bigcap_{x\in\Omega}
\{\tau\in G:\tau x\in A\Longleftrightarrow x\in A\}.
\]
Each set in the intersection is closed by the observation above, applied to the property \(P(y)=(y\in A\Longleftrightarrow x\in A)\). An intersection of closed sets is closed.

<!-- lean: ReciprocityTheory.Gal.isClosed_Ine -->
**Theorem 43 (Inertia subgroup is closed).** Let \(F\) be a number field and let \(\Omega\) be an algebraic closure of \(F\). For every valuation subring \(A\subseteq\Omega\), the inertia subgroup \(I(A)\) is closed in \(G\). Indeed,
\[
I(A)
=
\operatorname{Dec}(A)
\cap
\bigcap_{x\in\Omega}
\left\{
\tau\in G:
v_A(x)\le1\Rightarrow v_A(\tau x-x)<1
\right\}.
\]
Each set in the intersection is closed by the observation above, applied to the property
\[
P(y)=\bigl(v_A(x)\le1\Rightarrow v_A(y-x)<1\bigr).
\]
Together with Theorem 42, this proves that \(I(A)\) is closed.
