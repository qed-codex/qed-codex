---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/DetSwap.lean"
declarations: ["Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.mem_orth_ker_adjoint", "Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.finrank_orth_ker", "Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.finrank_eq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b83792b5552e5ee8e2ba957f638b15fb68d001ffab84c5cbe1141ad1bfa13de8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 5, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespaces `Formalism.ThetaLiftIndependence` and then `DeterminantSwapLemmas`. Its declarations are all placed in `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas`.

Throughout, `𝕜`, `E`, and `F` are types in `Type` (not in an arbitrary universe). There is a real/complex-like field structure `[RCLike 𝕜]`. The spaces `E` and `F` are normed additive commutative groups, inner product spaces over `𝕜`, and finite-dimensional over `𝕜`. Thus `E` and `F` are finite-dimensional inner product spaces over `𝕜`.

For a submodule `S`, the notation `Sᗮ` denotes its orthogonal complement. A linear map is written as `T : E →ₗ[𝕜] F`. Its kernel is `LinearMap.ker T`, its range is `LinearMap.range T`, and its adjoint is `LinearMap.adjoint T : F →ₗ[𝕜] E`. The submodule `(LinearMap.ker T)ᗮ` lies in `E`, while `(LinearMap.ker (LinearMap.adjoint T))ᗮ` lies in `F`.

The definitions `restr` and `equiv` below are marked noncomputable. The other declarations are theorems.

---

## D1. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.mem_orth_ker_adjoint`

For every linear map `T : E →ₗ[𝕜] F` and every `x : E`, the vector `T x` belongs to the orthogonal complement of the kernel of the adjoint of `T`:

$$
T x \in \bigl(\ker(T^*)\bigr)^\perp,
$$

where `T^* = LinearMap.adjoint T`.

Proof: To prove membership in the orthogonal complement, one takes an arbitrary vector `u` in `ker(T^*)` and shows that the inner product of `T x` with `u` is zero. Using the adjoint identity, that inner product is rewritten in terms of `x` and `T^* u`. Since `u` lies in the kernel of `T^*`, one has `T^* u = 0`, so the inner product is zero. The proof uses `Submodule.mem_orthogonal`, `LinearMap.adjoint_inner_left`, `LinearMap.mem_ker.mp`, and the fact that the inner product with zero is zero.

---

## D2. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.restr`

For every linear map `T : E →ₗ[𝕜] F`, this is a linear map

$$
\operatorname{restr}(T) :
(\ker T)^\perp \longrightarrow \bigl(\ker(T^*)\bigr)^\perp,
$$

where `T^* = LinearMap.adjoint T`.

It is defined by restricting `T` to the submodule `(ker T)ᗮ` and then corestricting its codomain to `(ker (LinearMap.adjoint T))ᗮ`. More concretely, an element `x` of `(ker T)ᗮ`, viewed as a vector of `E`, is sent to `T x`, viewed as an element of `(ker (LinearMap.adjoint T))ᗮ`. The corestriction is possible by D1, which proves that every `T x` lies in that orthogonal complement. The definition is noncomputable.

---

## D3. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.restr_apply`

For every linear map `T : E →ₗ[𝕜] F` and every `x : (ker T)ᗮ`, the underlying vector of `restr T x` in `F` is exactly `T` applied to the underlying vector of `x` in `E`:

$$
\bigl(\operatorname{restr}(T)(x) : F\bigr) = T(x : E).
$$

This is true by definitional equality (`rfl`), because `restr T` is obtained from the restriction of `T` by corestriction.

---

## D4. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.restr_injective`

For every linear map `T : E →ₗ[𝕜] F`, the restricted map

$$
\operatorname{restr}(T) :
(\ker T)^\perp \to \bigl(\ker(T^*)\bigr)^\perp
$$

is injective.

Proof: One uses the criterion that a linear map is injective iff its kernel is the zero submodule. Let `x` be in the kernel of `restr T`. Then `restr T x = 0`. Applying the coercion to `F` and using D3 gives `T x = 0`. Hence the underlying vector of `x` lies in `ker T`. But `x` already lies in `(ker T)ᗮ`, so its underlying vector lies in

$$
\ker T \cap (\ker T)^\perp.
$$

This intersection is the bottom submodule, by `Submodule.inf_orthogonal_eq_bot`. Therefore the underlying vector of `x` is zero, and hence `x = 0` by subtype extensionality. Thus the kernel of `restr T` is zero, so `restr T` is injective. The proof uses D3, `LinearMap.ker_eq_bot`, `LinearMap.ker_eq_bot'`, `Submodule.inf_orthogonal_eq_bot`, `Submodule.mem_bot`, and subtype extensionality.

---

## D5. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.finrank_orth_ker`

For every linear map `T : E →ₗ[𝕜] F`, the dimension over `𝕜` of the orthogonal complement of the kernel of `T` equals the dimension over `𝕜` of the range of `T`:

$$
\dim_{\mathbb{k}} \bigl((\ker T)^\perp\bigr)
=
\dim_{\mathbb{k}} \bigl(\operatorname{range} T\bigr).
$$

Proof: The orthogonal decomposition of `E` relative to `ker T` gives

$$
\dim(\ker T) + \dim((\ker T)^\perp) = \dim E.
$$

The rank-nullity theorem for `T` gives

$$
\dim(\operatorname{range} T) + \dim(\ker T) = \dim E.
$$

Subtracting the common term `dim(ker T)` gives the claimed equality. The proof uses `Submodule.finrank_add_finrank_orthogonal` and `LinearMap.finrank_range_add_finrank_ker`, followed by arithmetic.

---

## D6. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.finrank_eq`

For every linear map `T : E →ₗ[𝕜] F`, the dimensions over `𝕜` of the two orthogonal complements are equal:

$$
\dim_{\mathbb{k}}\bigl((\ker T)^\perp\bigr)
=
\dim_{\mathbb{k}}\bigl((\ker(T^*))^\perp\bigr),
$$

where `T^* = LinearMap.adjoint T`.

Proof: Apply D5 to `T`:

$$
\dim((\ker T)^\perp) = \dim(\operatorname{range} T).
$$

Apply D5 to the adjoint `T^*`:

$$
\dim((\ker(T^*))^\perp) = \dim(\operatorname{range}(T^*)).
$$

Finally, `LinearMap.finrank_range_adjoint` states that the range of `T^*` has the same dimension as the range of `T`. Combining these equalities gives the result.

---

## D7. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.equiv`

For every linear map `T : E →ₗ[𝕜] F`, this is a linear equivalence over `𝕜`

$$
(\ker T)^\perp \;\simeq_{\mathbb{k}}\; \bigl(\ker(T^*)\bigr)^\perp,
$$

where `T^* = LinearMap.adjoint T`.

It is obtained from the linear map `restr T` by proving that it is bijective. Injectivity is D4. To get surjectivity, one uses D6, which says that the domain and codomain have equal finite dimension over `𝕜`, together with the fact that an injective linear map between finite-dimensional vector spaces of equal dimension is surjective. Thus `restr T` is bijective, and `LinearEquiv.ofBijective` turns it into a linear equivalence. The definition is noncomputable.

---

## D8. `Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.equiv_apply`

For every linear map `T : E →ₗ[𝕜] F` and every `x : (ker T)ᗮ`, the underlying vector in `F` of `equiv T x` is exactly `T` applied to the underlying vector of `x` in `E`:

$$
\bigl(\operatorname{equiv}(T)(x) : F\bigr) = T(x : E).
$$

This holds by definitional equality (`rfl`), because the underlying function of `equiv T` is `restr T`, and D3 gives the same coercion formula for `restr T`.
