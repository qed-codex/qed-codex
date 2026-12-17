---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/IsOpenKerFinIdele.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the openness of the kernel of a continuous multiplicative character on the finite idele group of a number field. The central idea is to construct, using the finite-adele topology, a multiplicative neighborhood of the identity so small that every power of each of its elements is mapped close to $1$; an elementary power-near-one lemma then forces the character to be trivial on that neighborhood. The rest of the module gives a local exponential-linear description of continuous characters on finite products of copies of $\mathbb C^\times$, together with smoothness, derivative, and growth consequences.

## 1. Openness of the kernel on finite ideles

<!-- lean: GlobalTheory.CuspRep.eq_one_of_pow_near -->
**Auxiliary Lemma 1 (power-near-one).** Let $z\in\mathbb C$. If

$$
|z^n-1|<\frac12
$$

for every $n\ge 0$, then $z=1$.

**Proof.** Suppose $z\ne 1$, and put $\delta=|z-1|>0$. Choose a positive integer $n$ with $n>1/\delta$. Set

$$
S=1+z+\cdots+z^{n-1}.
$$

Since $(z-1)S=z^n-1$, the hypothesis gives

$$
|S|<\frac{1}{2\delta}.
$$

On the other hand,

$$
S=n+\sum_{k=0}^{n-1}(z^k-1),
$$

so

$$
|S|\ge n-\sum_{k=0}^{n-1}|z^k-1|>n-\frac n2=\frac n2.
$$

Because $n>1/\delta$, we have $1/(2\delta)<n/2$, a contradiction. Hence $z=1$. $\square$

We use the following standard neighborhood basis for the finite adele ring. Let $E$ be a number field, let $A_f$ be its finite adele ring, and let $\mathcal O_f$ be the subring of finite adeles whose local components all lie in the corresponding local integer rings. For every positive integer $m$, the set

$$
P_m=m\mathcal O_f
$$

is a neighborhood of $0$ in $A_f$. Moreover, for every neighborhood $W$ of $0$ there exists a positive integer $m$ such that $P_m\subseteq W$.

<!-- lean: GlobalTheory.CuspRep.isOpen_ker_finIdele -->
**Theorem 2 (open kernel).** Let $E$ be a number field and let

$$
\chi:A_f^\times\longrightarrow \mathbb C^\times
$$

be a continuous multiplicative character on the finite idele group. Then the kernel

$$
K=\{u\in A_f^\times:\chi(u)=1\}
$$

is open.

**Proof.** Let

$$
V=\{v\in A_f^\times:|\chi(v)-1|<\tfrac12\}.
$$

Since $\chi$ is continuous, $V$ is an open neighborhood of $1$. The topology on the unit group $A_f^\times$ is the subspace topology induced by the map $u\mapsto (u,u^{-1})$ into $A_f\times A_f$. Therefore there are neighborhoods $T_1,T_2$ of $1$ in $A_f$ such that

$$
u\in T_1 \quad\text{and}\quad u^{-1}\in T_2
$$

imply $u\in V$.

Consider the neighborhood of $0$

$$
W=\{b\in A_f:1+b\in T_1\}\cap\{b\in A_f:1+b\in T_2\}.
$$

Choose a positive integer $m$ with $P_m=m\mathcal O_f\subseteq W$. Define

$$
H=\{u\in A_f^\times:u-1\in P_m\ \text{and}\ u^{-1}-1\in P_m\}.
$$

The set $H$ is a neighborhood of $1$, because the maps $u\mapsto u-1$ and $u\mapsto u^{-1}-1$ are continuous.

We claim that $H$ is multiplicatively closed. If $u=1+a$ and $v=1+b$ with $a,b\in P_m$, then

$$
uv-1=a+b+ab.
$$

Since $P_m=m\mathcal O_f$, we have $ab\in m^2\mathcal O_f\subseteq m\mathcal O_f=P_m$, hence $uv-1\in P_m$. Also,

$$
(uv)^{-1}-1=v^{-1}u^{-1}-1.
$$

Writing $u^{-1}=1+a'$ and $v^{-1}=1+b'$ with $a',b'\in P_m$, the same closure argument gives $(uv)^{-1}-1\in P_m$. Thus $uv\in H$. Also $1\in H$. Therefore every power $u^n$ of an element $u\in H$ again lies in $H$.

