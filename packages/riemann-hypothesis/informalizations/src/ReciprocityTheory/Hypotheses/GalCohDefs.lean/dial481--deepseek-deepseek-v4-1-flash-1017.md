---
module: "src/ReciprocityTheory/Hypotheses/GalCohDefs.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the coefficient-level constructions used in a Galois-cohomology reciprocity formalism. Its central construction is the twisted dual of a representation by a multiplicative character, together with the evaluation pairing and its equivariance law. From these it obtains cup-product maps involving twisted-dual cohomology and an annihilator condition expressed by the vanishing of a cup product. The module also defines the local degree at a finite place, the condition that an automorphism acts as complex conjugation at an infinite place, the mod \(l^r\) cyclotomic representation, and its Tate dual; finally it records that restricting a continuous action along a continuous homomorphism preserves continuity.

Throughout, \(R\) is a commutative ring, \(\Gamma\) is a group, and \(M\) is an \(R\)-module. A representation of \(\Gamma\) on \(M\) over \(R\) is a group homomorphism \(\rho:\Gamma\to \operatorname{GL}_R(M)\). For a character \(\chi:\Gamma\to R^\times\), write \(\rho^\vee_\chi\) for the twisted dual representation defined below. The algebraic dual of \(M\) is denoted \(M^\vee=\operatorname{Hom}_R(M,R)\).

<!-- lean: ReciprocityTheory.Gal.continuousConstSMul_of_discrete -->
**Theorem 1 (Continuous scalar multiplication on a discrete space).** Let \(R\) be a type acting on a topological space \(M\) by scalars. If \(M\) is discrete, then scalar multiplication is continuous in the second variable: for every \(r\in R\), the map \(m\mapsto r\cdot m\) is continuous.

Indeed, every map from a discrete space to a topological space is continuous, so each map \(m\mapsto r\cdot m\) is continuous.

<!-- lean: ReciprocityTheory.Gal.charRep -->
**Definition 2 (Character representation).** Let \(R\) be a commutative ring, \(\Gamma\) a group, and \(\chi:\Gamma\to R^\times\) a multiplicative character. The character representation \(\rho_\chi\) of \(\Gamma\) on the \(R\)-module \(R\) is defined by
\[
\rho_\chi(g)(x)=\chi(g)x
\]
for \(g\in\Gamma\) and \(x\in R\). Each \(\rho_\chi(g)\) is \(R\)-linear, and the representation laws follow from \(\chi(1)=1\) and \(\chi(gh)=\chi(g)\chi(h)\).

<!-- lean: ReciprocityTheory.Gal.charRep_apply -->
**Lemma 3 (Value of the character representation).** For \(g\in\Gamma\) and \(x\in R\),
\[
\rho_\chi(g)(x)=\chi(g)x.
\]

<!-- lean: ReciprocityTheory.Gal.TDual -->
**Definition 4 (Algebraic dual).** For an \(R\)-module \(M\), the algebraic dual is
\[
M^\vee=\operatorname{Hom}_R(M,R).
\]

<!-- lean: ReciprocityTheory.Gal.instAddCommGroupTDual -->
**Instance 5 (Additive group structure on the dual).** The dual \(M^\vee\) is an additive commutative group under pointwise addition:
\[
(\xi+\eta)(m)=\xi(m)+\eta(m).
\]

<!-- lean: ReciprocityTheory.Gal.instModuleTDual -->
**Instance 6 (Module structure on the dual).** The dual \(M^\vee\) is an \(R\)-module under pointwise scalar multiplication:
\[
(c\xi)(m)=c\,\xi(m).
\]

<!-- lean: ReciprocityTheory.Gal.instTopologicalSpaceTDual -->
**Instance 7 (Topological structure on the dual).** The dual \(M^\vee\) is equipped with the topology that makes it discrete.

<!-- lean: ReciprocityTheory.Gal.instDiscreteTopologyTDual -->
**Theorem 8 (The dual is discrete).** With the topology just described, \(M^\vee\) is a discrete topological space.

<!-- lean: ReciprocityTheory.Gal.instFunLikeTDual -->
**Instance 9 (Evaluation as a function).** Elements of \(M^\vee\) are regarded as functions \(M\to R\); the underlying function of \(\xi\in M^\vee\) is \(m\mapsto \xi(m)\).

<!-- lean: ReciprocityTheory.Gal.TDual.mk -->
**Definition 10 (Canonical map to the dual).** Every \(R\)-linear functional \(\lambda:M\to R\) determines an element \(\operatorname{mk}(\lambda)\in M^\vee\). This map is the identity identification
\[
\operatorname{Hom}_R(M,R)\longrightarrow M^\vee.
\]

