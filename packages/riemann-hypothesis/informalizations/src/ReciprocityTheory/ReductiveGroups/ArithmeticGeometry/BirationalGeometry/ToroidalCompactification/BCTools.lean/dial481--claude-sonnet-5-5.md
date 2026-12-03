---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/BCTools.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkPullExistsSt"]
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "601d3e4129d77822373dc06f7612df79b9057154e65b3c543a6499de604becf8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 1, "verified": 1, "wrong": 16}
---

# Setting

This module collects bookkeeping results for pulling back group schemes and line bundles (given by chart and transition-unit data) over schemes: two statements recorded as propositions, uniqueness of pullbacks of group objects, formal properties of line bundle data, and a reformulation, at the level of stalks, of a relation between generators over a field.

Everything lives in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`, in a noncomputable section. Open namespaces: algebraic geometry, category theory, limits, monoidal categories, cartesian monoidal categories, monoid objects, and `ReciprocityTheory.ChartRestriction.G.Semi`; the scoped notation of `CategoryTheory.Obj` is open too. Names beginning "Out." below refer to the namespace `ReciprocityTheory.ChartRestriction.G.Out`. All other notions (such as `LB`, its charts $L.U_i$, index type $L.\iota$, `IsLB`, `LinComb`, `wchart`, `pull`, `Gen`, `Iso`, `pullGen`, `gm`, `gw`, `valF`, `GenRel`, `Tri`, `PMaps`, `ChartPull`, `IsGrpPullback`, `LBIso`, and the abbreviation `Sp` for the spectrum of a commutative ring) are those of the supplied context.

Conventions: all schemes are in universe zero. Composition of morphisms is written in diagrammatic order, $a ; b$ meaning first $a$ then $b$. For a morphism $r$ and a point $z$, $r(z)$ is the image point. For $G$ an object over $S$, $G_{\ell}$ denotes its total scheme (the left component), and similarly for morphisms over $S$.

# Two recorded statements

## D1: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkPullExistsSt` (def)

A proposition (only defined here, not proved). It asserts the following universally quantified statement. Let $R$ and $R'$ be types in universe zero, each a commutative ring and an integral domain, and $\varphi : R \to R'$ a ring homomorphism. Let $D$ be an Out.DegPre over $R$, $D'$ one over $R'$, and $h$ a witness of Out.IsPullDeg for $\varphi$, $D$, $D'$. Let $F$ be a field (universe zero) with an algebra structure over the fraction field of $R$ and another over the fraction field of $R'$. Assume compatibility: for every $r \in R$, mapping $r$ into the fraction field of $R$ and then into $F$ gives the same element as mapping $\varphi(r)$ into the fraction field of $R'$ and then into $F$. Then for every natural number $k$ and every $p'$ of type Out.QkPt for $D'$, $F$, $k$, there exists $p$ of type Out.QkPt for $D$, $F$, $k$ such that two things hold: the $y$-component of $p'$ equals the inverse of the additive equivalence $h.xe$ applied to the $y$-component of $p$; and Out.IsPullGtF, with arguments $\varphi$, $h$, $F$, holds of the $g$-component of $p$ and the $g$-component of $p'$.

## D2: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PolOActPullSt` (def)

Again a proposition, only defined. For all schemes $S$, $S'$, every $f : S' \to S$, every Out.PolAV $P$ over $S$ and $P'$ over $S'$, and every morphism of schemes $g : P'.A_\ell \to P.A_\ell$: if IsGrpPullback holds for the group object $P'.A$, the group object $P.A$, the base map $f$ and $g$; and if LBIso holds between the pullback of $P.L$ along $g$ and $P'.L$ (in that order); then for every type $O$ (universe zero) with a commutative ring structure and a star ring structure, and every $o$ of type $P.\mathrm{OAct}\ O$ (the structure Out.PolAV.OAct), there exists $o'$ of type $P'.\mathrm{OAct}\ O$ such that for every $a \in O$ one has $(o'.\mathrm{act}\ a)_\ell ; g = g ; (o.\mathrm{act}\ a)_\ell$.

# Pullbacks of group objects

Here $S$ and $S'$ are implicit schemes.

## D3: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.congr` (theorem)

Implicit: $G$ over $S$, $G'$ over $S'$, both group objects (instance arguments), morphisms $f, f' : S' \to S$, and $\phi, \phi' : G'_\ell \to G_\ell$. Explicit: a proof of IsGrpPullback for $G'$, $G$, $f$, $\phi$; the equality $f = f'$; the equality $\phi = \phi'$. Conclusion: IsGrpPullback for $G'$, $G$, $f'$, $\phi'$. Proof by substitution.

## D4: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGrpPullback_of_iso` (theorem)

Only $S$ is involved. Implicit $G_1, G_2$ over $S$, group objects. Explicit: an isomorphism $e : G_1 \cong G_2$ over $S$; instance argument: the forward morphism of $e$ is a monoid homomorphism (IsMonHom). Conclusion: IsGrpPullback with source group $G_1$, target group $G_2$, base map the identity of $S$, and total map $(e_{\mathrm{hom}})_\ell$.

