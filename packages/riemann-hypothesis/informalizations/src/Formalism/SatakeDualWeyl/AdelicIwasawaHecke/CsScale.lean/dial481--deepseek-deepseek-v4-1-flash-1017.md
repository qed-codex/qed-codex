---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsScale.lean"
declarations: ["Formalism.UG.P.csScale_hform_add_left", "Formalism.UG.P.csScale_hform_add_right", "Formalism.UG.P.csScale_hform_zero_left", "Formalism.UG.P.csScale_hform_zero_right", "Formalism.UG.P.csScale_hform_smul_left", "Formalism.UG.P.csScale_hform_smul_right", "Formalism.UG.P.csScale_sigR_mem", "Formalism.UG.P.csScale_hform_incl", "Formalism.UG.P.csScale_den", "Formalism.UG.P.csScale_latS", "Formalism.UG.P.csScale_glob", "Formalism.UG.P.scale_bound_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "506e7891ac6d4d5e44b117b3bd3cb8a9afc9645ed5d1c9bdb14ef7c4f475da95", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 2, "verified": 12, "wrong": 0}
---

# Setting

All types occurring in this module lie in `Type` (universe 0). The module is a noncomputable section in the namespace `Formalism.UG.P`, with `Formalism.UG`, `Matrix`, `TensorProduct`, `NumberField`, and `IsDedekindDomain` opened.

There are two ambient variable contexts.

1. In the first context, `A` is a commutative ring and `n` is a finite type. No decidable equality on `n` is assumed. The form `hform σ J x y` is the reference form associated to a ring hom `σ : A →+* A`, a matrix `J : Matrix n n A`, and vectors `x y : n → A`.

2. In the second context, `F` and `E` are fields equipped with `NumberField` instances, and `E` is an `F`-algebra. The index type `n` is finite and has decidable equality. Write:
   

$$
\mathcal O_F=\text{NumberField.RingOfIntegers }F,\qquad
   \mathcal O_E=\text{NumberField.RingOfIntegers }E,
$$

   

$$
\mathcal A=E\otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F),
$$

   

$$
\mathcal S=\operatorname{tensInt}\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F),\operatorname{intOE}E,\operatorname{intAd}F\bigr)\subseteq \mathcal A,
$$

   and
   

$$
\iota_A=\operatorname{inclE}(F:=F)(E:=E)\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F)\bigr):E\to \mathcal A.
$$

   The declarations D7–D9 do not mention `n`; D10–D13 do.

D14 has no explicit parameters and proves the proposition `Formalism.UG.CS.ScaleBound`.

---

## D1. `Formalism.UG.P.csScale_hform_add_left`

Let `A` be a commutative ring, `n` a finite type, `σ : A →+* A`, `J : Matrix n n A`, and `x,x',y : n → A`. Then

$$
\operatorname{hform}\sigma J\,(x+x')\,y
=
\operatorname{hform}\sigma J\,x\,y+\operatorname{hform}\sigma J\,x'\,y.
$$

Proof: expand `hform`; use additivity of `σ`, distributivity in `A`, and distributivity of finite sums.

---

## D2. `Formalism.UG.P.csScale_hform_add_right`

With the same data, for `x,y,y' : n → A`,

$$
\operatorname{hform}\sigma J\,x\,(y+y')
=
\operatorname{hform}\sigma J\,x\,y+\operatorname{hform}\sigma J\,x\,y'.
$$

Proof: expand `hform`; use distributivity on the right and distributivity of finite sums.

---

## D3. `Formalism.UG.P.csScale_hform_zero_left`

With the same data, for `y : n → A`,

$$
\operatorname{hform}\sigma J\,0\,y=0.
$$

Proof: expand `hform`; use `σ 0 = 0` and that finite sums of zero terms vanish.

---

## D4. `Formalism.UG.P.csScale_hform_zero_right`

With the same data, for `x : n → A`,

$$
\operatorname{hform}\sigma J\,x\,0=0.
$$

Proof: expand `hform`; all products contain a zero right factor, and the finite sums vanish.

---

## D5. `Formalism.UG.P.csScale_hform_smul_left`

With the same data, for `c : A` and `x,y : n → A`,

$$
\operatorname{hform}\sigma J\,(c\bullet x)\,y
=
\sigma(c)\cdot \operatorname{hform}\sigma J\,x\,y,
$$

where the scalar action on `n → A` is pointwise.

Proof: write $(c\bullet x)_i=c x_i$; use `σ(c x_i)=σ(c)σ(x_i)` and factor `σ(c)` out of the double sum.

---

## D6. `Formalism.UG.P.csScale_hform_smul_right`

With the same data, for `c : A` and `x,y : n → A`,

$$
\operatorname{hform}\sigma J\,x\,(c\bullet y)
=
c\cdot \operatorname{hform}\sigma J\,x\,y.
$$

Proof: write $(c\bullet y)_j=c y_j$ and factor `c` out of the double sum.

---

## D7. `Formalism.UG.P.csScale_sigR_incl`

Let `σ : E →ₐ[F] E` and `e : E`. Then

$$
\operatorname{sigR}\sigma\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F)\bigr)(\iota_A e)
=
\iota_A(\sigma(e)),
$$

