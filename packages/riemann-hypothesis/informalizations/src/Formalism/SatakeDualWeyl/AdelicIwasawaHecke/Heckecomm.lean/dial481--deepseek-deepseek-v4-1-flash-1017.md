---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Heckecomm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the Hecke algebra of $\mathrm{GL}_n$ over the $v$-adic completion of a number field is commutative, for every $n$ and every height-one prime $v$, provided the Cartan decomposition is available. The proof uses the Gelfand trick: an involutive anti-automorphism $\theta$ of a group that preserves a subgroup $H$ and sends each group element into its double coset $H g H$ forces convolution of $H$-bi-invariant functions to commute. For $\mathrm{GL}_n$ the required anti-automorphism is matrix transpose; the Cartan decomposition shows that the transpose of every element lies in the same integral double coset.

Let $F$ be a number field with ring of integers $\mathcal O_F$. For a height-one prime $v$ of $\mathcal O_F$, let $F_v$ be the $v$-adic completion and let $O_v\subset F_v$ be its valuation ring, the adic completion integers. An element $\varpi_v\in F_v$ is a uniformizer if $\varpi_v\in O_v$ and its additive valuation is $1$; in the formal predicate this is expressed by requiring its multiplicative valuation to equal the element corresponding to $-1$ in the multiplicative copy of $\mathbb Z$ (with zero adjoined). For an integer vector $\alpha=(\alpha_1,\ldots,\alpha_n)$, write $\operatorname{diag}(\varpi_v^\alpha)$ for the diagonal matrix with entries $\varpi_v^{\alpha_1},\ldots,\varpi_v^{\alpha_n}$.

The Cartan decomposition property is the following assertion: for every number field $F$, height-one prime $v$, integer $n\ge0$, every uniformizer $\varpi_v\in F_v$, and every $g\in\mathrm{GL}_n(F_v)$, there are a weakly decreasing integer vector $\alpha$ and elements $k_1,k_2\in\mathrm{GL}_n(O_v)$ such that
$$g=k_1\operatorname{diag}(\varpi_v^\alpha)k_2.$$

Extension of scalars along a ring homomorphism $R\to S$ applies entrywise to matrices and gives a group homomorphism $\mathrm{GL}_n(R)\to\mathrm{GL}_n(S)$. For a subring $O$ of a field $L$, the integral general linear group $\mathrm{GL}_n(O)$ is the image of this homomorphism for the inclusion $O\hookrightarrow L$; it is a subgroup of $\mathrm{GL}_n(L)$. For the valuation ring $O_v$ we write $\mathcal K_v=\mathrm{GL}_n(O_v)\subset\mathrm{GL}_n(F_v)$.

Let $G$ be a group, $H\le G$, and $B$ a commutative ring. A function $\phi:G\to B$ is $H$-bi-invariant if $\phi(h_1 g h_2)=\phi(g)$ for all $h_1,h_2\in H$ and $g\in G$. It has finite double-coset support if there is a finite set $S\subset G$ such that $\phi(g)\ne0$ implies $g\in H s H$ for some $s\in S$. The Hecke module $\mathcal H_B(H)$ is the $B$-submodule of all $H$-bi-invariant functions with finite double-coset support. For functions $\phi_1,\phi_2:G\to B$, their convolution is
$$(\phi_1*_H\phi_2)(g)=\sum_{\Gamma\in G/H}\phi_1(r_\Gamma)\phi_2(r_\Gamma^{-1}g),$$
where $r_\Gamma$ is the chosen representative of the left coset $\Gamma$ and the sum is the finitary sum over cosets, which is the usual finite sum on Hecke elements.

The assertion that the Hecke algebra is commutative is: for every number field $F$, height-one prime $v$, integer $n\ge0$, commutative ring $C$, and all $\psi_1,\psi_2\in\mathcal H_C(\mathcal K_v)$, one has $\psi_1*_{\mathcal K_v}\psi_2=\psi_2*_{\mathcal K_v}\psi_1$.

<!-- lean: Formalism.UG.P.heckecomm_theta_one -->
**Lemma 1 (Unit of an anti-endomorphism).** Let $G$ be a group and let $\theta:G\to G$ satisfy $\theta(xy)=\theta(y)\theta(x)$ for all $x,y\in G$. Then $\theta(1)=1$.

Proof. Applying the anti-homomorphism property to $1\cdot1=1$ gives $\theta(1)=\theta(1)\theta(1)$. Cancelling $\theta(1)$ on the left yields $\theta(1)=1$.

<!-- lean: Formalism.UG.P.heckecomm_theta_inv -->
**Lemma 2 (Inverse under an anti-endomorphism).** Let $G$ be a group and let $\theta:G\to G$ satisfy $\theta(xy)=\theta(y)\theta(x)$ for all $x,y\in G$. Then for every $x\in G$,
$$\theta(x^{-1})=(\theta(x))^{-1}.$$

