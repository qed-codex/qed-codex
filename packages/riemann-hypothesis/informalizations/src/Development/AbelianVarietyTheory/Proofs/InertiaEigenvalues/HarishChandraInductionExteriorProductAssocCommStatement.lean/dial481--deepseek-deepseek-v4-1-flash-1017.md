---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionExteriorProductAssocCommStatement.lean"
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

The main result is the associativity, commutativity, and two-sided unit laws for Harish-Chandra induction of exterior products of conjugacy-invariant complex-valued functions on general linear groups over a prime field. The central idea is that inducing the exterior product of two class functions gives a product operation on class functions, and this operation behaves like a commutative multiplication: associativity comes from transitivity of parabolic induction through nested Levi subgroups, commutativity comes from the symmetry of the Harish-Chandra product in its two factors, and the unit laws come from the parabolics of type $(0,a)$ and $(a,0)$ being the whole group.

## Setting and definitions

Fix a prime number $g$, and for each natural number $n$ let

$$
G_n=\operatorname{GL}_n(\mathbb F_g),
$$

the finite general linear group of invertible $n\times n$ matrices over the field $\mathbb F_g=\mathbb Z/g\mathbb Z$. The group $G_0$ is the trivial group.

A complex-valued function $\chi:G_n\to\mathbb C$ is a **class function** if it is invariant under conjugation:

$$
\chi(yxy^{-1})=\chi(x)
$$

for all $x,y\in G_n$.

Given natural numbers $a,b,n$ and functions

$$
\alpha:G_a\to\mathbb C,\qquad \beta:G_b\to\mathbb C,
$$

form their exterior product on the product group $G_a\times G_b$ by

$$
(x,y)\mapsto \alpha(x)\beta(y).
$$

Let

$$
I_{a,b}(\alpha,\beta;n):G_n\to\mathbb C
$$

be the result of applying Harish-Chandra induction to this exterior product, so that $I_{a,b}(\alpha,\beta;n)$ is a complex-valued function on $G_n$. Equivalently, $I_{a,b}(\alpha,\beta;n)$ is the induced product of $\alpha$ and $\beta$ in degree $n$. The theorem below concerns this operation only when the degrees are compatible with the sums appearing in its statement.

## Main theorem

<!-- lean: GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm -->
Let $a,b,c,n$ be natural numbers, and let

$$
\alpha:G_a\to\mathbb C,\qquad \beta:G_b\to\mathbb C,\qquad \gamma:G_c\to\mathbb C
$$

be class functions. Then the following three assertions hold.

1. **Associativity.** If $n=a+b+c$, then

$$
I_{a+b,c}\bigl(I_{a,b}(\alpha,\beta;a+b),\gamma;n\bigr)
=
I_{a,b+c}\bigl(\alpha,I_{b,c}(\beta,\gamma;b+c);n\bigr).
$$

On the left-hand side, one first induces $\alpha$ and $\beta$ to degree $a+b$, then induces the resulting function together with $\gamma$ from degrees $a+b$ and $c$ to degree $n$. On the right-hand side, one first induces $\beta$ and $\gamma$ to degree $b+c$, then induces $\alpha$ together with that result from degrees $a$ and $b+c$ to degree $n$.

2. **Commutativity.** If $n=a+b$, then

$$
I_{a,b}(\alpha,\beta;n)=I_{b,a}(\beta,\alpha;n).
$$

3. **Unit laws.** Let $1_{G_0}$ denote the constant function with value $1$ on the trivial group $G_0$. Then

$$
I_{0,a}(1_{G_0},\alpha;a)=\alpha
\qquad\text{and}\qquad
I_{a,0}(\alpha,1_{G_0};a)=\alpha.
$$

These are equalities of complex-valued functions on $G_a$.

## Proof and remarks

The primality of $g$ is the standing hypothesis that makes $\mathbb Z/g\mathbb Z$ a field, so that each $G_n$ is the finite general linear group over $\mathbb F_g$ and the Harish-Chandra construction applies. The class-function hypotheses on $\alpha,\beta,\gamma$ are exactly the hypotheses needed to place these functions in the domain of the Harish-Chandra product identities.

The associativity identity is the transitivity of Harish-Chandra induction through the two-step parabolic subgroups: inducing first from the parabolic with Levi factor $G_a\times G_b$ and then from the parabolic with Levi factor $G_{a+b}\times G_c$ gives the same result as inducing first from $G_b\times G_c$ and then from $G_a\times G_{b+c}$, because both routes factor through the parabolic with Levi factor $G_a\times G_b\times G_c$.

The commutativity identity is the symmetry law for the Harish-Chandra product: in total degree $a+b$, inducing the exterior product of $\alpha$ and $\beta$ from the two block factors gives the same class function as inducing the exterior product of $\beta$ and $\alpha$ with the two blocks interchanged. This symmetry is one of the product identities satisfied by the Harish-Chandra construction.

The unit laws follow because the parabolics of type $(0,a)$ and $(a,0)$ are the whole group $G_a$. Inducing from the whole group with the constant function on the trivial factor returns the original class function.
