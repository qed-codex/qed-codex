---
module: "src/Formalism/LocalRingCardinality/DataAmbForm.lean"
declarations: ["Formalism.BasicNotions.DV.Used"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0429a5e4520990b2dc872aee22f7c63689f23f432e45977b6ba78c8f542d14f0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section` inside the namespace `Formalism.BasicNotions`, with the namespace `NumberField` opened. No ambient variables or hypotheses are declared for the whole module; each declaration introduces its own parameters. The notation for the ring of integers, written mathematically as $\mathcal O_K$, and the construction of an infinite place from a complex embedding are in force through the opened namespace. No new notation is introduced.

The reference structure `D7` lies in `Type 1`. In D2, the type parameter `EE` is required to be a type in `Type`, not in an arbitrary universe. The reference structure `RowSide D EE` lies in `Type 1`. The structure introduced in D2 lies in `Type 2`, because one of its fields takes values in the reference structure `HLat`, which lies in `Type 1`.

## D1. `Formalism.BasicNotions.DV.Used`

This is a proposition-valued definition. It has two explicit parameters: an object `D` of type `D7` and a tuple `μ` of type `D.what₂.Tup`. The proposition `Formalism.BasicNotions.DV.Used D μ` means that at least one of the following four alternatives holds:

1. `μ` is the distinguished tuple `D.what₂.mu0`;
2. `μ` is the tuple `D.what₂.muStar`;
3. `μ` is the tuple `D.what₂.muStar'`;
4. there exists a place `w` of type `D.what₂.places.Pl` such that `μ` is `D.what₂.muAt w`.

No further assumptions are involved.

## D2. `Formalism.BasicNotions.AmbForm`

This is a structure. It has an explicit parameter `D` of type `D7`, an implicit type parameter `EE` lying in `Type`, and the typeclass assumptions that `EE` is a normed additive commutative group, an inner product space over $\mathbb C$, and finite-dimensional over $\mathbb C$. It also has an explicit parameter `S` of type `RowSide D EE`.

The structure `Formalism.BasicNotions.AmbForm D S` has the following fields, in order.

1. `MtH`.  
   For every tuple `μ` of type `D.what₂.Tup`, this field assigns a Hermitian lattice `MtH μ` over the number field `D.what₂.LL`, i.e. an object of type `HLat D.what₂.LL`.

2. `jAmb`.  
   For every tuple `μ`, this field gives a semilinear map from the underlying vector space `(MtH μ).V` to `S.Amb μ`. The semilinearity is with respect to the ring homomorphism `D.what₂.embLL` from `D.what₂.LL` to $\mathbb C$. Thus the map is additive and sends scalar multiplication by an element `a` of `D.what₂.LL` to scalar multiplication by the complex number `D.what₂.embLL a`.

3. `MtH_good`.  
   For every tuple `μ`, if `μ` is used in the sense of D1, then the Hermitian lattice `MtH μ` satisfies the reference predicate `Good`.

4. `jAmb_basis`.  
   For every tuple `μ`, if `μ` is used, then the images under `jAmb μ` of the basis vectors `(MtH μ).b i` are linearly independent over $\mathbb C$, and their $\mathbb C$-linear span is the whole space `S.Amb μ`. Here the index `i` runs over the basis index type of the lattice `MtH μ`.

5. `jAmb_lat`.  
   For every tuple `μ`, if `μ` is used, then for every element `x` of `(MtH μ).V`, the element `x` belongs to the lattice submodule `(MtH μ).L` if and only if there exists a function `c` from `S.Amb μ` to the ring of integers $\mathcal O_{D.what₂.LL}$ such that the image of `x` under `jAmb μ` equals the following finite sum. The sum is taken over the finite generating set `(S.Mtilde μ).gen`; for each generator `v`, the summand is the complex scalar obtained by first viewing `c v` as an element of `D.what₂.LL` and then applying `D.what₂.embLL`, multiplied by `v`.

6. `jAmb_gen`.  
   For every tuple `μ`, if `μ` is used, then every element `v` of the finite generating set `(S.Mtilde μ).gen` lies in the range of the map `jAmb μ`.

7. `jAmb_norm`.  
   For every tuple `μ`, if `μ` is used, then for every `x` of `(MtH μ).V`, the reference norm `Formalism.HermitianLatticesTheory.normAt`, computed using the basis `(MtH μ).b`, the matrix family `(MtH μ).X`, and the infinite place attached to `D.what₂.embLL`, evaluated at `x`, is equal to the norm of `jAmb μ x` in the normed space `S.Amb μ`.
