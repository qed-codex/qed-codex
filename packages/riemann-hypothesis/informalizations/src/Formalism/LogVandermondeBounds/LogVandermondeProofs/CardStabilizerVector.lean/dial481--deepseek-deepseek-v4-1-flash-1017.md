---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/CardStabilizerVector.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Below we prove three related counting results for matrices over finite fields: the cardinal formula for the general linear group, the count of unitriangular matrices, and the orbit-stabilizer formula for the action of the general linear group on a nonzero row vector. The central ideas are row-reduction counting, the bijection between unitriangular matrices and arbitrary strict upper-triangular entries, and the fact that all nonzero row vectors form a single orbit. Here $\operatorname{GL}_n(K)$ denotes the group of invertible $n\times n$ matrices over a field $K$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.half_add_half -->
**Lemma 1 (Arithmetic identity).** For every natural number $n$,
$$ \frac{n(n-1)}2+\frac{n(n+1)}2=n^2. $$

Indeed, for $n=0$ both sides vanish. For $n\ge1$, the products $n(n-1)$ and $n(n+1)$ are even, so the divisions are exact, and
$$ \frac{n(n-1)}2+\frac{n(n+1)}2=\frac{n(n-1)+n(n+1)}2=n^2. $$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.factor_eq -->
**Lemma 2 (Factoring a power difference).** Let $a$ be a nonzero real number, and let $n,i$ be natural numbers with $i\le n$. Then
$$ a^n-a^i=a^n\left(1-a^{-(n-i)}\right). $$

Because $a\neq0$, the power $a^{n-i}$ is invertible, and
$$ a^n a^{-(n-i)}=a^{n-(n-i)}=a^i, $$
using $i\le n$. Hence
$$ a^n\left(1-a^{-(n-i)}\right)=a^n-a^n a^{-(n-i)}=a^n-a^i. $$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.cardGeneralLinear -->
**Theorem 3 (General linear group cardinal formula).** Let $\mathbb F$ be a finite field, let $q=|\mathbb F|$, and let $n$ be a natural number. Then, as an equality of real numbers,
$$ |\operatorname{GL}_n(\mathbb F)| =
q^{\frac{n(n-1)}2}q^{\frac{n(n+1)}2}
\prod_{i=0}^{n-1}\left(1-q^{-(i+1)}\right). $$

The standard row-reduction count, after casting to real numbers, gives
$$ |\operatorname{GL}_n(\mathbb F)|=\prod_{i=0}^{n-1}(q^n-q^i): $$
choose an ordered basis of $\mathbb F^n$, so that the $i$-th vector avoids the span of the previous $i$ vectors. Reflecting the product by $i\mapsto n-1-i$ gives
$$ |\operatorname{GL}_n(\mathbb F)|=\prod_{j=0}^{n-1}\left(q^n-q^{n-1-j}\right). $$
Since $q=|\mathbb F|>0$, Lemma 2 applies to each factor, yielding
$$ q^n-q^{n-1-j}=q^n\left(1-q^{-(j+1)}\right). $$
Thus
$$ |\operatorname{GL}_n(\mathbb F)|=q^{n^2}\prod_{j=0}^{n-1}\left(1-q^{-(j+1)}\right). $$
By Lemma 1 with $n$,
$$ n^2=\frac{n(n-1)}2+\frac{n(n+1)}2, $$
so splitting $q^{n^2}$ gives the stated formula.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.upperEquiv -->
**Definition 4 (Unitriangular matrices and strict upper-triangular entries).** Let $K$ be a field and let $n$ be a natural number. Let
$$ \Delta_n=\{(i,j)\in\{0,\dots,n-1\}^2:i<j\}. $$
Let $U_n(K)$ be the set of $n\times n$ matrices $U$ over $K$ such that $U_{ij}=0$ whenever $j<i$, and $U_{ii}=1$ for all $i$. Then there is a bijection
$$ U_n(K)\longrightarrow K^{\Delta_n} $$
sending a unitriangular matrix $U$ to the function $(i,j)\mapsto U_{ij}$ on strict upper-triangular positions. Its inverse sends a function $f:\Delta_n\to K$ to the matrix with entries
$$ U_{ij}=
\begin{cases}
f(i,j), & i<j,\\
1, & i=j,\\
0, & j<i.
\end{cases} $$
The two constructions are inverse by checking the three cases $i<j$, $i=j$, and $j<i$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.card_lt_pairs -->
**Lemma 5 (Number of strict upper-triangular positions).** For every natural number $n$,
$$ |\Delta_n|=\frac{n(n-1)}2. $$

