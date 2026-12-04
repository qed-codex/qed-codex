---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/CommonMajorizingLattice.lean"
declarations: ["UpperTheory.Reformulated.B.CommonMajorizingLattice.majLattice_common"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5feb4c1fc3b6ea566e9c950ff5654eefc4a66bcd64d1555b3fa295364d2527ff", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains one theorem, whose full name is `UpperTheory.Reformulated.B.CommonMajorizingLattice.majLattice_common`, in the namespace `UpperTheory.Reformulated.B.CommonMajorizingLattice`.

The theorem is universe-polymorphic in a universe level `u_1`. It quantifies over a type $K$ lying in `Type u_1`, together with typeclass assumptions `Field K` and `NumberField K`. The parameter $K$ and the two typeclass assumptions are implicit; the finite set parameter $t : \mathrm{Finset}\,K$ is explicit. No notation is introduced. The declaration is a theorem, not a noncomputable definition.

## D1. `UpperTheory.Reformulated.B.CommonMajorizingLattice.majLattice_common`

Let $K$ be a type in universe `u_1`, equipped with a field structure and a number-field structure. For every finite set $t$ of elements of $K$, there exists an integer $d \in \mathbb Z$ such that:

1. $d \ne 0$;
2. for every $a \in t$, the element
   

$$
(\iota(d)) \cdot a
$$

   is integral over $\mathbb Z$. Here $\iota : \mathbb Z \to K$ is the canonical integer cast to $K$, and the product is taken in $K$.

Equivalently, the conclusion is

$$
\exists d \in \mathbb Z,\ d \ne 0 \ \land\ \forall a \in t,\ \operatorname{IsIntegral}_{\mathbb Z}\big((\iota(d))a\big).
$$

In the proof, one first introduces $K$, its field and number-field structures, and the finite set $t$. Then one applies the lemma `exists_integral_multiples` with base ring $\mathbb Z$, fraction field $\mathbb Q$, and the given finite set $t$. This produces a nonzero integer $d$ and a proof that for every $a \in t$, the integer scalar multiple $d \bullet a$ is integral over $\mathbb Z$. For each such $a$, the identity `zsmul_eq_mul` rewrites the integer scalar multiple $d \bullet a$ as the product of the canonical image of $d$ in $K$ with $a$. Combining the chosen $d$, its nonzero proof, and these pointwise integrality proofs gives the stated existential result.
