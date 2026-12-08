---
module: "src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ZsmulGeneratorEqZeroOfProjection.lean"
declarations: ["Formalism.HC.Idx", "Formalism.HC.instFintypeIdx", "Formalism.HC.instDecidableEqIdx", "Formalism.HC.Frame", "Formalism.HC.Frame.A", "Formalism.HC.Frame.instAddCommGroupA", "Formalism.HC.Frame.instDecidableEqA", "Formalism.HC.Frame.A.ofVal", "Formalism.HC.Frame.natCard_A", "Formalism.HC.Frame.ord_pos", "Formalism.HC.Frame.h", "Formalism.HC.Frame.h_surj", "Formalism.HC.Frame.a0", "Formalism.HC.Frame.A0", "Formalism.HC.Frame.zsmul_generator_eq_zero_of_image", "Formalism.HC.Frame.n0", "Formalism.HC.Frame.o", "Formalism.HC.Frame.dig", "Formalism.HC.Frame.dig_def", "Formalism.HC.Frame.ofNat", "Formalism.HC.Frame.MA", "Formalism.HC.Frame.GG", "Formalism.HC.Frame.hH", "Formalism.HC.Frame.iota", "Formalism.HC.Frame.iotaInv", "Formalism.HC.Frame.sg", "Formalism.HC.Frame.cc", "Formalism.HC.Frame.iod", "Formalism.HC.Frame.chD", "Formalism.HC.Frame.chQ", "Formalism.HC.Frame.Psi", "Formalism.HC.Frame.mem_Psi_iff", "Formalism.HC.Frame.placeOf", "Formalism.HC.Frame.tau1", "Formalism.HC.Frame.tau2", "Formalism.HC.Frame.TwoGroup", "Formalism.HC.Frame.iota_add", "Formalism.HC.Frame.iota_zero", "Formalism.HC.Frame.iotaInv_iota", "Formalism.HC.Frame.iota_iotaInv", "Formalism.HC.Frame.iota_bijective", "Formalism.HC.Frame.natCard_GG"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1afb361532184f2a86006da4e3cded65ff43822ede3cbbc2ce4c1689cd153205", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 52, "undecided": 10, "verified": 42, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.HC`, and it opens the namespace `Formalism.FrobeniusOrbits`. The reference declarations `Formalism.FrobeniusOrbits.HGrp`, `G0`, and `c0` are therefore available by their short names. No special notation is introduced.

All types introduced in this module lie in `Type`, not in a higher universe. The standard constructions `Additive` and `Multiplicative` are used to pass between additive and multiplicative notation. Inside the namespace `Formalism.HC.Frame`, a frame parameter $\varphi$ is in force. The frame parameter is explicit except for `Formalism.HC.Frame.A.val`, `Formalism.HC.Frame.A.val_lt`, `Formalism.HC.Frame.A.ofVal`, `Formalism.HC.Frame.A.val_ofVal`, `Formalism.HC.Frame.mem_Psi_iff`, and `Formalism.HC.Frame.placeOf`, where it is implicit.

---

## D1. `Formalism.HC.Idx`

For a natural number $n$, which is an explicit parameter, `Idx n` is the standard finite type whose elements are the natural numbers less than $n$. Equivalently, it has elements $0,1,\dots,n-1$. It is a type in `Type`.

---

## D2. `Formalism.HC.instFintypeIdx`

For every natural number $n$, there is a `Fintype` instance on `Idx n`, inherited from the standard finite type with $n$ elements. Its cardinality is $n$.

---

## D3. `Formalism.HC.instDecidableEqIdx`

For every natural number $n$, there is a `DecidableEq` instance on `Idx n`, inherited from the standard finite type with $n$ elements.

---

## D4. `Formalism.HC.Frame`

`Frame` is a structure in `Type`, with no parameters. Its fields, in order, are:

1. `e : ℕ`.
2. `ord : ℕ`.
3. `grp : AddCommGroup (Idx ord)`, an additive commutative group structure on `Idx ord`.
4. `h0`, an additive homomorphism from `Idx ord`, equipped with the additive group structure `grp`, to the additive group associated to the multiplicative group `HGrp e`. The additive group structure on the domain is the field `grp`.
5. `projection_surjective_field`, the assertion that `h0` is surjective.
6. `gen0 : Idx ord`, a chosen element.
7. `zsmul_generator_eq_zero_of_projection`, the assertion that, using the additive group structure `grp`, for every integer $k$, if
   

$$
h_0(k\cdot \mathrm{gen0})=0,
$$

   then
   

$$
k\cdot \mathrm{gen0}=0.
$$

   The scalar multiplication and zero are those of the additive group structure `grp`.

---

## D5. `Formalism.HC.Frame.A`

For a frame $\varphi$, which is an explicit parameter, $\varphi.A$ is defined to be the type `Idx φ.ord`, the standard finite type with $\varphi.\mathrm{ord}$ elements. It is a type in `Type`.

---

## D6. `Formalism.HC.Frame.instAddCommGroupA`

For every frame $\varphi$, there is an `AddCommGroup` instance on $\varphi.A$. It is exactly the additive commutative group structure stored in the frame field $\varphi.\mathrm{grp}$.

---

## D7. `Formalism.HC.Frame.instFintypeA`

For every frame $\varphi$, there is a `Fintype` instance on $\varphi.A$, inherited from the standard finite type with $\varphi.\mathrm{ord}$ elements. Its cardinality is $\varphi.\mathrm{ord}$.

---

## D8. `Formalism.HC.Frame.instDecidableEqA`

For every frame $\varphi$, there is a `DecidableEq` instance on $\varphi.A$, inherited from the standard finite type with $\varphi.\mathrm{ord}$ elements.

---

## D9. `Formalism.HC.Frame.A.val`

For a frame $\varphi$, which is an implicit parameter, and an element $t:\varphi.A$, which is an explicit parameter, `A.val t` is the natural number underlying $t$. Thus it is the value of $t$ viewed as a natural number less than $\varphi.\mathrm{ord}$.

---

## D10. `Formalism.HC.Frame.A.val_lt`

For a frame $\varphi$, which is implicit, and an element $t:\varphi.A$, which is explicit, the natural number $\operatorname{val}(t)$ satisfies

$$
\operatorname{val}(t) < \varphi.\mathrm{ord}.
$$

The proof is the standard fact that an element of the finite type with $\varphi.\mathrm{ord}$ elements has value less than $\varphi.\mathrm{ord}$.

---

## D11. `Formalism.HC.Frame.A.val_injective`

For a frame $\varphi$, which is explicit, the function

$$
\operatorname{val}:\varphi.A\to \mathbb N
$$

is injective. The proof takes two elements $s,t:\varphi.A$ with equal natural values and uses extensionality for finite-type elements to conclude $s=t$.

---

## D12. `Formalism.HC.Frame.A.ofVal`

For a frame $\varphi$, which is implicit, a natural number $u$, which is explicit, and a proof $h:u<\varphi.\mathrm{ord}$, which is explicit, `A.ofVal u h` is the element of $\varphi.A$ whose natural value is $u$.

---

## D13. `Formalism.HC.Frame.A.val_ofVal`

For a frame $\varphi$, which is implicit, a natural number $u$, which is explicit, and a proof $h:u<\varphi.\mathrm{ord}$, which is explicit, one has

$$
\operatorname{val}(\operatorname{ofVal}(u,h)) = u.
$$

The proof is definitional. This theorem is marked as a simplification lemma.

---

## D14. `Formalism.HC.Frame.card_A`

For a frame $\varphi$, which is explicit, the cardinality of the finite type $\varphi.A$ is

$$
\operatorname{Fintype.card}(\varphi.A)=\varphi.\mathrm{ord}.
$$

The proof uses the standard cardinality of the finite type with $\varphi.\mathrm{ord}$ elements.

---

## D15. `Formalism.HC.Frame.natCard_A`

For a frame $\varphi$, which is explicit, the natural cardinality of $\varphi.A$ is

$$
\operatorname{Nat.card}(\varphi.A)=\varphi.\mathrm{ord}.
$$

The proof rewrites natural cardinality of a finite type as its finite-type cardinality and then applies D14.

---

## D16. `Formalism.HC.Frame.ord_pos`

For a frame $\varphi$, which is explicit,

$$
0<\varphi.\mathrm{ord}.
$$

The proof applies the standard positivity fact for finite types to the zero element of the additive group $\varphi.A$. The zero element exists because $\varphi.A$ carries the additive commutative group structure from D6.

---

## D17. `Formalism.HC.Frame.h`

For a frame $\varphi$, which is explicit, $\varphi.h$ is the additive homomorphism

$$
\varphi.h:\varphi.A\to \operatorname{Additive}(\mathrm{HGrp}\,\varphi.e)
$$

given by the frame field $\varphi.h_0$. The domain uses the additive group structure on $\varphi.A$ from D6.

---

## D18. `Formalism.HC.Frame.h_surj`

For a frame $\varphi$, which is explicit, the additive homomorphism $\varphi.h$ is surjective. The proof is exactly the frame field `projection_surjective_field`.

---

## D19. `Formalism.HC.Frame.a0`

For a frame $\varphi$, which is explicit, $\varphi.a_0$ is the element of $\varphi.A$ given by the frame field $\varphi.\mathrm{gen0}$.

---

## D20. `Formalism.HC.Frame.A0`

For a frame $\varphi$, which is explicit, $\varphi.A_0$ is the additive subgroup of $\varphi.A$ generated by the integer multiples of $\varphi.a_0$, that is,

$$
\varphi.A_0 = \{\, k\cdot \varphi.a_0 \mid k\in\mathbb Z \,\}.
$$

The scalar multiplication is that of the additive group $\varphi.A$.

---

## D21. `Formalism.HC.Frame.zsmul_generator_eq_zero_of_image`

For a frame $\varphi$, which is explicit, an integer $k$, which is explicit, and a hypothesis

$$
h_k:\varphi.h(k\cdot \varphi.a_0)=0,
$$

the conclusion is

$$
k\cdot \varphi.a_0=0.
$$

The proof applies the frame field `zsmul_generator_eq_zero_of_projection` to $k$ and $h_k$, using the definitions $\varphi.h=\varphi.h_0$ and $\varphi.a_0=\varphi.\mathrm{gen0}$.

---

## D22. `Formalism.HC.Frame.n0`

For a frame $\varphi$, which is explicit, $\varphi.n_0$ is the additive order of the element $\varphi.a_0$ in the additive group $\varphi.A$:

$$
\varphi.n_0=\operatorname{addOrderOf}(\varphi.a_0).
$$

---

## D23. `Formalism.HC.Frame.o`

For a frame $\varphi$, which is explicit, $\varphi.o$ is the natural-number quotient

$$
\varphi.o=\varphi.\mathrm{ord}/\varphi.n_0.
$$

---

## D24. `Formalism.HC.Frame.dig`

For a frame $\varphi$, which is explicit, and a natural number $s$, which is explicit, $\varphi.\operatorname{dig}(s)$ is the element of $\varphi.A$ defined by

$$
\varphi.\operatorname{dig}(s)=s\cdot \varphi.a_0,
$$

where the scalar multiplication is natural-number scalar multiplication in the additive group $\varphi.A$.

---

## D25. `Formalism.HC.Frame.dig_def`

For a frame $\varphi$, which is explicit, and a natural number $s$, which is explicit,

$$
\varphi.\operatorname{dig}(s)=s\cdot \varphi.a_0.
$$

The proof is definitional.

---

## D26. `Formalism.HC.Frame.ofNat`

For a frame $\varphi$, which is explicit, and a natural number $u$, which is explicit, $\varphi.\operatorname{ofNat}(u)$ is the element of $\varphi.A$ obtained by reducing $u$ modulo $\varphi.\mathrm{ord}$ and viewing the residue as an element of the finite type $\varphi.A$. More precisely, it is `A.ofVal` applied to $u\bmod \varphi.\mathrm{ord}$, using the proof from `Nat.mod_lt` and the positivity $\varphi.\mathrm{ord}>0$ from D16.

---

## D27. `Formalism.HC.Frame.val_ofNat`

For a frame $\varphi$, which is explicit, and a natural number $u$, which is explicit,

$$
\operatorname{val}(\varphi.\operatorname{ofNat}(u))=u\bmod \varphi.\mathrm{ord}.
$$

The proof is definitional.

---

## D28. `Formalism.HC.Frame.val_ofNat_of_lt`

For a frame $\varphi$, which is explicit, a natural number $u$, which is implicit, and a hypothesis $h:u<\varphi.\mathrm{ord}$, which is explicit,

$$
\operatorname{val}(\varphi.\operatorname{ofNat}(u))=u.
$$

The proof rewrites D27 and then applies the equality $u\bmod \varphi.\mathrm{ord}=u$, valid because $u<\varphi.\mathrm{ord}$.

---

## D29. `Formalism.HC.Frame.ofNat_val`

For a frame $\varphi$, which is explicit, and an element $t:\varphi.A$, which is explicit,

$$
\varphi.\operatorname{ofNat}(\operatorname{val}(t))=t.
$$

The proof uses injectivity of the value map D11 to reduce to equality of natural values. The left value is computed by D27, and the equality of residues follows from D10, which gives $\operatorname{val}(t)<\varphi.\mathrm{ord}$. This theorem is marked as a simplification lemma.

---

## D30. `Formalism.HC.Frame.MA`

For a frame $\varphi$, which is explicit, $\varphi.MA$ is the abbreviation for the multiplicative group associated to the additive group $\varphi.A$. Thus its underlying type is $\varphi.A$, and its multiplication corresponds to addition in $\varphi.A$. It is a type in `Type`.

---

## D31. `Formalism.HC.Frame.GG`

For a frame $\varphi$, which is explicit, $\varphi.GG$ is the abbreviation

$$
\varphi.GG=G_0\times \varphi.MA,
$$

where $G_0$ is the reference type `Formalism.FrobeniusOrbits.G0`. Thus an element is a pair $(g_0,m)$ with $g_0:G_0$ and $m:\varphi.MA$. It is a type in `Type`.

---

## D32. `Formalism.HC.Frame.hH`

For a frame $\varphi$, which is explicit, $\varphi.hH$ is a multiplicative monoid homomorphism

$$
\varphi.hH:\varphi.MA\to \mathrm{HGrp}\,\varphi.e.
$$

It sends an element $a:\varphi.MA$ to the multiplicative version of the additive homomorphism $\varphi.h$ applied to the additive element underlying $a$. That is, $\varphi.hH(a)$ is the multiplicative element corresponding to $\varphi.h(a.\mathrm{toAdd})$. The proofs that this map preserves the identity and multiplication follow from additivity of $\varphi.h$ and the standard conversion between additive and multiplicative notation.

---

## D33. `Formalism.HC.Frame.iota`

For a frame $\varphi$, which is explicit, and an element $t:\varphi.A$, which is explicit, $\varphi.\iota(t)$ is the element of $\varphi.MA$ obtained by converting $t$ from additive notation to multiplicative notation.

---

## D34. `Formalism.HC.Frame.iotaInv`

For a frame $\varphi$, which is explicit, and an element $a:\varphi.MA$, which is explicit, $\varphi.\iota^{-1}(a)$ is the element of $\varphi.A$ underlying $a$, obtained by converting from multiplicative notation back to additive notation.

---

## D35. `Formalism.HC.Frame.sg`

For a frame $\varphi$, which is explicit, $\varphi.sg$ is the element of $\varphi.GG$ equal to

$$
((-1,1),1),
$$

where $(-1,1)$ is an element of $G_0=\mathbb Z^\times\times \mathbb Z^\times$, and the second $1$ is the identity of $\varphi.MA$.

---

## D36. `Formalism.HC.Frame.cc`

For a frame $\varphi$, which is explicit, $\varphi.cc$ is the element of $\varphi.GG$ equal to

$$
(c_0,1),
$$

where $c_0$ is the reference element `Formalism.FrobeniusOrbits.c0` of $G_0$, and $1$ is the identity of $\varphi.MA$.

---

## D37. `Formalism.HC.Frame.iod`

For a frame $\varphi$, which is explicit, $\varphi.iod$ is the element of $\varphi.GG$ equal to

$$
((1,-1),1),
$$

where $(1,-1)$ is an element of $G_0$, and the second $1$ is the identity of $\varphi.MA$.

---

## D38. `Formalism.HC.Frame.chD`

For a frame $\varphi$, which is explicit, $\varphi.chD$ is a multiplicative monoid homomorphism

$$
\varphi.chD:\varphi.GG\to \mathbb Z^\times.
$$

It is the composition of the first projection $\varphi.GG=G_0\times\varphi.MA\to G_0$ with the second projection $G_0=\mathbb Z^\times\times\mathbb Z^\times\to\mathbb Z^\times$. Concretely, if $g=((a,b),m)$, then

$$
\varphi.chD(g)=b.
$$

---

## D39. `Formalism.HC.Frame.chQ`

For a frame $\varphi$, which is explicit, $\varphi.chQ$ is a multiplicative monoid homomorphism

$$
\varphi.chQ:\varphi.GG\to \mathbb Z^\times.
$$

It is the composition of the first projection $\varphi.GG=G_0\times\varphi.MA\to G_0$ with the first projection $G_0=\mathbb Z^\times\times\mathbb Z^\times\to\mathbb Z^\times$. Concretely, if $g=((a,b),m)$, then

$$
\varphi.chQ(g)=a.
$$

---

## D40. `Formalism.HC.Frame.chC`

For a frame $\varphi$, which is explicit, $\varphi.chC$ is a multiplicative monoid homomorphism

$$
\varphi.chC:\varphi.GG\to \mathbb C^\times.
$$

It is the composition of $\varphi.chD$ with the map on units induced by the ring homomorphism $\mathbb Z\to\mathbb C$. Concretely, $\varphi.chC(g)$ is the complex unit corresponding to the integer unit $\varphi.chD(g)$.

---

## D41. `Formalism.HC.Frame.Psi`

For a frame $\varphi$, which is explicit, $\varphi.Psi$ is the subgroup of $\varphi.GG$ equal to the kernel of $\varphi.chD$:

$$
\varphi.Psi=\ker(\varphi.chD).
$$

It is a multiplicative subgroup of $\varphi.GG$.

---

## D42. `Formalism.HC.Frame.mem_Psi_iff`

For a frame $\varphi$, which is implicit, and an element $g:\varphi.GG$, which is explicit,

$$
g\in \varphi.Psi \quad\Longleftrightarrow\quad g_{1,2}=1,
$$

where $g_{1,2}$ denotes the second component of the $G_0$-part of $g$. Equivalently, $g\in\varphi.Psi$ exactly when $\varphi.chD(g)=1$. The proof unfolds $\varphi.Psi$ as the kernel of $\varphi.chD$, uses the characterization of kernel membership, and then identifies $\varphi.chD(g)$ with that second component by definitional equality.

---

## D43. `Formalism.HC.Frame.placeOf`

For a frame $\varphi$, which is implicit, and an element $g:\varphi.GG$, which is explicit, $\varphi.\operatorname{placeOf}(g)$ is defined by cases:

$$
\varphi.\operatorname{placeOf}(g)=
\begin{cases}
g, & \text{if } g_{1,2}=1,\\
\varphi.cc\cdot g, & \text{otherwise}.
\end{cases}
$$

The multiplication is the group multiplication in $\varphi.GG$.

---

## D44. `Formalism.HC.Frame.tau1`

For a frame $\varphi$, which is explicit, and an element $t:\varphi.A$, which is explicit, $\varphi.\tau_1(t)$ is the element of $\varphi.GG$ equal to

$$
((1,1),\varphi.\iota(t)),
$$

where $(1,1)$ is the identity of $G_0=\mathbb Z^\times\times\mathbb Z^\times$, and $\varphi.\iota(t)$ is the corresponding element of $\varphi.MA$.

---

## D45. `Formalism.HC.Frame.tau2`

For a frame $\varphi$, which is explicit, and an element $t:\varphi.A$, which is explicit, $\varphi.\tau_2(t)$ is the element of $\varphi.GG$ equal to

$$
((-1,1),\varphi.\iota(t)),
$$

where $(-1,1)$ is an element of $G_0=\mathbb Z^\times\times\mathbb Z^\times$, and $\varphi.\iota(t)$ is the corresponding element of $\varphi.MA$.

---

## D46. `Formalism.HC.Frame.TwoGroup`

For a frame $\varphi$, which is explicit, $\varphi.TwoGroup$ is the proposition

$$
\exists j:\mathbb N,\quad \varphi.\mathrm{ord}=2^j.
$$

Thus it asserts that $\varphi.\mathrm{ord}$ is a power of two.

---

## D47. `Formalism.HC.Frame.iota_add`

For a frame $\varphi$, which is explicit, and elements $s,t:\varphi.A$, which are explicit,

$$
\varphi.\iota(s+t)=\varphi.\iota(s)\cdot \varphi.\iota(t).
$$

The proof is definitional: $\iota$ converts additive notation to multiplicative notation, and multiplication in $\varphi.MA$ corresponds to addition in $\varphi.A$.

---

## D48. `Formalism.HC.Frame.iota_zero`

For a frame $\varphi$, which is explicit,

$$
\varphi.\iota(0)=1,
$$

where $0$ is the zero of the additive group $\varphi.A$, and $1$ is the identity of the multiplicative group $\varphi.MA$. The proof is definitional.

---

## D49. `Formalism.HC.Frame.iotaInv_iota`

For a frame $\varphi$, which is explicit, and an element $t:\varphi.A$, which is explicit,

$$
\varphi.\iota^{-1}(\varphi.\iota(t))=t.
$$

The proof is definitional. This theorem is marked as a simplification lemma.

---

## D50. `Formalism.HC.Frame.iota_iotaInv`

For a frame $\varphi$, which is explicit, and an element $a:\varphi.MA$, which is explicit,

$$
\varphi.\iota(\varphi.\iota^{-1}(a))=a.
$$

The proof is definitional. This theorem is marked as a simplification lemma.

---

## D51. `Formalism.HC.Frame.iota_bijective`

For a frame $\varphi$, which is explicit, the function

$$
\varphi.\iota:\varphi.A\to \varphi.MA
$$

is bijective. The proof is the standard bijectivity of the conversion from additive notation to multiplicative notation.

---

## D52. `Formalism.HC.Frame.natCard_GG`

For a frame $\varphi$, which is explicit, the natural cardinality of $\varphi.GG$ is

$$
\operatorname{Nat.card}(\varphi.GG)=4\cdot \varphi.\mathrm{ord}.
$$

The proof proceeds as follows. First, unfold $\varphi.GG$ as $G_0\times \varphi.MA$ and apply the product formula for natural cardinality, so the cardinality is the product of the cardinalities of $G_0$ and $\varphi.MA$. The reference type $G_0$ is a product of two copies of $\mathbb Z^\times$; using the product formula, the cardinality of the finite unit group of $\mathbb Z$, and the fact that $\mathbb Z^\times$ has two elements, one obtains

$$
\operatorname{Nat.card}(G_0)=4.
$$

The cardinality of $\varphi.MA$ is $\varphi.\mathrm{ord}$ by D15. Combining these gives $4\cdot\varphi.\mathrm{ord}$.
