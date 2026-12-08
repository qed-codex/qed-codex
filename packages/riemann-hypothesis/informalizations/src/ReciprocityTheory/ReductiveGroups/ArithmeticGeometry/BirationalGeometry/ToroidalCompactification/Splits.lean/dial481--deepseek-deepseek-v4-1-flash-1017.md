---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/Splits.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullU_res₂", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_id_pull", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_rp₁", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_rp₂", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.normL", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.liftNC_comp₀", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.liftNC_comp", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGt_of_iso", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.splitsAt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0d994dd9b7b3a838380d0f991cea152ed5aa7c2417fcb34df94a7f8916a743d4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 2, "verified": 9, "wrong": 0}
---

# Setting

This module is a `noncomputable section` in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, `IsLocalRing`, and `ReciprocityTheory.ChartRestriction.G.Semi`, and uses the scoped notation `CategoryTheory.Obj`.

All schemes in the module are objects of `Scheme.{0}` unless stated otherwise. For a scheme $X$ and open $U\subseteq X$, $\Gamma(X,U)$ denotes the commutative ring of sections and $\Gamma(X,U)^\times$ its unit group. I write `res` for `ReciprocityTheory.ChartRestriction.G.Semi.res`, `pullU` for `ReciprocityTheory.ChartRestriction.G.Semi.pullU`, and `gm` for `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm`. Thus, for $f:X\to Y$ and $U\subseteq Y$, `pullU f U` is the induced unit-group map $\Gamma(Y,U)^\times\to\Gamma(X,f^{-1}U)^\times$; for $V\le U$, `res` is restriction; and for $f:Y\to X$, $y\in Y$, $U\subseteq X$, `gm f y U` is the germ-at-$y$ map $\Gamma(X,U)^\times\to (Y.\text{stalk }y)^\times$, interpreted as $1$ when $f(y)\notin U$.

The section `GtIso` has ambient variables $S:\mathrm{Scheme}_{0}$, $E:\mathrm{SplitExt}(S)$, and group objects $G_1,G_2:\mathrm{Over}(S)$. D10 uses these variables. After that section, D11 uses the ambient variables

$$
E:\mathrm{Type},\quad [\mathrm{Field}\ E],\quad [\mathrm{NumberField}\ E],\quad
[\mathrm{NumberField.IsCMField}\ E],
$$

together with $H:\mathrm{Host}(E)$, $D:\mathrm{Datum}(H)$, $l:\mathrm{Level}(H)$, $X_o:\mathrm{Moduli}(D,l)$, $c:\mathrm{Coeff}(l)$, $O:\mathrm{Type}$ with $[\mathrm{CommRing}\ O]$, $\beta:O\to c.F$, and $Y:\mathrm{Model}(X_o,c,\beta)$. Here $E$ and $O$ lie in `Type` (universe $0$). In D8 and D9 the explicitly declared types $A,B,C,X,\iota'$ also lie in `Type` (universe $0$).

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullU_res₂`

Let $X,Y$ be schemes, let $f:X\to Y$, let $U,V\subseteq Y$ be opens with $V\le U$, and let $u\in \Gamma(Y,U)^\times$. Then

$$
\operatorname{pullU}_f(V)\bigl(\operatorname{res}_{V\le U}u\bigr)
=
\operatorname{res}_{f^{-1}V\le f^{-1}U}\bigl(\operatorname{pullU}_f(U)u\bigr).
$$

Equivalently, pulling back a restricted unit along $f$ equals restricting the pulled-back unit to the preimage open.

Proof: apply `Units.ext` and compare underlying section values. The equality is exactly naturality of the morphism of sheaves $f^\sharp$ on the inclusion $V\le U$. After unfolding `pullU` and `res`, the naturality square for $f$ and the inclusion gives the claim.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_id_pull`

Let $X,Y$ be schemes, let $f:Y\to X$, let $y\in Y$, let $U\subseteq X$ be open with $f(y)\in U$, and let $a\in\Gamma(X,U)^\times$. Then

$$
\operatorname{gm}_{\mathrm{id}_Y}\bigl(y,f^{-1}U\bigr)\bigl(\operatorname{pullU}_f(U)a\bigr)
=
\operatorname{gm}_f(y,U)(a).
$$

Thus the germ map for the identity morphism composed with pullback along $f$ is the same as the germ map for $f$.

