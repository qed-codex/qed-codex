---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/PublishedFoundations/BlockTriangularOfSubOne.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results of this module are a block-triangularity criterion for matrices, the definition of a unipotent radical and of cuspidality for complex representations of general linear groups, and a reduction of cuspidality to the radicals of the two-block parabolic subgroups. The module then constructs a generic character and its one-dimensional line representation, defines mirabolic induction and restriction, and gives the example of the sign representation of $GL_2(\mathbb F_2)$, which is irreducible and cuspidal. The final three declarations record three published propositions: existence of irreducible cuspidal representations, the statement that a cuspidal representation restricts to a mirabolic induced representation, and their conjunction.

## Block triangular matrices and unipotent radicals

Let $k$ be a field, let $N$ be a natural number, and write $I_N=\{0,\dots,N-1\}$. Let $M_N(k)$ denote the ring of $N\times N$ matrices over $k$, and let $GL_N(k)$ be its group of invertible elements.

<!-- lean: GlobalTheory.FiniteGL.IsStrictBlock -->
**Definition 1 (Strict block).** For a function $b:I_N\to\mathbb N$, a matrix $X=(x_{ij})\in M_N(k)$ is a strict block matrix with respect to $b$ if

$$
x_{ij}=0\qquad\text{whenever } b(j)\le b(i).
$$

Thus all entries are zero on positions where the column block label is at most the row block label.

A matrix $Y=(y_{ij})$ is called block triangular with respect to $b$ if

$$
y_{ij}=0\qquad\text{whenever } b(j)<b(i).
$$

<!-- lean: GlobalTheory.FiniteGL.IsStrictBlock.mul_blockTriangular -->
**Lemma 1 (Strict block times block triangular).** If $X$ is strict block with respect to $b$ and $Y$ is block triangular with respect to $b$, then $XY$ is strict block with respect to $b$.

*Proof.* Let $i,j\in I_N$ satisfy $b(j)\le b(i)$. The $(i,j)$-entry of $XY$ is

$$
(XY)_{ij}=\sum_{\ell\in I_N} x_{i\ell}y_{\ell j}.
$$

If $b(\ell)\le b(i)$, then $x_{i\ell}=0$ because $X$ is strict block. If instead $b(\ell)>b(i)$, then $b(j)\le b(i)<b(\ell)$, so $y_{\ell j}=0$ because $Y$ is block triangular. Every summand is zero, hence $(XY)_{ij}=0$. $\square$

<!-- lean: GlobalTheory.FiniteGL.blockTriangular_of_sub_one -->
**Lemma 2 (Strict block after subtracting the identity).** If $X-I$ is strict block with respect to $b$, then $X$ is block triangular with respect to $b$.

*Proof.* Suppose $b(j)<b(i)$. Then $b(j)\le b(i)$, so the strict block hypothesis gives $(X-I)_{ij}=0$. Since $b(j)<b(i)$, in particular $i\ne j$, hence the $(i,j)$-entry of the identity is zero. Therefore $x_{ij}=(X-I)_{ij}=0$. Thus $X$ is block triangular. $\square$

<!-- lean: GlobalTheory.FiniteGL.unipRadical -->
**Definition 2 (Unipotent radical).** For $b:I_N\to\mathbb N$, define

$$
R_b=\left\{p\in GL_N(k)\;:\; p-I \text{ is strict block with respect to } b\right\}.
$$

This is a subgroup of $GL_N(k)$. Indeed, the identity belongs because $I-I=0$ is strict block. If $p,q\in R_b$, then

$$
pq-I=(p-I)q+(q-I).
$$

By Lemma 2, $q$ is block triangular; by Lemma 1, $(p-I)q$ is strict block; and $(q-I)$ is strict block by hypothesis, so their sum is strict block. Finally, if $p\in R_b$, then $p$ is block triangular by Lemma 2. The inverse of an invertible block triangular matrix is again block triangular, so $p^{-1}$ is block triangular. The identity

$$
p^{-1}-I=-\bigl((p-I)p^{-1}\bigr)
$$

