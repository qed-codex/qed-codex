---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharOfIsPrimitiveRoot.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main theorem is a descent theorem for ordinary characters of finite groups. Suppose $L$ is an algebraically closed field of characteristic zero, $K$ is a characteristic-zero subfield of $L$, and $K$ contains a primitive $m$-th root of unity for a nonzero $m$. Let $G$ be a finite group whose exponent divides $m$, so that $g^m=1$ for every $g\in G$. Then every character of $G$ that is defined over $L$ is already defined over $K$. The central idea is to reduce the problem to abelian-by-prime-power subgroups, where the primitive root supplies all necessary roots of unity, and then to use the standard virtual-character induction criterion to pass back to the whole finite group.

Let $E$ and $F$ be fields with a fixed field embedding $\iota:E\to F$. For a group $H$, a function $\theta:H\to F$ is an $E$-character if there are a nonnegative integer $d$ and a finite-dimensional $E$-linear representation $\rho$ of $H$ on $E^d$ such that

$$
\theta(h)=\iota\bigl(\operatorname{tr}\rho(h)\bigr)
\qquad (h\in H).
$$

If $E=F$ and $\iota$ is the identity, we simply call $\theta$ an $F$-character. A virtual $E$-character is an integer linear combination of $E$-characters.

*Lemma 1 (ordinary plus virtual).* Let $E$ and $F$ be characteristic-zero fields with $E$ embedded in $F$, and let $F$ be algebraically closed. Let $H$ be a finite group. If $\theta:H\to F$ is both a virtual $E$-character and an $F$-character, then $\theta$ is an $E$-character.

Indeed, decompose $\theta$ over $F$ into irreducible $F$-characters. Since $\theta$ is virtual over $E$, the multiplicities are constrained by the Schur indices of the relevant irreducible representations. The nonnegative multiplicities occurring because $\theta$ is an actual $F$-character force the corresponding $E$-irreducible constituents to assemble into an actual $E$-representation. Characteristic zero and algebraic closure of $F$ ensure that ordinary representation theory is semisimple and split over $F$.

*Lemma 2 (abelian-by-prime-power case).* Let $E$ and $F$ be characteristic-zero fields with $E$ embedded in $F$, and let $F$ be algebraically closed. Let $r$ be a positive integer and let $\eta\in E$ be a primitive $r$-th root of unity. Let $H$ be a finite abelian-by-prime-power group, meaning a finite group having a normal abelian subgroup whose quotient is a prime-power group, and suppose that the exponent of $H$ divides $r$. Then every $F$-character of $H$ is an $E$-character.

Induct along a normal abelian subgroup with prime-power quotient. Linear characters of abelian sections take values among $r$-th roots of unity. Since $\eta$ is primitive and lies in $E$, all these roots of unity lie in $E$. Clifford theory then assembles the resulting eigenspaces into representations over $E$. The characteristic-zero and algebraically-closed assumptions make ordinary character theory semisimple and split over $F$.

*Lemma 3 (global induction criterion).* Let $E$ and $F$ be characteristic-zero fields with $E$ embedded in $F$, and let $F$ be algebraically closed. Let $G$ be a finite group. If every $F$-character of every abelian-by-prime-power subgroup of $G$ is an $E$-character, then every $F$-character of $G$ is a virtual $E$-character.

By the standard induction criterion for virtual characters, every ordinary character of a finite group is an integer linear combination of characters induced from elementary subgroups, and elementary subgroups are abelian-by-prime-power. The hypothesis makes each such induced character an $E$-character, so the resulting integer combination is virtual over $E$.

<!-- lean: GlobalTheory.BI.isChar_of_isPrimitiveRoot -->
**Main Theorem.** Let $K$ and $L$ be characteristic-zero fields, with $K$ embedded in $L$ via $\iota:K\to L$, and let $L$ be algebraically closed. Let $m$ be a nonzero natural number and let $\zeta\in K$ be a primitive $m$-th root of unity. Let $G$ be a finite group satisfying $g^m=1$ for every $g\in G$. If $\chi:G\to L$ is an $L$-character, then $\chi$ is a $K$-character. Equivalently, there exist a nonnegative integer $d$ and a finite-dimensional $K$-linear representation $\rho$ of $G$ on $K^d$ such that

$$
\chi(g)=\iota\bigl(\operatorname{tr}\rho(g)\bigr)
\qquad (g\in G).
$$

Proof. We verify the local hypothesis of Lemma 3. Let $H\le G$ be an abelian-by-prime-power subgroup and let $\psi:H\to L$ be an $L$-character. Since $H\le G$ and $g^m=1$ for all $g\in G$, the exponent of $H$ divides $m$. The integer $m$ is nonzero and $\zeta\in K$ is a primitive $m$-th root of unity, so Lemma 2, applied with $E=K$, $F=L$, $r=m$, and $\eta=\zeta$, shows that $\psi$ is a $K$-character. Thus every $L$-character of every abelian-by-prime-power subgroup of $G$ is defined over $K$. Lemma 3 now gives that $\chi$ is a virtual $K$-character. The original assumption says that $\chi$ is an $L$-character. Lemma 1 therefore implies that $\chi$ is a $K$-character. This proves the theorem.

The characteristic-zero hypotheses are used in the character-theoretic descent and induction steps. Algebraic closure of $L$ is used to split ordinary representations and characters. The nonzero $m$ and the primitive root $\zeta$ supply all relevant roots of unity inside $K$. Finiteness of $G$ and the exponent condition $g^m=1$ are used to apply the subgroup reduction and the local abelian-by-prime-power lemma. Finally, the algebra structure on $L$ over $K$ is precisely the embedding through which $K$-character values are viewed inside $L$.
