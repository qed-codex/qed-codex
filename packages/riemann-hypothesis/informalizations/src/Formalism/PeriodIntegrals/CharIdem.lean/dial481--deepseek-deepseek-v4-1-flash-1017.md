---
module: "src/Formalism/PeriodIntegrals/CharIdem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the character-weighted central idempotent in the complex group algebra of a finite group and formulates the standard orthogonality and centrality properties for simple finite-dimensional complex representations. The main assertion is the proposition that, for every finite group $G$ and every pair of simple representations $V,W$, the element $e_V$ acts as the identity on $V$, annihilates every simple representation not isomorphic to $V$, is idempotent and central, and is orthogonal to $e_W$ when $V$ and $W$ are nonisomorphic. The module only defines this proposition; it does not supply a proof.

Let $G$ be a finite group. Denote by $\mathbb C[G]$ the complex group algebra of formal finite sums $\sum_{g\in G} c_g g$ with $c_g\in\mathbb C$, whose multiplication is determined by the group multiplication:
\[
\Bigl(\sum_{g\in G} c_g g\Bigr)\Bigl(\sum_{h\in G} b_h h\Bigr)
=
\sum_{g,h\in G} c_g b_h\,gh .
\]
Its identity is the group identity. For a finite-dimensional complex representation $V$ of $G$ with linear action $\rho_V:G\to GL(V)$, write $d_V=\dim_{\mathbb C}V$ and $\chi_V(g)=\operatorname{tr}(\rho_V(g))$ for the character.

<!-- lean: PI.CharIdem.charIdem -->
**Definition 1 (Character-weighted group-algebra element).** For a finite-dimensional complex representation $V$ of $G$, define
\[
e_V
=
\frac{d_V}{|G|}
\sum_{g\in G}\chi_V(g^{-1})\,g
\in \mathbb C[G].
\]
Thus $e_V$ is the normalized average of the inverse character values over the group.

<!-- lean: PI.CharIdem.act -->
**Definition 2 (Group-algebra action on a representation).** Let $V$ be a finite-dimensional complex representation of $G$ with action $\rho_V$. There is a unique unital $\mathbb C$-algebra homomorphism
\[
\Phi_V:\mathbb C[G]\to\operatorname{End}_{\mathbb C}(V)
\]
such that $\Phi_V(g)=\rho_V(g)$ for every $g\in G$. Explicitly, if $u=\sum_{g\in G} c_g g$, then
\[
\Phi_V(u)=\sum_{g\in G} c_g\rho_V(g).
\]
This is the action of the group algebra on $V$.

<!-- lean: PI.CharIdem.CharIdem -->
**Definition 3 (Central idempotent proposition).** The proposition asserts the following. For every finite group $G$ and every pair of simple finite-dimensional complex representations $V$ and $W$ of $G$, the following five statements hold:

1. $\Phi_V(e_V)=\operatorname{id}_V$.
2. If $V$ and $W$ are not isomorphic as representations of $G$, then $\Phi_W(e_V)=0_{\operatorname{End}(W)}$.
3. $e_V^2=e_V$ in $\mathbb C[G]$.
4. For every $x\in\mathbb C[G]$, $e_Vx=xe_V$.
5. If $V$ and $W$ are not isomorphic as representations of $G$, then $e_Ve_W=0_{\mathbb C[G]}$.

Here $\operatorname{id}_V$ is the identity endomorphism of $V$, $0_{\operatorname{End}(W)}$ is the zero endomorphism of $W$, and $0_{\mathbb C[G]}$ is the zero element of the group algebra. The module defines this proposition but does not prove it.
