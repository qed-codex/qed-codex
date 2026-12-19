---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/MackeyCellTermOfBlockSizes.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $\ell$ and put $\mathbb F=\mathbb F_\ell$. For $N\ge 0$, let $M_N$ be the ring of $N\times N$ matrices over $\mathbb F$, and let $GL_N$ be its group of units. The main result is the **Mackey cell term identity**: a normalized sum over the intersection of a parabolic subgroup of $GL_N$ with a conjugate of another parabolic subgroup by a permutation matrix is equal to an average of products of restriction operators over smaller general linear groups. The proof decomposes a matrix into four diagonal blocks and the intervening rectangular blocks, uses the parabolic condition to force many entries to vanish, and identifies the double-coset sum with a sum over such block data. The block-size form of the identity is proved first and the general form is obtained by specializing the block sizes.

## 1. Extended entries, parabolic matrices, and truncations

For $M\in M_N$ and natural numbers $u,v$, define the extended entry

$$
\operatorname{en}_N(M;u,v)=
\begin{cases}
M_{u,v}, & u<N,\ v<N,\\
0, & \text{otherwise}.
\end{cases}
$$

Thus $\operatorname{en}_N$ reads an entry when the indices lie in the matrix and gives zero outside the matrix.

For any natural number $a\in\mathbb N$, a matrix $M\in M_N$ is **parabolic at $a$**, written $\operatorname{Par}_a(M)$, if

$$
M_{i,j}=0 \qquad\text{whenever } j<a\le i
$$

(vacuously true if $a\ge N$). When $a\le N$, equivalently, after splitting the index set into the first $a$ and last $N-a$ indices, $M$ has block form

$$
\begin{pmatrix}
* & *\\
0 & *
\end{pmatrix}.
$$

For any natural numbers $a,b\in\mathbb N$, define the top-left truncation $\operatorname{TL}_a(M)\in M_a$ by

$$
(\operatorname{TL}_a M)_{i,j}=\operatorname{en}_N(M;i,j),
$$

and the bottom-right block $\operatorname{BR}_{a,b}(M)\in M_b$ by

$$
(\operatorname{BR}_{a,b}M)_{i,j}=\operatorname{en}_N(M;a+i,a+j).
$$

The following elementary facts are used repeatedly.

<!-- lean: GlobalTheory.GLm.Cell.entN_fun -->
<!-- lean: GlobalTheory.GLm.Cell.entN_fin -->
<!-- lean: GlobalTheory.GLm.Cell.mt_ext -->
<!-- lean: GlobalTheory.GLm.Cell.inPar_iff -->
<!-- lean: GlobalTheory.GLm.Cell.entN_tl -->
<!-- lean: GlobalTheory.GLm.Cell.entN_br -->
**Lemma 1.1.**
- If a matrix $F\in M_N$ is given by $F_{i,j}=f(i,j)$ for $i,j<N$, then for $u,v<N$ one has $\operatorname{en}_N(F;u,v)=f(u,v)$.
- For $M\in M_N$ and $i,j<N$, $\operatorname{en}_N(M;i,j)=M_{i,j}$.
- Two matrices $M,M'\in M_N$ are equal if and only if $\operatorname{en}_N(M;u,v)=\operatorname{en}_N(M';u,v)$ for all $u,v<N$.
- $\operatorname{Par}_a(M)$ holds if and only if $\operatorname{en}_N(M;u,v)=0$ for all $u,v$ with $v<a\le u<N$.
- If $u,v<a$, then $\operatorname{en}_a(\operatorname{TL}_a M;u,v)=\operatorname{en}_N(M;u,v)$.
- If $u,v<b$, then $\operatorname{en}_b(\operatorname{BR}_{a,b}M;u,v)=\operatorname{en}_N(M;a+u,a+v)$.

All six assertions are immediate from the definitions; the last two use the fact that the extended entry agrees with the usual entry on in-range indices.

## 2. Units and block triangular matrices

Define a total map $\operatorname{toGL}$ from $M_N$ to $GL_N$ by sending an invertible matrix to its corresponding unit and every non-invertible matrix to the identity. Only the invertible case is used below.

<!-- lean: GlobalTheory.GLm.Cell.coe_toG -->
<!-- lean: GlobalTheory.GLm.Cell.toG_coe -->
**Lemma 2.1.**
- If $M\in M_N$ is invertible, then the underlying matrix of $\operatorname{toGL}(M)$ is $M$.
- For every $U\in GL_N$, $\operatorname{toGL}(U)=U$.

