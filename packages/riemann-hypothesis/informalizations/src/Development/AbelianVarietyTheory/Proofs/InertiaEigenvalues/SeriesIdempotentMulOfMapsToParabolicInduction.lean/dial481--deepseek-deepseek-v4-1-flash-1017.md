---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesIdempotentMulOfMapsToParabolicInduction.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is a factorization theorem for the idempotent projectors of a Serre system: if an irreducible $p$-adic representation $\pi$ maps, in a suitable parabolic sense, to a tensor product of two representations $\sigma$ and $\rho$, then every Serre polynomial for $\pi$ factors as a product of a Serre polynomial for $\sigma$ and a Serre polynomial for $\rho$. The central technical device is a normalized averaging idempotent over the unipotent radical of a maximal parabolic subgroup; the proof shows that this average kills mixed terms except when the polynomial labels multiply correctly.

Let $p$ be prime and let $\mathbb F=\mathbb Z/p\mathbb Z$. For $m\ge 0$, write

$$
G_m=\operatorname{GL}(m,\mathbb F),\qquad
M_{r,s}=\operatorname{Mat}_{r\times s}(\mathbb F).
$$

For a block decomposition of $\{1,\dots,n\}$ as $a$ indices followed by $b$ indices, with $n=a+b$, and for $x\in G_a$, $B\in M_{a,b}$, $y\in G_b$, write

$$
\operatorname{par}_{a,b}(x,B,y)=
\begin{pmatrix}
x & B\\
0 & y
\end{pmatrix}.
$$

More generally, if $\tau:\operatorname{Fin}(k)\sqcup\operatorname{Fin}(l)\to\operatorname{Fin}(n)$ is a reindexing, write $\operatorname{par}_{\tau}(x,B,y)$ for the corresponding reindexed block matrix. We denote by $[h]$ the basis element of the complex group algebra $\mathbb C[G_n]$ corresponding to $h\in G_n$. Define the normalized unipotent average

$$
U_{k,l}^{n,\tau}
=
p^{-kl}\sum_{B\in M_{k,l}}[\operatorname{par}_{\tau}(1,B,1)]
\in \mathbb C[G_n],
$$

and write $U_{a,b}=U_{a,b}^{a+b,\tau_0}$ for the canonical ordering $\tau_0:\operatorname{Fin}(a)\sqcup\operatorname{Fin}(b)\to\operatorname{Fin}(a+b)$.