Proof. Using the anti-homomorphism property and Lemma 1,
$$\theta(x^{-1})\theta(x)=\theta(xx^{-1})=\theta(1)=1.$$
Hence $\theta(x^{-1})$ is a left inverse of $\theta(x)$, so it equals $(\theta(x))^{-1}$.

<!-- lean: Formalism.UG.P.heckecomm_coset_inv -->
**Lemma 3 (Coset representative identity).** Let $G$ be a group, let $H\le G$, and let $\theta:G\to G$ be an anti-automorphism satisfying $\theta(\theta(x))=x$ for all $x\in G$ and $\theta(H)\subseteq H$. Fix $h\in G$ and a coset $\Gamma\in G/H$. Let $c$ be the chosen representative of $\Gamma$, and let $d$ be the chosen representative of the coset $h\theta(c)^{-1}H$. Then
$$\theta(h)\theta(d)^{-1}H=\Gamma.$$

Proof. Since $d$ represents $h\theta(c)^{-1}H$, there exists $k\in H$ with $d=h\theta(c)^{-1}k$. Using the anti-homomorphism property, Lemma 2, and the involution property,
$$\theta(d)=\theta(k)\theta(\theta(c)^{-1})\theta(h)=\theta(k)c^{-1}\theta(h).$$
Thus
$$\theta(h)\theta(d)^{-1}=\theta(h)\theta(h)^{-1}c\theta(k)^{-1}=c\theta(k)^{-1}.$$
Because $k\in H$ and $\theta(H)\subseteq H$, the factor $\theta(k)^{-1}$ lies in $H$. Hence $\theta(h)\theta(d)^{-1}H=cH=\Gamma$.

<!-- lean: Formalism.UG.P.heckecomm_gelfand -->
**Theorem 4 (Gelfand commutativity criterion).** Let $G$ be a group, let $H\le G$, and let $\theta:G\to G$ be an anti-automorphism satisfying $\theta(\theta(x))=x$ for all $x\in G$ and $\theta(H)\subseteq H$. Assume that for every $g\in G$ there exist $p,q\in H$ with
$$\theta(g)=pgq.$$
Let $A$ be a commutative ring, and let $\phi_1,\phi_2:G\to A$ be $H$-bi-invariant functions. Then
$$\phi_1*_H\phi_2=\phi_2*_H\phi_1.$$

Proof. First observe that every $H$-bi-invariant function $\phi:G\to A$ satisfies $\phi(\theta(x))=\phi(x)$: writing $\theta(x)=pxq$ with $p,q\in H$, bi-invariance gives $\phi(\theta(x))=\phi(x)$. In particular, the convolution $\phi_1*_H\phi_2$ is $H$-bi-invariant, so it is unchanged under $\theta$.

Fix $g\in G$. On the coset space $G/H$, define
$$e(\Gamma)=g\theta(r_\Gamma)^{-1}H.$$
By Lemma 3, $e$ is a bijection; its inverse is $\Gamma\mapsto \theta(g)\theta(r_\Gamma)^{-1}H$. Change the summation index in $(\phi_2*_H\phi_1)(g)$ by $e$. For a coset $\Gamma$ with representative $c$, write $r_{e(\Gamma)}=g\theta(c)^{-1}k$ with $k\in H$. Then
$$r_{e(\Gamma)}^{-1}g=k^{-1}\theta(c),$$
so bi-invariance gives $\phi_1(r_{e(\Gamma)}^{-1}g)=\phi_1(\theta(c))=\phi_1(c)$. Also, dropping $k\in H$ by right $H$-invariance of $\phi_2$, then applying $\phi_2(x)=\phi_2(\theta(x))$ together with the anti-homomorphism property, Lemma 2, and the involution property $\theta(\theta(c))=c$, we get
$$\phi_2(r_{e(\Gamma)})=\phi_2(g\theta(c)^{-1}k)=\phi_2(g\theta(c)^{-1})=\phi_2(\theta(g\theta(c)^{-1}))=\phi_2(c^{-1}\theta(g)).$$
Since $A$ is commutative, the summand for $\Gamma$ in the reindexed $(\phi_2*_H\phi_1)(g)$ equals the summand for $\Gamma$ in $(\phi_1*_H\phi_2)(\theta(g))$. Therefore
$$(\phi_1*_H\phi_2)(\theta(g))=(\phi_2*_H\phi_1)(g).$$
But $\phi_1*_H\phi_2$ is $H$-bi-invariant, so $(\phi_1*_H\phi_2)(\theta(g))=(\phi_1*_H\phi_2)(g)$. Hence the two convolutions agree at $g$. Since $g$ was arbitrary, they are equal.

<!-- lean: Formalism.UG.P.heckecomm_tr -->
**Definition 5 (Transpose involution on the general linear group).** Let $R$ be a commutative ring and $n\ge0$. For $X\in\mathrm{GL}_n(R)$ with underlying matrix $M$, define $\tau(X)\in\mathrm{GL}_n(R)$ to be the unit represented by the transpose matrix $M^{\mathsf T}$. Its inverse is represented by the transpose of the matrix of $X^{-1}$.