<!-- lean: GlobalTheory.GLm.Cell.isUnit_of_blocks -->
**Lemma 2.2.** Let $M\in M_{a+b}$. Suppose $\operatorname{Par}_a(M)$, $\operatorname{TL}_a(M)$ is invertible, and $\operatorname{BR}_{a,b}(M)$ is invertible. Then $M$ is invertible.

**Proof.** Reorder the indices so that the first $a$ indices come first and the last $b$ indices come second. Because $\operatorname{Par}_a(M)$ holds, the reordered matrix is block upper triangular:

$$
\begin{pmatrix}
A & B\\
0 & D
\end{pmatrix},
$$

where $A=\operatorname{TL}_a(M)$ and $D=\operatorname{BR}_{a,b}(M)$. Its determinant is $\det(A)\det(D)$. Since $\mathbb F$ is a field, $A$ and $D$ are invertible exactly when their determinants are nonzero, so $\det(M)\ne0$. Hence $M$ is invertible. The primality of $\ell$ is used here to make $\mathbb F_\ell$ a field.

## 3. The Weyl twist

For natural numbers $a,c,i$ define the index map

$$
\sigma_{a,c,i}(j)=
\begin{cases}
j, & j<i,\\
c+(j-i), & i\le j<a,\\
i+(j-a), & \max(i,a)\le j<a+(c-i),\\
j, & \text{otherwise.}
\end{cases}
$$

This map shifts two consecutive intervals; in the range where it is used it is a permutation. Let $\omega_{a,c,i;N}\in GL_N$ be the permutation matrix with a single $1$ in row $\sigma_{a,c,i}(j)$ and column $j$, for each $j<N$, whenever the parameters make $\sigma_{a,c,i}$ a permutation of $\{0,\dots,N-1\}$.

<!-- lean: GlobalTheory.GLm.Cell.cj -->
For $M\in M_N$, define the twisted matrix $\operatorname{Tw}_{a,c,i}(M)\in M_N$ by

$$
(\operatorname{Tw}_{a,c,i}M)_{u,v}
=
\operatorname{en}_N\bigl(M;\sigma_{a,c,i}(u),\sigma_{a,c,i}(v)\bigr).
$$

The following two facts are used.

<!-- lean: GlobalTheory.GLm.Cell.entN_cj -->
**Lemma 3.1.** For $u,v<N$,

$$
\operatorname{en}_N(\operatorname{Tw}_{a,c,i}M;u,v)
=
\operatorname{en}_N(M;\sigma_{a,c,i}(u),\sigma_{a,c,i}(v)).
$$

This is immediate from the definition.

<!-- lean: GlobalTheory.GLm.Cell.coe_conj -->
**Lemma 3.2.** Suppose $i\le a$, $i\le c$, and $a+c\le N+i$. For every $U\in GL_N$, the underlying matrix of

$$
\omega_{a,c,i;N}^{-1}\,U\,\omega_{a,c,i;N}
$$

is $\operatorname{Tw}_{a,c,i}(\operatorname{Mat}(U))$, where $\operatorname{Mat}(U)$ denotes the underlying matrix of $U$.

**Proof.** Write $M=\operatorname{Mat}(U)$, and let $W$ be the permutation matrix of $\sigma_{a,c,i}$. The inequalities ensure that $\sigma_{a,c,i}$ maps $\{0,\dots,N-1\}$ injectively into itself, so $W$ is a genuine permutation matrix and $W^T W=1$. For $u,v<N$,

$$
(W^T M W)_{u,v}
=
\sum_{r,s} W_{r,u}M_{r,s}W_{s,v}.
$$

The only nonzero terms are $r=\sigma_{a,c,i}(u)$ and $s=\sigma_{a,c,i}(v)$, so this equals $M_{\sigma_{a,c,i}(u),\sigma_{a,c,i}(v)}$, which is exactly the twisted entry. The three inequalities $i\le a$, $i\le c$, and $a+c\le N+i$ suffice to ensure that $\sigma_{a,c,i}$ maps $\{0,\dots,N-1\}$ injectively into itself (so $W$ is a permutation matrix).

## 4. The overlap relation

