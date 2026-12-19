---
module: "src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/MemChainVecsDet.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $p$. Let $\mathbb{Q}_p$ be the field of $p$-adic numbers, $\mathbb{Z}_p$ its ring of integers, and $\mathbb{F}_p=\mathbb{Z}_p/p\mathbb{Z}_p$ the residue field. For $n\ge 0$, write $\mathrm{GL}_n(\mathbb{Q}_p)$, $\mathrm{GL}_n(\mathbb{Z}_p)$, and $\mathrm{GL}_n(\mathbb{F}_p)$ for the corresponding general linear groups. Let

$$
\operatorname{red}_n:\mathrm{GL}_n(\mathbb{Z}_p)\longrightarrow \mathrm{GL}_n(\mathbb{F}_p)
$$

be entrywise reduction modulo $p$, and let

$$
\iota_n:\mathrm{GL}_n(\mathbb{Z}_p)\hookrightarrow \mathrm{GL}_n(\mathbb{Q}_p)
$$

be the natural inclusion. For $X\in \mathrm{GL}_n(\mathbb{Q}_p)$, let $\det X\in \mathbb{Q}_p^\times$ denote its determinant.

A complex representation of $\mathrm{GL}_n(\mathbb{Q}_p)$ is a group action on a complex vector space. Such a representation is irreducible if the underlying vector space is nonzero and the only invariant complex subspaces are $0$ and the whole space.

<!-- lean: GlobalTheory.GLp.Supp.GLRep -->
A representation datum is a pair $(n,\pi)$, where $n\ge 0$ and $\pi$ is a complex representation of $\mathrm{GL}_n(\mathbb{Q}_p)$ on some complex vector space.

<!-- lean: GlobalTheory.GLp.Supp.IsUnram -->
A character $\nu:\mathbb{Q}_p^\times\to \mathbb{C}^\times$ is called unramified if

$$
\nu(u)=1
$$

for every unit $u\in \mathbb{Z}_p^\times\subset \mathbb{Q}_p^\times$.

<!-- lean: GlobalTheory.GLp.Supp.MapsToProd -->
Let $n,a,b\ge 0$, let $V,W,W'$ be complex vector spaces, and let $\pi,\sigma,\rho$ be complex representations of $\mathrm{GL}_n(\mathbb{Q}_p)$, $\mathrm{GL}_a(\mathbb{Q}_p)$, and $\mathrm{GL}_b(\mathbb{Q}_p)$ on $V,W,W'$, respectively. Define the parabolic tensor relation $\mathcal{P}(\pi,\sigma,\rho)$ to hold if $n=a+b$ and there exist unramified characters $\nu_1,\nu_2:\mathbb{Q}_p^\times\to\mathbb{C}^\times$ and a nonzero complex-linear map

$$
\Lambda:V\longrightarrow W\otimes_{\mathbb{C}} W'
$$

such that for every block upper triangular matrix $H\in \mathrm{GL}_n(\mathbb{Q}_p)$ whose lower-left block with respect to the cut $a$ is zero, with diagonal blocks $X\in \mathrm{GL}_a(\mathbb{Q}_p)$ and $Y\in \mathrm{GL}_b(\mathbb{Q}_p)$, and every $v\in V$,

$$
\Lambda(\pi(H)v)
=
\bigl(\nu_1(\det X)\nu_2(\det Y)\bigr)\,
\bigl((\sigma(X)\otimes \rho(Y))(\Lambda v)\bigr).
$$

Here the scalar $\nu_1(\det X)\nu_2(\det Y)\in \mathbb{C}^\times$ acts on the tensor product through its image in $\mathbb{C}$.

<!-- lean: GlobalTheory.GLp.Supp.InInd -->
For a finite list $L$ of representation data, define the inductive chain relation $\mathcal{I}(\pi,L)$ as follows.

