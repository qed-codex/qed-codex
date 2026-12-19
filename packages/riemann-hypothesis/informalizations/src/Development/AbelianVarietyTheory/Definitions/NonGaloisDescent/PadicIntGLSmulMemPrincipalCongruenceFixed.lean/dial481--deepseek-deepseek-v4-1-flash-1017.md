---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/PadicIntGLSmulMemPrincipalCongruenceFixed.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $p$ be a prime, let $k=\mathbb F_p$, $K=\mathbb Q_p$, and $O=\mathbb Z_p$, and let $E=\overline{k}$ be an algebraic closure. For $n\ge 0$, write

$$
H_n=\operatorname{GL}_n(O),\qquad G_n=\operatorname{GL}_n(k),\qquad \operatorname{GL}_n(K)=\operatorname{GL}_n(\mathbb Q_p).
$$

Let $r_n:H_n\to G_n$ be reduction modulo $p$, and let $i_n:H_n\to \operatorname{GL}_n(K)$ be the natural inclusion. Reduction is surjective, so choose a section $\ell_n:G_n\to H_n$ of $r_n$, and put $S_n=i_n\circ \ell_n$. For a complex representation $\pi$ of $\operatorname{GL}_n(K)$ on a complex vector space $V$, define the principal-congruence fixed space

$$
V^{\Gamma(1)}
=
\{v\in V:\pi(i_n(h))v=v\text{ for every }h\in\ker r_n\}.
$$

The main themes of the module are: the structure of these fixed spaces, the determinant representations of characters of $K^\times$ and $k^\times$, the construction of cuspidal irreducible characters of $G_1=k^\times$ from label data, and the resulting statements about parabolic vectors, maps to induced representations, and the labeling idempotents.

## 1. Reduction, fixed vectors, and the section

<!-- lean: GlobalTheory.GLp.Model.red_surjective -->
**Lemma (surjectivity of reduction).** For every $n$, the reduction map $r_n:H_n\to G_n$ is surjective.

Indeed, given $x\in G_n$, lift each matrix entry of $x$ arbitrarily to $O$, obtaining a matrix $M\in M_n(O)$. The reduction of $M$ is $x$. Since the determinant of $x$ is nonzero and $k$ is a field, $\det x$ is a unit; hence $\det M$ is a unit in $O$, so $M\in H_n$. Thus $M$ maps to $x$. The primality of $p$ is used here to make $k$ a field and to ensure that a nonzero residue determinant is a unit.

<!-- lean: GlobalTheory.GLp.Model.mem_principalCongruenceFixedVectors_iff -->
**Lemma (fixed-vector criterion).** For $v\in V$,

$$
v\in V^{\Gamma(1)}
\iff
\pi(i_n(h))v=v\text{ for all }h\in H_n\text{ with }r_n(h)=1.
$$

This is immediate from the definition of $V^{\Gamma(1)}$ as an intersection of kernels of the maps $\pi(i_n(h))-1$.

<!-- lean: GlobalTheory.GLp.Model.lift_red -->
**Lemma (section formula on fixed vectors).** If $v\in V^{\Gamma(1)}$ and $h\in H_n$, then

$$
\pi(S_n(r_n(h)))v=\pi(i_n(h))v.
$$

Indeed, $\ell_n(r_n(h))$ and $h$ have the same reduction, so $h^{-1}\ell_n(r_n(h))\in\ker r_n$. Since $v$ is fixed by $\ker r_n$,

$$
\pi(S_n(r_n(h)))v
=
\pi(i_n(h))\pi\bigl(i_n(h^{-1}\ell_n(r_n(h)))\bigr)v
=
\pi(i_n(h))v.
$$

<!-- lean: GlobalTheory.GLp.Model.padicIntGL_smul_mem_principalCongruenceFixed -->
**Lemma (stabilization of fixed vectors).** If $v\in V^{\Gamma(1)}$ and $h\in H_n$, then $\pi(i_n(h))v\in V^{\Gamma(1)}$.

For $m\in\ker r_n$, the conjugate $h^{-1}mh$ also lies in $\ker r_n$. Hence

$$
\pi(i_n(m))\pi(i_n(h))v
=
\pi(i_n(h))\pi(i_n(h^{-1}mh))v
=
\pi(i_n(h))v.
$$

<!-- lean: GlobalTheory.GLp.Model.lift_mul -->
**Lemma (multiplicativity of the section on fixed vectors).** If $v\in V^{\Gamma(1)}$ and $x,y\in G_n$, then