<!-- lean: GlobalTheory.GLm.Cell.Ov -->
For natural numbers $\alpha,\beta$ and matrices $M\in M_N$, $H\in M_\alpha$, $K\in M_\beta$, define the overlap relation

$$
\mathcal O_{\alpha,\beta}(M;H,K)
$$

to mean

$$
\operatorname{Par}_\alpha(M),\qquad
\operatorname{TL}_\alpha(M)=H,\qquad
\operatorname{BR}_{\alpha,\beta}(M)=K.
$$

Thus $M$ has prescribed top-left block $H$, prescribed bottom-right block $K$, and zero lower-left block below the first $\alpha$ rows and columns.

The following four properties of this relation are used.

<!-- lean: GlobalTheory.GLm.Cell.Ov.z -->
**Lemma 4.1.** If $\mathcal O_{\alpha,\beta}(M;H,K)$ and $v<\alpha\le u<N$, then

$$
\operatorname{en}_N(M;u,v)=0.
$$

This is exactly the parabolic zero condition.

<!-- lean: GlobalTheory.GLm.Cell.Ov.tt -->
**Lemma 4.2.** Suppose $\mathcal O_{\alpha,\beta}(M;H,K)$ and $\mathcal O_{\alpha,\beta'}(M';H,K')$. If $u,v<\alpha$ and $u=u'$, $v=v'$, then

$$
\operatorname{en}_N(M;u,v)=\operatorname{en}_{N'}(M';u',v').
$$

Indeed both sides are entries of the common top-left block $H$.

<!-- lean: GlobalTheory.GLm.Cell.Ov.bt -->
**Lemma 4.3.** Suppose $\mathcal O_{\alpha,\beta}(M;H,K)$ and $\mathcal O_{\beta,\beta'}(M';K,K')$. If $u=\alpha+u'$, $v=\alpha+v'$ with $u',v'<\beta$, then

$$
\operatorname{en}_N(M;u,v)=\operatorname{en}_{N'}(M';u',v').
$$

The left side is an entry of the bottom-right block $K$ of $M$, and the right side is the corresponding entry of the top-left block $K$ of $M'$.

<!-- lean: GlobalTheory.GLm.Cell.Ov.bb -->
**Lemma 4.4.** Suppose $\mathcal O_{\alpha,\beta}(M;H,K)$ and $\mathcal O_{\alpha',\beta}(M';H',K)$. If $u,v<\alpha+\beta$, $\alpha\le u,v$, and

$$
u'+\alpha=\alpha'+u,\qquad v'+\alpha=\alpha'+v,
$$

then

$$
\operatorname{en}_N(M;u,v)=\operatorname{en}_{N'}(M';u',v').
$$

Both sides are entries of the common bottom-right block $K$, read in the overlapping region of size $\beta$.

## 5. Block assembly and corner extraction

<!-- lean: GlobalTheory.GLm.Cell.bld -->
Let $\alpha,\beta,\gamma,\delta$ be natural numbers. For functions

$$
Z,Z',T,T',E:\mathbb N^2\to R
$$

with values in a set $R$ having a zero, define the block assembly

$$
\operatorname{Bl}_{\alpha,\beta,\gamma}(Z,Z',T,T',E)(u,v)
$$

as follows. If $u<\alpha+\beta$, then:
- if $v<\alpha+\beta$, the value is $Z(u,v)$;
- if $v\ge\alpha+\beta$ and $u<\alpha$, then the value is
  

$$
\begin{cases}
  T(u,v-\beta), & v<\alpha+\beta+\gamma,\\
  E(u,v-(\alpha+\beta+\gamma)), & v\ge\alpha+\beta+\gamma;
  \end{cases}
$$

- if $v\ge\alpha+\beta$ and $\alpha\le u$, then the value is
  

$$
\begin{cases}
  0, & v<\alpha+\beta+\gamma,\\
  T'(u-\alpha,v-(\alpha+\gamma)), & v\ge\alpha+\beta+\gamma.
  \end{cases}
$$

If $u\ge\alpha+\beta$, then the value is $0$ when $v<\alpha+\beta$, and $Z'(u-(\alpha+\beta),v-(\alpha+\beta))$ when $v\ge\alpha+\beta$.

In block form, after splitting indices into blocks of sizes $\alpha,\beta,\gamma,\delta$, this is the matrix

$$
\begin{pmatrix}
Z & \begin{pmatrix} T_{\alpha,\gamma} & E\\ 0 & T'_{\beta,\delta}\end{pmatrix}\\
0 & Z'
\end{pmatrix},
$$

where $T_{\alpha,\gamma}$ denotes the top-right $\alpha\times\gamma$ corner of $T$, and $T'_{\beta,\delta}$ denotes the top-right $\beta\times\delta$ corner of $T'$.

<!-- lean: GlobalTheory.GLm.Cell.entR -->
Write $M_{\alpha,\delta}$ for the space of $\alpha\times\delta$ matrices over $\mathbb F$. For $E\in M_{\alpha,\delta}$, define its extension $\operatorname{Ext}_{\alpha,\delta}(E)$ by

$$
\operatorname{Ext}_{\alpha,\delta}(E)(u,v)=
\begin{cases}
E_{u,v}, & u<\alpha,\ v<\delta,\\
0, & \text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.GLm.Cell.bM -->
Then for $Z\in M_{\alpha+\beta}$, $Z'\in M_{\gamma+\delta}$, $T\in M_{\alpha+\gamma}$, $T'\in M_{\beta+\delta}$, and $E\in M_{\alpha,\delta}$, define the assembled matrix

$$
\operatorname{Ass}_{\alpha,\beta,\gamma,\delta}(Z,Z',T,T',E)\in M_{\alpha+\beta+\gamma+\delta}
$$

by

$$
\operatorname{Ass}_{\alpha,\beta,\gamma,\delta}(Z,Z',T,T',E)(u,v)
=
\operatorname{Bl}_{\alpha,\beta,\gamma}
\bigl(\operatorname{en}(Z),\operatorname{en}(Z'),\operatorname{en}(T),\operatorname{en}(T'),\operatorname{Ext}_{\alpha,\delta}(E)\bigr)(u,v).
$$

<!-- lean: GlobalTheory.GLm.Cell.entN_bM -->
For $u,v<\alpha+\beta+\gamma+\delta$, this construction satisfies

$$
\operatorname{en}\bigl(\operatorname{Ass}_{\alpha,\beta,\gamma,\delta}(Z,Z',T,T',E);u,v\bigr)
=
\operatorname{Bl}_{\alpha,\beta,\gamma}
\bigl(\operatorname{en}(Z),\operatorname{en}(Z'),\operatorname{en}(T),\operatorname{en}(T'),\operatorname{Ext}_{\alpha,\delta}(E)\bigr)(u,v).
$$

<!-- lean: GlobalTheory.GLm.Cell.cor -->
For $M\in M_N$, define the corner extraction

$$
\operatorname{Cor}_{\alpha,\beta,\gamma,\delta}(M)\in M_{\alpha,\delta}
$$

by

$$
(\operatorname{Cor}_{\alpha,\beta,\gamma,\delta}M)_{u,v}
=
\operatorname{en}_N(M;u,\alpha+\beta+\gamma+v).
$$

Thus it reads the top-right $\alpha\times\delta$ corner of the four-block decomposition.

## 6. The permutation index cases and the assembly identities

<!-- lean: GlobalTheory.GLm.Cell.sig_cases -->
**Lemma 6.1.** For all natural numbers $\alpha,\beta,\gamma,j$, let

$$
k=\sigma_{\alpha+\gamma,\alpha+\beta,\alpha}(j).
$$

Then exactly one of the following holds:
1. $j<\alpha$ and $k=j$;
2. $\alpha\le j<\alpha+\gamma$ and $k=j+\beta$;
3. $\alpha+\gamma\le j<\alpha+\gamma+\beta$ and $k+\gamma=j$;
4. $\alpha+\gamma+\beta\le j$ and $k=j$.

This is a direct case check from the definition of $\sigma$. It is the index computation behind the block decomposition.

<!-- lean: GlobalTheory.GLm.Cell.bM_spec -->
**Lemma 6.2.** Let $Z\in M_{\alpha+\beta}$, $Z'\in M_{\gamma+\delta}$, $T\in M_{\alpha+\gamma}$, $T'\in M_{\beta+\delta}$, and $E\in M_{\alpha,\delta}$. Suppose there are matrices $Y_1\in M_\alpha$, $Y_2\in M_\gamma$, $Y_3\in M_\beta$, $Y_4\in M_\delta$ such that

$$
\mathcal O_{\alpha,\beta}(Z;Y_1,Y_3),\quad
\mathcal O_{\gamma,\delta}(Z';Y_2,Y_4),\quad
\mathcal O_{\alpha,\gamma}(T;Y_1,Y_2),\quad
\mathcal O_{\beta,\delta}(T';Y_3,Y_4).
$$

Then, with $A=\operatorname{Ass}_{\alpha,\beta,\gamma,\delta}(Z,Z',T,T',E)$,

$$
\mathcal O_{\alpha+\beta,\gamma+\delta}(A;Z,Z'),
$$

$$
\mathcal O_{\alpha+\gamma,\beta+\delta}
\bigl(\operatorname{Tw}_{\alpha+\gamma,\alpha+\beta,\alpha}(A);T,T'\bigr),
$$

and

$$
\operatorname{Cor}_{\alpha,\beta,\gamma,\delta}(A)=E.
$$

**Proof.** The parabolic conditions follow from the given overlap relations and the case analysis of Lemma 6.1. The top-left block of $A$ of size $\alpha+\beta$ is exactly $Z$, and its bottom-right block of size $\gamma+\delta$ is exactly $Z'$, by the definition of the assembly. For the twisted matrix, Lemma 6.1 shows that the permutation $\sigma_{\alpha+\gamma,\alpha+\beta,\alpha}$ moves the four blocks into the positions required for the overlap with $T$ and $T'$; checking entries in the four index cases gives the second overlap relation. The corner extraction is immediate from the definition of the assembly, since the top-right $\alpha\times\delta$ block is exactly $E$.

<!-- lean: GlobalTheory.GLm.Cell.blocks_spec -->
**Lemma 6.3.** Let $M\in M_{\alpha+\beta+\gamma+\delta}$ satisfy

$$
\operatorname{Par}_{\alpha+\beta}(M)
\quad\text{and}\quad
\operatorname{Par}_{\alpha+\gamma}
\bigl(\operatorname{Tw}_{\alpha+\gamma,\alpha+\beta,\alpha}(M)\bigr).
$$

Put

$$
Z=\operatorname{TL}_{\alpha+\beta}(M),\quad
Z'=\operatorname{BR}_{\alpha+\beta,\gamma+\delta}(M),
$$

$$
T=\operatorname{TL}_{\alpha+\gamma}\bigl(\operatorname{Tw}_{\alpha+\gamma,\alpha+\beta,\alpha}(M)\bigr),\quad
T'=\operatorname{BR}_{\alpha+\gamma,\beta+\delta}\bigl(\operatorname{Tw}_{\alpha+\gamma,\alpha+\beta,\alpha}(M)\bigr),
$$

and

$$
Y_1=\operatorname{TL}_\alpha(M),\quad
Y_3=\operatorname{BR}_{\alpha,\beta}(M),\quad
Y_2=\operatorname{BR}_{\alpha+\beta,\gamma}(M),\quad
Y_4=\operatorname{BR}_{\alpha+\beta+\gamma,\delta}(M).
$$

Then

$$
\mathcal O_{\alpha,\beta}(Z;Y_1,Y_3),\quad
\mathcal O_{\gamma,\delta}(Z';Y_2,Y_4),
$$

$$
\mathcal O_{\alpha,\gamma}(T;Y_1,Y_2),\quad
\mathcal O_{\beta,\delta}(T';Y_3,Y_4),
$$

and

$$
\operatorname{Ass}_{\alpha,\beta,\gamma,\delta}
\bigl(Z,Z',T,T',\operatorname{Cor}_{\alpha,\beta,\gamma,\delta}(M)\bigr)=M.
$$

**Proof.** The two parabolic hypotheses are used to show that all entries in the regions that should vanish do vanish. For example, the condition $\operatorname{Par}_{\alpha+\beta}(M)$ forces the lower-left $(\gamma+\delta)\times(\alpha+\beta)$ block of $M$ to be zero; after applying the twist, the condition $\operatorname{Par}_{\alpha+\gamma}$ forces the remaining off-diagonal zero regions needed in the four-block decomposition. Comparing entries using Lemma 6.1 and the definitions of truncation, bottom-right block, twist, and assembly gives the four overlap relations and reconstructs every entry of $M$.

## 7. Tuple sums and the Mackey identity

<!-- lean: GlobalTheory.GLm.Cell.Tup -->
For fixed block sizes $\alpha,\beta,\gamma,\delta$, let $\mathcal T_{\alpha,\beta,\gamma,\delta}$ be the set of tuples

$$
\tau=(E,(Y_1,Y_2,Y_3,Y_4),Z,Z',T,T')
$$

where $E$ is an $\alpha\times\delta$ matrix over $\mathbb F$, and

$$
Y_1\in GL_\alpha,\quad Y_2\in GL_\gamma,\quad Y_3\in GL_\beta,\quad Y_4\in GL_\delta,
$$

$$
Z\in GL_{\alpha+\beta},\quad Z'\in GL_{\gamma+\delta},\quad
T\in GL_{\alpha+\gamma},\quad T'\in GL_{\beta+\delta}.
$$

<!-- lean: GlobalTheory.GLm.Cell.Good -->
Write $Z(\tau),Z'(\tau),T(\tau),T'(\tau)$ for the corresponding units. Define $\operatorname{Good}(\tau)$ to mean the four overlap relations

$$
\mathcal O_{\alpha,\beta}(Z(\tau);Y_1,Y_3),\quad
\mathcal O_{\gamma,\delta}(Z'(\tau);Y_2,Y_4),
$$

$$
\mathcal O_{\alpha,\gamma}(T(\tau);Y_1,Y_2),\quad
\mathcal O_{\beta,\delta}(T'(\tau);Y_3,Y_4),
$$

<!-- lean: GlobalTheory.GLm.Cell.asm -->
where each unit is identified with its underlying matrix. Define

$$
\operatorname{Asm}(\tau)=
\operatorname{Ass}_{\alpha,\beta,\gamma,\delta}
(Z(\tau),Z'(\tau),T(\tau),T'(\tau),E).
$$

If $\operatorname{Good}(\tau)$ holds, then Lemma 6.2 shows that $\operatorname{Asm}(\tau)$ has top-left block $Z(\tau)$ and bottom-right block $Z'(\tau)$; both are invertible. By Lemma 2.2, $\operatorname{Asm}(\tau)$ is invertible. Thus $\operatorname{toGL}(\operatorname{Asm}(\tau))$ is defined as a unit.

<!-- lean: GlobalTheory.GLm.Cell.sum_cell -->
For functions

$$
\Lambda:GL_{\alpha+\beta}\times GL_{\gamma+\delta}\to\mathbb C,
\qquad
\Phi:GL_{\alpha+\gamma}\times GL_{\beta+\delta}\to\mathbb C,
$$

the **cell sum identity** is

$$
\sum_{\substack{\tau\in\mathcal T_{\alpha,\beta,\gamma,\delta}\\ \operatorname{Good}(\tau)}}
\Lambda(Z(\tau),Z'(\tau))\,\Phi(T(\tau),T'(\tau))
=
\sum_{\substack{U\in GL_{\alpha+\beta+\gamma+\delta}\\
\operatorname{Par}_{\alpha+\beta}(U),\\
\operatorname{Par}_{\alpha+\gamma}(\operatorname{Tw}_{\alpha+\gamma,\alpha+\beta,\alpha}(U))}}
\Lambda(\operatorname{TL}_{\alpha+\beta}U,\operatorname{BR}_{\alpha+\beta,\gamma+\delta}U)
\,
\Phi\bigl(\operatorname{TL}_{\alpha+\gamma}(\operatorname{Tw}U),
\operatorname{BR}_{\alpha+\gamma,\beta+\delta}(\operatorname{Tw}U)\bigr).
$$

This is proved by the bijection $\tau\mapsto\operatorname{toGL}(\operatorname{Asm}(\tau))$. Lemma 6.2 shows that the image satisfies the two parabolic conditions and has the indicated truncations; Lemma 6.3 gives the inverse construction from a matrix satisfying the two parabolic conditions. The inverse uses the standard fact that the diagonal blocks of an invertible parabolic matrix are invertible, applied successively to the four-block decomposition.

Next, for $a,b,N$ and a function $\chi:GL_N\to\mathbb C$, define the restriction operator

$$
\operatorname{Res}_{a,b;N}(\chi;H,K)
=
\ell^{-ab}
\sum_{\substack{U\in GL_N\\
\operatorname{Par}_a(U),\\
\operatorname{TL}_a(U)=H,\\
\operatorname{BR}_{a,b}(U)=K}}
\chi(U),
$$

where $H\in GL_a$ and $K\in GL_b$. When $N=a+b$ we write simply $\operatorname{Res}_{a,b}(\chi;H,K)$.

<!-- lean: GlobalTheory.GLm.Cell.res_one -->
**Lemma 7.1.** For the constant function $\chi\equiv1$ on $GL_{a+b}$,

$$
\operatorname{Res}_{a,b;a+b}(1;H,K)=1
$$

for all $H\in GL_a$ and $K\in GL_b$.

**Proof.** The matrices $U\in GL_{a+b}$ with $\operatorname{Par}_a(U)$, top-left block $H$, and bottom-right block $K$ have the form

$$
\begin{pmatrix}
H & B\\
0 & K
\end{pmatrix}
$$

with $B$ an arbitrary $a\times b$ matrix. There are $\ell^{ab}$ choices for $B$, and each such matrix is invertible because $H$ and $K$ are. Thus the sum is $\ell^{ab}$, and the normalization $\ell^{-ab}$ gives $1$.

<!-- lean: GlobalTheory.GLm.Cell.sum_tup -->
The **tuple sum identity** is

$$
\sum_{\substack{\tau\in\mathcal T_{\alpha,\beta,\gamma,\delta}\\ \operatorname{Good}(\tau)}}
\Lambda(Z(\tau),Z'(\tau))\,\Phi(T(\tau),T'(\tau))
=
\ell^{\alpha\delta+\alpha\beta+\gamma\delta+\alpha\gamma+\beta\delta}
\sum_{Y_1,Y_2,Y_3,Y_4}
\operatorname{Res}_{\alpha,\beta}\bigl(V\mapsto
\operatorname{Res}_{\gamma,\delta}(\Lambda(V);Y_2,Y_4);Y_1,Y_3\bigr)
\cdot
\operatorname{Res}_{\alpha,\gamma}\bigl(W\mapsto
\operatorname{Res}_{\beta,\delta}(\Phi(W);Y_3,Y_4);Y_1,Y_2\bigr),
$$

where the outer sum runs over

$$
Y_1\in GL_\alpha,\quad Y_2\in GL_\gamma,\quad Y_3\in GL_\beta,\quad Y_4\in GL_\delta.
$$

This follows by expanding the four restriction operators: multiplying by $\ell^{\alpha\beta}$, $\ell^{\gamma\delta}$, $\ell^{\alpha\gamma}$, and $\ell^{\beta\delta}$ cancels the normalization prefactors in the four $\operatorname{Res}$ operators and converts the product of nested restrictions into the sum over $(Z,Z',T,T')$ satisfying the four overlap relations $\operatorname{Good}(\tau)$, while the factor $\ell^{\alpha\delta}=|M_{\alpha,\delta}|$ accounts for summing over the free corner matrix $E$ (which does not appear in the summand).

## 8. The Mackey cell term identity

<!-- lean: GlobalTheory.GLm.Cell.mackey_cell_term_of_block_sizes -->
The block-size form of the Mackey identity is the following. Let $A,B,C,D,N,I,Q,R,S$ be natural numbers satisfying

$$
A=I+R,\qquad B=Q+S,\qquad C=I+Q,\qquad D=R+S,\qquad N=C+D.
$$

Let

$$
\Lambda:GL_C\times GL_D\to\mathbb C,
\qquad
\Phi:GL_A\times GL_B\to\mathbb C.
$$

Put $\omega=\omega_{A,C,I;N}$ and let

$$
\mathcal X=
\bigl\{U\in GL_N:\ 
\operatorname{Par}_C(U),\ 
\operatorname{Par}_A(\omega^{-1}U\omega)
\bigr\}.
$$

Then

$$
\frac{1}{|\mathcal X|}
\sum_{U\in\mathcal X}
\Lambda(\operatorname{TL}_C U,\operatorname{BR}_{C,D}U)
\,
\Phi\bigl(\operatorname{TL}_A(\omega^{-1}U\omega),
\operatorname{BR}_{A,B}(\omega^{-1}U\omega)\bigr)
$$

is equal to the average over

$$
(Y_1,Y_2,Y_3,Y_4)\in GL_I\times GL_R\times GL_Q\times GL_S
$$

of

$$
\operatorname{Res}_{I,Q}\bigl(V\mapsto
\operatorname{Res}_{R,S}(\Lambda(V);Y_2,Y_4);Y_1,Y_3\bigr)
\cdot
\operatorname{Res}_{I,R}\bigl(W\mapsto
\operatorname{Res}_{Q,S}(\Phi(W);Y_3,Y_4);Y_1,Y_2\bigr).
$$

Here the average means division by $|GL_I|\,|GL_R|\,|GL_Q|\,|GL_S|$.

**Proof.** Substitute $A=I+R$, $B=Q+S$, $C=I+Q$, $D=R+S$, and $N=C+D$. Since $I\le A$, $I\le C$, and $A+C\le N+I$, Lemma 3.2 identifies the underlying matrix of $\omega^{-1}U\omega$ with $\operatorname{Tw}_{A,C,I}(\operatorname{Mat}(U))$ for every $U\in GL_N$. Applying the cell sum identity followed by the tuple sum identity with block sizes $\alpha=I$, $\beta=Q$, $\gamma=R$, $\delta=S$ expresses the sum over $\mathcal X$ as $\ell^{IS+IQ+RS+IR+QS}$ times the sum of products of nested restrictions over $(Y_1,Y_2,Y_3,Y_4)\in GL_I\times GL_R\times GL_Q\times GL_S$. Taking $\Lambda=\Phi=1$ and applying Lemma 7.1 gives $|\mathcal X|=\ell^{IS+IQ+RS+IR+QS}|GL_I|\,|GL_R|\,|GL_Q|\,|GL_S|$. Dividing the first identity by $|\mathcal X|$ cancels the nonzero factor $\ell^{IS+IQ+RS+IR+QS}$ (using that $\ell$ is prime, so $\ell\ne 0$ in $\mathbb C$ and $\mathbb F_\ell$ is a field) and yields the displayed average.

<!-- lean: GlobalTheory.GLm.mackey_cell_term -->
Finally, the **general Mackey cell term identity** removes the auxiliary block-size parameters. Let $A,B,C,D,N,I$ be natural numbers such that

$$
N=A+B=C+D,\qquad I\le A,\qquad I\le C,\qquad C-I\le B.
$$

Put $\omega=\omega_{A,C,I;N}$ and

$$
\mathcal X=
\bigl\{U\in GL_N:\ 
\operatorname{Par}_C(U),\ 
\operatorname{Par}_A(\omega^{-1}U\omega)
\bigr\}.
$$

For

$$
\Lambda:GL_C\times GL_D\to\mathbb C,
\qquad
\Phi:GL_A\times GL_B\to\mathbb C,
$$

one has

$$
\frac{1}{|\mathcal X|}
\sum_{U\in\mathcal X}
\Lambda(\operatorname{TL}_C U,\operatorname{BR}_{C,D}U)
\,
\Phi\bigl(\operatorname{TL}_A(\omega^{-1}U\omega),
\operatorname{BR}_{A,B}(\omega^{-1}U\omega)\bigr)
$$

$$
=
\operatorname{Avg}_{(Y_1,Y_2,Y_3,Y_4)}
\Bigl[
\operatorname{Res}_{I,C-I}\bigl(V\mapsto
\operatorname{Res}_{A-I,B-(C-I)}(\Lambda(V);Y_2,Y_4);Y_1,Y_3\bigr)
\cdot
\operatorname{Res}_{I,A-I}\bigl(W\mapsto
\operatorname{Res}_{C-I,B-(C-I)}(\Phi(W);Y_3,Y_4);Y_1,Y_2\bigr)
\Bigr],
$$

where the average runs over

$$
Y_1\in GL_I,\quad Y_2\in GL_{A-I},\quad Y_3\in GL_{C-I},\quad Y_4\in GL_{B-(C-I)}.
$$

This is obtained from the block-size identity by taking

$$
Q=C-I,\qquad R=A-I,\qquad S=B-(C-I).
$$

Then $A=I+R$ and $C=I+Q$. Also $B=Q+S$, and the condition $C-I\le B$ ensures that $S$ is a natural number. Moreover

$$
R+S=(A-I)+(B-(C-I))=A+B-C=D,
$$

where $D=A+B-C$ follows from $N=A+B=C+D$. Thus the hypotheses

$$
A=I+R,\quad B=Q+S,\quad C=I+Q,\quad D=R+S,\quad N=C+D
$$

of the block-size identity are satisfied, and the displayed formula is exactly the block-size identity after substituting these values.
