---
module: "src/Development/AbelianVarietyTheory/Definitions/SemilocalFrames/IsMirClass.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $p$, and let $\mathbb F=\mathbb Z/p\mathbb Z$. Throughout, natural-number subtraction is truncated, so $a-b=\max(a-b,0)$, and in $\mathbb C$ we use the convention $0^{-1}=0$. For each natural number $n$, let $M_n$ be the algebra of $n\times n$ matrices over $\mathbb F$, and let $G_n=\mathrm{GL}_n(\mathbb F)$. We write $[U]$ for the underlying matrix of $U\in G_n$, and we identify $U$ with $[U]$ when a matrix operation is applied. Let $I_n$ be the identity matrix, and write $\delta_{ij}$ for the Kronecker delta. All sums below are finite sums, and cardinalities are regarded as complex numbers when used as normalization factors.

For a matrix $X\in M_n$ and natural numbers $a,b$, define the extended entry

$$
E(X,a,b)=
\begin{cases}
X_{ab},& a<n\ \text{and}\ b<n,\\
0,&\text{otherwise}.
\end{cases}
$$

For natural $r$, the $r\times r$ truncation $T_r(X)$ has entries

$$
(T_r(X))_{ij}=E(X,i,j)\qquad (0\le i,j<r),
$$

and for natural $r,d$, the $d\times d$ submatrix $B_{r,d}(X)$ beginning at row and column $r$ has entries

$$
(B_{r,d}(X))_{ij}=E(X,r+i,r+j)\qquad (0\le i,j<d).
$$

<!-- lean: GlobalTheory.GLm.InR -->
We say that $X$ satisfies the parabolic lower-left vanishing condition $\mathcal P_r(X)$ if $X_{ij}=0$ whenever $j<r\le i$. We say that a square matrix $Y$ is upper unitriangular, written $\mathcal U(Y)$, if $Y_{ij}=0$ for $j<i$ and $Y_{ii}=1$. For $X\in M_n$, define the condition

$$
\mathcal R_r(X)\iff \mathcal P_r(X)\ \text{and}\ \mathcal U\bigl(B_{r,n-r}(X)\bigr),
$$

where $n-r$ is natural subtraction. Thus, when $r\le n$, the matrix has block form

$$
X=\begin{pmatrix} A & C\\ 0 & U\end{pmatrix},
$$

where $U$ is upper unitriangular; the top-left block $A$ is otherwise unrestricted.

For every natural $k$ and every $k\times k$ matrix $A$, let $\Gamma(A)\in G_k$ be the group element represented by $A$ when $A$ is invertible, and let $\Gamma(A)$ be the identity element when $A$ is not invertible.

Let $\chi:\mathbb F\to\mathbb C^\times$ be an additive character. For a predicate $P$ on $M_N$ and a map $\phi:M_N\to\mathbb F$, define the group-algebra element

$$
\mathcal E_N(P,\phi,\chi)
=
\frac{1}{|\Sigma|}
\sum_{U\in\Sigma}\chi(\phi([U]))^{-1}U,
\qquad
\Sigma=\{U\in G_N:P([U])\},
$$

in the complex group algebra $\mathbb C[G_N]$.

<!-- lean: GlobalTheory.GLm.InMir -->
<!-- lean: GlobalTheory.GLm.IsMirClass -->
The last-row condition on $X\in M_n$, denoted $\mathcal M(X)$, is

$$
\mathcal M(X)\iff
\forall i,j\in\{0,\dots,n-1\},\quad
i+1=n\implies X_{ij}=\delta_{ij}.
$$

For $n>0$, this says equivalently that the last row of $X$ is $(0,\dots,0,1)$. For a function $\lambda:G_n\to\mathbb C$, say that $\lambda$ belongs to the mirabolic-invariant class if

$$
\mathcal M(P)\ \text{and}\ \mathcal M(X)
\implies
\lambda(PXP^{-1})=\lambda(X)
$$

for all $P,X\in G_n$.

