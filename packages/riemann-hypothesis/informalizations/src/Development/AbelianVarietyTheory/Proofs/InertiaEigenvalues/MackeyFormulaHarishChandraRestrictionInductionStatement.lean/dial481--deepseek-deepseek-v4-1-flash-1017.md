---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/MackeyFormulaHarishChandraRestrictionInductionStatement.lean"
declarations: ["GlobalTheory.T.mackey_formula_harishChandra_restriction_induction"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5b7224abe9820508896b7a04f89ef95068afc7046a1dd1bfb610e9b0b113d043", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module declares no new definitions, structures, classes, instances, or notation. It contains exactly one theorem, whose full name is placed at the root as `GlobalTheory.T.mackey_formula_harishChandra_restriction_induction`; the surrounding opens do not put it in a namespace.

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens the scoped namespace `Classical`. The theorem is elaborated with a local maximum-heartbeats setting of `1000000`; this affects elaboration only and not the mathematical statement.

All quantified types in the statement lie in `Type`: the natural numbers, the groups $\mathrm{Gn}(g,m)$, and the complex numbers $\mathbb C$. The theorem itself is a proposition. All subtractions on natural numbers are truncated natural-number subtraction.

For fixed $g$ and prime assumption, write

$$
G_m := \mathrm{Gn}(g,m),
$$

and use the reference declarations `GlobalTheory.GLq.res` and `GlobalTheory.GLq.hcT`. Thus $\operatorname{res}_{a,b}(\chi):G_a\to G_b\to\mathbb C$ for a complex-valued function $\chi$ on some $G_n$, and $\operatorname{hcT}_{a,b}(\Phi,n):G_n\to\mathbb C$ for $\Phi:G_a\to G_b\to\mathbb C$.

## D1. `GlobalTheory.T.mackey_formula_harishChandra_restriction_induction`

The theorem takes:

- an explicit natural number $g:\mathbb N$;
- an implicit instance argument asserting that $g$ is prime;
- explicit natural numbers $a,b,c,d,n:\mathbb N$;
- explicit hypotheses $h_{n1}: n=a+b$ and $h_{n2}: n=c+d$;
- an explicit function
  

$$
\Phi : G_a \to G_b \to \mathbb C;
$$

- explicit hypotheses
  

$$
h_\Phi^{(1)} : \forall y:G_b,\ \operatorname{IsClass}\bigl(x\mapsto \Phi(x)(y)\bigr)
$$

  where the class-function predicate is on $G_a$, and
  

$$
h_\Phi^{(2)} : \forall x:G_a,\ \operatorname{IsClass}\bigl(y\mapsto \Phi(x)(y)\bigr)
$$

  where the class-function predicate is on $G_b$;
- explicit elements $h_1:G_c$ and $h_2:G_d$.

Under these hypotheses, the theorem states

$$
\operatorname{res}_{c,d}\bigl(\operatorname{hcT}_{a,b}(\Phi,n)\bigr)(h_1,h_2)
=
\sum_{\substack{i\in\mathbb N,\ 0\le i\le a\\ i\le c,\ c-i\le b}}
\operatorname{hcT}_{i,c-i}(\Psi_i,c)(h_1),
$$

where the sum is over the finite set

$$
(\operatorname{range}(a+1))\text{ filtered by } i\le c \text{ and } c-i\le b,
$$

and the summand $\Psi_i:G_i\to G_{c-i}\to\mathbb C$ is given by

$$
\Psi_i(y_1,y_3)
=
\operatorname{hcT}_{a-i,\,b-(c-i)}(\Theta_{i,y_3},d)(h_2),
$$

with

$$
\Theta_{i,y_3}:G_{a-i}\to G_{b-(c-i)}\to\mathbb C
$$

defined by

$$
\Theta_{i,y_3}(y_2,y_4)
=
\operatorname{res}_{i,a-i}
\left(
x\mapsto
\operatorname{res}_{c-i,\,b-(c-i)}(\Phi(x),y_3,y_4)
\right)(y_1,y_2).
$$

Here $x:G_a$, $y_1:G_i$, $y_3:G_{c-i}$, $y_2:G_{a-i}$, and $y_4:G_{b-(c-i)}$. In the inner occurrence, $\Phi(x):G_b\to\mathbb C$, so $\operatorname{res}_{c-i,b-(c-i)}$ is applied with implicit source size $b$.

This statement is exactly the reference theorem `GlobalTheory.GLq.Mackey.mackey_formula`, with the same parameters and hypotheses. The proof is a direct application of that theorem: it applies `GlobalTheory.GLq.Mackey.mackey_formula` to $g$, the prime instance, $a,b,c,d,n$, the two equalities, $\Phi$, the two class-function hypotheses, and $h_1,h_2$. No other earlier results are used; the `first` tactic tries the explicit and implicit direct applications, and otherwise introduces the arguments and applies the theorem, discharging the hypotheses by assumption.
