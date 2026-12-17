---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/Reciprocity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\ell$ be a prime and let $k=\mathbb F_\ell$. For $r\ge 0$, write

$$
G_r=\mathrm{GL}_r(k),\qquad M_r=\mathrm{Mat}_r(k).
$$

The main result is a reciprocity law for averages on general linear groups over $k$, accompanied by an explicit restriction-average formula and a separation criterion for separately class functions. The reciprocity identity equates the average over $G_n$ of a class function times a conjugacy-averaged parabolic block operator with the average over $G_a\times G_b$ of the corresponding restriction coefficient times a test function. The proof is a double-counting argument: compute the restriction average explicitly, then use conjugacy-invariance of the class function.

## Block notation and basic constructions

For $0\le a\le n$ and $X\in M_n$, say that $X$ is $a$-block-upper-triangular if its lower-left $(n-a)\times a$ block vanishes, that is, if $X_{ij}=0$ whenever $a\le i<n$ and $0\le j<a$. Denote this condition by $\operatorname{InPar}_a(X)$. For $n=a+b$, let

$$
\operatorname{tl}_a(X)\in M_a
$$

be the top-left $a\times a$ block of $X$, and let

$$
\operatorname{br}_{a,b}(X)\in M_b
$$

be the bottom-right $b\times b$ block, with entries $X_{a+i,a+j}$ for $0\le i,j<b$. Define the parabolic set

$$
P_{a,n}=\{X\in G_n:\operatorname{InPar}_a(X)\}.
$$

For $M\in M_r$, let $\gamma_r(M)\in G_r$ be the group element equal to $M$ when $M$ is invertible, and equal to the identity otherwise. Thus $\gamma_r$ records the invertible part of a matrix when it exists.

For a finite group $\Gamma$ and a function $f:\Gamma\to\mathbb C$, define the uniform average

$$
\operatorname{avg}_\Gamma(f)=\frac1{|\Gamma|}\sum_{x\in\Gamma}f(x).
$$

A function $\chi:\Gamma\to\mathbb C$ is a class function if $\chi(yxy^{-1})=\chi(x)$ for all $x,y\in\Gamma$.

For $\chi:G_n\to\mathbb C$, $H_1\in G_a$, and $H_2\in G_b$, define the restriction coefficient

$$
\operatorname{Res}_{a,b}^{(n)}\chi(H_1,H_2)
=
\ell^{-ab}\sum_{X\in G_n}
\mathbf 1_{\operatorname{InPar}_a(X),\ \operatorname{tl}_a(X)=H_1,\ \operatorname{br}_{a,b}(X)=H_2}
\,\chi(X),
$$

where $H_1,H_2$ are identified with their underlying matrices. For $\phi:G_a\times G_b\to\mathbb C$ and $x\in G_n$, define

$$
\operatorname{HC}_{a,b}^{(n)}\phi(x)
=
|P_{a,n}|^{-1}
\sum_{y\in G_n}
\mathbf 1_{\operatorname{InPar}_a(y^{-1}xy)}
\,
\phi\!\left(
\gamma_a(\operatorname{tl}_a(y^{-1}xy)),
\gamma_b(\operatorname{br}_{a,b}(y^{-1}xy))
\right).
$$

## Coherence properties

<!-- lean: GlobalTheory.GLm.Recip.toG_coe -->
<!-- lean: GlobalTheory.GLm.Recip.coe_toG -->
The map $\gamma_r$ is compatible with the identification of an invertible matrix with a group element. First, if $h\in G_r$, then

$$
\gamma_r(h)=h
$$

when $h$ is regarded as an invertible matrix. Second, if $M\in M_r$ is invertible, then the underlying matrix of $\gamma_r(M)$ is $M$. Both statements follow directly from the definition of $\gamma_r$ and uniqueness of the group element with a given invertible underlying matrix.

## Averaging over conjugacy classes

<!-- lean: GlobalTheory.GLm.Recip.mean_conj -->
**Lemma.** Let $\Gamma$ be a finite group, let $\chi:\Gamma\to\mathbb C$ be a class function, let $u:\Gamma\to\mathbb C$, and let $\alpha\in\mathbb C$. Then

