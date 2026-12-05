---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/VandNSuccRight.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.anti_of_step", "Formalism.LogVandermondeBounds.StandardLattice.gap_of_step", "Formalism.LogVandermondeBounds.StandardLattice.vandN_pos", "Formalism.LogVandermondeBounds.StandardLattice.vandN_congr", "Formalism.LogVandermondeBounds.StandardLattice.vandN_succ_right", "Formalism.LogVandermondeBounds.StandardLattice.vandN_succ_left", "Formalism.LogVandermondeBounds.StandardLattice.VandPlace_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "578d4d4184a69403aacfe015b1e17480c0de2949702524cb1afbce475bfc1553", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.LogVandermondeBounds.StandardLattice` and opens the finite-set namespace `Finset`. It introduces no global variables or global hypotheses: every theorem quantifies all of its parameters. All declarations in the module are theorems; no definitions, structures, classes, or instances are introduced. The referenced notions `vandN`, `rowPar`, `PlaceData`, and `VandPlace` are used as defined in the reference material. Finite products indexed by `range N` mean products over $0,\dots,N-1$, and those indexed by `Ico a b` mean products over integers $j$ with $a\le j<b$.

## D1. `Formalism.LogVandermondeBounds.StandardLattice.anti_of_step`

For an explicit parameter $f:\mathbb N\to\mathbb R$, an explicit natural number $N$, and an explicit hypothesis

$$
h:\quad \forall i\in\mathbb N,\quad i+1<N\implies f(i+1)<f(i),
$$

the theorem proves

$$
\forall i\,j\in\mathbb N,\quad i<j\implies j<N\implies f(j)<f(i).
$$

Proof: fix $i$ and induct on $j$. The case $j=0$ is impossible because $i<0$. In the successor case $j+1$, split $i<j+1$ into $i<j$ or $i=j$. If $i<j$, apply $h$ at $j$ to get $f(j+1)<f(j)$, apply the induction hypothesis to get $f(j)<f(i)$, and use transitivity. If $i=j$, the conclusion is exactly $h(i)$, using $i+1<N$.

## D2. `Formalism.LogVandermondeBounds.StandardLattice.gap_of_step`

For an explicit parameter $f:\mathbb N\to\mathbb R$, an explicit natural number $N$, and an explicit hypothesis

$$
h:\quad \forall i\in\mathbb N,\quad i+1<N\implies 1\le f(i+1)-f(i),
$$

the theorem proves

$$
\forall i\,j\in\mathbb N,\quad i<j\implies j<N\implies 1\le f(j)-f(i).
$$

Proof: fix $i$ and induct on $j$. The case $j=0$ is impossible because $i<0$. In the successor case $j+1$, split $i<j+1$ into $i<j$ or $i=j$. If $i<j$, use $h(j)$, giving $1\le f(j+1)-f(j)$, and the induction hypothesis, giving $1\le f(j)-f(i)$, then combine by linear arithmetic. If $i=j$, the conclusion is exactly $h(i)$, using $i+1<N$.

## D3. `Formalism.LogVandermondeBounds.StandardLattice.vandN_pos`

For explicit parameters $x:\mathbb N\to\mathbb R$, $N:\mathbb N$, and an explicit hypothesis

$$
h:\quad \forall i\,j\in\mathbb N,\quad i<j\implies j<N\implies x(j)<x(i),
$$

the theorem proves

$$
0<\operatorname{vandN}(x,N).
$$

Proof: unfold `vandN` as the double product

$$
\prod_{i=0}^{N-1}\prod_{j=i+1}^{N-1}(x(i)-x(j)).
$$

Apply positivity of finite products twice. For each $i<N$, every factor $x(i)-x(j)$ with $i+1\le j<N$ is positive because $i<j$ and $j<N$, so $x(j)<x(i)$.

## D4. `Formalism.LogVandermondeBounds.StandardLattice.vandN_congr`

For explicit parameters $x,y:\mathbb N\to\mathbb R$, $N:\mathbb N$, and an explicit hypothesis

$$
h:\quad \forall i\in\mathbb N,\quad i<N\implies x(i)=y(i),
$$

the theorem proves

$$
\operatorname{vandN}(x,N)=\operatorname{vandN}(y,N).
$$

Proof: unfold both sides as double products and apply product congruence. For an index $i<N$, use $h(i)$. For an inner index $j$ with $i+1\le j<N$, use $h(j)$, since then $j<N$. Thus every factor $x(i)-x(j)$ is replaced by $y(i)-y(j)$.

## D5. `Formalism.LogVandermondeBounds.StandardLattice.vandN_succ_right`

For explicit parameters $x:\mathbb N\to\mathbb R$ and $N:\mathbb N$, the theorem proves

$$
\operatorname{vandN}(x,N+1)
=
\operatorname{vandN}(x,N)\cdot
\prod_{i=0}^{N-1}(x(i)-x(N)).
$$

Proof: unfold `vandN`. Split the outer product over $0,\dots,N$ into the product over $0,\dots,N-1$ and the final index $N$. The inner product at index $N$ is empty and equals $1$. For each $i<N$, split the inner product over $j=i+1,\dots,N$ into the product over $j=i+1,\dots,N-1$ and the final factor $x(i)-x(N)$. Factoring the common products gives the stated formula.

## D6. `Formalism.LogVandermondeBounds.StandardLattice.vandN_succ_left`

For explicit parameters $x:\mathbb N\to\mathbb R$ and $N:\mathbb N$, the theorem proves

$$
\operatorname{vandN}(x,N+1)
=
\left(\prod_{j=1}^{N}(x(0)-x(j))\right)
\cdot
\operatorname{vandN}\bigl(i\mapsto x(i+1),N\bigr).
$$

Proof: unfold `vandN`. Split the outer product over $0,\dots,N$ into the $i=0$ term and the shifted indices $i=1,\dots,N$. The $i=0$ term is exactly the product $\prod_{j=1}^{N}(x(0)-x(j))$. For the shifted part, reindex $i$ as $s+1$, and rewrite each inner product

$$
\prod_{j=s+2}^{N}(x(s+1)-x(j))
$$

as a product over the shifted sequence $y(s)=x(s+1)$ with indices $j'=s+1,\dots,N-1$. The resulting double product is precisely $\operatorname{vandN}(y,N)$.

## D7. `Formalism.LogVandermondeBounds.StandardLattice.VandPlace_holds`

The theorem has no explicit parameters. It asserts the proposition

$$
\operatorname{VandPlace}
$$

from the reference material. Thus it proves that for all real $\varepsilon,x$ with $0<\varepsilon$ and $1\le x$, for all natural $k,m$, real $\Delta$, and sequences $u,v,b,w:\mathbb N\to\mathbb R$, if $2\le k$, $1\le m$, $1\le\Delta$, and

$$
\operatorname{PlaceData}\bigl(x,\Delta,x\exp(x^\varepsilon),\exp(x^\varepsilon),k,m,u,v,b,w\bigr),
$$

then

$$
0<\operatorname{vandN}(u,k),
$$

$$
0<\operatorname{vandN}\bigl(\operatorname{rowPar}(k,v,b),k-1+m\bigr),
$$

and

$$
\begin{aligned}
&(k-1)\sum_{j=0}^{m-1}\log(b(j))
-2k\log\bigl(8x\exp(x^\varepsilon)\bigr)
-2k\bigl(1+\log k\bigr)\\
&\qquad\le
\log\operatorname{vandN}\bigl(\operatorname{rowPar}(k,v,b),k-1+m\bigr)
-\log\operatorname{vandN}(u,k).
\end{aligned}
$$

Proof outline. Unfold `PlaceData` and write its components as the nonnegativity and upper bounds on $v$, the step relation $v(i)-v(i+1)=4\Delta$, the interlacing inequalities $v(i)<u(i)$ and $u(i+1)<v(i)$, the alternatives bounding $u(0)$ and $u(k-1)$, the bounds involving $b,w,x$, the gap condition $1\le b(j+1)-b(j)$, and the final bounds $k(4\Delta)\le b(0)/x$ and $w(m-1)\le 2\exp(x^\varepsilon)$. Since $2\le k$ and $1\le m$, write $k=p+2$ and $m=q+1$.

First establish the order and positivity facts. From $x\ge1$ get $x>0$. Let $B=\exp(x^\varepsilon)$ and $a=xB$. Then $B\ge1$ and $a\ge1$. The step condition on $b$, together with `gap_of_step`, gives

$$
1\le b(j)-b(i)\qquad(i<j<q+1).
$$

The bound $k(4\Delta)\le b(0)/x$, with $x>0$ and $k(4\Delta)>0$, gives $b(0)>0$; hence all $b(j)$ with $j<q+1$ are positive. The interlacing inequalities imply $u(i+1)<u(i)$, so `anti_of_step` gives that $u$ is strictly decreasing on indices below $p+2$. The step relation for $v$, together with $\Delta\ge1$, gives $v(i+1)<v(i)$, so `anti_of_step` also gives that $v$ is strictly decreasing on indices below $p+1$. Consequently `vandN_pos` gives

$$
0<\operatorname{vandN}(v,p+1),
\qquad
0<\operatorname{vandN}(u,p+2).
$$

Next prove the diameter bound

$$
u(0)-u(p+1)\le 8xB.
$$

This is done by cases using the two alternatives in `PlaceData`. In the first case, $u(0)\le2xB$ and $-xB\le u(p+1)$, so the bound follows. In the second case, use the bounds $u(0)-v(0)\le2k(4\Delta)$, $v(0)\le k(4\Delta)$, $0\le v(p)$, and $u(p+1)=v(p)-1/2$. Also use the inequalities $b(0)\le b(q)<w(q)$, $w(q)\le2B$, and $k(4\Delta)\le b(0)/x\le b(0)$ to bound $k(4\Delta)$ by $2B$. Combining these gives $u(0)-u(p+1)\le8xB$. Since $u$ is decreasing, it follows that for all $i<j\le p+1$,

$$
u(i)-u(j)\le 8xB.
$$

At this point the proof uses two private product estimates established earlier in the file. The first is an interlacing estimate: if $u$ is strictly decreasing on $p+2$ indices, $v(i)<u(i)$ and $u(i+1)<v(i)$ for $i<p+1$, the gaps of $v$ are at least $1$, and $u(i)-u(j)\le D$ whenever $i<j\le p+1$, then

$$
\operatorname{vandN}(u,p+2)
\le
D^{p+1}D^p\,\operatorname{vandN}(v,p+1).
$$

Applying this with $D=8xB$ gives

$$
\operatorname{vandN}(u,p+2)
\le
(8xB)^{p+1}(8xB)^p\,\operatorname{vandN}(v,p+1).
$$

The second private estimate is a row-parameter estimate: for natural $k,M$, sequences $v,b$, if $0\le v(i)$ for $i<k-1$, $0<b(j)$ for $j<M$, the gaps of $b$ are at least $1$, and $0<\operatorname{vandN}(v,k-1)$, then for every $m\le M$,

$$
\operatorname{vandN}(v,k-1)\prod_{j=0}^{m-1}b(j)^{k-1}
\le
\operatorname{vandN}\bigl(\operatorname{rowPar}(k,v,b),k-1+m\bigr).
$$

Applying this with $k=p+2$, $M=m=q+1$, and $m=q+1$ gives

$$
\operatorname{vandN}(v,p+1)\prod_{j=0}^{q}b(j)^{p+1}
\le
\operatorname{vandN}\bigl(\operatorname{rowPar}(p+2,v,b),p+1+q+1\bigr).
$$

The left factor $\operatorname{vandN}(v,p+1)$ and the product of positive powers are positive, so the right-hand `vandN` is positive. Together with $0<\operatorname{vandN}(u,p+2)$, this proves the two positivity conjuncts.

For the logarithmic inequality, take logarithms of the two product estimates. From the row-parameter estimate and positivity, use `Real.log_mul`, `Real.log_prod`, and `Real.log_pow` to obtain

$$
\log\operatorname{vandN}(v,p+1)
+(p+1)\sum_{j=0}^{q}\log b(j)
\le
\log\operatorname{vandN}\bigl(\operatorname{rowPar}(p+2,v,b),p+1+q+1\bigr).
$$

From the interlacing estimate, taking logarithms gives

$$
\log\operatorname{vandN}(u,p+2)
\le
(2p+1)\log(8xB)+\log\operatorname{vandN}(v,p+1).
$$

Also $8xB\ge1$, so $\log(8xB)\ge0$, and $p+2\ge1$, so $\log(p+2)\ge0$. Combining the two logarithmic inequalities with these nonnegativity facts gives exactly

$$
\begin{aligned}
&(p+1)\sum_{j=0}^{q}\log b(j)
-2(p+2)\log(8xB)
-2(p+2)\bigl(1+\log(p+2)\bigr)\\
&\qquad\le
\log\operatorname{vandN}\bigl(\operatorname{rowPar}(p+2,v,b),p+1+q+1\bigr)
-\log\operatorname{vandN}(u,p+2).
\end{aligned}
$$

Since $p+2=k$ and $q+1=m$, this is the required final inequality.
