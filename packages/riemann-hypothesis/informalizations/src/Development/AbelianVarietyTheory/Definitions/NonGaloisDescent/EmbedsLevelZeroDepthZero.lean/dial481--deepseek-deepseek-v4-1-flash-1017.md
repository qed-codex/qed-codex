---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/EmbedsLevelZeroDepthZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $k$ be a nonarchimedean local field with valuation $v$, ring of integers $\mathcal O$, residue field $\kappa$, and maximal ideal $\mathfrak m=\{x\in k: v(x)<1\}$. For a finite index set $S$, write

$$
G_S=\operatorname{GL}_S(k),\qquad G_S(\kappa)=\operatorname{GL}_S(\kappa).
$$

Let $\mathcal K_S\subset G_S$ be the image of $\operatorname{GL}_S(\mathcal O)$, and let $\mathcal K_S^1\triangleleft \mathcal K_S$ be the principal congruence subgroup reducing to the identity modulo $\mathfrak m$.

<!-- lean: GlobalTheory.LocGL.redK -->
Reduction of integral matrices gives a surjective homomorphism

$$
r_S:\mathcal K_S\longrightarrow G_S(\kappa).
$$

The central theme of the module is that parahoric subgroups of $G_S$ are level preimages of parabolic subgroups of $G_S(\kappa)$, that their pro-unipotent radicals are level preimages of unipotent radicals, and that fixed vectors under these congruence subgroups produce Levi and residue-field representations. These constructions are then used to compare level-zero representations, Jacquet functors, two-block parabolic data, and depth-zero compactly induced representations.

## 1. A general descent construction for fixed vectors

<!-- lean: GlobalTheory.LocGL.levelRep -->
Let $\Gamma$ be a group, $\Delta$ a group, and $V$ a complex representation of $\Gamma$ with representation map $\rho$. Let $\Pi,\mathrm N\le \Gamma$ be subgroups such that $\Pi$ normalizes $\mathrm N$. Let $q:\Pi\to\Delta$ be a surjective homomorphism whose kernel is contained in $\mathrm N$. Then the action of $\Pi$ on the fixed-vector space $V^{\mathrm N}$ descends along $q$ to a representation of $\Delta$. Explicitly, if $p\in\Pi$, then the action of $q(p)$ on $v\in V^{\mathrm N}$ is $\rho(p)v$. This is the general level representation construction.

<!-- lean: GlobalTheory.LocGL.levelRep_apply -->
Its defining property is that the descended action of $q(p)$ on fixed vectors agrees with the original action of $p$.

## 2. Integral matrices and reduction

<!-- lean: GlobalTheory.LocGL.toKO -->
The identification $\operatorname{GL}_S(\mathcal O)\cong \mathcal K_S$ sends an integral matrix to its image in $G_S$.

<!-- lean: GlobalTheory.LocGL.redK_apply -->
The reduction map $r_S$ is given entrywise by reduction modulo $\mathfrak m$:

$$
r_S(g)_{ij}=\overline{g_{ij}}.
$$

<!-- lean: GlobalTheory.LocGL.redK_eq_iff -->
For $g\in\mathcal K_S$, $i,j\in S$, and $x\in\mathcal O$,

$$
r_S(g)_{ij}=\overline{x}
\quad\Longleftrightarrow\quad
v(g_{ij}-x)<1.
$$

<!-- lean: GlobalTheory.LocGL.redK_eq_zero_iff -->
In particular,

$$
r_S(g)_{ij}=0
\quad\Longleftrightarrow\quad
v(g_{ij})<1,
$$

<!-- lean: GlobalTheory.LocGL.redK_eq_one_iff -->
and

$$
r_S(g)=1
\quad\Longleftrightarrow\quad
g\in\mathcal K_S^1.
$$

<!-- lean: GlobalTheory.LocGL.redK_surjective -->
The reduction map $r_S$ is surjective. Surjectivity is proved by lifting each residue-field matrix entry to $\mathcal O$, checking that the lifted matrix has unit determinant, and then applying the identification $\operatorname{GL}_S(\mathcal O)\cong\mathcal K_S$.

<!-- lean: GlobalTheory.LocGL.scalar_mem_KO -->
If $u\in\mathcal O^\times$ is a unit, then the scalar matrix $\operatorname{sc}_S(u)$ lies in $\mathcal K_S$,

<!-- lean: GlobalTheory.LocGL.redK_scalar -->
and

$$
r_S(\operatorname{sc}_S(u))=\operatorname{sc}_S(\overline u).
$$

