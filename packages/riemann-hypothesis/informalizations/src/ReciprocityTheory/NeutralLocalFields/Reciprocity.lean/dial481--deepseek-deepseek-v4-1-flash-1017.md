---
module: "src/ReciprocityTheory/NeutralLocalFields/Reciprocity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the formal vocabulary for local and global class field theory. It introduces finite abelian extensions inside an algebraic closure, the natural map from an absolute Galois group to its abelianization, restriction of abelianized Galois elements to finite abelian extensions, local Frobenius lifts and local Artin maps, ideles and the idele class group, ray units, local ideles supported at one place, local norm groups, decomposition groups, a local composite of an idele-class-group homomorphism, and the Chebotarev density statement. The proved results are elementary: the trivial intermediate extension is finite abelian; restriction to a finite abelian extension factors through the abelianization; the identity idele lies in ray units; local ideles are supported at one place and have the expected component; a local idele at \(-1\) lies in ray units but is nontrivial; and every completion has a uniformizer. The substantive reciprocity, existence, local-global compatibility, and Chebotarev statements are introduced as propositions and are not proved in this module.

<!-- lean: Neutral.B1.IsFiniteAbelian -->
**Definition 1 (Finite abelian intermediate extension).** Let \(F\) be a field and let \(\overline F\) be an algebraic closure of \(F\). For an intermediate field \(E\) with \(F\subseteq E\subseteq \overline F\), we say that \(E\) is finite abelian over \(F\) if \(E/F\) is finite-dimensional, is Galois, and its automorphism group \(\operatorname{Gal}(E/F)\) is commutative.

<!-- lean: Neutral.B1.isFiniteAbelian_bot -->
**Lemma 2 (The bottom field is finite abelian).** The bottom intermediate field \(F\subseteq \overline F\) is finite abelian over \(F\).

*Proof.* The extension \(F/F\) is finite and Galois. Every \(F\)-automorphism of the bottom field is the identity: every element of the bottom field is the image of an element of \(F\) under the algebra map, and automorphisms commute with that map. Hence the automorphism group is trivial and therefore commutative. \(\square\)

<!-- lean: Neutral.B1.toAb -->
**Definition 3 (Natural map to the abelianization).** For a field \(F\), let \(G_F\) be its absolute Galois group and let \(G_F^{\mathrm{ab}}\) be its abelianization. The natural quotient homomorphism \(\operatorname{ab}_F:G_F\to G_F^{\mathrm{ab}}\) sends an element of \(G_F\) to its class in the abelianization.

<!-- lean: Neutral.B1.abRestrict -->
**Definition 4 (Restriction to a finite abelian extension).** Let \(E\) be a finite abelian intermediate field over \(F\). There is a homomorphism
\[
\rho_{F,E}:G_F^{\mathrm{ab}}\longrightarrow \operatorname{Gal}(E/F)
\]
characterized as the factorization through \(\operatorname{ab}_F\) of the restriction homomorphism \(G_F\to \operatorname{Gal}(E/F)\). The target is commutative, and the kernel of restriction is the closed fixing subgroup of \(E\), so the quotient lift exists.

<!-- lean: Neutral.B1.abRestrict_mk -->
**Theorem 5 (Restriction after abelianization).** For every \(g\in G_F\),
\[
\rho_{F,E}\bigl(\operatorname{ab}_F(g)\bigr)=g|_E,
\]
where \(g|_E\) is the restriction of \(g\) to \(E\).

*Proof.* This is the defining property of the quotient lift: after composing the quotient map \(\operatorname{ab}_F\) with \(\rho_{F,E}\), one obtains the original restriction homomorphism. \(\square\)

<!-- lean: Neutral.B1.integersBar -->
**Definition 6 (Integral closure of the valuation ring in an algebraic closure).** Let \(K\) be a field equipped with a valuation, and let \(\mathcal O_K\) be its valuation ring. Let \(\overline K\) be an algebraic closure of \(K\). We write \(\overline{\mathcal O}_K\) for the integral closure of \(\mathcal O_K\) in \(\overline K\), regarded as a subalgebra of \(\overline K\) over \(\mathcal O_K\).

