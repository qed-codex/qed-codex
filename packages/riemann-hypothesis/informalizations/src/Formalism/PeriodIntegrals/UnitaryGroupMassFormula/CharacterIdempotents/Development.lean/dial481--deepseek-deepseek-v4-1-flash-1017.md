---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/CharacterIdempotents/Development.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this development is that the full character-idempotent property for finite-dimensional complex representations of finite groups follows from three isolated conditions: centrality, prescribed scalar action on simple representations, and multiplication rules for character elements. The central idea is to package exactly the three ingredients needed for the standard idempotent behavior of the character element attached to a simple representation.

Let $G$ be a finite group, let $\mathbb C G$ be its complex group algebra with standard basis elements $e_g$ for $g\in G$, and let all representations be finite-dimensional complex representations of the indicated group. For a representation $V$ of $G$, let $\chi_V$ denote its character, and let $\rho_V^\#:\mathbb C G\to\operatorname{End}_{\mathbb C}(V)$ be the algebra homomorphism induced by the representation, so that $\rho_V^\#(e_g)$ is the action of $g$ on $V$. For each representation $V$, define the character element
$$
c_V=\frac{\dim_{\mathbb C}V}{|G|}\sum_{g\in G}\chi_V(g^{-1})e_g\in\mathbb C G .
$$
We write $1_W$ and $0_W$ for the identity and zero endomorphisms of a representation $W$, and $0_{\mathbb C G}$ for the zero element of the group algebra.

<!-- lean: PI.CharIdemW.Central -->
**Definition 1 (Centrality of character elements).** The centrality property is the following: for every finite group $G$, every finite-dimensional complex representation $V$ of $G$, and every $x\in\mathbb C G$, one has
$$
c_V x=x c_V .
$$

<!-- lean: PI.CharIdemW.Scalar -->
**Definition 2 (Scalar action on simple representations).** The scalar-action property is the following: for every finite group $G$ and every pair of simple finite-dimensional complex representations $V,W$ of $G$, if $V\cong W$, then
$$
\rho_W^\#(c_V)=1_W,
$$
while if $V\not\cong W$, then
$$
\rho_W^\#(c_V)=0_W.
$$

<!-- lean: PI.CharIdemW.MulEq -->
**Definition 3 (Multiplication rules for character elements).** The multiplication property is the following: for every finite group $G$ and every pair of simple finite-dimensional complex representations $V,W$ of $G$, if $V\cong W$, then
$$
c_V c_W=c_W,
$$
while if $V\not\cong W$, then
$$
c_V c_W=0_{\mathbb C G}.
$$

<!-- lean: PI.CharIdemW.charIdem_of -->
**Theorem 4 (Character-idempotent property from centrality, scalar action, and multiplication rules).** Assume the centrality property, the scalar-action property, and the multiplication property. Then for every finite group $G$ and every pair of simple finite-dimensional complex representations $V,W$ of $G$, the following five assertions hold:

1. $\rho_V^\#(c_V)=1_V$;
2. if $V\not\cong W$, then $\rho_W^\#(c_V)=0_W$;
3. $c_V^2=c_V$;
4. for every $x\in\mathbb C G$, one has $c_V x=x c_V$;
5. if $V\not\cong W$, then $c_V c_W=0_{\mathbb C G}$.

Indeed, for the first assertion, apply the scalar-action property to the pair $(V,V)$ and the identity isomorphism $V\cong V$. For the second assertion, apply the scalar-action property to the pair $(V,W)$ under the hypothesis $V\not\cong W$. For the third assertion, apply the multiplication property to $(V,V)$ and the identity isomorphism $V\cong V$, obtaining $c_V c_V=c_V$. The fourth assertion is exactly the centrality property applied to $G$, $V$, and the arbitrary element $x\in\mathbb C G$. Finally, the fifth assertion is the zero case of the multiplication property applied to the pair $(V,W)$ under $V\not\cong W$.
