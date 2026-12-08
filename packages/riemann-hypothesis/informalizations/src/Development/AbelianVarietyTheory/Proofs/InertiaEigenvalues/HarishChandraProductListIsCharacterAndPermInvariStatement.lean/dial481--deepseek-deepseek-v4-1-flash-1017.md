---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraProductListIsCharacterAndPermInvariStatement.lean"
declarations: ["GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7a54f105f3d5910a1960854ac195c378c328bf4f9b733b3c78ff34cc645f06d0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module has no global section variables. It opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and it opens the scoped `Classical` notation. The only declaration is a theorem in the namespace `GlobalTheory.T`; no new definitions, structures, or instances are introduced, so there are no computability attributes attached to definitions.

All quantified objects are ordinary types in `Type`: the number $g$ is a natural number, `Pc g` is a type, lists of elements of `Pc g` are types, and the functions involved have codomain $\mathbb C$. The assumption `[Fact g.Prime]` is an implicit typeclass assumption saying that $g$ is prime. The theorem is elaborated with a raised heartbeat limit; this affects only elaboration and has no mathematical content.

## D1. `GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant`

For every natural number $g$, assuming implicitly that $g$ is prime, for every two lists $L$ and $L'$ of elements of `Pc g` and every natural number $n$, the following statement holds.

Assume first that

$$
n = \operatorname{degL}(L),
$$

where `degL` is the sum of the first components of the entries of $L$. Assume also that every entry $p$ of $L$ has the property that its second component $p.2$ is a character, i.e.

$$
\forall p \in L,\quad \operatorname{IsChar}(p.2).
$$

Then the conclusion is the conjunction of the following two assertions:

1. $\operatorname{IsChar}\bigl(\operatorname{hcL}(L,n)\bigr)$. Here $\operatorname{hcL}(L,n)$ is the complex-valued function on `Gn g n` obtained by the recursive construction `hcL` applied to the list $L$ and the degree $n$.
2. If $L$ is a permutation of $L'$, then

$$
\operatorname{hcL}(L,n) = \operatorname{hcL}(L',n),
$$

as functions on `Gn g n`.

The proof is a direct application of the reference theorem `GlobalTheory.gl_list_product_perm_char`. That theorem has exactly the same quantified parameters, the same hypothesis $n = \operatorname{degL}(L)$, the same hypothesis that every second component in $L$ is a character, and the same conclusion: the character property of `hcL L n` together with invariance of `hcL L n` under permutations of the list. The proof introduces the stated variables and applies this reference theorem, discharging its two hypotheses with the two assumptions given in the statement. No other mathematical argument is used.