<!-- lean: Neutral.B1.maxIdealBar -->
**Definition 7 (Maximal-ideal set in the integral closure).** With the notation of Definition 6, define
\[
\mathfrak m_{\overline K}
=
\bigl\{y\in \overline{\mathcal O}_K:\ y=0\text{ or }y^{-1}\notin \overline{\mathcal O}_K\bigr\}.
\]
Thus \(\mathfrak m_{\overline K}\) consists of the elements of the integral closure whose inverse is not integral, together with \(0\).

<!-- lean: Neutral.B1.IsUniformiser -->
**Definition 8 (Uniformizer of a valued field).** An element \(\pi\in K\) is a uniformizer if \(\pi\in\mathcal O_K\) and \(\pi\), regarded as an element of the valuation ring \(\mathcal O_K\), is irreducible.

<!-- lean: Neutral.B1.IsFrobeniusLift -->
**Definition 9 (Frobenius lift).** Let \(K\) be a valued field with residue field \(\kappa_K\), and let \(q_K=\#\kappa_K\). An element \(g\in\operatorname{Gal}(\overline K/K)\) is a Frobenius lift if for every \(x\in\overline{\mathcal O}_K\),
\[
g(x)-x^{q_K}\in\mathfrak m_{\overline K}.
\]

<!-- lean: Neutral.B1.normGroup -->
**Definition 10 (Norm group of an intermediate field).** Let \(J\) be an intermediate field \(K\subseteq J\subseteq \overline K\). The norm group \(N_{J/K}(J^\times)\subseteq K^\times\) is the image of the norm map on units \(J^\times\to K^\times\).

<!-- lean: Neutral.B1.IsLocalArtinMap -->
**Definition 11 (Local Artin map).** Let \(K\) be a valued topological field and let
\[
\operatorname{Art}_K:K^\times\longrightarrow G_K^{\mathrm{ab}}
\]
be a homomorphism. We say that \(\operatorname{Art}_K\) is a local Artin map if:

1. \(\operatorname{Art}_K\) is continuous;
2. \(\operatorname{Art}_K\) is injective;
3. \(\operatorname{Art}_K\) has dense range;
4. for every uniformizer \(\pi\in K^\times\) and every \(g\in G_K\) satisfying \(\operatorname{ab}_K(g)=\operatorname{Art}_K(\pi)\), the element \(g\) is a Frobenius lift;
5. for every finite abelian intermediate field \(J\), the composite
\[
K^\times\xrightarrow{\operatorname{Art}_K}G_K^{\mathrm{ab}}\xrightarrow{\rho_{K,J}}\operatorname{Gal}(J/K)
\]
is surjective and has kernel \(N_{J/K}(J^\times)\).

<!-- lean: Neutral.B1.LocalReciprocity -->
**Definition 12 (Local reciprocity, as a proposition).** For a nonarchimedean local field \(K\), the proposition of local reciprocity asserts that there exists a local Artin map
\[
\operatorname{Art}_K:K^\times\longrightarrow G_K^{\mathrm{ab}}.
\]
This is stated as a proposition and is not proved in the module.

<!-- lean: Neutral.B1.LocalExistence -->
**Definition 13 (Local existence, as a proposition).** For a nonarchimedean local field \(K\), the proposition of local existence asserts that for every open finite-index subgroup \(H\subseteq K^\times\), there exists a finite abelian intermediate field \(J\) such that
\[
N_{J/K}(J^\times)=H.
\]
This is stated as a proposition and is not proved in the module.

<!-- lean: Neutral.B1.Ideles -->
**Definition 14 (Idele group).** Let \(M\) be a number field and let \(\mathbb A_M\) be its adele ring. The idele group is
\[
\mathbb I_M=\mathbb A_M^\times.
\]

<!-- lean: Neutral.B1.diagUnits -->
**Definition 15 (Diagonal embedding of principal ideles).** The diagonal embedding
\[
d_M:M^\times\longrightarrow \mathbb I_M
\]
sends \(x\in M^\times\) to the idele whose every component is \(x\).

<!-- lean: Neutral.B1.IdeleClassGroup -->
**Definition 16 (Idele class group).** The idele class group is the quotient
\[
C_M=\mathbb I_M/d_M(M^\times).
\]
We write \(\operatorname{pr}_M:\mathbb I_M\to C_M\) for the quotient map and write \([a]=\operatorname{pr}_M(a)\) for the class of an idele \(a\).

<!-- lean: Neutral.B1.IsUnramifiedIn -->
**Definition 17 (Unramified in an extension at a finite place).** Let \(N\) be a number field, let \(v\) be a height-one prime of its ring of integers \(\mathcal O_N\) with corresponding prime ideal \(\mathfrak p_v\subseteq \mathcal O_N\), and let \(L\) be a field with an \(N\)-algebra structure. We say that \(v\) is unramified in \(L\) if for every prime ideal \(Q\) of the ring of integers \(\mathcal O_L\) lying over \(\mathfrak p_v\), the ramification index of \(Q\) over \(\mathcal O_N\) satisfies
\[
e(Q/\mathfrak p_v)=1.
\]

<!-- lean: Neutral.B1.IsFrobAt -->
**Definition 18 (Frobenius at a prime).** Let \(M\) be a number field, let \(L/M\) be a finite-dimensional field extension, let \(\tau\in\operatorname{Gal}(L/M)\), and let \(Q\subseteq\mathcal O_L\) be a prime ideal. We say that \(\tau\) is a Frobenius at \(Q\) if the automorphism induced by \(\tau\) on the ring of integers \(\mathcal O_L\) over \(\mathcal O_M\) is an arithmetic Frobenius at \(Q\).

<!-- lean: Neutral.B1.IsComplexConjugationAt -->
**Definition 19 (Complex conjugation at an infinite place).** Let \(P\) be a number field, let \(w\) be an infinite place of \(P\), let \(L\) be a field with a \(P\)-algebra structure, and let \(\tau\in\operatorname{Gal}(L/P)\). We say that \(\tau\) is complex conjugation at \(w\) if for every complex embedding \(\varphi:L\to\mathbb C\) extending \(w\), meaning that
\[
\varphi\circ \operatorname{alg}_{P\to L}=w_{\mathrm{emb}},
\]
where \(w_{\mathrm{emb}}\) is the embedding \(P\to\mathbb C\) specified by \(w\), and for every \(x\in L\),
\[
\overline{\varphi(x)}=\varphi(\tau x).
\]

<!-- lean: Neutral.B1.IsUniformiserAt -->
**Definition 20 (Uniformizer at a finite place).** Let \(M\) be a number field, let \(v\) be a finite place, and let \(M_v\) be the completion. An element \(x\in M_v\) is a uniformizer at \(v\) if \(x\) lies in the valuation ring \(\mathcal O_v\subseteq M_v\) and is irreducible as an element of \(\mathcal O_v\).

<!-- lean: Neutral.B1.IsSupportedAt -->
**Definition 21 (Idele supported at one finite place).** Let \(a\in\mathbb I_M\). We say that \(a\) is supported at the finite place \(v\) if:

1. for every infinite place \(w\), the archimedean component \(a_w\) equals \(1\);
2. for every finite place \(v'\neq v\), the finite component \(a_{v'}\) equals \(1\).