<!-- lean: ReciprocityTheory.Gal.TDual.mk_apply -->
**Lemma 11 (Canonical map evaluates as the functional).** For \(\lambda\in\operatorname{Hom}_R(M,R)\) and \(m\in M\),
\[
\operatorname{mk}(\lambda)(m)=\lambda(m).
\]

<!-- lean: ReciprocityTheory.Gal.TDual.add_apply -->
**Lemma 12 (Pointwise addition).** For \(\xi,\eta\in M^\vee\) and \(m\in M\),
\[
(\xi+\eta)(m)=\xi(m)+\eta(m).
\]

<!-- lean: ReciprocityTheory.Gal.TDual.smul_apply -->
**Lemma 13 (Pointwise scalar multiplication).** For \(c\in R\), \(\xi\in M^\vee\), and \(m\in M\),
\[
(c\xi)(m)=c\,\xi(m).
\]

<!-- lean: ReciprocityTheory.Gal.TDual.ext -->
**Theorem 14 (Extensionality for the dual).** If \(\xi,\eta\in M^\vee\) satisfy \(\xi(m)=\eta(m)\) for every \(m\in M\), then \(\xi=\eta\).

This is the usual extensionality of functions.

<!-- lean: ReciprocityTheory.Gal.twDual -->
**Definition 15 (Twisted dual representation).** Let \(\chi:\Gamma\to R^\times\) be a character and let \(\rho:\Gamma\to \operatorname{GL}_R(M)\) be a representation. The twisted dual \(\rho^\vee_\chi\) is the representation of \(\Gamma\) on \(M^\vee\) defined by
\[
(\rho^\vee_\chi(g)\xi)(m)=\chi(g)\,\xi(\rho(g^{-1})m).
\]
Each \(\rho^\vee_\chi(g)\) is \(R\)-linear. The identity and multiplication laws follow from \(\rho(gh)=\rho(g)\rho(h)\), \(\rho(g^{-1})=\rho(g)^{-1}\), and \(\chi(gh)=\chi(g)\chi(h)\).

<!-- lean: ReciprocityTheory.Gal.twDual_apply -->
**Lemma 16 (Value of the twisted dual action).** For \(g\in\Gamma\), \(\xi\in M^\vee\), and \(m\in M\),
\[
(\rho^\vee_\chi(g)\xi)(m)=\chi(g)\,\xi(\rho(g^{-1})m).
\]

<!-- lean: ReciprocityTheory.Gal.evalPair -->
**Definition 17 (Evaluation pairing).** The evaluation pairing is the \(R\)-linear map
\[
\mathrm{ev}:M\longrightarrow \operatorname{Hom}_R(M^\vee,R),
\]
equivalently the \(R\)-bilinear pairing \(M\times M^\vee\to R\), defined by
\[
\mathrm{ev}(m)(\xi)=\xi(m).
\]

<!-- lean: ReciprocityTheory.Gal.evalPair_apply -->
**Lemma 18 (Evaluation formula).** For \(m\in M\) and \(\xi\in M^\vee\),
\[
\mathrm{ev}(m)(\xi)=\xi(m).
\]

<!-- lean: ReciprocityTheory.Gal.evalPair_equiv -->
**Theorem 19 (Equivariance of the evaluation pairing).** For \(g\in\Gamma\), \(m\in M\), and \(\xi\in M^\vee\),
\[
\mathrm{ev}\bigl(\rho(g)m\bigr)\bigl(\rho^\vee_\chi(g)\xi\bigr)
=
\chi(g)\,\mathrm{ev}(m)(\xi).
\]
Equivalently,
\[
\mathrm{ev}\bigl(\rho(g)m,\rho^\vee_\chi(g)\xi\bigr)
=
\rho_\chi(g)\bigl(\mathrm{ev}(m,\xi)\bigr).
\]

Indeed, by Lemma 16 the left-hand side is
\[
\chi(g)\,\xi\bigl(\rho(g^{-1})\rho(g)m\bigr)
=
\chi(g)\,\xi(m),
\]
using \(\rho(g^{-1})\rho(g)=\mathrm{id}_M\), while the right-hand side is \(\chi(g)\xi(m)\) by Lemma 3.

For a group \(\Lambda\) equipped with a topology acting on a topological \(R\)-module \(N\) (with continuous addition and continuous scalar multiplication by each fixed scalar in \(R\)) by a representation \(\theta\), let \(H^0(\theta)=N^\Lambda\) be the invariant submodule. Let \(Z^1(\theta)\) be the continuous 1-cocycles
\[
Z^1(\theta)=\{c:\Lambda\to N\mid c\text{ continuous and } c(gh)=c(g)+\theta(g)c(h)\},
\]
and let \(B^1(\theta)\) be the coboundaries \(g\mapsto \theta(g)n-n\). Then \(H^1(\theta)=Z^1(\theta)/(B^1(\theta)\cap Z^1(\theta))\). Let \(Z^2(\theta)\) be the continuous 2-cocycles satisfying
\[
\theta(g)f(h,k)-f(gh,k)+f(g,hk)-f(g,h)=0,
\]
let \(C^1(\Lambda,N)\) be the \(R\)-module of continuous maps \(\Lambda\to N\), and let \(B^2(\theta)=d^1(C^1(\Lambda,N))\) for
\[
d^1(c)(g,h)=\theta(g)c(h)-c(gh)+c(g).
\]
Then \(H^2(\theta)=Z^2(\theta)/(B^2(\theta)\cap Z^2(\theta))\). The action is continuous if the map \(\Lambda\times N\to N\), \((g,n)\mapsto \theta(g)n\), is continuous.