$$
\pi(S_n(xy))v
=
\pi(S_n(x))\bigl(\pi(S_n(y))v\bigr).
$$

Choose $h,k\in H_n$ with $r_n(h)=x$ and $r_n(k)=y$. Then $r_n(hk)=xy$. By the section formula and stabilization,

$$
\pi(S_n(xy))v
=
\pi(i_n(hk))v
=
\pi(i_n(h))\pi(i_n(k))v
=
\pi(S_n(x))\pi(S_n(y))v.
$$

Thus, on the fixed space, the chosen section behaves multiplicatively.

## 2. One-dimensional representations and determinant representations

<!-- lean: GlobalTheory.GLp.Model.chRep -->
<!-- lean: GlobalTheory.GLp.Model.chRep_apply -->
<!-- lean: GlobalTheory.GLp.Model.isIrrRep_chRep -->
For a group $G$ and a character $\phi:G\to \mathbb C^\times$, let $\mathrm{ch}_\phi$ be the one-dimensional representation on $\mathbb C$ defined by

$$
(\mathrm{ch}_\phi(g))(v)=\phi(g)v.
$$

Its defining formula is

$$
(\mathrm{ch}_\phi(g))(v)=\phi(g)v.
$$

Every such representation is irreducible: the only complex subspaces of $\mathbb C$ are $0$ and $\mathbb C$.

<!-- lean: GlobalTheory.GLp.Model.isIrrRep_iff -->
For a complex representation $\pi$ of a group $G$ on $V$, the following two conditions are equivalent:
1. $V\ne 0$ and every $\pi(G)$-invariant complex subspace is either $0$ or $V$;
2. $\pi$ is irreducible, i.e. it has exactly two subrepresentations.

Subrepresentations correspond to invariant subspaces, so the equivalence is immediate. This is the content of the irreducibility comparison lemma.

<!-- lean: GlobalTheory.GLp.Model.unitPart -->
<!-- lean: GlobalTheory.GLp.Model.unitPart_unit -->
For $x\in K^\times$, let $v_p(x)\in\mathbb Z$ be the $p$-adic valuation and define

$$
\operatorname{up}(x)=x\,p^{-v_p(x)}.
$$

Since $x p^{-v_p(x)}$ has $p$-adic norm $1$, it lies in $O^\times$. The map $\operatorname{up}:K^\times\to O^\times$ is multiplicative because valuations add. If $q\in O^\times$, regarded as an element of $K^\times$, then $v_p(q)=0$, so

$$
\operatorname{up}(q)=q.
$$

<!-- lean: GlobalTheory.GLp.Model.tame -->
For a character $\chi:k^\times\to \mathbb C^\times$, define the tamely ramified character $T_\chi:K^\times\to \mathbb C^\times$ by

$$
T_\chi(x)=\chi\bigl(r_1(\operatorname{up}(x))\bigr),
$$

where $r_1:O^\times\to k^\times$ is reduction modulo $p$.

<!-- lean: GlobalTheory.GLp.Model.tame_inc -->
**Lemma.** For every $h\in H_n$,

$$
T_\chi(\det i_n(h))=\chi(\det r_n(h)).
$$

Indeed, determinant commutes with both $i_n$ and $r_n$. Since $\det h\in O^\times$, applying $\operatorname{up}$ to $\det i_n(h)$ returns $\det h$. Reducing modulo $p$ gives $\det r_n(h)$.

<!-- lean: GlobalTheory.GLp.Model.detRep -->
For a character $\mu:K^\times\to \mathbb C^\times$, define the determinant representation

$$
\rho_{n,\mu}=\mathrm{ch}_{\mu\circ\det}
$$

on $\operatorname{GL}_n(K)$. Thus

$$
\rho_{n,\mu}(g)v=\mu(\det g)v.
$$

<!-- lean: GlobalTheory.GLp.Model.tame_mem_fixK1 -->
**Lemma.** Every vector $v\in \mathbb C$ lies in the principal-congruence fixed space for $\rho_{n,T_\chi}$. Indeed, if $h\in\ker r_n$, then $\det r_n(h)=1$, so the previous lemma gives $T_\chi(\det i_n(h))=1$, and the action is trivial.

<!-- lean: GlobalTheory.GLp.Model.tame_lift -->
**Lemma.** For every $x\in G_n$ and $v\in\mathbb C$,