## D5: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.grpPullback_iso` (theorem)

Implicit: $G$ over $S$; $G_1, G_2$ over $S'$; all three group objects; $f : S' \to S$; $\phi_1 : (G_1)_\ell \to G_\ell$ and $\phi_2 : (G_2)_\ell \to G_\ell$. Explicit: IsGrpPullback for $G_1, G, f, \phi_1$, and for $G_2, G, f, \phi_2$. Conclusion: there exists an isomorphism $e : G_1 \cong G_2$ such that its forward morphism is a monoid homomorphism and $(e_{\mathrm{hom}})_\ell ; \phi_2 = \phi_1$. The proof uses the canonical isomorphism of the two cartesian squares and checks that it respects multiplication.

# Line bundle data

Here $X$, $Y$, $Y'$ are implicit schemes.

## D6: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullSame` (def)

Arguments: $L$ an LB on $X$ (explicit); a type $K$ in universe zero (implicit), finite; explicit families $\varphi' : K \to \mathrm{Hom}(Y', X)$, then $\varphi : K \to \mathrm{Hom}(Y, X)$, then integers $\varepsilon : K \to \mathbb Z$, a morphism $h : Y' \to Y$, and a hypothesis that $\varphi'_k = h ; \varphi_k$ for all $k$. The result is a ChartPull from the linear combination of $L$ along $\varphi'$ with weights $\varepsilon$ to the linear combination along $\varphi$ with the same weights, over $h$. Its index map is the identity: a chart index $j : K \to L.\iota$ is sent to $j$. The inclusion of charts and the agreement of transition germs follow from the hypothesis.

## D7: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullId` (def)

For an explicit LB $L$ on $X$, the ChartPull from $L$ to $L$ over the identity of $X$, with identity index map.

## D8: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullUnpull` (def)

Explicit: $L$ an LB on $X$, an endomorphism $F : X \to X$, and a proof that $F$ is the identity. The result is a ChartPull from $L$ to the pullback of $L$ along $F$, over the identity of $X$. The index map sends $i$ to the constant function on the one-point type `PUnit` with value $i$.

## D9: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pull_isLB` (theorem)

For an implicit LB $L$ on $X$ satisfying IsLB (explicit hypothesis) and an explicit morphism $F : Y \to X$, the pullback of $L$ along $F$ satisfies IsLB. Cover, normalisation and cocycle conditions are checked on germs.

## D10: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.symm` (theorem)

For implicit LBs $A, B$ on $X$: from LBIso $A\,B$ follows LBIso $B\,A$. No IsLB hypotheses. The inverse generator is obtained by swapping index pairs and inverting the units.

## D11: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.trans` (theorem)

For implicit LBs $A, B, C$ on $X$, with explicit hypotheses IsLB for $A$, then $B$, then $C$, then LBIso $A\,B$ and LBIso $B\,C$: conclude LBIso $A\,C$.

## D12: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_corr` (theorem)

Implicit further scheme $Z$. Explicit $L$ on $X$. Implicit: families $\varphi, \varphi'$ from the one-point type `PUnit` to morphisms $Y \to X$; integer weights $\varepsilon, \varepsilon'$ on `PUnit`; a Gen $t$ of the combination of $L$ along $\varphi, \varepsilon$ and a Gen $t'$ of that along $\varphi', \varepsilon'$. Explicit: a proof of Gen.Corr for $L, \varphi, \varepsilon, \varphi', \varepsilon', t, t'$; a morphism $r : Z \to Y$; a point $z$ of $Z$; an index $j \in L.\iota$; the memberships of $r(z)$ in the wchart of $\varphi$, and then of $\varphi'$, at the constant index $j$. Conclusion: gm of $r$ at $z$ on the first chart, applied to the section of $t$ at constant index $j$, equals gm of $r$ at $z$ on the second chart applied to the section of $t'$ at constant index $j$.

## D13: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pullGen` (theorem)

Implicit schemes $Z, Z'$. Explicit $L$ on $X$; implicit finite type $K$ (universe zero); explicit $\varphi : K \to \mathrm{Hom}(Y,X)$, weights $\varepsilon : K \to \mathbb Z$, a Gen $t$ of the combination, $h : Z \to Y$, $r : Z' \to Z$, a point $z$ of $Z'$, an index $j : K \to L.\iota$, and the hypothesis that $r(z)$ lies in the wchart of $L$ for the family $k \mapsto h ; \varphi_k$ at $j$. Conclusion: gm of $r$ at $z$ on that chart, applied to the section at $j$ of pullGen of $t$ along $h$, equals gm of $r ; h$ at $z$ on the wchart of $\varphi$ at $j$, applied to the section $t_j$.

# Points over a field

From here, $F$ is an implicit type in universe zero with a field structure, and $X$ an implicit scheme.

