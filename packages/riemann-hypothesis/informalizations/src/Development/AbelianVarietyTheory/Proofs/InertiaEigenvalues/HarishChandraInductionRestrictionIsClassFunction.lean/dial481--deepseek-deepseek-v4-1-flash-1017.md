---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionRestrictionIsClassFunction.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\ell$ be a prime and let $F=\mathbb Z/\ell\mathbb Z$. For $n\ge 0$ write
\[
G_n=\operatorname{GL}_n(F),\qquad M_n=M_n(F).
\]
All functions below are complex-valued. A function $\chi$ on a group is a **class function** if $\chi(yxy^{-1})=\chi(x)$ for all $x,y$ in that group. The module studies Harish-Chandra induction and restriction for the standard parabolic with Levi factor $G_a\times G_b$ inside $G_{a+b}$. Its main result is that both constructions preserve class functions: induction always produces a class function, and restriction of a class function is a class function in each variable separately. The central mechanism is the block-diagonal embedding of $G_a\times G_b$ into $G_{a+b}$ and its conjugation action on the parabolic block condition.

## 1. Block matrices and the diagonal embedding

For an ambient size $N$ and $M\in M_N$, say that $M$ satisfies the $a$-upper-block condition if $M_{ij}=0$ whenever $j<a\le i$. Denote this condition by $\operatorname{UB}_a(M)$. In the case $N=a+b$, this says exactly that the lower-left $b\times a$ block of $M$ is zero.

For an ambient size $N$ and $M\in M_N$, define the zero-padded entry function `entN` by $\operatorname{entN}(M,i,j)=M_{ij}$ if $i,j<N$ and $0$ otherwise. Using `entN`, define the top-left and bottom-right extraction maps
\[
\operatorname{tl}_a:M_N\to M_a,\qquad
\operatorname{br}_{a,b}:M_N\to M_b
\]
by $(\operatorname{tl}_a(M))_{ij}=\operatorname{entN}(M,i,j)$ for $0\le i,j<a$ and $(\operatorname{br}_{a,b}(M))_{ij}=\operatorname{entN}(M,a+i,a+j)$ for $0\le i,j<b$. When $N=a+b$, $\operatorname{tl}_a(M)\in M_a$ is the top-left $a\times a$ block and $\operatorname{br}_{a,b}(M)\in M_b$ is the bottom-right $b\times b$ block. Also define `toG`$:M_k\to G_k$ by sending an invertible matrix $M$ to itself as an element of $G_k$ and any non-invertible matrix to $I_k$.

For $P\in M_a$ and $Q\in M_b$, let
\[
\operatorname{blk}(P,Q)=\begin{pmatrix}P&0\\0&Q\end{pmatrix}
\]
be the corresponding block-diagonal matrix in $M_{a+b}$, with the blocks reindexed in the natural way. The identity block-diagonal matrix is the identity matrix:
\[
\operatorname{blk}(I_a,I_b)=I_{a+b}.
\]

For $u\in G_a$ and $v\in G_b$, define $\delta(u,v)\in G_{a+b}$ to be the block-diagonal element with underlying matrix $\operatorname{blk}(u,v)$. The diagonal embedding has the following elementary properties:
\[
\delta(u,v)\delta(u',v')=\delta(uu',vv'),
\]
\[
\delta(I_a,I_b)=I_{a+b},
\]
and
\[
\delta(u,v)^{-1}=\delta(u^{-1},v^{-1}).
\]
Also, if $u=u'$ and $v=v'$, then $\delta(u,v)=\delta(u',v')$.

## 2. The block compatibility relation

For $h_1\in G_a$, $h_2\in G_b$, and $x\in G_{a+b}$, define the block compatibility relation $\operatorname{Block}_{a,b}(h_1,h_2;x)$ by
\[
\operatorname{Block}_{a,b}(h_1,h_2;x)
\iff
\operatorname{UB}_a(x),\quad
\operatorname{tl}_a(x)=h_1,\quad
\operatorname{br}_{a,b}(x)=h_2.
\]
Equivalently, the underlying matrix of $x$ has block form
\[
x=\begin{pmatrix}h_1&*\\0&h_2\end{pmatrix}.
\]
Thus $x$ lies in the standard parabolic with Levi factor $G_a\times G_b$, and its two diagonal blocks are prescribed. The relation depends only on the three group elements involved: if $h_1=h_1'$, $h_2=h_2'$, and $x=x'$, then $\operatorname{Block}_{a,b}(h_1,h_2;x)$ is equivalent to $\operatorname{Block}_{a,b}(h_1',h_2';x')$.