then shows, using Lemma 1, that $p^{-1}-I$ is strict block. Hence $p^{-1}\in R_b$.

<!-- lean: GlobalTheory.FiniteGL.mem_unipRadical -->
**Lemma 3 (Membership criterion).** For $p\in GL_N(k)$,

$$
p\in R_b
\quad\Longleftrightarrow\quad
(p-I)_{ij}=0
\text{ for all } i,j\in I_N \text{ with } b(j)\le b(i).
$$

This is exactly the defining condition of $R_b$.

## Cuspidal representations

Let $V$ be a complex vector space, and let $\rho:GL_N(k)\to GL(V)$ be a complex representation.

<!-- lean: GlobalTheory.FiniteGL.IsCuspidal -->
**Definition 3 (Cuspidal representation).** The representation $\rho$ is cuspidal if for every monotone nonconstant function $b:I_N\to\mathbb N$, every vector $w\in V$ fixed by every element of the unipotent radical $R_b$ is zero:

$$
\bigl(\rho(p)w=w\ \text{for all }p\in R_b\bigr)\implies w=0.
$$

<!-- lean: GlobalTheory.FiniteGL.twoBlocks -->
**Definition 4 (Two-block function).** For natural numbers $N$ and $a$, define $b_{N,a}:I_N\to\mathbb N$ by

$$
b_{N,a}(i)=
\begin{cases}
0,& i<a,\\
1,& i\ge a.
\end{cases}
$$

When $0<a<N$, this function is monotone and nonconstant: it puts the first $a$ indices in block $0$ and the remaining indices in block $1$.

<!-- lean: GlobalTheory.FiniteGL.isCuspidal_iff_twoBlocks -->
**Theorem 1 (Two-block criterion for cuspidality).** A complex representation $\rho$ of $GL_N(k)$ is cuspidal if and only if for every integer $a$ with $0<a<N$, every vector fixed by the radical $R_{b_{N,a}}$ is zero.

*Proof.* If $\rho$ is cuspidal, then for $0<a<N$ the function $b_{N,a}$ is monotone and nonconstant, so the defining condition of cuspidality applies directly.

Conversely, assume that the two-block radicals have no nonzero fixed vectors. Let $b:I_N\to\mathbb N$ be monotone and nonconstant, and let $w\in V$ be fixed by every element of $R_b$. We must show $w=0$.

Since $b$ is nonconstant, $N>0$, so the index $0$ exists. Because $b$ is monotone, $b(0)\le b(i)$ for every $i$. Nonconstancy implies that there is some index $m$ with $b(0)<b(m)$: if $b(0)<b(i_1)$ for some index $i_1$ with $b(i_1)\ne b(j_1)$, take $i_1$; otherwise $b(i_1)=b(0)$, and then $b(0)<b(j_1)$. Let $a$ be the least natural number with $a<N$ and $b(0)<b(a)$. Then $0<a<N$. By minimality and monotonicity, for every $i\in I_N$,

$$
i<a\quad\Longleftrightarrow\quad b(0)\not< b(i).
$$

Indeed, if $i<a$, minimality rules out $b(0)<b(i)$. Conversely, if $i\ge a$, monotonicity gives $b(a)\le b(i)$, hence $b(0)<b(i)$.

We claim $R_{b_{N,a}}\subseteq R_b$. Let $p\in R_{b_{N,a}}$, and take $i,j\in I_N$ with $b(j)\le b(i)$. We must show $(p-I)_{ij}=0$. If $i<a$, then $b(0)\not<b(i)$; since $b(j)\le b(i)$, we also have $b(0)\not<b(j)$, so $j<a$. Hence both $b_{N,a}(i)$ and $b_{N,a}(j)$ are $0$, and the membership of $p$ in $R_{b_{N,a}}$ gives $(p-I)_{ij}=0$. If instead $i\ge a$, then $b_{N,a}(i)=1$, while $b_{N,a}(j)\in\{0,1\}$, so $b_{N,a}(j)\le b_{N,a}(i)$; again membership gives $(p-I)_{ij}=0$. Thus $p\in R_b$.