The component \(a_v\) is unrestricted.

<!-- lean: Neutral.B1.IsGlobalArtinMap -->
**Definition 22 (Global Artin map).** A homomorphism
\[
\operatorname{Art}:C_M\longrightarrow G_M^{\mathrm{ab}}
\]
is a global Artin map if:

1. \(\operatorname{Art}\) is continuous;
2. \(\operatorname{Art}\) is surjective;
3. the kernel of \(\operatorname{Art}\) is the connected component of the identity in \(C_M\);
4. for every finite abelian intermediate field \(L\), every finite place \(v\) unramified in \(L\), and every idele \(a\) supported at \(v\),
   - if \(a_v\) is a uniformizer at \(v\), then for every prime \(Q\subseteq\mathcal O_L\) lying over \(v\), the element
     \[
     \rho_{M,L}\bigl(\operatorname{Art}([a])\bigr)
     \]
     is a Frobenius at \(Q\);
   - if the valuation of \(a_v\) is \(1\), then
     \[
     \rho_{M,L}\bigl(\operatorname{Art}([a])\bigr)=1;
     \]
5. for every finite abelian intermediate field \(L\), every real infinite place \(w\), and every idele \(a\) whose finite components are all \(1\), whose archimedean components at all \(w'\neq w\) are \(1\), and whose \(w\)-component is \(-1\), the element
   \[
   \rho_{M,L}\bigl(\operatorname{Art}([a])\bigr)
   \]
   is complex conjugation at \(w\).

<!-- lean: Neutral.B1.GlobalReciprocity -->
**Definition 23 (Global reciprocity, as a proposition).** The proposition of global reciprocity asserts that there exists a global Artin map
\[
\operatorname{Art}:C_M\longrightarrow G_M^{\mathrm{ab}}.
\]
This is stated as a proposition and is not proved in the module.

<!-- lean: Neutral.B1.GlobalExistence -->
**Definition 24 (Global existence, as a proposition).** The proposition of global existence asserts that for every global Artin map \(\operatorname{Art}:C_M\to G_M^{\mathrm{ab}}\) and every open finite-index subgroup \(H\subseteq C_M\), there exists a finite abelian intermediate field \(L\) such that
\[
\ker\!\left(\rho_{M,L}\circ \operatorname{Art}\right)=H.
\]
This is stated as a proposition and is not proved in the module.

<!-- lean: Neutral.B1.rayUnits -->
**Definition 25 (Ray units).** Let \(m_0\) be an ideal of \(\mathcal O_M\) and let \(m_\infty\) be a set of infinite places of \(M\). Define the ray units
\[
R_{m_0,m_\infty}\subseteq \mathbb I_M
\]
to be the set of ideles \(a\) such that:

1. for every \(w\in m_\infty\), the archimedean component \(a_w\) is a square in \(M_w\);
2. for every finite place \(v\), the component \(a_v\) has valuation \(1\), and there exists \(x\in m_0\) such that
\[
\nu_v(a_v-1)\le \nu_v(x),
\]
where \(\nu_v\) is the valuation on \(M_v\) and \(x\) is viewed in \(M_v\).

<!-- lean: Neutral.B1.one_mem_rayUnits -->
**Lemma 26 (The identity idele lies in ray units).** For every ideal \(m_0\) of \(\mathcal O_M\) and every set \(m_\infty\) of infinite places,
\[
1\in R_{m_0,m_\infty}.
\]

*Proof.* The archimedean components of \(1\) are \(1\), hence squares. For every finite place \(v\), the valuation of \(1\) is \(1\). Choosing \(x=0\in m_0\), both \(1-1=0\) and the image of \(x\) are zero, so the required valuation inequality holds. \(\square\)

<!-- lean: Neutral.B1.finiteSingle -->
**Definition 27 (Single-component map into the finite adele ring).** Let \(v\) be a finite place of \(M\). There is a monoid homomorphism
\[
j_v:M_v\longrightarrow \mathbb A_M^{\mathrm{fin}}
\]
from the multiplicative monoid of \(M_v\) to the multiplicative monoid of the finite adele ring, sending \(x\in M_v\) to the finite adele whose \(v\)-component is \(x\) and whose \(v'\)-component is \(1\) for every \(v'\neq v\).

<!-- lean: Neutral.B1.localIdele -->
**Definition 28 (Local idele at a finite place).** Let \(v\) be a finite place of \(M\). There is a group homomorphism
\[
\iota_v:M_v^\times\longrightarrow \mathbb I_M
\]
sending a local unit \(x\in M_v^\times\) to the idele with all archimedean components equal to \(1\) and finite part \(j_v(x)\).

<!-- lean: Neutral.B1.localIdele_snd_self -->
**Lemma 29 (The component at the given place of a local idele).** For every finite place \(v\) and every \(x\in M_v^\times\),
\[
(\iota_v(x))_v=x.
\]

*Proof.* This is immediate from the definition of \(j_v\) as a single-component product. \(\square\)

<!-- lean: Neutral.B1.localIdele_isSupportedAt -->
**Lemma 30 (Local ideles are supported at their place).** For every finite place \(v\) and every \(x\in M_v^\times\), the idele \(\iota_v(x)\) is supported at \(v\).

*Proof.* All archimedean components are \(1\) by construction. For every finite place \(v'\neq v\), the \(v'\)-component of \(j_v(x)\) is \(1\). \(\square\)

<!-- lean: Neutral.B1.valued_algebraMap_eq_one -->
**Lemma 31 (Units outside the prime ideal have valuation one).** Let \(v\) be a finite place of \(M\), let \(y\in\mathcal O_M\), and suppose \(y\notin\mathfrak p_v\). Then the image of \(y\) in \(M_v\) has valuation \(1\).

*Proof.* The valuation on the adic completion restricts to the valuation on \(M\), and an element of \(\mathcal O_M\) outside the prime ideal \(\mathfrak p_v\) has valuation \(1\). The hypothesis \(y\notin\mathfrak p_v\) is exactly what identifies the image as a unit. \(\square\)

<!-- lean: Neutral.B1.mem_rayUnits_of_isSupportedAt -->
**Lemma 32 (A supported unit is a ray unit).** Let \(m_0\) be an ideal of \(\mathcal O_M\), let \(m_\infty\) be a set of infinite places, let \(a\in\mathbb I_M\), and let \(v\) be a finite place. Assume that \(a\) is supported at \(v\), that \(m_0\not\le \mathfrak p_v\), and that
\[
\nu_v(a_v)=1.
\]
Then \(a\in R_{m_0,m_\infty}\).

*Proof.* Since \(a\) is supported at \(v\), every archimedean component of \(a\) is \(1\), hence every archimedean component in \(m_\infty\) is a square. For the finite place \(v\), the valuation of \(a_v\) is \(1\). Because \(m_0\not\le \mathfrak p_v\), choose \(y\in m_0\) with \(y\notin\mathfrak p_v\). By Lemma 31, \(\nu_v(y)=1\). The nonarchimedean inequality gives
\[
\nu_v(a_v-1)\le \max\bigl(\nu_v(a_v),\nu_v(1)\bigr)=1=\nu_v(y),
\]
so the required congruence holds at \(v\). For every \(v'\neq v\), the support hypothesis gives \(a_{v'}=1\), and choosing \(x=0\in m_0\) makes both sides of the valuation inequality equal to the valuation of zero. Hence \(a\in R_{m_0,m_\infty}\). \(\square\)

