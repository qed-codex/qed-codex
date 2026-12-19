---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/InterlacingSeparation.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the interlacing separation theorem. For an integer sequence $\lambda$ interlaced with an integer sequence $\nu$, one defines the total excess $B(\nu)$, finite interval sets $I_i(b)$, and a product $\Phi(\nu,\nu')$ built from the differences between the entries of $\nu'$ and the shifted points of those intervals. The theorem proves five facts: every interlacing sequence with the same total excess lies in the prescribed intervals; shifted interval sets with distinct indices are disjoint; the self-product $\Phi(\nu,\nu)$ is nonzero and has an explicit absolute bound; and any different interlacing sequence with the same total excess makes the corresponding product vanish.

We use the following notation throughout. Fix a nonnegative integer $n$. Let $\lambda=(\lambda_0,\ldots,\lambda_n)$ and $\nu=(\nu_0,\ldots,\nu_{n-1})$ be integer sequences. We say that $(\lambda,\nu)$ is interlacing if $\lambda$ is nonincreasing and
$$
\lambda_{i+1}\le \nu_i\le \lambda_i
$$
for every $i=0,\ldots,n-1$. Define the total excess
$$
B(\nu)=\sum_{i=0}^{n-1}\bigl(\nu_i-\lambda_{i+1}\bigr),
$$
the gap length
$$
L_i=\lambda_i-\lambda_{i+1},
$$
and, for an integer $b$, the interval set
$$
I_i(b)=\bigl\{y\in\mathbb Z:\lambda_{i+1}\le y\le \lambda_{i+1}+\min(L_i,b)\bigr\}.
$$
For an integer sequence $\eta=(\eta_0,\ldots,\eta_{n-1})$ and an integer $t$, set
$$
E_\eta(t)=\prod_{j=0}^{n-1}\bigl(\eta_j-j-t\bigr).
$$
For integer sequences $\nu$ and $\eta$, define
$$
\Phi(\nu,\eta)
=
\prod_{i=0}^{n-1}\ \prod_{y\in I_i(B(\nu))\setminus\{\nu_i\}}
E_\eta(y-i).
$$
Finally set
$$
W=\lambda_0-\lambda_n+n+1.
$$
All sums and products are over the indicated finite index sets; empty sums and products have their usual values. If $(\lambda,\nu)$ is interlacing, then Lemmas 2 and 3 below show that $\min(L_i,B(\nu))$ is a nonnegative integer; we write $m_i$ for its natural value.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.term_le_B0 -->
**Lemma 1 (A single term of the total excess is bounded by the total excess).**  
Let $(\lambda,\nu)$ be interlacing. For every $i=0,\ldots,n-1$,
$$
\nu_i-\lambda_{i+1}\le B(\nu).
$$

Proof. By interlacing, every summand $\nu_k-\lambda_{k+1}$ is nonnegative. Hence the $i$-th summand is at most the sum of all summands, which is $B(\nu)$.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.loss_bound_nonneg -->
**Lemma 2 (The total excess is nonnegative).**  
Let $(\lambda,\nu)$ be interlacing. Then $B(\nu)\ge0$.

Proof. Each summand $\nu_k-\lambda_{k+1}$ is nonnegative by interlacing, so their sum is nonnegative.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.len_nonneg -->
**Lemma 3 (Each gap length is nonnegative).**  
Let $(\lambda,\nu)$ be interlacing. For every $i=0,\ldots,n-1$, $L_i\ge0$.

Proof. Interlacing gives $\lambda_{i+1}\le\nu_i\le\lambda_i$, hence $\lambda_{i+1}\le\lambda_i$, so $L_i=\lambda_i-\lambda_{i+1}\ge0$.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.mem_Iset_of -->
**Lemma 4 (An interlacing sequence with prescribed total excess lies in the interval sets).**  
Let $(\lambda,\eta)$ be interlacing and suppose $B(\eta)=b$. Then for every $i=0,\ldots,n-1$,
$$
\eta_i\in I_i(b).
$$

Proof. The lower bound $\lambda_{i+1}\le\eta_i$ follows directly from interlacing. For the upper bound, $\eta_i\le\lambda_i$ gives
$$
\eta_i-\lambda_{i+1}\le \lambda_i-\lambda_{i+1}=L_i,
$$
while Lemma 1 gives
$$
\eta_i-\lambda_{i+1}\le B(\eta)=b.
$$
Thus $\eta_i-\lambda_{i+1}\le\min(L_i,b)$, so $\eta_i\le\lambda_{i+1}+\min(L_i,b)$. Hence $\eta_i\in I_i(b)$.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.Iset_disj -->
**Lemma 5 (Shifted interval sets with distinct indices are disjoint).**  
Let $\lambda$ be nonincreasing. For every integer $b$ and distinct $i,j=0,\ldots,n-1$, the shifted sets
$$
I_i(b)-i=\{y-i:y\in I_i(b)\},\qquad I_j(b)-j=\{y-j:y\in I_j(b)\}
$$
are disjoint.

Proof. Suppose $x$ lies in both. Then $x=y-i=z-j$ with $y\in I_i(b)$ and $z\in I_j(b)$. Assume first that $i<j$. From $y\in I_i(b)$ we have $y\ge\lambda_{i+1}$. Also
$$
z\le \lambda_{j+1}+\min(L_j,b)\le \lambda_{j+1}+L_j=\lambda_j.
$$
Since $\lambda$ is nonincreasing and $j\ge i+1$, we have $\lambda_j\le\lambda_{i+1}$. Therefore
$$
y=z+i-j\le \lambda_j+i-j\le \lambda_{i+1}+i-j<\lambda_{i+1},
$$
contradicting $y\ge\lambda_{i+1}$. The case $j<i$ is symmetric. Hence the shifted sets are disjoint.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.sep_self_ne_zero -->
**Lemma 6 (The self-separation product is nonzero).**  
Let $(\lambda,\nu)$ be interlacing. Then
$$
\Phi(\nu,\nu)\ne0.
$$

Proof. It suffices to show that every factor in the defining product is nonzero. Fix $i$ and $y\in I_i(B(\nu))\setminus\{\nu_i\}$. We must show $E_\nu(y-i)\ne0$, i.e. that no factor $\nu_j-j-(y-i)$ vanishes. If $j=i$ and $\nu_i-i-(y-i)=0$, then $y=\nu_i$, contradicting $y\ne\nu_i$. If $j\ne i$ and $\nu_j-j-(y-i)=0$, then
$$
y-i=\nu_j-j.
$$
The left side belongs to $I_i(B(\nu))-i$. The right side belongs to $I_j(B(\nu))-j$, because $\nu_j\in I_j(B(\nu))$ by Lemma 4 applied to $\eta=\nu$ and $b=B(\nu)$. This contradicts the disjointness in Lemma 5, whose nonincreasing hypothesis is supplied by the interlacing of $\lambda$. Hence no factor vanishes, and the product is nonzero.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.card_erase_Iset -->
**Lemma 7 (The cardinality after erasing the interlacing point).**  
Let $(\lambda,\nu)$ be interlacing. For every $i=0,\ldots,n-1$,
$$
\left|I_i(B(\nu))\setminus\{\nu_i\}\right|=m_i.
$$

Proof. By Lemma 4 with $\eta=\nu$ and $b=B(\nu)$, the point $\nu_i$ lies in $I_i(B(\nu))$. The interval $I_i(B(\nu))$ is
$$
[\lambda_{i+1},\lambda_{i+1}+m_i].
$$
Since $m_i\ge0$ by Lemmas 2 and 3, this interval contains $m_i+1$ integers. Erasing the single point $\nu_i$ leaves $m_i$ integers.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.factor_bound -->
**Lemma 8 (Uniform factor bound on interval points).**  
Let $(\lambda,\nu)$ be interlacing. For all $i,j=0,\ldots,n-1$ and every $y\in I_i(B(\nu))$,
$$
\left|\nu_j-j-(y-i)\right|\le W.
$$

Proof. From $y\in I_i(B(\nu))$ and $\min(L_i,B(\nu))\le L_i$, we get
$$
\lambda_{i+1}\le y\le \lambda_{i+1}+L_i=\lambda_i.
$$
Interlacing gives $\lambda_{j+1}\le\nu_j\le\lambda_j$. Since $\lambda$ is nonincreasing, we have
$$
\lambda_n\le\lambda_{j+1},\qquad \lambda_j\le\lambda_0,\qquad
\lambda_n\le\lambda_{i+1},\qquad \lambda_i\le\lambda_0.
$$
Thus
$$
\nu_j-j-(y-i)=(\nu_j-y)+(i-j)
\le \lambda_0-\lambda_n+(n-1),
$$
and similarly
$$
\nu_j-j-(y-i)\ge \lambda_n-\lambda_0-(n-1).
$$
Here we use $0\le i,j\le n-1$, so $i-j\le n-1$ and $i-j\ge-(n-1)$. Therefore the absolute value is at most $\lambda_0-\lambda_n+n-1$, which is at most $W=\lambda_0-\lambda_n+n+1$.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.sep_self_abs -->
**Lemma 9 (Absolute bound for the self-separation product).**  
Let $(\lambda,\nu)$ be interlacing. Then
$$
|\Phi(\nu,\nu)|\le W^{\,n\sum_{i=0}^{n-1}m_i}.
$$

Proof. Since $\lambda$ is nonincreasing, $\lambda_0\ge\lambda_n$, so $W\ge n+1>0$. Fix $i$. By Lemma 7, the inner product over $y\in I_i(B(\nu))\setminus\{\nu_i\}$ has $m_i$ factors. For each such $y$, Lemma 8 gives
$$
|E_\nu(y-i)|
=\prod_{j=0}^{n-1}\left|\nu_j-j-(y-i)\right|
\le W^n.
$$
Hence the absolute value of the inner product is at most
$$
(W^n)^{m_i}=W^{n m_i}.
$$
Multiplying over $i=0,\ldots,n-1$ gives
$$
|\Phi(\nu,\nu)|
\le \prod_{i=0}^{n-1}W^{n m_i}
=W^{\,n\sum_{i=0}^{n-1}m_i}.
$$

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.sep_other_zero -->
**Lemma 10 (Separation against a different interlacing sequence vanishes).**  
Let $(\lambda,\eta)$ be interlacing, suppose $B(\eta)=B(\nu)$, and suppose $\eta\ne\nu$. Then
$$
\Phi(\nu,\eta)=0.
$$

Proof. Since $\eta\ne\nu$, choose $i$ with $\eta_i\ne\nu_i$. By Lemma 4, $\eta_i\in I_i(B(\nu))$. Hence $\eta_i$ belongs to the erased set $I_i(B(\nu))\setminus\{\nu_i\}$. In the inner product defining $\Phi(\nu,\eta)$ for this $i$, take the factor with $y=\eta_i$. Then
$$
E_\eta(\eta_i-i)=\prod_{j=0}^{n-1}\bigl(\eta_j-j-(\eta_i-i)\bigr)
$$
has a zero factor at $j=i$, namely $\eta_i-i-(\eta_i-i)=0$. Thus the inner product is zero, and therefore the whole product $\Phi(\nu,\eta)$ is zero.

The interlacing separation assertion is the following statement: for every $n$, every integer sequence $\lambda$, and every interlacing integer sequence $\nu$, the following five conclusions hold. First, every integer sequence $\eta$ that interlaces with $\lambda$ and satisfies $B(\eta)=B(\nu)$ has $\eta_i\in I_i(B(\nu))$ for all $i$. Second, for all distinct $i,j$, the shifted sets $I_i(B(\nu))-i$ and $I_j(B(\nu))-j$ are disjoint. Third, $\Phi(\nu,\nu)\ne0$. Fourth,
$$
|\Phi(\nu,\nu)|\le W^{\,n\sum_{i=0}^{n-1}m_i}.
$$
Fifth, every integer sequence $\eta$ that interlaces with $\lambda$, satisfies $B(\eta)=B(\nu)$, and satisfies $\eta\ne\nu$ has $\Phi(\nu,\eta)=0$.

<!-- lean: Formalism.LogVandermondeBounds.flipTwoThree.interlacing_separation -->
**Theorem 11 (Interlacing separation).**  
The interlacing separation assertion holds.

Proof. Let $n$, $\lambda$, and $\nu$ be arbitrary with $(\lambda,\nu)$ interlacing. The first conclusion is exactly Lemma 4. The second conclusion is Lemma 5 with $b=B(\nu)$; the required nonincreasing hypothesis on $\lambda$ is part of the interlacing hypothesis. The third conclusion is Lemma 6. The fourth conclusion is Lemma 9. The fifth conclusion is Lemma 10. Thus all five conclusions hold for every interlacing pair $(\lambda,\nu)$, which proves the assertion.