By the choice of $P_m\subseteq W$, every $u\in H$ satisfies $u\in T_1$ and $u^{-1}\in T_2$, hence $u\in V$. Consequently, for every $u\in H$ and every $n\ge 0$,

$$
|\chi(u)^n-1|=|\chi(u^n)-1|<\frac12.
$$

Lemma 1 gives $\chi(u)=1$. Thus $H\subseteq K$.

Since $H$ is a neighborhood of $1$, the kernel $K$ is a neighborhood of $1$. The kernel is a subgroup, so for every $k\in K$, the translate $kH$ is a neighborhood of $k$ contained in $K$. Hence $K$ is open. $\square$

## 2. Coordinatewise exponential on a product of copies of $\mathbb C$

<!-- lean: GlobalTheory.CuspRep.expU -->
Let $I$ be any set. Write $\mathbb C^I$ for the product of copies of $\mathbb C$, and $(\mathbb C^I)^\times$ for its group of units under pointwise multiplication. Define

$$
\operatorname{Exp}_I:\mathbb C^I\longrightarrow (\mathbb C^I)^\times
$$

by

$$
\operatorname{Exp}_I(z)_i=e^{z_i}\qquad (i\in I),
$$

with inverse coordinate $e^{-z_i}$. Thus $\operatorname{Exp}_I$ is the coordinatewise complex exponential.

The following properties hold for every index set $I$.

<!-- lean: GlobalTheory.CuspRep.expU_add -->
1. $\operatorname{Exp}_I$ is additive into the multiplicative group:
   

$$
\operatorname{Exp}_I(z+w)=\operatorname{Exp}_I(z)\operatorname{Exp}_I(w).
$$

<!-- lean: GlobalTheory.CuspRep.expU_zero -->
2. $\operatorname{Exp}_I(0)=1$.
<!-- lean: GlobalTheory.CuspRep.continuous_expU -->
3. $\operatorname{Exp}_I$ is continuous.
<!-- lean: GlobalTheory.CuspRep.unit_ne_zero -->
4. If $u\in(\mathbb C^I)^\times$, then every coordinate $u_i$ is nonzero.
<!-- lean: GlobalTheory.CuspRep.expU_log -->
5. If $\operatorname{Log}$ denotes the principal complex logarithm, then
   

$$
\operatorname{Exp}_I\bigl((\operatorname{Log} u_i)_{i\in I}\bigr)=u
$$

   for every $u\in(\mathbb C^I)^\times$.

Indeed, additivity and the zero identity are the usual laws of the exponential. Continuity follows from continuity of $z\mapsto e^z$ and $z\mapsto e^{-z}$ in each coordinate. For the nonzero-coordinate statement, $u_i(u^{-1})_i=1$, so $u_i\ne 0$. Finally, $\exp(\operatorname{Log} w)=w$ for every nonzero complex number $w$, which gives the logarithmic inverse identity.

## 3. Linearization of continuous characters on finite products

Now assume $I$ is finite. Let

$$
\varphi:(\mathbb C^I)^\times\longrightarrow \mathbb C^\times
$$

be a continuous multiplicative character.

<!-- lean: GlobalTheory.CuspRep.exists_lin -->
**Theorem 3 (linearization).** There exists a continuous real-linear map

$$
\Lambda:\mathbb C^I\longrightarrow \mathbb C
$$

such that for every $z\in\mathbb C^I$,

$$
\varphi(\operatorname{Exp}_I(z))=\exp(\Lambda z).
$$

**Proof.** The complex exponential $\exp:\mathbb C\to\mathbb C^\times$ is a covering map. The map

$$
z\longmapsto \varphi(\operatorname{Exp}_I(z))
$$

is continuous from the simply connected finite product $\mathbb C^I$ to $\mathbb C^\times$. Hence it has a continuous lift $G:\mathbb C^I\to\mathbb C$ satisfying $G(0)=0$ and

$$
\exp(G(z))=\varphi(\operatorname{Exp}_I(z))
$$

for all $z$.

We show that $G$ is additive. Fix $x\in\mathbb C^I$. The function

$$
y\longmapsto G(x+y)-G(y)
$$

is a continuous lift of the constant map with value $\varphi(\operatorname{Exp}_I(x))$. At $y=0$ its value is $G(x)-G(0)=G(x)$, and the constant map $y\mapsto G(x)$ is a continuous lift with the same value at $0$. By uniqueness of lifts on the connected space $\mathbb C^I$, these two lifts coincide. Thus

$$
G(x+y)-G(y)=G(x),
$$

