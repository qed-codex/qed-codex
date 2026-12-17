---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWRaise.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $R$ be a commutative ring, let $r,n$ be natural numbers, and let $P=R[x_{i,j}:0\le i<r,\ 0\le j<n]$ be the polynomial ring in $r n$ variables. For $a,b\in\{0,\dots,r-1\}$, define the row transformation $\Theta_{a,b}:P\to P[t]$ to be the $R$-algebra homomorphism sending a variable by
$$
\Theta_{a,b}(x_{i,j})=
\begin{cases}
x_{i,j}, & i\ne b,\\
x_{b,j}+t\,x_{a,j}, & i=b.
\end{cases}
$$
Thus $\Theta_{a,b}$ fixes every row except row $b$, and in row $b$ it adds $t$ times row $a$. For $0\le m\le r,n$, let
$$
\Delta_m=\det(x_{p,q})_{0\le p,q<m}
$$
be the leading $m\times m$ minor, with $\Delta_0=1$.

The main result is that, for $a<b$, the row transformation $\Theta_{a,b}$ fixes every highest-weight vector $H_\nu$ built from leading minors. Consequently, every positive row-divided power of $\Theta_{a,b}$ annihilates $H_\nu$. The central idea is elementary: adding $t$ times one row to another leaves a determinant unchanged when both rows occur in the determinant, and leaves it unchanged when the affected row does not occur at all.

<!-- lean: Formalism.GradedWeylDivisibility.rowGen_X -->
**Lemma 1 (Action on variables).** Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $a,b\in\{0,\dots,r-1\}$, and let $i\in\{0,\dots,r-1\}$ and $j\in\{0,\dots,n-1\}$. Then
$$
\Theta_{a,b}(x_{i,j})=
\begin{cases}
x_{b,j}+t\,x_{a,j}, & i=b,\\
x_{i,j}, & i\ne b.
\end{cases}
$$
Equivalently, the image is $x_{i,j}$ plus $t\,x_{a,j}$ exactly when $i=b$, and is $x_{i,j}$ otherwise.

Proof. This is the defining substitution rule for the algebra homomorphism $\Theta_{a,b}$ on the generators $x_{i,j}$.

<!-- lean: Formalism.GradedWeylDivisibility.rowGen_lpMinor -->
**Lemma 2 (Row transformations fix leading minors).** Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $a,b\in\{0,\dots,r-1\}$ with $a<b$, and let $m$ be a natural number with $m\le r$ and $m\le n$. Then
$$
\Theta_{a,b}(\Delta_m)=\Delta_m
$$
as a constant polynomial in $P[t]$.

Proof. Apply $\Theta_{a,b}$ entrywise to the $m\times m$ matrix $M=(x_{p,q})_{0\le p,q<m}$. Since $\Theta_{a,b}$ is a ring homomorphism, it commutes with the determinant, so $\Theta_{a,b}(\Delta_m)$ is the determinant of the transformed matrix.

If $b<m$, then $a<m$ because $a<b$. The only row of $M$ whose entries change is row $b$, and its new entries are $x_{b,q}+t\,x_{a,q}$. Thus the transformed matrix is obtained from $M$ by replacing row $b$ by row $b+t$ times row $a$. Since $a\ne b$, adding a multiple of one row to a different row does not change the determinant. Hence the determinant remains $\Delta_m$.

If $b\ge m$, then row $b$ does not occur among the first $m$ rows, so every entry of $M$ is fixed by $\Theta_{a,b}$. Therefore the determinant is again unchanged. In both cases $\Theta_{a,b}(\Delta_m)$ is the constant polynomial with coefficient $\Delta_m$.

<!-- lean: Formalism.GradedWeylDivisibility.rowGen_hw -->
**Lemma 3 (Highest-weight vectors are fixed).** Let $R$ be a commutative ring, let $r,n$ be natural numbers with $n\le r$, and let $\nu:\{0,\dots,n-1\}\to\mathbb N$. Define
$$
H_\nu=\prod_{s=0}^{n-1}\Delta_{s+1}^{\,\nu_s-\nu_{s+1}},
$$
where $\nu_n=0$ and the subtraction is the truncated natural-number subtraction. Then for every $a,b\in\{0,\dots,r-1\}$ with $a<b$,
$$
\Theta_{a,b}(H_\nu)=H_\nu
$$
as a constant polynomial in $P[t]$.

Proof. The map $\Theta_{a,b}$ is an $R$-algebra homomorphism, so it preserves finite products and powers. For each $s=0,\dots,n-1$, the minor $\Delta_{s+1}$ has size $s+1$, and $s+1\le n\le r$; also $s+1\le n$. Since $a<b$, Lemma 2 applies to $\Delta_{s+1}$ and gives $\Theta_{a,b}(\Delta_{s+1})=\Delta_{s+1}$ as a constant polynomial. Therefore each factor of $H_\nu$ is fixed, and hence the whole product is fixed.

<!-- lean: Formalism.GradedWeylDivisibility.highestWeightVectorRaising -->
**Theorem 4 (Positive row raising annihilates highest-weight vectors).** Let $R$ be a commutative ring, let $r,n$ be natural numbers with $n\le r$, let $\nu:\{0,\dots,n-1\}\to\mathbb N$, and let $a,b\in\{0,\dots,r-1\}$ with $a<b$. For each $k\ge 1$, the coefficient of $t^k$ in $\Theta_{a,b}(H_\nu)$ is zero. Equivalently, every positive row-divided power of $\Theta_{a,b}$ annihilates $H_\nu$.

Proof. By Lemma 3, $\Theta_{a,b}(H_\nu)$ is the constant polynomial with coefficient $H_\nu$. A constant polynomial has zero coefficient in every positive degree. Since $k\ge1$, the coefficient of $t^k$ is therefore zero. The hypothesis $a<b$ is used through Lemma 3, and the hypothesis $k\ge1$ is used to conclude that the coefficient is the zero coefficient of the constant polynomial.