## 3. Level preimages of subgroups

<!-- lean: GlobalTheory.LocGL.levelPre -->
For a subgroup $H\le G_S(\kappa)$, define the level preimage

$$
\Lambda(H)=\{g\in\mathcal K_S: r_S(g)\in H\}.
$$

<!-- lean: GlobalTheory.LocGL.mem_levelPre -->
Equivalently, $g\in\Lambda(H)$ if and only if $g\in\mathcal K_S$ and $r_S(g)\in H$.

<!-- lean: GlobalTheory.LocGL.coe_mem_levelPre -->
For $g\in\mathcal K_S$,

$$
g\in\Lambda(H)\quad\Longleftrightarrow\quad r_S(g)\in H.
$$

The following properties hold.

<!-- lean: GlobalTheory.LocGL.levelPre_le_KO -->
- $\Lambda(H)\le \mathcal K_S$.
<!-- lean: GlobalTheory.LocGL.KOne_le_levelPre -->
- $\mathcal K_S^1\le \Lambda(H)$ for every $H$.
<!-- lean: GlobalTheory.LocGL.levelPre_bot -->
- $\Lambda(\{1\})=\mathcal K_S^1$.
<!-- lean: GlobalTheory.LocGL.levelPre_top -->
- $\Lambda(G_S(\kappa))=\mathcal K_S$.
<!-- lean: GlobalTheory.LocGL.levelPre_mono -->
- If $H\le H'$, then $\Lambda(H)\le\Lambda(H')$.
<!-- lean: GlobalTheory.LocGL.isOpen_levelPre -->
- $\Lambda(H)$ is open in $G_S$.
<!-- lean: GlobalTheory.LocGL.isCompact_levelPre -->
- $\Lambda(H)$ is compact.
<!-- lean: GlobalTheory.LocGL.levelPre_le_normalizer -->
- If $H$ normalizes a subgroup $U\le G_S(\kappa)$, then $\Lambda(H)$ normalizes $\Lambda(U)$.
<!-- lean: GlobalTheory.LocGL.KO_le_normalizer -->
- In particular, $\mathcal K_S$ normalizes $\mathcal K_S^1$.

Openness follows because $\Lambda(H)$ contains the open congruence subgroup $\mathcal K_S^1$. Compactness follows because every open subgroup of a topological group is closed, so $\Lambda(H)$ is a closed subset of the compact integral group $\mathcal K_S$.

## 4. Parabolic, Levi, and unipotent data

Let $A$ be a finite linearly ordered set, and for each $a\in A$ let $M_a$ be a finite set. Let

$$
e:\coprod_{a\in A}M_a\longrightarrow S
$$

be a bijection. It determines an ordered block decomposition of $S$. Write $e(a,i)$ for the image of $(a,i)$. Let $P_e(\kappa)\le G_S(\kappa)$ be the parabolic subgroup of block upper triangular matrices with respect to this ordered block decomposition, and let $U_e(\kappa)\le P_e(\kappa)$ be its unipotent radical.

<!-- lean: GlobalTheory.LocGL.parahoric -->
Define the parahoric subgroup

$$
\mathcal P_e=\Lambda(P_e(\kappa))
$$

<!-- lean: GlobalTheory.LocGL.proRad -->
and the pro-unipotent radical

$$
\mathcal U_e=\Lambda(U_e(\kappa)).
$$

<!-- lean: GlobalTheory.LocGL.mem_parahoric -->
Then $g\in\mathcal P_e$ if and only if $g\in\mathcal K_S$ and, for all $a,b\in A$, all $i\in M_a$, $j\in M_b$, the condition $b<a$ implies

$$
v(g_{e(a,i),e(b,j)})<1.
$$

<!-- lean: GlobalTheory.LocGL.mem_proRad -->
Also, $g\in\mathcal U_e$ if and only if $g\in\mathcal P_e$ and, for every $a\in A$ and all $i,j\in M_a$,

$$
v\bigl(g_{e(a,i),e(a,j)}-\delta_{ij}\bigr)<1.
$$

<!-- lean: GlobalTheory.LocGL.proRad_le_parahoric -->
Consequently,

$$
\mathcal U_e\le \mathcal P_e,
$$

<!-- lean: GlobalTheory.LocGL.parahoric_le_normalizer -->
and $\mathcal P_e$ normalizes $\mathcal U_e$.

<!-- lean: GlobalTheory.LocGL.leviK -->
The integral Levi subgroup is

$$
\operatorname{Lev}_e=\prod_{a\in A}\mathcal K_{M_a},
$$