Proof: apply `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pull` to the pair $(\mathrm{id}_Y,f)$, obtaining

$$
\operatorname{gm}_{\mathrm{id}_Y}\bigl(y,f^{-1}U\bigr)(\operatorname{pullU}_f(U)a)
=
\operatorname{gm}_{\mathrm{id}_Y\circ f}(y,U)(a).
$$

Then rewrite $\mathrm{id}_Y\circ f=f$ by `CategoryTheory.Category.id_comp`.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_rp₁`

Let $X,Z$ be schemes, let $a:Z\to X$, let $z\in Z$, let $U\subseteq X$ and $V\subseteq Z$ be opens with $V\le a^{-1}U$, suppose $z\in V$, and let $u\in\Gamma(X,U)^\times$. Then

$$
\operatorname{gm}_{\mathrm{id}_Z}(z,V)
\bigl(\operatorname{res}_{V\le a^{-1}U}(\operatorname{pullU}_a(U)u)\bigr)
=
\operatorname{gm}_a(z,U)(u).
$$

Proof: first use `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_res` for the identity morphism on $Z$, with inclusion $V\le a^{-1}U$ and point $z\in V$. This reduces the left side to

$$
\operatorname{gm}_{\mathrm{id}_Z}\bigl(z,a^{-1}U\bigr)(\operatorname{pullU}_a(U)u).
$$

Then apply D2 with $f=a$.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_rp₂`

Let $X,Y,Z$ be schemes, let $b:Z\to Y$, let $a:Y\to X$, let $z\in Z$, let $U\subseteq X$ and $V\subseteq Z$ be opens with

$$
V\le b^{-1}(a^{-1}U),
$$

suppose $z\in V$, and let $u\in\Gamma(X,U)^\times$. Then

$$
\operatorname{gm}_{\mathrm{id}_Z}(z,V)
\Bigl(
\operatorname{res}_{V\le b^{-1}(a^{-1}U)}
\bigl(\operatorname{pullU}_b(a^{-1}U)(\operatorname{pullU}_a(U)u)\bigr)
\Bigr)
=
\operatorname{gm}_{b\circ a}(z,U)(u).
$$

Proof: use `gm_res` for the identity on $Z$ to remove the outer restriction. Then use D2 with $f=b$ to rewrite the germ of the inner pullback. Finally use `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pull` for the composite $b\circ a$, which identifies

$$
\operatorname{gm}_b(z,a^{-1}U)(\operatorname{pullU}_a(U)u)
$$

