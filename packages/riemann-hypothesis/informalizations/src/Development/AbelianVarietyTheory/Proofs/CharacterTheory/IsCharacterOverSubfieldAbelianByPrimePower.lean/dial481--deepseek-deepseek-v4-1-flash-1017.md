---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldAbelianByPrimePower.lean"
declarations: ["GlobalTheory.BI.isChar_of_abByP"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "492ce994d1a27d10c011b9e72bbde52e1c85262cac792e2a8920203ae2769808", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `GlobalTheory.BI` and works in the namespace `GlobalTheory.BI`. It introduces no module-wide variables, section variables, or notation. The only declaration is a theorem, so nothing is noncomputable.

All type parameters appearing in the declaration are declared as `Type` (not as an arbitrary universe `Type u`). In particular, the fields $K,L$ and the group $G$ are all in `Type`. The statement uses the given algebra structure from $K$ to $L$, and for `IsChar L L` it uses the canonical algebra structure of $L$ over itself.

## D1. `GlobalTheory.BI.isChar_of_abByP`

### Statement

Let $K$ and $L$ be types in `Type`. Assume:

1. $K$ is a field;
2. $L$ is a field;
3. $L$ is a $K$-algebra;
4. $K$ has characteristic zero;
5. $L$ has characteristic zero;
6. $L$ is algebraically closed.

Let $m$ be a natural number and let $\zeta\in K$. Assume $m\neq 0$ and that $\zeta$ is a primitive $m$-th root of unity, i.e. `IsPrimitiveRoot ζ m`.

Let $G$ be a type in `Type` with a group structure, and assume $G$ is finite. Assume also:

- $g^m=1$ for every $g\in G$;
- `AbByP G` holds.

Finally, let $\chi:G\to L$. If `IsChar L L χ`, then `IsChar K L χ`.

Thus the theorem states: under the above hypotheses, every $L$-valued character of $G$ over $L$ is also a character over $K$.

### Proof

The proof fixes $K,L,m,\zeta$ and the assumptions above. It first proves an auxiliary statement by strong induction on a natural number $n$:

For every finite group $G$ with $|G|=n$, if $g^m=1$ for all $g\in G$, if `AbByP G` holds, and if $\chi:G\to L$ satisfies `IsChar L L χ`, then `IsChar K L χ`.

In the induction step, let $G$ be finite with $|G|=n$. To show that $\chi$ is a $K$-character, the proof invokes `GlobalTheory.T.isCharacterOverSubfield_induction_irreducible` with the base field and coefficient field both taken to be $L$, and with target property

$$
Q(a) \;=\; \texttt{IsChar K L a}.
$$

This reduces the claim for the $L$-character $\chi$ to two requirements:

1. $Q(0)$ holds;
2. if $\varphi$ is an irreducible $L$-character and $c$ is an $L$-character with $Q(c)$, then $Q(\varphi+c)$ holds.

The first requirement, $Q(0)$, is supplied by the first part of
`GlobalTheory.T.isCharacterOverSubfield_zero_and_add K L G`.

For the second requirement, take $\varphi$ and $c$ with `IsIrrChar L L φ`, `IsChar L L c`, and `IsChar K L c`. The proof must show `IsChar K L (φ+c)`. It first proves `IsChar K L φ` by applying
`GlobalTheory.T.irreducibleCharacter_linear_or_induced_abelianByPrimePower L G φ`,
using `AbByP G` and `IsIrrChar L L φ`. This gives two cases.

- **Linear case.** There is a multiplicative character $\lambda:G\to L^\times$ such that $\varphi(g)=\lambda(g)$ for all $g$. The proof rewrites $\varphi$ as the function $g\mapsto \lambda(g)$ and applies
  `GlobalTheory.T.isCharacterOverSubfield_linear_of_primitiveRoot K L G m ζ λ`,
  using $m\neq0$, `IsPrimitiveRoot ζ m`, and the hypothesis $g^m=1$ for all $g$. This yields `IsChar K L φ`.

- **Induced case.** There are a proper subgroup $T<G$, so $T\neq\top$, and an $L$-character $\psi:T\to L$ such that $\varphi=\texttt{ind}_T\psi$. The proof shows $|T|<n$. Indeed, $|T|\le |G|=n$ by `Subgroup.card_le_card_group`; if $|T|=|G|$, then $T=\top$ by `Subgroup.eq_top_of_card_eq`, contradicting $T\neq\top$. Hence $|T|<|G|=n$. The exponent condition $g^m=1$ restricts from $G$ to $T$. The property `AbByP T` follows from `GlobalTheory.T.isAbelianByPrimePowerGroup_subgroup G T`, applied to `AbByP G`. The strong induction hypothesis is then applied to the subgroup $T$ and the character $\psi$, giving `IsChar K L ψ`. Then
  `GlobalTheory.T.isCharacterOverSubfield_inducedClassFunction K L G T ψ`
  turns this into `IsChar K L (ind_T ψ)`, i.e. `IsChar K L φ`.

After obtaining `IsChar K L φ` in either case, the proof combines it with the already known `IsChar K L c` using the second part of
`GlobalTheory.T.isCharacterOverSubfield_zero_and_add K L G`
to obtain `IsChar K L (φ+c)`. This proves the required closure property.

The induction principle `isCharacterOverSubfield_induction_irreducible` now yields $Q(\chi)$, that is, `IsChar K L χ`, from the hypothesis `IsChar L L χ`. This completes the auxiliary strong-induction claim.

Finally, the theorem is obtained by applying the auxiliary claim to the given finite group $G$ with $n=|G|$; the equality $|G|=|G|$ is reflexive.