<!-- lean: GlobalTheory.GLm.supFrom -->
<!-- lean: GlobalTheory.GLm.diag1 -->
For $X\in M_n$, define the superdiagonal sum

$$
\operatorname{sup}_r(X)=\sum_{\substack{j\in\mathbb N\\ r\le j<n-1}}E(X,j,j+1),
$$

an element of $\mathbb F$. For $h\in G_k$, define the block-diagonal embedding $D_{k,n}(h)\in G_n$ by

$$
D_{k,n}(h)=\Gamma(A),\qquad
A_{ij}=
\begin{cases}
E([h],i,j),& i<k\ \text{and}\ j<k,\\
\delta_{ij},&\text{otherwise},
\end{cases}
$$

for $0\le i,j<n$. When $n\ge k$, this is the block-diagonal matrix $\operatorname{diag}(h,I_{n-k})$.

<!-- lean: GlobalTheory.GLm.tail -->
For a function $f:G_n\to\mathbb C$, define the tail operator $\operatorname{Tail}_{\chi,m}(f):G_m\to\mathbb C$ by

$$
\operatorname{Tail}_{\chi,m}(f)(U)
=
\frac{1}{p^{\,m(n-m)+\frac{(n-m)((n-m)-1)}2}}
\sum_{X\in G_n}
\begin{cases}
f(X)\,\chi\!\left(\operatorname{sup}_{m-1}(X)\right)^{-1},
& \mathcal R_m(X)\ \text{and}\ T_m(X)=[U],\\[2mm]
0,&\text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.GLm.indR -->
For $\rho:G_r\to\mathbb C$, define the parabolic induction operator
$\operatorname{IndR}_{\chi,r,n}(\rho):G_n\to\mathbb C$ by

$$
\operatorname{IndR}_{\chi,r,n}(\rho)(X)
=
\frac{1}{\bigl|\{U\in G_n:\mathcal R_r(U)\}\bigr|}
\sum_{Y\in G_n}
\begin{cases}
\rho\!\left(\Gamma(T_r(Y^{-1}XY))\right)
\chi\!\left(\operatorname{sup}_r(Y^{-1}XY)\right),
& \mathcal M(Y)\ \text{and}\ \mathcal R_r(Y^{-1}XY),\\[2mm]
0,&\text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.GLm.indV -->
For $\varphi:G_m\to\mathbb C$, define the unipotent induction operator
$\operatorname{IndV}_{\chi,m}(\varphi):G_{m+1}\to\mathbb C$ by

$$
\operatorname{IndV}_{\chi,m}(\varphi)(X)
=
\frac{1}{\bigl|\{U\in G_{m+1}:\mathcal M(U)\ \text{and}\ \mathcal M(T_m(U))\}\bigr|}
\sum_{Y\in G_{m+1}}
\begin{cases}
\varphi\!\left(\Gamma(T_m(Y^{-1}XY))\right)
\chi\!\left(E(Y^{-1}XY,m-1,m)\right),
& \mathcal M(Y),\ \mathcal M(Y^{-1}XY),\ \mathcal M(T_m(Y^{-1}XY)),\\[2mm]
0,&\text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.GLm.InPat -->
<!-- lean: GlobalTheory.GLm.sumAt -->
<!-- lean: GlobalTheory.GLm.ePat -->
Next, for relations $\Phi,\Psi$ on $\{0,\dots,N-1\}$, define the pattern condition

$$
P_\Phi(X)\iff
\forall a,b\in\{0,\dots,N-1\},\quad
\neg\Phi(a,b)\implies X_{ab}=\delta_{ab},
$$

so $X$ is forced to agree with the identity outside the relation $\Phi$. Define the pattern sum

$$
S_\Psi(X)=\sum_{a,b\in\{0,\dots,N-1\}}
\mathbf 1_{\Psi(a,b)}\,X_{ab}.
$$

Then the pattern group-algebra element is

$$
e_{\Phi,\Psi,\chi}=\mathcal E_N(P_\Phi,S_\Psi,\chi)\in\mathbb C[G_N].
$$

