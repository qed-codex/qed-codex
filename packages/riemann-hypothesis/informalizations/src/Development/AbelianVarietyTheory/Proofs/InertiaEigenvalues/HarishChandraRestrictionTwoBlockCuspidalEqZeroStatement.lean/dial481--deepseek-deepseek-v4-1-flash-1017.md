---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraRestrictionTwoBlockCuspidalEqZeroStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that every proper two-block restriction of a cuspidal complex-valued function on $\mathrm{GL}_d(\mathbb F_p)$ vanishes identically. The central idea is an imported vanishing lemma for cuspidal restrictions, which upgrades the identity-pair vanishing contained in the definition of cuspidality to vanishing at every pair of blocks.

Let $p$ be a prime, and for each $n\ge 0$ write $G_n=\mathrm{GL}_n(\mathbb F_p)$. For $a,b\ge 0$, let $P_{a,b}\subset G_{a+b}$ be the standard block-triangular parabolic consisting of matrices whose diagonal blocks have sizes $a$ and $b$. For a complex-valued function $f$ on $G_{a+b}$, its two-block restriction to $G_a\times G_b$ is

$$
(R_{a,b} f)(x,y)=\frac{1}{p^{ab}}\sum_{\substack{z\in P_{a,b}\\ z_{11}=x,\ z_{22}=y}} f(z),
$$

where $z_{11}$ and $z_{22}$ denote the corresponding diagonal blocks. This is the normalized sum over the unipotent radical of $P_{a,b}$.

A complex-valued function $\chi$ on $G_d$ is called cuspidal when $d>0$, $\chi$ is an irreducible character of $G_d$ (the trace of a simple finite-dimensional complex representation), and every proper two-block restriction of $\chi$ vanishes at the identity pair:

$$
(R_{a,d-a}\chi)(I_a,I_{d-a})=0 \qquad (0<a<d).
$$

<!-- lean: GlobalTheory.T.harishChandraRestrictionTwoBlock_cuspidal_eq_zero -->
**Theorem 1 (Vanishing of proper two-block restrictions).** Let $p$ be a prime, let $d$ and $a$ be natural numbers with $0<a<d$, and let $\chi$ be a complex-valued function on $G_d$. If $\chi$ is cuspidal, then for every $x\in G_a$ and every $y\in G_{d-a}$,

$$
(R_{a,d-a}\chi)(x,y)=0.
$$

**Proof.** The imported vanishing lemma for cuspidal two-block restrictions states that a cuspidal function on $G_d$ has every proper two-block restriction equal to the zero function; its hypotheses are cuspidality, $0<a$, and $a<d$. Applying this lemma to the given cuspidal function $\chi$, with block sizes $a$ and $d-a$, uses the cuspidality hypothesis and the inequalities $0<a<d$ to identify the restriction as proper. The prime $p$ is the characteristic of the field of entries of the groups $G_n$, as required in the ambient setup. Evaluating the resulting identically zero restriction at an arbitrary pair $(x,y)\in G_a\times G_{d-a}$ gives $(R_{a,d-a}\chi)(x,y)=0$. $\square$
