---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/SmoothPartStable.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development records the elementary algebra and topology underlying Jacquet modules and smooth, compactly supported induced representations. The central algebraic point is that the trivial-character twisted Jacquet kernel is stable under the action of any group element normalizing the subgroup; this makes the Jacquet quotient and the fixed space carry natural actions of groups mapping into the normalizer. The central topological point is that smooth vectors form a group-stable subspace, so smooth and compactly supported induced representations are well-defined. The development also records the definitions of smooth, admissible, and supercuspidal representations.

Throughout, $k$ is a field, $G$ is a group, $V$ is a $k$-vector space, and $\rho$ is a linear representation of $G$ on $V$. A character of a subgroup means a group homomorphism to $k^\times$.

## Eigenspaces and fixed vectors

<!-- lean: GlobalTheory.PRep.eig -->
Let $A\le G$ be a subgroup and let $\chi:A\to k^\times$ be a character. The $\chi$-eigenspace for $A$ is

$$
V_{A,\chi}=\{v\in V:\rho(a)v=\chi(a)v \text{ for every } a\in A\}.
$$

It is a $k$-linear subspace: closure under addition and scalar multiplication follows from the $k$-linearity of each $\rho(a)$ and the commutativity of scalar multiplication in $k$.

<!-- lean: GlobalTheory.PRep.fixed -->
For the trivial character $1$, this gives the fixed space

$$
V^A=V_{A,1}=\{v\in V:\rho(a)v=v \text{ for every } a\in A\}.
$$

## Twisted Jacquet modules

<!-- lean: GlobalTheory.PRep.twKer -->
Let $N\le G$ be a subgroup and let $\psi:N\to k^\times$ be a character. The twisted Jacquet kernel is the $k$-linear span

$$
T_{N,\psi}
=
\operatorname{span}_k\{\rho(n)v-\psi(n)v:n\in N,\ v\in V\}.
$$

<!-- lean: GlobalTheory.PRep.TwJacquet -->
The twisted Jacquet module is the quotient

$$
J_{N,\psi}=V/T_{N,\psi}.
$$

<!-- lean: GlobalTheory.PRep.Jacquet -->
For the trivial character, write $J_N=J_{N,1}=V/T_{N,1}$. This is the Jacquet module of $\rho$ with respect to $N$.

Let $N_G(N)=\{q\in G:qNq^{-1}=N\}$ be the normalizer of $N$.

<!-- lean: GlobalTheory.PRep.twKer_le_comap -->
**Lemma (normalizer invariance).** If $q\in N_G(N)$, then

$$
\rho(q)(T_{N,1})\subseteq T_{N,1},
$$

equivalently $T_{N,1}\subseteq \rho(q)^{-1}(T_{N,1})$.

Indeed, it suffices to test a spanning generator $w=\rho(n)v-v$ with $n\in N$ and $v\in V$. Since $q$ normalizes $N$, the element $n'=qnq^{-1}$ lies in $N$. Then

