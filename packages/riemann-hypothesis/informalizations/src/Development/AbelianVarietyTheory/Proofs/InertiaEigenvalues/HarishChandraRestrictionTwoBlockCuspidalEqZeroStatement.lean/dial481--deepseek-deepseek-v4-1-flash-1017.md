---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraRestrictionTwoBlockCuspidalEqZeroStatement.lean"
declarations: ["GlobalTheory.T.harishChandraRestrictionTwoBlock_cuspidal_eq_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "06e214c4d9bb6b44a8b3c9e6107e9027cf52b2b06165d8102f3f0d2248fd884d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and enables classical scoped notation. It applies a local maximum-heartbeats setting of 1,000,000 to the theorem. There are no ambient section variables or standing assumptions outside the theorem; all parameters are quantified in D1.

The theorem is stated for natural numbers and complex-valued functions on the types `GlobalTheory.GLq.Gn g n`. These types are treated as types in `Type`; no additional universe parameters are introduced. The theorem itself is a proposition and is not marked noncomputable.

## D1. `GlobalTheory.T.harishChandraRestrictionTwoBlock_cuspidal_eq_zero`

This theorem states the following. For every natural number $g$, together with an instance assumption that $g$ is prime, for all natural numbers $d$ and $a$, and for every function

$$
\chi : \operatorname{Gn} g\, d \to \mathbb{C},
$$

if $\chi$ is cuspidal, i.e. satisfies `GlobalTheory.GLq.IsCusp χ`, and if $0<a$ and $a<d$, then for every

$$
x : \operatorname{Gn} g\, a
$$

and every

$$
y : \operatorname{Gn} g\,(d-a),
$$

one has

$$
\operatorname{res} a\,(d-a)\, \chi\, x\, y = 0,
$$

where `GlobalTheory.GLq.res` denotes the restriction operation from the reference material.

In quantifier form, the statement is:

$$
\forall g:\mathbb{N},\ [\operatorname{Fact}(\operatorname{Nat.Prime} g)] \to
\forall d\,a:\mathbb{N},\ \forall \chi : \operatorname{Gn} g\,d \to \mathbb{C},\ 
\operatorname{IsCusp}\chi \to 0<a \to a<d \to
\forall x:\operatorname{Gn} g\,a,\ \forall y:\operatorname{Gn} g\,(d-a),\
\operatorname{res} a\,(d-a)\,\chi\,x\,y = 0.
$$

All of $g,d,a,\chi,x,y$ are explicit parameters in the statement, except that the primality assumption is an instance-implicit parameter of type `Fact (Nat.Prime g)`. The assumptions `IsCusp χ`, `0 < a`, and `a < d` are explicit hypotheses.

The proof is by a first-success tactic with three alternatives, all invoking the earlier theorem `GlobalTheory.GLq.res_cusp_eq_zero`. The first alternative is the fully explicit application of `GlobalTheory.GLq.res_cusp_eq_zero`; its statement matches the goal exactly, so it closes the goal immediately. The second alternative would use the same theorem with implicit arguments inferred. The third would introduce the quantified variables and hypotheses and then apply `GlobalTheory.GLq.res_cusp_eq_zero`, discharging the resulting side goals by the introduced assumptions. The first alternative is the one that succeeds; no other earlier result is used.
