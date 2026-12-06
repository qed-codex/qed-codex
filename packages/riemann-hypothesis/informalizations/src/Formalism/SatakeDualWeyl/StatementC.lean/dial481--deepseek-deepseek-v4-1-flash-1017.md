---
module: "src/Formalism/SatakeDualWeyl/StatementC.lean"
declarations: ["Formalism.UG.evalV", "Formalism.UG.PosDefToDef", "Formalism.UG.StabFunEx", "Formalism.UG.DefSig", "Formalism.UG.StdFormDef"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ad4b1be0be4fde216c6a61ac037a4bc0680bb4afb925b9bddedf0a791ec88401", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 11, "verified": 5, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.UG` and is wrapped in a `noncomputable section`. It opens `Matrix`, `TensorProduct`, `NumberField`, and `IsDedekindDomain`. I write `𝓞 F` for `NumberField.RingOfIntegers F`, `HeightOneSpectrum (𝓞 F)` for `IsDedekindDomain.HeightOneSpectrum (NumberField.RingOfIntegers F)`, and `E ⊗[F] R` for the tensor product `TensorProduct F E R`. The notations `GL n A` and `Matrix n n A` are the general linear group and matrix type. All type parameters are introduced using Lean’s `Type` (universe variables); no additional smallness or fixed-universe restriction is imposed.

For D1–D5 there is a section `Defs` with ambient variables `{F E : Type}`, `[Field F]`, `[CommRing E]`, `[Algebra F E]`, `{n : Type}`, `[Fintype n]`, and `[DecidableEq n]`. If a declaration’s own header redeclares `F` or `E`, the redeclaration is as shown in that declaration. D6–D16 are outside that section and are closed definitions of propositions, with all variables bound inside the displayed quantified statement. All declarations below are definitions; none is a theorem, instance, structure, or class.

---

### D1. `Formalism.UG.latS`

With ambient `F`, `E`, `n` as above, the explicit parameters are a type `R` with commutative-ring structure and an `F`-algebra structure, a subring `S` of `E ⊗[F] R`, an implicit type `O` with commutative-ring structure and an `O`-algebra structure on `E`, and an explicit submodule `Λ` of `n → E` over `O`.

The result is a submodule of `n → E ⊗[F] R` over the subring `S`. It is defined as the `S`-span of the image of `Λ` under the map sending a function `x : n → E` to the function `i ↦ inclE (x i)`, where `inclE` is the canonical inclusion of `E` into `E ⊗[F] R`. In symbols,

$$
\operatorname{latS}(R,S,\Lambda)
=
\operatorname{span}_S
\left\{
\bigl(i \mapsto \operatorname{inclE}(x_i)\bigr)
\;\middle|\; x \in \Lambda
\right\}.
$$

---

### D2. `Formalism.UG.levelVL`

Assume `F` is a number field, `E` is a field and a number field with an `F`-algebra structure, and `n` is finite and decidable. The explicit parameters are:
- an `F`-algebra endomorphism `σ : E →ₐ[F] E`,
- a matrix `J : Matrix n n E`,
- a height-one spectrum `v` of `𝓞 F`,
- an `𝓞 E`-submodule `Λ` of `n → E`.

The definition returns a subgroup of

$$
GL_n\bigl(E \otimes_F v.\mathrm{adicCompletion}(F)\bigr).
$$

It is the subgroup

$$
\operatorname{level}
\left(
\operatorname{sigR}\bigl(σ, v.\mathrm{adicCompletion}(F)\bigr),
\;
J.\mathrm{map}\bigl(\operatorname{inclE}\bigr),
\;
\operatorname{latS}_{F,\,v.\mathrm{adicCompletion}(F)}
\left(
\operatorname{tensInt}\bigl(\operatorname{intOE}(E),
(v.\mathrm{adicCompletionIntegers}(F)).\mathrm{toSubring}\bigr),
\Lambda
\right)
\right).
$$

Here `sigR` and `inclE` are the reference material operations, and `tensInt` is the tensor integral subring. Thus `levelVL σ J v Λ` is the local level subgroup at `v` with arbitrary lattice `Λ`.

---

### D3. `Formalism.UG.levelAfL`

The assumptions and parameters are the same as in D2, except that there is no height-one spectrum `v`. Thus `F` and `E` are number fields, `σ : E →ₐ[F] E`, `J : Matrix n n E`, and `Λ` is an `𝓞 E`-submodule of `n → E`.

The definition returns a subgroup of

$$
GL_n\bigl(E \otimes_F \operatorname{FiniteAdeleRing}(𝓞 F, F)\bigr).
$$

It is defined by the same formula as D2, with the finite adele ring $A_f = \operatorname{FiniteAdeleRing}(𝓞 F, F)$ in place of the local completion:

$$
\operatorname{level}
\left(
\operatorname{sigR}(σ, A_f),
\;
J.\mathrm{map}\bigl(\operatorname{inclE}\bigr),
\;
\operatorname{latS}_{F,A_f}
\left(
\operatorname{tensInt}\bigl(\operatorname{intOE}(E),
\operatorname{intAd}(F)\bigr),
\Lambda
\right)
\right).
$$

Thus `levelAfL σ J Λ` is the global adelic level subgroup with arbitrary lattice `Λ`.

---

### D4. `Formalism.UG.evalV`

For a number field `F` and a height-one spectrum `v` of `𝓞 F`, `evalV F v` is the `F`-algebra homomorphism

$$
\operatorname{FiniteAdeleRing}(𝓞 F, F)
\longrightarrow
v.\mathrm{adicCompletion}(F)
$$

given by evaluation at the component `v`: an adele `a` is sent to `a v`. Its ring-homomorphism and `F`-algebra-homomorphism laws are definitional.

---

### D5. `Formalism.UG.prV`

With ambient `F`, `E` as in the `Defs` section, assume additionally that `F` is a number field. For a height-one spectrum `v` of `𝓞 F`, `prV v` is the ring homomorphism

$$
E \otimes_F \operatorname{FiniteAdeleRing}(𝓞 F, F)
\longrightarrow
E \otimes_F v.\mathrm{adicCompletion}(F)
$$

obtained by tensoring the identity endomorphism of `E` with `evalV F v`. Thus it acts as the identity on the `E` factor and as evaluation at `v` on the finite-adele factor.

---

### D6. `Formalism.UG.PosDefToDef`

`PosDefToDef` is the closed proposition asserting the following. For all types `F` and `E` with `F` a field and number field, `E` a commutative ring with an `F`-algebra structure, `n` a finite decidable type, an `F`-algebra endomorphism `σ : E →ₐ[F] E`, and a matrix `J : Matrix n n E`, if `F` is totally real and `J` is totally positive definite with respect to `σ`, then `J` is totally definite with respect to `σ`. In symbols:

$$
\forall F,E,n,\sigma,J,\quad
\operatorname{NumberField.IsTotallyReal}(F)
\Rightarrow
\operatorname{IsTotPosDef}(σ,J)
\Rightarrow
\operatorname{IsTotDef}(σ,J).
$$

The module defines this proposition; it does not prove it.

---

### D7. `Formalism.UG.StabFunLe`

`StabFunLe` is the closed proposition asserting that for all commutative rings `A` and `R` with `A` an `R`-algebra, all additive commutative groups `M` with an `R`-module structure, all finite decidable types `n`, all `R`-submodules `Λ` of `n → A`, and all `R`-linear maps `f : Λ → M`, the subgroup `stabFun Λ f` is contained in the subgroup `stabGL Λ`:

$$
\forall A,R,M,n,\Lambda,f,\quad
\operatorname{stabFun}(Λ,f) \le \operatorname{stabGL}(Λ).
$$

The module defines this proposition; it does not prove it.

---

### D8. `Formalism.UG.StabFunEx`

`StabFunEx` is the closed proposition asserting that there exists a `ℤ`-linear map

$$
f : \operatorname{stdLat}(\mathrm{Fin}\,2,\mathbb Q,\mathbb Z) \longrightarrow \mathbb Z/2\mathbb Z
$$

such that

$$
\operatorname{stabFun}
\bigl(
\operatorname{stdLat}(\mathrm{Fin}\,2,\mathbb Q,\mathbb Z),
f
\bigr)
\ne
\operatorname{stabGL}
\bigl(
\operatorname{stdLat}(\mathrm{Fin}\,2,\mathbb Q,\mathbb Z)
\bigr).
$$

Here `stdLat` is the standard lattice submodule over `ℤ` of `Fin 2 → ℚ`. The module defines this proposition; it does not prove it.

---

### D9. `Formalism.UG.LevelAfLStd`

`LevelAfLStd` is the closed proposition asserting that for all number fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, all `σ : E →ₐ[F] E`, and all matrices `J : Matrix n n E`,

$$
\operatorname{levelAfL}(σ,J,\operatorname{stdLat}(n,E,𝓞 E))
=
\operatorname{levelAf}(σ,J).
$$

Here the lattice is the standard `𝓞 E`-submodule of `n → E`. The module defines this proposition; it does not prove it.

---

### D10. `Formalism.UG.LevelVLStd`

`LevelVLStd` is the closed proposition asserting that for all number fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, all `σ : E →ₐ[F] E`, all `J : Matrix n n E`, and all height-one spectra `v` of `𝓞 F`,

$$
\operatorname{levelVL}(σ,J,v,\operatorname{stdLat}(n,E,𝓞 E))
=
\operatorname{levelV}(σ,J,v).
$$

The module defines this proposition; it does not prove it.

---

### D11. `Formalism.UG.ClassSetFiniteL`

`ClassSetFiniteL` is the closed proposition asserting the following. For all number fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, all `σ : E →ₐ[F] E`, and all `J : Matrix n n E`, assume:
1. for every ring homomorphism `τ : E →+* ℂ`, one has `τ ∘ σ = conjugation ∘ τ`;
2. `J` is Hermitian with respect to `σ`;
3. the determinant of `J` is a unit;
4. `J` is totally definite with respect to `σ`.

Then for every `𝓞 E`-submodule `Λ` of `n → E`, if `Λ` is finite as an `𝓞 E`-module and its `E`-span is all of `n → E`, then the double-coset quotient

$$
\operatorname{ClassSet}(Γ,K)
$$

is finite, where the ambient group is

$$
G = \operatorname{UPts}\bigl(σ,J,\operatorname{FiniteAdeleRing}(𝓞 F,F)\bigr),
$$

and

$$
Γ = \operatorname{ratPts}\bigl(σ,J,\operatorname{FiniteAdeleRing}(𝓞 F,F)\bigr).\mathrm{subgroupOf}(G),
$$

$$
K = \operatorname{levelAfL}(σ,J,Λ).\mathrm{subgroupOf}(G).
$$

The module defines this proposition; it does not prove it.

---

### D12. `Formalism.UG.AdelicStabFiniteL`

`AdelicStabFiniteL` is the closed proposition with the same hypotheses as D11: `F` and `E` are number fields with an `F`-algebra structure, `n` is finite and decidable, `σ : E →ₐ[F] E`, `J : Matrix n n E`, and conditions (1)–(4) of D11 hold. For every `𝓞 E`-submodule `Λ` of `n → E` that is finite over `𝓞 E` and whose `E`-span is all of `n → E`, and for every

$$
g \in \operatorname{UPts}\bigl(σ,J,\operatorname{FiniteAdeleRing}(𝓞 F,F)\bigr),
$$

the set

$$
\operatorname{stabAt}(Γ,K,g)
$$

is finite, where

$$
G = \operatorname{UPts}\bigl(σ,J,\operatorname{FiniteAdeleRing}(𝓞 F,F)\bigr),
$$

$$
Γ = \operatorname{ratPts}\bigl(σ,J,\operatorname{FiniteAdeleRing}(𝓞 F,F)\bigr).\mathrm{subgroupOf}(G),
$$

$$
K = \operatorname{levelAfL}(σ,J,Λ).\mathrm{subgroupOf}(G).
$$

Recall that `stabAt Γ K g` is the subset of `Γ` consisting of those `γ` with `g⁻¹ γ g ∈ K`. The module defines this proposition; it does not prove it.

---

### D13. `Formalism.UG.AfSplitOff`

`AfSplitOff` is the closed proposition asserting the following. For all number fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, all `σ : E →ₐ[F] E`, all `J : Matrix n n E`, and all height-one spectra `v` of `𝓞 F`, there exist:
- a type `G₂` with a group structure,
- a subgroup `K₂` of `G₂`,
- a group isomorphism

$$
e :
\operatorname{UPts}\bigl(σ,J,\operatorname{FiniteAdeleRing}(𝓞 F,F)\bigr)
\simeq
\operatorname{UPts}\bigl(σ,J,v.\mathrm{adicCompletion}(F)\bigr)
\times
G₂,
$$

such that the following three conditions hold.

1. For every `g`, the first component of `e g`, viewed as a matrix over `E ⊗[F] v.adicCompletion F`, equals the base change along `prV v` of `g`:

$$
((e g)_1 : GL_n(E \otimes_F v.\mathrm{adicCompletion}(F)))
=
\operatorname{bc}(\operatorname{prV}(v))(g).
$$

2. For every `g`, the second component of `e g` is the identity if and only if, for every height-one spectrum `w ≠ v`, the base change of `g` along `prV w` is the identity:

$$
(e g)_2 = 1
\iff
\forall w,\; w \ne v \Rightarrow
\operatorname{bc}(\operatorname{prV}(w))(g)=1.
$$

3. Under `e`, the global level subgroup maps to the product of the local level subgroup and `K₂`:

$$
\bigl(\operatorname{levelAf}(σ,J).\mathrm{subgroupOf}
(\operatorname{UPts}(σ,J,A_f))\bigr).\mathrm{map}(e)
=
\bigl(\operatorname{levelV}(σ,J,v).\mathrm{subgroupOf}
(\operatorname{UPts}(σ,J,F_v))\bigr).\mathrm{prod}(K₂).
$$

Here `A_f = FiniteAdeleRing (𝓞 F) F` and `F_v = v.adicCompletion F`. The module defines this proposition; it does not prove it.

---

### D14. `Formalism.UG.LevelVSplit`

`LevelVSplit` is the closed proposition asserting the following. For all number fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, all `σ : E →ₐ[F] E`, all `J : Matrix n n E`, all height-one spectra `v` of `𝓞 F`, and every ring isomorphism

$$
φ : E \otimes_F v.\mathrm{adicCompletion}(F)
\simeq
v.\mathrm{adicCompletion}(F) \times v.\mathrm{adicCompletion}(F),
$$

assume the following three conditions.

1. `φ` intertwines `sigR σ (v.adicCompletion F)` with the swap automorphism of the product:

$$
\forall x,\quad
φ\bigl(\operatorname{sigR}(σ, v.\mathrm{adicCompletion}(F))(x)\bigr)
=
\operatorname{swapR}(φ(x)).
$$

2. `φ` identifies the tensor integral subring

$$
\operatorname{tensInt}\bigl(\operatorname{intOE}(E),
(v.\mathrm{adicCompletionIntegers}(F)).\mathrm{toSubring}\bigr)
$$

with the pairs whose two coordinates both lie in the adic integers:

$$
\forall x,\quad
x \in \operatorname{tensInt}(\dots)
\iff
(φ x)_1 \in v.\mathrm{adicCompletionIntegers}(F)
\land
(φ x)_2 \in v.\mathrm{adicCompletionIntegers}(F).
$$

3. There exists a matrix `u` in `GLint n` over the adic integers whose underlying matrix is the first component of `φ` applied entrywise to `inclE(J i j)`:

$$
\exists u \in \operatorname{GLint}_n(v.\mathrm{adicCompletionIntegers}(F)),
\quad
(u : \mathrm{Matrix}\,n\,n\,v.\mathrm{adicCompletion}(F))_{ij}
=
\bigl(φ(\operatorname{inclE}(J_{ij}))\bigr)_1.
$$

Under these hypotheses, for every

$$
g \in \operatorname{UPts}\bigl(σ,J,v.\mathrm{adicCompletion}(F)\bigr),
$$

one has

$$
g \in \operatorname{levelV}(σ,J,v)
\iff
\operatorname{bc}\bigl((\mathrm{fst} : F_v \times F_v \to F_v) \circ φ\bigr)(g)
\in
\operatorname{GLint}_n(v.\mathrm{adicCompletionIntegers}(F)).
$$

The module defines this proposition; it does not prove it.

---

### D15. `Formalism.UG.DefSig`

`DefSig` is the closed proposition asserting the following. For all fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, all `σ : E →ₐ[F] E`, all `J : Matrix n n E`, all ring homomorphisms `ι : F →+* ℝ`, and all ring homomorphisms `τ : E →+* ℂ`, assume:
1. `τ ∘ σ = conjugation ∘ τ`;
2. `τ ∘ algebraMap F E = algebraMap ℝ ℂ ∘ ι`;
3. every fixed point of `σ` lies in the image of `F`, i.e.

$$
\forall e : E,\quad σ e = e \Rightarrow \exists a : F,\; \operatorname{algebraMap}(F,E,a)=e;
$$

4. `J` is Hermitian with respect to `σ`;
5. the determinant of `J` is a unit.

Then

$$
\operatorname{IsDefiniteAt}(σ,J,ι)
\iff
\Bigl(
\operatorname{HasSignature}(J.\mathrm{map}(τ), \operatorname{card}(n), 0)
\lor
\operatorname{HasSignature}(J.\mathrm{map}(τ), 0, \operatorname{card}(n))
\Bigr).
$$

Here `J.map τ` applies `τ` entrywise to `J`. The module defines this proposition; it does not prove it.

---

### D16. `Formalism.UG.StdFormDef`

`StdFormDef` is the closed proposition asserting the following. For all number fields `F` and `E` with an `F`-algebra structure, all finite decidable types `n`, and all `σ : E →ₐ[F] E`, assume:
1. for every ring homomorphism `τ : E →+* ℂ`, one has `τ ∘ σ = conjugation ∘ τ`;
2. every fixed point of `σ` lies in the image of `F`:

$$
\forall e : E,\quad σ e = e \Rightarrow \exists a : F,\; \operatorname{algebraMap}(F,E,a)=e;
$$

3. `F` is totally real.

Then the identity matrix `1 : Matrix n n E` is Hermitian with respect to `σ`, and both the identity matrix `1` and the negative identity matrix `-1` are totally definite with respect to `σ`:

$$
\operatorname{IsHerm}(σ,1)
\land
\operatorname{IsTotDef}(σ,1)
\land
\operatorname{IsTotDef}(σ,-1).
$$

The module defines this proposition; it does not prove it.
