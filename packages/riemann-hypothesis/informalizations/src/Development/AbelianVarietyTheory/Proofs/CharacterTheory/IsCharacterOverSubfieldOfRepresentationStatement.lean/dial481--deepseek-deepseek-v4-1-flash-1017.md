---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldOfRepresentationStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_of_representation"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1a0f01a3a8ab6006e1499af69236d29d1576e26524792a4874828cb66c45aba4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`. The sole declaration has full name `GlobalTheory.T.isCharacterOverSubfield_of_representation` and is a theorem, not a definition or instance. There are no section variables; all parameters are quantified in the theorem itself.

All four type variables $K,L,G,V$ are required to lie in `Type` (universe 0), not in arbitrary universes. The assumptions are, in order: $K$ is a field, $L$ is a field, $L$ is a $K$-algebra, $G$ is a group, $V$ is an additive commutative group, $V$ is a $K$-module, and $V$ is finite-dimensional over $K$. The theorem also takes a representation $\rho$ of $G$ on $V$ over $K$. The explicit parameters are $K,L,G,V,\rho$, in that order; the field, algebra, group, module, additive-group, and finite-dimensionality assumptions are instance-implicit typeclass arguments.

No notation is introduced. A scoped `maxHeartbeats` option of 1000000 is set for the declaration; it has no mathematical effect. The theorem is not marked noncomputable.

## D1. `GlobalTheory.T.isCharacterOverSubfield_of_representation`

Let $K$ and $L$ be types in `Type` with field structures, and suppose $L$ is a $K$-algebra. Let $G$ be a type in `Type` with a group structure. Let $V$ be a type in `Type` with an additive commutative group structure, a $K$-module structure, and finite-dimensionality over $K$. Let $\rho$ be a representation of $G$ on $V$ over $K$.

The theorem states the conjunction of the following two assertions:

1. The predicate `GlobalTheory.BI.IsChar` holds for $K$, $L$, and the function from $G$ to $L$ sending each $g$ to the image under the algebra map $K \to L$ of the value of the character of $\rho$ at $g$.
2. If $\rho$ is irreducible, then the predicate `GlobalTheory.BI.IsIrrChar` holds for $K$, $L$, and that same function.

Equivalently, the theorem says that the algebra-map pushforward of the $K$-valued character of $\rho$ is a character over $L$, and if $\rho$ is irreducible then that pushforward is an irreducible character over $L$.

The proof is a direct application of the earlier result `GlobalTheory.BI.isChar_and_isIrrChar_of_rep`, whose hypotheses and conclusion are exactly the same. The proof first tries the direct exact application of that theorem; if necessary, it introduces the universally quantified parameters and applies the same theorem, discharging the typeclass assumptions by assumption. No other earlier result is used. Since the cited theorem already supplies both the character statement and the implication to the irreducible character statement, there is no further combination of lemmas.