- The relation $\mathcal{I}(\pi,\varnothing)$ holds if the matrix size of $\pi$ is $0$ and the representation $\pi$ is irreducible.
- If $\pi,\sigma,\rho$ are representation data and $L$ is a list of representation data, then $\mathcal{I}(\pi,L')$ holds, where $L'$ is obtained by placing $\rho$ at the front of $L$, provided that $\pi$ and $\rho$ are irreducible, $\mathcal{I}(\sigma,L)$ holds, and $\mathcal{P}(\pi,\sigma,\rho)$ holds.

The relation is generated only by these two constructions.

Let $\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times$ be a character of the residue field units. For $u\in\mathbb{Q}_p^\times$, write $u=p^k u_0$ with $k\in\mathbb{Z}$ and $u_0\in\mathbb{Z}_p^\times$, and let $\overline{u}_0\in\mathbb{F}_p^\times$ be the reduction of $u_0$. Define the tame character

$$
\tau_\chi:\mathbb{Q}_p^\times\longrightarrow \mathbb{C}^\times,
\qquad
\tau_\chi(u)=\chi(\overline{u}_0).
$$

For $n\ge 0$ and a character $\mu:\mathbb{Q}_p^\times\to\mathbb{C}^\times$, let $D_{n,\mu}$ be the one-dimensional complex representation of $\mathrm{GL}_n(\mathbb{Q}_p)$ on $\mathbb{C}$ given by

$$
X\longmapsto \mu(\det X).
$$

<!-- lean: GlobalTheory.GLp.Supp.tameRep -->
The tame representation datum $T_\chi$ is the pair $(1,D_{1,\tau_\chi})$. Since $\mathrm{GL}_1(\mathbb{Q}_p)=\mathbb{Q}_p^\times$, this is the one-dimensional representation of $\mathbb{Q}_p^\times$ afforded by the character $\tau_\chi$.

<!-- lean: GlobalTheory.GLp.Supp.SuppAdds -->
Let $\sigma,\pi$ be representation data, let $t\ge 0$, and let $\chi_1,\ldots,\chi_s:\mathbb{F}_p^\times\to\mathbb{C}^\times$ be finitely many residue characters. The support addition relation

$$
\mathcal{A}(\sigma,\pi,t;\chi_1,\ldots,\chi_s)
$$

holds if there exist finite lists $M,N$ of representation data such that $\mathcal{I}(\pi,M)$, $\mathcal{I}(\sigma,N)$, and the multiset of $M$ is obtained from the multiset of $N$ by adding $t$ copies of each $T_{\chi_i}$:

$$
\operatorname{mult}(M)
=
\operatorname{mult}(N)
\uplus
\biguplus_{i=1}^{s}
\underbrace{\{T_{\chi_i},\ldots,T_{\chi_i}\}}_{t\text{ copies}}.
$$

Equivalently, $M$ is a permutation of the list obtained by concatenating $N$ with $t$ copies of $T_{\chi_1}$, then $t$ copies of $T_{\chi_2}$, and so on through $T_{\chi_s}$.

Now let $\pi$ be a complex representation of $\mathrm{GL}_n(\mathbb{Q}_p)$ on a complex vector space $V$. Let $r,t\ge 0$, and let $\chi_1,\ldots,\chi_s:\mathbb{F}_p^\times\to\mathbb{C}^\times$. For a matrix $M$ over $\mathbb{F}_p$ and an integer $c$, say that $M$ is block upper triangular at the cut $c$ if $M_{uv}=0$ whenever $v<c\le u$. Also, extend an $n\times n$ matrix $M$ over $\mathbb{F}_p$ by setting $M_{uv}=0$ whenever $u\ge n$ or $v\ge n$, so that the top-left $r\times r$ block $(M_{i,j})_{0\le i,j<r}$ and the $t\times t$ diagonal block $(M_{c+i,c+j})_{0\le i,j<t}$ beginning at row and column $c$ are defined for all $r,c,t\ge 0$ (even when $r>n$ or $c+t>n$).

<!-- lean: GlobalTheory.GLp.Supp.chainVecs -->
Define the chain-vector subspace

$$
C(\pi,r,t;\chi_1,\ldots,\chi_s)\subseteq V
$$

as follows. A vector $v\in V$ belongs to this subspace if and only if for every $h\in\mathrm{GL}_n(\mathbb{Z}_p)$ and every $y_1,\ldots,y_s\in\mathrm{GL}_t(\mathbb{F}_p)$, the following implication holds. Suppose that the reduction $\overline{h}=\operatorname{red}_n(h)\in\mathrm{GL}_n(\mathbb{F}_p)$ satisfies:

1. its top-left $r\times r$ block is the identity matrix $E_r$;
2. for every $i=1,\ldots,s$, $\overline{h}$ is block upper triangular at the cut $r+(i-1)t$;
3. for every $i=1,\ldots,s$, the $t\times t$ diagonal block of $\overline{h}$ beginning at row and column $r+(i-1)t$ equals $y_i$.

Then

$$
\pi(\iota_n(h))v
=
\left(\prod_{i=1}^{s}\chi_i(\det y_i)\right)v.
$$

The defining conditions are linear in $v$, so $C(\pi,r,t;\chi_1,\ldots,\chi_s)$ is a complex subspace of $V$.

<!-- lean: GlobalTheory.GLp.Supp.InInd.irr -->
The main theorem is the irreducibility theorem: for every representation datum $\pi$ and every finite list $L$ of representation data, if $\mathcal{I}(\pi,L)$ holds, then $\pi$ is irreducible. The proof is by induction on the construction of the chain relation. In the base case, irreducibility of $\pi$ is one of the defining hypotheses of $\mathcal{I}(\pi,\varnothing)$. In the step case, irreducibility of $\pi$ is likewise one of the defining hypotheses of the step that produces $\mathcal{I}(\pi,L')$. Hence every representation admitted by the inductive chain relation is irreducible.