Since $w$ is fixed by $R_b$, it is fixed by the smaller group $R_{b_{N,a}}$. The two-block hypothesis then gives $w=0$. Therefore $\rho$ is cuspidal. $\square$

<!-- lean: GlobalTheory.FiniteGL.not_isCuspidal_trivial -->
**Theorem 2 (The trivial representation is not cuspidal).** If $N\ge 2$, then the trivial one-dimensional complex representation of $GL_N(k)$ is not cuspidal.

*Proof.* Suppose it were cuspidal. Take $a=1$, so $0<1<N$. The vector $1\in\mathbb C$ is fixed by every element of $GL_N(k)$, hence by every element of $R_{b_{N,1}}$. The two-block criterion from Theorem 1 would then force $1=0$, a contradiction. $\square$

## Generic characters and mirabolic induction

Fix a finite field $k$ and a natural number $n$. Let $\mathcal M_n$ be the mirabolic subgroup of $GL_{n+1}(k)$ consisting of matrices $h=(h_{ij})$ whose bottom row is $(0,\dots,0,1)$ (that is, $h_{n,j}=1$ for $j=n$ and $h_{n,j}=0$ for $j<n$), and let $\mathcal U_n$ be the subgroup of $\mathcal M_n$ consisting of upper unitriangular matrices (that is, $u_{ii}=1$ for all $i$ and $u_{ij}=0$ for all $j<i$).

For a matrix $A=(a_{ij})$ with indices $0,\dots,n$, define the superdiagonal sum

$$
\operatorname{supd}(A)=\sum_{i=0}^{n-1} a_{i,i+1}.
$$

For $u\in\mathcal U_n$, write $\operatorname{supd}(u)$ for the superdiagonal sum of its underlying matrix. On the unipotent subgroup one has the additivity

$$
\operatorname{supd}(uv)=\operatorname{supd}(u)+\operatorname{supd}(v)
\qquad (u,v\in\mathcal U_n).
$$

Let $\alpha:k\to\mathbb C^\times$ be an additive character, meaning $\alpha(x+y)=\alpha(x)\alpha(y)$ and $\alpha(0)=1$.

<!-- lean: GlobalTheory.FiniteGL.genericChar -->
**Definition 5 (Generic character).** Define a multiplicative character

$$
\chi_{n,\alpha}:\mathcal U_n\to\mathbb C^\times
$$

by

$$
\chi_{n,\alpha}(u)=\alpha\bigl(\operatorname{supd}(u)\bigr).
$$

This is a homomorphism because the superdiagonal sum is additive on $\mathcal U_n$ and $\alpha$ is additive.

<!-- lean: GlobalTheory.FiniteGL.genericChar_apply -->
**Lemma 4 (Value of the generic character).** For every $u\in\mathcal U_n$,

$$
\chi_{n,\alpha}(u)=\alpha\bigl(\operatorname{supd}(u)\bigr).
$$

This is the defining formula.

<!-- lean: GlobalTheory.FiniteGL.genericLine -->
**Definition 6 (Generic line).** Define a one-dimensional complex representation $L_{n,\alpha}$ of $\mathcal U_n$ on $\mathbb C$ by

$$
L_{n,\alpha}(u)z=\chi_{n,\alpha}(u)z,
\qquad u\in\mathcal U_n,\ z\in\mathbb C.
$$

Thus $\mathcal U_n$ acts by the scalar character $\chi_{n,\alpha}$.

<!-- lean: GlobalTheory.FiniteGL.genericLine_apply -->
**Lemma 5 (Action on the generic line).** For $u\in\mathcal U_n$ and $z\in\mathbb C$,

$$
L_{n,\alpha}(u)z=\chi_{n,\alpha}(u)z.
$$

This is the defining formula.

<!-- lean: GlobalTheory.FiniteGL.MirabInducedSpace -->
**Definition 7 (Mirabolically induced space).** Let $\operatorname{Ind}_{n,\alpha}$ be the complex vector space of functions $f:\mathcal M_n\to\mathbb C$ satisfying the left equivariance condition