The following block-conjugation lemma is the key computation. Let $P,P'\in M_a$, $Q,Q'\in M_b$, and let $M\in M_{a+b}$ satisfy $\operatorname{UB}_a(M)$. Then
\[
\operatorname{blk}(P,Q)\,M\,\operatorname{blk}(P',Q')
\]
again satisfies $\operatorname{UB}_a$, and its diagonal blocks are
\[
\operatorname{tl}_a\!\left(\operatorname{blk}(P,Q)M\operatorname{blk}(P',Q')\right)
=
P\,\operatorname{tl}_a(M)\,P',
\]
\[
\operatorname{br}_{a,b}\!\left(\operatorname{blk}(P,Q)M\operatorname{blk}(P',Q')\right)
=
Q\,\operatorname{br}_{a,b}(M)\,Q'.
\]
This follows directly from block multiplication.

Now let $u\in G_a$, $v\in G_b$, and suppose $\operatorname{Block}_{a,b}(h_1,h_2;x)$ holds. Applying the block-conjugation lemma with $P=u$, $Q=v$, $P'=u^{-1}$, $Q'=v^{-1}$, together with the identity $\delta(u,v)^{-1}=\delta(u^{-1},v^{-1})$, gives
\[
\operatorname{Block}_{a,b}\!\left(
uh_1u^{-1},\,
vh_2v^{-1};\,
\delta(u,v)\,x\,\delta(u,v)^{-1}
\right).
\]
Conversely, applying the same statement to $u^{-1}$ and $v^{-1}$ recovers the original relation. Hence for all $u,v,h_1,h_2,x$,
\[
\operatorname{Block}_{a,b}\!\left(
uh_1u^{-1},\,
vh_2v^{-1};\,
\delta(u,v)x\delta(u,v)^{-1}
\right)
\iff
\operatorname{Block}_{a,b}(h_1,h_2;x).
\]
Thus conjugation by the block-diagonal element $\delta(u,v)$ transports the compatibility relation for $(h_1,h_2)$ to the compatibility relation for $(uh_1u^{-1},vh_2v^{-1})$.

## 3. Harish-Chandra induction

Let $\Phi:G_a\times G_b\to\mathbb C$ be an arbitrary coefficient function, and let $N$ be an ambient size. Put
\[
c_{a,N}=\#\{p\in G_N:\operatorname{UB}_a(p)\}.
\]
The identity element satisfies $\operatorname{UB}_a$, so $c_{a,N}\ne 0$. Define
\[
I_{\Phi,N}(x)
=
\frac{1}{c_{a,N}}
\sum_{y\in G_N}
\mathbf 1_{\operatorname{UB}_a(y^{-1}xy)}
\,
\Phi\!\left(
\operatorname{toG}\bigl(\operatorname{tl}_a(y^{-1}xy)\bigr),\,
\operatorname{toG}\bigl(\operatorname{br}_{a,b}(y^{-1}xy)\bigr)
\right),
\qquad x\in G_N.
\]
This defines the function `hcT a b Φ N` for every ambient $N\in\mathbb N$. When $N=a+b$ and $\operatorname{UB}_a(y^{-1}xy)$ holds, $y^{-1}xy$ is an invertible upper-block matrix, so its top-left $a\times a$ block $\operatorname{tl}_a(y^{-1}xy)$ and bottom-right $b\times b$ block $\operatorname{br}_{a,b}(y^{-1}xy)$ are invertible and `toG` simply regards them as elements of $G_a$ and $G_b$; thus $I_{\Phi,a+b}$ is the usual normalized Harish-Chandra induction from the standard parabolic with Levi factor $G_a\times G_b$.

The induction construction always yields a class function. Indeed, fix $x,w\in G_N$. Reindex the sum by the bijection $y\mapsto z=w^{-1}y$ of $G_N$, so $y=wz$. Then
\[
y^{-1}(wxw^{-1})y=z^{-1}xz.
\]
Because the conjugated matrices coincide, the indicator $\mathbf 1_{\operatorname{UB}_a}$ and the arguments $\operatorname{toG}(\operatorname{tl}_a(\cdot))$ and $\operatorname{toG}(\operatorname{br}_{a,b}(\cdot))$ match term by term while the normalization factor $c_{a,N}$ is unchanged. Therefore
\[
I_{\Phi,N}(wxw^{-1})=I_{\Phi,N}(x).
\]
This holds for every ambient $N$ and every coefficient function $\Phi$.