where on the right `σ` is regarded as a ring hom `E →+* E`.

Proof: `sigR` is the tensor-product map `σ ⊗ id`. The left inclusion sends `e` to `e ⊗ 1`; applying the tensor map gives `σ(e) ⊗ 1`, which is `ι_A(σ(e))`. This is exactly `Algebra.TensorProduct.map_tmul`.

---

## D8. `Formalism.UG.P.csScale_sigma_int`

Let `σ : E →ₐ[F] E` and `b : \mathcal O_E`. Then

$$
\operatorname{IsIntegral}_{\mathbb Z}\Bigl(\sigma\bigl(\operatorname{algebraMap}(\mathcal O_E,E)(b)\bigr)\Bigr).
$$

Here `σ` is again regarded as a ring hom `E →+* E`.

Proof: `b`, viewed in `E`, is integral over `ℤ` by `NumberField.RingOfIntegers.isIntegral_coe`. The ring hom underlying the `F`-algebra hom `σ` is in particular a `ℤ`-algebra hom, hence preserves integrality.

---

## D9. `Formalism.UG.P.csScale_sigR_mem`

Let `σ : E →ₐ[F] E` and let `s : \mathcal A` be an implicit parameter. If `s ∈ \mathcal S`, then

$$
\operatorname{sigR}\sigma\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F)\bigr)(s)\in \mathcal S.
$$

Proof: show that $\mathcal S$ is contained in the inverse image of $\mathcal S$ under `sigR`, using `Subring.closure_le`. There are two kinds of generators of $\mathcal S$. A generator of the first kind is $\iota_A(\operatorname{algebraMap}(\mathcal O_E,E)(b))$. By D7 its image under `sigR` is $\iota_A(\sigma(\operatorname{algebraMap}(\mathcal O_E,E)(b)))$. By D8 the argument of $\iota_A$ is integral over `ℤ`, hence lies in $\mathcal O_E$; then `Formalism.UG.CS.incl_int` puts its $\iota_A$-image in $\mathcal S$. A generator of the second kind is $1\otimes y$ with $y\in \operatorname{intAd}F$. The map `sigR` fixes this element because `σ(1)=1` and the second factor is fixed, so it is again in $\mathcal S$ by construction. Closure under addition and multiplication gives the inclusion, and applying it to the hypothesis `s ∈ \mathcal S` gives the claim.

---

## D10. `Formalism.UG.P.csScale_hform_incl`

Let `σ : E →ₐ[F] E`, `J : Matrix n n E`, and `x,y : n → E`. Then

$$
\operatorname{hform}
\bigl(\operatorname{sigR}\sigma(\operatorname{FiniteAdeleRing}(\mathcal O_F,F))\bigr)
(J.\mathrm{map}(\iota_A))
(\iota_A\circ x)
(\iota_A\circ y)
=
\iota_A\bigl(\operatorname{hform}\sigma J\,x\,y\bigr),
$$

where on the right `σ` is regarded as a ring hom `E →+* E`.

Proof: expand both sides using the definition of `hform` and `Matrix.map`. D7 rewrites each term `sigR(ι_A(x_i))` as `ι_A(σ(x_i))`, and `J.map` gives `ι_A(J_{ij})`. Since `ι_A` is a ring hom, the whole double sum maps to the double sum defining the right-hand side.

---

## D11. `Formalism.UG.P.csScale_den`

Let `σ : E →ₐ[F] E`, `J : Matrix n n E`, and let `Λ` be a submodule of `n → E` over $\mathcal O_E$. Assume `Λ` is finite as an $\mathcal O_E$-module. Then there exists a nonzero integer `m` such that for all `x ∈ Λ` and all `y ∈ Λ`,

$$
\operatorname{IsIntegral}_{\mathbb Z}\Bigl((m:E)\cdot \operatorname{hform}\sigma J\,x\,y\Bigr).
$$