We use the standard cup product on continuous cochains. In the three cases below it is induced by the evaluation pairing and its flip; the explicit formulas on cocycle representatives are stated in each definition.

<!-- lean: ReciprocityTheory.Gal.cupH0H2TwistedDual -->
**Definition 20 (Cup product of an invariant with a twisted-dual 2-class).** Let \(R\) and \(M\) be discrete, let \(\Gamma\) be a group, let \(D\) be a group with a topology, let \(\chi:\Gamma\to R^\times\), let \(\rho:\Gamma\to \operatorname{GL}_R(M)\), and let \(\phi:D\to\Gamma\) be a homomorphism. The cup product with the evaluation pairing gives an \(R\)-linear map
\[
C_{02}:H^0(\rho\circ\phi)\longrightarrow
\operatorname{Hom}_R\!\left(
H^2\bigl((\rho^\vee_\chi)\circ\phi\bigr),
H^2(\rho_\chi\circ\phi)
\right).
\]
On an invariant \(m\in H^0(\rho\circ\phi)\) and a 2-cocycle representative \(f\) for the twisted dual, it is represented by
\[
(d_1,d_2)\longmapsto \mathrm{ev}\bigl(m,f(d_1,d_2)\bigr)=f(d_1,d_2)(m).
\]

<!-- lean: ReciprocityTheory.Gal.cup20 -->
**Definition 21 (Cup product of a 2-class with a twisted-dual invariant).** With the same data, the reverse cup product gives an \(R\)-linear map
\[
C_{20}:H^2(\rho\circ\phi)\longrightarrow
\operatorname{Hom}_R\!\left(
H^0\bigl((\rho^\vee_\chi)\circ\phi\bigr),
H^2(\rho_\chi\circ\phi)
\right).
\]
On a 2-cocycle representative \(f\) for \(\rho\circ\phi\) and an invariant \(\xi\in H^0((\rho^\vee_\chi)\circ\phi)\), it is represented by
\[
(d_1,d_2)\longmapsto \mathrm{ev}\bigl(f(d_1,d_2),\xi\bigr)=\xi\bigl(f(d_1,d_2)\bigr).
\]

<!-- lean: ReciprocityTheory.Gal.cupH1H1TwistedDual -->
**Definition 22 (Cup product of two 1-classes).** Assume moreover that the action of \(D\) on \(M\) via \(\rho\circ\phi\) is continuous. The flipped evaluation pairing \(\mathrm{ev}^{\mathrm{flip}}(\xi,m)=\xi(m)\) gives an \(R\)-linear map
\[
C_{11}:H^1\bigl((\rho^\vee_\chi)\circ\phi\bigr)\longrightarrow
\operatorname{Hom}_R\!\left(
H^1(\rho\circ\phi),
H^2(\rho_\chi\circ\phi)
\right).
\]
On a cocycle representative \(y\) for the twisted dual and a cocycle representative \(x\) for \(\rho\circ\phi\), the resulting 2-cocycle is
\[
(d_1,d_2)\longmapsto
y(d_1)\bigl(\rho(\phi(d_1))x(d_2)\bigr).
\]

<!-- lean: ReciprocityTheory.Gal.perpCond -->
**Definition 23 (Annihilator of a family of subgroups under the cup product).** Let \(I\) be an index type. For each \(i\in I\), let \(E_i\) be a group with a topology, let \(\psi_i:E_i\to\Gamma\) be a homomorphism, and suppose the action \(\rho\circ\psi_i\) is continuous. Let \(L_i\subseteq H^1(\rho\circ\psi_i)\) be an \(R\)-submodule. The annihilator \(P_i\subseteq H^1((\rho^\vee_\chi)\circ\psi_i)\) is
\[
P_i=\bigcap_{x\in L_i}\ker\bigl(y\mapsto C_{11,i}(y)(x)\bigr),
\]
where \(C_{11,i}\) is the cup product of Definition 22 for \(\psi_i\). Thus \(P_i\) consists of twisted-dual classes whose cup product with every element of \(L_i\) vanishes.