$$
\rho_{n,T_\chi}(S_n(x))v=\chi(\det x)v.
$$

Choose $h\in H_n$ with $r_n(h)=x$. By the section formula and the previous lemma,

$$
\rho_{n,T_\chi}(S_n(x))v
=
\rho_{n,T_\chi}(i_n(h))v
=
T_\chi(\det i_n(h))v
=
\chi(\det x)v.
$$

We will also use the following elementary determinant computations.

<!-- lean: GlobalTheory.GLp.Model.det_one' -->
<!-- lean: GlobalTheory.GLp.Model.det_two' -->
<!-- lean: GlobalTheory.GLp.Model.det_surj_one -->
<!-- lean: GlobalTheory.GLp.Model.det_blk -->
**Lemma.** For $y\in \operatorname{GL}_1(R)$ over a commutative ring $R$,

$$
\det y=y_{00}.
$$

For $y\in \operatorname{GL}_2(R)$ with $y_{10}=0$,

$$
\det y=y_{00}y_{11}.
$$

Every unit $u\in R^\times$ is the determinant of the $1\times 1$ scalar matrix $(u)$. Finally, for $x,y\in G_1$,

$$
\det \mathrm{blk}(1,1,2,x,y)=\det x\det y,
$$

where $\mathrm{blk}(1,1,2,x,y)$ is the block-diagonal $2\times 2$ matrix with blocks $x$ and $y$. These are the usual determinant formulas for $1\times 1$, triangular $2\times 2$, scalar, and block-diagonal matrices.

## 3. Parabolic vectors and maps to induced representations

For $x\in G_a$ and $y\in G_b$, let $\mathrm{blk}(a,b,n,x,y)\in G_n$ be the matrix with $x$ in the upper-left $a\times a$ block, $y$ in the lower-right $b\times b$ block starting at index $a$, and zeros elsewhere.

Let $\pi$ be a complex representation of $\operatorname{GL}_n(K)$ on $V$. A vector $v\in V$ is called parabolic of type $(a,b)$ with character $\chi:k^\times\to\mathbb C^\times$ if:
1. $v\in V^{\Gamma(1)}$;
2. for every $u\in G_n$ lying in the unipotent radical of the standard parabolic of type $(a,b)$, one has $\pi(S_n(u))v=v$;
3. for every $y\in G_b$,

$$
\pi(S_n(\mathrm{blk}(a,b,n,1,y)))v=\chi(\det y)v.
$$

<!-- lean: GlobalTheory.GLp.Model.isParVec_tame -->
**Theorem (parabolic vectors for determinant representations).** Let $\chi,\chi':k^\times\to\mathbb C^\times$ and let $v\in\mathbb C$ be nonzero. Then $v$ is parabolic of type $(1,1)$ with character $\chi'$ for the representation $\rho_{2,T_\chi}$ if and only if $\chi'=\chi$.

If $v$ is parabolic, then for every $u\in k^\times$, choose $y\in G_1$ with $\det y=u$. The third condition gives

$$
\rho_{2,T_\chi}(S_2(\mathrm{blk}(1,1,2,1,y)))v=\chi'(u)v.
$$

On the other hand, the section-action lemma for $\rho_{2,T_\chi}$ gives $\rho_{2,T_\chi}(S_2(\mathrm{blk}(1,1,2,1,y)))v = \chi(\det \mathrm{blk}(1,1,2,1,y))v = \chi(1\cdot\det y)v = \chi(u)v$. Since $v\ne0$, we get $\chi'(u)=\chi(u)$. Conversely, if $\chi'=\chi$, the fixed-vector condition follows from the principal-congruence lemma, the unipotent condition follows because such unipotent matrices have determinant $1$, and the block condition follows from the determinant formula for block-diagonal matrices.

Next, for integers $a,b\ge 0$, let $\pi$ be a representation of $\operatorname{GL}_n(K)$ on $V$, let $\sigma$ be a representation of $\operatorname{GL}_a(K)$ on $W$, and let $\nu_1,\nu_2:K^\times\to\mathbb C^\times$. For an $n\times n$ matrix $M$ over $K$, write $\operatorname{entN}(M,r,c)=M_{rc}$ if $0\le r,c<n$ and $0$ otherwise (zero-padding outside the matrix bounds). We say that $\pi$ maps to the induced representation of type $(a,b)$ with target $\sigma$ and parameters $(\nu_1,\nu_2)$ if there exists a nonzero complex-linear map $\Lambda:V\to W$ such that for all $s\in\operatorname{GL}_n(K)$, $x\in\operatorname{GL}_a(K)$, and $y\in\operatorname{GL}_b(K)$ satisfying $s_{ij}=0$ whenever $j<a\le i$, $x_{ij}=\operatorname{entN}(s,i,j)$ for all $0\le i,j<a$, and $y_{ij}=\operatorname{entN}(s,a+i,a+j)$ for all $0\le i,j<b$, one has

