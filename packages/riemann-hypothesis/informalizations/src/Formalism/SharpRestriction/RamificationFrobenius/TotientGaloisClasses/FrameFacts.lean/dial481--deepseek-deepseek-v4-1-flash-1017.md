---
module: "src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/FrameFacts.lean"
declarations: ["Formalism.HC.Frame.natCard_MA", "Formalism.HC.Frame.card_MA", "Formalism.HC.Frame.card_GG", "Formalism.HC.Frame.index_Psi", "Formalism.HC.Frame.natCard_Psi", "Formalism.HC.Frame.cc_notMem_Psi", "Formalism.HC.Frame.iod_notMem_Psi", "Formalism.HC.Frame.sg_mem_Psi", "Formalism.HC.Frame.cc_mul_cc", "Formalism.HC.Frame.cc_ne_one", "Formalism.HC.Frame.sg_mul_sg", "Formalism.HC.Frame.sg_ne_one", "Formalism.HC.Frame.iod_ne_one", "Formalism.HC.Frame.cc_mul_iod", "Formalism.HC.Frame.orderOf_cc", "Formalism.HC.Frame.hostGroup", "Formalism.HC.Frame.iota_injective", "Formalism.HC.Frame.iotaInv_mul", "Formalism.HC.Frame.iotaInv_one", "Formalism.HC.Frame.iotaInv_inv", "Formalism.HC.Frame.iotaInv_pow", "Formalism.HC.Frame.iota_neg", "Formalism.HC.Frame.iota_nsmul", "Formalism.HC.Frame.iotaInv_eq_zero_iff", "Formalism.HC.Frame.orderOf_iota", "Formalism.HC.Frame.addOrderOf_iotaInv", "Formalism.HC.Frame.tau1_injective", "Formalism.HC.Frame.doubling_injective", "Formalism.HC.Frame.tau1_mem_Psi", "Formalism.HC.Frame.doubling_mem_character_set", "Formalism.HC.Frame.ramifiedTau1_ne_ramifiedTau2", "Formalism.HC.Frame.mem_Psi_iff_tau", "Formalism.HC.Frame.placeOf_mem_Psi", "Formalism.HC.Frame.placeOf_of_mem", "Formalism.HC.Frame.placeOf_of_notMem", "Formalism.HC.Frame.placeOf_snd", "Formalism.HC.Frame.hH_apply", "Formalism.HC.Frame.hH_iota", "Formalism.HC.Frame.hH_surj", "Formalism.HC.Frame.two_pow_dvd_ord", "Formalism.HC.Frame.two_pow_le_ord", "Formalism.HC.Frame.addOrderOf_dvd_ord", "Formalism.HC.Frame.orderOf_dvd_ord", "Formalism.HC.Frame.ord_nsmul", "Formalism.HC.Frame.n0_pos", "Formalism.HC.Frame.cyclic_order_dvd_exponent", "Formalism.HC.Frame.exponent_eq_index_mul_cyclic_order", "Formalism.HC.Frame.o_pos", "Formalism.HC.Frame.natCard_cyclic_subgroup", "Formalism.HC.Frame.index_A0_eq_o", "Formalism.HC.Frame.eq_zero_of_mem_cyclic_of_projection", "Formalism.HC.Frame.injOn_projection_cyclic_subgroup", "Formalism.HC.Frame.addOrderOf_h_dvd", "Formalism.HC.Frame.orderOf_hH_dvd", "Formalism.HC.Frame.orderOf_hH_iota", "Formalism.HC.Frame.addOrderOf_projection_of_mem_cyclic", "Formalism.HC.Frame.orderOf_H_dvd", "Formalism.HC.Frame.addOrderOf_h_dvd_two_pow", "Formalism.HC.Frame.cyclic_order_dvd_two_pow", "Formalism.HC.Frame.cyclic_order_le_two_pow", "Formalism.HC.Frame.cyclic_order_le_exponent", "Formalism.HC.Frame.ord_le_o_mul_two_pow", "Formalism.HC.Frame.exists_cyclic_order_eq_two_pow", "Formalism.HC.Frame.o_nsmul_of_h_eq_zero", "Formalism.HC.Frame.index_nsmul_mem_cyclic_subgroup", "Formalism.HC.Frame.addOrderOf_dvd_o_mul", "Formalism.HC.Frame.dig_zero", "Formalism.HC.Frame.dig_add", "Formalism.HC.Frame.digit_mem_cyclic_subgroup", "Formalism.HC.Frame.dig_eq_dig_iff", "Formalism.HC.Frame.dig_inj", "Formalism.HC.Frame.mem_cusp_forms_iff_automorphic_compact", "Formalism.HC.Frame.zsmul_generator_eq_zero_iff", "Formalism.HC.Frame.fst_sq", "Formalism.HC.Frame.cc_mem_zpowers_iff", "Formalism.HC.Frame.TwoGroup.orderOf_eq", "Formalism.HC.Frame.TwoGroup.addOrderOf_eq", "Formalism.HC.Frame.TwoGroup.even_orderOf", "Formalism.HC.Frame.TwoGroup.orderOf_le_iff", "Formalism.HC.Frame.TwoGroup.orderOf_GG", "Formalism.HC.Frame.TwoGroup.cc_mem_zpowers_iff", "Formalism.HC.Frame.even_orderOf_of_hH_ne_one", "Formalism.HC.Frame.hostOrders_of_le", "Formalism.HC.Frame.hostOrders_hH", "Formalism.HC.Frame.hostOrdersFrob", "Formalism.HC.Frame.twHom", "Formalism.HC.Frame.twHom_eq_one_iff", "Formalism.HC.Frame.chC_ne_one", "Formalism.HC.Frame.orderOf_of_fst_eq_conjugation", "Formalism.HC.Frame.hostOrbits'", "Formalism.HC.Frame.hostOrbits", "Formalism.HC.Frame.hostOrbitsPlaces", "Formalism.HC.Frame.hostOrbitCount", "Formalism.HC.Frame.hostOrbitCountSg", "Formalism.HC.Frame.InTranslate", "Formalism.HC.Frame.dig_eq_zsmul", "Formalism.HC.Frame.thick_key", "Formalism.HC.Frame.thick_part_one", "Formalism.HC.Frame.thick_part_two", "Formalism.HC.Frame.hostThickOrbit", "Formalism.HC.Frame.hostThickOrbitH"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b90c2f58451e0b6081a9b8ef1215dcaa05eeadc654c7e4dd245708aed91bb292", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 110, "undecided": 8, "verified": 101, "wrong": 1}
---

# Setting

This is a noncomputable section in the namespace `Formalism.HC.Frame`. Throughout, $\varphi$ denotes a fixed object of type `Formalism.HC.Frame.Frame`. All types appearing below lie in `Type`; no additional universes occur. The imported notation is in force: $\varphi.A$ is the additive index type, $\varphi.MA$ is its multiplicative copy, $\varphi.GG=G_0\times \varphi.MA$ with $G_0=\mathbb Z^\times\times \mathbb Z^\times$, and $\varphi.\mathrm{Psi}$ is the subgroup of $\varphi.GG$ on which the second $\mathbb Z^\times$-coordinate is $1$. For $g:\varphi.GG$ write $g=((q,d),a)$ with $q,d\in\mathbb Z^\times$ and $a\in\varphi.MA$. Also $c_0=(-1,-1)$, $\varphi.cc=(c_0,1)$, $\varphi.sg=((-1,1),1)$, and $\varphi.iod=((1,-1),1)$. The maps $\varphi.chD$, $\varphi.chQ$, $\varphi.chC$, $\varphi.placeOf$, $\varphi.tau1$, $\varphi.tau2$, $\varphi.iota$, $\varphi.iotaInv$, $\varphi.h$, $\varphi.hH$, $\varphi.a0$, $\varphi.A0$, $\varphi.n0$, $\varphi.o$, and $\varphi.dig$ are the imported frame constructions. We use $\operatorname{Nat.card}$, $\operatorname{Fintype.card}$, $\operatorname{orderOf}$, and $\operatorname{addOrderOf}$ for cardinalities and orders.

## D1. `Formalism.HC.Frame.natCard_MA`

For every frame $\varphi$,

$$
\operatorname{Nat.card}(\varphi.MA)=\varphi.ord.
$$

Proof: $\varphi.MA$ is the multiplicative copy of $\varphi.A$, and $\varphi.A$ is identified with $\operatorname{Fin}(\varphi.ord)$, whose cardinality is $\varphi.ord$.

## D2. `Formalism.HC.Frame.card_MA`

For every frame $\varphi$,

$$
\operatorname{Fintype.card}(\varphi.MA)=\varphi.ord.
$$

Proof: rewrite finite cardinality as `Nat.card` and apply D1.

## D3. `Formalism.HC.Frame.card_GG`

Assume a finite-type instance on $\varphi.GG$. Then

$$
\operatorname{Fintype.card}(\varphi.GG)=4\varphi.ord.
$$

Proof: first compute $\operatorname{Nat.card}(\varphi.GG)=4\varphi.ord$ using the product cardinality formula, $\operatorname{Nat.card}(\mathbb Z^\times)=2$, and D1; then rewrite `Fintype.card` as `Nat.card`.

## D4. `Formalism.HC.Frame.chD_apply`

For $g=((q,d),a):\varphi.GG$,

$$
\varphi.chD(g)=d.
$$

Proof: immediate from the definition of `chD` as the second projection from $G_0$.

## D5. `Formalism.HC.Frame.chQ_apply`

For $g=((q,d),a):\varphi.GG$,

$$
\varphi.chQ(g)=q.
$$

Proof: immediate from the definition of `chQ` as the first projection from $G_0$.

## D6. `Formalism.HC.Frame.chC_apply`

For $g=((q,d),a):\varphi.GG$,

$$
(\varphi.chC(g):\mathbb C)=\bigl((d:\mathbb Z):\mathbb C\bigr).
$$

Proof: immediate from the definition of `chC` as the complex embedding of `chD`.

## D7. `Formalism.HC.Frame.index_Psi`

The subgroup index satisfies

$$
\varphi.\mathrm{Psi}.\mathrm{index}=2.
$$

Proof: `chD` is surjective because every $u:\mathbb Z^\times$ is the image of $((1,u),1)$. Hence the index of its kernel is the cardinality of $\mathbb Z^\times$, which is $2$.

## D8. `Formalism.HC.Frame.natCard_Psi`

$$
\operatorname{Nat.card}(\varphi.\mathrm{Psi})=2\varphi.ord.
$$

Proof: use the subgroup identity $\operatorname{card}(\mathrm{Psi})\cdot \mathrm{index}(\mathrm{Psi})=\operatorname{card}(\varphi.GG)$, D7, and the auxiliary computation $\operatorname{Nat.card}(\varphi.GG)=4\varphi.ord$.

## D9. `Formalism.HC.Frame.cc_notMem_Psi`

$$
\varphi.cc\notin\varphi.\mathrm{Psi}.
$$

Proof: $\varphi.cc$ has second $\mathbb Z^\times$-coordinate $-1$, whereas membership in $\varphi.\mathrm{Psi}$ means that coordinate is $1$. Use $(-1:\mathbb Z^\times)\ne1$.

## D10. `Formalism.HC.Frame.iod_notMem_Psi`

$$
\varphi.iod\notin\varphi.\mathrm{Psi}.
$$

Proof: $\varphi.iod$ also has second $\mathbb Z^\times$-coordinate $-1$, so the argument of D9 applies.

## D11. `Formalism.HC.Frame.sg_mem_Psi`

$$
\varphi.sg\in\varphi.\mathrm{Psi}.
$$

Proof: $\varphi.sg$ has second $\mathbb Z^\times$-coordinate $1$.

## D12. `Formalism.HC.Frame.cc_mul_cc`

$$
\varphi.cc\cdot\varphi.cc=1.
$$

Proof: both coordinates of $c_0=(-1,-1)$ square to $1$, and the $\varphi.MA$-coordinate is trivial.

## D13. `Formalism.HC.Frame.cc_ne_one`

$$
\varphi.cc\ne1.
$$

Proof: if $\varphi.cc=1$, then it would belong to $\varphi.\mathrm{Psi}$, contradicting D9.

## D14. `Formalism.HC.Frame.sg_mul_sg`

$$
\varphi.sg\cdot\varphi.sg=1.
$$

Proof: compute in $G_0\times\varphi.MA$; both $(-1,1)$ and $1$ square to $1$, and the $\varphi.MA$-coordinate is trivial.

## D15. `Formalism.HC.Frame.sg_ne_one`

$$
\varphi.sg\ne1.
$$

Proof: the first $\mathbb Z^\times$-coordinate of $\varphi.sg$ is $-1$, not $1$.

## D16. `Formalism.HC.Frame.iod_ne_one`

$$
\varphi.iod\ne1.
$$

Proof: the second $\mathbb Z^\times$-coordinate of $\varphi.iod$ is $-1$, not $1$.

## D17. `Formalism.HC.Frame.cc_mul_iod`

$$
\varphi.cc\cdot\varphi.iod=\varphi.sg.
$$

Proof: in $G_0$, $(-1,-1)\cdot(1,-1)=(-1,1)$, and the $\varphi.MA$-coordinate is trivial.

## D18. `Formalism.HC.Frame.orderOf_cc`

$$
\operatorname{orderOf}(\varphi.cc)=2.
$$

Proof: D12 gives $\varphi.cc^2=1$, and D13 gives $\varphi.cc\ne1$; apply the criterion for order two.

## D19. `Formalism.HC.Frame.hostGroup`

The following conjunction holds:

$$
\operatorname{Nat.card}(\varphi.GG)=4\varphi.ord,
$$

$$
\varphi.\mathrm{Psi}.\mathrm{index}=2,
$$

$$
\varphi.cc\notin\varphi.\mathrm{Psi},
$$

$$
\varphi.sg\in\varphi.\mathrm{Psi},
$$

$$
\operatorname{orderOf}(\varphi.cc)=2.
$$

Proof: assemble the auxiliary cardinality computation for $\varphi.GG$, D7, D9, D11, and D18.

## D20. `Formalism.HC.Frame.iota_injective`

The map $\varphi.iota:\varphi.A\to\varphi.MA$ is injective.
Proof: $\varphi.iota$ is the multiplicative-of-add map, whose injectivity is standard.

## D21. `Formalism.HC.Frame.iotaInv_mul`

For all $a,b:\varphi.MA$,

$$
\varphi.iotaInv(ab)=\varphi.iotaInv(a)+\varphi.iotaInv(b).
$$

Proof: immediate from the definition of `iotaInv` as the additive coordinate map.

## D22. `Formalism.HC.Frame.iotaInv_one`

$$
\varphi.iotaInv(1)=0.
$$

Proof: immediate from the definition.

## D23. `Formalism.HC.Frame.iotaInv_inv`

For every $a:\varphi.MA$,

$$
\varphi.iotaInv(a^{-1})=-\varphi.iotaInv(a).
$$

Proof: immediate from the definition.

## D24. `Formalism.HC.Frame.iotaInv_pow`

For every $a:\varphi.MA$ and $i:\mathbb N$,

$$
\varphi.iotaInv(a^i)=i\bullet\varphi.iotaInv(a).
$$

Proof: immediate from the definition.

## D25. `Formalism.HC.Frame.iota_neg`

For every $t:\varphi.A$,

$$
\varphi.iota(-t)=(\varphi.iota(t))^{-1}.
$$

Proof: immediate from the definition.

## D26. `Formalism.HC.Frame.iota_nsmul`

For every $i:\mathbb N$ and $t:\varphi.A$,

$$
\varphi.iota(i\bullet t)=(\varphi.iota(t))^i.
$$

Proof: immediate from the definition.

## D27. `Formalism.HC.Frame.iotaInv_eq_zero_iff`

For every $a:\varphi.MA$,

$$
\varphi.iotaInv(a)=0\iff a=1.
$$

Proof: this is the standard zero criterion for the multiplicative-to-additive equivalence.

## D28. `Formalism.HC.Frame.orderOf_iota`

For every $t:\varphi.A$,

$$
\operatorname{orderOf}(\varphi.iota(t))=\operatorname{addOrderOf}(t).
$$

Proof: use the standard equality between order in the multiplicative copy and additive order.

## D29. `Formalism.HC.Frame.addOrderOf_iotaInv`

For every $a:\varphi.MA$,

$$
\operatorname{addOrderOf}(\varphi.iotaInv(a))=\operatorname{orderOf}(a).
$$

Proof: apply the previous order identity to the additive element associated with $a$, and use symmetry.

## D30. `Formalism.HC.Frame.tau1_injective`

The map $\varphi.tau1:\varphi.A\to\varphi.GG$ is injective.
Proof: equality of `tau1` values gives equality of their $\varphi.MA$-coordinates; D20 then gives equality of the inputs.

## D31. `Formalism.HC.Frame.doubling_injective`

The map $\varphi.tau2:\varphi.A\to\varphi.GG$ is injective.
Proof: the same argument as D30, comparing the $\varphi.MA$-coordinate and using D20.

## D32. `Formalism.HC.Frame.tau1_mem_Psi`

For every $t:\varphi.A$,

$$
\varphi.tau1(t)\in\varphi.\mathrm{Psi}.
$$

Proof: the second $\mathbb Z^\times$-coordinate of $\varphi.tau1(t)$ is $1$.

## D33. `Formalism.HC.Frame.doubling_mem_character_set`

For every $t:\varphi.A$,

$$
\varphi.tau2(t)\in\varphi.\mathrm{Psi}.
$$

Proof: the second $\mathbb Z^\times$-coordinate of $\varphi.tau2(t)$ is $1$.

## D34. `Formalism.HC.Frame.ramifiedTau1_ne_ramifiedTau2`

For all $t,t':\varphi.A$,

$$
\varphi.tau1(t)\ne\varphi.tau2(t').
$$

Proof: equality would force the first $G_0$-coordinate $(1,1)$ to equal $(-1,1)$, hence $(-1:\mathbb Z^\times)=1$, a contradiction.

## D35. `Formalism.HC.Frame.mem_Psi_iff_tau`

For every $g:\varphi.GG$,

$$
g\in\varphi.\mathrm{Psi}
\iff
\bigl(\exists t:\varphi.A,\ g=\varphi.tau1(t)\bigr)
\ \lor\
\bigl(\exists t:\varphi.A,\ g=\varphi.tau2(t)\bigr).
$$

Proof: membership in $\varphi.\mathrm{Psi}$ means the second $\mathbb Z^\times$-coordinate is $1$. The first $\mathbb Z^\times$-coordinate is either $1$ or $-1$; in the first case $g$ is a `tau1`, and in the second a `tau2`. The reverse implication uses D32 and D33.

## D36. `Formalism.HC.Frame.placeOf_mem_Psi`

For every $g:\varphi.GG$,

$$
\varphi.placeOf(g)\in\varphi.\mathrm{Psi}.
$$

Proof: if the second $\mathbb Z^\times$-coordinate of $g$ is $1$, then `placeOf` fixes $g$, which lies in $\varphi.\mathrm{Psi}$. Otherwise that coordinate is $-1$, and multiplying by $\varphi.cc$ changes it to $1$; the membership criterion gives the result.

## D37. `Formalism.HC.Frame.placeOf_of_mem`

For $g:\varphi.GG$, if $g\in\varphi.\mathrm{Psi}$, then

$$
\varphi.placeOf(g)=g.
$$

Proof: under the hypothesis, the defining condition of `placeOf` is true.

## D38. `Formalism.HC.Frame.placeOf_of_notMem`

For $g:\varphi.GG$, if $g\notin\varphi.\mathrm{Psi}$, then

$$
\varphi.placeOf(g)=\varphi.cc\cdot g.
$$

Proof: the defining condition of `placeOf` is false under the hypothesis.

## D39. `Formalism.HC.Frame.placeOf_snd`

For every $g:\varphi.GG$,

$$
(\varphi.placeOf(g))_{MA}=g_{MA}.
$$

Equivalently, the $\varphi.MA$-coordinate of `placeOf(g)` equals that of $g$.
Proof: in the first case `placeOf(g)=g`; in the second case `placeOf(g)=cc·g`, and `cc` has trivial $\varphi.MA$-coordinate.

## D40. `Formalism.HC.Frame.hH_apply`

For every $a:\varphi.MA$,

$$
\varphi.hH(a)=\operatorname{toMul}\bigl(\varphi.h(\varphi.iotaInv(a))\bigr).
$$

Proof: immediate from the definition of `hH`.

## D41. `Formalism.HC.Frame.hH_iota`

For every $t:\varphi.A$,

$$
\varphi.hH(\varphi.iota(t))=\operatorname{toMul}(\varphi.h(t)).
$$

Proof: immediate from the definition of `hH` and $\varphi.iotaInv(\varphi.iota(t))=t$.

## D42. `Formalism.HC.Frame.hH_surj`

The homomorphism $\varphi.hH:\varphi.MA\to HGrp(\varphi.e)$ is surjective.
Proof: given $y$, use surjectivity of $\varphi.h$ on the additive copy to find $t:\varphi.A$ with $\varphi.h(t)=\operatorname{ofMul}(y)$. Then $\varphi.iota(t)$ maps to $y$.

## D43. `Formalism.HC.Frame.two_pow_dvd_ord`

$$
2^{\varphi.e}\mid\varphi.ord.
$$

Proof: by the cardinality-divisibility lemma applied to the surjection $\varphi.hH$, the cardinality of $HGrp(\varphi.e)$ divides the cardinality of $\varphi.MA$. Use $\operatorname{Nat.card}(HGrp(e))=2^e$ and D1.

## D44. `Formalism.HC.Frame.two_pow_le_ord`

$$
2^{\varphi.e}\le\varphi.ord.
$$

Proof: apply the natural-number divisibility-to-inequality lemma to D43 and positivity of $\varphi.ord$.

## D45. `Formalism.HC.Frame.addOrderOf_dvd_ord`

For every $t:\varphi.A$,

$$
\operatorname{addOrderOf}(t)\mid\varphi.ord.
$$

Proof: use the standard divisibility of an element order by the cardinality, together with $\operatorname{Nat.card}(\varphi.A)=\varphi.ord$.

## D46. `Formalism.HC.Frame.orderOf_dvd_ord`

For every $a:\varphi.MA$,

$$
\operatorname{orderOf}(a)\mid\varphi.ord.
$$

Proof: use the standard divisibility of an element order by the cardinality, together with D1.

## D47. `Formalism.HC.Frame.ord_nsmul`

For every $t:\varphi.A$,

$$
\varphi.ord\bullet t=0.
$$

Proof: D45 gives $\operatorname{addOrderOf}(t)\mid\varphi.ord$; rewrite divisibility as the vanishing of the corresponding natural multiple.

## D48. `Formalism.HC.Frame.n0_pos`

$$
0<\varphi.n0.
$$

Proof: $\varphi.n0=\operatorname{addOrderOf}(\varphi.a0)$, and an additive order is positive.

## D49. `Formalism.HC.Frame.cyclic_order_dvd_exponent`

$$
\varphi.n0\mid\varphi.ord.
$$

Proof: apply D45 to $\varphi.a0$.

## D50. `Formalism.HC.Frame.exponent_eq_index_mul_cyclic_order`

$$
\varphi.ord=\varphi.o\cdot\varphi.n0.
$$

Proof: $\varphi.o=\varphi.ord/\varphi.n0$; since D49 says $\varphi.n0\mid\varphi.ord$, use the division-multiplication cancellation law.

## D51. `Formalism.HC.Frame.o_pos`

$$
0<\varphi.o.
$$

Proof: $\varphi.o=\varphi.ord/\varphi.n0$, the numerator is positive, the denominator divides it, and $\varphi.n0>0$ by D48.

## D52. `Formalism.HC.Frame.natCard_cyclic_subgroup`

$$
\operatorname{Nat.card}(\varphi.A0)=\varphi.n0.
$$

Proof: $\varphi.A0$ is the cyclic subgroup generated by $\varphi.a0$; use the standard cardinality of integer multiples.

## D53. `Formalism.HC.Frame.index_A0_eq_o`

$$
\varphi.A0.\mathrm{index}=\varphi.o.
$$

Proof: use the subgroup identity $\operatorname{card}(\varphi.A0)\cdot \mathrm{index}(\varphi.A0)=\operatorname{card}(\varphi.A)$, D52, $\operatorname{Nat.card}(\varphi.A)=\varphi.ord$, and D50; cancel the positive factor $\varphi.n0$.

## D54. `Formalism.HC.Frame.eq_zero_of_mem_cyclic_of_projection`

For $t:\varphi.A$, if $t\in\varphi.A0$ and $\varphi.h(t)=0$, then

$$
t=0.
$$

Proof: write $t=k\bullet\varphi.a0$ using membership in the cyclic subgroup, then apply the frame axiom saying that a multiple of $a0$ with zero image under $h$ is zero.

## D55. `Formalism.HC.Frame.injOn_projection_cyclic_subgroup`

The map $\varphi.h$ is injective on the subset $\varphi.A0$.
Proof: if $x,y\in\varphi.A0$ and $\varphi.h(x)=\varphi.h(y)$, then $x-y\in\varphi.A0$ and $\varphi.h(x-y)=0$; D54 gives $x-y=0$.

## D56. `Formalism.HC.Frame.addOrderOf_h_dvd`

For every $t:\varphi.A$,

$$
\operatorname{addOrderOf}(\varphi.h(t))\mid\operatorname{addOrderOf}(t).
$$

Proof: apply the standard order-divisibility lemma to the additive homomorphism $\varphi.h$.

## D57. `Formalism.HC.Frame.orderOf_hH_dvd`

For every $a:\varphi.MA$,

$$
\operatorname{orderOf}(\varphi.hH(a))\mid\operatorname{orderOf}(a).
$$

Proof: apply the standard order-divisibility lemma to the monoid homomorphism $\varphi.hH$.

## D58. `Formalism.HC.Frame.orderOf_hH_iota`

For every $t:\varphi.A$,

$$
\operatorname{orderOf}(\varphi.hH(\varphi.iota(t)))
=
\operatorname{addOrderOf}(\varphi.h(t)).
$$

Proof: rewrite $\varphi.hH(\varphi.iota(t))$ using D41, then use the standard equality between multiplicative order and additive order.

## D59. `Formalism.HC.Frame.addOrderOf_projection_of_mem_cyclic`

For $t:\varphi.A$, if $t\in\varphi.A0$, then

$$
\operatorname{addOrderOf}(\varphi.h(t))
=
\operatorname{addOrderOf}(t).
$$

Proof: one divisibility is D56. For the reverse, show that $\operatorname{addOrderOf}(\varphi.h(t))\bullet t$ is zero: it lies in $\varphi.A0$, and its image under $h$ is zero by the definition of order; then apply D54.

## D60. `Formalism.HC.Frame.orderOf_H_dvd`

For every $x:HGrp(\varphi.e)$,

$$
\operatorname{orderOf}(x)\mid 2^{\varphi.e}.
$$

Proof: use the standard divisibility of an element order by the cardinality, and $\operatorname{Nat.card}(HGrp(e))=2^e$.

## D61. `Formalism.HC.Frame.addOrderOf_h_dvd_two_pow`

For every $t:\varphi.A$,

$$
\operatorname{addOrderOf}(\varphi.h(t))\mid 2^{\varphi.e}.
$$

Proof: rewrite $\operatorname{addOrderOf}(\varphi.h(t))$ as $\operatorname{orderOf}(\varphi.hH(\varphi.iota(t)))$ using D58, then apply D60.

## D62. `Formalism.HC.Frame.cyclic_order_dvd_two_pow`

$$
\varphi.n0\mid 2^{\varphi.e}.
$$

Proof: apply D61 to $a0$, after rewriting $\operatorname{addOrderOf}(\varphi.h(a0))$ as $\operatorname{addOrderOf}(a0)$ using D59, since $a0\in\varphi.A0$.

## D63. `Formalism.HC.Frame.cyclic_order_le_two_pow`

$$
\varphi.n0\le 2^{\varphi.e}.
$$

Proof: apply the divisibility-to-inequality lemma to D62 and positivity of $2^{\varphi.e}$.

## D64. `Formalism.HC.Frame.cyclic_order_le_exponent`

$$
\varphi.n0\le\varphi.ord.
$$

Proof: apply the divisibility-to-inequality lemma to D49 and positivity of $\varphi.ord$.

## D65. `Formalism.HC.Frame.ord_le_o_mul_two_pow`

$$
\varphi.ord\le\varphi.o\cdot 2^{\varphi.e}.
$$

Proof: rewrite $\varphi.ord=\varphi.o\cdot\varphi.n0$ using D50 and apply D63.

## D66. `Formalism.HC.Frame.exists_cyclic_order_eq_two_pow`

There exists $j:\mathbb N$ with $j\le\varphi.e$ and

$$
\varphi.n0=2^j.
$$

Proof: D62 says $\varphi.n0\mid 2^{\varphi.e}$; apply the characterization of divisors of a prime power with prime $2$.

## D67. `Formalism.HC.Frame.o_nsmul_of_h_eq_zero`

For $t:\varphi.A$, if $\varphi.h(t)=0$, then

$$
\varphi.o\bullet t=0.
$$

Proof: first show $\varphi.o\bullet t\in\varphi.A0$ using the quotient description of the index of $\varphi.A0$ and D53. Its image under $h$ is zero, so D54 applies.

## D68. `Formalism.HC.Frame.index_nsmul_mem_cyclic_subgroup`

For every $t:\varphi.A$,

$$
\varphi.o\bullet t\in\varphi.A0.
$$

Proof: this is the auxiliary fact used in D67, obtained from $\varphi.A0.\mathrm{index}=\varphi.o$ and the fact that the index annihilates the quotient.

## D69. `Formalism.HC.Frame.addOrderOf_dvd_o_mul`

For every $t:\varphi.A$,

$$
\operatorname{addOrderOf}(t)
\mid
\varphi.o\cdot\operatorname{addOrderOf}(\varphi.h(t)).
$$

Proof: it suffices to show $(\varphi.o\cdot\operatorname{addOrderOf}(\varphi.h(t)))\bullet t=0$. Rewrite as $\varphi.o\bullet(\operatorname{addOrderOf}(\varphi.h(t))\bullet t)$, and apply D67 to $\operatorname{addOrderOf}(\varphi.h(t))\bullet t$.

## D70. `Formalism.HC.Frame.dig_zero`

$$
\varphi.dig(0)=0.
$$

Proof: $\varphi.dig(0)=0\bullet\varphi.a0=0$.

## D71. `Formalism.HC.Frame.dig_add`

For all $s,s':\mathbb N$,

$$
\varphi.dig(s+s')=\varphi.dig(s)+\varphi.dig(s').
$$

Proof: use the additive scalar identity for the generator $\varphi.a0$.

## D72. `Formalism.HC.Frame.digit_mem_cyclic_subgroup`

For every $s:\mathbb N$,

$$
\varphi.dig(s)\in\varphi.A0.
$$

Proof: $\varphi.dig(s)=s\bullet\varphi.a0$, and the cyclic subgroup is closed under natural multiples.

## D73. `Formalism.HC.Frame.dig_eq_dig_iff`

For all $s,s':\mathbb N$,

$$
\varphi.dig(s)=\varphi.dig(s')
\iff
s\equiv s'\pmod{\varphi.n0}.
$$

Proof: use the standard equality criterion for natural multiples of an element of additive order $\varphi.n0$.

## D74. `Formalism.HC.Frame.dig_injOn`

The map $\varphi.dig$ is injective on the set of natural numbers less than $\varphi.n0$.
Proof: if $s,s'<\varphi.n0$ and $\varphi.dig(s)=\varphi.dig(s')$, D73 gives congruence modulo $\varphi.n0$; reducing both sides modulo $\varphi.n0$ yields $s=s'$.

## D75. `Formalism.HC.Frame.dig_inj`

For $s,s':\mathbb N$, if $s<\varphi.n0$, $s'<\varphi.n0$, and $\varphi.dig(s)=\varphi.dig(s')$, then $s=s'$.
Proof: apply D74 to the two membership facts in the set of naturals less than $\varphi.n0$.

## D76. `Formalism.HC.Frame.mem_cusp_forms_iff_automorphic_compact`

For every $t:\varphi.A$,

$$
t\in\varphi.A0
\iff
\exists s<\varphi.n0,\quad t=\varphi.dig(s).
$$

Proof: if $t\in\varphi.A0$, write $t=k\bullet a0$ with $k:\mathbb Z$, reduce $k$ modulo $\varphi.n0$ to a natural number $s<\varphi.n0$, and use the modular scalar identity. Conversely, D72 gives $\varphi.dig(s)\in\varphi.A0$.

## D77. `Formalism.HC.Frame.zsmul_generator_eq_zero_iff`

For every $k:\mathbb Z$,

$$
k\bullet\varphi.a0=0
\iff
(\varphi.n0:\mathbb Z)\mid k.
$$

Proof: this is the standard integer-multiple criterion for the additive order of $\varphi.a0$.

## D78. `Formalism.HC.Frame.fst_sq`

For every $g:\varphi.GG$,

$$
(g_{G_0})^2=1.
$$

Equivalently, the $G_0$-coordinate of $g$ squares to the identity.
Proof: $G_0=\mathbb Z^\times\times\mathbb Z^\times$, and each unit squares to $1$.

## D79. `Formalism.HC.Frame.cc_mem_zpowers_iff`

For every $g:\varphi.GG$,

$$
\varphi.cc\in\operatorname{zpowers}(g)
\iff
g_{G_0}=c_0
\ \land\
\operatorname{Odd}(\operatorname{orderOf}(g_{MA})).
$$

Proof: in $G_0$ every element has exponent $2$, so powers are $1$ for even exponents and the element itself for odd exponents. If $\varphi.cc=g^k$, then the first coordinate forces $k$ odd and $g_{G_0}=c_0$, while the second coordinate gives $g_{MA}^k=1$, hence $\operatorname{orderOf}(g_{MA})\mid k$, so that order is odd. Conversely, if $g_{G_0}=c_0$ and $\operatorname{orderOf}(g_{MA})$ is odd, taking $k=\operatorname{orderOf}(g_{MA})$ gives $g^k=\varphi.cc$.

## D80. `Formalism.HC.Frame.TwoGroup.orderOf_eq`

Assume $\varphi$ satisfies the predicate `TwoGroup`. For every $a:\varphi.MA$, there exists $i:\mathbb N$ such that

$$
\operatorname{orderOf}(a)=2^i.
$$

Proof: write $\varphi.ord=2^j$. D46 gives $\operatorname{orderOf}(a)\mid\varphi.ord$, so $\operatorname{orderOf}(a)\mid 2^j$; apply the divisor description of prime powers.

## D81. `Formalism.HC.Frame.TwoGroup.addOrderOf_eq`

Assume `TwoGroup` for $\varphi$. For every $t:\varphi.A$, there exists $i:\mathbb N$ such that

$$
\operatorname{addOrderOf}(t)=2^i.
$$

Proof: D45 gives $\operatorname{addOrderOf}(t)\mid\varphi.ord$, and $\varphi.ord$ is a power of $2$; apply the divisor description of prime powers.

## D82. `Formalism.HC.Frame.TwoGroup.even_orderOf`

Assume `TwoGroup` for $\varphi$. For $a:\varphi.MA$, if $a\ne1$, then

$$
\operatorname{Even}(\operatorname{orderOf}(a)).
$$

Proof: D80 writes $\operatorname{orderOf}(a)=2^i$. If $i=0$, then $\operatorname{orderOf}(a)=1$, so $a=1$, contradiction. Hence $i>0$, and $2^i$ is even.

## D83. `Formalism.HC.Frame.TwoGroup.orderOf_le_iff`

Assume `TwoGroup` for $\varphi$. For $a:\varphi.MA$ and $j:\mathbb N$,

$$
\operatorname{orderOf}(a)\le 2^j
\iff
a^{2^j}=1.
$$

Proof: D80 writes $\operatorname{orderOf}(a)=2^i$. The inequality is equivalent to $2^i\mid 2^j$, which is equivalent to $a^{2^j}=1$ by the standard order-divisibility criterion; use monotonicity of powers of $2$.

## D84. `Formalism.HC.Frame.TwoGroup.orderOf_GG`

Assume `TwoGroup` for $\varphi$. For every $g:\varphi.GG$, there exists $i:\mathbb N$ such that

$$
\operatorname{orderOf}(g)=2^i.
$$

Proof: write $\varphi.ord=2^j$. Since $\operatorname{orderOf}(g)\mid\operatorname{Nat.card}(\varphi.GG)=4\varphi.ord=2^{j+2}$, apply the divisor description of prime powers.

## D85. `Formalism.HC.Frame.TwoGroup.cc_mem_zpowers_iff`

Assume `TwoGroup` for $\varphi$. For every $g:\varphi.GG$,

$$
\varphi.cc\in\operatorname{zpowers}(g)
\iff
g=\varphi.cc.
$$

Proof: use D79. If $\varphi.cc\in\operatorname{zpowers}(g)$, then $g_{G_0}=c_0$ and $\operatorname{orderOf}(g_{MA})$ is odd. By D80, $\operatorname{orderOf}(g_{MA})=2^i$; being odd forces $i=0$, so $\operatorname{orderOf}(g_{MA})=1$, hence $g_{MA}=1$. Therefore $g=\varphi.cc$. The reverse implication is immediate.

## D86. `Formalism.HC.Frame.even_orderOf_of_hH_ne_one`

For $a:\varphi.MA$, if $\varphi.hH(a)\ne1$, then

$$
\operatorname{Even}(\operatorname{orderOf}(a)).
$$

Proof: D60 and the divisor description of prime powers give $\operatorname{orderOf}(\varphi.hH(a))=2^i$. If $i=0$, then $\varphi.hH(a)=1$, contradiction; hence $i>0$. D57 says $\operatorname{orderOf}(\varphi.hH(a))\mid\operatorname{orderOf}(a)$, so $2\mid\operatorname{orderOf}(a)$.

## D87. `Formalism.HC.Frame.hostOrders_of_le`

Let $a:\varphi.MA$, $j:\mathbb N$, $l:\mathbb Z$, and $u$ a unit of $\mathbb Z/2^{\varphi.e+2}\mathbb Z$. Assume

$$
u\equiv l\pmod{2^{\varphi.e+2}},
$$

$\varphi.hH(a)=\mathrm{hcl}(\varphi.e,u)$, and $\operatorname{orderOf}(a)\le2^j$. Then

$$
l\equiv1\pmod{2^{\varphi.e+2-j}}
\quad\text{or}\quad
l\equiv-1\pmod{2^{\varphi.e+2-j}}.
$$

Proof: D57 gives $\operatorname{orderOf}(\varphi.hH(a))\le\operatorname{orderOf}(a)$, so $\operatorname{orderOf}(\varphi.hH(a))\le2^j$. Rewrite $\varphi.hH(a)=\mathrm{hcl}(\varphi.e,u)$ and apply the imported theorem `Formalism.FrobeniusOrbits.hostOrders`.

## D88. `Formalism.HC.Frame.hostOrders_hH`

Let $a:\varphi.MA$, $j:\mathbb N$, $l:\mathbb Z$, and $u$ a unit of $\mathbb Z/2^{\varphi.e+2}\mathbb Z$. Assume

$$
u\equiv l\pmod{2^{\varphi.e+2}}
$$

and $\varphi.hH(a)=\mathrm{hcl}(\varphi.e,u)$. Then

$$
\operatorname{orderOf}(\varphi.hH(a))\le2^j
\iff
\left(
l\equiv1\pmod{2^{\varphi.e+2-j}}
\ \lor\
l\equiv-1\pmod{2^{\varphi.e+2-j}}
\right).
$$

Proof: rewrite $\varphi.hH(a)=\mathrm{hcl}(\varphi.e,u)$ and apply the imported `hostOrders` theorem.

## D89. `Formalism.HC.Frame.hostOrdersFrob`

For every $g:\varphi.GG$, the following conjunction holds:

$$
\operatorname{orderOf}(g_{MA})\mid\operatorname{orderOf}(g),
$$

$$
\operatorname{orderOf}(g)\mid2\cdot\operatorname{orderOf}(g_{MA}),
$$

and for every $j:\mathbb N$, $l:\mathbb Z$, and unit $u$ of $\mathbb Z/2^{\varphi.e+2}\mathbb Z$, if

$$
u\equiv l\pmod{2^{\varphi.e+2}},
$$

$\varphi.hH(g_{MA})=\mathrm{hcl}(\varphi.e,u)$, and $\operatorname{orderOf}(g)\le2^j$, then

$$
l\equiv1\pmod{2^{\varphi.e+2-j}}
\quad\text{or}\quad
l\equiv-1\pmod{2^{\varphi.e+2-j}}.
$$

Proof: D78 gives $\operatorname{orderOf}(g_{G_0})\mid2$. The product order formula says $\operatorname{orderOf}(g)=\operatorname{lcm}(\operatorname{orderOf}(g_{G_0}),\operatorname{orderOf}(g_{MA}))$. Hence $\operatorname{orderOf}(g_{MA})\mid\operatorname{orderOf}(g)$, and $\operatorname{orderOf}(g)\mid2\cdot\operatorname{orderOf}(g_{MA})$. For the last statement, use $\operatorname{orderOf}(g_{MA})\mid\operatorname{orderOf}(g)$, then D87 applied to $g_{MA}$.

## D90. `Formalism.HC.Frame.hostPartner`

Let $\tau:\varphi.GG$ with $\tau\in\varphi.\mathrm{Psi}$. Then the map

$$
g\longmapsto \varphi.cc\cdot g\cdot\tau
$$

is a bijection from the complement of $\varphi.\mathrm{Psi}$ in $\varphi.GG$ onto $\varphi.\mathrm{Psi}$.
Proof: an auxiliary fact says $\varphi.cc\cdot g\in\varphi.\mathrm{Psi}$ if and only if $g\notin\varphi.\mathrm{Psi}$. Since $\tau\in\varphi.\mathrm{Psi}$, multiplying by $\tau$ preserves $\varphi.\mathrm{Psi}$. Injectivity follows by cancellation. For surjectivity, given $y\in\varphi.\mathrm{Psi}$, take $\varphi.cc\cdot y\cdot\tau^{-1}$; the auxiliary fact shows it lies outside $\varphi.\mathrm{Psi}$, and direct computation sends it to $y$.

## D91. `Formalism.HC.Frame.twHom`

For a multiplicative character $\chi:\varphi.GG\to\mathbb C^\times$, the definition assigns a monoid homomorphism

$$
\varphi.\mathrm{twHom}(\chi):\varphi.GG\to\mathbb C
$$

given on $g$ by

$$
g\longmapsto (\varphi.chC(g):\mathbb C)\cdot \overline{\chi(g)},
$$

where $\overline{\chi(g)}$ is the complex conjugate of $\chi(g)$ viewed as a complex number. Equivalently, it is the pointwise product of the complex coercion of $\varphi.chC$ with the conjugate character of $\chi$.

## D92. `Formalism.HC.Frame.twHom_eq_one_iff`

For every $\chi:\varphi.GG\to\mathbb C^\times$,

$$
\varphi.\mathrm{twHom}(\chi)=1
\iff
\chi=\varphi.chC.
$$

Proof: if $\varphi.\mathrm{twHom}(\chi)=1$, evaluate at an arbitrary $g$. Then $\varphi.chC(g)\cdot\overline{\chi(g)}=1$. Since $\varphi.chC(g)$ is a real unit $\pm1$, it is fixed by conjugation, and conjugation gives $\chi(g)=\varphi.chC(g)$; hence the characters are equal. Conversely, if $\chi=\varphi.chC$, then $\varphi.chC(g)\cdot\overline{\varphi.chC(g)}=1$ because $\varphi.chC(g)=\pm1$.

## D93. `Formalism.HC.Frame.chC_ne_one`

$$
\varphi.chC\ne1.
$$

Proof: evaluate at $\varphi.iod$; the value of `chC` is $-1$ in $\mathbb C$, not $1$.

## D94. `Formalism.HC.Frame.hostCharSum`

The following two statements hold.

First, for every $\chi:\varphi.GG\to\mathbb C^\times$,

$$
\sum_{\substack{g\in\varphi.GG\\ g\notin\varphi.\mathrm{Psi}}}
\overline{\chi(g)}
=
\begin{cases}
2\varphi.ord, & \chi=1,\\
-2\varphi.ord, & \chi=\varphi.chC,\\
0, & \text{otherwise},
\end{cases}
$$

with the right-hand side regarded in $\mathbb C$.

Second, for every $g=((q,d),a):\varphi.GG$,

$$
4\cdot \mathbf 1_{q=1,\ d=-1}
=
(1-d_{\mathbb Z})(1+q_{\mathbb Z}),
$$

where $q_{\mathbb Z}$ and $d_{\mathbb Z}$ are the integer representatives of the units $q,d$, and $\mathbf 1$ is the integer indicator of the condition $q=1$ and $d=-1$.

Proof: for the first part, set $f(g)=\overline{\chi(g)}$. Split the full sum of $f$ into the sum over $\varphi.\mathrm{Psi}$ and its complement. Compare the sum over $\varphi.\mathrm{Psi}$ with minus the sum over the complement: the difference is the sum of $\varphi.\mathrm{twHom}(\chi)$, because `chC` is $1$ on $\varphi.\mathrm{Psi}$ and $-1$ outside. The total sums of $f$ and of $\varphi.\mathrm{twHom}(\chi)$ are given by the standard sum-of-characters formula: they are $4\varphi.ord$ at the trivial character and at $\varphi.chC$ respectively, and $0$ otherwise. Solving the two linear equations gives the displayed complement sum. For the second part, split into the four possible sign choices for $q$ and $d$, and simplify.

## D95. `Formalism.HC.Frame.pow_mul_mem_Psi_iff`

Let $g:\varphi.GG$ with $g\notin\varphi.\mathrm{Psi}$, let $\tau:\varphi.GG$ with $\tau\in\varphi.\mathrm{Psi}$, and let $i:\mathbb N$. Then

$$
g^i\tau\in\varphi.\mathrm{Psi}
\iff
\operatorname{Even}(i).
$$

Proof: membership in $\varphi.\mathrm{Psi}$ is the condition that the second $\mathbb Z^\times$-coordinate is $1$. Since $g\notin\varphi.\mathrm{Psi}$, that coordinate of $g$ is $-1$; since $\tau\in\varphi.\mathrm{Psi}$, that coordinate of $\tau$ is $1$. Thus the coordinate of $g^i\tau$ is $(-1)^i$, which equals $1$ exactly when $i$ is even.

## D96. `Formalism.HC.Frame.orderOf_of_fst_eq_conjugation`

For $g:\varphi.GG$, if $g_{G_0}=c_0$, then

$$
\operatorname{orderOf}(g)=\operatorname{lcm}\bigl(2,\operatorname{orderOf}(g_{MA})\bigr).
$$

Proof: first show $\operatorname{orderOf}(c_0)=2$ in $G_0$, using $c_0^2=1$ and $c_0\ne1$. Then use the product order formula for $G_0\times\varphi.MA$.

## D97. `Formalism.HC.Frame.hostOrbits'`

Let $g:\varphi.GG$ and assume

$$
g_{G_0}=c_0
\quad\text{or}\quad
g_{G_0}=(1,-1).
$$

Then:
1. for every $\tau\in\varphi.\mathrm{Psi}$ and every $i:\mathbb N$,

$$
g^i\tau\in\varphi.\mathrm{Psi}
\iff
\operatorname{Even}(i);
$$

2. if $g_{G_0}=c_0$ and $\operatorname{Even}(\operatorname{orderOf}(g_{MA}))$, then

$$
\operatorname{orderOf}(g)=\operatorname{orderOf}(g_{MA}).
$$

Proof: the first part is D95, since the assumed form of $g_{G_0}$ implies $g\notin\varphi.\mathrm{Psi}$. For the second part, D96 gives $\operatorname{orderOf}(g)=\operatorname{lcm}(2,\operatorname{orderOf}(g_{MA}))$; if $\operatorname{orderOf}(g_{MA})$ is even, this lcm equals $\operatorname{orderOf}(g_{MA})$.

## D98. `Formalism.HC.Frame.hostOrbits`

Assume `TwoGroup` for $\varphi$. Let $g:\varphi.GG$ and assume

$$
g_{G_0}=c_0
\quad\text{or}\quad
g_{G_0}=(1,-1).
$$

Then:
1. for every $\tau\in\varphi.\mathrm{Psi}$ and every $i:\mathbb N$,

$$
g^i\tau\in\varphi.\mathrm{Psi}
\iff
\operatorname{Even}(i);
$$

2. if $g_{G_0}=c_0$ and $g_{MA}\ne1$, then

$$
\operatorname{Even}(\operatorname{orderOf}(g_{MA}))
\quad\text{and}\quad
\operatorname{orderOf}(g)=\operatorname{orderOf}(g_{MA}).
$$

Proof: the first part is again D95. For the second, D82 (the two-group property) gives evenness of $\operatorname{orderOf}(g_{MA})$ from $g_{MA}\ne1$; then apply D97.

## D99. `Formalism.HC.Frame.hostOrbitsPlaces`

Let $g:\varphi.GG$ and assume

$$
g_{G_0}=c_0
\quad\text{or}\quad
g_{G_0}=(1,-1).
$$

Let $\tau\in\varphi.\mathrm{Psi}$ and $i:\mathbb N$. Then:

$$
\bigl(\varphi.placeOf(g^i\tau)\bigr)_{MA}=g_{MA}^i\tau_{MA},
$$

if $g_{G_0}=c_0$ then

$$
\bigl(\varphi.placeOf(g^i\tau)\bigr)_{G_0}=\tau_{G_0},
$$

and if $g_{G_0}=(1,-1)$ then

$$
\bigl(\varphi.placeOf(g^i\tau)\bigr)_{G_0}
=
\bigl(\text{if }\operatorname{Even}(i)\text{ then }1\text{ else }\varphi.sg_{G_0}\bigr)\cdot\tau_{G_0}.
$$

Proof: the $\varphi.MA$-coordinate formula is D39. For the $G_0$-coordinate formulas, use D95 to decide whether $g^i\tau\in\varphi.\mathrm{Psi}$. If it is in $\varphi.\mathrm{Psi}$, then `placeOf` is the identity; if not, `placeOf` multiplies by $\varphi.cc$. Then compute the sign using the parity of $i$, with the auxiliary fact that powers of $c_0$ and of $(1,-1)$ alternate between the identity and the element itself.

## D100. `Formalism.HC.Frame.hostOrbitCount`

Let $g:\varphi.GG$ with $g_{G_0}=c_0$, and let $\tau\in\varphi.\mathrm{Psi}$. Then

$$
\operatorname{ncard}\{\varphi.placeOf(g^i\tau)\mid i:\mathbb N\}
=
\operatorname{orderOf}(g_{MA}).
$$

Proof: by D99, in the case $g_{G_0}=c_0$ the point $\varphi.placeOf(g^i\tau)$ is $(\tau_{G_0},g_{MA}^i\tau_{MA})$. Thus the range is the image under the injective map $y\mapsto(\tau_{G_0},y\tau_{MA})$ of the range of $i\mapsto g_{MA}^i$. The cardinality of the latter range is $\operatorname{orderOf}(g_{MA})$.

## D101. `Formalism.HC.Frame.orbEmb`

For $\tau:\varphi.GG$ and $x=(s,a)$ with $s:\mathbb Z^\times$ and $a:\varphi.MA$, the definition is

$$
\varphi.orbEmb(\tau)(x)
=
\bigl((\text{if }s=1\text{ then }(1,1)\text{ else }(-1,1))\cdot\tau_{G_0},
\ a\cdot\tau_{MA}\bigr),
$$

an element of $\varphi.GG$.

## D102. `Formalism.HC.Frame.orbEmb_injective`

For every $\tau:\varphi.GG$, the map $\varphi.orbEmb(\tau)$ is injective.
Proof: if two values agree, comparing $\varphi.MA$-coordinates gives equality of the $a$-parts. Comparing $G_0$-coordinates and cancelling $\tau_{G_0}$ gives

$$
(\text{if }s=1\text{ then }(1,1)\text{ else }(-1,1))
=
(\text{if }s'=1\text{ then }(1,1)\text{ else }(-1,1)).
$$

Since $s,s'\in\mathbb Z^\times$ are each $1$ or $-1$, and $(-1,1)\ne(1,1)$, this forces $s=s'$.

## D103. `Formalism.HC.Frame.hostOrbitCountSg`

Let $g:\varphi.GG$ with $g_{G_0}=(1,-1)$, and let $\tau\in\varphi.\mathrm{Psi}$. Then

$$
\operatorname{orderOf}(g)
=
\operatorname{lcm}\bigl(2,\operatorname{orderOf}(g_{MA})\bigr)
$$

and

$$
\operatorname{ncard}\{\varphi.placeOf(g^i\tau)\mid i:\mathbb N\}
=
\operatorname{orderOf}(g).
$$

Proof: the $G_0$-coordinate of $g$ is $(1,-1)$, whose order in $G_0$ is $2$; the product order formula gives the displayed lcm. For the orbit count, D99 identifies $\varphi.placeOf(g^i\tau)$ with $\varphi.orbEmb(\tau)(((-1),g_{MA})^i)$. By D102, `orbEmb` is injective, so the cardinality equals the order of $((-1),g_{MA})$, which is $\operatorname{lcm}(\operatorname{orderOf}(-1),\operatorname{orderOf}(g_{MA}))=\operatorname{lcm}(2,\operatorname{orderOf}(g_{MA}))$. This equals $\operatorname{orderOf}(g)$ by the first part.

## D104. `Formalism.HC.Frame.InTranslate`

For $T:\operatorname{Finset}\mathbb N$ and $u_0,x:\varphi.A$, the predicate $\varphi.\mathrm{InTranslate}(T,u_0,x)$ is defined by

$$
\exists s\in T,\quad x=\varphi.dig(s)+u_0.
$$

## D105. `Formalism.HC.Frame.dig_eq_zsmul`

For every $s:\mathbb N$,

$$
\varphi.dig(s)=(s:\mathbb Z)\bullet\varphi.a0.
$$

Proof: this is the symmetry of the natural-cast scalar action.

## D106. `Formalism.HC.Frame.thick_key`

Let $L:\mathbb N$, $T:\operatorname{Finset}\mathbb N$, and assume

$$
\forall s\in T,\quad 4Ls<\varphi.n0
$$

and $\mathrm{NoRel}(T,L)$. Let $u_0,t,x:\varphi.A$, assume

$$
4L<\operatorname{addOrderOf}(x),
$$

let $i_0,a,b,c:\mathbb Z$, and assume

$$
a\in[i_0,i_0+L),\quad c\in[i_0,i_0+L),\quad a<b,\quad b<c,
$$

and

$$
\varphi.\mathrm{InTranslate}(T,u_0,t+a\bullet x),
$$

$$
\varphi.\mathrm{InTranslate}(T,u_0,t+b\bullet x),
$$

$$
\varphi.\mathrm{InTranslate}(T,u_0,t+c\bullet x).
$$

Then a contradiction follows.
Proof: choose $s_1,s_2,s_3\in T$ witnessing the three translate statements. Subtracting pairs of equations gives

$$
(b-a)\bullet x=(s_2-s_1)\bullet a0,\quad
(c-a)\bullet x=(s_3-s_1)\bullet a0,\quad
(c-b)\bullet x=(s_3-s_2)\bullet a0.
$$

If two of the $s_i$ are equal, then a nonzero small multiple of $x$ is zero, contradicting $\operatorname{addOrderOf}(x)>4L$. Hence $s_1,s_2,s_3$ are distinct. Combining the equations gives a relation

$$
\bigl((c-a)(s_2-s_1)-(b-a)(s_3-s_1)\bigr)\bullet a0=0.
$$

By D77, $\varphi.n0$ divides the integer coefficient. The bounds from the hypothesis on $T$ and from the interval give that the absolute value of that coefficient is strictly less than $\varphi.n0$; hence the coefficient is zero. This contradicts $\mathrm{NoRel}(T,L)$.

## D107. `Formalism.HC.Frame.thick_part_one`

Let $L:\mathbb N$, $T:\operatorname{Finset}\mathbb N$, and assume

$$
\forall s\in T,\quad 4Ls<\varphi.n0
$$

and $\mathrm{NoRel}(T,L)$. Let $u_0,t,x:\varphi.A$, assume $4L<\operatorname{addOrderOf}(x)$, and let $i_0:\mathbb Z$. Then

$$
\left|
\left\{\,i\in[i_0,i_0+L)
\ \middle|\
\varphi.\mathrm{InTranslate}(T,u_0,t+i\bullet x)
\,\right\}
\right|
\le2.
$$

Proof: suppose the displayed set has at least three elements. Then the finite-set three-element lemma gives three distinct indices $p,q,r$ in the interval satisfying the translate condition. Ordering them as $a<b<c$, D106 gives a contradiction.

## D108. `Formalism.HC.Frame.thick_part_two`

Let $L:\mathbb N$, $T:\operatorname{Finset}\mathbb N$, and assume

$$
\forall s\in T,\quad 4Ls<\varphi.n0.
$$

Let $u_0,t,x:\varphi.A$, assume

$$
\operatorname{addOrderOf}(\varphi.h(x))\le4L.
$$

Then

$$
\operatorname{ncard}
\left\{
y:\varphi.A
\ \middle|\
(\exists i:\mathbb Z,\ y=t+i\bullet x)
\ \land\
\varphi.\mathrm{InTranslate}(T,u_0,y)
\right\}
\le1.
$$

Proof: take two such points $t+i\bullet x$ and $t+j\bullet x$, with witnesses $s_1,s_2\in T$. Subtracting the two translate equations gives

$$
(j-i)\bullet x=(s_2-s_1)\bullet a0.
$$

Let $m=\operatorname{addOrderOf}(\varphi.h(x))$. Applying the projection $h$ and multiplying by $m$ shows that $m\bullet((s_2-s_1)\bullet a0)=0$; D54 then gives $\varphi.n0\mid m(s_2-s_1)$. The bounds $4Ls_i<\varphi.n0$ and $m\le4L$ show $|m(s_2-s_1)|<\varphi.n0$, so $s_1=s_2$, and hence the two points are equal.

## D109. `Formalism.HC.Frame.hostThickOrbit`

Let $L:\mathbb N$, $T:\operatorname{Finset}\mathbb N$, and assume

$$
\forall s\in T,\quad 4Ls<\varphi.n0
$$

and $\mathrm{NoRel}(T,L)$. For all $u_0,t,x:\varphi.A$, the following conjunction holds:

$$
4L<\operatorname{addOrderOf}(x)
\Rightarrow
\forall i_0:\mathbb Z,\ 
\left|
\left\{\,i\in[i_0,i_0+L)
\ \middle|\
\varphi.\mathrm{InTranslate}(T,u_0,t+i\bullet x)
\,\right\}
\right|\le2,
$$

and

$$
\operatorname{addOrderOf}(x)\le4L
\Rightarrow
\operatorname{ncard}
\left\{
y:\varphi.A
\ \middle|\
(\exists i:\mathbb Z,\ y=t+i\bullet x)
\land
\varphi.\mathrm{InTranslate}(T,u_0,y)
\right\}
\le1.
$$

Proof: the first implication is D107. For the second, D56 gives $\operatorname{addOrderOf}(\varphi.h(x))\mid\operatorname{addOrderOf}(x)$, so $\operatorname{addOrderOf}(\varphi.h(x))\le4L$; then apply D108.

## D110. `Formalism.HC.Frame.hostThickOrbitH`

Let $L:\mathbb N$, $T:\operatorname{Finset}\mathbb N$, and assume

$$
\forall s\in T,\quad 4Ls<\varphi.n0
$$

and $\mathrm{NoRel}(T,L)$. For all $u_0,t,x:\varphi.A$, the following conjunction holds:

$$
4L<\operatorname{addOrderOf}(\varphi.h(x))
\Rightarrow
\forall i_0:\mathbb Z,\ 
\left|
\left\{\,i\in[i_0,i_0+L)
\ \middle|\
\varphi.\mathrm{InTranslate}(T,u_0,t+i\bullet x)
\,\right\}
\right|\le2,
$$

and

$$
\operatorname{addOrderOf}(\varphi.h(x))\le4L
\Rightarrow
\operatorname{ncard}
\left\{
y:\varphi.A
\ \middle|\
(\exists i:\mathbb Z,\ y=t+i\bullet x)
\land
\varphi.\mathrm{InTranslate}(T,u_0,y)
\right\}
\le1.
$$

Proof: for the first implication, D56 gives $\operatorname{addOrderOf}(\varphi.h(x))\mid\operatorname{addOrderOf}(x)$, hence $4L<\operatorname{addOrderOf}(x)$; apply D107. The second implication is exactly D108.