Proof: first, for every `z : E`, there is a nonzero integer `m` with `m z` integral over `ℤ`: this follows because `E` is a number field, so `z` is algebraic over `ℚ`, hence over `ℤ`, and one uses `IsAlgebraic.exists_integral_multiple`. Since `Λ` is finite, choose a finite generating set `S`. For each pair `(s,t) ∈ S × S`, choose a nonzero integer `f(s,t)` such that `f(s,t) * hform σ J s t` is integral over `ℤ`. Let `m` be the product of all these integers over `S × S`; it is nonzero. For `s,t ∈ S`, write `m = f(s,t) * (product of the remaining factors)`. The integrality of integer constants and closure under multiplication give integrality of `m * hform σ J s t`. Finally extend from generators to all `x,y ∈ Λ` by induction on the span. The addition, zero, and scalar cases use D1–D6; in the scalar case with coefficient `a : \mathcal O_E`, integrality of the coefficient in `E` and D8 (for the left scalar) give the required closure.

---

## D12. `Formalism.UG.P.csScale_latS`

Let `σ : E →ₐ[F] E`, `J : Matrix n n E`, and let `Λ` be a submodule of `n → E` over $\mathcal O_E$. Let `m : ℤ` satisfy

$$
\forall x\in Λ,\ \forall y\in Λ,\quad
\operatorname{IsIntegral}_{\mathbb Z}\bigl((m:E)\cdot \operatorname{hform}\sigma J\,x\,y\bigr).
$$

Let `u,w : n → \mathcal A` be implicit parameters, and assume

$$
u\in \operatorname{latS}\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F),\mathcal S,\Lambda\bigr),
\qquad
w\in \operatorname{latS}\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F),\mathcal S,\Lambda\bigr).
$$

Then

$$
\iota_A(m)\cdot
\operatorname{hform}
\bigl(\operatorname{sigR}\sigma(\operatorname{FiniteAdeleRing}(\mathcal O_F,F))\bigr)
(J.\mathrm{map}(\iota_A))
\,u\,w
\in \mathcal S,
$$

where `m` in $\iota_A(m)$ is viewed as an element of `E`.

Proof: unfold `latS`. Induct on the statement `u ∈ latS` using the spanning induction for submodules. If `u` is a generator `ι_A(x)` with `x ∈ Λ`, induct similarly on `w`. If `w` is a generator `ι_A(y)`, use D10 to rewrite the `sigR`-form on the two generators as $\iota_A(\operatorname{hform}\sigma J x y)$. Then

$$
\iota_A(m)\cdot \iota_A(\operatorname{hform}\sigma J x y)
=
\iota_A\bigl((m:E)\operatorname{hform}\sigma J x y\bigr).
$$

By the hypothesis on `m`, the argument is integral over `ℤ`, hence is an element of $\mathcal O_E$. Then `Formalism.UG.CS.incl_int` gives membership in $\mathcal S$. The zero and addition cases use D1–D4 and closure in the subring $\mathcal S$. The scalar cases use D5 and D6: for a scalar in the second argument, multiply by the scalar; for a scalar `c ∈ \mathcal S` in the first argument, D5 expresses the new form as `sigR(c)` times the old form, and D9 gives `sigR(c) ∈ \mathcal S`, so closure under multiplication applies.

---

## D13. `Formalism.UG.P.csScale_glob`

Let `σ : E →ₐ[F] E`, `J : Matrix n n E`, and let `Λ` be a submodule of `n → E` over $\mathcal O_E$. Let `m : ℤ` satisfy the same integrality condition as in D12. Let

$$
g\in GL_n(\mathcal A),\qquad
g\in \operatorname{UPts}\sigma J\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F)\bigr).
$$

Let `x,y : n → E` be implicit parameters and assume

$$
x\in \operatorname{CS.globLat} g \Lambda,\qquad
y\in \operatorname{CS.globLat} g \Lambda.
$$

Then

$$
\iota_A\bigl((m:E)\cdot \operatorname{hform}\sigma J\,x\,y\bigr)\in \mathcal S.
$$

Proof: write `R = FiniteAdeleRing(𝓞 F,F)`. The hypothesis `g ∈ UPts σ J R` gives

$$
\operatorname{cT}(\operatorname{sigR}\sigma R)(g)\cdot J.\mathrm{map}(\iota_A)\cdot g
=
J.\mathrm{map}(\iota_A).
$$

Also use $g\cdot(g^{-1}\cdot v)=v$. Put

$$
u=g^{-1}\cdot(\iota_A\circ x),\qquad
w=g^{-1}\cdot(\iota_A\circ y).
$$

The assumptions `x,y ∈ CS.globLat g Λ` give $u,w\in \operatorname{latS}(R,\mathcal S,\Lambda)$. Use D10 to move $\iota_A$ through the form, and use the auxiliary matrix identity