## D14: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk` (def)

For an explicit point $z$ of $\mathrm{Sp}\,F$, the ring homomorphism from $F$ to the stalk of the structure sheaf of $\mathrm{Sp}\,F$ at $z$ given as follows: first the inverse of the canonical isomorphism between global sections of the spectrum and $F$ (Mathlib's `Scheme.ΓSpecIso`), then the germ map at $z$ from sections over the whole space.

## D15: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.top_le_iff_mem` (theorem)

For explicit $x : \mathrm{Sp}\,F \to X$, an open $U$ of $X$ and a point $z$ of $\mathrm{Sp}\,F$: the whole space is contained in the preimage $x^{-1}U$ if and only if $x(z) \in U$. This holds because the spectrum of a field has one point.

## D16: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk_valF` (theorem)

For explicit $x : \mathrm{Sp}\,F \to X$, open $U$, point $z$, a hypothesis $x(z) \in U$, and a unit $a$ of the ring of sections of $X$ over $U$: applying toStk at $z$ to valF of $x$, $U$ and the underlying element of $a$ gives the underlying element of the stalk unit gm of $x$ at $z$ on $U$ applied to $a$.

For D17 and D18 we also have implicit schemes $B, B', B_0$, implicit LBs $M$ on $B$, $M'$ on $B'$, $M_0$ on $B_0$, an implicit finite type $K$ in universe zero, and implicit weights $\varepsilon : K \to \mathbb Z$.

## D17: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.genRel_iff` (theorem)

Implicit $\varphi : B \to B_0$. Explicit $w$, an Iso from $M$ to the pullback of $M_0$ along $\varphi$. Implicit point families $p : K \to \mathrm{Hom}(\mathrm{Sp}\,F, B)$ and $p_0 : K \to \mathrm{Hom}(\mathrm{Sp}\,F, B_0)$. Explicit: a Gen $t$ of the combination of $M$ along $p, \varepsilon$; a Gen $t_0$ of the combination of $M_0$ along $p_0, \varepsilon$; an element $x \in F$; a point $z$ of $\mathrm{Sp}\,F$. Conclusion: GenRel $w\,t\,t_0\,x$ holds if and only if both (a) $p_k ; \varphi = p_{0,k}$ for all $k$, and (b) for all $j : K \to M.\iota$ and then all $j_0 : K \to M_0.\iota$, if $\varphi(p_k(z)) \in M_0.U_{j_0 k}$ for all $k$, and if $p_k(z) \in M.U_{jk}$ for all $k$, then the following equality holds in the stalk at $z$:
$$\Big(\big(\prod_{k} \mathrm{gw}(w, p_k, z, j_0 k, j k)^{\varepsilon k}\big)\cdot \mathrm{gm}(\mathrm{id}, z, W_j, t_j)\Big) = \mathrm{toStk}_z(x)\cdot \mathrm{gm}(\mathrm{id}, z, W^0_{j_0}, t_{0, j_0}).$$
Here $W_j$ is the wchart of $M$ along $p$ at $j$, $W^0_{j_0}$ that of $M_0$ along $p_0$ at $j_0$, and $\mathrm{id}$ is the identity of $\mathrm{Sp}\,F$. The product on the left is formed in the units of the stalk and then coerced to the stalk; the right-hand gm unit is likewise coerced before multiplying by $\mathrm{toStk}_z(x)$.

## D18: `ReciprocityTheory.ChartRestriction.G.Geo.Tor.genRel_transfer` (theorem)

Implicit: $\varphi : B \to B_0$; $\Phi : B' \to B$; isos $w$ from $M$ to the pullback of $M_0$ along $\varphi$, $w_D$ from $M'$ to the pullback of $M$ along $\Phi$, and $w'$ from $M'$ to the pullback of $M_0$ along $\Phi ; \varphi$. Explicit: a proof of Tri $w\,w_D\,w'$; IsLB for $M$; IsLB for $M'$. Implicit point families $p$ into $B$, $p'$ into $B'$, $p_0$ into $B_0$, all from $\mathrm{Sp}\,F$ and indexed by $K$. Explicit hypothesis: for all $k$, $p'_k ; \Phi = \mathrm{id} ; p_k$ (with the identity of $\mathrm{Sp}\,F$ written explicitly on the right). Implicit Gens $t$ of the combination of $M$ along $p$ and $t'$ of that of $M'$ along $p'$ (weights $\varepsilon$). Explicit: PMaps for $w_D$, source family $p'$, target family $p$, weights $\varepsilon$, generators $t'$ then $t$, over the identity of $\mathrm{Sp}\,F$; a Gen $t_0$ of the combination of $M_0$ along $p_0$; and $x \in F$. Conclusion: GenRel $w\,t\,t_0\,x$ is equivalent to GenRel $w'\,t'\,t_0\,x$.

The proof rewrites both sides with D17 and compares the stalk expressions using the triangle identity and the pullback-mapping property, choosing charts through the cover condition.