<!-- lean: ReciprocityTheory.Gal.mem_perpCond -->
**Theorem 24 (Membership in the annihilator).** In the setting of Definition 23, for \(i\in I\) and \(y\in H^1((\rho^\vee_\chi)\circ\psi_i)\),
\[
y\in P_i
\quad\Longleftrightarrow\quad
C_{11,i}(y)(x)=0\ \text{for every }x\in L_i.
\]

Indeed, \(P_i\) is the intersection over \(x\in L_i\) of the kernels of the linear functionals \(y\mapsto C_{11,i}(y)(x)\), and an element lies in the intersection exactly when it lies in every one of those kernels.

<!-- lean: ReciprocityTheory.Gal.locDeg -->
**Definition 25 (Local degree at a finite place).** Let \(F\) be a number field and let \(v\) be a height-one prime of its ring of integers \(\mathcal O_F\). Let \(e(v)\) be the ramification index and \(f(v)\) the inertia degree of \(v\) over \(\mathbb Z\). The local degree is
\[
\delta(v)=e(v)f(v)\in\mathbb N.
\]

<!-- lean: ReciprocityTheory.Gal.IsCCAt -->
**Definition 26 (Complex conjugation at an infinite place).** Let \(F\) be a number field, let \(\Omega\) be a field equipped with an \(F\)-algebra structure, and let
\[
G_{F,\Omega}=\operatorname{Aut}_F(\Omega)
\]
be the group of \(F\)-algebra automorphisms of \(\Omega\). Let \(w\) be an infinite place of \(F\), and let \(c\in G_{F,\Omega}\). We say that \(c\) is complex conjugation at \(w\) if there exists a field embedding \(j:\Omega\to\mathbb C\) such that
\[
j(c(x))=\overline{j(x)}\qquad\text{for all }x\in\Omega,
\]
and the infinite place induced by \(j\circ\iota_{F\to\Omega}\) is \(w\), where \(\iota_{F\to\Omega}:F\to\Omega\) is the structure map. This property is denoted \(\mathrm{CC}_w(c)\).

<!-- lean: ReciprocityTheory.Gal.muRep -->
**Definition 27 (The mod \(l^r\) cyclotomic representation).** Let \(F\) be a number field, let \(\Omega\) be a field equipped with an \(F\)-algebra structure, let \(l\) be a prime, and let \(r\ge 0\). Let
\[
\kappa_{l,r}:G_{F,\Omega}\longrightarrow
(\mathbb Z/l^r\mathbb Z)^\times
\]
be the mod \(l^r\) cyclotomic character, obtained by reducing the \(l\)-adic cyclotomic character modulo \(l^r\). The representation \(\mu_{l,r}\) of \(G_{F,\Omega}\) on \(\mathbb Z/l^r\mathbb Z\) is the character representation associated to \(\kappa_{l,r}\):
\[
\mu_{l,r}(c)(a)=\kappa_{l,r}(c)a
\]
for \(c\in G_{F,\Omega}\) and \(a\in\mathbb Z/l^r\mathbb Z\).

<!-- lean: ReciprocityTheory.Gal.tateDual -->
**Definition 28 (Tate dual representation).** Let \(Q\) be a \(\mathbb Z/l^r\mathbb Z\)-module and let
\[
\sigma:G_{F,\Omega}\to
\operatorname{GL}_{\mathbb Z/l^r\mathbb Z}(Q)
\]
be a representation. The Tate dual \(\sigma^\vee_{\kappa_{l,r}}\) is the twisted dual representation on
\[
Q^\vee=\operatorname{Hom}_{\mathbb Z/l^r\mathbb Z}(Q,\mathbb Z/l^r\mathbb Z)
\]
defined by
\[
\bigl(\sigma^\vee_{\kappa_{l,r}}(c)\xi\bigr)(q)
=
\kappa_{l,r}(c)\,\xi\bigl(\sigma(c^{-1})q\bigr).
\]

<!-- lean: ReciprocityTheory.Gal.ContAction.comp' -->
**Theorem 29 (Continuity of a restricted action).** Let \(R\) be a commutative ring with a discrete topology, let \(M\) be a topological \(R\)-module with a discrete topology, let \(\Gamma\) and \(D\) be groups with topologies, let \(\rho\) be a representation of \(\Gamma\) on \(M\), and let \(\varphi:D\to\Gamma\) be a continuous homomorphism. If the action map
\[
\Gamma\times M\to M,\qquad (g,m)\mapsto \rho(g)m,
\]
is continuous, then the action map
\[
D\times M\to M,\qquad (d,m)\mapsto \rho(\varphi(d))m,
\]
is continuous.

Indeed, the map \((d,m)\mapsto(\varphi(d),m)\) is continuous because \(\varphi\) and the projection are continuous. Composing it with the continuous action map of \(\rho\) gives the action of \(\rho\circ\varphi\).