embedded block diagonally into $G_S$,

<!-- lean: GlobalTheory.LocGL.leviKOne -->
and its principal congruence subgroup is

$$
\operatorname{Lev}_e^1=\prod_{a\in A}\mathcal K_{M_a}^1.
$$

<!-- lean: GlobalTheory.LocGL.leviK_le_normalizer -->
Thus $\operatorname{Lev}_e$ normalizes $\operatorname{Lev}_e^1$.

<!-- lean: GlobalTheory.LocGL.leviEmb_mem_KO -->
The block-diagonal embedding sends $\operatorname{Lev}_e$ into $\mathcal K_S$, and sends $\operatorname{Lev}_e^1$ into $\mathcal K_S^1$.

<!-- lean: GlobalTheory.LocGL.redLevi -->
Componentwise reduction defines a homomorphism

$$
\operatorname{red}^{\mathrm{lev}}_e:\operatorname{Lev}_e\longrightarrow \operatorname{Lev}_e(\kappa),
$$

where $\operatorname{Lev}_e(\kappa)=\prod_{a\in A}G_{M_a}(\kappa)$.

<!-- lean: GlobalTheory.LocGL.redLevi_apply -->
For $g\in\operatorname{Lev}_e$ and $a\in A$,

$$
\operatorname{red}^{\mathrm{lev}}_e(g)_a
=
r_{M_a}(g_a).
$$

<!-- lean: GlobalTheory.LocGL.redLevi_surjective -->
This map is surjective,

<!-- lean: GlobalTheory.LocGL.redLevi_eq_one_iff -->
and its kernel is $\operatorname{Lev}_e^1$.

<!-- lean: GlobalTheory.LocGL.leviEmb_mem_parahoric -->
The block-diagonal embedding of $\operatorname{Lev}_e$ lies in the parahoric $\mathcal P_e$.

<!-- lean: GlobalTheory.LocGL.redK_leviEmb -->
If $g\in\operatorname{Lev}_e$, then reducing the block-diagonal embedding of $g$ in $G_S$ gives the block-diagonal embedding in $G_S(\kappa)$ of $\operatorname{red}^{\mathrm{lev}}_e(g)$.

<!-- lean: GlobalTheory.LocGL.parahoricProj -->
The natural projection

$$
\operatorname{pr}_e:\mathcal P_e\longrightarrow \operatorname{Lev}_e(\kappa)
$$

is obtained by applying reduction and then the Levi projection of the parabolic.

<!-- lean: GlobalTheory.LocGL.parahoricProj_surjective -->
It is surjective,

<!-- lean: GlobalTheory.LocGL.parahoricProj_eq_one_iff -->
and its kernel is exactly $\mathcal U_e$.

<!-- lean: GlobalTheory.LocGL.parahoricProj_leviEmb -->
On the embedded Levi subgroup it agrees with $\operatorname{red}^{\mathrm{lev}}_e$.

<!-- lean: GlobalTheory.LocGL.jMinus -->
Define

$$
J^-_e=(\text{lower unipotent radical})\cap \mathcal K_S^1,
$$

<!-- lean: GlobalTheory.LocGL.jLevi -->

$$
J^{\mathrm{lev}}_e=\text{image of }\operatorname{Lev}_e^1\text{ under the Levi embedding},
$$

<!-- lean: GlobalTheory.LocGL.jPlus -->
and

$$
J^+_e=(\text{upper unipotent radical})\cap \mathcal K_S.
$$

Then

<!-- lean: GlobalTheory.LocGL.jLevi_le_KOne -->

$$
J^{\mathrm{lev}}_e\le \mathcal K_S^1,
$$

<!-- lean: GlobalTheory.LocGL.jMinus_le_proRad -->

$$
J^-_e\le \mathcal U_e,
$$

<!-- lean: GlobalTheory.LocGL.jLevi_le_proRad -->

$$
J^{\mathrm{lev}}_e\le \mathcal U_e,
$$

<!-- lean: GlobalTheory.LocGL.jPlus_le_proRad -->

$$
J^+_e\le \mathcal U_e.
$$

<!-- lean: GlobalTheory.LocGL.KOne_le_proRad -->
Also $\mathcal K_S^1\le \mathcal U_e$.

## 5. Level-zero representations and Jacquet maps

<!-- lean: GlobalTheory.LocGL.levelZero -->
For a representation $\pi$ of $G_S$ on a complex vector space $V$, the level-zero representation

$$
L_0(\pi)
$$

