---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/IsCompletedStrictHens.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.Sp", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.spMap", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.PSpace", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsNormalScheme"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6b4def9b35d3385f62226af5140017ed81999ab19872e75d7477904e6676ca4d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 3, "verified": 4, "wrong": 1}
---

# Setting

This is a noncomputable section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens `AlgebraicGeometry` and `CategoryTheory`, and locally enables the instance `MvPolynomial.gradedAlgebra`.

All ring types occurring below lie in the universe `Type` (that is, `Type 0`), not in an arbitrary universe. All schemes occurring below lie in `Scheme.{0}`. Morphisms are morphisms in the category of schemes. No other ambient variables or assumptions are introduced. All listed declarations are abbreviations, definitions, or a structure; none is a theorem or instance requiring a proof.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Sp`

For an explicit type $R$ in `Type` with an implicit commutative-ring structure, `Sp R` is the scheme $\operatorname{Spec} R$, more precisely the spectrum of $R$ viewed as an object of the category of commutative rings. It is an abbreviation whose value has type `Scheme.{0}`.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.spMap`

For implicit types $R$ and $R'$ in `Type`, implicit commutative-ring structures on them, and an explicit ring homomorphism $f : R \to R'$, `spMap f` is the induced morphism of schemes

$$
\operatorname{Sp} R' \longrightarrow \operatorname{Sp} R.
$$

It is the morphism obtained by applying the spectrum functor to $f$, viewing $f$ as a morphism of commutative ring objects. This is an abbreviation; no proof is involved.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PSpace`

For an explicit type $R$ in `Type` with an implicit commutative-ring structure, and an explicit natural number $N$, `PSpace R N` is the scheme

$$
\operatorname{Proj}\bigl(\texttt{MvPolynomial.homogeneousSubmodule}(\operatorname{Fin}(N+1),R)\bigr).
$$

In words, it is the projective spectrum of the homogeneous submodule for the standard grading of the multivariable polynomial ring with variables indexed by $\operatorname{Fin}(N+1)$ over $R$. It is an abbreviation whose value has type `Scheme.{0}`.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PSpace.str`

For an explicit type $R$ in `Type` with an implicit commutative-ring structure, and an explicit natural number $N$, `PSpace.str R N` is a morphism

$$
\operatorname{PSpace} R N \longrightarrow \operatorname{Sp} R.
$$

It is defined as the composite of two morphisms. First, the canonical morphism `Proj.toSpecZero` associated to the same homogeneous submodule gives a morphism from $\operatorname{PSpace} R N$ to the spectrum of the degree-zero component of that homogeneous submodule. Second, `spMap` applied to the canonical algebra map from $R$ to that degree-zero component gives a morphism from that spectrum to $\operatorname{Sp} R$. The composite is the structure morphism. This is a definition; no proof is involved.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsProjOver`

For an implicit type $R$ in `Type` with an implicit commutative-ring structure, an implicit scheme $X$ in `Scheme.{0}`, and an explicit morphism $f : X \to \operatorname{Sp} R$, the proposition `IsProjOver f` states that there exist a natural number $N$ and a morphism

$$
i : X \longrightarrow \operatorname{PSpace} R N
$$

such that $i$ is a closed immersion and

$$
i \mathbin{;}\operatorname{PSpace.str} R N = f.
$$

Here the composition means first $i$, then the structure morphism $\operatorname{PSpace.str} R N$. This is a definition of a proposition; no proof is involved.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsQProjOver`

For an implicit type $R$ in `Type` with an implicit commutative-ring structure, an implicit scheme $X$ in `Scheme.{0}`, and an explicit morphism $f : X \to \operatorname{Sp} R$, the proposition `IsQProjOver f` states that there exist a natural number $N$ and a morphism

$$
i : X \longrightarrow \operatorname{PSpace} R N
$$

such that $i$ is an immersion, $i$ is quasi-compact, and

$$
i \mathbin{;}\operatorname{PSpace.str} R N = f.
$$

This is a definition of a proposition; no proof is involved.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsNormalScheme`

For an explicit scheme $X$ in `Scheme.{0}`, the proposition `IsNormalScheme X` states that for every point $x$ of $X$, the stalk of the structure presheaf at $x$ is a domain and is integrally closed:

$$
\forall x : X,\quad \operatorname{IsDomain}(X.\mathrm{presheaf}.\mathrm{stalk}\,x)
\ \wedge\
\operatorname{IsIntegrallyClosed}(X.\mathrm{presheaf}.\mathrm{stalk}\,x).
$$

This is a definition of a proposition; no proof is involved.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsCompletedStrictHens`

For explicit types $A$ and $R$ in `Type`, with implicit typeclass assumptions in the following order:

$$
[\operatorname{CommRing} A],\quad
[\operatorname{IsLocalRing} A],\quad
[\operatorname{CommRing} R],\quad
[\operatorname{IsLocalRing} R],\quad
[\operatorname{Algebra} A R],\quad
[\operatorname{IsLocalHom}(\operatorname{algebraMap} A R)],
$$

the structure `IsCompletedStrictHens A R` is a `Prop`-valued structure, hence a predicate on the local algebra $A \to R$. It has five fields, in order:

1. `noeth`: $R$ is a Noetherian ring, stated as `IsNoetherianRing R`.
2. `complete`: $R$ is complete with respect to its maximal ideal, stated as `IsAdicComplete (IsLocalRing.maximalIdeal R) R`.
3. `flat`: $R$ is flat as an $A$-module, stated as `Module.Flat A R`.
4. `unram`: the extension of the maximal ideal of $A$ along the algebra map equals the maximal ideal of $R$:
   

$$
(\operatorname{IsLocalRing.maximalIdeal} A).\mathrm{map}(\operatorname{algebraMap} A R)
   =
   \operatorname{IsLocalRing.maximalIdeal} R.
$$

5. `res`: the residue field of $R$ is a separable closure of the residue field of $A$, stated as
   

$$
\operatorname{IsSepClosure}
   (\operatorname{IsLocalRing.ResidueField} A)
   (\operatorname{IsLocalRing.ResidueField} R).
$$

This is a structure declaration; no proof is involved.
