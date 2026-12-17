---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsIsCharEqAddOfPairNeZeroStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a constituent-removal theorem for finite-group characters over characteristic-zero fields: if an irreducible character $\phi$ has nonzero character pairing with a character $a$, then $\phi$ occurs in $a$, and removing one copy of $\phi$ leaves another character $c$, so that $a=\phi+c$.

Let $K$ and $L$ be fields, with $L$ equipped with a $K$-algebra structure, and let $\iota:K\to L$ be the resulting field homomorphism. Let $G$ be a group. A function $\phi:G\to L$ is an irreducible $K$-character with values in $L$ if there exist a natural number $r$ and an irreducible representation $\rho:G\to \operatorname{GL}_r(K)$ such that

$$
\phi(g)=\iota(\operatorname{tr}\rho(g))
$$

for every $g\in G$. If the word “irreducible” is omitted, so that the representation $\rho$ is allowed to be any finite-dimensional representation, then $\phi$ is called a $K$-character with values in $L$. Thus a $K$-character is the trace character of a finite-dimensional $K$-representation of $G$, transported to $L$ by the algebra structure map.

For a finite group $G$, the character pairing of two functions $u,v:G\to L$ is

$$
\langle u,v\rangle
=
m^{-1}\sum_{g\in G}u(g)v(g^{-1}),
$$

where $m$ is the image in $L$ of the order of $G$. Since $L$ has characteristic zero, this element $m$ is nonzero and invertible in $L$.

<!-- lean: GlobalTheory.T.exists_isChar_eq_add_of_pair_ne_zero' -->
**Theorem.** Let $K$ and $L$ be fields of characteristic zero, let $L$ be a $K$-algebra, and let $G$ be a finite group. Let $\phi,a:G\to L$. If $\phi$ is an irreducible $K$-character, $a$ is a $K$-character, and

$$
\langle a,\phi\rangle\neq 0,
$$

then there exists a $K$-character $c:G\to L$ such that

$$
a(g)=\phi(g)+c(g)
$$

for every $g\in G$. Equivalently, a nonzero pairing of a character $a$ with an irreducible character $\phi$ forces $\phi$ to be a direct summand of $a$, and the complementary character is again a character.

**Proof idea.** Let $V$ be a finite-dimensional $K$-representation of $G$ whose character is $a$. Since $K$ has characteristic zero, the order of $G$ is invertible in $K$; averaging a projection onto a $G$-stable subspace over the finite group produces a $G$-equivariant projection, so $V$ is semisimple. Hence $V$ decomposes as a direct sum of irreducible $K$-representations. For an irreducible summand $W$ with character $\psi$, the pairing $\langle \psi,\phi\rangle$ vanishes unless $W$ is isomorphic to the irreducible representation affording $\phi$. For the representation affording $\phi$, the self-pairing is the dimension over $K$ of its endomorphism algebra, which is a finite-dimensional division algebra and therefore has positive dimension. Thus the nonzero pairing $\langle a,\phi\rangle$ means that the decomposition of $V$ contains at least one copy of the irreducible representation affording $\phi$. Removing one such copy and taking $c$ to be the character of the remaining direct summand gives a $K$-character $c$ with $a=\phi+c$.

The finite-group hypothesis makes the character sum finite. The characteristic-zero hypothesis on $K$ supplies semisimplicity and the invertibility of the group order in $K$. The characteristic-zero hypothesis on $L$ makes the inverse $m^{-1}$ in the pairing meaningful. The algebra structure is used to view $K$-valued trace characters inside $L$. The irreducibility of $\phi$ and the character hypothesis on $a$ identify the irreducible summand being removed, and the nonzero pairing is precisely the condition that such a summand occurs.
