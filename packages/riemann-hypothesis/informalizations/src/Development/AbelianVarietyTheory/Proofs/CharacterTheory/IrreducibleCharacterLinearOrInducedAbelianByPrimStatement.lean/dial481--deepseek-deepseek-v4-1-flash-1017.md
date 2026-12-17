---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IrreducibleCharacterLinearOrInducedAbelianByPrimStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main result is an inclusive linear-or-induced alternative for irreducible characters of finite groups that are abelian-by-prime-power. Over an algebraically closed field of characteristic zero, every irreducible character of such a group satisfies the following inclusive disjunction: it is a one-dimensional character, equivalently a homomorphism into the multiplicative group of the field, or it is induced from a character of a proper subgroup. The proof in the module is a direct specialization of the corresponding established character-theoretic induction theorem.

**Definitions and terminology.** Let $L$ be a field and $G$ a finite group. A finite-dimensional representation $\rho$ of $G$ over $L$ has a character $g\mapsto \operatorname{Tr}(\rho(g))\in L$. A function $\chi:G\to L$ is an irreducible character over $L$ if it is the character of a finite-dimensional irreducible representation of $G$ over $L$. A linear character is a group homomorphism $\lambda:G\to L^\times$, viewed as an $L$-valued function on $G$.

A finite group $G$ is abelian-by-prime-power if there exist a prime $p$ and a normal abelian subgroup $A\trianglelefteq G$ such that for every $g\in G$ there is some natural number $k$ with $g^{p^k}\in A$. Equivalently, $A$ is normal and abelian, and every element of $G$ has some $p^k$-th power lying in $A$.

For a subgroup $H\le G$ and a function $\theta:H\to L$, the induced function $\operatorname{Ind}_H^G\theta:G\to L$ is defined by

$$
(\operatorname{Ind}_H^G\theta)(g)
=
\frac{1}{|H|}
\sum_{x\in G}
\theta^\circ(x^{-1}gx),
$$

where $\theta^\circ(y)=\theta(y)$ if $y\in H$, and $\theta^\circ(y)=0$ otherwise. When $L$ has characteristic zero, the positive integer $|H|$ is invertible in $L$.

<!-- lean: GlobalTheory.T.irreducibleCharacter_linear_or_induced_abelianByPrimePower -->
**Theorem.** Let $L$ be an algebraically closed field of characteristic zero, let $G$ be a finite group, and let $\chi:G\to L$ be an irreducible character over $L$. Assume that $G$ is abelian-by-prime-power. Then the following inclusive disjunction holds:

1. There exists a linear character $\lambda:G\to L^\times$ such that $\chi(g)=\lambda(g)$ for every $g\in G$.

2. There exist a proper subgroup $H<G$ and a character $\theta:H\to L$ of some finite-dimensional representation of $H$ such that

$$
\chi=\operatorname{Ind}_H^G\theta.
$$

In the second alternative, no further restriction is placed on the proper subgroup $H$ or on the character $\theta$ beyond $\theta$ being the character of a finite-dimensional representation of $H$.

**Proof.** The proof is a direct application of the established character-theoretic theorem which gives the same inclusive linear-or-induced disjunction for finite abelian-by-prime-power groups over an algebraically closed field of characteristic zero. That theorem is applied to the field $L$, the finite group $G$, and the irreducible character $\chi$. Its hypotheses are satisfied: $L$ is a field of characteristic zero and is algebraically closed, $G$ is finite, $\chi$ is irreducible, and $G$ is abelian-by-prime-power. Its conclusion is exactly the stated inclusive disjunction. Characteristic zero is also what makes the normalization by $|H|$ in the induced-character formula valid.
