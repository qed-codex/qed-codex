---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/LinearMapShortExactCommuteStatement.lean"
declarations: ["GlobalTheory.T.linear_map_short_exact_commute"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5b3bcb6343647765ecf2474a930e711df58ad464dbf2e3c49551782996dc96d3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains exactly one declaration, the theorem whose full name is `GlobalTheory.T.linear_map_short_exact_commute`. There are no ambient variables, namespaces, notations, definitions, structures, classes, or instances declared outside the theorem itself.

The theorem quantifies over a field $K$ and finite-dimensional $K$-vector spaces $U,V,W$. In the Lean signature, the types $K,U,V,W$ are all written as types in `Type`; their field, additive-group, module, and finite-dimensional structures are implicit typeclass arguments. The maps and hypotheses listed below are explicit arguments. No noncomputable definition is introduced.

## D1. `GlobalTheory.T.linear_map_short_exact_commute`

For every field $K$, every finite-dimensional $K$-vector space $U$, every finite-dimensional $K$-vector space $V$, and every finite-dimensional $K$-vector space $W$, let

$$
i:U\to V,\qquad p:V\to W,\qquad a:U\to U,\qquad b:V\to V,\qquad c:W\to W
$$

be $K$-linear maps. Assume, in this order:

1. $i$ is injective.
2. $p$ is surjective.
3. $\operatorname{range}(i)=\ker(p)$.
4. $b\circ i = i\circ a$.
5. $p\circ b = c\circ p$.

Then

$$
\operatorname{tr}_{V/K}(b)
=
\operatorname{tr}_{U/K}(a)+\operatorname{tr}_{W/K}(c),
$$

where $\operatorname{tr}_{V/K}(b)$ denotes the trace over $K$ of the endomorphism $b$ of $V$, and similarly for $a$ and $c$.

The proof is a direct application of the earlier theorem `GlobalTheory.trace_eq_add_of_shortExact`. That theorem has exactly the same parameters $K,U,V,W,i,p,a,b,c$ and the same five hypotheses, and its conclusion is precisely the displayed trace equality. The source proof first attempts to close the goal by applying `GlobalTheory.trace_eq_add_of_shortExact` directly; its fallback branch introduces the universally quantified parameters and hypotheses and applies the same theorem, discharging each hypothesis by assumption. No other earlier results are used.