with $\operatorname{gm}_{b\circ a}(z,U)(u)$.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.transL`

Let $B,Y,Z$ be schemes, let $a:Z\to Y$ and $q:Y\to B$. Let $U,U'\subseteq B$ be opens, let

$$
g\in\Gamma(B,U\cap U')^\times,\qquad
u\in\Gamma(Y,q^{-1}U)^\times,\qquad
u'\in\Gamma(Y,q^{-1}U')^\times.
$$

Assume

$$
\operatorname{res}_{q^{-1}(U\cap U')\le q^{-1}U'}u'
=
\operatorname{pullU}_q(U\cap U')g\cdot
\operatorname{res}_{q^{-1}(U\cap U')\le q^{-1}U}u.
$$

Then

$$
\operatorname{res}_{a^{-1}q^{-1}(U\cap U')\le a^{-1}q^{-1}U'}
\bigl(\operatorname{pullU}_a(q^{-1}U')u'\bigr)
=
\operatorname{pullU}_a(q^{-1}(U\cap U'))
\bigl(\operatorname{pullU}_q(U\cap U')g\bigr)\cdot
\operatorname{res}_{a^{-1}q^{-1}(U\cap U')\le a^{-1}q^{-1}U}
\bigl(\operatorname{pullU}_a(q^{-1}U)u\bigr).
$$

In words: a transition relation between $u,u'$ over $q$ remains valid after pulling the whole relation back along $a$.

Proof: apply `pullU a (q^{-1}(U\cap U'))` to the assumed equality. Use functoriality of multiplication in the unit group, and use D1 twice to move `pullU` past the restrictions. This gives the desired equality, with the preimage inclusions $a^{-1}q^{-1}U'$ and $a^{-1}q^{-1}U$.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.equivL`

Let $T,Y,Z,P_1,P_2$ be schemes. Let

$$
act_1,s_1:P_1\to Y,\quad f_1:P_1\to T,\quad b:P_2\to P_1,\quad
a:Z\to Y,\quad act_2,s_2:P_2\to Z,\quad f_2:P_2\to T.
$$

Let $W\subseteq Y$ be open, let $u\in\Gamma(Y,W)^\times$, and let $c\in\Gamma(T,\top)^\times$. Let

$$
le_1:s_1^{-1}W\le act_1^{-1}W,\qquad
t_1:s_1^{-1}W\le f_1^{-1}\top,
$$

and assume

$$
\operatorname{res}_{le_1}\bigl(\operatorname{pullU}_{act_1}(W)u\bigr)
=
\operatorname{res}_{t_1}\bigl(\operatorname{pullU}_{f_1}(\top)c\bigr)\cdot
\operatorname{pullU}_{s_1}(W)u.
$$

Assume also

$$
act_2\circ a=b\circ act_1,\qquad
s_2\circ a=b\circ s_1,\qquad
f_2=b\circ f_1.
$$

Let

$$
le_2:s_2^{-1}(a^{-1}W)\le act_2^{-1}(a^{-1}W),\qquad
t_2:s_2^{-1}(a^{-1}W)\le f_2^{-1}\top.
$$

Then

$$
\operatorname{res}_{le_2}
\bigl(\operatorname{pullU}_{act_2}(a^{-1}W)(\operatorname{pullU}_a(W)u)\bigr)
=
\operatorname{res}_{t_2}\bigl(\operatorname{pullU}_{f_2}(\top)c\bigr)\cdot
\operatorname{pullU}_{s_2}(a^{-1}W)(\operatorname{pullU}_a(W)u).
$$

Thus an equivariance identity for the old data transports to the new data after pullback along $a$, provided the action, section, and projection maps agree under the square.

Proof: apply `pullU b (s_1^{-1}W)` to the assumed equality. Rewrite using multiplication and D1 twice to move pullback past restriction. This produces an equality for the composites $b\circ act_1$, $b\circ s_1$, and $b\circ f_1$. Use the hypotheses $act_2\circ a=b\circ act_1$, $s_2\circ a=b\circ s_1$, and $f_2=b\circ f_1$ to replace those composites. A private helper, `res_pullU_eq_mul_of_eq_of_eq`, performs this substitution while preserving the chosen open inclusions. Finally, a private composition lemma `pullU_comp_lemma` rewrites the pullbacks along composites, yielding the stated equality.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.normL`

Let $S,Y,Z$ be schemes, let $e_1:S\to Y$, $e_2:S\to Z$, and $a:Z\to Y$, and assume

$$
e_2\circ a=e_1.
$$

Let $W\subseteq Y$ and $V\subseteq S$ be opens, let $u\in\Gamma(Y,W)^\times$, and let $r\in\Gamma(S,V)^\times$. Assume

$$
\operatorname{res}_{e_1^{-1}W\cap V\le e_1^{-1}W}
\bigl(\operatorname{pullU}_{e_1}(W)u\bigr)\cdot
\operatorname{res}_{e_1^{-1}W\cap V\le V}r
=
1.
$$

Then

$$
\operatorname{res}_{e_2^{-1}(a^{-1}W)\cap V\le e_2^{-1}(a^{-1}W)}
\bigl(\operatorname{pullU}_{e_2}(a^{-1}W)(\operatorname{pullU}_a(W)u)\bigr)\cdot
\operatorname{res}_{e_2^{-1}(a^{-1}W)\cap V\le V}r
=
1.
$$

In words, a norm-one relation along $e_1=e_2\circ a$ remains a norm-one relation when expressed using the factorisation through $a$.

Proof: substitute $e_2\circ a=e_1$. The only point needing verification is that

$$
\operatorname{pullU}_{e_2}(a^{-1}W)(\operatorname{pullU}_a(W)u)
=
\operatorname{pullU}_{e_1}(W)u.
$$

This is functoriality of `pullU` along composition, supplied by the private lemma `pullU_comp_lemma`. Then the conclusion is exactly the hypothesis.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.liftNC_comp₀`

Let $A,B,C$ be commutative rings in `Type`, let $X$ be an additive commutative group in `Type`, let $f:A\to B$ and $\rho:B\to C$ be ring homomorphisms, and let

$$
g:\operatorname{Multiplicative}(X)\to B
$$

be a monoid homomorphism. Write $A[X]$ for the add-monoid algebra `AddMonoidAlgebra A X`. For a ring $R$, a ring hom $r:A\to R$, and a monoid hom $h:\operatorname{Multiplicative}(X)\to R$, let

$$
\operatorname{liftNC}(r,h):A[X]\to R
$$

denote the induced ring homomorphism (with the canonical commutativity proof, all of whose values are the proof that any two elements commute). Then

$$
\operatorname{liftNC}(\rho\circ f,\rho\circ g)
=
\rho\circ \operatorname{liftNC}(f,g)
$$

as ring homomorphisms $A[X]\to C$.

Proof: apply `AddMonoidAlgebra.ringHom_ext`. It suffices to check equality on the two kinds of algebra generators: the coefficient generators coming from $A$, and the monoid generators coming from $\operatorname{Multiplicative}(X)$. In both cases the equality follows immediately by unfolding `liftNCRingHom` and `liftNC_single`; the source proof uses `simp` for each generator case.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.liftNC_comp`

Let $A,B,C$ be commutative rings in `Type`, let $X$ be an additive commutative group in `Type`, and let $\iota'$ be a type in `Type`. Let

$$
f:A\to B,\qquad \rho:B\to C
$$

be ring homomorphisms, and let $b$ be a $\mathbb Z$-basis of $X$ indexed by $\iota'$. Let

$$
v:\iota'\to B^\times,\qquad v':\iota'\to C^\times
$$

be families of units, and assume

$$
(v'_k)_{\mathrm{underlying}}=\rho((v_k)_{\mathrm{underlying}})
$$

for every $k:\iota'$.

Let $g_B:\operatorname{Multiplicative}(X)\to B$ be the monoid homomorphism obtained by extending $\mathbb Z$-linearly the basis assignment $k\mapsto v_k$ and then forgetting units, and let $g_C:\operatorname{Multiplicative}(X)\to C$ be defined similarly from $v'$. Then

$$
\operatorname{liftNC}(\rho\circ f,g_C)
=
\rho\circ \operatorname{liftNC}(f,g_B)
$$

as ring homomorphisms $A[X]\to C$.

Proof: first compare the two $\mathbb Z$-linear maps $X\to B^\times$ and $X\to C^\times$. Using basis extensionality and the hypothesis $v'_k=\rho(v_k)$, one proves

$$
(\operatorname{Units.map}\rho)\circ b.\mathrm{constr}(v)
=
b.\mathrm{constr}(v')
$$

as linear maps to units. From this, for every $x\in X$, the underlying element of $g_C(x)$ equals $\rho$ applied to the underlying element of $g_B(x)$. Then rewrite using D8 (`liftNC_comp₀`), reduce to equality of the two monoid homomorphisms, and finish by `congr 1`, extensionality in $x$, and the pointwise unit equality.

---

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGt_of_iso`

Let $S$ be a scheme, let $E$ be a split extension over $S$, and let $G_1,G_2$ be group objects over $S$. Let

$$
e:G_1\cong G_2
$$

be an isomorphism in the category of objects over $S$, and suppose the underlying morphism of $e$ is a monoid homomorphism (`IsMonHom e.hom`). If

$$
E.\mathrm{IsGt}(G_1),
$$

then

$$
E.\mathrm{IsGt}(G_2).
$$

Equivalently, a `GtDatum` for $E$ and $G_1$ transports across a monoidal isomorphism $G_1\cong G_2$ to a `GtDatum` for $E$ and $G_2$.

Proof: unpack the hypothesis as a `GtDatum` $d$ for $G_1$. Construct the new datum for $G_2$ as follows.

1. New quotient and inclusion:

$$
q'=d.q\circ e^{-1}:G_2\to E.B,\qquad
i'=e\circ d.i:\operatorname{splitTorus}(S,E.X)\to G_2.
$$

The monoid-homomorphism, flatness, surjectivity, and affineness conditions follow from the corresponding fields of $d$ and the fact that $e^{-1}$ has an isomorphic underlying morphism. The kernel condition is obtained from `IsPullback.of_iso` applied to the old kernel pullback `d.isKernel`, using the isomorphism $e$ and identity isomorphisms, followed by simplification.

2. New local units are defined by pulling back the old units along $e^{-1}$:

$$
u'_{j,k}
=
\operatorname{pullU}_{e^{-1}}(d.q^{-1}E.\mathrm{chart}\,j)(d.u_{j,k}).
$$

For the coordinate bijectivity, fix $j$, an affine open $V\le E.\mathrm{chart}\,j$. The section map induced by $e^{-1}$ on $d.q^{-1}V$ is bijective because $e^{-1}$ is an isomorphism. The old coordinate map is bijective by `d.coord`. D9 (`liftNC_comp`) shows that the new `AddMonoidAlgebra` coordinate map is the composition of the old one with this bijection, hence is bijective.

3. The new transition relation is exactly D5 (`transL`) applied with $a=e^{-1}$, $q=d.q$, and the old transition relation `d.trans`.

4. The action-compatibility inclusion is proved pointwise. The source introduces auxiliary identities `hact`, `hsnd`, and `hfst`, expressing how the action map, the second projection, and the first projection interact with $e^{-1}$ and the multiplication of the group objects. These reduce the new inclusion to the old `d.act_le` after applying $e^{-1}$.

5. The equivariance field is obtained by D6 (`equivL`), using the old equivariance `d.equiv`, the identities `hact`, `hsnd`, `hfst`, and the action inclusion just proved.

6. The unit-norm field is obtained by D7 (`normL`), using the equality $eSec(G_2)\circ e^{-1}=eSec(G_1)$, which follows from the monoid-homomorphism property of $e^{-1}$, and the old `d.unit_norm`.

These fields assemble a `GtDatum` for $G_2$, so `E.IsGt G₂` holds.

---

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.splitsAt`

Let $E$ be a CM number field, $H$ a host for $E$, $D$ a datum for $H$, $l$ a level, $X_o$ a moduli object for $(D,l)$, $c$ a coefficient field object, $O$ a commutative ring in `Type`, $\beta:O\to c.F$, and $Y$ a model for $(X_o,c,\beta)$. Let

$$
h_C:\mathrm{Out.CubePullSt},\qquad
h_U:\mathrm{Out.UnramExtSt},\qquad
h_B:\mathrm{Out.GtBaseChangeSt},\qquad
h_S:Y.\mathrm{SplitFibres},
$$

and let $P$ be a valuation point $P:\mathrm{ValPt}(Y)$. Then

$$
\mathrm{SplitsAt}(P).
$$

Expanded, this means: there exist

- an unramified extension $W:\mathrm{UnramExt}(P.V)$;
- a semialgebraic object $t:\mathrm{SAB}(H,\mathrm{Sp}(W.W))$;
- a map $m:\mathrm{SABMap}(t,Y.t,P.\xi(W))$;

such that

$$
\mathrm{SplitOver}(W,t),
$$

i.e. there exists a split extension

$$
S:\mathrm{SplitExt}\bigl(\mathrm{Sp}(\mathrm{ResidueField}(W.W))\bigr)
$$

with

$$
S.\mathrm{IsGt}\left(
(\mathrm{Over.pullback}(\operatorname{spMap}(\mathrm{residue}_{W.W}))).\mathrm{obj}\,t.G
\right).
$$

Here $P.\xi(W):\mathrm{Sp}(W.W)\to Y.X$ is the composite

$$
\operatorname{spMap}(\mathrm{algebraMap}(P.V,W.W))\circ P.yt.
$$

Proof outline:

1. Form the morphism

$$
f_0:\mathrm{Sp}(\mathrm{ResidueField}(P.V))\to Y.X,
\qquad
f_0=\operatorname{spMap}(\mathrm{residue}_{P.V})\circ P.yt.
$$

Let $x\in Y.X$ be the image under $f_0$ of the closed point of $\mathrm{ResidueField}(P.V)$. Using the residue-field comparison map at this closed point, one obtains a morphism

$$
\phi_0:Y.X.\mathrm{residueField}(x)\to \mathrm{ResidueField}(P.V)
$$

with

$$
\mathrm{Spec}(\phi_0)\circ Y.X.\mathrm{fromSpecResidueField}(x)=f_0.
$$

2. Apply the hypothesis $h_S=Y.\mathrm{SplitFibres}$ to $x$. This gives a finite separable field extension $k$ of $Y.X.\mathrm{residueField}(x)$, a split extension $S$ over $\mathrm{Sp}(k)$, and a `GtDatum`

$$
S.\mathrm{IsGt}\left(
(\mathrm{Over.pullback}(F_0)).\mathrm{obj}\,Y.t.G
\right),
$$

where

$$
F_0=\mathrm{Spec}(\mathrm{algebraMap}(Y.X.\mathrm{residueField}(x),k))
\circ Y.X.\mathrm{fromSpecResidueField}(x).
$$

3. Let $\Omega$ be an algebraic closure of $\mathrm{ResidueField}(P.V)$. Using the algebra structure induced by $\phi_0$, choose a $Y.X.\mathrm{residueField}(x)$-embedding

$$
\sigma:k\to \Omega.
$$

Choose a finite basis of $k$ over $Y.X.\mathrm{residueField}(x)$, and let $k'$ be the intermediate field of $\Omega$ generated over $\mathrm{ResidueField}(P.V)$ by the images under $\sigma$ of this basis. Then $k'$ is finite and separable over $\mathrm{ResidueField}(P.V)$.

4. Apply $h_U=\mathrm{Out.UnramExtSt}$ to the DVR $P.V$ and the finite separable extension $k'$ of its residue field. This produces a finite, injective, formally unramified, complete DVR extension $W$ of $P.V$, together with a residue-field isomorphism

$$
e:\mathrm{ResidueField}(W)\cong k'
$$

compatible with residues. This gives the object $W_x:\mathrm{UnramExt}(P.V)$.

5. Define

$$
g:k\to \mathrm{ResidueField}(W)
$$

as the composite of $e^{-1}$ with the restriction of $\sigma$ to $k'$. The compatibility of $e$ with residues gives identities

$$
g\circ \mathrm{algebraMap}(Y.X.\mathrm{residueField}(x),k)
=
e^{-1}\circ \mathrm{algebraMap}(\mathrm{ResidueField}(P.V),k')\circ \phi_0
$$

and

$$
\mathrm{residue}_W\circ \mathrm{algebraMap}(P.V,W)
=
e^{-1}\circ \mathrm{algebraMap}(\mathrm{ResidueField}(P.V),k')\circ \mathrm{residue}_{P.V}.
$$

From these, together with the residue-field comparison for $x$, one proves the key equality

$$
\operatorname{spMap}(g)\circ F_0
=
\operatorname{spMap}(\mathrm{residue}_W)\circ P.\xi(W_x).
$$

6. Apply `ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabPull` to $h_C$, the morphism $P.\xi(W_x):\mathrm{Sp}(W.W)\to Y.X$, and the semialgebraic object $Y.t$. This base-changes $Y.t$ along $P.\xi(W_x)$. It yields a rig line bundle $PP'$, a cubical structure, symmetry, adjunction, primitivity data, and a `SABMap` $m$ from the base-changed semialgebraic object $t$ (whose group is the pullback of $Y.t.G$ along $P.\xi(W_x)$) to $Y.t$.

7. Apply $h_B=\mathrm{Out.GtBaseChangeSt}$ to the base change along

$$
\operatorname{spMap}(g):\mathrm{Sp}(\mathrm{ResidueField}(W))\to \mathrm{Sp}(k)
$$

of the split extension $S$ and its `GtDatum`. This gives a new split extension $S'$ over $\mathrm{Sp}(\mathrm{ResidueField}(W))$ and a `GtDatum` for the pullback along $\operatorname{spMap}(g)$ of the previously pulled-back group.

8. Use D10 (`isGt_of_iso`) with the inverse of the canonical comparison isomorphism

$$
\mathrm{pullCompIso}(\operatorname{spMap}(g),F_0,Y.t.G)
$$

to transport the `GtDatum` to the composite pullback along $\operatorname{spMap}(g)\circ F_0$. Rewrite using the key equality from step 5, replacing that composite by

$$
\operatorname{spMap}(\mathrm{residue}_W)\circ P.\xi(W_x).
$$

Then use D10 again, this time with

$$
\mathrm{pullCompIso}(\operatorname{spMap}(\mathrm{residue}_W),P.\xi(W_x),Y.t.G),
$$

to transport the `GtDatum` to the pullback along $\operatorname{spMap}(\mathrm{residue}_W)$ of the pullback along $P.\xi(W_x)$. This is exactly the group $t.G$ of the base-changed semialgebraic object. Hence $S'$ witnesses

$$
\mathrm{SplitOver}(W_x,t).
$$

9. Combining $W_x$, $t$, the `SABMap` $m$, and the splitting $S'$ gives the required witness for $\mathrm{SplitsAt}(P)$.