is the representation of $G_S(\kappa)$ on the fixed-vector space $V^{\mathcal K_S^1}$, obtained from the reduction map $r_S:\mathcal K_S\to G_S(\kappa)$ and the descent construction.

<!-- lean: GlobalTheory.LocGL.levelZero_apply -->
Its defining identity is: for $g\in\mathcal K_S$ and $v\in V^{\mathcal K_S^1}$,

$$
L_0(\pi)(r_S(g))v=\pi(g)v.
$$

<!-- lean: GlobalTheory.LocGL.levelZeroMap -->
An intertwining map $f:\pi\to\sigma$ restricts to a map of fixed-vector spaces and gives an intertwining map

$$
L_0(f):L_0(\pi)\longrightarrow L_0(\sigma).
$$

<!-- lean: GlobalTheory.LocGL.inflateK -->
The pullback of a representation $\rho$ of $G_S(\kappa)$ to $\mathcal K_S$ along $r_S$ is denoted by inflation.

<!-- lean: GlobalTheory.LocGL.parahoricInv -->
For the parahoric data, define

$$
I_e(\pi)
$$

to be the representation of $\operatorname{Lev}_e(\kappa)$ on $V^{\mathcal U_e}$ obtained by descent along $\operatorname{pr}_e:\mathcal P_e\to\operatorname{Lev}_e(\kappa)$.

<!-- lean: GlobalTheory.LocGL.parahoricInv_apply -->
Thus, for $p\in\mathcal P_e$,

$$
I_e(\pi)(\operatorname{pr}_e(p))v=\pi(p)v,
$$

<!-- lean: GlobalTheory.LocGL.parahoricInv_redLevi -->
and for $g\in\operatorname{Lev}_e$,

$$
I_e(\pi)(\operatorname{red}^{\mathrm{lev}}_e(g))v
=
\pi(\text{block-diagonal embedding of }g)v.
$$

<!-- lean: GlobalTheory.LocGL.leviLevelZero -->
Similarly, if $\tau$ is a representation of the Levi group $\prod_a G_{M_a}$, then

$$
Z_e(\tau)
$$

is the representation of $\operatorname{Lev}_e(\kappa)$ on $\tau^{\operatorname{Lev}_e^1}$ obtained by descent along $\operatorname{red}^{\mathrm{lev}}_e$.

<!-- lean: GlobalTheory.LocGL.leviLevelZero_apply -->
Its defining identity is

$$
Z_e(\tau)(\operatorname{red}^{\mathrm{lev}}_e(g))v=\tau(g)v
$$

for $g\in\operatorname{Lev}_e$.

Let $U_e$ be the upper unipotent radical inside $G_S$, and let

$$
J_e(\pi)=V\big/\langle \pi(u)v-v:u\in U_e,\ v\in V\rangle
$$

be the Jacquet module of $\pi$ with respect to $U_e$. It carries a natural action of the Levi subgroup. Applying the same construction to the Levi data gives the representation used in the target of the Jacquet map.

<!-- lean: GlobalTheory.LocGL.toJacquet -->
The map

$$
\operatorname{Jac}_e:I_e(\pi)\longrightarrow Z_e(J_e(\pi))
$$

is the intertwining map obtained by sending a $\mathcal U_e$-fixed vector to its class in the Jacquet quotient.

<!-- lean: GlobalTheory.LocGL.toJacquet_apply -->
On the level of vectors it is exactly the quotient map.

## 6. Two-block specializations

Suppose $S$ is the disjoint union of two finite sets $a$ and $b$, with a bijection

$$
e:a\sqcup b\longrightarrow S.
$$

Let $\operatorname{two}(e)$ be the corresponding two-block parametrization.

<!-- lean: GlobalTheory.LocGL.parahoricInv₂ -->
Define

$$
I^{(2)}_e(\pi)
$$

to be the representation of $G_a(\kappa)\times G_b(\kappa)$ obtained from $I_{\operatorname{two}(e)}(\pi)$ by composing with the standard identification of the Levi subgroup with $G_a(\kappa)\times G_b(\kappa)$.

<!-- lean: GlobalTheory.LocGL.parahoricInv₂_apply -->
Its defining identity is: for $g=(g_a,g_b)\in \mathcal K_a\times\mathcal K_b$ and $v\in V^{\mathcal U_{\operatorname{two}(e)}}$,

$$
I^{(2)}_e(\pi)(r_a(g_a),r_b(g_b))v
=
\pi(\operatorname{emb}_2(e,g))v,
$$

where $\operatorname{emb}_2(e,g)$ is the corresponding block-diagonal embedding into $G_S$.

