---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CharacterEqInducedOfImprimitivitySystem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The main theorem states that, under an imprimitivity-system hypothesis, the character of an irreducible finite-dimensional representation is an induced character from a subgroup. The central idea is to define a character on the subgroup by $\psi(t)=\operatorname{tr}(\rho(t)e)$, where $e$ is a nonzero idempotent endomorphism commuting with the subgroup action and annihilating the off-subgroup part, and then use the conjugate-sum identity

$$
\sum_{x\in G}\rho(x)e\rho(x)^{-1}=|T|\operatorname{id}_V
$$

to identify the original character with the induced character.

## Definitions

Let $L$ be a field and $H$ a group. For a finite-dimensional representation $\rho$ of $H$ on an $L$-vector space $V$, its character is $\chi_\rho(g)=\operatorname{tr}(\rho(g))$ ($g\in H$). A function $\theta:H\to L$ is an $L$-character if there exist a natural number $n$ and a finite-dimensional representation $\sigma$ of $H$ on $L^n$ whose character $\chi_\sigma$ is $\theta$.

Let $H\le G$ be a finite subgroup and let $\alpha:H\to L$. Let $\tilde\alpha:G\to L$ be the extension of $\alpha$ by zero outside $H$. The induced character is

$$
\operatorname{Ind}_H^G\alpha(g)
=
|H|^{-1}\sum_{x\in G}\tilde\alpha(x^{-1}gx),
$$

where $|H|$ is the cardinality of $H$ viewed in $L$.

## Auxiliary Lemmas

*Lemma 1.* Let $W$ be a finite-dimensional vector space over $L$, let $\sigma$ be a representation of a finite group $T$ on $W$, and let $p\in\operatorname{End}_L(W)$ be an idempotent satisfying $p\sigma(t)=\sigma(t)p$ for every $t\in T$. Then

$$
\phi(t)=\operatorname{tr}(\sigma(t)p)
$$

is an $L$-character of $T$.

*Lemma 2.* Let $L$ be a field, $G$ a finite group, $V$ a finite-dimensional $L$-vector space, and $\rho:G\to\operatorname{GL}_L(V)$ an irreducible representation. Let $T\le G$, and let $p\in\operatorname{End}_L(V)$ be a nonzero idempotent such that

$$
p\rho(t)=\rho(t)p \quad (t\in T),
\qquad
p\rho(g)p=0 \quad (g\notin T).
$$

Then

$$
\sum_{x\in G}\rho(x)p\rho(x)^{-1}=|T|\operatorname{id}_V.
$$

## Main Theorem

<!-- lean: GlobalTheory.BI.character_eq_ind_of_imprimitive -->
Let $L$ be a field of characteristic zero, $G$ a finite group, and $V$ a finite-dimensional $L$-vector space. Let

$$
\rho:G\to\operatorname{GL}_L(V)
$$

be an irreducible representation. Let $T\le G$, and let $e\in\operatorname{End}_L(V)$ be a nonzero idempotent satisfying

$$
\rho(t)e=e\rho(t) \quad (t\in T),
\qquad
e\rho(g)e=0 \quad (g\notin T).
$$

Then there exists an $L$-character $\psi:T\to L$ such that

$$
\chi_\rho(g)=\operatorname{Ind}_T^G\psi(g)
$$

for every $g\in G$. In fact, one may take

$$
\psi(t)=\operatorname{tr}(\rho(t)e).
$$

## Proof

Define

$$
\psi(t)=\operatorname{tr}(\rho(t)e)\qquad (t\in T).
$$

By Lemma 1 applied to the restricted representation of $T$ on $V$, the function $\psi$ is an $L$-character. The hypothesis $\rho(t)e=e\rho(t)$ for $t\in T$ is precisely the commutation needed in Lemma 1.

Extend $\psi$ by zero to a function $\tilde\psi:G\to L$. We claim that

$$
\tilde\psi(h)=\operatorname{tr}(\rho(h)e)
$$

for every $h\in G$. For $h\in T$ this is the definition of $\psi$. For $h\notin T$, use $e^2=e$, cyclicity of trace, and the off-$T$ annihilation hypothesis:

$$
\operatorname{tr}(\rho(h)e)
=
\operatorname{tr}(\rho(h)e^2)
=
\operatorname{tr}(e\rho(h)e)
=
0.
$$

Thus $\tilde\psi(h)=\operatorname{tr}(\rho(h)e)$ for all $h\in G$.

By Lemma 2 applied to $p=e$, we have

$$
\sum_{x\in G}\rho(x)e\rho(x)^{-1}=|T|\operatorname{id}_V.
$$

Multiply by $\rho(g)$ and take traces. The right-hand side gives $|T|\operatorname{tr}(\rho(g))=|T|\chi_\rho(g)$. For each summand on the left, cyclicity of trace gives

$$
\operatorname{tr}\!\bigl(\rho(g)\rho(x)e\rho(x)^{-1}\bigr)
=
\operatorname{tr}\!\bigl(\rho(x)^{-1}\rho(g)\rho(x)e\bigr)
=
\operatorname{tr}\!\bigl(\rho(x^{-1}gx)e\bigr)
=
\tilde\psi(x^{-1}gx).
$$

Therefore

$$
|T|\chi_\rho(g)
=
\sum_{x\in G}\tilde\psi(x^{-1}gx).
$$

Since $L$ has characteristic zero and $T$ is finite, $|T|$ is nonzero in $L$. Dividing by $|T|$ yields

$$
\chi_\rho(g)
=
|T|^{-1}\sum_{x\in G}\tilde\psi(x^{-1}gx)
=
\operatorname{Ind}_T^G\psi(g).
$$

As $g\in G$ was arbitrary, the desired induced-character identity holds.
