---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IrreducibleCharacterLinearOrInducedAbelianByPrimStatement.lean"
declarations: ["GlobalTheory.T.irreducibleCharacter_linear_or_induced_abelianByPrimePower"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6373545891fc5e7ce2435aa054789f8fad799a78abdf64a4cf5954c91046c761", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so unqualified names in the declaration refer to that namespace. The single theorem is placed in the namespace `GlobalTheory.T` with full name `GlobalTheory.T.irreducibleCharacter_linear_or_induced_abelianByPrimePower`. There are no ambient variables: all parameters are bound in the theorem. The types $L$ and $G$ are explicitly types in universe $0$ (`Type`), not arbitrary universe variables. The declaration is not marked noncomputable. For elaboration only, a large heartbeat limit is set for the declaration; this has no mathematical content.

## D1. `GlobalTheory.T.irreducibleCharacter_linear_or_induced_abelianByPrimePower`

The theorem is universally quantified, in order, over:

- a type $L$ with a field structure, characteristic zero, and algebraic closure;
- a type $G$ with a group structure and finiteness;
- a function $\chi : G \to L$;
- a proof of `GlobalTheory.BI.AbByP G`;
- a proof of `GlobalTheory.BI.IsIrrChar L L χ`.

Under these hypotheses, the conclusion is the following disjunction.

Either there exists a group homomorphism

$$
\lambda : G \to L^\times
$$

such that for every $g \in G$,

$$
\chi(g) = \lambda(g)
$$

where $\lambda(g)$ is regarded as an element of $L$ via the natural coercion from units to the field.

Or there exists a subgroup $T \le G$ with $T \ne \top$, and there exists a function

$$
\psi : T \to L
$$

such that $\psi$ satisfies `GlobalTheory.BI.IsChar L L`, and

$$
\chi = \operatorname{ind}_T \psi,
$$

where $\operatorname{ind}_T \psi$ is `GlobalTheory.BI.ind T ψ`, viewed as a function $G \to L$.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.irrChar_linear_or_induced`, whose statement has the same conclusion and the same hypotheses. The tactic first tries to close the goal by exactly applying this earlier theorem, with explicit arguments if necessary; otherwise it introduces all quantified variables and the two hypotheses and applies the same theorem, discharging the remaining assumptions by hypothesis. No other mathematical argument or earlier result is used.
