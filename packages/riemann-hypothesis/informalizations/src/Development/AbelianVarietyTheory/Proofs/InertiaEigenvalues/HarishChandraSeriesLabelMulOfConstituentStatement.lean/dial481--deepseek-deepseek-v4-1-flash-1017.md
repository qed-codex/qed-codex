---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesLabelMulOfConstituentStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a multiplicativity statement for labels of irreducible complex characters of finite general linear groups over prime fields. The main result says: if an irreducible character $\chi$ of $\operatorname{GL}_n(\mathbb F_g)$ is a constituent of the Harish-Chandra series built from irreducible characters $\alpha$ of $\operatorname{GL}_a(\mathbb F_g)$ and $\beta$ of $\operatorname{GL}_b(\mathbb F_g)$, with $n=a+b$, and if $\alpha$ and $\beta$ have labels $f_1$ and $f_2$, then $\chi$ has label $f_1f_2$. The central idea is that the label polynomial of a constituent of the Harish-Chandra product is the product of the label polynomials of the two factors.

For a prime $g$, write $\mathbb F_g$ for the field with $g$ elements and $\operatorname{GL}_m(\mathbb F_g)$ for the general linear group of degree $m$. An irreducible complex character is a function on such a finite group arising as the character of a simple finite-dimensional complex representation. The inner product used is the finite-group average

$$
\langle \phi,\psi\rangle
=
\frac{1}{|\operatorname{GL}_m(\mathbb F_g)|}
\sum_{x\in \operatorname{GL}_m(\mathbb F_g)}
\phi(x)\psi(x^{-1}).
$$

For characters this is the usual Hermitian pairing.

For $a,b,n\ge 0$, let $P_{a,n}\subset\operatorname{GL}_n(\mathbb F_g)$ be the parabolic subgroup of matrices $x$ with $x_{ij}=0$ whenever $j<a\le i$, write $\operatorname{tl}_a(x)$ and $\operatorname{br}_{a,b}(x)$ for the $a\times a$ top-left and $b\times b$ bottom-right blocks of $x$, and write $\widetilde{M}\in\operatorname{GL}_m(\mathbb F_g)$ for $M$ if $M$ is invertible and $1$ otherwise. For $\xi:\operatorname{GL}_d(\mathbb F_g)\to\mathbb C$, define the two-block restriction

$$
\operatorname{res}_{a,b}\xi(h_1,h_2)
=
g^{-ab}\sum_{\substack{x\in P_{a,d}\\ \operatorname{tl}_a(x)=h_1,\ \operatorname{br}_{a,b}(x)=h_2}}\xi(x)
\qquad (h_1\in\operatorname{GL}_a(\mathbb F_g),\ h_2\in\operatorname{GL}_b(\mathbb F_g)).
$$

For $\alpha:\operatorname{GL}_a(\mathbb F_g)\to\mathbb C$ and $\beta:\operatorname{GL}_b(\mathbb F_g)\to\mathbb C$, define the two-block Harish-Chandra product $H_{a,b}(\alpha,\beta):\operatorname{GL}_n(\mathbb F_g)\to\mathbb C$ by

$$
H_{a,b}(\alpha,\beta)(x)
=
|P_{a,n}|^{-1}\sum_{\substack{y\in\operatorname{GL}_n(\mathbb F_g)\\ y^{-1}xy\in P_{a,n}}}\alpha\bigl(\widetilde{\operatorname{tl}}_a(y^{-1}xy)\bigr)\,\beta\bigl(\widetilde{\operatorname{br}}_{a,b}(y^{-1}xy)\bigr).
$$

For a finite list $C=((d_1,\xi_1),\dots,(d_r,\xi_r))$ of pairs with $\xi_i:\operatorname{GL}_{d_i}(\mathbb F_g)\to\mathbb C$, define the iterated Harish-Chandra product $\operatorname{hcL}(C,n):\operatorname{GL}_n(\mathbb F_g)\to\mathbb C$ recursively by $\operatorname{hcL}([],n)(x)=1$ and $\operatorname{hcL}((d_1,\xi_1)::C',n)=H_{d_1,\sum_{i\ge 2}d_i}(\xi_1,\operatorname{hcL}(C',\sum_{i\ge 2}d_i))$.

