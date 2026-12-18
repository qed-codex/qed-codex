---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LHwlineLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops an elimination procedure along the highest-weight diagonal for polynomials in the matrix variables $X_{a,j}$, where $a$ ranges over $r$ rows and $j$ over $n$ columns. The central results are a vanishing theorem and a diagonal specialization formula. The vanishing theorem says that over an infinite field, a polynomial invariant under upper row generators and upper column additions, and vanishing on every diagonal matrix, must be zero. The diagonal formula says that when $n\le r$, a polynomial weighted-homogeneous with respect to column degrees is evaluated on a diagonal matrix by a single diagonal monomial. The proof strategy is to use row and column operations preserving functionals, clear all off-diagonal entries by top-left minors, and reduce the problem to diagonal evaluation.

Throughout, $K$ is a field unless stated otherwise, $r,n$ are natural numbers, row indices lie in $\{0,\dots,r-1\}$ and column indices in $\{0,\dots,n-1\}$. All comparisons of indices are comparisons of their natural-number values. Let
\[
K[X]=K[X_{a,j}: a<r,\ j<n]
\]
be the polynomial ring in the matrix variables. For $x\in K^{r\times n}$, let $\operatorname{ev}_x$ denote evaluation at $x$. For $s\le r,n$, let
\[
M_s=\det(X_{p,q})_{0\le p,q<s}
\]
be the generic top-left $s\times s$ minor.

For rows $a,b$, define the row generator $\operatorname{RowGen}_{a,b}:K[X]\to K[X][T]$ by sending $X_{i,j}$ to $X_{i,j}$ if $i\ne b$, and to $X_{i,j}+T X_{a,j}$ if $i=b$. Its coefficient of $T^k$ is denoted $\rho_{a,b,k}(g)$. Thus $\rho_{a,b,k}(g)$ is the $k$-th row divisor of $g$. For columns $l,j$ and $c\in K$, define the column addition $\operatorname{ColAdd}_{l,j,c}:K[X]\to K[X]$ by fixing all variables except that $X_{i,j}$ is sent to $X_{i,j}+cX_{i,l}$.

Finally, assign to $X_{a,j}$ the column weight $e_j$. Thus an exponent vector $m=(m_{a,j})$ has column weight $w_j(m)=\sum_a m_{a,j}$. A polynomial $g$ is weighted-homogeneous of column degree $\nu=(\nu_j)$ if every monomial $m$ in its support satisfies $w_j(m)=\nu_j$ for all $j$.