<!-- lean: GlobalTheory.LocGL.redProd -->
The product reduction map

$$
r_a\times r_b:\mathcal K_a\times\mathcal K_b\longrightarrow G_a(\kappa)\times G_b(\kappa)
$$

<!-- lean: GlobalTheory.LocGL.redProd_surjective -->
is surjective.

<!-- lean: GlobalTheory.LocGL.prodLevelZero -->
The descent construction applied to $\mathcal K_a\times\mathcal K_b$ and its product congruence subgroup gives, for a representation $\tau$ of $G_a\times G_b$, a representation

$$
\Pi_0(\tau)
$$

of $G_a(\kappa)\times G_b(\kappa)$ on the fixed vectors under $\mathcal K_a^1\times\mathcal K_b^1$.

<!-- lean: GlobalTheory.LocGL.prodLevelZero_apply -->
Its defining identity is

$$
\Pi_0(\tau)(r_a(g_a),r_b(g_b))v=\tau(g_a,g_b)v.
$$

<!-- lean: GlobalTheory.LocGL.toJacquet₂_apply -->
The Jacquet map in the two-block case sends a $\mathcal U_{\operatorname{two}(e)}$-fixed vector to its class in the Jacquet quotient,

<!-- lean: GlobalTheory.LocGL.toJacquet₂ -->
and is intertwining for $I^{(2)}_e(\pi)$ and the corresponding level-zero Jacquet representation.

## 7. Finite standard block identifications

Let $F$ be a field and $N$ a natural number. For any finite linearly ordered set $A$, any family of finite sets $(M_a)_{a\in A}$, and any bijection

$$
e:\coprod_{a\in A}M_a\longrightarrow \operatorname{Fin}(N),
$$

let $\beta_e(j)=a$ when $e^{-1}(j)=(a,i)$.

<!-- lean: GlobalTheory.LocGL.unipRad_eq_of_le -->
Let $\operatorname{unipRad}(e)\subseteq\operatorname{GL}_N(F)$ be the unipotent radical of the standard block upper-triangular parabolic for $e$, consisting of all $g\in\operatorname{GL}_N(F)$ such that $g_{e(a,i),e(b,j)}=0$ whenever $b<a$ and $g_{e(a,i),e(a,j)}=\delta_{ij}$ for all $a\in A$ and $i,j\in M_a$. For a block-labeling $c:\operatorname{Fin}(N)\to\mathbb N$, define the strict unipotent radical $\operatorname{unipRadical}(c)=\{g\in\operatorname{GL}_N(F) : g_{ij}=\delta_{ij}\text{ whenever }c_j\le c_i\}$. If

$$
c_j\le c_i\quad\Longleftrightarrow\quad \beta_e(j)\le \beta_e(i)
$$

for all $i,j\in\operatorname{Fin}(N)$, then the unipotent radical $\operatorname{unipRad}(e)$ equals $\operatorname{unipRadical}(c)$.

Now specialize to $A=\{0,\dots,h-1\}$, a tuple $d:\{0,\dots,h-1\}\to\mathbb N$ with $M_a=\operatorname{Fin}(d(a))$, and a bijection $e:\coprod_{a<h}\operatorname{Fin}(d(a))\to\operatorname{Fin}(N)$.

<!-- lean: GlobalTheory.LocGL.unipRad_eq_unipRadical -->
Taking $c=\beta_e$ gives

$$
\operatorname{unipRad}(e)=\operatorname{unipRadical}(\beta_e).
$$

<!-- lean: GlobalTheory.LocGL.unipRad_two_eq -->
For the standard two-block decomposition with $r+t=N$, the unipotent radical of the standard sum equals the strict unipotent radical of the two-block labeling

$$
\operatorname{twoBlocks}(N,r)(i)=
\begin{cases}
0,&i<r,\\
1,&i\ge r.
\end{cases}
$$

<!-- lean: GlobalTheory.LocGL.coe_leviEquiv_symm -->
The inverse of the standard Levi equivalence agrees with the explicit block-diagonal embedding: for $x$ in the Levi group,

$$
(\operatorname{leviEquiv}(e))^{-1}(x)=\operatorname{leviEmb}(e)(x).
$$