$$
\Lambda(\pi(s)v)
=
\nu_1(\det x)\nu_2(\det y)\,\sigma(x)(\Lambda v)
$$

for all $v\in V$.

<!-- lean: GlobalTheory.GLp.Model.mapsToInd_det -->
**Theorem (maps to induced for the two-dimensional determinant representation).** For characters $\mu,\nu_1,\nu_2:K^\times\to\mathbb C^\times$, the representation $\rho_{2,\mu}$ maps to the induced representation of type $(1,1)$ with target $\rho_{1,1}$ and parameters $(\nu_1,\nu_2)$ if and only if

$$
\nu_1=\mu\quad\text{and}\quad\nu_2=\mu.
$$

Suppose first that such a nonzero $\Lambda$ exists. Since $\Lambda:\mathbb C\to\mathbb C$ is nonzero, $\Lambda(1)\ne0$. For $a,d\in K^\times$, take

$$
s=\begin{pmatrix}a&0\\0&d\end{pmatrix},\qquad x=(a),\qquad y=(d).
$$

The intertwining relation gives

$$
\mu(a)\mu(d)\Lambda(1)=\nu_1(a)\nu_2(d)\Lambda(1).
$$

Cancelling $\Lambda(1)$, and then setting $d=1$ and $a=1$, yields $\nu_1(a)=\mu(a)$ and $\nu_2(d)=\mu(d)$. Conversely, if $\nu_1=\nu_2=\mu$, take $\Lambda$ to be the identity map on $\mathbb C$. For an upper-triangular $2\times 2$ matrix with diagonal blocks $x$ and $y$, the determinant is $\det x\det y$, so both sides agree.

<!-- lean: GlobalTheory.GLp.Model.mapsToInd_of_too_large -->
**Theorem (vacuous maps-to-induced case).** For arbitrary characters $\mu,\mu',\nu_1,\nu_2:K^\times\to\mathbb C^\times$, the representation $\rho_{1,\mu}$ maps to the induced representation of type $(1,1)$ with target $\rho_{1,\mu'}$ and parameters $(\nu_1,\nu_2)$. Indeed, here $n=a=b=1$, so the offset extraction condition requires $y_{00}=\operatorname{entN}(s,1,1)=0$ (because index $1$ is out of bounds for a $1\times 1$ matrix), contradicting the invertibility of $y\in\operatorname{GL}_1(K)$. Thus the defining condition is vacuous, and the identity map works.

For an element $e=\sum_x c_x[x]$ in the complex group algebra of $G_a$, define

$$
\operatorname{actTop}(\pi,a,b,e)
=
\sum_x c_x\,\pi\bigl(S_n(\mathrm{blk}(a,b,n,x,1))\bigr).
$$

For the basis element $[x]$, this is simply $\pi(S_n(\mathrm{blk}(a,b,n,x,1)))$.

<!-- lean: GlobalTheory.GLp.Model.actTop_tame -->
**Theorem (top-block action).** For $\chi:k^\times\to\mathbb C^\times$, $x\in G_1$, and $v\in\mathbb C$,

$$
\operatorname{actTop}(\rho_{2,T_\chi},1,1,[x])v
=
D_\chi(x)v,
$$

where $D_\chi(x)=\chi(\det x)$. This follows from the determinant formula $\det \mathrm{blk}(1,1,2,x,1)=\det x$ and the formula for the action of $S_2$ on determinant representations.

## 4. Label data, characters of $G_1$, and theta functions

A label datum $L$ consists of a multiplicative map

$$
\tau_L:E\to\mathbb C
$$

injective on nonzero elements, together with elements $\gamma_d\in E$ for $d\ge1$ such that

$$
\operatorname{ord}(\gamma_d)=p^d-1,
$$

and the compatibility

$$
\gamma_{de}^{(p^{de}-1)/(p^d-1)}=\gamma_d
$$

for all $d,e\ge1$.

