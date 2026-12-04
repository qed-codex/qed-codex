---
module: "src/Development/AutomorphicArithmetic/CyclotomicBounds/ClassNumberBounds/CyclotomicTotient/NuInf.lean"
declarations: ["KStar.Tree.nuInf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a8d24e268f8356821d52ba606b42f9c9a5b643b000e3449080b11393b095032a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 2, "verified": 1, "wrong": 0}
---

# Setting

This is a noncomputable module in the namespace `KStar.Tree`. Throughout, Γ is a type in `Type` equipped with a group structure; Γ is an implicit parameter and the group structure is an implicit instance. Also throughout, l is an explicit natural number with an implicit prime assumption, ε is an explicit group homomorphism from Γ to the unit group of the l-adic integers, and n is an explicit natural number. Thus the ambient parameters are, in order: implicit Γ : Type with Group Γ; explicit l : ℕ; implicit prime assumption for l; explicit ε : Γ →* ℤ_[l]ˣ; explicit n : ℕ. Here `ℤ_[l]` denotes the ring of l-adic integers and `ℤ_[l]ˣ` its group of units. The symbol `ℕ∞` denotes the extended natural numbers. For the third declaration, E and Ω are types in `Type`, both with field structures, and Ω has an E-algebra structure; these field and algebra structures are implicit instances, while E and Ω are explicit. All declarations in the module are noncomputable. There are no theorem or instance declarations in the module.

D1. `KStar.Tree.nuOf`

For the ambient parameters Γ, l, ε, n, consider the set of natural numbers

$$
S=\{k:\mathbb N \mid \exists g:\Gamma,\; (l:\mathbb Z_[l])^{k+1}\nmid ((\varepsilon(g):\mathbb Z_[l]^\times):\mathbb Z_[l])^n-1\}.
$$

The element `KStar.Tree.nuOf` is the natural-number infimum `sInf` of this set S. Its parameters are exactly: implicit Γ : Type with Group Γ; explicit l : ℕ; implicit prime assumption for l; explicit ε : Γ →* ℤ_[l]ˣ; explicit n : ℕ. It returns a natural number and is noncomputable. In the displayed condition, divisibility is in `ℤ_[l]`, the element `(l : ℤ_[l])` is the image of the natural number l in the l-adic integers, and `ε(g)` is first regarded as a unit of `ℤ_[l]` and then raised to the power n before subtracting 1.

D2. `KStar.Tree.nuInf`

With the same ambient parameters Γ, l, ε, n, for each g : Γ define

$$
m_g=\operatorname{emultiplicity}_{\,(l:\mathbb Z_[l])}\left(((\varepsilon(g):\mathbb Z_[l]^\times):\mathbb Z_[l])^n-1\right),
$$

where `emultiplicity` takes values in the extended natural numbers `ℕ∞`. Then `KStar.Tree.nuInf` is the infimum

$$
\bigsqcup_{g:\Gamma} m_g
$$

taken in `ℕ∞`, i.e. the infimum over all g of these extended multiplicities. Its parameters are exactly the same as for `nuOf`: implicit Γ : Type with Group Γ; explicit l : ℕ; implicit prime assumption for l; explicit ε : Γ →* ℤ_[l]ˣ; explicit n : ℕ. It returns an element of `ℕ∞` and is noncomputable.

D3. `KStar.Tree.cyc`

This declaration uses l and its implicit prime assumption, but does not use Γ, ε, or n. Its parameters are, in order: explicit l : ℕ; implicit prime assumption for l; explicit E : Type; explicit Ω : Type; implicit Field E; implicit Field Ω; implicit Algebra E Ω. Both E and Ω lie in `Type`. It defines a monoid homomorphism

$$
\operatorname{cyc}_{l,E,\Omega}:(\Omega \simeq_{\mathrm{Alg}_E}\Omega)\to \mathbb Z_[l]^\times,
$$

from the group of E-algebra automorphisms of Ω to the unit group of the l-adic integers. It is the composition of two maps: first, the canonical homomorphism `MulSemiringAction.toRingAut (Ω ≃ₐ[E] Ω) Ω`, which sends an E-algebra automorphism of Ω to its underlying ring automorphism of Ω; second, the cyclotomic character `cyclotomicCharacter Ω l`, a homomorphism from the ring automorphism group of Ω to `ℤ_[l]ˣ`. Thus for an E-algebra automorphism σ of Ω, `cyc` is the cyclotomic character evaluated on the underlying ring automorphism of σ. It is noncomputable.
