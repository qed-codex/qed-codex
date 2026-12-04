---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ExistsNsmulIntegersMem.lean"
declarations: ["GlobalTheory.NsmulIntegersMembership.valued_absNorm_lt_one"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "15b022ad8560d3a70953dba1b0476a674d886e706c8dc5b19b460916627aa6dd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `IsDedekindDomain` and `NumberField`. Its only declaration lies in the namespace `GlobalTheory.NsmulIntegersMembership`.

There are no ambient section variables. The declaration introduces its own parameter $F$, which is a type in `Type` (universe $0$, not an arbitrary higher universe), equipped with the typeclass assumptions that $F$ is a field and a number field. The notation $\mathcal O_F$ denotes the ring of integers of $F$. For a height-one prime spectrum $v$ of $\mathcal O_F$, the field $v.asIdeal$ is the underlying height-one prime ideal, and $v.adicCompletion(F)$ is the adic completion of $F$ at $v$. The symbol `Valued.v` denotes the canonical valuation on this completion.

The module contains no definitions, structures, classes, or instances, and marks nothing as noncomputable.

## D1. `GlobalTheory.NsmulIntegersMembership.valued_absNorm_lt_one`

Let $F$ be a type in `Type` with `[Field F]` and `[NumberField F]`, and let $v$ be an explicit element of `HeightOneSpectrum (𝓞 F)`. Put

$$
N=\operatorname{Ideal.absNorm}(v.asIdeal)\in \mathbb N .
$$

The theorem states that the image of $N$ under the natural-number cast into the adic completion $v.adicCompletion(F)$ has valuation strictly less than $1$:

$$
\operatorname{Valued.v}\!\left( (N:\mathbb N)\ \text{cast into } v.adicCompletion(F)\right)<1.
$$

There are no further hypotheses. The parameters $F$ and $v$ are explicit; the field and number-field structures are typeclass arguments.

Proof description:

1. First consider the natural number $N$ as an element of $\mathcal O_F$, and then as an element of $F$. The result `Ideal.absNorm_mem v.asIdeal` shows that this element lies in the ideal $v.asIdeal$. Using `v.valuation_lt_one_iff_mem` for the height-one prime $v$, the proof obtains
   

$$
v.valuation(F)\bigl((N:\mathcal O_F):F\bigr)<1.
$$

2. Next, apply `v.valuedAdicCompletion_eq_valuation'` to the element $N$ viewed in $F$. This gives the equality
   

$$
\operatorname{Valued.v}\!\left(\operatorname{algebraMap}\bigl(F,v.adicCompletion(F)\bigr)(N:F)\right)
   =
   v.valuation(F)(N:F).
$$

3. The proof also uses `map_natCast` to show that casting $N$ directly into $v.adicCompletion(F)$ agrees with first casting $N$ to $F$ and then applying the algebra map:
   

$$
(N:\mathbb N)\ \text{in }v.adicCompletion(F)
   =
   \operatorname{algebraMap}\bigl(F,v.adicCompletion(F)\bigr)(N:F).
$$

4. Rewriting the goal by this equality and then applying `lt_of_eq_of_lt` with the equality from step 2 reduces the target to the inequality
   

$$
v.valuation(F)(N:F)<1.
$$

   The earlier inequality from step 1 is stated with the intermediate cast through $\mathcal O_F$; `simpa` normalizes the natural casts and closes the goal.