For a character $\chi:k^\times\to\mathbb C^\times$ and $c\in k$, we say that $(L,\chi,c)$ is a character label if $c\ne0$ and, for every $u\in k^\times$ with $\operatorname{emb}(u)=\gamma_1$, one has

$$
\chi(u)=\tau_L(\operatorname{emb}(c)),
$$

where $\operatorname{emb}:k\to E$ is the natural embedding.

<!-- lean: GlobalTheory.GLp.Model.exists_gen -->
**Lemma.** For every label datum $L$, there exists $\omega\in k^\times$ such that

$$
\operatorname{emb}(\omega)=\gamma_1
\quad\text{and}\quad
\operatorname{ord}(\omega)=p-1.
$$

Since $\operatorname{ord}(\gamma_1)=p-1$, we have $\gamma_1^{p-1}=1$, hence $\gamma_1^p=\gamma_1$. Thus $\gamma_1$ lies in the fixed field of the $p$-power Frobenius, namely $k$. Choose $\omega\in k^\times$ with $\operatorname{emb}(\omega)=\gamma_1$. Because the embedding is injective on $k^\times$, the order of $\omega$ equals the order of $\gamma_1$, namely $p-1$.

<!-- lean: GlobalTheory.GLp.Model.dch -->
For $\chi:k^\times\to\mathbb C^\times$, define the function $D_\chi:G_1\to\mathbb C$ by

$$
D_\chi(y)=\chi(\det y).
$$

Since $G_1=k^\times$, this is just $\chi$ evaluated at the determinant.

<!-- lean: GlobalTheory.GLp.Model.isIrr_dch -->
**Lemma.** $D_\chi$ is an irreducible character. Indeed, it is the character of the one-dimensional representation $\mathrm{ch}_{\chi\circ\det}$ of $G_1$, and every one-dimensional representation is irreducible.

<!-- lean: GlobalTheory.GLp.Model.isClass_dch -->
<!-- lean: GlobalTheory.GLp.Model.ip_dch -->
**Lemma.** $D_\chi$ is a class function, and

$$
\langle D_\chi,D_\chi\rangle=1
$$

with respect to the normalized inner product

$$
\langle \alpha,\beta\rangle
=
\frac1{|G_1|}\sum_{y\in G_1}\alpha(y)\beta(y^{-1}).
$$

The class-function property follows because determinants are invariant under conjugation. The inner-product identity follows because $D_\chi(y)D_\chi(y^{-1})=\chi(\det y)\chi(\det(y^{-1}))=1$ for every $y\in G_1$, so the average over the finite group $G_1$ is $1$.

<!-- lean: GlobalTheory.GLp.Model.eq_of_ip -->
**Lemma (orthogonality of irreducible characters).** Let $G$ be a finite group and let $\alpha,\beta:G\to\mathbb C$ be irreducible characters of $G$. If $\langle \alpha,\beta\rangle\ne 0$, where $\langle\alpha,\beta\rangle=\frac{1}{|G|}\sum_{y\in G}\alpha(y)\beta(y^{-1})$, then $\alpha=\beta$.

Indeed, write $\alpha$ and $\beta$ as the characters of simple finite-dimensional complex representations $A$ and $B$ of $G$. By character orthonormality, $\langle \alpha,\beta\rangle$ equals $1$ if $A\cong B$ and $0$ otherwise. Since $\langle \alpha,\beta\rangle\ne 0$, the representations $A$ and $B$ are isomorphic, and hence their characters coincide: $\alpha=\beta$.

For $d\ge1$, $x,z\in E$, define

$$
\theta_L(d,x,z)=
\begin{cases}
\tau_L(x)^m, & \text{if }z=\gamma_d^m\text{ for some }m\in\mathbb N,\\
0, & \text{otherwise},
\end{cases}
$$

where an exponent $m$ witnessing $z=\gamma_d^m$ is chosen in the definition. In the applications below, $x^{p^d-1}=1$, so $\tau_L(x)^{p^d-1}=1$, and since $\operatorname{ord}(\gamma_d)=p^d-1$, the value $\tau_L(x)^m$ is independent of the choice of $m$.

<!-- lean: GlobalTheory.GLp.Model.theta_eq -->
**Theorem (theta identity).** Let $(L,\chi,c)$ be a character label. For $y\in G_1$ and any root $z\in E$ of the characteristic polynomial of $y$,