For each fixed $j$, the number of indices $i$ with $i<j$ is exactly $j$. Therefore
$$ |\Delta_n|=\sum_{j=0}^{n-1}j=\frac{n(n-1)}2. $$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.cardUnitriangular -->
**Theorem 6 (Number of unitriangular matrices).** Let $\mathbb F$ be a finite field, let $q=|\mathbb F|$, and let $n$ be a natural number. Then the number of unitriangular $n\times n$ matrices over $\mathbb F$ is
$$ q^{\frac{n(n-1)}2}. $$

By Definition 4, unitriangular matrices are in bijection with arbitrary functions $\Delta_n\to\mathbb F$. Since $\mathbb F$ is finite, the number of such functions is
$$ |\mathbb F|^{|\Delta_n|}=q^{|\Delta_n|}. $$
By Lemma 5, $|\Delta_n|=n(n-1)/2$, giving the claimed cardinality.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.RowVec -->
**Definition 7 (Row vectors).** For any set $X$ and natural number $n$, write $X^n$ for the set of length-$n$ row vectors with entries in $X$ (functions $\{0,\dots,n-1\}\to X$).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.rowVecFinite -->
**Theorem 8 (Finiteness of row-vector sets).** If $X$ is a finite set and $n$ is a natural number, then $X^n$ is finite.

This is immediate because a function from the finite set $\{0,\dots,n-1\}$ to a finite set $X$ has only finitely many possibilities.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.rowAction -->
**Definition 9 (Row-vector action of the general linear group).** Let $K$ be a field and let $n$ be a natural number. For a row vector $v\in K^n$ and a matrix $N$, write $vN$ for the row vector whose $j$-th coordinate is $\sum_i v_iN_{ij}$. Define a left action of $\operatorname{GL}_n(K)$ on $K^n$ by
$$ g\cdot v=v\,g^{-1}. $$
This is a left action: the identity matrix $I$ acts trivially because $vI=v$, and
$$ g\cdot(h\cdot v)=(v h^{-1})g^{-1}=v(h^{-1}g^{-1})=v(gh)^{-1}=(gh)\cdot v. $$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vecMul_inv_eq_iff -->
**Lemma 10 (Fixed vectors for a matrix and its inverse).** Let $K$ be a field, let $v\in K^n$ be a row vector, and let $H\in\operatorname{GL}_n(K)$. Then
$$ vH^{-1}=v \quad\text{if and only if}\quad vH=v. $$

If $vH^{-1}=v$, then
$$ vH=(vH^{-1})H=v(H^{-1}H)=v. $$
Conversely, if $vH=v$, then
$$ vH^{-1}=(vH)H^{-1}=v(HH^{-1})=v. $$
The invertibility of $H$ is used in both identities $H^{-1}H=I$ and $HH^{-1}=I$.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.exists_row -->
**Theorem 11 (Transitivity on nonzero row vectors).** Let $\mathbb F$ be a finite field, let $n$ be a natural number, and let $v,w\in\mathbb F^n$ be nonzero row vectors. Then there exists $G\in\operatorname{GL}_n(\mathbb F)$ such that
$$ vG=w. $$