so $G(x+y)=G(x)+G(y)$.

A continuous additive map between real vector spaces is real-linear: it is rational-linear by additivity, and continuity extends rational scalars to real scalars. Therefore $G$ is a continuous real-linear map. Setting $\Lambda=G$ gives the desired identity. $\square$

<!-- lean: GlobalTheory.CuspRep.extZero -->
**Definition 4 (extension by zero).** For a multiplicative character

$$
\varphi:(\mathbb C^I)^\times\longrightarrow \mathbb C^\times,
$$

define $F_\varphi:\mathbb C^I\to\mathbb C$ by

$$
F_\varphi(x)=
\begin{cases}
\varphi(x), & x\in(\mathbb C^I)^\times,\\
0, & \text{otherwise}.
\end{cases}
$$

Here an element of $\mathbb C^I$ is a unit exactly when all its coordinates are nonzero.

<!-- lean: GlobalTheory.CuspRep.extZero_unit -->
**Proposition 5.** For every $u\in(\mathbb C^I)^\times$,

$$
F_\varphi(u)=\varphi(u).
$$

This is immediate from the definition.

<!-- lean: GlobalTheory.CuspRep.extZero_eventually -->
**Proposition 6 (local formula).** Assume $I$ is finite. Let $\Lambda:\mathbb C^I\to\mathbb C$ be a continuous real-linear map satisfying

$$
\varphi(\operatorname{Exp}_I(z))=\exp(\Lambda z)
$$

for all $z\in\mathbb C^I$. Then for every $u\in(\mathbb C^I)^\times$, there is a neighborhood $U$ of $u$ such that for every $x\in U$ with all coordinates nonzero,

$$
F_\varphi(x)=\varphi(u)\exp\!\left(\Lambda\bigl((\operatorname{Log}(x_i/u_i))_{i\in I}\bigr)\right).
$$

**Proof.** For $x$ sufficiently close to $u$, each coordinate $x_i$ is nonzero. Put

$$
r_i=\operatorname{Log}(x_i/u_i).
$$

Then $x_i=u_i e^{r_i}$, so

$$
x=u\,\operatorname{Exp}_I(r).
$$

Since $x$ is a unit,

$$
F_\varphi(x)=\varphi(x)=\varphi(u)\varphi(\operatorname{Exp}_I(r))
=\varphi(u)\exp(\Lambda r),
$$

which is the stated formula. $\square$

<!-- lean: GlobalTheory.CuspRep.contDiffAt_extZero -->
**Theorem 7 (smoothness at units).** Assume $I$ is finite and $\varphi$ is continuous. Then $F_\varphi$ is $C^\infty$ at every point $u\in(\mathbb C^I)^\times$.

**Proof.** By Theorem 3, choose a continuous real-linear $\Lambda$ satisfying the linearization identity. On a neighborhood of $u$, Proposition 6 expresses $F_\varphi(x)$ as the product of the constant $\varphi(u)$ with

$$
\exp\!\left(\Lambda\bigl((\operatorname{Log}(x_i/u_i))_{i\in I}\bigr)\right).
$$

The map

$$
x\longmapsto (x_i/u_i)_{i\in I}
$$

is real-linear, and for $x$ near $u$ each quotient $x_i/u_i$ lies near $1$. The principal logarithm is smooth near $1$, the continuous real-linear map $\Lambda$ is smooth, and the complex exponential is smooth. Therefore the composition

$$
x\longmapsto (x_i/u_i)_{i\in I}
\longmapsto \bigl(\operatorname{Log}(x_i/u_i)\bigr)_{i\in I}
\longmapsto \Lambda\bigl((\operatorname{Log}(x_i/u_i))_{i\in I}\bigr)
\longmapsto \exp\!\left(\Lambda\bigl((\operatorname{Log}(x_i/u_i))_{i\in I}\bigr)\right)
$$

is smooth near $u$. Multiplying by the constant $\varphi(u)$, we conclude that $F_\varphi$ is smooth near $u$. $\square$

<!-- lean: GlobalTheory.CuspRep.fderiv_extZero -->
**Theorem 8 (derivative at the identity).** Assume $I$ is finite. Let $\varphi$ be continuous and let $\Lambda:\mathbb C^I\to\mathbb C$ be a continuous real-linear map satisfying

$$
\varphi(\operatorname{Exp}_I(z))=\exp(\Lambda z)
$$

