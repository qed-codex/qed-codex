---
module: "src/Formalism/PadicSubsetSums/CentralIdempotents/HCDisjointO.lean"
declarations: ["Formalism.IrreducibleCountingLemmas.TYPES.RepIso", "Formalism.IrreducibleCountingLemmas.TYPES.TranspO", "Formalism.IrreducibleCountingLemmas.TYPES.HCDisjointO"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e8bbda3f08d79283e6ed05657221152017fc515b2a80ef095784a3e946cf6fec", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.IrreducibleCountingLemmas.TYPES`, opens the namespaces `Polynomial` and `CategoryTheory`, and lies in a `noncomputable section`; hence its definitions are noncomputable. All type variables written as `Type` in the module are required to lie in `Type` (the lowest universe), not in an arbitrary universe.

There are two ambient variable contexts:

- For D1, there is an implicit ambient group `Γ`: a type in `Type` with a group structure.
- For D2 and D3, there are implicit ambient parameters `K` and `C`: `K` is a type in `Type` with field, finite, and decidable-equality structures, and `C` is an element of `LabelConv K`. In D2 and D3 the explicit parameter is `O`, an element of `LabelMap K C`.

No new notation is introduced by this module; polynomial notation such as `K[X]` is available through the opened polynomial namespace.

## D1. `Formalism.IrreducibleCountingLemmas.TYPES.RepIso`

Let `Γ` be the ambient group from Setting. The implicit parameters are types `V` and `W` in `Type`, each equipped with an additive commutative group structure and a complex module structure. The explicit parameters are a complex representation `ρ` of `Γ` on `V` and a complex representation `ρ'` of `Γ` on `W`.

The definition `Formalism.IrreducibleCountingLemmas.TYPES.RepIso` applied to `ρ` and `ρ'` is the proposition asserting that there exists a complex-linear equivalence `e : V ≃ W` such that, for every `γ : Γ` and every `v : V`,

$$
e(\rho(\gamma)(v)) = \rho'(\gamma)(e(v)).
$$

Thus it is a proposition asserting the existence of an intertwining linear equivalence between the two representations. It is not a structure with the equivalence as a field.

## D2. `Formalism.IrreducibleCountingLemmas.TYPES.TranspO`

Let `K` and `C` be as in Setting, and let `O : LabelMap K C` be the explicit parameter. The definition `Formalism.IrreducibleCountingLemmas.TYPES.TranspO` applied to `O` is the following proposition.

It quantifies implicitly over types `ι` and `κ` in `Type`, with instance assumptions in the order: `ι` is finite, `ι` has decidable equality, `κ` is finite, and `κ` has decidable equality. It then quantifies explicitly over an equivalence `e : ι ≃ κ` and a finite-dimensional complex representation

$$
\rho : \mathrm{FDRep}_{\mathbb C}(\mathrm{GL}(\iota,K)).
$$

For these data, the proposition asserts the conjunction of:

1. if `ρ` is simple, then `transp e ρ` is simple;
2. for every polynomial `f : K[X]`, if `HasLabelO O ρ f` holds, then `HasLabelO O (transp e ρ) f` holds.

Here `transp e ρ` and `HasLabelO` are the corresponding reference notions; the definition only states their preservation under the transported representation.

## D3. `Formalism.IrreducibleCountingLemmas.TYPES.HCDisjointO`

Let `K` and `C` be as in Setting, and let `O : LabelMap K C` be the explicit parameter. The definition `Formalism.IrreducibleCountingLemmas.TYPES.HCDisjointO` applied to `O` is the following proposition.

It quantifies explicitly over:

- a natural number `n`;
- a function `b : Fin n → Fin 2`;
- two families `τ` and `τ₁`, indexed by `c : Fin 2`, where for each `c`,
  

$$
\tau(c),\ \tau_1(c) : \mathrm{FDRep}_{\mathbb C}\bigl(\mathrm{GL}(\{i : Fin n \mid b(i)=c\},K)\bigr);
$$

- a function `f : Fin 2 → K[X]`.

The hypotheses, in order, are:

1. `b` is surjective;
2. for every `c : Fin 2`, all of the following hold:
   - `τ(c)` is simple;
   - `τ₁(c)` is simple;
   - `HasLabelO O (τ(c)) (f(c))`;
   - `HasLabelO O (τ₁(c)) (f(c))`;
3. the polynomials `f(0)` and `f(1)` are coprime in `K[X]`.

Under these hypotheses, the conclusion is the conjunction of two statements.

First, there exists a finite-dimensional complex representation

$$
\sigma : \mathrm{FDRep}_{\mathbb C}(\mathrm{GL}(Fin n,K))
$$

such that `σ` is simple and the representation underlying `σ` is isomorphic, in the sense of D1, to the reference representation `hcRep K b τ`.

Second, if the reference representation `hcRep K b τ` is isomorphic, in the sense of D1, to `hcRep K b τ₁`, then for every `c : Fin 2`, the representation underlying `τ(c)` is isomorphic, again in the sense of D1, to the representation underlying `τ₁(c)`.
