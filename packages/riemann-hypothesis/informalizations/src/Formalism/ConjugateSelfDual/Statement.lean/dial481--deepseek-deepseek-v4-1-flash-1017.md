---
module: "src/Formalism/ConjugateSelfDual/Statement.lean"
declarations: ["Formalism.ConjugateSelfDual.G", "Formalism.ConjugateSelfDual.Qbar", "Formalism.ConjugateSelfDual.IsPlaceOver", "Formalism.ConjugateSelfDual.normV", "Formalism.ConjugateSelfDual.Inertia", "Formalism.ConjugateSelfDual.IsFrob"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "46aabea6a077a1b8c1634e0d618374b67d98eb340ffa28d44dd36dbb4daddee9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.ConjugateSelfDual`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `Polynomial`, and `Filter`, and the scoped namespaces `ModularForm` and `MatrixGroups`. No new notation is introduced.

All type parameters are written as arbitrary universe types, i.e. each is of the form `Type*`; none is required to lie specifically in `Type`.

Declarations D1–D3 are outside the `places` section. Declarations D4–D7 lie inside a section with implicit variables `F` and `Ω`, together with the assumptions that `F` is a field, `F` is a number field, `Ω` is a field, and `Ω` is an algebra over `F`. Thus in D4–D7, `F` and `Ω` are implicit section parameters; the parameters explicitly listed in each declaration are the ones shown.

There are no theorems or instances in this module; all declarations listed are abbreviations or definitions.

## D1. `Formalism.ConjugateSelfDual.G`

This is an abbreviation. Its explicit parameters are `F : Type*` and `Ω : Type*`. Its implicit assumptions are that `F` is a field, that `Ω` is a field, and that `Ω` is an algebra over `F`. It defines

$$
G(F,\Omega)=\operatorname{Aut}_{F}(\Omega),
$$

the type of `F`-algebra automorphisms of `Ω`, equivalently the type of ring equivalences from `Ω` to itself that fix `F`.

## D2. `Formalism.ConjugateSelfDual.Qbar`

This is an abbreviation. Its explicit parameter is `l : ℕ`, and its implicit assumption is that `l` is prime. It defines

$$
Qbar(l)=\operatorname{PadicAlgCl}(l),
$$

the `l`-adic algebraic closure type.

## D3. `Formalism.ConjugateSelfDual.cyc`

This is a definition. Its explicit parameters are `F : Type*`, `Ω : Type*`, and `l : ℕ`. Its implicit assumptions are that `F` is a field, that `Ω` is a field, that `Ω` is an algebra over `F`, and that `l` is prime. It defines a monoid homomorphism

$$
\operatorname{cyc}\colon G(F,\Omega)\longrightarrow (Qbar(l))^{\times}.
$$

The definition is the following composite. First, an `F`-algebra automorphism of `Ω` is regarded as an underlying ring automorphism of `Ω`. Second, the cyclotomic character at `l` for `Ω` is applied, producing a unit of the `l`-adic integers. Third, the induced map on units from the ring homomorphism

$$
\mathbb Z_l \longrightarrow \mathbb Q_l \longrightarrow \operatorname{PadicAlgCl}(l)
$$

is applied, where the first arrow is the canonical coercion from the `l`-adic integers to the `l`-adic numbers and the second is the algebra map from `ℚ_l` to the `l`-adic algebraic closure. Thus, for an `F`-algebra automorphism `σ` of `Ω`, the value `cyc σ` is the unit of `Qbar(l)` obtained by applying this composite ring homomorphism to the cyclotomic-character unit attached to the underlying ring automorphism of `σ`.

## D4. `Formalism.ConjugateSelfDual.IsPlaceOver`

This is a definition in the `places` section. Its explicit parameters are

$$
A : \operatorname{ValuationSubring}(\Omega),\qquad
v : \operatorname{HeightOneSpectrum}(\mathfrak o_F).
$$

It defines a proposition $\operatorname{IsPlaceOver}(A,v)$, namely:

$$
\operatorname{IsPlaceOver}(A,v)
\iff
\forall x\in \mathfrak o_F,\quad
A.\mathrm{valuation}\bigl(\operatorname{algebraMap}_{F\to\Omega}(x)\bigr)<1
\leftrightarrow
x\in v.\mathrm{asIdeal}.
$$

Here $x$ is first regarded as an element of `F` via the coercion from the ring of integers, then mapped to `Ω` by the algebra map. The inequality `<1` is taken in the value group of the valuation attached to the valuation subring `A`.

## D5. `Formalism.ConjugateSelfDual.normV`

This is a definition in the `places` section. Its explicit parameter is

$$
v : \operatorname{HeightOneSpectrum}(\mathfrak o_F).
$$

It defines the natural number

$$
\operatorname{normV}(v)
=
\operatorname{Nat.card}\bigl(\mathfrak o_F \big/ v.\mathrm{asIdeal}\bigr).
$$

Thus it is the cardinality, as a natural number, of the quotient ring of the ring of integers of `F` by the ideal `v.asIdeal`.

## D6. `Formalism.ConjugateSelfDual.Inertia`

This is a definition in the `places` section. Its explicit parameter is

$$
A : \operatorname{ValuationSubring}(\Omega).
$$

It defines a set of elements of $G(F,\Omega)$:

$$
\operatorname{Inertia}(A)
=
\{\sigma\in G(F,\Omega)\mid
\sigma\in A.\mathrm{decompositionSubgroup}_{F}
\ \wedge\
\forall x\in\Omega,\;
A.\mathrm{valuation}(x)\le 1
\to
A.\mathrm{valuation}(\sigma x - x)<1
\}.
$$

Here $A.\mathrm{decompositionSubgroup}_{F}$ denotes the decomposition subgroup over `F` attached to `A`, and $\sigma x$ denotes the action of the automorphism `σ` on `x`.

## D7. `Formalism.ConjugateSelfDual.IsFrob`

This is a definition in the `places` section. Its explicit parameters are

$$
A : \operatorname{ValuationSubring}(\Omega),\qquad
q : \mathbb N,\qquad
\sigma : G(F,\Omega).
$$

It defines a proposition $\operatorname{IsFrob}(A,q,\sigma)$ by

$$
\operatorname{IsFrob}(A,q,\sigma)
\iff
\sigma\in A.\mathrm{decompositionSubgroup}_{F}
\ \wedge\
\forall x\in\Omega,\;
A.\mathrm{valuation}(x)\le 1
\to
A.\mathrm{valuation}(\sigma x - x^{q})<1.
$$

Here $x^{q}$ is the `q`-th power of `x` in `Ω`. There is no assumption that `q` is prime.