for all $z\in\mathbb C^I$. Then the real derivative of $F_\varphi$ at the identity vector $\mathbf 1=(1)_{i\in I}$ is

$$
D F_\varphi(\mathbf 1)=\Lambda.
$$

**Proof.** By Theorem 7, $F_\varphi$ is differentiable at $\mathbf 1$. Differentiate the identity

$$
F_\varphi(\operatorname{Exp}_I(z))=\exp(\Lambda z)
$$

at $z=0$. The derivative of $\operatorname{Exp}_I$ at $0$ is the identity map on $\mathbb C^I$, so

$$
D\operatorname{Exp}_I(0)=\operatorname{id}_{\mathbb C^I}.
$$

The derivative of $\exp\circ\Lambda$ at $0$ is

$$
D(\exp\circ\Lambda)(0)=D\exp(0)\circ D\Lambda(0)
=\operatorname{id}_{\mathbb C}\circ\Lambda
=\Lambda,
$$

because $\Lambda(0)=0$ and the derivative of the scalar exponential at $0$ is multiplication by $1$. Applying the chain rule to $F_\varphi\circ\operatorname{Exp}_I$ gives

$$
D(F_\varphi\circ\operatorname{Exp}_I)(0)
=D F_\varphi(\operatorname{Exp}_I(0))\circ D\operatorname{Exp}_I(0)
=D F_\varphi(\mathbf 1)\circ \operatorname{id}_{\mathbb C^I}
=D F_\varphi(\mathbf 1).
$$

Since $F_\varphi\circ\operatorname{Exp}_I=\exp\circ\Lambda$, the right-hand derivative is $\Lambda$. Hence

$$
D F_\varphi(\mathbf 1)=\Lambda.
$$

$\square$

## 4. Polynomial growth bound

For $x\in\mathbb C^I$ with $I$ finite, write

$$
\lVert x\rVert_\infty=\max_{i\in I}|x_i|.
$$

For a unit $u\in(\mathbb C^I)^\times$, write $\lVert u\rVert_\infty=\lVert (u_i)_{i\in I}\rVert_\infty$ and similarly for $u^{-1}$.

<!-- lean: GlobalTheory.CuspRep.exists_bound -->
**Theorem 9 (uniform polynomial bound).** Assume $I$ is finite and $\varphi:(\mathbb C^I)^\times\to\mathbb C^\times$ is continuous. Then there exist a real constant $C\ge 0$ and a natural number $N$ such that for every $u\in(\mathbb C^I)^\times$ and every real $B\ge 1$, if

$$
\lVert u\rVert_\infty\le B
\qquad\text{and}\qquad
\lVert u^{-1}\rVert_\infty\le B,
$$

then

$$
|\varphi(u)|\le C B^N.
$$

**Proof.** By Theorem 3, choose a continuous real-linear map $\Lambda:\mathbb C^I\to\mathbb C$ with

$$
\varphi(\operatorname{Exp}_I(z))=\exp(\Lambda z).
$$

Let $\lVert\Lambda\rVert$ be its operator norm, and choose $N\in\mathbb N$ with $N\ge \lVert\Lambda\rVert$.

Fix $u\in(\mathbb C^I)^\times$ and $B\ge 1$ satisfying the two bounds. Set

$$
z_i=\operatorname{Log}(u_i).
$$

Then $u=\operatorname{Exp}_I(z)$, so

$$
|\varphi(u)|=|\exp(\Lambda z)|=e^{\Re(\Lambda z)}
\le e^{|\Lambda z|}
\le e^{\lVert\Lambda\rVert\,\lVert z\rVert_\infty}
\le e^{N\lVert z\rVert_\infty}.
$$

For each $i$,

$$
\operatorname{Log}(u_i)=\log|u_i|+i\operatorname{arg}(u_i),
$$

with $|\operatorname{arg}(u_i)|\le\pi$. From $|u_i|\le B$ and $|u_i^{-1}|\le B$, we get

$$
\frac1B\le |u_i|\le B.
$$

Since $B\ge 1$, this implies

$$
|\log|u_i||\le \log B.
$$

Therefore

$$
|z_i|\le \pi+\log B,
$$

and hence

$$
\lVert z\rVert_\infty\le \pi+\log B.
$$

Consequently,

$$
|\varphi(u)|\le e^{N(\pi+\log B)}
=e^{N\pi}B^N.
$$

Taking $C=e^{N\pi}$ gives the claimed bound. $\square$
