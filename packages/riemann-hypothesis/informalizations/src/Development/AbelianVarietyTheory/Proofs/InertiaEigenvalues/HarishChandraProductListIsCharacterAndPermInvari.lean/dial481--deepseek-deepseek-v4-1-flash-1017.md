---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraProductListIsCharacterAndPermInvari.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes that the iterated Harish-Chandra product $\mathcal H_L(\deg(L))$ of a list $L$ of character packets on general linear groups over a prime field is again a character at the total degree of the list, and that this product is invariant under permutation of the list. The central idea is to prove the character property by induction on the list using the Harish-Chandra induction character-restriction decomposition, and to prove permutation invariance by induction on the permutation, with adjacent swaps handled by the associativity and commutativity of the Harish-Chandra exterior product for class functions.

Throughout, a character of a group $H$ means the trace function of a finite-dimensional complex representation $\rho:H\to \mathrm{GL}(V)$, namely $x\mapsto \operatorname{tr}(\rho(x))$. A class function on $H$ is a function $\chi:H\to\mathbb C$ satisfying $\chi(yxy^{-1})=\chi(x)$ for all $x,y\in H$.

Fix a prime $g$. Put $\mathbb F_g=\mathbb Z/g\mathbb Z$ and, for $n\in\mathbb N$,
$$G_g(n)=\mathrm{GL}_n(\mathbb F_g).$$
A packet is a pair $(d,\phi)$ with $d\in\mathbb N$ and $\phi:G_g(d)\to\mathbb C$. Let $\mathcal P_g$ denote the type of such packets. For a list $L$ of packets, define its degree by
$$\deg(L)=\sum_{(d,\phi)\in L} d.$$
For $a,n\in\mathbb N$, let $P_a^{(n)}=\{u\in G_g(n) : u_{i,j}=0\text{ whenever }j<a\le i<n\}$ be the standard block upper-triangular parabolic subgroup of $G_g(n)$, and for $u\in G_g(n)$ write $\operatorname{tl}_a(u)\in G_g(a)$ and $\operatorname{br}_{a,b}(u)\in G_g(b)$ for the invertible parts of the top-left $a\times a$ block and the $b\times b$ block starting at index $(a,a)$ (extended by zero outside $n$ and mapped to the identity if non-invertible). For natural numbers $a,b$, functions $\phi:G_g(a)\to\mathbb C$ and $\psi:G_g(b)\to\mathbb C$, and $n\in\mathbb N$, define the two-block Harish-Chandra product $\operatorname{HC}_g(a,b;\phi,\psi;n):G_g(n)\to\mathbb C$ by
$$\operatorname{HC}_g(a,b;\phi,\psi;n)(x)
=
\frac{1}{|P_a^{(n)}|}
\sum_{\substack{y\in G_g(n)\\ y^{-1}xy\in P_a^{(n)}}}
\phi\bigl(\operatorname{tl}_a(y^{-1}xy)\bigr)\,
\psi\bigl(\operatorname{br}_{a,b}(y^{-1}xy)\bigr).$$

The list product $\mathcal H_L(n)$ is defined recursively as follows. For the empty list $\varnothing$, $\mathcal H_{\varnothing}(n)$ is the constant function $\mathbf 1$ on $G_g(n)$. If $L$ is obtained by prepending a packet $(d,\phi)$ to a tail $M$, then for every $n$ and every $u\in G_g(n)$,

$$
\mathcal H_L(n)(u)
=\operatorname{HC}_g(d,\deg(M);\phi,\mathcal H_M(\deg(M));n)(u).
$$

Thus the head packet is paired with the already formed product of the tail, evaluated at the tail degree.

We first record the basic character and class-function facts.

<!-- lean: GlobalTheory.GLqPerm.isChar_one -->
**Lemma 1 (The constant function one is a character).** For any group $H$, the constant function $\chi(x)=1$ is a character of $H$.

Indeed, the one-dimensional trivial representation has character identically $1$, since the trace of the identity on a one-dimensional complex space is $1$.

<!-- lean: GlobalTheory.GLqPerm.isClass_of_isChar -->
**Lemma 2 (Characters are class functions).** For any group $H$, every character $\chi$ of $H$ is a class function.