## 1. Row and column operations

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_rowOp -->
**Definition 1 (Row operation).** For rows $a,b$ and $t\in K$, define $\operatorname{Row}_{a,b,t}(x)\in K^{r\times n}$ by
\[
\operatorname{Row}_{a,b,t}(x)_{i,j}=
\begin{cases}
x_{i,j}+t\,x_{a,j}, & i=b,\\
x_{i,j}, & i\ne b.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_colOp -->
**Definition 2 (Column operation).** For columns $l,j$ and $c\in K$, define $\operatorname{Col}_{l,j,c}(x)\in K^{r\times n}$ by
\[
\operatorname{Col}_{l,j,c}(x)_{i,k}=
\begin{cases}
x_{i,k}+c\,x_{i,l}, & k=j,\\
x_{i,k}, & k\ne j.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_eval_rowGen -->
**Theorem 1 (Evaluation after row generation).** For every $g\in K[X]$,
\[
\operatorname{ev}_{x,t}\bigl(\operatorname{RowGen}_{a,b}(g)\bigr)
=
\operatorname{ev}_{\operatorname{Row}_{a,b,t}(x)}(g),
\]
where $\operatorname{ev}_{x,t}$ evaluates coefficients at $x$ and the polynomial variable $T$ at $t$. The proof checks the identity on variables and extends by additivity and multiplicativity.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_eval_colAdd -->
**Theorem 2 (Evaluation after column addition).** For every $g\in K[X]$,
\[
\operatorname{ev}_x\bigl(\operatorname{ColAdd}_{l,j,c}(g)\bigr)
=
\operatorname{ev}_{\operatorname{Col}_{l,j,c}(x)}(g).
\]
Again it suffices to check the formula on variables and extend by algebra homomorphism.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_rowDiv_zero -->
**Lemma 1 (Constant row coefficient).** For all rows $a,b$ and all $g\in K[X]$,
\[
\rho_{a,b,0}(g)=g.
\]
Indeed, the constant term of $\operatorname{RowGen}_{a,b}(g)$ in $T$ is obtained by replacing $T$ by $0$, which leaves every variable fixed.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_rowGen_eq -->
**Lemma 2 (Vanishing positive row coefficients).** Let $g\in K[X]$. If $\rho_{a,b,k}(g)=0$ for every $k\ge1$, then
\[
\operatorname{RowGen}_{a,b}(g)
\]
is the constant polynomial in $T$ with coefficient $g$. This follows by comparing coefficients of $T^k$: the coefficient at $k=0$ is $g$ by Lemma 1, and all positive coefficients vanish by hypothesis.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_RInv -->
**Definition 3 (Row-invariant functional).** A function $\varphi:K^{r\times n}\to K$ is row-invariant if
\[
\varphi\bigl(\operatorname{Row}_{a,b,t}(x)\bigr)=\varphi(x)
\]
for all $x$, all rows $a<b$, and all $t\in K$.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_CInv -->
**Definition 4 (Column-invariant functional).** A function $\varphi:K^{r\times n}\to K$ is column-invariant if
\[
\varphi\bigl(\operatorname{Col}_{l,j,c}(x)\bigr)=\varphi(x)
\]
for all $x$, all columns $l<j$, and all $c\in K$.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_RInv_of -->
**Lemma 3 (Row invariance from row generation).** Let $g\in K[X]$. If
\[
\operatorname{RowGen}_{a,b}(g)
\]
is the constant polynomial with coefficient $g$ for every $a<b$, then the functional
\[
\varphi_g(x)=\operatorname{ev}_x(g)
\]
is row-invariant. Indeed, for $a<b$ and $t\in K$,
\[
\operatorname{ev}_{\operatorname{Row}_{a,b,t}(x)}(g)
=
\operatorname{ev}_{x,t}\bigl(\operatorname{RowGen}_{a,b}(g)\bigr)
=
\operatorname{ev}_x(g),
\]
using Theorem 1 and the hypothesis.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_CInv_of -->
**Lemma 4 (Column invariance from column additions).** Let $g\in K[X]$. If
\[
\operatorname{ColAdd}_{l,j,c}(g)=g
\]
for all $l<j$ and all $c\in K$, then $\varphi_g(x)=\operatorname{ev}_x(g)$ is column-invariant. This follows directly from Theorem 2.

## 2. Elimination along the diagonal

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mrow -->
**Definition 5 (Multiple row additions).** Let $p$ be a row, $S$ a finite set of rows, and $\tau_b\in K$ coefficients. Define $\operatorname{MRow}_{p,S,\tau}(x)$ by
\[
\operatorname{MRow}_{p,S,\tau}(x)_{i,j}=
\begin{cases}
x_{i,j}+\tau_i x_{p,j}, & i\in S,\\
x_{i,j}, & i\notin S.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mcol -->
**Definition 6 (Multiple column additions).** Let $q$ be a column, $S$ a finite set of columns, and $\gamma_j\in K$ coefficients. Define $\operatorname{MCol}_{q,S,\gamma}(x)$ by
\[
\operatorname{MCol}_{q,S,\gamma}(x)_{i,j}=
\begin{cases}
x_{i,j}+\gamma_j x_{i,q}, & j\in S,\\
x_{i,j}, & j\notin S.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mrow_inv -->
**Lemma 5 (Invariance under multiple row additions).** Let $\varphi$ be row-invariant. If every $b\in S$ satisfies $p<b$, then
\[
\varphi\bigl(\operatorname{MRow}_{p,S,\tau}(x)\bigr)=\varphi(x).
\]
The proof is by induction on $S$. When inserting a new row $b$, the combined operation equals applying the smaller multiple row addition first and then the single row operation $\operatorname{Row}_{p,b,\tau_b}$; the condition $p<b$ is exactly the hypothesis needed for row-invariance.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mcol_inv -->
**Lemma 6 (Invariance under multiple column additions).** Let $\varphi$ be column-invariant. If every $j\in S$ satisfies $q<j$, then
\[
\varphi\bigl(\operatorname{MCol}_{q,S,\gamma}(x)\bigr)=\varphi(x).
\]
The proof is the same induction, now using the single column operation $\operatorname{Col}_{q,j,\gamma_j}$ and the condition $q<j$.

<!-- lean: Formalism.GradedWeylDivisibility.highestWeightLineUpdate -->
**Definition 7 (Highest-weight line update).** For a row $p$ and column $q$, define $H_{p,q}(x)$ as follows. First set
\[
y=\operatorname{MRow}_{p,\{b:p<b\},\tau}(x),
\qquad
\tau_b=-\frac{x_{b,q}}{x_{p,q}}.
\]
Then set
\[
H_{p,q}(x)=\operatorname{MCol}_{q,\{j:q<j\},\gamma}(y),
\qquad
\gamma_j=-\frac{y_{p,j}}{y_{p,q}}.
\]
We use the total convention that division by zero is interpreted as zero; the meaningful clearing results below occur when the pivot is nonzero.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_step_inv -->
**Theorem 3 (Invariance of the highest-weight update).** If $\varphi$ is both row-invariant and column-invariant, then
\[
\varphi\bigl(H_{p,q}(x)\bigr)=\varphi(x)
\]
for all $x$, $p$, and $q$. Indeed, $H_{p,q}(x)$ is obtained from $x$ first by a multiple row addition and then by a multiple column addition. Lemma 6 gives invariance under the column step, and Lemma 5 gives invariance under the row step.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_elim -->
**Definition 8 (Diagonal elimination).** Define a sequence $E_k(x)$ recursively by $E_0(x)=x$. If $k<r$ and $k<n$, set
\[
E_{k+1}(x)=H_{k,k}\bigl(E_k(x)\bigr);
\]
otherwise set $E_{k+1}(x)=E_k(x)$. Thus the procedure clears pivots $(0,0),(1,1),\dots$ as long as both coordinates exist.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_elim_inv -->
**Theorem 4 (Invariance of elimination).** If $\varphi$ is row- and column-invariant, then
\[
\varphi\bigl(E_k(x)\bigr)=\varphi(x)
\]
for every $k$ and every $x$. This is immediate by induction on $k$: the recursive step either uses Theorem 3 or leaves the point unchanged.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_cleared -->
**Definition 9 (Cleared to level $k$).** A point $y\in K^{r\times n}$ is cleared to level $k$ if
\[
y_{a,j}=0
\]
whenever $a\ne j$ and either $a<k$ or $j<k$. In words, the first $k$ rows and the first $k$ columns have no nonzero off-diagonal entries.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_step_apply -->
**Lemma 7 (Explicit update formula).** The entry of $H_{p,q}(x)$ at $(a,j)$ is
\[
\begin{aligned}
H_{p,q}(x)_{a,j}
&=
\begin{cases}
x_{a,j}-\dfrac{x_{a,q}}{x_{p,q}}x_{p,j}, & p<a,\\[1ex]
x_{a,j}, & \text{otherwise}
\end{cases}
\\
&\quad+
\begin{cases}
-\dfrac{x_{p,j}}{x_{p,q}}\left(x_{a,q}-\dfrac{x_{a,q}}{x_{p,q}}x_{p,q}\right),
& q<j \text{ and } p<a,\\[2ex]
-\dfrac{x_{p,j}}{x_{p,q}}x_{a,q},
& q<j \text{ and not } p<a,\\[2ex]
0, & \text{not } q<j.
\end{cases}
\end{aligned}
\]
This is obtained by expanding the two multiple additions in Definition 7 and using distributivity.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_step_cleared -->
**Lemma 8 (One clearing step).** Let $k<r$ and $k<n$. If $y$ is cleared to level $k$ and $y_{k,k}\ne0$, then $H_{k,k}(y)$ is cleared to level $k+1$. The proof applies Lemma 7. Entries with row index $<k$ or column index $<k$ are already zero; the pivot being nonzero allows the new row and column to cancel the remaining off-diagonal entries in row $k$ and column $k$.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_pivot_ne -->
**Lemma 9 (Nonzero pivot from a nonzero minor).** Let $k+1\le r$ and $k+1\le n$. Suppose $y$ is cleared to level $k$ and
\[
\operatorname{ev}_y(M_{k+1})\ne0.
\]
Then $y_{k,k}\ne0$. If $y_{k,k}=0$, then in the evaluated $(k+1)\times(k+1)$ minor the last column has entries $y_{i,k}$. For $i<k$, the cleared condition gives $y_{i,k}=0$, and by assumption $y_{k,k}=0$. Hence the last column is zero and the determinant is zero, contradicting the hypothesis.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_minor_RInv -->
**Lemma 10 (Row invariance of minors).** For $s\le r,n$, the functional
\[
\varphi_s(x)=\operatorname{ev}_x(M_s)
\]
is row-invariant. Indeed, evaluating $M_s$ at $\operatorname{Row}_{a,b,t}(x)$ replaces row $b$ of the $s\times s$ minor by row $b$ plus $t$ times row $a$ when $b<s$; if $b\ge s$, the minor is unchanged. Since $a<b$, the two rows are distinct, and adding a multiple of one row to another leaves the determinant unchanged.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_minor_CInv -->
**Lemma 11 (Column invariance of minors).** Assume $K$ is infinite. For $s\le r,n$, the functional $\varphi_s(x)=\operatorname{ev}_x(M_s)$ is column-invariant. Evaluating at $\operatorname{Col}_{l,j,c}(x)$ replaces column $j$ of the minor by column $j$ plus $c$ times column $l$ when $j<s$; if $j\ge s$, the minor is unchanged. Since $l<j$, the columns are distinct, and this column operation leaves the determinant unchanged.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_elim_cleared -->
**Theorem 5 (Elimination clears the first levels).** Assume $K$ is infinite. Let $x\in K^{r\times n}$ satisfy
\[
\operatorname{ev}_x(M_{s+1})\ne0
\]
for every $s$ with $s+1\le r$ and $s+1\le n$. Then for every $k\le\min(r,n)$, the point $E_k(x)$ is cleared to level $k$. The proof is by induction on $k$. The base $k=0$ is vacuous. For the induction step, the minor functional $\varphi_{k+1}$ is row- and column-invariant by Lemmas 10 and 11; the infinity of $K$ is used here for Lemma 11. Hence Theorem 4 gives
\[
\operatorname{ev}_{E_k(x)}(M_{k+1})=\operatorname{ev}_x(M_{k+1})\ne0.
\]
Lemma 9 then gives $(E_k(x))_{k,k}\ne0$, and Lemma 8 gives that $E_{k+1}(x)$ is cleared to level $k+1$.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_elim_offdiag -->
**Theorem 6 (Full off-diagonal clearing).** Under the hypotheses of Theorem 5, the point $E_{\min(r,n)}(x)$ has all off-diagonal entries zero:
\[
E_{\min(r,n)}(x)_{a,j}=0
\qquad\text{whenever }a\ne j.
\]
By Theorem 5, $E_{\min(r,n)}(x)$ is cleared to level $\min(r,n)$. If $r\le n$, then every row index $a<r=\min(r,n)$, so the cleared condition applies to every off-diagonal entry. If $n\le r$, then every column index $j<n=\min(r,n)$, so the same conclusion holds.

## 3. Vanishing and diagonal specialization

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_vanish -->
**Theorem 7 (Vanishing theorem).** Assume $K$ is infinite. Let $g\in K[X]$. Suppose that:

1. for all rows $a<b$,
\[
\operatorname{RowGen}_{a,b}(g)
\]
is the constant polynomial with coefficient $g$;

2. for all columns $l<j$ and all $c\in K$,
\[
\operatorname{ColAdd}_{l,j,c}(g)=g;
\]

3. for every diagonal point $D$, meaning $D_{a,j}=0$ whenever $a\ne j$,
\[
\operatorname{ev}_D(g)=0.
\]

Then $g=0$.

Proof. Let $I$ be the diagonal point with $I_{a,j}=1$ when $a=j$ and $I_{a,j}=0$ otherwise. For every $s\le\min(r,n)$, $\operatorname{ev}_I(M_s)=1$, so the product
\[
Q=\prod_{s=1}^{\min(r,n)} M_s
\]
satisfies $\operatorname{ev}_I(Q)=1$; in particular $Q\ne0$.

Fix $x\in K^{r\times n}$. If $\operatorname{ev}_x(Q)\ne0$, then every factor $\operatorname{ev}_x(M_s)$ is nonzero. Theorem 6, whose proof uses the infinity of $K$ through Lemma 11, implies that $E_{\min(r,n)}(x)$ is a diagonal point. By Lemmas 3 and 4, the hypotheses (1) and (2) make $\varphi_g(y)=\operatorname{ev}_y(g)$ row- and column-invariant. Theorem 4 therefore gives
\[
\operatorname{ev}_x(g)
=
\operatorname{ev}_{E_{\min(r,n)}(x)}(g).
\]
The point $E_{\min(r,n)}(x)$ is diagonal, so hypothesis (3) gives the right-hand side zero. If $\operatorname{ev}_x(Q)=0$, then trivially $\operatorname{ev}_x(g)\operatorname{ev}_x(Q)=0$. Thus the polynomial $gQ$ vanishes at every point of $K^{r\times n}$. Since $K$ is infinite, a polynomial over $K$ that vanishes everywhere is zero; here the infinity of $K$ is used again. Hence $gQ=0$. Since $Q\ne0$ and $K[X]$ is an integral domain, $g=0$. $\square$

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_weight_col -->
**Lemma 12 (Column weight formula).** For an exponent vector $m$ and a column $j$,
\[
w_j(m)=\sum_{a} m_{a,j}.
\]
This is immediate from the definition of the column weight, since the variable $X_{a,j}$ has weight one in column $j$ and zero in all other columns.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_diag_tall -->
**Theorem 8 (Tall diagonal vanishing).** Let $\nu$ be a column-degree vector and let $\ell$ be a column with $r\le \ell$ and $\nu_\ell>0$. If $g$ is weighted-homogeneous of column degree $\nu$ and $D$ is a diagonal point, then
\[
\operatorname{ev}_D(g)=0.
\]
Indeed, write the evaluation as a sum over monomials $m$ in the support of $g$. For each such $m$, weighted homogeneity gives
\[
\sum_a m_{a,\ell}=\nu_\ell>0.
\]
Hence some row $a$ has $m_{a,\ell}>0$. Since $a<r\le\ell$, we have $a\ne\ell$, so $D_{a,\ell}=0$ by the diagonal hypothesis. The corresponding monomial evaluation contains the factor $D_{a,\ell}^{m_{a,\ell}}=0$, and every summand vanishes.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mnu -->
**Definition 10 (Diagonal exponent vector).** Assume $n\le r$. For a column-degree vector $\nu$, define the exponent vector $m^\nu$ by placing $\nu_j$ at the diagonal position $(j,j)$ for each column $j$ and zero elsewhere. Equivalently, $m^\nu$ is the sum over columns $j$ of $\nu_j$ times the standard basis vector at $(j,j)$, where the column index $j$ is embedded into the row index set using $n\le r$.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mnu_apply -->
**Lemma 13 (Entries of the diagonal exponent vector).** Under $n\le r$,
\[
m^\nu_{a,j}=
\begin{cases}
\nu_j, & a=j,\\
0, & a\ne j.
\end{cases}
\]
This follows directly from Definition 10: only the contribution from column $j$ can affect the entry in column $j$, and it is nonzero exactly when the embedded row equals $a$.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_mono_zero -->
**Lemma 14 (Off-diagonal monomials vanish).** Assume $n\le r$. Let $g$ be weighted-homogeneous of column degree $\nu$, let $D$ be a diagonal point, and let $m$ be an exponent vector in the support of $g$ with $m\ne m^\nu$. Then
\[
\prod_{a,j} D_{a,j}^{m_{a,j}}=0.
\]
Suppose the product were nonzero. Then for every $a\ne j$, the factor $D_{a,j}=0$ forces $m_{a,j}=0$. For each column $j$, weighted homogeneity gives
\[
\sum_a m_{a,j}=\nu_j.
\]
Since all off-diagonal exponents vanish, this sum reduces to $m_{j,j}$, so $m_{j,j}=\nu_j$. By Lemma 13, $m=m^\nu$, contradiction.

<!-- lean: Formalism.GradedWeylDivisibility.lhwline_diag -->
**Theorem 9 (Diagonal specialization formula).** Assume $n\le r$. Let $g$ be weighted-homogeneous of column degree $\nu$ and let $D$ be a diagonal point. Then
\[
\operatorname{ev}_D(g)
=
[m^\nu]g
\cdot
\prod_{j=0}^{n-1} D_{j,j}^{\nu_j},
\]
where $[m^\nu]g$ denotes the coefficient of the diagonal exponent vector $m^\nu$ in $g$. Indeed, expanding evaluation as a sum over monomials in the support of $g$, Lemma 14 shows that every monomial except $m^\nu$ contributes zero. The remaining contribution is the coefficient of $m^\nu$ times the product of the corresponding diagonal powers.