$$
\operatorname{avg}_\Gamma\!\left(
x\mapsto \chi(x)\left(\alpha\sum_{y\in\Gamma}u(y^{-1}xy)\right)
\right)
=
\alpha\sum_{x\in\Gamma}u(x)\chi(x).
$$

**Proof.** For fixed $y\in\Gamma$, the substitution $z=y^{-1}xy$ gives

$$
\sum_{x\in\Gamma}\chi(x)u(y^{-1}xy)
=
\sum_{z\in\Gamma}\chi(yzy^{-1})u(z)
=
\sum_{z\in\Gamma}\chi(z)u(z),
$$

where the class property of $\chi$ is used in the second equality. Therefore

$$
\sum_{x\in\Gamma}\chi(x)\left(\alpha\sum_{y\in\Gamma}u(y^{-1}xy)\right)
=
\alpha\sum_{y\in\Gamma}\sum_{x\in\Gamma}\chi(x)u(y^{-1}xy)
=
\alpha\,|\Gamma|\sum_{z\in\Gamma}u(z)\chi(z).
$$

Dividing by $|\Gamma|$ proves the lemma.

## The restriction average

<!-- lean: GlobalTheory.GLm.Recip.mean_res -->
**Lemma.** Let $c,d,n$ be natural numbers with $n=c+d$. For $\chi:G_n\to\mathbb C$ and $\Lambda:G_c\times G_d\to\mathbb C$,

$$
\operatorname{avg}_{G_c\times G_d}\!\left(
(H_1,H_2)\mapsto
\Lambda(H_1,H_2)\operatorname{Res}_{c,d}^{(n)}\chi(H_1,H_2)
\right)
=
|P_{c,n}|^{-1}
\sum_{X\in G_n}
\mathbf 1_{\operatorname{InPar}_c(X)}
\,
\Lambda\!\left(
\gamma_c(\operatorname{tl}_c(X)),
\gamma_d(\operatorname{br}_{c,d}(X))
\right)
\chi(X).
$$

**Proof.** Let $Q=P_{c,n}$. Insert the definition of $\operatorname{Res}_{c,d}^{(n)}$ and interchange the finite sums. The left-hand side becomes

$$
\frac1{|G_c||G_d|\,\ell^{cd}}
\sum_{X\in G_n}\chi(X)
\sum_{H_1,H_2}
\Lambda(H_1,H_2)\,
\mathbf 1_{\operatorname{InPar}_c(X),\ \operatorname{tl}_c(X)=H_1,\ \operatorname{br}_{c,d}(X)=H_2}.
$$

If $X\notin Q$, no pair $(H_1,H_2)$ occurs. If $X\in Q$, then $X$ is block upper triangular, and its determinant is the product of the determinants of its top-left and bottom-right blocks. Since $X$ is invertible, both diagonal blocks are invertible. Hence there is exactly one pair $(H_1,H_2)\in G_c\times G_d$ with the required blocks, namely

$$
H_1=\gamma_c(\operatorname{tl}_c(X)),\qquad
H_2=\gamma_d(\operatorname{br}_{c,d}(X)).
$$

Thus the inner sum over $(H_1,H_2)$ equals

$$
\Lambda\!\left(
\gamma_c(\operatorname{tl}_c(X)),
\gamma_d(\operatorname{br}_{c,d}(X))
\right)
$$

for $X\in Q$, and equals $0$ otherwise.

It remains to identify the scalar factor. The set $Q$ consists of block upper triangular invertible matrices with top-left block in $G_c$, bottom-right block in $G_d$, and arbitrary upper-right $c\times d$ block. Therefore

$$
|Q|=|G_c|\,|G_d|\,\ell^{cd}.
$$

The scalar $\frac1{|G_c||G_d|\ell^{cd}}$ is consequently $|Q|^{-1}$, which proves the formula.

## Separation of separately class functions