<!-- lean: GlobalTheory.LocGL.coe_leviTwo_symm -->
Likewise, for $r,t\in\mathbb N$ with $h_N:r+t=N$ and any two-block labeling $c:\operatorname{Fin}(N)\to\mathbb N$ satisfying $c_i=c_j \iff (i<r \iff j<r)$ for all $i,j$ (a proof term $h_c$ of $\operatorname{Parabolic.IsTwoBlock}(r,c)$), the inverse of the finite two-block Levi equivalence $\operatorname{Parabolic.leviTwo}(h_N,h_c):\operatorname{levi}_F(c)\xrightarrow{\sim}\operatorname{GL}_r(F)\times\operatorname{GL}_t(F)$ (as distinct from the opposite-direction Levi identification used in Section 6) satisfies

$$
(\operatorname{Parabolic.leviTwo}(h_N,h_c))^{-1}(x)=\operatorname{emb}_2(\operatorname{stdSum}(h_N))(x)
$$

in $\operatorname{GL}_N(F)$ for all $x\in\operatorname{GL}_r(F)\times\operatorname{GL}_t(F)$.

<!-- lean: GlobalTheory.LocGL.finInd -->
For the finite block data, the induced representation from the Levi subgroup through the parabolic determined by $e$ is the parabolic induction obtained by composing the Levi representation with the standard Levi equivalence.

<!-- lean: GlobalTheory.LocGL.finRes -->
The restricted representation is obtained by first restricting a representation of $G_N(F)$ to the Levi subgroup using the fixed vectors under the unipotent radical, and then composing with the inverse Levi equivalence.

<!-- lean: GlobalTheory.LocGL.fixedLevelPre -->
If $U=U'$ are subgroups of $G_S(\kappa)$, the fixed-vector space under $\Lambda(U)$ in $\pi$ is naturally linearly equivalent to the fixed-vector space under $U'$ in $L_0(\pi)$.

<!-- lean: GlobalTheory.LocGL.parahoricInvEquiv -->
Hence, for finite block data, the parahoric representation $I_e(\pi)$ is equivalent to the restricted representation obtained from $L_0(\pi)$.

<!-- lean: GlobalTheory.LocGL.parahoricInv₂Equiv -->
For the standard two-block decomposition $h_N:r+t=N$ and bijection $\operatorname{stdSum}(h_N):\operatorname{Fin}(r)\sqcup\operatorname{Fin}(t)\to\operatorname{Fin}(N)$, the representation $I^{(2)}_{\operatorname{stdSum}(h_N)}(\pi)$ is equivalent to the two-block restriction $\operatorname{Parabolic.twoRes}(h_N,\operatorname{isTwoBlock\_twoBlocks}(N,r))(L_0(\pi))$.

## 8. Characters, tame lifts, and determinant characters

<!-- lean: GlobalTheory.LocGL.unitIncl -->
The inclusion of unit groups is

$$
\iota:\mathcal O^\times\longrightarrow k^\times,
$$

<!-- lean: GlobalTheory.LocGL.unitRes -->
and reduction of units is

$$
\eta:\mathcal O^\times\longrightarrow \kappa^\times.
$$

<!-- lean: GlobalTheory.LocGL.valuation_eq_one_iff -->
For $x\in k^\times$,

$$
v(x)=1\quad\Longleftrightarrow\quad x\in \iota(\mathcal O^\times).
$$

<!-- lean: GlobalTheory.LocGL.IsTameLift -->
A character $\chi'$ of $k^\times$ is a tame lift of a character $\chi$ of $\kappa^\times$ if

$$
\chi'(\iota(u))=\chi(\eta(u))
$$

for every $u\in\mathcal O^\times$.

<!-- lean: GlobalTheory.LocGL.IsTameLift.mul -->
The tame-lift relation is multiplicative.

<!-- lean: GlobalTheory.LocGL.IsTameLift.detChar_eq -->
If $\chi'$ is a tame lift of $\chi$, then for every $g\in\mathcal K_S$,

