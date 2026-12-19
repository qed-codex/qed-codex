---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/SplitDoublingNBlock.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $F$ is a field, $r$ is a nonnegative integer, $I_r=\{0,\dots,r-1\}$ (empty when $r=0$), and $\mathrm{GL}_r(F)$ is the general linear group of invertible $r\times r$ matrices over $F$, indexed by $I_r$. All representations below are over the complex numbers, and $V$ denotes a complex vector space. For a representation $\tau$ of a group on $V$, we write $\tau(g)$ for the corresponding linear operator.

<!-- lean: GlobalTheory.FinGL.eig -->
The central construction is the simultaneous eigenspace of a representation for a specified character on a subset of the group. For a group $G$, a representation $\tau$ of $G$ on $V$, a subset $A\subseteq G$, and a function $\chi:G\to\mathbb C$, define

$$
\operatorname{Eig}(\tau,A,\chi)
=
\bigcap_{g\in A}\ker\bigl(\tau(g)-\chi(g)I_V\bigr),
$$

where $I_V$ is the identity operator on $V$. This is a complex subspace of $V$; when $A$ is empty, it is all of $V$. This is the first fundamental definition of the module.

For a block-label function $\beta:I_r\to\mathbb N$, define the block triangular subgroup

$$
P_\beta
=
\left\{
p\in \mathrm{GL}_r(F)
:\;
p_{ij}=0 \text{ whenever } \beta(j)<\beta(i)
\right\}.
$$

Thus $P_\beta$ consists of matrices that are upper block triangular with respect to the blocks determined by $\beta$. The unipotent upper triangular subgroup is

$$
U_r
=
\left\{
u\in \mathrm{GL}_r(F)
:\;
u_{ij}=0 \text{ for } j<i,\quad u_{ii}=1
\right\}.
$$

For a relation $E$ on $I_r$, define the edge sum

$$
\operatorname{ESum}_E(p)
=
\sum_{(i,j):\,E(i,j)} p_{ij}.
$$

This is a finite sum over the finite set of ordered pairs satisfying $E$.

Let $\psi:F\to\mathbb C^\times$ be an additive character, that is, a homomorphism from the additive group of $F$ to the multiplicative group of nonzero complex numbers. Let $\tau$ be a representation of $\mathrm{GL}_r(F)$ on $V$. Define the superdiagonal relation

$$
E_{\mathrm{sup}}(i,j)
\iff
j=i+1.
$$

<!-- lean: GlobalTheory.FinGL.whDim -->
The Whittaker dimension is

$$
\operatorname{whDim}(\psi,\tau)
=
\dim_{\mathbb C}\operatorname{Eig}
\left(
\tau,\,
U_r,\,
u\mapsto \psi\bigl(\operatorname{ESum}_{E_{\mathrm{sup}}}(u)\bigr)
\right),
$$

where $\dim_{\mathbb C}$ denotes complex dimension. Thus it is the dimension of the common eigenspace of $U_r$ on which $u$ acts by the scalar $\psi\bigl(\sum_i u_{i,i+1}\bigr)$.

<!-- lean: GlobalTheory.FinGL.cutEdge -->
For a natural number $t$, define the cut relation

$$
E_{\mathrm{cut},t}(i,j)
\iff
j=i+1
\ \text{and}\
i+1\neq t.
$$

This is the superdiagonal relation with the edge ending at $t$ removed.

<!-- lean: GlobalTheory.FinGL.instDecidableRelFinCutEdge -->
The relation $E_{\mathrm{cut},t}$ is decidable by finite comparison of natural numbers.

<!-- lean: GlobalTheory.FinGL.whCut -->
The cut Whittaker dimension is

$$
\operatorname{whCut}(\psi,\tau,t)
=
\dim_{\mathbb C}\operatorname{Eig}
\left(
\tau,\,
U_r,\,
u\mapsto \psi\bigl(\operatorname{ESum}_{E_{\mathrm{cut},t}}(u)\bigr)
\right).
$$

<!-- lean: GlobalTheory.FinGL.nPos -->
For nonnegative integers $\rho$ and $k$, define the symmetrized edge relation

$$
E^{\mathrm{sym}}_{\rho,k}(i,j)
\iff
\bigl(j=i+1,\ i+1\neq\rho,\ i+1\neq\rho+k\bigr)
\ \text{or}\
\bigl(i+1=\rho,\ j=\rho+k\bigr).
$$

Thus all consecutive superdiagonal edges are used except those ending at $\rho$ and at $\rho+k$, and an additional jump edge from $\rho-1$ to $\rho+k$ is inserted. Let
$$
U_{\rho,k}=\bigl\{u\in U_r : u_{ij}=0\text{ whenever }\rho\le i<\rho+k\text{ and }j=\rho+k\bigr\}
$$
be the unipotent subgroup of matrices whose $(\rho+k)$-th column vanishes in rows $\rho,\dots,\rho+k-1$. The positive dimension is

$$
\operatorname{nPos}(\psi,\tau,\rho,k)
=
\dim_{\mathbb C}\operatorname{Eig}
\left(
\tau,\,
U_{\rho,k},\,
u\mapsto \psi\bigl(\operatorname{ESum}_{E^{\mathrm{sym}}_{\rho,k}}(u)\bigr)
\right).
$$