## 4. Harish-Chandra restriction

For a function $\chi:G_{a+b}\to\mathbb C$, define its Harish-Chandra restriction by
\[
R_\chi(h_1,h_2)
=
\ell^{-ab}
\sum_{x\in G_{a+b}}
\mathbf 1_{\operatorname{Block}_{a,b}(h_1,h_2;x)}
\,
\chi(x),
\qquad h_1\in G_a,\ h_2\in G_b.
\]
The normalization factor $\ell^{-ab}$ is the reciprocal of the number of $a\times b$ matrices over $F$, corresponding to the arbitrary top-right block in the parabolic. The construction is compatible with equality of inputs: if $\chi=\chi'$, $h_1=h_1'$, and $h_2=h_2'$, then
\[
R_\chi(h_1,h_2)=R_{\chi'}(h_1',h_2').
\]

The key invariance property is the following. Suppose $\chi:G_{a+b}\to\mathbb C$ is a class function. Then for all $u\in G_a$, $v\in G_b$, $h_1\in G_a$, and $h_2\in G_b$,
\[
R_\chi(uh_1u^{-1},\,vh_2v^{-1})
=
R_\chi(h_1,h_2).
\]
Indeed, conjugation by $\delta(u,v)$ is a bijection of $G_{a+b}$. By the compatibility equivalence from Section 2, the map
\[
x\mapsto \delta(u,v)x\delta(u,v)^{-1}
\]
sends the set of $x$ satisfying $\operatorname{Block}_{a,b}(h_1,h_2;x)$ to the set satisfying
\[
\operatorname{Block}_{a,b}(uh_1u^{-1},vh_2v^{-1};\delta(u,v)x\delta(u,v)^{-1}).
\]
Since $\chi$ is a class function,
\[
\chi(\delta(u,v)x\delta(u,v)^{-1})=\chi(x).
\]
Reindexing the finite sum by $x\mapsto \delta(u,v)x\delta(u,v)^{-1}$ therefore leaves the restricted value unchanged.

## 5. Preservation of class functions

Let $n=a+b$. The main theorem combines the two constructions as follows.

1. For every coefficient function $\Phi:G_a\times G_b\to\mathbb C$, the Harish-Chandra induced function
\[
x\mapsto I_{\Phi,n}(x)
\]
is a class function on $G_n$.

2. If $\chi:G_n\to\mathbb C$ is a class function, then its Harish-Chandra restriction $R_\chi$ is a class function in each variable separately:
   - for every fixed $h_1\in G_a$, the function
     \[
     h_2\mapsto R_\chi(h_1,h_2)
     \]
     is a class function on $G_b$;
   - for every fixed $h_2\in G_b$, the function
     \[
     h_1\mapsto R_\chi(h_1,h_2)
     \]
     is a class function on $G_a$.

The first assertion is the induction class-function property proved in Section 3; in fact that property was proved for every ambient $N$, and the main theorem uses the case $N=n=a+b$. For the second, the simultaneous conjugation invariance of $R_\chi$ gives both one-variable statements by setting one of the conjugating elements equal to the identity. Explicitly, for fixed $h_1\in G_a$ and $v\in G_b$,
\[
R_\chi(h_1,vh_2v^{-1})
=
R_\chi(I_a h_1 I_a^{-1},\,vh_2v^{-1})
=
R_\chi(h_1,h_2),
\]
so $h_2\mapsto R_\chi(h_1,h_2)$ is a class function on $G_b$. Similarly, for fixed $h_2\in G_b$ and $u\in G_a$,
\[
R_\chi(uh_1u^{-1},h_2)
=
R_\chi(uh_1u^{-1},\,I_b h_2 I_b^{-1})
=
R_\chi(h_1,h_2),
\]
so $h_1\mapsto R_\chi(h_1,h_2)$ is a class function on $G_a$. The prime hypothesis on $\ell$ ensures that $F$ is a finite field, so all groups and sums above are finite, and the normalization factors are nonzero complex numbers.