If $\chi$ is the character of a finite-dimensional complex representation $\rho$ on $V$, then for $x,y\in H$,

$$
\chi(yxy^{-1})
=\operatorname{tr}\bigl(\rho(y)\rho(x)\rho(y)^{-1}\bigr)
=\operatorname{tr}\bigl(\rho(x)\bigr)
=\chi(x),
$$

using the cyclic invariance of trace and the invertibility of $\rho(y)$.

Next, for the fixed prime $g$, we have the following formal properties of degrees and Harish-Chandra products.

<!-- lean: GlobalTheory.GLqPerm.degL_perm -->
**Lemma 3 (Degree is invariant under permutation).** If $L$ and $L'$ are lists of packets with $L\sim L'$, meaning that $L'$ is a permutation of $L$, then
$$\deg(L)=\deg(L').$$
This follows because permutation of the list only rearranges the summands in the sum of first components.

<!-- lean: GlobalTheory.GLqPerm.hc_congr_mid -->
**Lemma 4 (Congruence in the middle degree).** Let $a,n,m,m'\in\mathbb N$, let $\phi:G_g(a)\to\mathbb C$, and let $\{F_m\}_{m\in\mathbb N}$ be a family of functions $F_m:G_g(m)\to\mathbb C$. If $m=m'$, then

$$
\operatorname{HC}_g(a,m;\phi,F_m;n)
=\operatorname{HC}_g(a,m';\phi,F_{m'};n).
$$

This is immediate by substituting the equality $m=m'$.

<!-- lean: GlobalTheory.GLqPerm.hc_congr_left -->
**Lemma 5 (Congruence in the left degree).** Let $c,n,m,m'\in\mathbb N$, let $\psi:G_g(c)\to\mathbb C$, and let $\{F_m\}_{m\in\mathbb N}$ be a family of functions $F_m:G_g(m)\to\mathbb C$. If $m=m'$, then

$$
\operatorname{HC}_g(m,c;F_m,\psi;n)
=\operatorname{HC}_g(m',c;F_{m'},\psi;n).
$$

Again this follows by substituting $m=m'$.

The first substantial result is the character property of the list product.

<!-- lean: GlobalTheory.GLqPerm.isChar_hcL -->
**Theorem 6 (The list product of character packets is a character).** Let $L$ be a list of packets. Assume that for every packet $(d,\phi)$ occurring in $L$, the function $\phi$ is a character of $G_g(d)$. Then
$$\mathcal H_L(\deg(L))$$
is a character of $G_g(\deg(L))$.

The proof is by induction on the list. For the empty list, $\mathcal H_{\varnothing}(\deg(\varnothing))=\mathbf 1$, which is a character by Lemma 1. For the induction step, write $L$ as the result of prepending a packet $(d,\phi)$ to a tail $M$. By the induction hypothesis, $\mathcal H_M(\deg(M))$ is a character. By hypothesis, $\phi$ is a character. Also
$$\deg(L)=d+\deg(M).$$
The Harish-Chandra induction character-restriction decomposition says that for a prime $g$, if $a,b,n\in\mathbb N$ with $n=a+b$, and if $\phi$ and $\psi$ are characters of $G_g(a)$ and $G_g(b)$ respectively, then $\operatorname{HC}_g(a,b;\phi,\psi;n)$ is a character of $G_g(n)$. Applying this with $a=d$, $b=\deg(M)$, and $n=\deg(L)$ shows that

$$
\mathcal H_L(\deg(L))
=\operatorname{HC}_g(d,\deg(M);\phi,\mathcal H_M(\deg(M));\deg(L))
$$

is a character. This completes the induction. The primality of $g$ is used here to make $\mathbb F_g$ a field and to apply the Harish-Chandra character-restriction decomposition.

We now turn to permutation invariance. We use the following standard identities for the Harish-Chandra exterior product. For a prime $g$, natural numbers $a,b,c,n$, and class functions $\phi:G_g(a)\to\mathbb C$, $\psi:G_g(b)\to\mathbb C$, $\theta:G_g(c)\to\mathbb C$, the Harish-Chandra product is associative:

