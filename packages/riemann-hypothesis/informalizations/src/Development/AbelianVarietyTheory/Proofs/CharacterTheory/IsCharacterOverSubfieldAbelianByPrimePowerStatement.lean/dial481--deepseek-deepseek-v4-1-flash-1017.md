---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldAbelianByPrimePowerStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a character-descent theorem for finite abelian-by-prime-power groups. It says that if a character of such a group is realized over a large algebraically closed field of characteristic zero, then it is already realized over any characteristic-zero subfield that contains a primitive root of unity of an order annihilating the group. The proof is a direct application of the general abelian-by-prime-power character-descent criterion.

Throughout, let $\sigma:K\to L$ denote the field homomorphism making $L$ a $K$-algebra.

A function $\chi:G\to L$ is a **character over $L$** if there exist a natural number $n$ and a finite-dimensional representation $\rho:G\to \operatorname{GL}_n(L)$ such that

$$
\chi(g)=\operatorname{tr}(\rho(g))
$$

for every $g\in G$. It is a **character over $K$ relative to $\sigma$** if there exist a natural number $r$ and a representation $\varrho:G\to \operatorname{GL}_r(K)$ such that

$$
\chi(g)=\sigma(\operatorname{tr}(\varrho(g)))
$$

for every $g\in G$.

A group $G$ is **abelian-by-prime-power** if there are a prime $p$ and a normal abelian subgroup $A\triangleleft G$ such that for every $g\in G$ there is an integer $k\ge 0$ with $g^{p^k}\in A$. Equivalently, when $G$ is finite, the quotient $G/A$ is a $p$-group.

*Lemma (abelian-by-prime-power character descent).* Let $K$ and $L$ be fields of characteristic zero, with $L$ algebraically closed and with a $K$-algebra structure $\sigma:K\to L$. Let $m$ be a nonzero natural number and let $\zeta\in K$ be a primitive $m$-th root of unity. Let $G$ be a finite group such that $g^m=1$ for every $g\in G$. If $G$ is abelian-by-prime-power, then every character over $L$ is a character over $K$ relative to $\sigma$.

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_abelianByPrimePower -->
**Theorem.** Under the same hypotheses — $K$ and $L$ characteristic zero, $L$ algebraically closed, $L$ a $K$-algebra via $\sigma$, $m\neq 0$, $\zeta\in K$ a primitive $m$-th root of unity, $G$ finite with $g^m=1$ for all $g\in G$, and $G$ abelian-by-prime-power — every function $\chi:G\to L$ that is a character over $L$ is a character over $K$ relative to $\sigma$.

**Proof.** The descent lemma above applies exactly to the stated data. Its hypotheses are the characteristic-zero assumptions on $K$ and $L$, the algebraic closedness of $L$, the $K$-algebra structure $\sigma$, the nonzero order $m$, the primitivity of $\zeta$, the finiteness of $G$, the exponent condition $g^m=1$, and the abelian-by-prime-power condition. All of these are assumed. The lemma therefore gives a finite-dimensional representation $\varrho$ of $G$ over $K$ whose trace, after applying $\sigma$, equals $\chi$. Hence $\chi$ is a character over $K$.
