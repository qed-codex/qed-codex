---
module: "src/Lemmata/GeneralBFactSecondTail/Imports.lean"
declarations: ["Bl.general_b_fact_second''''''.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "370666fbd17b873f295d4229e90797ec776b7db25d5802f881b02f9a60f784fb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module uses two universes, $u_1$ and $u_2$, and works inside the namespace `Bl.general_b_fact_second''''''`. It introduces no global variables or notation. The only declaration is a theorem, so there is no noncomputable definition to record.

The ambient data are:

- a type $K : \mathrm{Type}\,u_1$ with a field structure and a number-field structure;
- its ring of integers $\mathcal O_K = \operatorname{NumberField.RingOfIntegers} K$, also living in $\mathrm{Type}\,u_1$;
- a type $V : \mathrm{Type}\,u_2$ with an additive commutative group structure;
- a $K$-module structure on $V$;
- an $\mathcal O_K$-module structure on $V$;
- a scalar tower compatibility between the $\mathcal O_K$-action and the $K$-action on $V$.

No type is restricted to $\mathrm{Type}$; both $K$ and $V$ are universe-polymorphic. In the theorem, $K$, $V$, and all typeclass arguments are implicit, while the submodule $A$ and the vector $x$ are explicit.

## D1. `Bl.general_b_fact_second''''''.goal1`

For every universe-polymorphic field and number field $K$, every additive commutative group $V$ carrying compatible module structures over $K$ and over the ring of integers $\mathcal O_K$, every $\mathcal O_K$-submodule $A$ of $V$, and every $x \in V$, the theorem states:

If $x$ belongs to the $K$-linear span of the underlying set of $A$, then there exists a nonzero element $d \in \mathcal O_K$ such that

$$
d \bullet x \in A,
$$

where $\bullet$ denotes the given $\mathcal O_K$-module action on $V$.

Precisely, the conclusion is

$$
\exists d : \mathcal O_K,\quad d \neq 0 \ \wedge\ d \bullet x \in A.
$$

The hypothesis is that

$$
x \in \operatorname{span}_K(A),
$$

where $A$ is viewed as a subset of $V$ and the span is taken over the field $K$, not over $\mathcal O_K$.

The proof proceeds by induction on the membership $x \in \operatorname{span}_K(A)$, using `Submodule.span_induction`.

- In the generator case, $x \in A$. The witness $d=1$ is nonzero, and $1 \bullet x = x \in A$.
- In the zero case, $x=0$. Again $d=1$ works, since $1 \bullet 0 = 0 \in A$.
- In the addition case, suppose $y,z \in \operatorname{span}_K(A)$ have witnesses $d_1,d_2$, respectively, so $d_1 \bullet y \in A$ and $d_2 \bullet z \in A$. The proof chooses $d_1 d_2$, which is nonzero because $\mathcal O_K$ has no zero divisors. It rewrites
  

$$
(d_1d_2)\bullet y = d_2\bullet(d_1\bullet y),
  \qquad
  (d_1d_2)\bullet z = d_1\bullet(d_2\bullet z),
$$

  using associativity of scalar multiplication and commutativity of multiplication in $\mathcal O_K$. Therefore
  

$$
(d_1d_2)\bullet(y+z)
  =
  d_2\bullet(d_1\bullet y) + d_1\bullet(d_2\bullet z),
$$

  and both summands lie in $A$ because $A$ is closed under $\mathcal O_K$-scalar multiplication and addition.
- In the scalar case, suppose $y \in \operatorname{span}_K(A)$ has witness $d$, so $d\bullet y \in A$, and let $c \in K$. Using that $K$ is the localization of $\mathcal O_K$ at its nonzero divisors, the proof writes $c$ as a fraction $n/m$, where $n \in \mathcal O_K$ and $m$ is a nonzero element of $\mathcal O_K$. The witness chosen is $m d$, which is nonzero. The key equality is
  

$$
(m d)\bullet(c\bullet y) = n\bullet(d\bullet y).
$$

  It is obtained by rewriting the $\mathcal O_K$-action through the compatible $K$-action, using the relation expressing $c$ in terms of $n$ and $m$. Since $d\bullet y \in A$, closure of $A$ under the $\mathcal O_K$-action gives $n\bullet(d\bullet y)\in A$, so $m d$ is the required nonzero scalar.