$$
\rho(q)w
=
\rho(q)\rho(n)v-\rho(q)v
=
\rho(n')\rho(q)v-\rho(q)v,
$$

which is again a generator of $T_{N,1}$. Hence the span $T_{N,1}$ is mapped into itself by $\rho(q)$. The normalizer hypothesis is used precisely to ensure $n'\in N$.

<!-- lean: GlobalTheory.PRep.jacquet -->
Now let $M$ be a group and let $s:M\to G$ be a homomorphism such that $s(m)\in N_G(N)$ for every $m\in M$. By the lemma, each $\rho(s(m))$ induces a linear endomorphism of the quotient $J_N$, and the formula

$$
m\cdot [v]=[\rho(s(m))v]
$$

defines a representation of $M$ on $J_N$. Well-definedness is exactly the inclusion $T_{N,1}\subseteq \rho(s(m))^{-1}(T_{N,1})$. The representation laws follow from those of $\rho$ and $s$.

<!-- lean: GlobalTheory.PRep.onFixed -->
Similarly, the fixed space $V^N$ is stable under each $\rho(s(m))$. If $v\in V^N$ and $n\in N$, then

$$
\rho(n)\rho(s(m))v
=
\rho(s(m))\rho(s(m)^{-1}ns(m))v
=
\rho(s(m))v,
$$

because $s(m)^{-1}ns(m)\in N$. Thus restriction gives a representation of $M$ on $V^N$ by

$$
m\cdot v=\rho(s(m))v.
$$

## Smooth and admissible representations

<!-- lean: GlobalTheory.PRep.IsSmooth -->
Assume now that $G$ carries a topology. For $v\in V$, let

$$
S_v=\{q\in G:\rho(q)v=v\}
$$

be its stabilizer. The representation $\rho$ is smooth if $S_v$ is open for every $v\in V$. When $G$ is a topological group, the smooth part of $V$ is

$$
V_{\mathrm{sm}}=\{v\in V:S_v \text{ is open}\}.
$$

<!-- lean: GlobalTheory.PRep.smoothPart -->
**Lemma (smooth vectors form a subspace).** The set $V_{\mathrm{sm}}$ is a $k$-linear subspace of $V$. The zero vector is smooth because its stabilizer is all of $G$. If $v,w\in V_{\mathrm{sm}}$, then $S_{v+w}$ is a subgroup containing $S_v\cap S_w$. The intersection $S_v\cap S_w$ is an open neighborhood of the identity, so the subgroup $S_{v+w}$ contains an open neighborhood of the identity; in a topological group, any subgroup containing a neighborhood of the identity is open. Hence $v+w$ is smooth. For a scalar $c\in k$, if $c\ne0$, then $S_{cv}=S_v$ because $\rho(q)(cv)=c\rho(q)v$ and one may cancel $c$; if $c=0$, then the stabilizer is all of $G$. Thus $V_{\mathrm{sm}}$ is a subspace.

<!-- lean: GlobalTheory.PRep.smoothPart_stable -->
**Proposition (stability of smooth vectors).** If $v\in V_{\mathrm{sm}}$ and $q\in G$, then $\rho(q)v\in V_{\mathrm{sm}}$. More precisely,

$$
S_{\rho(q)v}
=
\{x\in G:q^{-1}xq\in S_v\}.
$$

Indeed, $\rho(x)\rho(q)v=\rho(q)v$ is equivalent to $\rho(q^{-1}xq)v=v$. The map $x\mapsto q^{-1}xq$ is continuous because $G$ is a topological group, so the preimage of the open set $S_v$ is open. Hence $\rho(q)v$ is smooth.

<!-- lean: GlobalTheory.PRep.smoothRep -->
Therefore $V_{\mathrm{sm}}$ is stable under $G$, and restricting $\rho$ to $V_{\mathrm{sm}}$ gives a representation on the smooth part.

<!-- lean: GlobalTheory.PRep.IsAdmissible -->
A smooth representation $\rho$ is admissible if for every open compact subgroup $K\le G$, the fixed space $V^K$ is finite-dimensional over $k$.

## Regular and induced representations

<!-- lean: GlobalTheory.PRep.rightReg -->
Let $W$ be a $k$-vector space. The right regular representation of $G$ on the vector space of all functions $G\to W$ is defined by

$$
(q\cdot f)(x)=f(xq).
$$

There is no regularity condition on $f$ in this construction.

<!-- lean: GlobalTheory.PRep.indSpace -->
Let $H\le G$ be a subgroup and let $\sigma$ be a representation of $H$ on $W$. The induced space $I_H^G(\sigma)$ consists of all functions $f:G\to W$ satisfying

$$
f(hx)=\sigma(h)f(x)
$$

for every $h\in H$ and $x\in G$. This is a $k$-linear subspace of all functions $G\to W$.

<!-- lean: GlobalTheory.PRep.sub -->
More generally, if $U\le V$ is a $k$-linear subspace invariant under $\rho(q)$ for every $q\in G$, then restricting each $\rho(q)$ to $U$ gives a representation of $G$ on $U$.

<!-- lean: GlobalTheory.PRep.ind -->
Applying this to the induced space, the induced representation of $G$ on $I_H^G(\sigma)$ is the right translation action

$$
(q\cdot f)(x)=f(xq).
$$

It preserves the induced space because

$$
(q\cdot f)(hx)=f(hxq)=\sigma(h)f(xq)=\sigma(h)(q\cdot f)(x).
$$

<!-- lean: GlobalTheory.PRep.smInd -->
When $G$ is a topological group, the smooth induced representation is obtained by taking the smooth part of $I_H^G(\sigma)$ under the induced action and restricting the action to it. By the stability proposition, this smooth part is stable under $G$.

<!-- lean: GlobalTheory.PRep.cIndSpace -->
The compactly supported induced space consists of those smooth induced functions $f\in I_H^G(\sigma)$ for which there exists a compact subset $C\subseteq G$ such that whenever $f(x)\ne0$, one has $x=hc$ for some $h\in H$ and $c\in C$. Equivalently, the support of $f$ is contained in $HC$. This set is a $k$-linear subspace: addition uses the union of the two compact sets, the zero function uses the empty compact set, and scalar multiplication uses the same compact set as the original function.

<!-- lean: GlobalTheory.PRep.cInd -->
The right translation action preserves compact support modulo $H$. If $f$ is supported in $HC$, then $q\cdot f$ is supported in $H(Cq^{-1})$: from $f(xq)\ne0$ one gets $xq=hc$, hence $x=h(cq^{-1})$. The set $Cq^{-1}$ is compact because right multiplication is continuous in a topological group. Thus restriction gives the compactly supported induced representation of $G$.

## Supercuspidal representations

Let $G$ be a topological group and let $\rho$ be a smooth representation of $G$ on $V$. Let $V^*=\operatorname{Hom}_k(V,k)$ be the linear dual, with contragredient representation

$$
(\rho^\vee(q)\ell)(v)=\ell(\rho(q^{-1})v).
$$

Let $V^*_{\mathrm{sm}}$ be the smooth part of the dual representation, consisting of linear functionals whose stabilizer under $\rho^\vee$ is open.

<!-- lean: GlobalTheory.PRep.IsSupercuspidal -->
The representation $\rho$ is supercuspidal if it is smooth and for every $v\in V$ and every $\ell\in V^*_{\mathrm{sm}}$, there exists a compact subset $C\subseteq G$ such that

$$
\ell(\rho(q)v)\ne0
\quad\Longrightarrow\quad
q=zc
$$

for some $z$ in the center $Z(G)$ and some $c\in C$. Equivalently, every matrix coefficient $q\mapsto \ell(\rho(q)v)$, with $v\in V$ and $\ell$ a smooth linear functional, is supported modulo the center of $G$ on a compact set.
