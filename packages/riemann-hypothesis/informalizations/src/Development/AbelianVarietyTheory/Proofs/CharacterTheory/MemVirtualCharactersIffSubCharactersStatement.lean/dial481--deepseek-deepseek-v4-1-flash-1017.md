---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/MemVirtualCharactersIffSubCharactersStatement.lean"
declarations: ["GlobalTheory.T.mem_virtualCharacters_iff_sub_characters"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7feee21c35fb7a91937616947109d18b6dbe0f997e21a39aad68515848c8d42d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so the unqualified names `Virt` and `IsChar` in the declaration refer to `GlobalTheory.BI.Virt` and `GlobalTheory.BI.IsChar`.

The declaration has no ambient variables or assumptions outside its own binders. The types $K$, $L$, and $G$ are required to lie in `Type`; they are not universe-polymorphic in this statement. The theorem is a proposition, not a definition or instance, and there is no noncomputable definition in the module. The proof is elaborated with the local setting `maxHeartbeats 1000000`.

## D1. `GlobalTheory.T.mem_virtualCharacters_iff_sub_characters`

For any types $K$ and $L$ in `Type`, with field structures on $K$ and $L$ and an algebra structure of $K$ over $L$, any type $G$ in `Type` with a group structure, and any function $f : G \to L$, the theorem states

$$
f \in \operatorname{Virt}(K,L,G)
\iff
\exists a,b : G \to L,\ 
\operatorname{IsChar}(K,L,a)
\land
\operatorname{IsChar}(K,L,b)
\land
f = a - b.
$$

Here $K$, $L$, $G$, and $f$ are explicit parameters, while the assumptions `Field K`, `Field L`, `Algebra K L`, and `Group G` are instance arguments. The subtraction $a-b$ is the pointwise subtraction of functions into the field $L$. The names `Virt` and `IsChar` are the declarations `GlobalTheory.BI.Virt` and `GlobalTheory.BI.IsChar`.

The proof is an immediate direct application of `GlobalTheory.BI.mem_virt_iff_sub`, whose statement has exactly the same quantified hypotheses and the same equivalence. The proof first attempts a direct exact application of that theorem; the fallback branches introduce the quantified parameters and apply the same theorem, discharging the field, algebra, and group assumptions. No other earlier result is used.