<!-- lean: Neutral.B1.localIdele_neg_one_mem_rayUnits -->
**Lemma 33 (The local idele at \(-1\) is a nontrivial ray unit).** Let \(m_0\) be an ideal of \(\mathcal O_M\), let \(m_\infty\) be a set of infinite places, and let \(v\) be a finite place with \(m_0\not\le \mathfrak p_v\). Then
\[
\iota_v(-1)\in R_{m_0,m_\infty}
\quad\text{and}\quad
\iota_v(-1)\neq 1.
\]

*Proof.* The idele \(\iota_v(-1)\) is supported at \(v\) by Lemma 30, and its \(v\)-component is \(-1\), which has valuation \(1\). Lemma 32 therefore gives membership in the ray units. If \(\iota_v(-1)=1\), then its \(v\)-component would satisfy \(-1=1\) in \(M_v\), so \(2=0\) in \(M_v\). The natural map \(M\to M_v\) is injective, so \(2=0\) in \(M\), contradicting that \(M\) is a number field and hence has characteristic zero. Thus \(\iota_v(-1)\neq 1\). \(\square\)

<!-- lean: Neutral.B1.RayClassFieldExistence -->
**Definition 34 (Ray class field existence, as a proposition).** Let \(\operatorname{Art}:C_M\to G_M^{\mathrm{ab}}\) be a global Artin map. The ray class field existence proposition asserts that for every nonzero ideal \(m_0\) of \(\mathcal O_M\) and every set \(m_\infty\) of real infinite places, there exists a finite abelian intermediate field \(L\) such that:

