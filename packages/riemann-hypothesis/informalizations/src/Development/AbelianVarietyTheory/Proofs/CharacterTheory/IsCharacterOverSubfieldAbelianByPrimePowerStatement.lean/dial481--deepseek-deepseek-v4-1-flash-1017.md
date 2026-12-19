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

The main result is a character-descent theorem for finite abelian-by-prime-power groups. It says that if a character of such a group is realized over a large algebraically closed field of characteristic zero, then it is already realized over any characteristic-zero subfield that contains a primitive root of unity of an order annihilating the group. The proof proceeds by strong induction on $|G|$, decomposing $\chi$ into irreducible characters over $L$ and treating linear and induced irreducible characters separately.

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

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_abelianByPrimePower -->
**Theorem.** Let $K$ and $L$ be fields of characteristic zero, with $L$ algebraically closed and with a $K$-algebra structure $\sigma:K\to L$. Let $m$ be a nonzero natural number and let $\zeta\in K$ be a primitive $m$-th root of unity. Let $G$ be a finite group such that $g^m=1$ for every $g\in G$. If $G$ is abelian-by-prime-power, then every function $\chi:G\to L$ that is a character over $L$ is a character over $K$ relative to $\sigma$.

**Proof.** We argue by strong induction on $|G|$. First, the set of characters of $G$ over $K$ relative to $\sigma$ contains the zero function and is closed under addition; by decomposing $\chi$ into irreducible characters over $L$ (as a nonnegative integer linear combination), it suffices to show that every irreducible character $\varphi$ of $G$ over $L$ is a character over $K$ relative to $\sigma$. Because $G$ is abelian-by-prime-power and $L$ is algebraically closed of characteristic zero, every irreducible character $\varphi$ of $G$ over $L$ is either linear (degree $1$) or induced from a character $\psi$ over $L$ of some proper subgroup $T<G$. If $\varphi$ is linear, then since $g^m=1$ for all $g\in G$ and $K$ contains a primitive $m$-th root of unity $\zeta$ ($m\neq 0$), $\varphi$ descends to a character over $K$ relative to $\sigma$. If $\varphi$ is induced from $\psi$ on a proper subgroup $T<G$, then $|T|<|G|$, $t^m=1$ for all $t\in T$, and $T$ is again abelian-by-prime-power; by the induction hypothesis $\psi$ is a character of $T$ over $K$ relative to $\sigma$, and since induction preserves characters over $K$ relative to $\sigma$, $\varphi$ is a character of $G$ over $K$ relative to $\sigma$.
