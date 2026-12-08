---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ClassSumDualGeOfFamily.lean"
declarations: ["Formalism.DivisionValues.ValuationLatticeField.mem_valLatF", "Formalism.DivisionValues.ValuationLatticeField.valLatF_mono", "Formalism.DivisionValues.class_sum_dual_ge_fixed", "Formalism.DivisionValues.class_sum_dual_le_fixed", "Formalism.DivisionValues.ValuationLatticeField.valLatF_isLattice", "Formalism.DivisionValues.bounds_class_field_fixed", "Formalism.DivisionValues.bounds_fourth_class_fixed"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fa8078def5208a107277caf0e1311ec12dee4831bf51ac40b48549c40e488b5e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

All declarations in this module are in a `noncomputable` section. The file opens `Module`, `NumberField`, and `IsDedekindDomain`, and opens the scoped namespaces `Matrix` and `ComplexOrder`. The main namespace is `Formalism.DivisionValues`; the declarations D1, D2, and D5 lie in its subnamespace `ValuationLatticeField`. Later parts of the module also open `exponent_index_lattice` and `ValuationLatticeField`.

The ambient field is always a type `K` lying in `Type` (Lean’s `Type 0`), equipped as needed with `[Field K]`, `[NumberField K]`, and `[StarRing K]`. All other types occurring in the declarations, such as `Cl`, `V`, and the finite groups `Gam c`, also lie in `Type`. The notation `𝓞 K` denotes the ring of integers of `K`. Matrices are over `K`, and vectors are functions such as `Fin n → K`. The symbols `Hᴴ`, `dual`, `hform`, `valLatF`, `cutLat`, `matLat`, `jw`, `locLen`, `localization₂`, `IsClassSum`, `IsOrthProj`, `Submodule.IsLattice`, and `vw` have the meanings from the reference material.

---

## D1. `Formalism.DivisionValues.ValuationLatticeField.mem_valLatF`

Let `K` be a field, a number field, and a star ring. Let `n` be a natural number. Let `Cl` and `V` be types, with `V` an additive commutative group, a `K`-module, a module over `𝓞 K`, and satisfying the scalar-tower condition from `𝓞 K` to `K`. Let

$$
I : (\operatorname{Fin} n \to K) \to_{\!K} (Cl \to V)
$$

be `K`-linear, let `N : Cl → \operatorname{Submodule}_{\𝓞 K}(V)`, and let `x : Fin n → K`. Then

$$
x \in \operatorname{valLatF} I N
\iff
\forall c : Cl,\; I(x)(c) \in N(c).
$$

The proof unfolds `valLatF` as the inverse image under `I` of the product submodule $\prod_{c:Cl} N(c)$, and then uses the characterization of membership in a product submodule: an element of $Cl \to V$ lies in the product exactly when each coordinate lies in the corresponding submodule.

---

## D2. `Formalism.DivisionValues.ValuationLatticeField.valLatF_mono`

With the same ambient assumptions on `K`, `n`, `Cl`, and `V`, let

$$
I : (\operatorname{Fin} n \to K) \to_{\!K} (Cl \to V)
$$

and let `N, N' : Cl → \operatorname{Submodule}_{\𝓞 K}(V)`. Assume

$$
\forall c : Cl,\; N(c) \le N'(c).
$$

Then

$$
\operatorname{valLatF} I N \le \operatorname{valLatF} I N'.
$$

The proof takes $x \in \operatorname{valLatF} I N$. By D1, every coordinate $I(x)(c)$ lies in $N(c)$. The pointwise inclusion $N(c) \le N'(c)$ gives $I(x)(c) \in N'(c)$ for every $c$, and applying D1 again gives $x \in \operatorname{valLatF} I N'$.

---

## D3. `Formalism.DivisionValues.class_sum_dual_ge_fixed`

This theorem has no explicit arguments; it asserts the proposition `ClassSumDualGeF`. Expanded, it says the following.

For every field/number field/star ring `K`, every natural number `n`, every matrix

$$
H \in M_n(K),
$$

every finite type `Cl`, every type `V` with an additive commutative group structure, a `K`-module structure, an `𝓞 K`-module structure, and the scalar-tower condition from `𝓞 K` to `K`, and every sesquilinear form

$$
\operatorname{pair} : V \to^\star_K V \to_K K,
$$

let

$$
I : (\operatorname{Fin} n \to K) \to_{\!K} (Cl \to V)
$$

be `K`-linear, and let $g : Cl \to \mathbb N$. Assume:

1. $\forall c : Cl,\; 0 < g(c)$.
2. `IsClassSum H I pair g`, meaning that for all $x,y : \operatorname{Fin} n \to K$,
   

$$
\operatorname{hform}(H)(x)(y)
   =
   \sum_{c:Cl} (g(c) : K)^{-1}\,
   \operatorname{pair}(I(x)(c))(I(y)(c)).
$$

Let `Nab, Del : Cl → Submodule_{𝓞 K}(V)` and let $s : \mathbb N$. Assume

$$
\forall c : Cl,\; \forall y \in Del(c),\;
(s : \mathfrak O_K)\cdot y \in \operatorname{dual}(\operatorname{pair})(Nab(c)).
$$

Let $DG : \mathbb N$, and assume

$$
\forall c : Cl,\; g(c) \mid DG.
$$

Then for every

$$
y \in \operatorname{valLatF} I Del,
$$

one has

$$
((DG \cdot s : \mathbb N) : \mathfrak O_K)\cdot y
\in
\operatorname{dual}(\operatorname{hform}(H))(\operatorname{valLatF} I Nab).
$$

In the proof, one first rewrites the desired dual membership using `HermitianLatticesTheory.dualBasic_mem_dual`. Thus it suffices to take $x \in \operatorname{valLatF} I Nab$ and prove that

$$
\operatorname{hform}(H)(x)\bigl(((DG\cdot s)\cdot y)\bigr)
\in (1 : \operatorname{Submodule}_{\mathfrak O_K} K).
$$

Using the class-sum identity for `hform H`, this value is a finite sum over $c : Cl$. The hypothesis on `Del` and the dual membership for `pair` show that, for each $c$,

$$
s \cdot \operatorname{pair}(I(x)(c))(I(y)(c))
\in (1 : \operatorname{Submodule}_{\mathfrak O_K} K).
$$

Since $g(c)$ divides $DG$, writing $DG = k\,g(c)$ and using that $g(c) \neq 0$ in $K$, each summand becomes an integral multiple of this element. The unit submodule is closed under such multiplication and finite sums, giving the required integrality. This proves the dual membership.

---

## D4. `Formalism.DivisionValues.class_sum_dual_le_fixed`

This theorem asserts the proposition `ClassSumDualLeF`. Expanded, it says the following.

For every field/number field/star ring `K`, natural number `n`, matrix $H \in M_n(K)$, finite type `Cl`, and type `V` with an additive commutative group, a `K`-module, an `𝓞 K`-module, the scalar-tower condition from `𝓞 K` to `K`, and finite-dimensionality over `K`, let

$$
\operatorname{pair} : V \to^\star_K V \to_K K
$$

be a sesquilinear form. Assume `pair.IsSymm` and `pair.Nondegenerate`.

For each $c : Cl$, let `Gam c` be a finite group. Let

$$
\rho : \forall c : Cl,\; Gam(c) \to^\ast \operatorname{End}_K(V)
$$

be a representation, and assume that `pair` is invariant under each $\rho(c,\gamma)$:

$$
\forall c,\gamma,x,y,\;
\operatorname{pair}(\rho(c,\gamma)(x))(\rho(c,\gamma)(y))
=
\operatorname{pair}(x)(y).
$$

Let

$$
I : (\operatorname{Fin} n \to K) \to_{\!K} (Cl \to V)
$$

be `K`-linear. Assume:

$$
\forall f : Cl \to V,\quad
(\exists x,\; I(x)=f)
\iff
\forall c,\gamma,\; \rho(c,\gamma)(f(c)) = f(c).
$$

Assume

$$
\operatorname{IsClassSum}
\bigl(H,I,\operatorname{pair},(c \mapsto |Gam(c)|)\bigr).
$$

Let `Nab, Del : Cl → Submodule_{𝓞 K}(V)`. Assume

$$
\forall c : Cl,\; \operatorname{Submodule.IsLattice}_K(Nab(c)).
$$

Let $s : \mathbb N$. Assume

$$
\forall c : Cl,\; \forall y \in \operatorname{dual}(\operatorname{pair})(Nab(c)),\;
(s : \mathfrak O_K)\cdot y \in Del(c),
$$

and

$$
\forall c,\gamma,\; \forall y \in Del(c),\;
\rho(c,\gamma)(y) \in Del(c).
$$

Then for every

$$
y \in \operatorname{dual}(\operatorname{hform}(H))(\operatorname{valLatF} I Nab),
$$

one has

$$
(s : \mathfrak O_K)\cdot y \in \operatorname{valLatF} I Del.
$$

The proof is coordinatewise. Fix $c_0 : Cl$, and let $N=|Gam(c_0)|$ as an element of $K$. From the fixed-subspace hypothesis, $I(y)$ is fixed by all $\rho(c,\gamma)$. Define

$$
z_0 = N^{-1}\cdot I(y)(c_0)
$$

in the invariant subspace `invSub (ρ c₀)`. One shows that $z_0$ lies in the dual of the pullback of $Nab(c_0)$ to this invariant subspace. For any $x_0$ in that pullback, extend $x_0$ by zero outside the $c_0$-coordinate to a vector $f$. This $f$ is fixed by all group actions, so by the fixed-subspace hypothesis there is $x$ with $I(x)=f$. Then $x \in \operatorname{valLatF} I Nab$. Since $y$ is in the dual of $\operatorname{valLatF} I Nab$, the class-sum formula collapses to the $c_0$-term, yielding

$$
N^{-1}\operatorname{pair}(x_0)(I(y)(c_0))
=
\operatorname{pair}(x_0)(z_0)
\in (1 : \operatorname{Submodule}_{\mathfrak O_K} K).
$$

Thus $z_0$ is in the dual on the invariant subspace. Applying `HermitianLatticesTheory.inv_dual` expresses this dual as the image, under the averaging map `avg`, of the dual of `Nab(c₀)`. Hence there exists $\delta \in \operatorname{dual}(\operatorname{pair})(Nab(c_0))$ such that

$$
z_0 = N^{-1}\sum_{\gamma} \rho(c_0,\gamma)(\delta),
$$

so

$$
I(y)(c_0) = \sum_{\gamma} \rho(c_0,\gamma)(\delta).
$$

Then

$$
s\cdot I(y)(c_0)
=
\sum_{\gamma} \rho(c_0,\gamma)(s\cdot \delta).
$$

The hypothesis on `Del` gives $s\cdot\delta \in Del(c_0)$, and stability of `Del(c₀)` under the group action puts each summand in `Del(c₀)`. Since this holds for every $c_0$, D1 gives $s\cdot y \in \operatorname{valLatF} I Del$.

---

## D5. `Formalism.DivisionValues.ValuationLatticeField.valLatF_isLattice`

Let `K` be a field/number field/star ring, let `n` be a natural number, and let `Cl` and `V` be types. Assume `Cl` is finite, `V` is an additive commutative group, a `K`-module, an `𝓞 K`-module, and satisfies the scalar-tower condition from `𝓞 K` to `K`. Let

$$
I : (\operatorname{Fin} n \to K) \to_{\!K} (Cl \to V)
$$

be `K`-linear and injective. Let `N : Cl → Submodule_{𝓞 K}(V)`, and assume

$$
\forall c : Cl,\; \operatorname{Submodule.IsLattice}_K(N(c)).
$$

Then

$$
\operatorname{Submodule.IsLattice}_K(\operatorname{valLatF} I N).
$$

The proof has two parts, corresponding to finite generation and full $K$-span.

First, restrict $I$ to an `𝓞 K`-linear map. The image of `valLatF I N` under this map is contained in the product $\prod_{c:Cl} N(c)$. Since `Cl` is finite and each $N(c)$ is finitely generated, this product is finitely generated by `Submodule.fg_pi`. The image is therefore finitely generated, using the Noetherian property of the ring of integers for submodules of finitely generated modules. Since `I` is injective, `valLatF I N` itself is finitely generated by `Submodule.fg_of_fg_map_injective`.

Second, to prove that the $K$-span of `valLatF I N` is everything, take any $z : \operatorname{Fin} n \to K$. For each $c$, since $N(c)$ is a lattice, `HermitianLatticesTheory.indexBasic_locS_top` gives

$$
I(z)(c)
\in
\operatorname{locS}(\operatorname{nonZeroDivisors}(\mathfrak O_K))(N(c)).
$$

Thus for each $c$ there is a nonzero-divisor $s_c$ of `𝓞 K` with

$$
s_c \cdot I(z)(c) \in N(c).
$$

Let $S=\prod_c s_c$. Then $S$ is again a nonzero-divisor of `𝓞 K`, hence its image in $K$ is nonzero. For each coordinate $c$,

$$
I(S\cdot z)(c)
=
\left(\prod_{c'\ne c}s_{c'}\right)\cdot (s_c\cdot I(z)(c)),
$$

which lies in $N(c)$ because $N(c)$ is a submodule. Hence $S\cdot z \in \operatorname{valLatF} I N$. Since $S\neq 0$ in $K$,

$$
z = S^{-1}\cdot (S\cdot z)
$$

lies in the $K$-span of `valLatF I N`. Therefore the $K$-span is all of $\operatorname{Fin} n \to K$.

---

## D6. `Formalism.DivisionValues.bounds_class_field_fixed`

This theorem has no explicit arguments; it asserts the proposition `BoundsIClassF`. Expanded, it says the following.

For every field/number field/star ring `K`, natural numbers `n'` and `n`, and matrix $H'\in M_{n'}(K)$, assume