$$
f(u m)=\chi_{n,\alpha}(u)f(m)
\qquad (u\in\mathcal U_n,\ m\in\mathcal M_n).
$$

This is the coinduced space from $\mathcal U_n$ to $\mathcal M_n$ along the generic character.

<!-- lean: GlobalTheory.FiniteGL.mem_mirabInducedSpace -->
**Lemma 6 (Membership in the induced space).** A function $f:\mathcal M_n\to\mathbb C$ belongs to $\operatorname{Ind}_{n,\alpha}$ if and only if

$$
f(u m)=\chi_{n,\alpha}(u)f(m)
$$

for all $u\in\mathcal U_n$ and $m\in\mathcal M_n$. This is the defining condition.

<!-- lean: GlobalTheory.FiniteGL.mirabInduced -->
**Definition 8 (Mirabolic induction).** Define a representation $I_{n,\alpha}$ of $\mathcal M_n$ on $\operatorname{Ind}_{n,\alpha}$ by right translation:

$$
\bigl(I_{n,\alpha}(h)f\bigr)(m)=f(mh),
\qquad h,m\in\mathcal M_n,\ f\in\operatorname{Ind}_{n,\alpha}.
$$

Right translation preserves the equivariance condition because

$$
\bigl(I_{n,\alpha}(h)f\bigr)(um)
=f(umh)=\chi_{n,\alpha}(u)f(mh)
=\chi_{n,\alpha}(u)\bigl(I_{n,\alpha}(h)f\bigr)(m).
$$

<!-- lean: GlobalTheory.FiniteGL.mirabInduced_apply -->
**Lemma 7 (Action of mirabolic induction).** For $h,m\in\mathcal M_n$ and $f\in\operatorname{Ind}_{n,\alpha}$,

$$
\bigl(I_{n,\alpha}(h)f\bigr)(m)=f(mh).
$$

This is the defining formula.

<!-- lean: GlobalTheory.FiniteGL.restrictMirab -->
**Definition 9 (Restriction to the mirabolic subgroup).** If $V$ is a complex vector space and $\rho$ is a representation of $GL_{n+1}(k)$ on $V$, define $\rho|_{\mathcal M_n}$ to be the restriction of $\rho$ to the subgroup $\mathcal M_n\subseteq GL_{n+1}(k)$.

<!-- lean: GlobalTheory.FiniteGL.restrictMirab_apply -->
**Lemma 8 (Restricted action).** For $h\in\mathcal M_n$,

$$
\rho|_{\mathcal M_n}(h)=\rho(h),
$$

where $h$ on the right is viewed as an element of $GL_{n+1}(k)$. This is the defining formula.

## Line representations and the sign example

<!-- lean: GlobalTheory.FiniteGL.lineRep -->
**Definition 10 (Line representation).** Let $G$ be a group and let $\lambda:G\to\mathbb C^\times$ be a multiplicative character. Define a complex representation $\Lambda_\lambda$ of $G$ on the one-dimensional coordinate space $\mathbb C^{\{1\}}$ by scalar multiplication:

$$
\Lambda_\lambda(g)z=\lambda(g)z.
$$

Under the identification of functions on a singleton with complex numbers, this is a one-dimensional representation.

<!-- lean: GlobalTheory.FiniteGL.lineRep_apply -->
**Lemma 9 (Action of a line representation).** For $g\in G$ and $z\in\mathbb C^{\{1\}}$,

$$
\Lambda_\lambda(g)z=\lambda(g)z.
$$

This is the defining formula.

<!-- lean: GlobalTheory.FiniteGL.lineRep_isIrreducible -->
**Theorem 3 (Line representations are irreducible).** For every group $G$ and every multiplicative character $\lambda:G\to\mathbb C^\times$, the representation $\Lambda_\lambda$ is irreducible.

