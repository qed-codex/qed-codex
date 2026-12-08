---
module: "src/Lemmata/FirstBlockLemmaE/Imports.lean"
declarations: ["Bl.FirstBlockLemmaE.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ea4cbc0766536093504a79f413f2743cf330bd49e626b93e07705c38e325f88", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module has namespace `Bl.FirstBlockLemmaE`. It contains a single theorem, `Bl.FirstBlockLemmaE.goal1`, with no additional ambient variables, notation, definitions, structures, or classes declared once for all.

The theorem is universe-0: the field $L$ lies in `Type` at universe 0, and the ring of integers $\mathcal O_L$ also lies in `Type` at universe 0. The theorem has an implicit type parameter $L$ with two implicit instance assumptions: that $L$ is a field and that $L$ is a number field. The arguments $x : L$ and $c : \mathbb Z$ are explicit. The theorem is not marked noncomputable.

## D1. `Bl.FirstBlockLemmaE.goal1`

Let $L$ be a field with a number-field structure. For every $x \in L$ and every integer $c \in \mathbb Z$, if

$$
x^2 = x + c
$$

where the right-hand side uses the canonical cast $\mathbb Z \to L$, then there exists an element $X$ of the ring of integers $\mathcal O_L$ of $L$ such that

1. the underlying element of $L$ corresponding to $X$ is exactly $x$, i.e. $X.\mathrm{val} = x$;
2. inside $\mathcal O_L$,

$$
X^2 = X + c,
$$

where now $c$ is cast canonically from $\mathbb Z$ to $\mathcal O_L$.

Equivalently: any solution in $L$ of the quadratic equation $x^2 = x + c$ is actually integral over $\mathbb Z$, and hence arises from a solution of the same equation in the ring of integers $\mathcal O_L$.

Proof. The proof first shows that $x$ is integral over $\mathbb Z$. Consider the polynomial

$$
P(T)=T^2-(T+c)\in \mathbb Z[T].
$$

It is monic. Using the hypothesis $x^2=x+c$, polynomial evaluation gives $P(x)=0$. Hence $x$ is integral over $\mathbb Z$. Therefore $x$ determines an element

$$
X=(x,\text{integrality witness}) \in \mathcal O_L.
$$

By construction, its underlying value in $L$ is $x$, giving the first required equality.

For the second equality in $\mathcal O_L$, the proof uses injectivity of the canonical coercion $\mathcal O_L \to L$. After coercing $X^2 = X+c$ to $L$, the left side becomes $x^2$, and the right side becomes $x+c$, where $c$ is the same integer cast. The assumed equality $x^2=x+c$ in $L$ therefore proves the desired equality in $\mathcal O_L$. Thus the required $X$ exists.