Thus it is the normalized sum of those invertible matrices satisfying the pattern condition, weighted by the inverse character value of the selected entry sum.

<!-- lean: GlobalTheory.GLm.IsW -->
<!-- lean: GlobalTheory.GLm.phI -->
<!-- lean: GlobalTheory.GLm.eeI -->
For natural numbers $k,s,a$, define the window membership

$$
W_{k,s}(a)\iff s\le a<s+k.
$$

For a natural number $t$ and elements $a,b\in\{0,\dots,N-1\}$, define the first pattern relation $\Phi_{k,s,t}(a,b)$ by the disjunction

$$
\begin{aligned}
&(W_{k,s}(a)\land W_{k,s}(b)\land a<b)\\
&\lor(\neg W_{k,s}(a)\land\neg W_{k,s}(b)\land a<b)\\
&\lor(a<t\land W_{k,s}(b))\\
&\lor\Bigl(W_{k,s}(a)\land
\bigl((t<b\land b<s)\lor(b=s+k\land t<s)\lor(s+k<b)\bigr)\Bigr).
\end{aligned}
$$

Define the second pattern relation $\Xi_{k,s}(a,b)$ by

$$
\begin{aligned}
\Xi_{k,s}(a,b)\iff{}&
(b=a+1\land b<s)\\
&\lor(a+1=s\land b=s+k)\\
&\lor(b=a+1\land s+k\le a)\\
&\lor(b=a+1\land W_{k,s}(a)\land W_{k,s}(b)).
\end{aligned}
$$

Here all equalities and inequalities are read after identifying elements of $\{0,\dots,N-1\}$ with their natural-number values.

<!-- lean: GlobalTheory.GLm.pm -->
For a permutation $\sigma$ of $\{0,\dots,n-1\}$, define the permutation matrix $Q_\sigma\in G_n$ by

$$
Q_\sigma=\Gamma(A),\qquad
A_{rj}=
\begin{cases}
1,& r=\sigma(j),\\
0,& r\neq \sigma(j),
\end{cases}
$$

for $0\le r,j<n$.

<!-- lean: GlobalTheory.GLm.sigI -->
<!-- lean: GlobalTheory.GLm.wI -->
For natural numbers $\alpha,\gamma,\iota$, define the index rearrangement $\eta_{\alpha,\gamma,\iota}$ on natural numbers by

$$
\eta_{\alpha,\gamma,\iota}(j)=
\begin{cases}
j,& j<\iota,\\
\gamma+(j-\iota),& \iota\le j<\alpha,\\
\iota+(j-\alpha),& \alpha\le j<\alpha+(\gamma-\iota),\\
j,& \alpha+(\gamma-\iota)\le j,
\end{cases}
$$

where the cases are read in the order displayed and all subtractions are natural-number subtraction. For natural numbers $\alpha,\gamma,\iota,n$, define $V_{\alpha,\gamma,\iota,n}\in G_n$ by

$$
V_{\alpha,\gamma,\iota,n}=\Gamma(A),\qquad
A_{rj}=
\begin{cases}
1,& r=\eta_{\alpha,\gamma,\iota}(j),\\
0,& r\neq \eta_{\alpha,\gamma,\iota}(j),
\end{cases}
$$

for $0\le r,j<n$.

<!-- lean: GlobalTheory.GLm.mean -->
Finally, for a finite type $G$ and a function $\omega:G\to\mathbb C$, define the average

$$
\operatorname{mean}_G(\omega)=\frac{1}{|G|}\sum_{x\in G}\omega(x).
$$

<!-- lean: GlobalTheory.GLm.inMir_one -->
**Lemma.** For every $n$, the identity matrix $I_n\in M_n$ satisfies the last-row condition $\mathcal M(I_n)$.

**Proof.** For any $i,j$ with $i+1=n$, the identity matrix entry is $I_{ij}=\delta_{ij}$. Thus the required equality holds for every such $i,j$. Therefore $I_n$ satisfies $\mathcal M$.