$$
\operatorname{HC}_g(a,b+c;\phi,\operatorname{HC}_g(b,c;\psi,\theta;b+c);n)
=
\operatorname{HC}_g(a+b,c;\operatorname{HC}_g(a,b;\phi,\psi;a+b),\theta;n)
$$

whenever $n=a+b+c$, and commutative at total degree:

$$
\operatorname{HC}_g(a,b;\phi,\psi;n)
=
\operatorname{HC}_g(b,a;\psi,\phi;n)
$$

whenever $n=a+b$. These are the associativity and commutativity identities for the Harish-Chandra exterior product; they require the three functions to be class functions.

<!-- lean: GlobalTheory.GLqPerm.hcL_perm -->
**Theorem 7 (The list product is invariant under permutation).** Let $L$ and $L'$ be lists of packets with $L\sim L'$. Assume that every packet in $L$ has character second component. Then for every $n\in\mathbb N$ with $n=\deg(L)$,
$$\mathcal H_L(n)=\mathcal H_{L'}(n).$$

The proof is by induction on the permutation relation.

For the empty list, both sides are the empty product, hence equal.

Suppose the permutation is obtained by keeping the same head. Thus $L$ is obtained by prepending a packet $(d,\phi)$ to a tail $M$, and $L'$ is obtained by prepending the same packet $(d,\phi)$ to a tail $N$, where $M\sim N$. By the induction hypothesis applied to $M\sim N$ at degree $\deg(M)$, and using the fact that $\deg(M)=\deg(N)$ by Lemma 3, the two tail products agree at the relevant degree. Lemma 4, the congruence in the middle degree, then identifies the two nested Harish-Chandra products. Hence $\mathcal H_L(n)=\mathcal H_{L'}(n)$.

The nontrivial case is an adjacent swap. Write

$$
L=(a,\phi)::(b,\psi)::M,
\qquad
L'=(b,\psi)::(a,\phi)::M,
$$

and put $d=\deg(M)$ and $\eta=\mathcal H_M(d)$. By the hypothesis on $L$, both $\phi$ and $\psi$ are characters. By Theorem 6 applied to the tail $M$, the function $\eta$ is also a character. Hence by Lemma 2, the functions $\phi,\psi,\eta$ are class functions. Since $n=\deg(L)=a+b+d$, the associativity identity for the Harish-Chandra exterior product rewrites the nested product for $L$ as

$$
\operatorname{HC}_g(a+b,d;\operatorname{HC}_g(a,b;\phi,\psi;a+b),\eta;n),
$$

and the nested product for $L'$ as

$$
\operatorname{HC}_g(b+a,d;\operatorname{HC}_g(b,a;\psi,\phi;b+a),\eta;n).
$$

The commutativity identity gives

$$
\operatorname{HC}_g(a,b;\phi,\psi;a+b)
=
\operatorname{HC}_g(b,a;\psi,\phi;b+a),
$$

using $a+b=b+a$. Lemma 5, the congruence in the left degree, then identifies the two outer products. Thus $\mathcal H_L(n)=\mathcal H_{L'}(n)$ for the adjacent swap.

Finally, if the permutation is a composition of two permutations, the result follows by chaining the equalities. The degree condition for the second step is ensured by Lemma 3. This proves the theorem.

Combining the character and permutation results gives the main theorem.

<!-- lean: GlobalTheory.gl_list_product_perm_char -->
**Theorem 8 (Main theorem: character and permutation invariance).** Let $g$ be prime, let $L$ and $L'$ be lists of packets, and let $n\in\mathbb N$ satisfy $n=\deg(L)$. Assume that every packet in $L$ has character second component. Then
$$\mathcal H_L(n)$$
is a character of $G_g(n)$, and if $L\sim L'$, then
$$\mathcal H_L(n)=\mathcal H_{L'}(n).$$

The first assertion is Theorem 6 evaluated at $n=\deg(L)$. The second assertion is Theorem 7 evaluated at $n=\deg(L)$. This is the product-list character and permutation-invariance theorem for Harish-Chandra products over the prime field $\mathbb F_g$.