*Proof.* The underlying complex vector space is one-dimensional. A one-dimensional vector space over a field has exactly two subspaces: the zero subspace and the whole space. Since subrepresentations correspond to invariant subspaces, the only subrepresentations are $0$ and the whole space. Hence $\Lambda_\lambda$ is irreducible. $\square$

Let $\mathbb F_2$ be the field with two elements.

<!-- lean: GlobalTheory.FiniteGL.signGL₂ -->
**Definition 11 (Sign character of $GL_2(\mathbb F_2)$).** The group $GL_2(\mathbb F_2)$ acts on the four-element vector space $\mathbb F_2^2$, hence permutes its four vectors. Define

$$
\sigma:GL_2(\mathbb F_2)\to\mathbb C^\times
$$

by letting $\sigma(g)$ be the sign of this permutation, viewed as an element of $\{1,-1\}\subseteq\mathbb C^\times$.

<!-- lean: GlobalTheory.FiniteGL.transvGL₂ -->
**Definition 12 (The transvection).** Let

$$
\tau=\begin{pmatrix}1&1\\[2pt]0&1\end{pmatrix}\in GL_2(\mathbb F_2).
$$

This matrix is invertible over $\mathbb F_2$.

<!-- lean: GlobalTheory.FiniteGL.signGL₂_transv -->
**Lemma 10 (Sign of the transvection).** One has

$$
\sigma(\tau)=-1.
$$

*Proof.* On $\mathbb F_2^2$, the matrix $\tau$ sends $(x,y)$ to $(x+y,y)$. It fixes $(0,0)$ and $(1,0)$, and swaps $(0,1)$ with $(1,1)$. Thus the induced permutation is a single transposition, whose sign is $-1$. $\square$

<!-- lean: GlobalTheory.FiniteGL.signGL₂_cuspidal -->
**Theorem 4 (The sign representation is cuspidal).** The line representation $\Lambda_\sigma$ of $GL_2(\mathbb F_2)$ is irreducible and cuspidal.

*Proof.* Irreducibility follows from Theorem 3. For cuspidality, use Theorem 1 with $N=2$. The only integer $a$ with $0<a<2$ is $a=1$. Let $w\in\mathbb C$ be fixed by every element of $R_{b_{2,1}}$. The transvection $\tau$ lies in $R_{b_{2,1}}$, because

$$
\tau-I=\begin{pmatrix}0&1\\0&0\end{pmatrix},
$$

and its only nonzero entry is at position $(0,1)$, where $b_{2,1}(1)=1\le b_{2,1}(0)=0$ is false. Since $w$ is fixed by the radical,

$$
w=\Lambda_\sigma(\tau)w=\sigma(\tau)w=-w.
$$

Thus $2w=0$, and since the complex numbers have characteristic $0$, $w=0$. Therefore the two-block criterion gives cuspidality. $\square$

## Published propositions

The final three definitions formulate propositions without proving them in this module.

<!-- lean: GlobalTheory.Published.CuspidalExists -->
**Definition 13 (Existence of cuspidal representations).** This is the proposition asserting that for every finite field $k$ and every natural number $n$, there exist a natural number $d$ and an irreducible cuspidal complex representation of $GL_{n+1}(k)$ on $\mathbb C^d$.

<!-- lean: GlobalTheory.Published.CuspidalRestrictsToInduced -->
**Definition 14 (Cuspidal restrictions are mirabolically induced).** This is the proposition asserting that for every finite field $k$, every natural number $n$, every nontrivial additive character $\alpha:k\to\mathbb C^\times$, and every finite-dimensional complex representation $\rho$ of $GL_{n+1}(k)$ that is irreducible and cuspidal, the restriction $\rho|_{\mathcal M_n}$ is equivalent to the mirabolic induced representation $I_{n,\alpha}$ (that is, there exists an intertwining linear equivalence between them).

<!-- lean: GlobalTheory.Published.CuspidalMirabolic -->
**Definition 15 (The cuspidal–mirabolic statement).** This is the proposition given by the conjunction of the two preceding propositions: that irreducible cuspidal representations exist, and that every irreducible cuspidal representation restricts to a mirabolic induced representation.