<!-- lean: Formalism.UG.P.heckecomm_tr_val -->
**Lemma 6 (Underlying matrix of the transpose).** For every $X\in\mathrm{GL}_n(R)$, the underlying matrix of $\tau(X)$ is the transpose of the underlying matrix of $X$.

Proof. This is immediate from the definition.

<!-- lean: Formalism.UG.P.heckecomm_tr_mul -->
**Lemma 7 (Transpose reverses multiplication).** For all $X,Y\in\mathrm{GL}_n(R)$,
$$\tau(XY)=\tau(Y)\tau(X).$$

Proof. On underlying matrices, $(XY)^{\mathsf T}=Y^{\mathsf T}X^{\mathsf T}$.

<!-- lean: Formalism.UG.P.heckecomm_tr_tr -->
**Lemma 8 (Transpose is an involution).** For every $X\in\mathrm{GL}_n(R)$,
$$\tau(\tau(X))=X.$$

Proof. Taking the transpose twice leaves a matrix unchanged.

<!-- lean: Formalism.UG.P.heckecomm_tr_mem -->
**Lemma 9 (Transpose preserves the integral general linear group).** Let $L$ be a field, let $O\subseteq L$ be a subring, and let $n\ge0$. If $X\in\mathrm{GL}_n(O)$ is viewed inside $\mathrm{GL}_n(L)$, then $\tau(X)\in\mathrm{GL}_n(O)$.

Proof. Write $X$ as the image of some $Y\in\mathrm{GL}_n(O)$ under entrywise extension of scalars. The transpose of $Y$ has entries in $O$ and is invertible over $O$, because the inverse is the transpose of $Y^{-1}$. Hence $\tau(X)$ is the image of the integral unit $\tau(Y)$, so it lies in $\mathrm{GL}_n(O)$.

<!-- lean: Formalism.UG.P.heckecomm_tr_dc -->
**Lemma 10 (Transpose lies in the integral double coset under Cartan decomposition).** Assume the Cartan decomposition property. Let $F$ be a number field, let $v$ be a height-one prime, let $n\ge0$, and let $g\in\mathrm{GL}_n(F_v)$. Then there exist $U,V\in\mathcal K_v$ such that
$$\tau(g)=UgV.$$

Proof. Choose a uniformizer $\varpi_v\in F_v$. By the Cartan decomposition, there are a weakly decreasing integer vector $\alpha$ and $k_1,k_2\in\mathcal K_v$ such that
$$g=k_1Dk_2,\qquad D=\operatorname{diag}(\varpi_v^\alpha).$$
The matrix $D$ is diagonal, hence symmetric, so $\tau(D)=D$. Using Lemma 7,
$$\tau(g)=\tau(k_2)D\tau(k_1).$$
From $g=k_1Dk_2$ we have $D=k_1^{-1}gk_2^{-1}$. Substituting,
$$\tau(g)=\tau(k_2)k_1^{-1}\,g\,k_2^{-1}\tau(k_1).$$
Set $U=\tau(k_2)k_1^{-1}$ and $V=k_2^{-1}\tau(k_1)$. By Lemma 9, $\tau(k_1)$ and $\tau(k_2)$ lie in $\mathcal K_v$; since $\mathcal K_v$ is a subgroup, $U,V\in\mathcal K_v$. Thus $\tau(g)=UgV$.

<!-- lean: Formalism.UG.P.hecke_algebra_GL_comm_of_cartan -->
**Theorem 11 (Commutativity of the Hecke algebra from Cartan decomposition).** Assume the Cartan decomposition property. Then the Hecke algebra is commutative: for every number field $F$, height-one prime $v$, integer $n\ge0$, commutative ring $C$, and all $\psi_1,\psi_2\in\mathcal H_C(\mathcal K_v)$,
$$\psi_1*_{\mathcal K_v}\psi_2=\psi_2*_{\mathcal K_v}\psi_1.$$

Proof. Apply Theorem 4 to the group $G=\mathrm{GL}_n(F_v)$, the subgroup $H=\mathcal K_v$, and the anti-automorphism $\theta=\tau$. Lemma 7 shows that $\tau$ reverses multiplication, Lemma 8 shows that $\tau$ is an involution, Lemma 9 shows that $\tau(\mathcal K_v)\subseteq\mathcal K_v$, and Lemma 10 supplies the required double-coset property: for every $g\in\mathrm{GL}_n(F_v)$ there exist $U,V\in\mathcal K_v$ with $\tau(g)=UgV$. Functions in $\mathcal H_C(\mathcal K_v)$ are $\mathcal K_v$-bi-invariant by definition. Theorem 4 therefore gives $\psi_1*_{\mathcal K_v}\psi_2=\psi_2*_{\mathcal K_v}\psi_1$.
