---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/DegOUnif.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.TorusEndOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "36919f514f7a121084ae87eb45c42c7e1001df97bf4e9b412542c35bc148e015", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section` with `autoImplicit false`, in the namespace `ReciprocityTheory.ChartRestriction.G.Out`. It opens the categories and algebraic geometry namespaces listed in the source and enables the local instance `Over.cartesianMonoidalCategory`. Ambient variables are

$$
\{R:\mathsf{Type}\},\quad [\mathrm{CommRing}\ R],\quad [\mathrm{IsDomain}\ R],\quad \{I:\mathrm{Ideal}\ R\}.
$$

Here $R$ lies in `Type` (universe $0$). The declarations below are noncomputable as part of this section. I write $f \mathbin{;} g$ for the composite “first $f$, then $g$” (the Lean notation $f \gg g$).

## D1. `ReciprocityTheory.ChartRestriction.G.Out.TorusEndOf`

This is a proposition-valued definition. Its parameters are:

- implicit $S : \mathrm{Scheme}_{\{0\}}$;
- explicit $X : \mathsf{Type}$ (so $X$ lies in universe $0$);
- implicit instance $[ \mathrm{AddCommGroup}\ X ]$;
- explicit $h : X \to X$;
- explicit $t : \mathrm{splitTorus}(S,X) \longrightarrow \mathrm{splitTorus}(S,X)$, a morphism in the slice category $\mathrm{Over}(S)$.

The definition states, for every $\chi : X$, an equality in the units of global sections of the underlying scheme of $\mathrm{splitTorus}(S,X)$.

Let $T$ be the underlying scheme of $\mathrm{splitTorus}(S,X)$, and let $t.\mathrm{left} : T \to T$ be the underlying scheme morphism of $t$. For each $\chi : X$, the element

$$
\mathrm{charUnit}(S,X,\chi) \in \Gamma(T,\top)^{\times}
$$

is pulled back along $t.\mathrm{left}$ to a unit on $(t.\mathrm{left})^{-1}(\top)$, and then restricted along the canonical inclusion $\top \le (t.\mathrm{left})^{-1}(\top)$ to a global unit. The predicate `TorusEndOf S X h t` says that for every $\chi : X$,

$$
\operatorname{res}_{\top \le (t.\mathrm{left})^{-1}(\top)}
\bigl( \operatorname{pullU}_{t.\mathrm{left},\top}( \mathrm{charUnit}(S,X,\chi)) \bigr)
=
\mathrm{charUnit}(S,X,h(\chi)).
$$

Here $\operatorname{pullU}$ is the unit pullback along a scheme morphism, and $\operatorname{res}$ is restriction of units along an inclusion of opens. The proof obligation inside the restriction is the canonical proof that $t.\mathrm{left}$ maps into $\top$, i.e. that $(t.\mathrm{left})^{-1}(\top)=\top$.

Thus `TorusEndOf S X h t` records that the endomorphism $t$ of the split torus acts on the character units by the map $h$ on characters. No additivity or other condition on $h$ is assumed.

## D2. `ReciprocityTheory.ChartRestriction.G.Out.UnifPre.OLinear`

This is a structure whose type is a proposition. Its parameters, in order, are:

- explicit $O : \mathsf{Type}$ (universe $0$);
- implicit $[ \mathrm{Ring}\ O ]$;
- implicit $[ \mathrm{StarRing}\ O ]$;
- implicit $D : \mathrm{DegData}(R,I)$;
- implicit $[ \mathrm{Module}\ O\ D.\mathrm{toPre}.X ]$;
- implicit $A : \mathrm{PolAV}(\operatorname{Spec}(\operatorname{FractionRing} R))$;
- implicit $G : \mathrm{Over}(\operatorname{Spec} R)$;
- implicit $[ \mathrm{GrpObj}\ G ]$;
- implicit $[ \mathrm{IsCommMonObj}\ G ]$;
- explicit $U : \mathrm{UnifPre}(I,D,A,G)$;
- explicit $\iota_D : D.\mathrm{OAct}(O)$;
- explicit $\iota_A : A.\mathrm{OAct}(O)$;
- explicit $\iota_G : \mathrm{RingAct}(G,O)$.

Here $D.\mathrm{OAct}(O)$ is the abbreviation for $D.\mathrm{toPre}.\mathrm{OAct}(O)$. The structure has three fields, all propositions.

1. `ext`: for every $a : O$,

$$
(\operatorname{Over.pullback}(jK(R)))(\iota_G.\mathrm{act}(a)) \mathbin{;} U.\mathrm{gen}.\mathrm{hom}
=
U.\mathrm{gen}.\mathrm{hom} \mathbin{;} \iota_A.\mathrm{act}(a).
$$

This is an equality of morphisms over $\operatorname{Spec}(\operatorname{FractionRing} R)$. It says that the action of $a$ on $G$, after base change along the canonical morphism $jK(R) : \operatorname{Spec}(\operatorname{FractionRing} R)\to \operatorname{Spec} R$, is compatible with the comparison isomorphism $U.\mathrm{gen}$ between $(\operatorname{Over.pullback}(jK(R))).\mathrm{obj}(G)$ and $A.A$, and with the action of $a$ on $A.A$.

2. `q_lin`: for every $e : \mathbb{N}$ and every $a : O$,

$$
(\operatorname{Over.pullback}(\mathrm{thick}(R,I,e)))(\iota_G.\mathrm{act}(a))
\mathbin{;} (U.\mathrm{gt}(e)).q
=
(U.\mathrm{gt}(e)).q
\mathbin{;}
(\operatorname{Over.pullback}(\mathrm{thick}(R,I,e)))(\iota_D.\mathrm{onB}.\mathrm{act}(a)).
$$

Here $\mathrm{thick}(R,I,e)$ is the morphism
$\operatorname{Spec}(R/I^{e+1})\to \operatorname{Spec} R$. This is an equality of morphisms over $\operatorname{Spec}(R/I^{e+1})$. It says that the thickening morphism $q = (U.\mathrm{gt}(e)).q$ from the thickened $G$ to the thickened $D.\mathrm{toPre}.P.A$ intertwines the base-changed action of $a$ on $G$ with the base-changed action of $a$ on $D.\mathrm{toPre}.P.A$.

3. `i_lin`: for every $e : \mathbb{N}$ and every $a : O$, there exists an endomorphism

$$
t : \mathrm{splitTorus}\bigl(\operatorname{Spec}(R/I^{e+1}), D.\mathrm{toPre}.X\bigr)
\longrightarrow
\mathrm{splitTorus}\bigl(\operatorname{Spec}(R/I^{e+1}), D.\mathrm{toPre}.X\bigr)
$$

such that both of the following hold:
   - $\mathrm{TorusEndOf}(D.\mathrm{toPre}.X, \chi \mapsto \star a \cdot \chi, t)$, i.e. $t$ acts on character units by the character map $\chi \mapsto \star a \cdot \chi$, where the scalar action is the $O$-module structure on $D.\mathrm{toPre}.X$;
   - 

$$
(U.\mathrm{gt}(e)).i
\mathbin{;}
(\operatorname{Over.pullback}(\mathrm{thick}(R,I,e)))(\iota_G.\mathrm{act}(a))
=
t
\mathbin{;}
(U.\mathrm{gt}(e)).i.
$$

This second equality is an equality of morphisms over $\operatorname{Spec}(R/I^{e+1})$. It says that the kernel morphism $i = (U.\mathrm{gt}(e)).i$ from the split torus to the thickened $G$ intertwines the base-changed action of $a$ on $G$ with the chosen endomorphism $t$ on the split torus.
