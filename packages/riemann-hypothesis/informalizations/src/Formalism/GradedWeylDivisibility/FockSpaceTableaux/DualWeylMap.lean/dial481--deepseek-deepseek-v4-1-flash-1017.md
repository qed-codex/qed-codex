---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylMap.lean"
declarations: ["Formalism.GradedWeylDivisibility.dualWeylModuleMap"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7129ed759cffac6fa9f5cffcf2799002d2f5fbae1ea151dfe2b4cf2e79131118", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`. It opens the namespace `MvPolynomial` and is placed inside a `noncomputable section`. No ambient variables, typeclass assumptions, or local notation are introduced at file scope. The single declaration is a theorem, so the noncomputable section supplies no computational content.

The theorem has no explicit parameters. Its statement is the closed proposition `Formalism.GradedWeylDivisibility.DualWeylMap`. In that proposition, the rings `R` and `S` are required to lie in `Type` (the lowest universe), not in arbitrary universes.

## D1. `Formalism.GradedWeylDivisibility.dualWeylModuleMap`

This is a theorem whose type is exactly the proposition `Formalism.GradedWeylDivisibility.DualWeylMap`.

Unpacking that proposition, the theorem asserts the following. For every type `R` in `Type` with a commutative ring structure, every type `S` in `Type` with a commutative ring structure, every ring homomorphism `φ : R →+* S`, every pair of natural numbers `r` and `n`, every function `ν : Fin n → ℕ`, and every multivariate polynomial `f` over `R` in variables indexed by `Fin r × Fin n`, if `f` belongs to the submodule `Formalism.GradedWeylDivisibility.dualWeyl R r n ν`, then the polynomial obtained by applying `φ` coefficientwise to `f`, namely `MvPolynomial.map φ f`, belongs to `Formalism.GradedWeylDivisibility.dualWeyl S r n ν`.

Equivalently, the conclusion is

$$
f \in \operatorname{dualWeyl}(R,r,n,\nu)
\;\Longrightarrow\;
\operatorname{map}(\varphi,f)\in \operatorname{dualWeyl}(S,r,n,\nu).
$$

All quantifiers over `R`, `S`, `φ`, `r`, `n`, `ν`, and `f` are internal to the proposition `DualWeylMap`; the theorem itself takes no separate arguments.

Proof description: the proof begins by introducing arbitrary `R`, `S`, their commutative ring structures, a ring homomorphism `φ`, natural numbers `r` and `n`, a weight function `ν`, a polynomial `f`, and a hypothesis `hf` that `f` lies in `dualWeyl R r n ν`. It rewrites the membership hypothesis and the desired membership conclusion using `Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl`. This converts each membership statement into a conjunction of two conditions: weighted homogeneity with respect to the column weight `colW r n`, and compatibility with every column-addition map `colAddGen` for pairs `l < j`.

The proof then proves the two required conditions for `MvPolynomial.map φ f`. First, it applies `Formalism.GradedWeylDivisibility.lsat_isWH_map` to `φ`, the weight `colW r n`, the weight value `ν`, the polynomial `f`, and the weighted-homogeneity part of `hf`; this gives weighted homogeneity of `MvPolynomial.map φ f`. Second, for arbitrary `l j : Fin n` with `l < j`, it must show that applying the column-addition map over `S` to `MvPolynomial.map φ f` agrees with renaming along `some`. It uses `Formalism.GradedWeylDivisibility.lsat_map_colAddGen` to replace the left-hand side by the image under `MvPolynomial.map φ` of the corresponding column-addition result over `R`. It then uses the corresponding equality from `hf` to replace that column-addition result by the renaming of `f`. Finally, it uses `map_rename` to identify the image under `MvPolynomial.map φ` of that renaming with the renaming of `MvPolynomial.map φ f`. This proves the second condition, and hence the desired membership in `dualWeyl S r n ν`.
