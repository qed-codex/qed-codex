---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/CasimirCommutation.lean"
declarations: ["UpperTheory.Reformulated.B.CasimirCommutation.casComm_casK_comm"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "92a6e56959677fc91bbbd4bf1377467be03e9ddb7c95560140927d42cb7a2f75", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains a single theorem in the namespace `UpperTheory.Reformulated.B.CasimirCommutation`. There are no module-level variables, assumptions, notation declarations, or noncomputable definitions. In the theorem statement, the ring carrier $A$ is a type in `Type` (the basic universe, not an arbitrary universe level). All multiplication is the ring multiplication in $A$.

## D1. `UpperTheory.Reformulated.B.CasimirCommutation.casComm_casK_comm`

**Statement.** Let $A$ be a type in `Type` equipped with a ring structure, let $n$ be a natural number, let $\varepsilon : \operatorname{Fin} n \to \mathrm{Bool}$, and let

$$
E : \operatorname{Fin} n \to \operatorname{Fin} n \to A.
$$

Assume $E$ satisfies `Formalism.REAL.GlRel E`. Then for all $c,d : \operatorname{Fin} n$, if $\varepsilon c = \varepsilon d$, then

$$
\texttt{Formalism.REAL.CasK}\ \varepsilon\ E * E\,c\,d
=
E\,c\,d * \texttt{Formalism.REAL.CasK}\ \varepsilon\ E.
$$

In the binder order, $A$, its ring instance, and $n$ are implicit; $\varepsilon$, $E$, the hypothesis `Formalism.REAL.GlRel E`, the indices $c,d$, and the hypothesis $\varepsilon c = \varepsilon d$ are explicit.

**Proof.** Write $E_{ab}=E\,a\,b$. The proof first establishes, for arbitrary $a,b : \operatorname{Fin} n$, the identity

$$
\begin{aligned}
E_{ab}E_{ba}E_{cd}-E_{cd}(E_{ab}E_{ba})
={}&
E_{ab}\bigl(\operatorname{if} a=c \operatorname{then} E_{bd} \operatorname{else} 0\bigr)
-E_{ab}\bigl(\operatorname{if} d=b \operatorname{then} E_{ca} \operatorname{else} 0\bigr)\\
&+
\bigl(\operatorname{if} b=c \operatorname{then} E_{ad} \operatorname{else} 0\bigr)E_{ba}
-\bigl(\operatorname{if} d=a \operatorname{then} E_{cb} \operatorname{else} 0\bigr)E_{ba}.
\end{aligned}
$$

This is obtained by specializing the hypothesis `Formalism.REAL.GlRel E` at $(b,a,c,d)$ and at $(a,b,c,d)$, rearranging the resulting expressions, and simplifying with noncommutative ring identities.

Next the proof evaluates four conditional double sums. With $S_1,\dots,S_4$ denoting the left-hand sides below, one obtains

$$
\begin{aligned}
S_1
&=\sum_{a,b}\bigl(\operatorname{if}\varepsilon a=\varepsilon b
\operatorname{then}E_{ab}(\operatorname{if}a=c\operatorname{then}E_{bd}\operatorname{else}0)
\operatorname{else}0\bigr)\\
&=\sum_b \bigl(\operatorname{if}\varepsilon c=\varepsilon b
\operatorname{then}E_{cb}E_{bd}\operatorname{else}0\bigr),\\[2mm]
S_2
&=\sum_{a,b}\bigl(\operatorname{if}\varepsilon a=\varepsilon b
\operatorname{then}E_{ab}(\operatorname{if}d=b\operatorname{then}E_{ca}\operatorname{else}0)
\operatorname{else}0\bigr)\\
&=\sum_a \bigl(\operatorname{if}\varepsilon a=\varepsilon d
\operatorname{then}E_{ad}E_{ca}\operatorname{else}0\bigr),\\[2mm]
S_3
&=\sum_{a,b}\bigl(\operatorname{if}\varepsilon a=\varepsilon b
\operatorname{then}(\operatorname{if}b=c\operatorname{then}E_{ad}\operatorname{else}0)E_{ba}
\operatorname{else}0\bigr)\\
&=\sum_a \bigl(\operatorname{if}\varepsilon a=\varepsilon c
\operatorname{then}E_{ad}E_{ca}\operatorname{else}0\bigr),\\[2mm]
S_4
&=\sum_{a,b}\bigl(\operatorname{if}\varepsilon a=\varepsilon b
\operatorname{then}(\operatorname{if}d=a\operatorname{then}E_{cb}\operatorname{else}0)E_{ba}
\operatorname{else}0\bigr)\\
&=\sum_b \bigl(\operatorname{if}\varepsilon d=\varepsilon b
\operatorname{then}E_{cb}E_{bd}\operatorname{else}0\bigr).
\end{aligned}
$$

The evaluations use `Finset.sum_eq_single` to collapse the relevant inner or outer sum to the index forced by the condition, together with `Finset.sum_congr` and simplification of conditionals.

The proof then rewrites

$$
\texttt{Formalism.REAL.CasK}\ \varepsilon\ E * E_{cd}
-
E_{cd} * \texttt{Formalism.REAL.CasK}\ \varepsilon\ E
$$

as the double sum

$$
\sum_{a,b}\bigl(\operatorname{if}\varepsilon a=\varepsilon b
\operatorname{then}E_{ab}E_{ba}E_{cd}-E_{cd}(E_{ab}E_{ba})
\operatorname{else}0\bigr),
$$

using the definition of `Formalism.REAL.CasK`, distributivity of sums over multiplication, and splitting on the condition $\varepsilon a=\varepsilon b$. Applying the key identity above inside the sum and separating the four resulting double sums gives

$$
\sum_{a,b}\bigl(\operatorname{if}\varepsilon a=\varepsilon b
\operatorname{then}E_{ab}E_{ba}E_{cd}-E_{cd}(E_{ab}E_{ba})
\operatorname{else}0\bigr)
=
S_1-S_2+S_3-S_4.
$$

Finally, the hypothesis $\varepsilon c=\varepsilon d$ makes $S_1=S_4$ and $S_2=S_3$. Hence the right-hand side is zero, so

$$
\texttt{Formalism.REAL.CasK}\ \varepsilon\ E * E_{cd}
-
E_{cd} * \texttt{Formalism.REAL.CasK}\ \varepsilon\ E
=0,
$$

which is equivalent to the desired commutation equality. The final additive cancellation is handled by `abel`.