1. for every idele \(a\in\mathbb I_M\),
   \[
   \rho_{M,L}\bigl(\operatorname{Art}([a])\bigr)=1
   \iff
   a=d_M(k)u
   \text{ for some }k\in M^\times\text{ and }u\in R_{m_0,m_\infty};
   \]
2. for every finite place \(v\) with \(m_0\not\le \mathfrak p_v\), the place \(v\) is unramified in \(L\).

This is stated as a proposition and is not proved in the module.

<!-- lean: Neutral.B1.localNormGroup -->
**Definition 35 (Local norm group).** Let \(v\) be a finite place of \(M\) and let \(L/M\) be a field extension. The local norm group
\[
N_v(L)\subseteq M_v^\times
\]
is the image of the norm map on units of the \(M_v\)-algebra \(M_v\otimes_M L\):
\[
N_v(L)
=
N_{M_v\otimes_M L/M_v}\bigl((M_v\otimes_M L)^\times\bigr).
\]

<!-- lean: Neutral.B1.decompGroup -->
**Definition 36 (Decomposition group at a prime).** Let \(L/M\) be a finite-dimensional field extension and let \(Q\subseteq\mathcal O_L\) be a prime ideal. The decomposition group
\[
D_Q\subseteq\operatorname{Gal}(L/M)
\]
is the preimage under the restriction map \(\operatorname{Gal}(L/M)\to\operatorname{Aut}_{\mathcal O_M}(\mathcal O_L)\) of the stabilizer of \(Q\) in \(\operatorname{Aut}_{\mathcal O_M}(\mathcal O_L)\).