<!-- lean: GlobalTheory.FinGL.gam -->
There are two auxiliary combinatorial functions. First, for natural numbers $q$ and $l$, define (using truncated subtraction in $\mathbb{N}$, so $0^1-0^0=0$)

$$
\operatorname{gam}(q,l)
=
\begin{cases}
1, & l=0,\\
\max(q^l-q^{l-1},0), & l\neq 0.
\end{cases}
$$

<!-- lean: GlobalTheory.FinGL.splitDoublingNBlock -->
Second, for $\beta:I_r\to\mathbb N$, let $B=\beta(I_r)\subseteq\mathbb N$ be the finite set of block labels. For $J\subseteq B$, put

$$
w_\beta(J)
=
\#\{i\in I_r:\beta(i)\in J\}.
$$

Then define

$$
\operatorname{split}(\beta,m)
=
\#\left\{J\subseteq B:\ w_\beta(J)=m\right\}.
$$

Thus $\operatorname{split}(\beta,m)$ counts the subsets of the set of block labels whose preimage under $\beta$ has cardinality exactly $m$.

<!-- lean: GlobalTheory.FinGL.blkEdge -->
For a block-label function $\beta$, define the block edge relation

$$
E^{\mathrm{blk}}_\beta(i,j)
\iff
j=i+1
\ \text{and}\
\beta(i)=\beta(j).
$$

<!-- lean: GlobalTheory.FinGL.instDecidableRelFinBlkEdge -->
This relation is decidable by finite comparison of indices and block labels.

<!-- lean: GlobalTheory.FinGL.leviWh -->
If $\sigma$ is a representation of $P_\beta$ on $V$, the Levi Whittaker dimension is

$$
\operatorname{leviWh}(\psi,\beta,\sigma)
=
\dim_{\mathbb C}\operatorname{Eig}
\left(
\sigma,\,
P_\beta\cap U_r,\,
u\mapsto \psi\bigl(\operatorname{ESum}_{E^{\mathrm{blk}}_\beta}(u)\bigr)
\right).
$$

Here the character sees precisely the consecutive entries within equal block labels.

<!-- lean: GlobalTheory.FinGL.IsCuspDatum -->
A cusp datum is a pair $(\beta,\sigma)$, where $\beta:I_r\to\mathbb N$ and $\sigma$ is a representation of $P_\beta$ on $V$, satisfying four conditions.

1. The block-label function $\beta$ is monotone nondecreasing: if $i\le j$, then $\beta(i)\le\beta(j)$.
2. The representation $\sigma$ is irreducible.
3. For every $p\in P_\beta$ such that $p_{ij}=\delta_{ij}$ whenever $\beta(i)=\beta(j)$, one has $\sigma(p)=I_V$. Equivalently, $\sigma$ is trivial on the subgroup of $P_\beta$ that is the identity on every diagonal block.
4. For every subset $T\subseteq I_r$ that splits some block, meaning there exist $i,j\in I_r$ with $\beta(i)=\beta(j)$, $i\in T$, and $j\notin T$, the fixed space of the subgroup

$$
K_{\beta,T}
=
\left\{
u\in P_\beta:
u_{ij}\neq\delta_{ij}
\implies
\beta(i)=\beta(j),\ i\in T,\ j\notin T
\right\}
$$

is zero. That is, if $y\in V$ satisfies $\sigma(u)y=y$ for every $u\in K_{\beta,T}$, then $y=0$.

The following four lemmas are the defining consequences of a cusp datum.

<!-- lean: GlobalTheory.FinGL.IsCuspDatum.mono -->
**Lemma (monotonicity).** If $(\beta,\sigma)$ is a cusp datum, then $\beta$ is monotone nondecreasing. This is the first defining condition.

<!-- lean: GlobalTheory.FinGL.IsCuspDatum.irr -->
**Lemma (irreducibility).** If $(\beta,\sigma)$ is a cusp datum, then $\sigma$ is irreducible. This is the second defining condition.

<!-- lean: GlobalTheory.FinGL.IsCuspDatum.infl -->
**Lemma (inflation).** If $(\beta,\sigma)$ is a cusp datum, then for every $p\in P_\beta$ with $p_{ij}=\delta_{ij}$ whenever $\beta(i)=\beta(j)$, one has $\sigma(p)=I_V$. This is the third defining condition.

<!-- lean: GlobalTheory.FinGL.IsCuspDatum.cusp -->
**Lemma (cuspidality).** If $(\beta,\sigma)$ is a cusp datum, then for every $T\subseteq I_r$ that splits some block, every vector fixed by all operators $\sigma(u)$ with $u\in K_{\beta,T}$ is zero. This is the fourth defining condition.

<!-- lean: GlobalTheory.FinGL.parInd -->
Finally, for $\beta:I_r\to\mathbb N$ and a representation $\sigma$ of $P_\beta$ on $V$, let $\operatorname{ParInd}(\beta,\sigma)$ be the representation of $\mathrm{GL}_r(F)$ coinduced from $\sigma$ along the inclusion $P_\beta\hookrightarrow\mathrm{GL}_r(F)$, on the space of functions $f:\mathrm{GL}_r(F)\to V$ satisfying $f(pg)=\sigma(p)f(g)$ for all $p\in P_\beta$ and $g\in\mathrm{GL}_r(F)$, with $\mathrm{GL}_r(F)$ acting by right translation $(h\cdot f)(g)=f(gh)$.
