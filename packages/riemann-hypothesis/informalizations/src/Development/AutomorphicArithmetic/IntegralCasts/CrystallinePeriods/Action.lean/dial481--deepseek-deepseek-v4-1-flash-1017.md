---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CrystallinePeriods/Action.lean"
declarations: ["Reformulated.AutPerF.actionOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9a7ef735f04b55ce61adb443fd3b9623c922752c578079d9599c20380840a23a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 58, "undecided": 56, "verified": 1, "wrong": 1}
---

# Setting

All declarations are in the namespace `Reformulated.AutPerF`. The file is a `noncomputable section`; `actionOf` is additionally marked reducible. The universe variable $u$ is used for $R$.

Ambient variables, implicit unless explicitly listed in a declaration:
- $p:\mathbb N$ with the typeclass assumption `[Fact p.Prime]`;
- $R:\mathrm{Type}\,u$ with `[CommRing R]`;
- $G:\mathrm{Type}\,*$ with `[Group G]` and `[MulSemiringAction G R]`.

From D5 onward, the assumption `[Fact ¬IsUnit (p : R)]` is also active. From D11 onward, the assumption `[IsAdicComplete (Ideal.span {(p : R)}) R]` is active, except where explicitly omitted below: D28, D31, D41 and D48 omit it. D1–D10 do not use adic completeness. D40 is generic in $K,B$ and does not involve $p,R$ or adic completeness. D2–D4 mention the ambient $p$ only formally; $p$ does not occur in their statements.

For a group element $g$, write $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$ for the ring endomorphism of $R$ induced by the action; for `BdR` one also uses the ring equivalence $\operatorname{MulSemiringAction.toRingEquiv} G R(g)$.

---

## D1. `Reformulated.AutPerF.actionOf`

For types $G,B$ (implicit, arbitrary universes), a monoid structure on $G$, a commutative ring structure on $B$, and explicit data

$$
f:G\to (B\to^+ B),\qquad
h_1:\forall x,\ f(1)(x)=x,\qquad
h_{\mathrm{mul}}:\forall g\,h\,x,\ f(gh)(x)=f(g)(f(h)(x)),
$$

this defines a `MulSemiringAction G B`. Its scalar multiplication is

$$
g\cdot x=f(g)(x).
$$

The fields `one_smul` and `mul_smul` are $h_1$ and $h_{\mathrm{mul}}$. The fields `smul_zero`, `smul_add`, `smul_one`, and `smul_mul` are the corresponding laws for the ring homomorphism $f(g)$. The definition is reducible.

## D2. `Reformulated.AutPerF.toRingHom_one`

Assume $G$ is a group acting multiplicatively on the commutative ring $R$. Then

$$
\operatorname{MulSemiringAction.toRingHom} G R(1)=\operatorname{RingHom.id} R.
$$

The proof is by extensionality on elements and simplification using the action’s identity law.

## D3. `Reformulated.AutPerF.toRingHom_mul`

Assume $G$ is a group acting multiplicatively on $R$. For explicit $g,h:G$,

$$
\operatorname{MulSemiringAction.toRingHom} G R(gh)
=
\bigl(\operatorname{MulSemiringAction.toRingHom} G R(g)\bigr)
\circ
\bigl(\operatorname{MulSemiringAction.toRingHom} G R(h)\bigr).
$$

The proof is by extensionality and the multiplicativity of the action, $(gh)\cdot x=g\cdot(h\cdot x)$.

## D4. `Reformulated.AutPerF.toRingHom_injective`

Assume $G$ is a group acting multiplicatively on $R$. For explicit $g:G$, the ring homomorphism

$$
\operatorname{MulSemiringAction.toRingHom} G R(g)
$$

is injective. The proof uses `MulAction.injective g`.

## D5. `Reformulated.AutPerF.Tilt.mulSemiringAction`

Assume the unit assumption `[Fact ¬IsUnit (p : R)]`. There is an instance of `MulSemiringAction G (Tilt p R)`. For $g:G$ and $x:\mathrm{Tilt}_p(R)$,

$$
g\cdot x=\operatorname{Tilt.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. The instance is built using D1 `actionOf`; `one_smul` follows from `Tilt.map_id` together with D2, and `mul_smul` from `Tilt.map_map` together with D3.

## D6. `Reformulated.AutPerF.Tilt.smul_def`

With the assumptions of D5, for explicit $g:G$ and $x:\mathrm{Tilt}_p(R)$,

$$
g\cdot x=\operatorname{Tilt.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D7. `Reformulated.AutPerF.Ainf.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]`. There is an instance of `MulSemiringAction G (Ainf p R)`, defined by

$$
g\cdot x=\operatorname{Ainf.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. It is built using D1 `actionOf`; `one_smul` uses `Ainf.map_id` and D2, and `mul_smul` uses `Ainf.map_map` and D3.

## D8. `Reformulated.AutPerF.Ainf.smul_def`

With the assumptions of D7, for explicit $g:G$ and $x:\mathrm{Ainf}_p(R)$,

$$
g\cdot x=\operatorname{Ainf.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D9. `Reformulated.AutPerF.AinfInv.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]`. There is an instance of `MulSemiringAction G (AinfInv p R)`, defined by

$$
g\cdot x=\operatorname{AinfInv.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. It is built using D1 `actionOf`; `one_smul` uses `AinfInv.map_id` and D2, and `mul_smul` uses `AinfInv.map_map` and D3.

## D10. `Reformulated.AutPerF.AinfInv.smul_def`

With the assumptions of D9, for explicit $g:G$ and $x:\mathrm{AinfInv}_p(R)$,

$$
g\cdot x=\operatorname{AinfInv.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D11. `Reformulated.AutPerF.BdRPlus.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `MulSemiringAction G (BdRPlus p R)`, defined by

$$
g\cdot x=\operatorname{BdRPlus.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. It is built using D1 `actionOf`; `one_smul` uses `BdRPlus.map_id` and D2, and `mul_smul` uses `BdRPlus.map_map` and D3.

## D12. `Reformulated.AutPerF.BdRPlus.smul_def`

With the assumptions of D11, for explicit $g:G$ and $x:\mathrm{BdRPlus}_p(R)$,

$$
g\cdot x=\operatorname{BdRPlus.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D13. `Reformulated.AutPerF.Acris.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `MulSemiringAction G (Acris p R)`, defined by

$$
g\cdot x=\operatorname{Acris.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. It is built using D1 `actionOf`; `one_smul` uses `Acris.map_id` and D2, and `mul_smul` uses `Acris.map_map` and D3.

## D14. `Reformulated.AutPerF.Acris.smul_def`

With the assumptions of D13, for explicit $g:G$ and $x:\mathrm{Acris}_p(R)$,

$$
g\cdot x=\operatorname{Acris.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D15. `Reformulated.AutPerF.BcrisPlus.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `MulSemiringAction G (BcrisPlus p R)`, defined by

$$
g\cdot x=\operatorname{BcrisPlus.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. It is built using D1 `actionOf`; `one_smul` uses `BcrisPlus.map_id` and D2, and `mul_smul` uses `BcrisPlus.map_map` and D3.

## D16. `Reformulated.AutPerF.BcrisPlus.smul_def`

With the assumptions of D15, for explicit $g:G$ and $x:\mathrm{BcrisPlus}_p(R)$,

$$
g\cdot x=\operatorname{BcrisPlus.map}_p(f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D17. `Reformulated.AutPerF.Bcris.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `MulSemiringAction G (Bcris p R)`, defined by

$$
g\cdot x=\operatorname{Bcris.map}_p(f_g)(\text{injectivity of }f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$ and the injectivity proof is D4. The instance is built using D1 `actionOf`. The `one_smul` law uses `Bcris.map_congr` with the identity map and D2, followed by `Bcris.map_id`. The `mul_smul` law uses D3, the composition of the injectivity proofs, `Bcris.map_map`, and `Bcris.map_congr`.

## D18. `Reformulated.AutPerF.Bcris.smul_def`

With the assumptions of D17, for explicit $g:G$ and $x:\mathrm{Bcris}_p(R)$,

$$
g\cdot x=\operatorname{Bcris.map}_p(f_g)(\text{injectivity of }f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D19. `Reformulated.AutPerF.Bst.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `MulSemiringAction G (Bst p R)`, defined by

$$
g\cdot x=\operatorname{Bst.map}_p(f_g)(\text{injectivity of }f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$ and the injectivity proof is D4. The instance is built using D1 `actionOf`; `one_smul` uses `Bst.map_congr` with the identity map, D2, and `Bst.map_id`; `mul_smul` uses D3, `Bst.map_map`, and `Bst.map_congr`.

## D20. `Reformulated.AutPerF.Bst.smul_def`

With the assumptions of D19, for explicit $g:G$ and $x:\mathrm{Bst}_p(R)$,

$$
g\cdot x=\operatorname{Bst.map}_p(f_g)(\text{injectivity of }f_g)(x),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. This holds by definition.

## D21. `Reformulated.AutPerF.BdR.mulSemiringAction`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `MulSemiringAction G (BdR p R)`, defined by

$$
g\cdot x=\operatorname{BdR.map}_p(e_g)(x),
$$

where $e_g=\operatorname{MulSemiringAction.toRingEquiv} G R(g)$. The instance is built using D1 `actionOf`. The `one_smul` law uses the identity $e_1=\operatorname{RingEquiv.refl} R$. The `mul_smul` law uses the identity $e_{gh}=e_h\circ e_g$ (equivalently the `trans` equality in the source) and `BdR.map_map`.

## D22. `Reformulated.AutPerF.BdR.smul_def`

With the assumptions of D21, for explicit $g:G$ and $x:\mathrm{BdR}_p(R)$,

$$
g\cdot x=\operatorname{BdR.map}_p(e_g)(x),
$$

where $e_g=\operatorname{MulSemiringAction.toRingEquiv} G R(g)$. This holds by definition.

## D23. `Reformulated.AutPerF.tateModule.smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `SMul G (tateModule p R)`. For explicit $g:G$ and $\eta:\mathrm{tateModule}_p(R)$,

$$
g\cdot \eta=\operatorname{tateModule.map}_p(f_g)(\eta),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$.

## D24. `Reformulated.AutPerF.PFlat.smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance of `SMul G (PFlat p R)`. For explicit $g:G$ and $\varpi:\mathrm{PFlat}_p(R)$,

$$
g\cdot \varpi=\operatorname{PFlat.map}_p(f_g)(\varpi),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$.

## D25. `Reformulated.AutPerF.tateModule.coe_smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $\eta:\mathrm{tateModule}_p(R)$, if $\eta$ is regarded as an element of $\mathrm{Tilt}_p(R)$, then

$$
(g\cdot \eta)_1=g\cdot \eta_1,
$$

where the action on the right is the `Tilt` action from D5. This holds by definition.

## D26. `Reformulated.AutPerF.PFlat.coe_smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $\varpi:\mathrm{PFlat}_p(R)$,

$$
(g\cdot \varpi)_1=g\cdot \varpi_1,
$$

where the action on the right is the `Tilt` action from D5. This holds by definition.

## D27. `Reformulated.AutPerF.Tilt.untilt_smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Tilt}_p(R)$,

$$
\operatorname{PreTilt.untilt}(g\cdot x)=g\cdot \operatorname{PreTilt.untilt}(x),
$$

where the action on the right is the given action on $R$. The proof is `Tilt.untilt_map`.

## D28. `Reformulated.AutPerF.Ainf.smul_teich`

This declaration omits the adic-completeness assumption. Assume only `[Fact ¬IsUnit (p : R)]`. For explicit $g:G$ and $x:\mathrm{Tilt}_p(R)$,

$$
g\cdot \operatorname{Ainf.teich}_p(x)
=
\operatorname{Ainf.teich}_p(g\cdot x),
$$

where the left action is the `Ainf` action from D7 and the right action is the `Tilt` action from D5. The proof is `Ainf.map_teich`.

## D29. `Reformulated.AutPerF.Ainf.theta_smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Ainf}_p(R)$,

$$
\operatorname{Ainf.theta}_p(g\cdot x)
=
g\cdot \operatorname{Ainf.theta}_p(x),
$$

where the action on the right is the given action on $R$. The proof is `Ainf.theta_map`.

## D30. `Reformulated.AutPerF.BdRPlus.theta_smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{BdRPlus}_p(R)$,

$$
\operatorname{BdRPlus.theta}_p(g\cdot x)
=
\operatorname{awayMap}_p(f_g)\bigl(\operatorname{BdRPlus.theta}_p(x)\bigr),
$$

where $f_g=\operatorname{MulSemiringAction.toRingHom} G R(g)$. The proof is `BdRPlus.theta_map`.

## D31. `Reformulated.AutPerF.AinfInv.smul_algebraMap`

This declaration omits the adic-completeness assumption. Assume only `[Fact ¬IsUnit (p : R)]`. For explicit $g:G$ and $x:\mathrm{Ainf}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{Ainf}\to\mathrm{AinfInv}}(x)
=
\operatorname{algebraMap}_{\mathrm{Ainf}\to\mathrm{AinfInv}}(g\cdot x),
$$

where the left action is D9 and the right action is D7. The proof is `AinfInv.map_algebraMap`.

## D32. `Reformulated.AutPerF.BdRPlus.smul_algebraMap`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{AinfInv}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{AinfInv}\to\mathrm{BdRPlus}}(x)
=
\operatorname{algebraMap}_{\mathrm{AinfInv}\to\mathrm{BdRPlus}}(g\cdot x).
$$

The proof is `BdRPlus.map_algebraMap`.

## D33. `Reformulated.AutPerF.BdRPlus.smul_algebraMap_ainf`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Ainf}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{Ainf}\to\mathrm{BdRPlus}}(x)
=
\operatorname{algebraMap}_{\mathrm{Ainf}\to\mathrm{BdRPlus}}(g\cdot x).
$$

The proof is `BdRPlus.map_algebraMap_ainf`.

## D34. `Reformulated.AutPerF.BdR.smul_algebraMap`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{BdRPlus}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{BdRPlus}\to\mathrm{BdR}}(x)
=
\operatorname{algebraMap}_{\mathrm{BdRPlus}\to\mathrm{BdR}}(g\cdot x).
$$

The proof is `BdR.map_algebraMap`, using the ring equivalence $e_g=\operatorname{MulSemiringAction.toRingEquiv} G R(g)$.

## D35. `Reformulated.AutPerF.Acris.smul_algebraMap`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Ainf}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{Ainf}\to\mathrm{Acris}}(x)
=
\operatorname{algebraMap}_{\mathrm{Ainf}\to\mathrm{Acris}}(g\cdot x).
$$

The proof is `Acris.map_algebraMap`.

## D36. `Reformulated.AutPerF.BcrisPlus.smul_algebraMap`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Acris}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{Acris}\to\mathrm{BcrisPlus}}(x)
=
\operatorname{algebraMap}_{\mathrm{Acris}\to\mathrm{BcrisPlus}}(g\cdot x).
$$

The proof is `BcrisPlus.map_algebraMap`.

## D37. `Reformulated.AutPerF.Bcris.smul_algebraMap`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{BcrisPlus}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{BcrisPlus}\to\mathrm{Bcris}}(x)
=
\operatorname{algebraMap}_{\mathrm{BcrisPlus}\to\mathrm{Bcris}}(g\cdot x).
$$

The proof is `Bcris.map_algebraMap`, applied with the injectivity proof D4 for $f_g$.

## D38. `Reformulated.AutPerF.Bcris.smul_algebraMap_acris`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Acris}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{Acris}\to\mathrm{Bcris}}(x)
=
\operatorname{algebraMap}_{\mathrm{Acris}\to\mathrm{Bcris}}(g\cdot x).
$$

The proof is `Bcris.map_algebraMap_acris`, applied with the injectivity proof D4 for $f_g$.

## D39. `Reformulated.AutPerF.Bst.smul_algebraMap`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Bcris}_p(R)$,

$$
g\cdot \operatorname{algebraMap}_{\mathrm{Bcris}\to\mathrm{Bst}}(x)
=
\operatorname{algebraMap}_{\mathrm{Bcris}\to\mathrm{Bst}}(g\cdot x).
$$

The proof is `Bst.map_algebraMap`, applied with the injectivity proof D4 for $f_g$.

## D40. `Reformulated.AutPerF.smulCommClass_of_fixed`

Let $K,B$ be types with commutative ring structures, let $B$ be a $K$-algebra, and let $G$ be the ambient group acting multiplicatively on $B$. Suppose

$$
h:\forall g:G\ \forall a:K,\quad
g\cdot \operatorname{algebraMap}_{K\to B}(a)
=
\operatorname{algebraMap}_{K\to B}(a).
$$

Then there is an instance

$$
\operatorname{SMulCommClass} G K B,
$$

i.e. the action of $G$ on $B$ commutes with the $K$-scalar action:
$g\cdot(a\cdot x)=a\cdot(g\cdot x)$.
The proof rewrites both scalar actions using `Algebra.smul_def`, applies `smul_mul'`, and uses the fixedness hypothesis $h$. This declaration does not involve $p,R$ or adic completeness.

## D41. `Reformulated.AutPerF.instSMulCommClassPadicIntAinf`

This declaration omits the adic-completeness assumption. Assume `[Fact ¬IsUnit (p : R)]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Z_p\ (\mathrm{Ainf}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `Ainf.map_algebraMap`: every $g:G$ fixes every element in the image of $\mathbb Z_p\to \mathrm{Ainf}_p(R)$.

## D42. `Reformulated.AutPerF.instSMulCommClassPadicIntAcris`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Z_p\ (\mathrm{Acris}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `Acris.map_algebraMap_padicInt`.

## D43. `Reformulated.AutPerF.instSMulCommClassPadicBdRPlus`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Q_p\ (\mathrm{BdRPlus}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `BdRPlus.map_algebraMap_padic`.

## D44. `Reformulated.AutPerF.instSMulCommClassPadicBdR`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Q_p\ (\mathrm{BdR}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `BdR.map_algebraMap_padic`.

## D45. `Reformulated.AutPerF.instSMulCommClassPadicBcrisPlus`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Q_p\ (\mathrm{BcrisPlus}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `BcrisPlus.map_algebraMap_padic`.

## D46. `Reformulated.AutPerF.instSMulCommClassPadicBcris`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Q_p\ (\mathrm{Bcris}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `Bcris.map_algebraMap_padic`, using the injectivity proof D4 for $f_g$.

## D47. `Reformulated.AutPerF.instSMulCommClassPadicBst`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. There is an instance

$$
\operatorname{SMulCommClass} G\ \mathbb Q_p\ (\mathrm{Bst}_p(R)).
$$

It is obtained by applying D40 to the fixedness identity `Bst.map_algebraMap_padic`, using the injectivity proof D4 for $f_g$.

## D48. `Reformulated.AutPerF.Ainf.smul_frob`

This declaration omits the adic-completeness assumption. Assume only `[Fact ¬IsUnit (p : R)]`. For explicit $g:G$ and $x:\mathrm{Ainf}_p(R)$,

$$
g\cdot \operatorname{Ainf.frob}_p(x)
=
\operatorname{Ainf.frob}_p(g\cdot x).
$$

The proof is `Ainf.map_frob`.

## D49. `Reformulated.AutPerF.Acris.smul_frob`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Acris}_p(R)$,

$$
g\cdot \operatorname{Acris.frob}_p(x)
=
\operatorname{Acris.frob}_p(g\cdot x).
$$

The proof is `Acris.map_frob`.

## D50. `Reformulated.AutPerF.BcrisPlus.smul_frob`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{BcrisPlus}_p(R)$,

$$
g\cdot \operatorname{BcrisPlus.frob}_p(x)
=
\operatorname{BcrisPlus.frob}_p(g\cdot x).
$$

The proof is `BcrisPlus.map_frob`.

## D51. `Reformulated.AutPerF.Bcris.smul_frob`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Bcris}_p(R)$,

$$
g\cdot \operatorname{Bcris.frob}_p(x)
=
\operatorname{Bcris.frob}_p(g\cdot x).
$$

The proof is `Bcris.map_frob`, applied with the injectivity proof D4 for $f_g$.

## D52. `Reformulated.AutPerF.Bst.smul_frob`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Bst}_p(R)$,

$$
g\cdot \operatorname{Bst.frob}_p(x)
=
\operatorname{Bst.frob}_p(g\cdot x).
$$

The proof is `Bst.map_frob`, applied with the injectivity proof D4 for $f_g$.

## D53. `Reformulated.AutPerF.Bst.monodromy_smul`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $x:\mathrm{Bst}_p(R)$,

$$
\operatorname{Bst.monodromy}_p(g\cdot x)
=
g\cdot \operatorname{Bst.monodromy}_p(x).
$$

The proof is `Bst.monodromy_map`, applied with the injectivity proof D4 for $f_g$.

## D54. `Reformulated.AutPerF.BdRPlus.smul_mem_fil`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$, implicit $n:\mathbb N$, implicit $x:\mathrm{BdRPlus}_p(R)$, and explicit hypothesis

$$
x\in \operatorname{BdRPlus.fil}_p(R,n),
$$

the conclusion is

$$
g\cdot x\in \operatorname{BdRPlus.fil}_p(R,n).
$$

The proof is `BdRPlus.map_mem_fil`.

## D55. `Reformulated.AutPerF.BdR.smul_mem_fil`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$, implicit $i:\mathbb Z$, implicit $x:\mathrm{BdR}_p(R)$, and explicit hypothesis

$$
x\in \operatorname{BdR.fil}_p(R,i),
$$

the conclusion is

$$
g\cdot x\in \operatorname{BdR.fil}_p(R,i).
$$

The proof is `BdR.map_mem_fil`, using the ring equivalence $e_g=\operatorname{MulSemiringAction.toRingEquiv} G R(g)$.

## D56. `Reformulated.AutPerF.Acris.smul_logTeich`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $\eta:\mathrm{tateModule}_p(R)$,

$$
g\cdot \operatorname{Acris.logTeich}(\eta)
=
\operatorname{Acris.logTeich}(g\cdot \eta),
$$

where the action on $\eta$ is D23. The proof is `Acris.map_logTeich`.

## D57. `Reformulated.AutPerF.Bcris.smul_logTeich`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $\eta:\mathrm{tateModule}_p(R)$,

$$
g\cdot \operatorname{Bcris.logTeich}(\eta)
=
\operatorname{Bcris.logTeich}(g\cdot \eta).
$$

The proof is `Bcris.map_logTeich`, applied with the injectivity proof D4 for $f_g$.

## D58. `Reformulated.AutPerF.Bst.smul_logFlat`

Assume `[Fact ¬IsUnit (p : R)]` and `[IsAdicComplete (span{p}) R]`. For explicit $g:G$ and $\varpi:\mathrm{PFlat}_p(R)$,

$$
g\cdot \operatorname{Bst.logFlat}(\varpi)
=
\operatorname{Bst.logFlat}(g\cdot \varpi),
$$

where the action on $\varpi$ is D24. The proof is `Bst.map_logFlat`, applied with the injectivity proof D4 for $f_g$.
