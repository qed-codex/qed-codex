---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInductionIrreducible.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $K$ be a field, let $L$ be a field equipped with a $K$-algebra structure, and suppose both $K$ and $L$ have characteristic zero. Let $G$ be a finite group. Functions $G\to L$ are added pointwise, and $\mathbf 0$ denotes the identically zero function.

For a finite-dimensional $K$-linear representation $\rho$ of $G$, its character is the function $g\mapsto \operatorname{tr}(\rho(g))\in K$. Composing with the structure map $K\to L$ gives a function $G\to L$. A function $a:G\to L$ is called a $K$-character if it arises this way from some finite-dimensional representation of $G$ over $K$. It is called an irreducible $K$-character if it arises this way from an irreducible finite-dimensional representation over $K$. The zero function is the character of the zero-dimensional representation.

The main result is an induction principle for $K$-characters: to prove that a property holds for every $K$-character, it suffices to prove it for the zero function and to prove that it is preserved when adding an irreducible $K$-character to a $K$-character already known to satisfy the property.

*Lemma 1.* For every $K$-character $a:G\to L$, there is a natural number $d$ such that $a(e)=d$, where $e$ is the identity element of $G$.

*Proof.* Choose a finite-dimensional representation $\rho$ over $K$ whose scalar-extended character is $a$. If $\rho$ acts on a $d$-dimensional space, then the trace of $\rho(e)$ is $d$. Applying the structure map $K\to L$ gives $a(e)=d$. ∎

*Lemma 2.* For every irreducible $K$-character $\phi:G\to L$, there is a natural number $m>0$ such that $\phi(e)=m$.

*Proof.* As above, $\phi(e)$ is the dimension of a representing irreducible representation. In the formal definition used here, an irreducible representation has a simple order of subrepresentations, and a simple order is nontrivial. If the dimension were $0$, the representing space would be zero and its lattice of subrepresentations would be a singleton, contradicting this nontriviality. Hence the dimension is positive. ∎

*Lemma 3.* If $a:G\to L$ is a nonzero $K$-character, then there exist an irreducible $K$-character $\phi:G\to L$ and a $K$-character $c:G\to L$ such that $a=\phi+c$. This is the decomposition step used below; it holds for any group $G$ and any field $K$ (by taking a nonzero subrepresentation of minimal dimension and passing to the quotient representation, using additivity of trace in a short exact sequence).

<!-- lean: GlobalTheory.BI.isChar_induction -->
**Theorem.** Let $Q$ be a property of functions $G\to L$. Suppose that:

1. $Q(\mathbf 0)$ holds;
2. whenever $\phi:G\to L$ is an irreducible $K$-character, $c:G\to L$ is a $K$-character, and $Q(c)$ holds, then $Q(\phi+c)$ holds.

Then $Q(a)$ holds for every $K$-character $a:G\to L$.

*Proof.* We prove the stronger claim that for every natural number $d$, every $K$-character $b:G\to L$ with $b(e)=d$ satisfies $Q(b)$, by strong induction on $d$.

Fix $d$, and let $b$ be a $K$-character with $b(e)=d$. If $b=\mathbf 0$, then $Q(b)$ holds by the first assumption. Otherwise, Lemma 3 gives an irreducible $K$-character $\phi$ and a $K$-character $c$ with $b=\phi+c$. By Lemma 2, write $\phi(e)=m$ with $m>0$, and by Lemma 1, write $c(e)=k$ for some natural number $k$. Since $b(e)=d$, we have $d=m+k$ in $L$. Because $L$ has characteristic zero, the natural map $\mathbb N\to L$ is injective, so $d=m+k$ in $\mathbb N$. Since $m>0$, it follows that $k<d$. By the strong induction hypothesis, $Q(c)$ holds. The second assumption applied to $\phi$ and $c$ then gives $Q(\phi+c)$, hence $Q(b)$. This proves the claim.

Finally, given any $K$-character $a:G\to L$, Lemma 1 gives a natural number $d$ with $a(e)=d$, and the claim yields $Q(a)$. ∎
