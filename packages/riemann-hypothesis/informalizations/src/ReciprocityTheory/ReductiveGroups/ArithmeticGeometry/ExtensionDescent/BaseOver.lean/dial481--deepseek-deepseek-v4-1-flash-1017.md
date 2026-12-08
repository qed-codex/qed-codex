---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/BaseOver.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.stdSymp", "ReciprocityTheory.ChartRestriction.G.Out.baseOver"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bc8c9efe61fd83f1738435e7cfe2aa4043fa6dddcd624064c95a0278c69290a8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 3, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, with the namespace `Semi` opened. It is a `noncomputable section`, and `autoImplicit` is disabled. The module opens `CategoryTheory`, `CategoryTheory.Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `AlgebraicGeometry`, and it locally activates `Over.cartesianMonoidalCategory` as an instance, so the slice categories `Over S` are used with their cartesian monoidal structure.

After D1, an ambient implicit variable `S` is introduced with type `Scheme.{0}`; this means a scheme in universe `0`. This variable is used by D3, D4, and D5. In D2, `S` is instead an explicit parameter of the same type.

For a scheme `S`, the notation `Γ(S, ⊤)` denotes the ring of global sections of the structure sheaf of `S`, and `Γ(S, ⊤)ˣ` denotes its group of units. For a field `K`, `Spec K` denotes the spectrum of `K`, regarded as a scheme over the base when a morphism `Spec K → S` is given. For such a morphism `s`, `Over.mk s` denotes the object of `Over S` whose underlying scheme is `Spec K` and whose structure morphism is `s`.

The type `PolAV S` is a type in `Type 1`. For `P : PolAV S`, the notations `P.g`, `P.A`, and `P.L` refer to the natural-number field, the object of `Over S`, and the line-bundle field named in that structure.

All definitions in the module are noncomputable.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Out.stdSymp`

This defines a function `stdSymp`. It takes an explicit natural number `g` and two explicit elements `i` and `j` of the finite set `Fin (2 * g)`, i.e. natural numbers less than `2g`. Its return value is an integer.

The value is determined as follows. First, if the natural number underlying `i` is less than `g` and the natural number underlying `j` equals the natural number underlying `i` plus `g`, the value is `1`. Otherwise, if the natural number underlying `j` is less than `g` and the natural number underlying `i` equals the natural number underlying `j` plus `g`, the value is `-1`. In all remaining cases, the value is `0`.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Out.baseOver`

This is an abbreviation. It takes an explicit parameter `S : Scheme.{0}` and returns an object of the slice category `Over S`. The underlying scheme of this object is `S` itself, and its structure morphism to `S` is the identity morphism of `S`.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Out.linComb`

This defines a morphism from a product of powers of morphisms into a group object.

The parameters are as follows. The base scheme `S : Scheme.{0}` is implicit. The object `A : Over S` is implicit, together with an implicit typeclass assumption `[GrpObj A]` that `A` is a group object in `Over S`. The object `T : Over S` is implicit, and the natural number `n : ℕ` is implicit. The explicit parameters are a function `y : Fin n → Hom_{Over S}(T, A)` and a function `a : Fin n → ℕ`.

The result is a morphism `T ⟶ A` in `Over S`. It is defined by taking the list of morphisms `y i` raised to the natural powers `a i`, in the order `i = 0, 1, …, n-1`, and multiplying them in that order using the group structure on `Hom_{Over S}(T, A)` induced by the group-object structure on `A`. If `n = 0`, the result is the empty product, i.e. the identity element of that group.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Out.Level`

This is a structure. Its parameters are an implicit scheme `S : Scheme.{0}`, an explicit object `P : PolAV S`, an explicit natural number `k`, and an explicit unit `ze : Γ(S, ⊤)ˣ`. A term of `Level P k ze` has the following fields, in order.

1. `pt`: a function from `Fin (2 * P.g)` to the set of morphisms `baseOver S ⟶ P.A` in `Over S`. Thus, for each index `i` among the `2 P.g` chosen points, it assigns an `S`-point of the group object `P.A`.

2. `prim`: a proof of `IsPrimitiveRoot ze k`. That is, `ze` is a primitive `k`-th root of unity in the unit group `Γ(S, ⊤)ˣ`.

3. `torsion`: for every `i : Fin (2 * P.g)`, the equality
   

$$
(\mathrm{pt}_i)^k = 1
$$

   holds in the group `Hom_{Over S}(baseOver S, P.A)`. Here `1` is the identity element of that group.

4. `indep`: for every type `K` in `Type` (i.e. `K : Type 0`, not an arbitrary universe) with a field structure `[Field K]` and an algebraically closed assumption `[IsAlgClosed K]`, every morphism `s : Spec K ⟶ S`, and every pair of functions
   

$$
c, c' : Fin (2 * P.g) \to Fin k,
$$

   the following implication holds. For each `i`, let `q_i` be the composite in `Over S`
   

$$
Over.mk s \longrightarrow baseOver S \longrightarrow P.A,
$$

   where the first morphism is the canonical morphism over `S` whose underlying map is `s`, and the second is `pt i`. If
   

$$
\mathrm{linComb}(q, i \mapsto (c_i : ℕ))
   =
   \mathrm{linComb}(q, i \mapsto (c'_i : ℕ)),
$$

   then `c = c'`. Here each element of `Fin k` is coerced to its natural-number value, and the equality is in `Hom_{Over S}(Over.mk s, P.A)`.

5. `span`: for every type `K` in `Type` (i.e. `K : Type 0`) with `[Field K]` and `[IsAlgClosed K]`, every morphism `s : Spec K ⟶ S`, and every morphism
   

$$
y : Over.mk s \longrightarrow P.A
$$

   in `Over S`, if `y^k = 1` in the group `Hom_{Over S}(Over.mk s, P.A)`, then there exists a function
   

$$
c : Fin (2 * P.g) \to Fin k
$$

   such that
   

$$
\mathrm{linComb}(q, i \mapsto (c_i : ℕ)) = y,
$$

   where `q_i` is the same composite `Over.mk s → baseOver S → P.A` described above.

6. `pairing`: for every pair of indices `i, j : Fin (2 * P.g)`, the predicate
   

$$
\mathrm{WeilIs}(P.A, P.L, k, \mathrm{pt}_i, \mathrm{pt}_j, ze^{\mathrm{stdSymp}(P.g, i, j)})
$$

   holds. Here the natural number `k` is used as an integer in `WeilIs`, the exponent `stdSymp(P.g, i, j)` is an integer, and `ze` is a unit so integer powers are defined. The two points are the morphisms `pt i` and `pt j` from `baseOver S` to `P.A`, so the ambient object `T` in `WeilIs` is `baseOver S`.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Out.Level.toPt`

This defines a morphism from `baseOver S` to `P.A` associated to a level structure and a vector of residue classes.

The parameters `S`, `P`, `k`, and `ze` are implicit. The explicit parameters are a level structure `lev : Level P k ze` and a function

$$
a : Fin (2 * P.g) \to \mathbb{Z}/k\mathbb{Z}.
$$

The result is a morphism

$$
baseOver S \longrightarrow P.A
$$

in `Over S`. It is defined using `linComb` applied to the family `lev.pt` and to the exponents given by the natural representative `(a i).val` of each residue class `a i` in `ZMod k`. Thus, for each index `i`, the point `lev.pt i` is raised to the natural number represented by `a i`, and the resulting powers are multiplied in the order of the indices.
