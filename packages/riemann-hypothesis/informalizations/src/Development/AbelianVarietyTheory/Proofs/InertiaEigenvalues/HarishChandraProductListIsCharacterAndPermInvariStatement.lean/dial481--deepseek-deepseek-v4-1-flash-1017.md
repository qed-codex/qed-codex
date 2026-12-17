---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraProductListIsCharacterAndPermInvariStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $g$ be a prime number and let $F=\mathbb{Z}/g\mathbb{Z}$, the field with $g$ elements. For each $r\ge 0$, write
$$G_r=\operatorname{GL}_r(F)$$
for the general linear group of invertible $r\times r$ matrices over $F$. A datum of dimension $d$ is a pair $(d,\varphi)$ where $d\in\mathbb{N}$ and $\varphi:G_d\to\mathbb{C}$ is a complex-valued function. A function $\varphi:G_d\to\mathbb{C}$ is a **character** if there exists a finite-dimensional complex representation $V$ of $G_d$ such that
$$\varphi(x)=\operatorname{tr}(x\mid V)$$
for every $x\in G_d$.

For a finite list
$$L=((d_1,\varphi_1),\dots,(d_s,\varphi_s))$$
of data, define its degree by
$$\deg L=d_1+\cdots+d_s.$$
Using the Harish–Chandra product operation, one recursively defines a list product of the data in $L$. For integers $d,m$ and functions $f:G_d\to\mathbb{C}$, $h:G_m\to\mathbb{C}$, let $H_{d,m}(f,h)_n:G_n\to\mathbb{C}$ denote the Harish–Chandra product of $f$ and $h$, evaluated in ambient dimension $n$. The list product $\operatorname{Prod}(L)_n:G_n\to\mathbb{C}$ is defined by
$$\operatorname{Prod}(\varnothing)_n=\mathbf{1}_{G_n},$$
and, for a list with head $(d,\varphi)$ and tail $M$,

$$
\operatorname{Prod}\bigl((d,\varphi)::M\bigr)_n
=H_{d,\deg M}\bigl(\varphi,\operatorname{Prod}(M)_{\deg M}\bigr)_n.
$$

Thus the product is built from right to left: first the product of the tail is formed at the tail’s total degree, and then it is combined with the head datum by the Harish–Chandra product.

<!-- lean: GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant -->
The main theorem states the following. Let $g$ be prime, let $L$ and $L'$ be finite lists of data, and let $n$ be a natural number satisfying $n=\deg L$. Assume that every second component of every entry of $L$ is a character. Then:

1. $\operatorname{Prod}(L)_n$ is a character of $G_n$;
2. if $L'$ is a permutation of $L$, then
$$\operatorname{Prod}(L)_n=\operatorname{Prod}(L')_n$$
as functions on $G_n$.

The proof is the list-level form of the Harish–Chandra product theorem. The prime hypothesis is used so that $\mathbb{Z}/g\mathbb{Z}$ is a field and hence each $G_r$ is a finite general linear group over a field. The equality $n=\deg L$ places the recursive product in the ambient group $G_n$ corresponding to the sum of the dimensions of the entries. The character hypothesis on the entries of $L$ is used to propagate the character property through the Harish–Chandra product, giving the first assertion. The same list-product theorem shows that the product at total degree is unchanged under permutation of the list; applying this to the permutation $L'$ of $L$ gives the second assertion.