$$
(-1)^{1-1}\sum_{i=0}^{0}\theta_L(1,\operatorname{emb}(c),z^{p^i})
=
D_\chi(y).
$$

For $1\times 1$ matrices, the characteristic polynomial of $y$ is $X-y_{00}$, so $z=\operatorname{emb}(y_{00})$. Choose $\omega\in k^\times$ with $\operatorname{emb}(\omega)=\gamma_1$. Since $\omega$ generates $k^\times$, write $\det y=\omega^m$. Then

$$
z=\operatorname{emb}(\omega^m)=\gamma_1^m.
$$

By the character-label condition, $\chi(\omega)=\tau_L(\operatorname{emb}(c))$. Moreover, since $c\in k^\times$, we have $c^{p-1}=1$ and thus $\operatorname{emb}(c)^{p-1}=1$, so $\theta_L(1,\operatorname{emb}(c),\gamma_1^m)=\tau_L(\operatorname{emb}(c))^m$ regardless of the chosen witness for $z=\gamma_1^m$. Therefore

$$
D_\chi(y)=\chi(\omega^m)=\tau_L(\operatorname{emb}(c))^m
=
\theta_L(1,\operatorname{emb}(c),z).
$$

The sign and the sum over $i=0$ are trivial.

For a polynomial $P\in k[X]$, let $\operatorname{roots}(P)$ be the multiset of roots of $P$ in $E$. We say that $P$ is a prime label polynomial of degree $d$ if $P$ is monic, irreducible over $k$, of degree $d$, and satisfies $P(0)\ne0$. For $0<a<d$ and a function $\tau:G_d\to\mathbb C$, the parabolic restriction $\operatorname{res}_{a,d-a}(\tau):G_a\times G_{d-a}\to\mathbb C$ is defined by

$$
\operatorname{res}_{a,d-a}(\tau)(h_1,h_2)
=
\frac{1}{p^{a(d-a)}}\sum_{x\in G_d}\tau(x),
$$

where the sum runs over all block upper-triangular matrices $x\in G_d$ of type $(a,d-a)$ with upper-left $a\times a$ block $h_1$ and lower-right $(d-a)\times(d-a)$ block $h_2$. A function $\tau:G_d\to\mathbb C$ is called cuspidal if $d>0$, $\tau$ is an irreducible character of $G_d$, and $\operatorname{res}_{a,d-a}(\tau)(1,1)=0$ for every $0<a<d$. Finally, $\tau:G_d\to\mathbb C$ is called $L$-cuspidal of type $P$ if $P$ is a prime label polynomial of degree $d$, $\tau$ is cuspidal, and for every root $x\in\operatorname{roots}(P)$, every $y\in G_d$ with irreducible characteristic polynomial, and every root $z\in\operatorname{roots}(\operatorname{charpoly}(y))$, one has