<!-- lean: GlobalTheory.GLm.Recip.eq_of_mean -->
*Lemma.* Let $G_1,G_2$ be finite groups, and let $A,B:G_1\times G_2\to\mathbb C$. Assume that for every fixed second coordinate, both $A$ and $B$ are class functions in the first coordinate, and that for every fixed first coordinate, both $A$ and $B$ are class functions in the second coordinate. Suppose that for every $\Theta:G_1\times G_2\to\mathbb C$ which is a class function in each variable separately,

$$
\operatorname{avg}_{G_1\times G_2}(\Theta A)
=
\operatorname{avg}_{G_1\times G_2}(\Theta B).
$$

Then $A=B$.

**Proof.** Put $D=A-B$. The function $D$ is again a class function in each variable separately, and the hypothesis gives

$$
\operatorname{avg}_{G_1\times G_2}(\Theta D)=0
$$

for every separately class $\Theta$. Take $\Theta(x,y)=\overline{D(x,y)}$, which is also separately a class function since $D$ is. Then $\Theta D=|D|^2$ is real and nonnegative, so

$$
0=\operatorname{avg}_{G_1\times G_2}(|D|^2)
=
\frac1{|G_1||G_2|}
\sum_{x\in G_1}\sum_{y\in G_2}|D(x,y)|^2.
$$

Every summand is nonnegative, hence every $D(x,y)=0$. Therefore $A=B$.

## Reciprocity theorem

<!-- lean: GlobalTheory.GLm.Recip.reciprocity -->
**Theorem.** Let $\ell$ be prime. For all $a,b,n$ with $n=a+b$, all class functions $\chi:G_n\to\mathbb C$, and all $\phi:G_a\times G_b\to\mathbb C$,

$$
\operatorname{avg}_{G_n}\!\left(
x\mapsto \chi(x)\operatorname{HC}_{a,b}^{(n)}\phi(x)
\right)
=
\operatorname{avg}_{G_a\times G_b}\!\left(
(H_1,H_2)\mapsto
\operatorname{Res}_{a,b}^{(n)}\chi(H_1,H_2)\phi(H_1,H_2)
\right).
$$

Moreover, for all $c,d,n$ with $n=c+d$, all $\chi:G_n\to\mathbb C$, and all $\Lambda:G_c\times G_d\to\mathbb C$, the restriction-average formula of the previous section holds. Finally, for any finite groups $G_1,G_2$, equality of all averages against separately class test functions forces two separately class functions on $G_1\times G_2$ to be equal.

**Proof.** For the first identity, let $P=P_{a,n}$ and define

$$
F(X)=
\begin{cases}
\phi\!\left(
\gamma_a(\operatorname{tl}_a(X)),
\gamma_b(\operatorname{br}_{a,b}(X))
\right), & \operatorname{InPar}_a(X),\\[2mm]
0, & \text{otherwise}.
\end{cases}
$$

By the definition of $\operatorname{HC}_{a,b}^{(n)}\phi$,

$$
\operatorname{HC}_{a,b}^{(n)}\phi(x)
=
|P|^{-1}\sum_{y\in G_n}F(y^{-1}xy).
$$

Applying the conjugacy-averaging lemma with $\Gamma=G_n$, $\chi=\chi$, $u=F$, and $\alpha=|P|^{-1}$ gives

$$
\operatorname{avg}_{G_n}\!\left(
\chi\,\operatorname{HC}_{a,b}^{(n)}\phi
\right)
=
|P|^{-1}\sum_{X\in G_n}F(X)\chi(X).
$$

On the other hand, applying the restriction-average lemma with $c=a$, $d=b$, and $\Lambda=\phi$ gives

$$
\operatorname{avg}_{G_a\times G_b}\!\left(
\phi\,\operatorname{Res}_{a,b}^{(n)}\chi
\right)
=
|P|^{-1}\sum_{X\in G_n}F(X)\chi(X).
$$

The two expressions agree, proving the reciprocity identity. The class hypothesis on $\chi$ is used exactly in the conjugacy-averaging lemma. The primality of $\ell$ ensures that $k$ is a field and is used in the restriction-average lemma to identify the block parabolic set and its cardinality.

The second assertion is precisely the restriction-average lemma. The third assertion is the separation lemma for separately class functions. This completes the proof.
