---
module: "src/Formalism/GaloisCohomology/StatementLoc.lean"
declarations: ["Formalism.GaloisCohomology.GK", "Formalism.GaloisCohomology.inertiaSet", "Formalism.GaloisCohomology.inertiaK", "Formalism.GaloisCohomology.unrK", "Formalism.GaloisCohomology.InertiaIsSet", "Formalism.GaloisCohomology.InertiaProper"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "645266d27853808e60da29c1fb776ee34d9871afabdd945d4942d4a06f650b42", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GaloisCohomology` and is a `noncomputable section`. It opens `Representation` and `ReciprocityTheory.Gal`, so unqualified names such as `Representation`, `H1`, and `H1ur` refer to the imported declarations from `ReciprocityTheory.Gal`.

The ambient parameters are:

- `l : ℕ`, with an instance assumption `[Fact l.Prime]`, so `l` is treated as a prime;
- `K : IntermediateField ℚ_[l] (PadicAlgCl l)`, an intermediate field between the p-adic rationals and the ambient type `PadicAlgCl l`.

The type `PadicAlgCl l` is used with its norm and subtraction. The type `GK l K` is a type in `Type`.

After the first two definitions, the variables `l` and `K` are made implicit for the remaining declarations.

## D1. `Formalism.GaloisCohomology.GK`

This is an abbreviation. Its parameters are:

- `l : ℕ`, explicit;
- `[Fact l.Prime]`, an instance-implicit assumption;
- `K : IntermediateField ℚ_[l] (PadicAlgCl l)`, explicit.

It defines `GK l K` to be the type

$$
\operatorname{PadicAlgCl}(l) \simeq_{\mathbb Q_l[K]} \operatorname{PadicAlgCl}(l),
$$

that is, the type of `K`-algebra automorphisms of `PadicAlgCl l`. It is a type synonym, not a new structure. The resulting type lies in `Type`.

## D2. `Formalism.GaloisCohomology.inertiaSet`

This is a definition with the same parameters as `GK`: `l : ℕ` explicit, `[Fact l.Prime]` instance-implicit, and `K : IntermediateField ℚ_[l] (PadicAlgCl l)` explicit. It returns a set of elements of `GK l K`.

The set `inertiaSet l K` consists of all automorphisms `σ : GK l K` such that for every `x : PadicAlgCl l`, if

$$
\|x\| \le 1,
$$

then

$$
\|\sigma x - x\| < 1.
$$

Here the norm and subtraction are those of `PadicAlgCl l`, and `σ x` is the image of `x` under the automorphism `σ`.

## D3. `Formalism.GaloisCohomology.inertiaK`

This is a definition with the same parameters as above: `l : ℕ` explicit, `[Fact l.Prime]` instance-implicit, and `K : IntermediateField ℚ_[l] (PadicAlgCl l)` explicit. It returns a subgroup of `GK l K`.

It is defined as the subgroup closure, inside the group `GK l K`, of the subset `inertiaSet l K`. Thus `inertiaK l K` is the smallest subgroup of `GK l K` containing all automorphisms satisfying the condition defining `inertiaSet`.

## D4. `Formalism.GaloisCohomology.unrK`

This is a definition. Its parameters are:

- `l : ℕ`, implicit, with the instance assumption `[Fact l.Prime]`;
- `K : IntermediateField ℚ_[l] (PadicAlgCl l)`, implicit;
- `R : Type`, implicit, with `[CommRing R]`;
- `M : Type`, implicit, with `[AddCommGroup M]`, `[Module R M]`, `[TopologicalSpace M]`, `[IsTopologicalAddGroup M]`, and `[ContinuousConstSMul R M]`;
- `rho : Representation R (GK l K) M`, explicit.

As written, `R` and `M` are types in `Type`.

It returns a submodule over `R` of `ReciprocityTheory.Gal.H1 rho`. It is defined to be

$$
\texttt{ReciprocityTheory.Gal.H1ur}(\rho, \texttt{inertiaK } l K),
$$

that is, the imported `H1ur` submodule associated to the representation `rho` and the subgroup `inertiaK l K`.

## D5. `Formalism.GaloisCohomology.InertiaIsSet`

This is a definition of a proposition. It has no explicit parameters; instead, it quantifies internally over all `l` and `K`.

The proposition `InertiaIsSet` states that for every natural number `l` with `[Fact l.Prime]`, and for every intermediate field

$$
K : \operatorname{IntermediateField}(\mathbb Q_l, \operatorname{PadicAlgCl}(l)),
$$

if `K` is finite-dimensional over `ℚ_[l]`, then all three of the following hold:

1. the underlying set of the subgroup `inertiaK l K` is equal to `inertiaSet l K`;
2. the subgroup `inertiaK l K` is normal in `GK l K`;
3. the underlying set of `inertiaK l K` is closed in `GK l K`.

## D6. `Formalism.GaloisCohomology.InertiaProper`

This is a definition of a proposition. It has no explicit parameters; it quantifies internally over all `l` and `K`.

The proposition `InertiaProper` states that for every natural number `l` with `[Fact l.Prime]`, and for every intermediate field

$$
K : \operatorname{IntermediateField}(\mathbb Q_l, \operatorname{PadicAlgCl}(l)),
$$

if `K` is finite-dimensional over `ℚ_[l]`, then the subgroup `inertiaK l K` is not equal to the top subgroup of `GK l K`; equivalently, `inertiaK l K` is not the whole group `GK l K`.