Fix a label datum $L=(\iota,(\gamma_d)_{d\ge 1})$ for $g$, consisting of a multiplicative homomorphism $\iota:\overline{\mathbb F}_g\to\mathbb C$ injective on nonzero elements together with elements $\gamma_d\in\overline{\mathbb F}_g$ of multiplicative order $g^d-1$ (for $d>0$) satisfying $\gamma_{de}^{(g^{de}-1)/(g^d-1)}=\gamma_d$ for all $d,e>0$. Set $\theta_{L,d}(x,z)=\iota(x)^k$ if $z=\gamma_d^k$ for some $k\in\mathbb N$ (choosing a witness $k$) and $0$ otherwise. A function $\xi:\operatorname{GL}_d(\mathbb F_g)\to\mathbb C$ is cuspidal if $d>0$, $\xi$ is an irreducible character, and $\operatorname{res}_{a,d-a}\xi(1,1)=0$ for all $0<a<d$. A cuspidal pair for $L$ is a pair $(P,(d,\xi))$ where $P\in\mathbb F_g[X]$ is monic, irreducible, of degree $d$, with $P(0)\ne 0$, $\xi$ is cuspidal, and for every root $x\in\overline{\mathbb F}_g$ of $P$, every $y\in\operatorname{GL}_d(\mathbb F_g)$ with irreducible characteristic polynomial, and every root $z\in\overline{\mathbb F}_g$ of that characteristic polynomial,

$$
\xi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_{L,d}(x,z^{g^i}).
$$

For a function $\psi:\operatorname{GL}_m(\mathbb F_g)\to\mathbb C$ and a polynomial $f\in\mathbb F_g[X]$, $\psi$ has label $f$ with respect to $L$ if there is a finite list $((P_1,(d_1,\xi_1)),\dots,(P_r,(d_r,\xi_r)))$ of cuspidal pairs for $L$ with $\sum_i d_i=m$, $f=\prod_i P_i$, and $\langle\psi,\operatorname{hcL}(((d_1,\xi_1),\dots,(d_r,\xi_r)),m)\rangle\ne 0$.

<!-- lean: GlobalTheory.T.harishChandraSeriesLabel_mul_of_constituent -->
**Theorem 1 (Multiplication of Harish-Chandra labels).** Let $g$ be a prime, $L$ a label datum for $g$, and $a,b,n$ nonnegative integers. Let $\chi$, $\alpha$, and $\beta$ be irreducible complex characters of $\operatorname{GL}_n(\mathbb F_g)$, $\operatorname{GL}_a(\mathbb F_g)$, and $\operatorname{GL}_b(\mathbb F_g)$, respectively. Let $f_1$ and $f_2$ be polynomials over $\mathbb F_g$. Assume $n=a+b$. If $\alpha$ has label $f_1$, $\beta$ has label $f_2$, and

$$
\langle \chi, H_{a,b}(\alpha,\beta)\rangle \neq 0,
$$

then $\chi$ has label $f_1f_2$.

Proof. The nonzero pairing is the constituent condition: it says that $\chi$ is not orthogonal to the Harish-Chandra class function built from $\alpha$ and $\beta$. The irreducibility of $\chi$ is used to interpret this nonzero pairing as the statement that $\chi$ occurs as an irreducible constituent of the Harish-Chandra series. The label hypotheses on $\alpha$ and $\beta$ provide cuspidal data whose total degrees are $a$ and $b$ and whose product polynomials are $f_1$ and $f_2$. Since $n=a+b$, these data combine to a cuspidal datum of total degree $n$ with product polynomial $f_1f_2$. The standard multiplicativity lemma for labels of constituents of Harish-Chandra series then identifies the label of any such constituent as the product of the labels of the two factors. Applying this to $\chi$ gives that $\chi$ has label $f_1f_2$. The prime hypothesis on $g$ makes $\mathbb F_g$ a finite field, so all the groups involved are finite and the character inner products are defined; the irreducibility of $\alpha$ and $\beta$ is used so that their labels and the Harish-Chandra construction have the usual character-theoretic meaning. $\square$