$$
\operatorname{hform}\tau K\,(M u)\,(M w)
=
\operatorname{hform}\tau\,(\operatorname{cT}\tau M\cdot K\cdot M)\,u\,w
$$

with $\tau=\operatorname{sigR}\sigma R$, $K=J.\mathrm{map}(\iota_A)$, and $M=g$. The displayed equality from `g ∈ UPts` reduces the matrix in the middle to $J.\mathrm{map}(\iota_A)$. The goal becomes exactly the conclusion of D12 applied to `u,w`.

---

## D14. `Formalism.UG.P.scale_bound_holds`

This theorem has no explicit parameters. Its conclusion is the proposition `Formalism.UG.CS.ScaleBound`. Unfolding that proposition, it says: for all number fields `F,E`, all finite index types `n` with decidable equality, all `σ : E →ₐ[F] E`, all matrices `J : Matrix n n E`, and all submodules `Λ` of `n → E` over $\mathcal O_E$, if `Λ` is finite as an $\mathcal O_E$-module and its `E`-span is the whole space, then there exists a nonzero `d : \mathcal O_E` such that for every

$$
g\in \operatorname{UPts}\sigma J(\operatorname{FiniteAdeleRing}(\mathcal O_F,F))
$$

and all $x,y\in \operatorname{CS.globLat}g\Lambda$,

$$
\operatorname{algebraMap}(\mathcal O_E,E)(d)\cdot \operatorname{hform}\sigma J\,x\,y
\in
\operatorname{range}\bigl(\operatorname{algebraMap}(\mathcal O_E,E)\bigr).
$$

Proof: introduce the data of `ScaleBound`, keeping the finiteness hypothesis and ignoring the spanning hypothesis (the proof does not use it). Apply D11 to obtain a nonzero integer `m` such that

$$
(m:E)\operatorname{hform}\sigma J\,x\,y
$$

is integral over `ℤ` for all `x,y ∈ Λ`. Choose a finite basis `β` of `E` over `F`, and let `β'` be the dual basis with respect to the trace form `Algebra.traceForm F E`, using `traceForm_nondegenerate`. Apply `Formalism.UG.P.adelstabL_den` to `β` to obtain a nonzero integer `m₁` such that `m₁ * β_i` is integral over `ℤ` for every `i`. Apply the same theorem to `β'` to obtain a nonzero integer `m₂` such that `m₂ * β'_i` is integral over `ℤ` for every `i`. Define

$$
d=((m\cdot m_1\cdot m_2:\mathbb Z):\mathcal O_E).
$$

It is nonzero because the three integers are nonzero.

Now take `g ∈ UPts σ J R`, with `R = FiniteAdeleRing(𝓞 F,F)`, and `x,y ∈ CS.globLat g Λ`. Put

$$
e=(m:E)\operatorname{hform}\sigma J\,x\,y.
$$

By D13,

$$
\iota_A(e)\in \mathcal S.
$$

Then `Formalism.UG.P.adelstab_tr_mem` gives, for every `b : \mathcal O_E`,

$$
\operatorname{Algebra.trace}_{F/E}\bigl(e\cdot \operatorname{algebraMap}(\mathcal O_E,E)(b)\bigr)
\in
\operatorname{range}\bigl(\operatorname{algebraMap}(\mathcal O_F,F)\bigr).
$$

This is exactly the trace hypothesis needed to apply `Formalism.UG.P.adelstab_dual` with basis `β`, element `m₁`, and the integrality condition `m₁ * β_i` integral. The conclusion is that

$$
m_1\cdot e
$$

lies in the $\mathcal O_F$-span of the dual basis `β'`.

Next, because `m₂` clears the denominators of every `β'_i`, every element of that span multiplied by `m₂` is integral over `ℤ`: prove this by induction on the span. The generator case is the defining property of `m₂`; zero and addition are immediate from closure of integral elements; for scalar multiplication by `c : \mathcal O_F`, use that `c` is integral over `ℤ` and multiply the integrality property. Hence

$$
(m_2:E)\cdot (m_1:E)\cdot e
$$

is integral over `ℤ`, so it defines an element

$$
z\in \mathcal O_E.
$$

Finally,

$$
\operatorname{algebraMap}(\mathcal O_E,E)(z)
=
(m_2:E)(m_1:E)e
=
((m\cdot m_1\cdot m_2):E)\operatorname{hform}\sigma J\,x\,y
=
\operatorname{algebraMap}(\mathcal O_E,E)(d)\operatorname{hform}\sigma J\,x\,y.
$$

Thus the required product lies in the range of $\operatorname{algebraMap}(\mathcal O_E,E)$, as claimed.