$$
H'^{\mathsf H}=H'
\quad\text{and}\quad
\operatorname{IsUnit}(\det H').
$$

Let $E\in M_{n'\times n}(K)$ and $Pr\in M_{n\times n'}(K)$, and assume

$$
\operatorname{IsOrthProj}(H',E,Pr).
$$

Let `Cl` be a finite type, and let `V` be a type with an additive commutative group, a `K`-module, an `𝓞 K`-module, the scalar-tower condition from `𝓞 K` to `K`, and finite-dimensionality over `K`. Let

$$
\operatorname{pair} : V \to^\star_K V \to_K K
$$

be symmetric and nondegenerate.

For each $c:Cl$, let `Gam c` be a finite group, and let

$$
\rho : \forall c,\; Gam(c) \to^\ast \operatorname{End}_K(V)
$$

be a representation such that `pair` is invariant under every $\rho(c,\gamma)$:

$$
\forall c,\gamma,x,y,\;
\operatorname{pair}(\rho(c,\gamma)(x))(\rho(c,\gamma)(y))
=
\operatorname{pair}(x)(y).
$$

Let

$$
I : (\operatorname{Fin} n' \to K) \to_{\!K} (Cl \to V)
$$

be injective. Assume that the image of `I` is exactly the common fixed subspace:

$$
\forall f : Cl\to V,\quad
(\exists x,\; I(x)=f)
\iff
\forall c,\gamma,\; \rho(c,\gamma)(f(c))=f(c).
$$

Assume

$$
\operatorname{IsClassSum}
\bigl(H',I,\operatorname{pair},(c\mapsto |Gam(c)|)\bigr).
$$

Let `Nab, Del : Cl → Submodule_{𝓞 K}(V)`, and assume

$$
\forall c,\; \operatorname{Submodule.IsLattice}_K(Nab(c)).
$$

Let $s:\mathbb N$. Assume

$$
\forall c,\; \forall y\in \operatorname{dual}(\operatorname{pair})(Nab(c)),\;
(s:\mathfrak O_K)\cdot y \in Del(c),
$$

assume the pointwise inclusion

$$
Del \le Nab,
$$

and assume stability of `Del` under the group actions:

$$
\forall c,\gamma,\; \forall y\in Del(c),\;
\rho(c,\gamma)(y)\in Del(c).
$$

Let `G0` be a finite type, let

$$
r : G0 \to M_{n'}(K),\qquad c : G0 \to K,
$$

and let $G:\mathbb N$. Assume

$$
E\cdot Pr = \sum_{t:G0} c(t)\cdot r(t),
$$

assume

$$
\forall t:G0,\; \exists a:\mathfrak O_K,\; (a:K) = (G:K)\cdot c(t),
$$

and assume

$$
\forall t,\; \forall x\in \operatorname{valLatF} I Del,\;
r(t).\operatorname{mulVec}(x)\in \operatorname{valLatF} I Del.
$$

Then:

1. $\operatorname{Submodule.IsLattice}_K(\operatorname{valLatF} I Nab)$.
2. $\operatorname{Submodule.IsLattice}_K(\operatorname{cutLat} E(\operatorname{valLatF} I Nab))$.
3. For every
   

$$
x\in \operatorname{dual}
   \bigl(\operatorname{hform}(E^{\mathsf H}H'E)\bigr)
   \bigl(\operatorname{cutLat} E(\operatorname{valLatF} I Nab)\bigr),
$$

   one has
   

$$
((G\cdot s:\mathbb N):\mathfrak O_K)\cdot x
   \in
   \operatorname{cutLat} E(\operatorname{valLatF} I Nab).
$$

The proof first applies D5 to get that `valLatF I Nab` is a lattice. Then D4 gives

$$
\forall y\in \operatorname{dual}(\operatorname{hform}(H'))(\operatorname{valLatF} I Nab),\;
s\cdot y \in \operatorname{valLatF} I Del.
$$

D2 and the pointwise inclusion `Del ≤ Nab` give

$$
\operatorname{valLatF} I Del \le \operatorname{valLatF} I Nab.
$$

The reference theorem `Formalism.DivisionValues.projection_integral` is then applied to the finite family $r$, coefficients $c$, and integer $G$. It shows that for $x\in \operatorname{valLatF} I Del$,

$$
G\cdot \left(\sum_t c(t)\cdot r(t)\right).\operatorname{mulVec}(x)
\in
\operatorname{valLatF} I Del.
$$

Using $E\cdot Pr=\sum_t c(t)\cdot r(t)$, this becomes

$$
G\cdot (E\cdot Pr).\operatorname{mulVec}(x)
\in
\operatorname{valLatF} I Del.
$$

Since $\operatorname{valLatF} I Del\le \operatorname{valLatF} I Nab$, the same element lies in $\operatorname{valLatF} I Nab$. Finally, the reference theorem `Formalism.DivisionValues.divisor_bounds_first` of type `BoundsI` is applied with

$$
A=\operatorname{valLatF} I Nab,\qquad
B=\operatorname{valLatF} I Del,
$$

using the lattice property of $A$, the conclusion of D4 as the `s`-dual inclusion, and the just-established `G`-inclusion. This yields the cut-lattice property and the desired dual inclusion.

---

## D7. `Formalism.DivisionValues.bounds_fourth_class_fixed`

This theorem has no explicit arguments; it asserts the proposition `BoundsIVClassF`. Expanded, it says the following.

For every field/number field/star ring `K`, natural numbers `n` and `d`, and matrix $H\in M_n(K)$, assume

$$
H^{\mathsf H}=H
\quad\text{and}\quad
\operatorname{IsUnit}(\det H).
$$

Let $E\in M_{n\times d}(K)$ and $Pr\in M_{d\times n}(K)$, and assume

$$
\operatorname{IsOrthProj}(H,E,Pr).
$$

Let `Cl` be a finite type, and let `V` be a type with an additive commutative group, a `K`-module, an `𝓞 K`-module, and the scalar-tower condition from `𝓞 K` to `K`. Let

$$
\operatorname{pair}: V \to^\star_K V \to_K K,
$$

let

$$
I : (\operatorname{Fin} n \to K) \to_{\!K} (Cl \to V)
$$

be `K`-linear, and let $g:Cl\to\mathbb N$. Assume:

1. $I$ is injective.
2. $\forall c:Cl,\;0<g(c)$.
3. $\operatorname{IsClassSum}(H,I,\operatorname{pair},g)$.

Let `Nab, Del : Cl → Submodule_{𝓞 K}(V)`, and assume

$$
\forall c:Cl,\; \operatorname{Submodule.IsLattice}_K(Nab(c)).
$$

Let $s:\mathbb N$. Assume $0<s$ and

$$
\forall c:Cl,\; \forall y\in Del(c),\;
(s:\mathfrak O_K)\cdot y
\in
\operatorname{dual}(\operatorname{pair})(Nab(c)).
$$

Let $DG:\mathbb N$. Assume $0<DG$ and

$$
\forall c:Cl,\; g(c)\mid DG.
$$

Let $w$ be a height-one spectrum of `𝓞 K`, let $\varpi:\mathfrak O_K$, and let $J:\mathbb N$. Assume

$$
\operatorname{vw}(w)(\varpi:K)=1.
$$

Assume the localization condition

$$
\forall z\in \operatorname{cutLat} E(\operatorname{valLatF} I Nab),\;
(\varpi^J)\cdot z
\in
\operatorname{localization}_2(w.\operatorname{asIdeal})
  \bigl(\operatorname{cutLat} E(\operatorname{valLatF} I Del)\bigr).
$$

Then:

1. $\operatorname{Submodule.IsLattice}_K (\operatorname{matLat} Pr(\operatorname{valLatF} I Nab))$.
2. One has the inequality

$$
\operatorname{jw}(E^{\mathsf H}HE,w)
  \bigl(\operatorname{matLat} Pr(\operatorname{valLatF} I Nab)\bigr)
\le
\operatorname{locLen}
  \bigl(w.\operatorname{asIdeal},
   \operatorname{matLat} Pr(\operatorname{valLatF} I Nab),
   \operatorname{cutLat} E(\operatorname{valLatF} I Nab)\bigr)
+ d\cdot\left(J+\operatorname{vw}(w)(DG:K)+\operatorname{vw}(w)(s:K)\right),
$$

where the left-hand side and the first term on the right are interpreted as integers via the canonical casts, and $d$ is cast to $\mathbb Z$.

The proof first applies D5 to obtain

$$
\operatorname{Submodule.IsLattice}_K(\operatorname{valLatF} I Nab).
$$

Then D3, `class_sum_dual_ge_fixed`, applied to the data $H,I,g,\operatorname{pair},Nab,Del,s,DG$, gives

$$
\forall y\in \operatorname{valLatF} I Del,\;
((DG\cdot s:\mathbb N):\mathfrak O_K)\cdot y
\in
\operatorname{dual}(\operatorname{hform}(H))
  (\operatorname{valLatF} I Nab).
$$

This is precisely the dual-inclusion hypothesis needed to apply the reference theorem `Formalism.DivisionValues.bounds_fourth`, whose type is `BoundsIV`, with

$$
A=\operatorname{valLatF} I Nab,\qquad
B=\operatorname{valLatF} I Del,
$$

and with $DG\cdot s$ in place of $DG$. The positivity of $DG$ and $s$ gives $0<DG\cdot s$. Applying `bounds_fourth` yields in particular

$$
\operatorname{Submodule.IsLattice}_K
(\operatorname{matLat} Pr(\operatorname{valLatF} I Nab))
$$

and the inequality

$$
\operatorname{jw}(E^{\mathsf H}HE,w)
  \bigl(\operatorname{matLat} Pr(\operatorname{valLatF} I Nab)\bigr)
\le
\operatorname{locLen}(\dots)
+ d\cdot\left(J+\operatorname{vw}(w)((DG\cdot s):K)\right).
$$

Finally, since $DG$ and $s$ are positive, their casts to $K$ are nonzero, so `ValuationRepresentative.vw_mul` gives

$$
\operatorname{vw}(w)((DG\cdot s):K)
=
\operatorname{vw}(w)(DG:K)+\operatorname{vw}(w)(s:K).
$$

Substituting this into the inequality gives the stated final form.