$$
\det_{\chi'}(g)=\det_{\chi}(r_S(g)),
$$

where $\det_{\chi'}(g)=\chi'(\det g)$ and $\det_{\chi}(h)=\chi(\det h)$ denote the determinant characters of $\chi'$ and $\chi$, respectively.

<!-- lean: GlobalTheory.LocGL.IsTameLift.isTame -->
Every tame lift is a tame character, meaning that $\chi'(x)=1$ whenever $v(x-1)<1$.

<!-- lean: GlobalTheory.LocGL.isSmoothChar_of_isTame -->
Every tame character is smooth: its kernel is open.

<!-- lean: GlobalTheory.LocGL.exists_uniformizer -->
There exists a uniformizer, i.e. a unit $\varpi\in k^\times$ with $v(\varpi)$ equal to the chosen uniformizer of the value group.

<!-- lean: GlobalTheory.LocGL.exists_isTameLift -->
Given any character $\chi$ of $\kappa^\times$, any uniformizer $\varpi$, and any $c\in\mathbb C^\times$, there exists a tame lift $\chi'$ of $\chi$ with $\chi'(\varpi)=c$.

<!-- lean: GlobalTheory.LocGL.detChar_of_mem_KO -->
If $\nu$ is unramified, meaning that $\nu(x)=1$ whenever $v(x)=1$, then $\det_\nu$ is trivial on $\mathcal K_S$.

<!-- lean: GlobalTheory.LocGL.deltaHalf_of_mem_leviK -->
Let $|\cdot|_k:k^\times\to\mathbb R_{>0}$ be the normalized absolute value of $k$ (the distributive Haar character of multiplication on $k$), and for $s\in\mathbb C$ write $|\cdot|_k^s:k^\times\to\mathbb C^\times$ for the unramified character $x\mapsto |x|_k^s$. For the ordered block decomposition indexed by $A$ with block-set family $m=(M_a)_{a\in A}$, define the block modulus exponents

$$
\operatorname{modExp}_m(a)=\sum_{b>a}|M_b|-\sum_{b<a}|M_b|
$$

and the half-modulus character $\delta^{1/2}_m:\prod_{a\in A}G_{M_a}\to\mathbb C^\times$ by

$$
\delta^{1/2}_m(g)=\prod_{a\in A}|\det(g_a)|_k^{\operatorname{modExp}_m(a)/2}.
$$

Then $\delta^{1/2}_m(g)=1$ for every $g\in\operatorname{Lev}_e$.

<!-- lean: GlobalTheory.LocGL.isUnram_mul -->
The unramified characters are closed under multiplication

<!-- lean: GlobalTheory.LocGL.isUnram_inv -->
and inversion.

## 9. Central scalars, extension to the normalizer, and depth-zero representations

<!-- lean: GlobalTheory.LocGL.ZK -->
Define

$$
\mathcal Z_S=k^\times \mathcal K_S=\{z g:z\in k^\times,\ g\in\mathcal K_S\},
$$

<!-- lean: GlobalTheory.LocGL.zkHom -->
where $z$ acts by the scalar matrix $\operatorname{sc}_S(z)$.

<!-- lean: GlobalTheory.LocGL.mem_ZK -->
Then $g\in\mathcal Z_S$ if and only if there exist $z\in k^\times$ and $x\in\mathcal K_S$ with

$$
g=\operatorname{sc}_S(z)x.
$$

<!-- lean: GlobalTheory.LocGL.KO_le_ZK -->
The integral subgroup satisfies $\mathcal K_S\le\mathcal Z_S$,

<!-- lean: GlobalTheory.LocGL.scalar_mem_ZK -->
and every scalar $\operatorname{sc}_S(z)$ with $z\in k^\times$ lies in $\mathcal Z_S$.

<!-- lean: GlobalTheory.LocGL.ExtendsCentral -->
Let $\rho$ be a representation of $G_S(\kappa)$ on a complex vector space $W$, and let $\omega$ be a character of $k^\times$. Say that $\omega$ extends the central action of $\rho$ if, for every $z\in k^\times$ with $\operatorname{sc}_S(z)\in\mathcal K_S$ and every $w\in W$,

$$
\rho(r_S(\operatorname{sc}_S(z)))w=\omega(z)w.
$$

<!-- lean: GlobalTheory.LocGL.extendsCentral_iff -->
If $S$ is nonempty, this is equivalent to requiring, for every $u\in\mathcal O^\times$ and every $w\in W$,

$$
\rho(\operatorname{sc}_S(\eta(u)))w=\omega(\iota(u))w.
$$

<!-- lean: GlobalTheory.LocGL.IsTameLift.extendsCentral -->
A representation $\rho$ of $G_S(F)$ on $W$ has **central character** $\omega_0:F^\times\to\mathbb C^\times$ if $\rho(\operatorname{sc}_S(z))w=\omega_0(z)w$ for all $z\in F^\times$ and $w\in W$. When $S$ is nonempty, if $\rho$ has central character $\omega_0$ on $\kappa^\times$, and $\omega$ is a tame lift of $\omega_0$, then $\omega$ extends the central action of $\rho$.

<!-- lean: GlobalTheory.LocGL.exists_hasCentralChar -->
Every finite-dimensional irreducible complex representation of $G_S(F)$, for a commutative ring $F$, has a central character.

<!-- lean: GlobalTheory.LocGL.extZK -->
Given $\rho$ and a character $\omega$ extending its central action, define a representation

$$
\widetilde\rho
$$

of $\mathcal Z_S$ on $W$

<!-- lean: GlobalTheory.LocGL.extZK_apply -->
by

$$
\widetilde\rho(\operatorname{sc}_S(z)g)w=\omega(z)\rho(r_S(g))w
$$

for $z\in k^\times$ and $g\in\mathcal K_S$. This is well defined precisely because $\omega$ extends the central action.

<!-- lean: GlobalTheory.LocGL.extZK_KO -->
On $\mathcal K_S$, it agrees with $\rho\circ r_S$;

<!-- lean: GlobalTheory.LocGL.extZK_scalar -->
on scalars, it agrees with $\omega$.

<!-- lean: GlobalTheory.LocGL.DepthZeroSp -->
The depth-zero representation space is the compact induction space from $\mathcal Z_S$ to $G_S$ of $\widetilde\rho$.

<!-- lean: GlobalTheory.LocGL.instAddCommGroupDepthZeroSp -->
<!-- lean: GlobalTheory.LocGL.instModuleComplexDepthZeroSp -->
It carries its natural complex vector-space structure.

<!-- lean: GlobalTheory.LocGL.depthZero -->
The depth-zero representation $D(\rho,\omega)$ is the corresponding compactly induced representation.

<!-- lean: GlobalTheory.LocGL.depthZero_apply -->
Its action is by right translation:

$$
\bigl(D(\rho,\omega)(g)f\bigr)(x)=f(xg).
$$

<!-- lean: GlobalTheory.LocGL.isSmooth_depthZero -->
This representation is smooth

<!-- lean: GlobalTheory.LocGL.hasCentralChar_depthZero -->
and has central character $\omega$.

<!-- lean: GlobalTheory.LocGL.canonFun -->
There is a canonical function-space model for the fixed vectors: for $w\in W$, define

$$
C(w)(g)=
\begin{cases}
\widetilde\rho(g)w,&g\in\mathcal Z_S,\\
0,&g\notin\mathcal Z_S.
\end{cases}
$$

<!-- lean: GlobalTheory.LocGL.canonFun_mul -->
The identity

$$
C(\widetilde\rho(x)w)(g)=C(w)(gx)
$$

for $x\in\mathcal Z_S$

<!-- lean: GlobalTheory.LocGL.canon -->
shows that $w\mapsto C(w)$ is an intertwining map from $\widetilde\rho$ to the restriction of $D(\rho,\omega)$ to $\mathcal Z_S$.

<!-- lean: GlobalTheory.LocGL.canon_injective -->
This map is injective.

For $g\in G_S$, the intersection

$$
H_g=\mathcal K_S\cap g\mathcal K_S g^{-1}
=\{x\in\mathcal K_S: g^{-1}xg\in\mathcal K_S\}
$$

carries two natural representations.

<!-- lean: GlobalTheory.LocGL.conjK -->
The first is the conjugated integral representation, sending $x\in H_g$ to $\rho(r_S(g^{-1}xg))$.

<!-- lean: GlobalTheory.LocGL.resK -->
The second is the restricted integral representation, sending $x\in H_g$ to $\rho(r_S(x))$. These are the two auxiliary representations used to compare parabolic and integral restrictions.

## 10. Inertial equivalence and level-zero invariance

<!-- lean: GlobalTheory.LocGL.InertEquiv -->
Two representations $\pi$ and $\sigma$ of $G_S$ are inertially equivalent if there exists an unramified character $\nu$ of $k^\times$ such that $\sigma$ is equivalent to the twist of $\pi$ by $\det_\nu$. The basic facts are:

<!-- lean: GlobalTheory.LocGL.InertEquiv.of_equiv -->
- Any equivalence $\pi\cong\sigma$ gives an inertial equivalence.
<!-- lean: GlobalTheory.LocGL.InertEquiv.symm -->
- Inertial equivalence is symmetric.
<!-- lean: GlobalTheory.LocGL.InertEquiv.trans -->
- Inertial equivalence is transitive.
<!-- lean: GlobalTheory.LocGL.levelZeroTwist -->
- If $\nu$ is unramified, then twisting by $\det_\nu$ does not change the level-zero representation: $L_0(\pi\otimes\det_\nu)\cong L_0(\pi)$.
<!-- lean: GlobalTheory.LocGL.InertEquiv.levelZero -->
- If $\pi$ and $\sigma$ are inertially equivalent, then their level-zero representations are equivalent.