$$
\tau(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_L(d,x,z^{p^i}).
$$

<!-- lean: GlobalTheory.GLp.Model.isCuspOf_iff -->
**Theorem (cuspidal character of type $X-c$).** Let $(L,\chi,c)$ be a character label. For any function $\tau:G_1\to\mathbb C$, $\tau$ is $L$-cuspidal of type $X-c$ if and only if

$$
\tau=D_\chi.
$$

For $d=1$, the prime-label condition for $X-c$ is exactly $c\ne0$, which holds by the character-label hypothesis, and the cuspidality condition is automatic. If $\tau$ is $L$-cuspidal, the defining formula with $d=1$ and the theta identity give $\tau(y)=D_\chi(y)$ for every $y$. Conversely, $D_\chi$ satisfies the same formula by the theta identity, and it is irreducible and cuspidal in degree $1$.

## 5. Idempotents and the labeling property

For a finite group $G$ and a class function $\alpha:G\to\mathbb C$, define the central idempotent

$$
Z(\alpha)=\sum_{s\in G}[s]\,\frac{\alpha(1)}{|G|}\alpha(s^{-1})
\in \mathbb C[G].
$$

For $a,b,n\ge0$ and an $n\times n$ matrix $A$ over $k$, let $\operatorname{TL}_a(A)\in M_a(k)$ be its upper-left $a\times a$ block and let $\operatorname{BR}_{a,b}(A)\in M_b(k)$ be its $b\times b$ block starting at offset $(a,a)$ (both zero-padded via $\operatorname{entN}$ when indices exceed $n$), and for $B\in M_m(k)$ let $\operatorname{toG}(B)\in G_m$ be $B$ if $B$ is invertible and $1$ otherwise. For functions $\alpha:G_a\to\mathbb C$, $\beta:G_b\to\mathbb C$, the Harish-Chandra induction $\operatorname{hc}_{a,b}^{(n)}(\alpha,\beta):G_n\to\mathbb C$ is the normalized parabolic average $|\mathcal P_{a,n}|^{-1}\sum_{w\in G_n, w^{-1}xw\in\mathcal P_{a,n}}\alpha(\operatorname{toG}(\operatorname{TL}_a(w^{-1}xw)))\beta(\operatorname{toG}(\operatorname{BR}_{a,b}(w^{-1}xw)))$, where $\mathcal P_{a,n}=\{g\in G_n : g_{ij}=0\text{ whenever }j<a\le i\}$ is the upper block-triangular subgroup for $(a,n-a)$; for a list $(\sigma_1,\dots,\sigma_m)$ of functions on $G_{d_1},\dots,G_{d_m}$, the iterated Harish-Chandra induction $\operatorname{hcL}^{(n)}(\sigma_1,\dots,\sigma_m):G_n\to\mathbb C$ is defined recursively by $\operatorname{hcL}^{(n)}(\varnothing)=1$ and $\operatorname{hcL}^{(n)}(\sigma_1,\sigma_2,\dots,\sigma_m)=\operatorname{hc}_{d_1,e}^{(n)}\bigl(\sigma_1,\operatorname{hcL}^{(e)}(\sigma_2,\dots,\sigma_m)\bigr)$ with $e=\sum_{j\ge2}d_j$. For a label datum $L$, an integer $n$, and a polynomial $f\in k[X]$, we say that a function $\alpha:G_n\to\mathbb C$ satisfies the label condition for $L$ and $f$ if there exists a finite list of pairs $(P_j,\sigma_j)$ ($1\le j\le m$) such that each $\sigma_j:G_{d_j}\to\mathbb C$ is $L$-cuspidal of type $P_j$, $\sum_j d_j=n$, $f=\prod_j P_j$, and $\langle \alpha,\operatorname{hcL}^{(n)}(\sigma_1,\dots,\sigma_m)\rangle\ne0$. Define

$$
e_L(n,f)=\sum_{\alpha} Z(\alpha),
$$

where the sum runs over irreducible characters $\alpha:G_n\to\mathbb C$ satisfying the label condition for $L$ and $f$. For a representation $\pi$ of $\operatorname{GL}_n(K)$ on $V$, we say that $(L,\pi,f)$ has the labeling property if there exists $v\in V^{\Gamma(1)}$ such that

$$
e_L(n,f)\cdot_\pi v\ne0,
$$

where the action of $e=\sum_x c_x[x]$ is given by

$$
e\cdot_\pi v=\sum_x c_x\,\pi(S_n(x))v.
$$

<!-- lean: GlobalTheory.GLp.Model.eSerC_one -->
**Theorem (the labeling idempotent in degree one).** If $(L,\chi,c)$ is a character label, then

$$
e_L(1,X-c)=Z(D_\chi).
$$

The set of irreducible characters of $G_1$ labeled by $X-c$ is exactly $\{D_\chi\}$. Indeed, if an irreducible character $\alpha$ is labeled by $X-c$ via a list of pairs $(P_j,\sigma_j)$ of degrees $d_j>0$ summing to $1$, then the list has length $1$ with $d_1=1$ and $P_1=X-c$, so $\sigma_1$ is $L$-cuspidal of type $X-c$ and hence $\sigma_1=D_\chi$ by the previous theorem; the iterated Harish-Chandra induction of the single class function $D_\chi$ is $D_\chi$ itself, so $\langle\alpha,D_\chi\rangle\ne0$ forces $\alpha=D_\chi$ by orthogonality of irreducible characters. Conversely, $D_\chi$ is irreducible and is labeled by $X-c$ via the singleton list $[(X-c,D_\chi)]$, since $\langle D_\chi,D_\chi\rangle=1\ne0$. Hence the defining sum for $e_L(1,X-c)$ collapses to the single term $Z(D_\chi)$.

<!-- lean: GlobalTheory.GLp.Model.hasLab_tame -->
**Theorem (labeling by tame determinant representations).** Let $(L,\chi,c)$ be a character label. For any character $\chi':k^\times\to\mathbb C^\times$, the representation $\rho_{1,T_{\chi'}}$ has the labeling property for $L$ and $X-c$ if and only if