A Serre system for $\mathbb F$ is a family of group-algebra elements $E_n(f)\in \mathbb C[G_n]$, indexed by $n\ge0$ and $f\in\mathbb F[X]$, satisfying the following properties: each $E_n(f)$ is an idempotent; every $E_n(f)$ is central in $\mathbb C[G_n]$; distinct labels are orthogonal, so $E_n(f)E_n(f')=0$ when $f\ne f'$; for every $n$ there is a finite set of polynomials whose $E_n$-idempotents sum to $1$; and the usual label condition holds: if $E_n(f)\ne0$, then $f$ is monic, has degree $n$, and has nonzero constant coefficient. There is also a multiplication axiom: for $n=a+b$, any representation $\rho$ of $G_n$, and any vector $v$ fixed by all parabolic matrices whose lower-left $b\times a$ block vanishes and whose two diagonal blocks are identity, if $\sum_{x\in G_a} E_a(f_1)_x\,\rho(\operatorname{blk}_{a,b}(x,1))v=v$ and $\sum_{y\in G_b} E_b(f_2)_y\,\rho(\operatorname{blk}_{a,b}(1,y))v=v$, then $\rho(E_n(f_1f_2))v=v$.

For $m\ge0$, let $H_m=\operatorname{GL}(m,\mathbb Q_p)$, let $\operatorname{inc}_m:\operatorname{GL}(m,\mathbb Z_p)\to H_m$ be the natural inclusion, let $\operatorname{red}_m:\operatorname{GL}(m,\mathbb Z_p)\to G_m$ be reduction modulo $p$, and let

$$
K_m=\ker(\operatorname{red}_m)
$$

be the principal congruence subgroup. For a complex representation $\pi$ of $H_m$ on a complex vector space, denote by $V^{K_m}$ the subspace fixed by $K_m$. If $g\in G_m$ and $v\in V^{K_m}$, choose an integral lift $\widetilde g\in\operatorname{GL}(m,\mathbb Z_p)$; the formula $\pi_K(g)v=\pi(\widetilde g)v$ is independent of the lift and defines an action of $G_m$ on $V^{K_m}$, extended linearly to $\mathbb C[G_m]$. We say that a polynomial $f$ is a Serre polynomial for $\pi$ if there exists $v\in V^{K_m}$ such that $\pi_K(E_m(f))v\ne0$.

Finally, a representation is irreducible if it is nontrivial and has no invariant subspaces other than $0$ and the whole space. An unramified character of $\mathbb Q_p^\times$ is a multiplicative character trivial on $\mathbb Z_p^\times$. For representations $\pi,\sigma,\rho$ of $H_{a+b},H_a,H_b$, respectively, the product-mapping condition means that $n=a+b$ and there exist unramified characters $\nu_1,\nu_2$, a nonzero complex linear map

$$
\Lambda:V\to W\otimes W',
$$

and the identity

$$
\Lambda(\pi(h)v)
=
\bigl(\nu_1(\det x)\nu_2(\det y)\bigr)
(\sigma(x)\otimes\rho(y))(\Lambda v)
$$

for every $h\in H_{a+b}$ whose lower-left $b\times a$ block is zero and whose diagonal blocks are $x\in H_a$ and $y\in H_b$, and every $v\in V$.

<!-- lean: GlobalTheory.SerSys.Prod.blk_eq_par -->
**Lemma 1 (Block diagonal matrices are parabolic blocks).** For $x\in G_a$ and $y\in G_b$, the block-diagonal matrix with $x$ in the first block and $y$ in the second block is exactly the parabolic block matrix with zero off-diagonal block:

$$
\operatorname{blk}_{a,b}(x,y)=\operatorname{par}_{a,b}(x,0,y).
$$

*Proof.* Under the canonical ordering of the first $a$ and then the last $b$ indices, both sides have $x$ in the upper-left block, $y$ in the lower-right block, and zero in the lower-left and upper-right blocks. Comparing entries proves the identity.

<!-- lean: GlobalTheory.SerSys.Prod.exists_eq_par -->
**Lemma 2 (Recovering a unipotent parabolic element).** Let $u\in G_{a+b}$. Suppose that the lower-left $b\times a$ block of $u$ is zero, that its upper-left $a\times a$ block is the identity matrix, and that its lower-right $b\times b$ block is the identity matrix. Then there exists $B\in M_{a,b}$ such that

$$
u=\operatorname{par}_{a,b}(1,B,1).
$$

*Proof.* Define $B$ to be the upper-right $a\times b$ block of $u$. The hypotheses say precisely that the four blocks of $u$ are

$$
\begin{pmatrix}
1 & B\\
0 & 1
\end{pmatrix}.
$$

The parabolic matrix $\operatorname{par}_{a,b}(1,B,1)$ has the same four blocks, hence is equal to $u$.

<!-- lean: GlobalTheory.SerSys.Prod.single_mul_eN -->
**Lemma 3 (Unipotent invariance of the normalized average).** Let $\tau:\operatorname{Fin}(a)\sqcup\operatorname{Fin}(b)\to\operatorname{Fin}(n)$ be a reindexing, and let $B\in M_{a,b}$. In the group algebra $\mathbb C[G_n]$,

$$
[\operatorname{par}_{\tau}(1,B,1)]\,U_{a,b}^{n,\tau}=U_{a,b}^{n,\tau}.
$$

*Proof.* Write $U=U_{a,b}^{n,\tau}=p^{-ab}\sum_C[\operatorname{par}_{\tau}(1,C,1)]$. Since

$$
\operatorname{par}_{\tau}(1,B,1)\operatorname{par}_{\tau}(1,C,1)
=
\operatorname{par}_{\tau}(1,B+C,1),
$$

multiplying gives

$$
[\operatorname{par}_{\tau}(1,B,1)]U
=
p^{-ab}\sum_C[\operatorname{par}_{\tau}(1,B+C,1)].
$$

As $C$ runs over the finite additive group $M_{a,b}$, so does $B+C$. Hence the sum is again $U$.

<!-- lean: GlobalTheory.SerSys.Prod.vanish -->
**Lemma 4 (Vanishing of the mixed projector).** Let $\mathcal S$ be a Serre system for $\mathbb F$, let $\rho$ be a complex representation of $G_{a+b}$ on a complex vector space $U$, and let $F,f_1,f_2\in\mathbb F[X]$ with $F\ne f_1f_2$. For every $u\in U$,

$$
\rho\!\left(
U_{a,b}\,\iota_A(E_a(f_1))\,\iota_B(E_b(f_2))\,E_{a+b}(F)
\right)u=0,
$$

where $\iota_A:G_a\to G_{a+b}$ and $\iota_B:G_b\to G_{a+b}$ are the block embeddings $x\mapsto \operatorname{par}_{a,b}(x,0,1)$ and $y\mapsto \operatorname{par}_{a,b}(1,0,y)$, extended linearly to algebra homomorphisms $\mathbb C[G_a]\to\mathbb C[G_{a+b}]$ and $\mathbb C[G_b]\to\mathbb C[G_{a+b}]$.

*Proof.* Put

$$
N=U_{a,b},\qquad X=\iota_A(E_a(f_1)),\qquad
Y=\iota_B(E_b(f_2)),\qquad Q=E_{a+b}(F),
$$

and let

$$
v=\rho(NXYQ)u.
$$

We will prove $v=0$.

The average $N$ commutes with $X$ and $Y$. Indeed, by linearity it suffices to check that $N$ commutes with the group-algebra basis elements $[\iota_A(x)]$ ($x\in G_a$) and $[\iota_B(y)]$ ($y\in G_b$). Since

$$
\iota_A(x)\operatorname{par}_{a,b}(1,C,1)\iota_A(x)^{-1}=\operatorname{par}_{a,b}(1,xC,1),
\qquad
\iota_B(y)\operatorname{par}_{a,b}(1,C,1)\iota_B(y)^{-1}=\operatorname{par}_{a,b}(1,Cy^{-1},1),
$$

conjugation by $\iota_A(x)$ (resp. $\iota_B(y)$) acts on $C$ by left multiplication $C\mapsto xC$ (resp. right multiplication $C\mapsto Cy^{-1}$), which permutes $M_{a,b}$ and leaves the sum $N$ unchanged. Also $X$ and $Y$ commute, because they are block-diagonal embeddings with disjoint blocks. Since $E_a(f_1)$ and $E_b(f_2)$ are idempotent, $X^2=X$ and $Y^2=Y$. Therefore

$$
\rho(X)v
=
\rho(XNXYQ)u
=
\rho(NX^2YQ)u
=
\rho(NXYQ)u
=
v,
$$

and similarly $\rho(Y)v=v$.

Next, let $w\in G_{a+b}$ be any element whose lower-left block is zero and whose two diagonal blocks are identity. By Lemma 2, $w=\operatorname{par}_{a,b}(1,C,1)$ for some $C$. Lemma 3 gives $[w]N=N$, hence

$$
\rho(w)v
=
\rho([w]NXYQ)u
=
\rho(NXYQ)u
=
v.
$$

Thus $v$ is fixed by all such unipotent parabolic elements.

Using $\rho(X)v=v$, we obtain

$$
v=\rho(X)v
=
\sum_{x\in G_a} c_x\,\rho(\operatorname{blk}_{a,b}(x,1))v,
$$

where $c_x$ are the coefficients of $E_a(f_1)$, and we used Lemma 1 to identify $\iota_A(x)$ with the block-diagonal matrix $(x,1)$. Similarly,

$$
v=\sum_{y\in G_b} d_y\,\rho(\operatorname{blk}_{a,b}(1,y))v,
$$

where $d_y$ are the coefficients of $E_b(f_2)$. The multiplication axiom of the Serre system now applies to the representation $\rho$, the vector $v$, and the labels $f_1,f_2$, giving

$$
\rho(E_{a+b}(f_1f_2))v=v.
$$

On the other hand, because $Q=E_{a+b}(F)$ is central and the labels $F$ and $f_1f_2$ are distinct, the orthogonality axiom gives $E_{a+b}(f_1f_2)E_{a+b}(F)=0$. Since $v=\rho(NXYQ)u$, we may rearrange the central idempotents to obtain

$$
\rho(E_{a+b}(f_1f_2))v=0.
$$

Hence $v=0$, as claimed.

<!-- lean: GlobalTheory.SerSys.Prod.has_of_eqv -->
**Lemma 5 (Transfer of Serre polynomials through equivariant maps).** Let $\mathcal S$ be a Serre system. Let $\pi$ be a complex representation of $H_n$ on $V$, let $\sigma$ be a complex representation of $H_a$ on $W$, and let $i:G_a\to G_n$ be a group homomorphism. Let

$$
T:V^{K_n}\to W
$$

be complex linear and suppose that for every $r\in\operatorname{GL}(a,\mathbb Z_p)$ and every $u\in V^{K_n}$,

$$
T\bigl(\pi_K(i(\operatorname{red}_a r))u\bigr)
=
\sigma(\operatorname{inc}_a r)(Tu).
$$

If $f\in\mathbb F[X]$ and $u\in V^{K_n}$ satisfy

$$
T\bigl(\pi_K(i(E_a(f)))u\bigr)\ne0,
$$

then $f$ is a Serre polynomial for $\sigma$.

*Proof.* Let $E=i(E_a(f))$ be the image of $E_a(f)$ under the algebra homomorphism induced by $i$, and set

$$
w_0=T(\pi_K(E)u).
$$

By hypothesis, $w_0\ne0$. We first show that $w_0$ is fixed by $K_a$. If $k\in K_a$, viewed as an element of $\operatorname{GL}(a,\mathbb Z_p)$, then $\operatorname{red}_a k=1$. Applying the equivariance hypothesis to the vector $\pi_K(E)u$ gives

$$
\sigma(k)w_0
=
T(\pi_K(i(1))\pi_K(E)u)
=
T(\pi_K(E)u)
=
w_0.
$$

Thus $w_0\in W^{K_a}$.

Now choose a lift $\ell(y)\in\operatorname{GL}(a,\mathbb Z_p)$ of each $y\in G_a$. Because $w_0$ is fixed by $K_a$, the action $\sigma_K(y)w_0$ is independent of the chosen lift. The equivariance hypothesis gives

$$
\sigma(\ell(y))w_0
=
T(\pi_K(i(y)E)u).
$$

Writing $E_a(f)=\sum_y c_y[y]$, we obtain

$$
\sigma_K(E_a(f))w_0
=
\sum_y c_y\,\sigma(\ell(y))w_0
=
T\bigl(\pi_K(E^2)u\bigr).
$$

Since $E_a(f)$ is idempotent and $E$ is its image under an algebra homomorphism, $E^2=E$. Therefore

$$
\sigma_K(E_a(f))w_0
=
T(\pi_K(E)u)
=
w_0
\ne0.
$$

Thus $w_0$ is a $K_a$-fixed vector on which $E_a(f)$ acts nontrivially, so $f$ is a Serre polynomial for $\sigma$.

<!-- lean: GlobalTheory.SerSys.Prod.series_of_mapsToProd -->
**Theorem 6 (Factorization of Serre polynomials under a product-mapping condition).** Let $\mathcal S$ be a Serre system for $\mathbb F$. Let $\pi$ be an irreducible complex representation of $H_n$ on $V$, let $\sigma$ be a complex representation of $H_a$ on $W$, and let $\rho$ be a complex representation of $H_b$ on $W'$. Assume the product-mapping condition for $\pi,\sigma,\rho$. If $F\in\mathbb F[X]$ is a Serre polynomial for $\pi$, then there exist $f,f'\in\mathbb F[X]$ such that

$$
f \text{ is a Serre polynomial for } \sigma,\qquad
f' \text{ is a Serre polynomial for } \rho,
$$

and

$$
F=ff'.
$$

*Proof.* Since $F$ is a Serre polynomial for $\pi$, choose $v\in V^{K_n}$ with

$$
\pi_K(E_n(F))v\ne0.
$$

Set

$$
v_0=\pi_K(E_n(F))v.
$$

Then $v_0\ne0$, and the idempotence of $E_n(F)$ gives

$$
\pi_K(E_n(F))v_0=v_0.
$$

The product-mapping condition gives $n=a+b$, unramified characters $\nu_1,\nu_2$, and a nonzero linear map

$$
\Lambda:V\to W\otimes W'
$$

satisfying the parabolic intertwining formula.

We first claim that there exists $k\in\operatorname{GL}(n,\mathbb Z_p)$ such that

$$
\Lambda(\pi(\operatorname{inc}_n k)v_0)\ne0.
$$

Suppose not. Let

$$
\mathcal Z=\{\,w\in V:\ \Lambda(\pi(h)w)=0\ \text{for all }h\in H_n\,\}.
$$

This is a $\pi$-invariant subspace. We show $v_0\in\mathcal Z$. For any $h\in H_n$, use the standard upper-triangular decomposition

$$
h=h_0\,k,
$$

with $h_0$ upper triangular in $H_n$ and $k\in\operatorname{GL}(n,\mathbb Z_p)$. Write the two diagonal blocks of $h_0$ as $x\in H_a$ and $y\in H_b$. The parabolic intertwining formula gives

$$
\Lambda(\pi(h)v_0)
=
\nu_1(\det x)\nu_2(\det y)\,
(\sigma(x)\otimes\rho(y))\,
\Lambda(\pi(\operatorname{inc}_n k)v_0).
$$

By the supposition, the last factor is zero, so $\Lambda(\pi(h)v_0)=0$. Thus $v_0\in\mathcal Z$. Since $v_0\ne0$, the invariant subspace $\mathcal Z$ is nonzero. By irreducibility of $\pi$, $\mathcal Z=V$. Taking $h=1$ in the definition of $\mathcal Z$ then gives $\Lambda=0$, contradicting the product-mapping condition. This proves the claim.

Choose such $k$, and set

$$
u_1=\pi(\operatorname{inc}_n k)v_0.
$$

Then $u_1\in V^{K_n}$ and $\Lambda(u_1)\ne0$. Moreover, centrality of $E_n(F)$ gives

$$
\pi_K(E_n(F))u_1=u_1.
$$

Let

$$
T_0:V^{K_n}\to W\otimes W'
$$

be the restriction of $\Lambda$ to $V^{K_n}$. Then $T_0(u_1)\ne0$.

For every $C\in M_{a,b}$, the parabolic matrix $\operatorname{par}_{a,b}(1,C,1)$ is the reduction of an integral parabolic matrix whose diagonal blocks are identity. The product-mapping formula and the fact that $\nu_1,\nu_2$ are unramified give

$$
T_0\bigl(\pi_K(\operatorname{par}_{a,b}(1,C,1))w\bigr)=T_0(w)
$$

for all $w\in V^{K_n}$. Averaging over all $C$, we get

$$
T_0(\pi_K(U_{a,b})w)=T_0(w).
$$

Similarly, for $x\in G_a$ and an integral lift $\widetilde x$, the product-mapping formula gives

$$
T_0\bigl(\pi_K(\iota_A(x))w\bigr)
=
(\sigma(\operatorname{inc}_a\widetilde x)\otimes \operatorname{id})(T_0(w)),
$$

because $\nu_1$ is trivial on the units. The analogous formula holds for $\iota_B$ and $\rho$.

Assume for contradiction that no factorization $F=ff'$ exists with $f$ a Serre polynomial for $\sigma$ and $f'$ a Serre polynomial for $\rho$. By the sum axiom of the Serre system, choose finite sets $\mathcal F_a,\mathcal F_b$ with

$$
\sum_{f_1\in\mathcal F_a}E_a(f_1)=1,\qquad
\sum_{f_2\in\mathcal F_b}E_b(f_2)=1.
$$

Applying the embeddings $\iota_A,\iota_B$ and multiplying by $U_{a,b}$ and $E_n(F)$, we obtain

$$
U_{a,b}E_n(F)
=
\sum_{f_1\in\mathcal F_a}\sum_{f_2\in\mathcal F_b}
U_{a,b}\,\iota_A(E_a(f_1))\,\iota_B(E_b(f_2))\,E_n(F).
$$

Applying this identity to $u_1$, and using $E_n(F)u_1=u_1$ and the invariance of $T_0$ under $U_{a,b}$, we get

$$
T_0(u_1)
=
\sum_{f_1\in\mathcal F_a}\sum_{f_2\in\mathcal F_b}
T_0\!\left(
U_{a,b}\,\iota_A(E_a(f_1))\,\iota_B(E_b(f_2))\,u_1
\right).
$$

Fix $f_1,f_2$. If $F\ne f_1f_2$, Lemma 4 gives

$$
U_{a,b}\,\iota_A(E_a(f_1))\,\iota_B(E_b(f_2))\,E_n(F)u_1=0,
$$

so the corresponding summand is zero.

Now suppose $F=f_1f_2$. By invariance of $T_0$ under $U_{a,b}$, the summand equals $T_0(\pi_K(\iota_A(E_a(f_1))\,\iota_B(E_b(f_2)))u_1)$. If it were nonzero, then, because nonzero tensors admit nonzero contractions, we could choose a linear map

$$
\Phi:W\otimes W'\to W
$$

with $\Phi((A\otimes\operatorname{id})(y))=A(\Phi(y))$ for all $A\in\operatorname{End}(W)$ and all $y$, and with

$$
\Phi\!\left(
T_0\!\left(
\pi_K\bigl(\iota_A(E_a(f_1))\,\iota_B(E_b(f_2))\bigr)u_1
\right)
\right)\ne0.
$$

Using the equivariance properties above, the map $\Phi\circ T_0$ satisfies the hypothesis of Lemma 5 for the embedding $\iota_A$. Taking $u=\pi_K(\iota_B(E_b(f_2)))u_1$, Lemma 5 shows that $f_1$ is a Serre polynomial for $\sigma$. Similarly, since $\iota_A(E_a(f_1))$ and $\iota_B(E_b(f_2))$ commute, using a contraction

$$
\Psi:W\otimes W'\to W'
$$

equivariant for the second tensor factor with $u=\pi_K(\iota_A(E_a(f_1)))u_1$, Lemma 5 shows that $f_2$ is a Serre polynomial for $\rho$. Since $F=f_1f_2$, this contradicts the assumption that no such factorization exists. Therefore the summand is zero in this case as well.

All summands are zero, so $T_0(u_1)=0$, contradicting $T_0(u_1)\ne0$. Hence the assumption was false, and there exist $f,f'$ with $F=ff'$, with $f$ a Serre polynomial for $\sigma$ and $f'$ a Serre polynomial for $\rho$.
