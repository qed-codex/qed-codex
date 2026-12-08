---
module: "src/Lemmata/NearbyExistence/ExistsNear.lean"
declarations: ["Bl.NearbyExistence.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "07ecd9b989a066942108d8c1e06048fcc3b408d5e0d89f30b8c463ec4ad6aeb9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Bl.NearbyExistence`. There are no ambient variables outside the single theorem; all parameters are bound in that theorem. The base field $F$ is a type in the small universe `Type` (Lean universe $0$), equipped with `Field F` and `NumberField F` instances. The ring of integers is $\mathcal O_F = \operatorname{NumberField.RingOfIntegers} F$, and $v$ is a height-one spectrum of $\mathcal O_F$, in the same small universe. The adic completion is $F_v = \operatorname{IsDedekindDomain.HeightOneSpectrum.adicCompletion} F v$, and its subring of adic completion integers is $\mathcal O_{F,v} = \operatorname{IsDedekindDomain.HeightOneSpectrum.adicCompletionIntegers} F v$. The valuation on $F_v$ is denoted `Valued.v`, and $1$ is the unit in its value monoid. No definitions in the listed declaration are noncomputable.

## D1. `Bl.NearbyExistence.goal1`

The theorem has implicit type parameter $F$, implicit typeclass assumptions `Field F` and `NumberField F`, and explicit parameters $v$ and $x$. Here

$$
v : \operatorname{HeightOneSpectrum}(\mathcal O_F),
$$

and

$$
x : \{ z \in F_v \mid z \in \mathcal O_{F,v} \},
$$

i.e. $x$ is an element of the adic completion together with a proof that it belongs to the adic completion integers. The theorem states that there exists $r \in \mathcal O_F$ such that

$$
\operatorname{Valued.v}\!\left(x - \operatorname{algebraMap}_{\mathcal O_F \to F_v}(r)\right) < 1.
$$

In the Lean statement, $x$ is packaged as a subtype element; in the formula one uses its underlying element of $F_v$. The map $\operatorname{algebraMap}_{\mathcal O_F \to F_v}$ is the canonical algebra map from the ring of integers into the adic completion. The existential quantifier is over $r \in \mathcal O_F$.

For the proof, the module first establishes an auxiliary near-approximation fact: for every $x \in F_v$, there exists $y \in F$ such that

$$
\operatorname{Valued.v}\!\left(x - \operatorname{algebraMap}_{F \to F_v}(y)\right) < 1.
$$

This is proved by showing that the set

$$
\{ z \in F_v \mid \operatorname{Valued.v}(x-z) < 1 \}
$$

is a neighborhood of $x$ (using `Valued.mem_nhds`, `Valuation.restrict_lt_one_iff`, and `Valuation.map_sub_swap`), and then using density of the image of $F$ in $F_v$ (`IsDedekindDomain.HeightOneSpectrum.denseRange_algebraMap`) via `mem_closure_iff_nhds` to choose $y$ in that neighborhood.

Now let $x \in F_v$ be integral, so $\operatorname{Valued.v}(x) \le 1$, as supplied by the subtype proof. Choose $y \in F$ with $\operatorname{Valued.v}(x - y) < 1$. Writing $y = x - (x-y)$ and applying the nonarchimedean inequality for valuations (`Valuation.map_sub`) gives

$$
\operatorname{Valued.v}(y) \le \max(\operatorname{Valued.v}(x), \operatorname{Valued.v}(x-y)) \le 1.
$$

Using `IsDedekindDomain.HeightOneSpectrum.valuedAdicCompletion_eq_valuation'`, this is converted to the field valuation $v.valuation_F(y) \le 1$.

Then the theorem applies
`IsDedekindDomain.HeightOneSpectrum.exists_valuation_sub_lt_of_integer` to $v$, $y$, and the bound $v.valuation_F(y) \le 1$ with threshold $1$. This produces $a \in \mathcal O_F$ such that the field valuation of $y-a$ (equivalently $a-y$) is less than $1$.

To finish, the proof rewrites, using compatibility of the algebra maps $\mathcal O_F \to F \to F_v$ and additivity of the algebra map,

$$
x - \operatorname{algebraMap}_{\mathcal O_F \to F_v}(a)
=
\bigl(x - \operatorname{algebraMap}_{F \to F_v}(y)\bigr)
+
\operatorname{algebraMap}_{F \to F_v}\!\left(y - \operatorname{algebraMap}_{\mathcal O_F \to F}(a)\right).
$$

The first summand has valuation $<1$ by the choice of $y$. The second summand has valuation $<1$ by the choice of $a$, after converting its completion valuation to the field valuation using `valuedAdicCompletion_eq_valuation'` and using `Valuation.map_sub_swap` as needed. Finally, the nonarchimedean additivity property `Valuation.map_add_lt` gives

$$
\operatorname{Valued.v}\!\left(x - \operatorname{algebraMap}_{\mathcal O_F \to F_v}(a)\right) < 1.
$$

Thus $r=a$ witnesses the existential conclusion.