<!-- lean: Neutral.B1.localComposite -->
**Definition 37 (Local composite from a homomorphism of the idele class group).** Let \(M\) be a number field, let \(\operatorname{Art}:C_M\to G_M^{\mathrm{ab}}\) be any group homomorphism, let \(L\) be a finite abelian intermediate field, and let \(v\) be a finite place. Define
\[
\Phi_{v,L}:M_v^\times\longrightarrow \operatorname{Gal}(L/M)
\]
as the composite in the following order: first send a local unit \(x\) to the local idele \(\iota_v(x)\); then pass to the idele class group via \(\operatorname{pr}_M\); then apply \(\operatorname{Art}\); finally restrict to \(L\) via \(\rho_{M,L}\). Explicitly,
\[
\Phi_{v,L}
=
\rho_{M,L}\circ \operatorname{Art}\circ \operatorname{pr}_M\circ \iota_v.
\]

<!-- lean: Neutral.B1.exists_isUniformiserAt -->
**Lemma 38 (Existence of uniformizers in completions).** For every finite place \(v\) of \(M\), there exists \(\varpi\in M_v^\times\) such that the underlying element of \(M_v\) is a uniformizer at \(v\).

*Proof.* The ring of integers \(\mathcal O_v\) of the completion is a discrete valuation ring. A discrete valuation ring has an irreducible element, say \(\varpi_0\). Since irreducible elements are nonzero, \(\varpi_0\) has nonzero underlying element in \(M_v\), and therefore defines a unit \(\varpi\in M_v^\times\). Its underlying element is irreducible in \(\mathcal O_v\), hence is a uniformizer at \(v\). \(\square\)

<!-- lean: Neutral.B1.LocalGlobalCompatibility -->
**Definition 39 (Local-global compatibility, as a proposition).** For every global Artin map \(\operatorname{Art}:C_M\to G_M^{\mathrm{ab}}\), every finite abelian intermediate field \(L\), and every finite place \(v\), the local-global compatibility proposition asserts:

1. \(\ker(\Phi_{v,L})=N_v(L)\);
2. for every prime \(Q\subseteq\mathcal O_L\) lying over \(v\), the image of \(\Phi_{v,L}\) is the decomposition group \(D_Q\);
3. for every uniformizer \(\varpi\) at \(v\) and every prime \(Q\subseteq\mathcal O_L\) lying over \(v\), the element \(\Phi_{v,L}(\varpi)\) is a Frobenius at \(Q\).

This is stated as a proposition and is not proved in the module.

<!-- lean: Neutral.B1.frobeniusSet -->
**Definition 40 (Set of places with Frobenius in a conjugacy class).** Let \(L/M\) be a finite-dimensional field extension and let \(C\) be a conjugacy class in \(\operatorname{Gal}(L/M)\). Define
\[
\operatorname{Frob}(L/M,C)
\]
to be the set of finite places \(v\) of \(M\) such that \(v\) is unramified in \(L\), and there exist a prime \(Q\subseteq\mathcal O_L\) lying over \(v\) and an element \(\sigma\in C\) such that \(\sigma\) is a Frobenius at \(Q\).

<!-- lean: Neutral.B1.ChebotarevDensity' -->
**Definition 41 (Chebotarev density, as a proposition).** Let \(L/M\) be a finite Galois extension of number fields and let \(C\) be a conjugacy class in \(\operatorname{Gal}(L/M)\). The Chebotarev density proposition \(\operatorname{Cheb}(L/M,C)\) asserts that the set \(\operatorname{Frob}(L/M,C)\) has Dirichlet density
\[
\frac{|C|}{|\operatorname{Gal}(L/M)|}.
\]
This is stated as a proposition and is not proved in the module.