Choose indices $k$ and $\ell$ with $v_k\neq0$ and $w_\ell\neq0$. For row vectors $x,y$ and an index $k$ with $x_k,y_k\neq0$, put
$$ c=x_k^{-1}(y-x), \qquad M_{x,y,k}=I+e_k c, $$
where $e_k$ is the $k$-th standard basis column vector and $c$ is regarded as a row vector; thus $e_k c$ is the matrix with $(i,j)$-entry $(e_k)_i c_j$. For every row vector $z$,
$$ zM_{x,y,k}=z+z_k c=z+z_k x_k^{-1}(y-x). $$
In particular, $xM_{x,y,k}=x+x_k x_k^{-1}(y-x)=y$ because $x_k\neq0$. Its inverse is $M_{y,x,k}$: set $d=y_k^{-1}(x-y)$. Then
$$ c+(1+c_k)d=0, $$
because $c_k=x_k^{-1}(y_k-x_k)$, so $1+c_k=y_k/x_k$, and hence
$$ (1+c_k)d=\frac{y_k}{x_k}\frac{1}{y_k}(x-y)=\frac{1}{x_k}(x-y)=-c. $$
Consequently,
$$ M_{x,y,k}M_{y,x,k}
= (I+e_k c)(I+e_k d)
= I+e_k c+e_k d+(e_k c)(e_k d)
= I+e_k c+e_k d+c_k e_k d
= I+e_k(c+d+c_k d)
= I+e_k(c+(1+c_k)d)=I. $$
The same computation with $x$ and $y$ interchanged gives $M_{y,x,k}M_{x,y,k}=I$. Thus $M_{x,y,k}\in\operatorname{GL}_n(\mathbb F)$.

Now let $\mathbf 1$ be the row vector all of whose entries are $1$. Set
$$ A=M_{v,\mathbf 1,k},\qquad C=M_{\mathbf 1,w,\ell}. $$
Then $vA=\mathbf 1$ and $\mathbf 1 C=w$. Therefore
$$ v(AC)=(vA)C=\mathbf 1 C=w. $$
Since $A$ and $C$ are invertible, $AC\in\operatorname{GL}_n(\mathbb F)$, proving the claim.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.cardStabilizerVector -->
**Theorem 12 (Cardinality of the stabilizer of a nonzero row vector).** Let $\mathbb F$ be a finite field, let $q=|\mathbb F|$, let $n$ be a natural number, and let $v\in\mathbb F^n$ be nonzero. Then
$$ \left|\{J\in\operatorname{GL}_n(\mathbb F):vJ=v\}\right|\left(q^n-1\right)=|\operatorname{GL}_n(\mathbb F)|. $$

Consider the action of Definition 9. Its orbit on $v$ is exactly the set of nonzero row vectors. Indeed, if $w\neq0$, Theorem 11 gives $R\in\operatorname{GL}_n(\mathbb F)$ with $vR=w$; then
$$ R^{-1}\cdot v=v(R^{-1})^{-1}=vR=w. $$
Conversely, if $g\cdot v=0$, then $vg^{-1}=0$, and multiplying on the right by $g$ gives $v=0$, contradicting the hypothesis $v\neq0$. Thus the orbit has size $q^n-1$, the number of all row vectors minus the zero vector.

Let
$$ \Sigma_v=\{J\in\operatorname{GL}_n(\mathbb F):J\cdot v=v\}=\{J\in\operatorname{GL}_n(\mathbb F):vJ^{-1}=v\} $$
be the stabilizer of $v$ under the action. By orbit-stabilizer,
$$ |\Sigma_v|\,|\operatorname{Orbit}(v)|=|\operatorname{GL}_n(\mathbb F)|, $$
so
$$ |\Sigma_v|(q^n-1)=|\operatorname{GL}_n(\mathbb F)|. $$
By Lemma 10, for every $J\in\operatorname{GL}_n(\mathbb F)$, $vJ^{-1}=v$ if and only if $vJ=v$. Hence
$$ \Sigma_v=\{J\in\operatorname{GL}_n(\mathbb F):vJ=v\}. $$
Thus the set in the statement equals $\Sigma_v$, so its cardinality is $|\Sigma_v|$, and the desired equality follows.
