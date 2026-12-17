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

Fix a label datum $L$ for $g$. It consists of a multiplicative homomorphism from the algebraic closure $\overline{\mathbb F}_g$ of $\mathbb F_g$ to $\mathbb C$, injective on nonzero elements, together with compatible elements of $\overline{\mathbb F}_g$ of multiplicative orders $g^d-1$ for $d>0$. It supplies the fixed normalization used to define labels. A cuspidal pair for $L$ is a pair $(P,(d,\xi))$ where $P\in\mathbb F_g[X]$ is monic, irreducible, of degree $d$, with nonzero constant term, and $\xi:\operatorname{GL}_d(\mathbb F_g)\to\mathbb C$ is a cuspidal irreducible character satisfying Green's character formula determined by $L$ and $P$. For an irreducible character $\psi$ of $\operatorname{GL}_m(\mathbb F_g)$ and a polynomial $f$ over $\mathbb F_g$, $\psi$ has label $f$ with respect to $L$ if there is a finite list of cuspidal pairs for $L$, of total degree $m$, whose first-component product is $f$ and such that $\psi$ has nonzero inner product with the Harish-Chandra class function attached to the list of cusp parameters.

Given $\alpha$ on $\operatorname{GL}_a(\mathbb F_g)$ and $\beta$ on $\operatorname{GL}_b(\mathbb F_g)$, let $H_{a,b}(\alpha,\beta)$ denote the Harish-Chandra class function on $\operatorname{GL}_n(\mathbb F_g)$, where $n=a+b$, obtained from the product function $(x,y)\mapsto \alpha(x)\beta(y)$ by the Harish-Chandra construction. This is the function appearing in the nonzero pairing condition below.

<!-- lean: GlobalTheory.T.harishChandraSeriesLabel_mul_of_constituent -->
**Theorem 1 (Multiplication of Harish-Chandra labels).** Let $g$ be a prime, $L$ a label datum for $g$, and $a,b,n$ nonnegative integers. Let $\chi$, $\alpha$, and $\beta$ be irreducible complex characters of $\operatorname{GL}_n(\mathbb F_g)$, $\operatorname{GL}_a(\mathbb F_g)$, and $\operatorname{GL}_b(\mathbb F_g)$, respectively. Let $f_1$ and $f_2$ be polynomials over $\mathbb F_g$. Assume $n=a+b$. If $\alpha$ has label $f_1$, $\beta$ has label $f_2$, and

$$
\langle \chi, H_{a,b}(\alpha,\beta)\rangle \neq 0,
$$

then $\chi$ has label $f_1f_2$.

Proof. The nonzero pairing is the constituent condition: it says that $\chi$ is not orthogonal to the Harish-Chandra class function built from $\alpha$ and $\beta$. The irreducibility of $\chi$ is used to interpret this nonzero pairing as the statement that $\chi$ occurs as an irreducible constituent of the Harish-Chandra series. The label hypotheses on $\alpha$ and $\beta$ provide cuspidal data whose total degrees are $a$ and $b$ and whose product polynomials are $f_1$ and $f_2$. Since $n=a+b$, these data combine to a cuspidal datum of total degree $n$ with product polynomial $f_1f_2$. The standard multiplicativity lemma for labels of constituents of Harish-Chandra series then identifies the label of any such constituent as the product of the labels of the two factors. Applying this to $\chi$ gives that $\chi$ has label $f_1f_2$. The prime hypothesis on $g$ makes $\mathbb F_g$ a finite field, so all the groups involved are finite and the character inner products are defined; the irreducibility of $\alpha$ and $\beta$ is used so that their labels and the Harish-Chandra construction have the usual character-theoretic meaning. $\square$