$$
\chi'=\chi.
$$

By the previous theorem, $e_L(1,X-c)=Z(D_\chi)$. Acting on $\rho_{1,T_{\chi'}}$, the element $Z(D_\chi)$ acts on $v\in\mathbb C$ by

$$
\langle D_{\chi'},D_\chi\rangle\,v.
$$

Since every vector is fixed by the principal congruence subgroup for these determinant representations, the labeling property is equivalent to the inner product being nonzero. By orthogonality of irreducible characters, this happens exactly when $D_{\chi'}=D_\chi$, i.e. when $\chi'=\chi$.

<!-- lean: GlobalTheory.GLp.Model.hasLab_monic -->
**Theorem (monicity and degree of labeled polynomials).** If $(L,\pi,f)$ has the labeling property for a representation $\pi$ of $\operatorname{GL}_n(K)$, then

$$
f\text{ is monic},\qquad \deg f=n,\qquad f(0)\ne0.
$$

Indeed, in the label formalism, if any of these three conditions fails, then $e_L(n,f)=0$. Then the action on every fixed vector is zero, contradicting the labeling property.

<!-- lean: GlobalTheory.GLp.Model.isCharLab_unique -->
**Theorem (uniqueness of the label constant).** If $(L,\chi,c)$ and $(L,\chi,c')$ are both character labels, then $c=c'$. Choose $\omega\in k^\times$ with $\operatorname{emb}(\omega)=\gamma_1$. Both label conditions give

$$
\chi(\omega)=\tau_L(\operatorname{emb}(c))
\quad\text{and}\quad
\chi(\omega)=\tau_L(\operatorname{emb}(c')).
$$

Since $c,c'\ne0$, injectivity of $\tau_L$ on nonzero elements and injectivity of the embedding $k\to E$ imply $c=c'$.

<!-- lean: GlobalTheory.GLp.Model.isCharLab_exists -->
**Theorem (existence of the label constant).** For every label datum $L$ and every character $\chi:k^\times\to\mathbb C^\times$, there exists $c\in k$ such that $(L,\chi,c)$ is a character label. Let $\omega\in k^\times$ satisfy $\operatorname{emb}(\omega)=\gamma_1$ and $\operatorname{ord}(\omega)=p-1$. The map

$$
U(s)=\tau_L(\operatorname{emb}(s))
$$

is an injective character of $k^\times$, and $U(\omega)$ is a primitive $(p-1)$-st root of unity. Since $\chi(\omega)$ is also a $(p-1)$-st root of unity, there is $m$ with $\chi(\omega)=U(\omega)^m$. Set $c=\omega^m$. Then $c\ne0$, and for any $s\in k^\times$ with $\operatorname{emb}(s)=\gamma_1$, injectivity gives $s=\omega$, hence

$$
\chi(s)=\chi(\omega)=U(\omega)^m=\tau_L(\operatorname{emb}(c)).
$$

Thus $(L,\chi,c)$ is a character label.

<!-- lean: GlobalTheory.GLp.Model.hasLab_inhabited -->
**Theorem (existence of labeled representations).** Let $L_0$ be the canonical label datum (constructed by lifting roots of unity from $E$ to algebraic integers in $\mathbb C$ via a reduction homomorphism $\mathcal O_{\mathbb C}\to E$, where $\mathcal O_{\mathbb C}$ is the ring of algebraic integers in $\mathbb C$). For every character $\chi:k^\times\to\mathbb C^\times$, there exists a polynomial $f\in k[X]$ such that $\rho_{1,T_\chi}$ has the labeling property for $L_0$ and $f$. By the existence theorem, choose $c$ with $(L_0,\chi,c)$ a character label, and take $f=X-c$. The labeling theorem for tame determinant representations then gives the claim.

## 6. Formal compatibility lemmas

The following compatibility statements are used to make the constructions well behaved with respect to equality.

- If two finite-dimensional complex representations are equal as representation maps, then the corresponding finite-dimensional representation objects are equal.
- For $p$-adic integers, if two elements of norm $1$ are equal, then the $p$-adic units constructed from them are equal.
- Block-diagonal formation respects equality of the two blocks: if $x=x'$ and $y=y'$, then

$$
\mathrm{blk}(a,b,n,x,y)=\mathrm{blk}(a,b,n,x',y').
$$

These are immediate from the definitions.
