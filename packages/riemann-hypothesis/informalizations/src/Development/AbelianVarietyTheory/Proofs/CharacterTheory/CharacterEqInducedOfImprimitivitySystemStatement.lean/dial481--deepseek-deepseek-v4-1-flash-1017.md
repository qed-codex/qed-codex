---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CharacterEqInducedOfImprimitivitySystemStatement.lean"
declarations: ["GlobalTheory.T.character_eq_induced_of_imprimitivity_system"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9741450faf44bad35422ddb6a4e8f75154d52d197db9ce2bf41ca612b4a6b4f2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so unqualified names from that namespace are available in the source. The only declaration is a theorem whose full name is `GlobalTheory.T.character_eq_induced_of_imprimitivity_system`; it is declared at the root with that qualified name. There are no ambient section variables or global assumptions outside the theorem. A local heartbeat limit is raised for the proof, but this does not affect the mathematical statement.

The types $L$, $G$, and $V$ are each explicitly types in `Type` (not arbitrary universe variables). The field $L$ has characteristic zero, $G$ is a finite group, and $V$ is a finite-dimensional $L$-vector space. The theorem is not an instance and is not marked noncomputable. No new notation is introduced.

## D1. `GlobalTheory.T.character_eq_induced_of_imprimitivity_system`

Let $L$ be a type in `Type` with a field structure and with characteristic zero. Let $G$ be a type in `Type` with a group structure and with $G$ finite. Let $V$ be a type in `Type` with an additive commutative group structure, an $L$-module structure, and finite dimension over $L$. Let $\rho$ be a representation of $G$ on $V$ over $L$, let $T$ be a subgroup of $G$, and let $e$ be an $L$-linear endomorphism of $V$.

Assume, in order:

1. $\rho$ is irreducible.
2. $e \ne 0$.
3. $e \circ e = e$.
4. For every $t \in T$, $\rho(t) \circ e = e \circ \rho(t)$.
5. For every $g \notin T$, $e \circ \rho(g) \circ e = 0$.

Then there exists a function $\psi : T \to L$ such that:

- $\psi$ satisfies `GlobalTheory.BI.IsChar L L` with $T$ regarded as the ambient group, and
- for every $g \in G$, the character of $\rho$ at $g$ equals the value at $g$ of the induced function `GlobalTheory.BI.ind` applied to the subgroup $T$ and to $\psi$.

In symbols, the conclusion is

$$
\exists \psi : T \to L,\quad
\operatorname{IsChar}_{L,L}(\psi)
\ \wedge\
\forall g \in G,\ \rho.\mathrm{character}(g)
= \operatorname{ind}(T,\psi)(g),
$$

where $\operatorname{IsChar}_{L,L}$ is `GlobalTheory.BI.IsChar L L` and $\operatorname{ind}$ is `GlobalTheory.BI.ind`. The predicate is `IsChar`, not `IsIrrChar`; the theorem does not assert that the witness $\psi$ is irreducible.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.character_eq_ind_of_imprimitive` with the same arguments $L,G,V,\rho,T,e$ and the same five hypotheses. That cited theorem has the same conclusion, with the witness type inferred as $T \to L$. The tactic proof first attempts an exact application of the cited theorem, then an implicit application, and otherwise introduces the five hypotheses and applies the cited theorem, discharging each premise by the corresponding assumption. No other results are used.
