---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsListProdStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

<!-- lean: GlobalTheory.T.exists_irr_pairs_char_prod_eq_sum -->
The main theorem states that every complex character of the direct product of two finite groups is a finite sum of products of irreducible characters of the two factors. In other words, if $G_1$ and $G_2$ are finite groups and a function $\Phi:G_1\times G_2\to\mathbb C$ is the character of a finite-dimensional complex representation of $G_1\times G_2$, then there are finitely many pairs $(\varphi_i,\psi_i)$, where each $\varphi_i$ is an irreducible character of $G_1$ and each $\psi_i$ is an irreducible character of $G_2$, such that

$$
\Phi(x,y)=\sum_{i=1}^{m}\varphi_i(x)\psi_i(y)
$$

for all $x\in G_1$ and $y\in G_2$. The list of pairs may contain repetitions; the number of occurrences records the multiplicity of each summand.

A complex-valued function on a finite group is called a character if it is the trace of some finite-dimensional complex representation. It is called an irreducible character if it is the character of a simple, equivalently irreducible, finite-dimensional complex representation.

*Lemma.* Let $A$ and $B$ be finite groups. If $S$ is a simple finite-dimensional complex representation of $A\times B$, then there exist simple finite-dimensional complex representations $E$ of $A$ and $F$ of $B$ such that $S$ is isomorphic, as a representation of $A\times B$, to the external tensor product $E\otimes F$, on which $(a,b)$ acts by $e\otimes f\mapsto ae\otimes bf$. Consequently, the character $\chi_S$ satisfies

$$
\chi_S(a,b)=\chi_E(a)\chi_F(b)
$$

for all $a\in A$ and $b\in B$.

Indeed, the complex group algebra of $A\times B$ is isomorphic to the tensor product of the complex group algebras of $A$ and $B$, via $(a,b)\mapsto a\otimes b$. By Maschke’s theorem, over a field of characteristic zero, in particular over $\mathbb C$, every finite-dimensional representation of a finite group is completely reducible; equivalently, the complex group algebra is semisimple. A finite-dimensional semisimple algebra over $\mathbb C$ decomposes as a direct sum of matrix algebras, and the simple modules over a tensor product of such algebras are precisely the external tensor products of simple modules of the factors. Thus $S$ has the asserted form $E\otimes F$. Taking traces gives the character formula, since the trace of a tensor product of linear maps is the product of their traces.

Now let $G_1$ and $G_2$ be finite groups, and let $\Phi:G_1\times G_2\to\mathbb C$ be a character. Choose a finite-dimensional complex representation $V$ of $G_1\times G_2$ whose character is $\Phi$. By Maschke’s theorem, $V$ decomposes as a direct sum of simple subrepresentations,

$$
V\cong V_1\oplus\cdots\oplus V_m,
$$

with $m=0$ allowed when $V$ is zero-dimensional. For each $i$, the lemma gives simple finite-dimensional complex representations $U_i$ of $G_1$ and $W_i$ of $G_2$ such that $V_i\cong U_i\otimes W_i$. Let $\varphi_i$ be the character of $U_i$ and $\psi_i$ the character of $W_i$. Then each $\varphi_i$ is an irreducible character of $G_1$, and each $\psi_i$ is an irreducible character of $G_2$.

For $x\in G_1$ and $y\in G_2$, additivity of the trace over direct sums and the trace formula for tensor products give

$$
\Phi(x,y)
=\operatorname{tr}_V(x,y)
=\sum_{i=1}^{m}\operatorname{tr}_{V_i}(x,y)
=\sum_{i=1}^{m}\varphi_i(x)\psi_i(y).
$$

Thus the list

$$
L=\big((\varphi_1,\psi_1),\ldots,(\varphi_m,\psi_m)\big)
$$

has the required properties: every first component is an irreducible character of $G_1$, every second component is an irreducible character of $G_2$, and the sum of the products over the list equals $\Phi(x,y)$ for every pair $(x,y)\in G_1\times G_2$. This proves the theorem.
