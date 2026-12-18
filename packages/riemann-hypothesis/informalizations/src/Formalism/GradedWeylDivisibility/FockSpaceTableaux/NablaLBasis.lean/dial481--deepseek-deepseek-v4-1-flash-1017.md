---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLBasis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a transfer principle for weight bases in multivariate polynomial rings under the row action of an invertible matrix. Assuming that the row action is compatible with matrix multiplication, the theorem shows that applying the inverse row action to a weight basis after extending scalars from a domain to a field again produces a linearly independent family, and that its span is the corresponding twisted weight subspace. The proof constructs an explicit injective linear map, shows it preserves linear independence, and uses the inverse row action to identify the image of the weight subspace with the twisted subspace.

For a commutative ring $C$, a natural number $k$, and a $k\times k$ matrix $A=(a_{rs})$ over $C$, let $T_A$ denote the $C$-algebra endomorphism of the polynomial ring $C[X_{r,j}: r\in\mathrm{Fin}(k),\, j\in\mathrm{Fin}(n)]$ determined on variables by
$$T_A(X_{r,j})=\sum_{s\in\mathrm{Fin}(k)} a_{rs}X_{s,j}.$$
For matrices $A,B$ over $C$, one has the composition law
$$T_A\circ T_B=T_{BA},$$
where $BA$ is the usual matrix product. The hypothesis of the theorem is precisely this law, assumed for every commutative ring $C$, every natural $k,n$, and all $k\times k$ matrices $A,B$ over $C$. In particular, $T_1$ is the identity endomorphism, because it fixes every variable $X_{r,j}$.

Let $R$ be a commutative domain, let $K$ be a field, and let $\varphi:R\to K$ be an injective ring homomorphism making $K$ an $R$-algebra. Let $\Phi:R[X]\to K[X]$ be the induced injective coefficient-extension map. For fixed $k,n$, a polynomial in $R[X]$ is weighted homogeneous of column degree $\nu:\mathrm{Fin}(n)\to\mathbb N$ if every monomial $X^m$ occurring with nonzero coefficient satisfies $\sum_{r\in\mathrm{Fin}(k)} m(r,j)=\nu(j)$ for every $j\in\mathrm{Fin}(n)$, and it is row-weighted homogeneous of degree $\mu:\mathrm{Fin}(k)\to\mathbb N$ if every monomial $X^m$ occurring with nonzero coefficient satisfies $\sum_{j\in\mathrm{Fin}(n)} m(r,j)=\mu(r)$ for every $r\in\mathrm{Fin}(k)$. Adjoin one extra variable $z$ to form $R[X,z]$, let $\varepsilon:R[X]\to R[X,z]$ be the inclusion fixing each $X_{r,j}$, and for $l,j\in\mathrm{Fin}(n)$ let $C_{l,j}:R[X]\to R[X,z]$ be the $R$-algebra homomorphism sending $X_{r,j}\mapsto X_{r,j}+z\,X_{r,l}$ and $X_{r,t}\mapsto X_{r,t}$ for $t\neq j$. Define the dual Weyl submodule $W_\nu\subseteq R[X]$ to be the $R$-submodule consisting of all polynomials that are weighted homogeneous of column degree $\nu$ and satisfy $C_{l,j}(f)=\varepsilon(f)$ for all $l,j\in\mathrm{Fin}(n)$ with $l<j$. A weight basis $(b_i)_{i\in\iota}$ for $\nu$ with row weights $\mu_i:\mathrm{Fin}(k)\to\mathbb N$ is a family in $R[X]$ that is linearly independent over $R$, has $R$-span equal to $W_\nu$, and has each $b_i$ row-weighted homogeneous of degree $\mu_i$. Define the twisted weight subspace
$$\mathcal V_{\nu,g}=\{\,F\in K[X] : T_g(F)\in \Phi(W_\nu)\,\},$$
viewing $K[X]$ as an $R$-module by restriction of scalars along $\varphi$.

<!-- lean: Formalism.GradedWeylDivisibility.nablaLBasis_of -->
**Theorem (Twisted weight bases).** Assume the composition law $T_A\circ T_B=T_{BA}$ for all commutative rings and all matrices over them. Let $R$ be a commutative domain, $K$ a field, and $\varphi:R\to K$ an injective algebra map. Let $k,n$ be natural numbers, let $\nu:\mathrm{Fin}(n)\to\mathbb N$, let $\iota$ be an index set, let $(b_i)_{i\in\iota}$ be a weight basis for $\nu$ with weights $\mu_i:\mathrm{Fin}(k)\to\mathbb N$, and let $g$ be a $k\times k$ matrix over $K$ with unit determinant. Then the family
$$\bigl(T_{g^{-1}}(\Phi(b_i))\bigr)_{i\in\iota}$$
is linearly independent over $R$, and its $R$-span in $K[X]$ equals $\mathcal V_{\nu,g}$.

*Proof.* Since $g$ has unit determinant, it has an inverse $g^{-1}$. Applying the assumed composition law with $g$ and $g^{-1}$ in both orders gives
$$T_g\circ T_{g^{-1}}=T_{g^{-1}g}=T_1=\operatorname{id},\qquad
T_{g^{-1}}\circ T_g=T_{gg^{-1}}=T_1=\operatorname{id}.$$
Thus $T_g$ and $T_{g^{-1}}$ are mutually inverse algebra endomorphisms of $K[X]$. This is where the unit-determinant hypothesis and the composition law are used.

Define an $R$-linear map $S:R[X]\to K[X]$ by
$$S(P)=T_{g^{-1}}(\Phi(P)).$$
If $S(P)=S(Q)$, then applying $T_g$ yields $\Phi(P)=\Phi(Q)$ by the inverse identities above. Since $\varphi$ is injective, the coefficient-extension map $\Phi$ is injective, so $P=Q$. Hence $S$ is injective; here the injectivity of $\varphi$ is used.

The given weight basis $(b_i)$ is linearly independent over $R$. Since $S$ is injective and $R$-linear, the image family $(S(b_i))$ is also linearly independent over $R$: any finite relation $\sum_i c_iS(b_i)=0$ gives $S(\sum_i c_i b_i)=0$, hence $\sum_i c_i b_i=0$, and therefore all $c_i=0$.

For the span, linearity of $S$ and the spanning property of the weight basis give
$$\operatorname{span}_R\{S(b_i)\}=S\bigl(\operatorname{span}_R\{b_i\}\bigr)=S(W_\nu).$$
It remains to identify $S(W_\nu)$ with $\mathcal V_{\nu,g}$. If $F=S(P)$ with $P\in W_\nu$, then
$$T_g(F)=T_g\bigl(T_{g^{-1}}(\Phi(P))\bigr)=\Phi(P)\in\Phi(W_\nu),$$
so $F\in\mathcal V_{\nu,g}$. Conversely, if $F\in\mathcal V_{\nu,g}$, then $T_g(F)=\Phi(P)$ for some $P\in W_\nu$. Applying $T_{g^{-1}}$ gives
$$F=T_{g^{-1}}\bigl(T_g(F)\bigr)=T_{g^{-1}}(\Phi(P))=S(P),$$
so $F\in S(W_\nu)$. Therefore $S(W_\nu)=\mathcal V_{\nu,g}$, and hence the $R$-span of the family $\bigl(T_{g^{-1}}(\Phi(b_i))\bigr)$ is exactly $\mathcal V_{\nu,g}$. This completes the proof.
