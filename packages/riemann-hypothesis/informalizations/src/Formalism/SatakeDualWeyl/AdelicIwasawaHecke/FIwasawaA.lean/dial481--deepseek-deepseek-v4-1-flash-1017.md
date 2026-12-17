---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $L$ be a field, let $\sigma:L\to L$ be a ring endomorphism, and fix a nonnegative integer $n$. All matrices below are $n\times n$ matrices over $L$, and indices range over $\{0,\dots,n-1\}$. Write $r$ for the order-reversing involution on indices, so that $i+j+1=n$ exactly when $j=r(i)$.

The module studies a twisted unitary condition relative to the reversal matrix $J$, defined by
$$
J_{ij}=
\begin{cases}
1,& i+j+1=n,\\
0,& i+j+1\ne n.
\end{cases}
$$
It also studies the associated sesquilinear pairing
$$
H_\sigma(x,y)=\sum_j \sigma\bigl(x_{r(j)}\bigr)y_j
$$
on column vectors $x,y\in L^n$. The central result is that the matrix condition
$$
T_\sigma(M)JM=J,
$$
where $T_\sigma(M)$ is the transpose of the entrywise $\sigma$-twist of $M$, is implied by $M$ preserving $H_\sigma$. The same condition defines the unitary subgroup $\Gamma_\sigma=\{g\in\mathrm{GL}_n(L): T_\sigma(g)Jg=J\}$ of the general linear group, and the module gives an explicit two-sided inverse for every such matrix.

## Definitions and basic lemmas

Define the twisted transpose $T_\sigma(M)$ by
$$
T_\sigma(M)_{ij}=\sigma(M_{ji}).
$$
Define the unitary condition $\mathcal U_\sigma(M)$ by
$$
\mathcal U_\sigma(M)\quad\Longleftrightarrow\quad T_\sigma(M)JM=J.
$$
Define the candidate inverse of $M$ by
$$
\operatorname{Inv}_\sigma(M)=J\,T_\sigma(M)\,J.
$$

**Lemma (entry formula for $J$).** For all indices $i,j$,
$$
J_{ij}=
\begin{cases}
1,& j=r(i),\\
0,& j\ne r(i).
\end{cases}
$$
Indeed, the condition $i+j+1=n$ is equivalent to $j=n-1-i=r(i)$.

**Auxiliary lemma (twisted transpose reverses products).** For all matrices $A,B$,
$$
T_\sigma(AB)=T_\sigma(B)\,T_\sigma(A).
$$
Expanding entries gives
$$
T_\sigma(AB)_{ij}
=\sigma\Bigl(\sum_k A_{jk}B_{ki}\Bigr)
=\sum_k \sigma(A_{jk})\sigma(B_{ki}),
$$
which equals $\sum_k T_\sigma(B)_{ik}T_\sigma(A)_{kj}$; commutativity of multiplication in $L$ identifies the two sums. This lemma uses that $\sigma$ is additive and multiplicative.

**Lemma (Gram identity).** For every matrix $M$ and indices $a,b$,
$$
\bigl(T_\sigma(M)JM\bigr)_{ab}
=H_\sigma(c_a,c_b),
$$
where $c_a$ denotes the $a$-th column of $M$, namely $c_a=(M_{ia})_i$. Indeed, expanding the matrix product and using the entry formula for $J$ shows that the only contributing index is the reversal of the summation index, which is precisely the definition of $H_\sigma$ on the two columns.

**Lemma (pairing with a standard basis vector).** Let $e_p$ be the $p$-th standard basis vector. For every vector $w$,
$$
H_\sigma(e_p,w)=w_{r(p)}.
$$
In the sum defining $H_\sigma$, the factor $e_p(r(j))$ is nonzero only when $j=r(p)$; since $\sigma(1)=1$, the sum collapses to $w_{r(p)}$.

## Isometry criterion

**Theorem.** If a matrix $M$ satisfies
$$
H_\sigma(Mx,My)=H_\sigma(x,y)
$$
for all vectors $x,y\in L^n$, then $\mathcal U_\sigma(M)$ holds.

For the proof, let $c_a=M e_a$ be the $a$-th column of $M$. By the Gram identity,
$$
\bigl(T_\sigma(M)JM\bigr)_{ab}
=H_\sigma(c_a,c_b)
=H_\sigma(Me_a,Me_b).
$$
The isometry hypothesis rewrites the right-hand side as $H_\sigma(e_a,e_b)$, and the standard-basis lemma gives
$$
H_\sigma(e_a,e_b)=e_b(r(a))=
\begin{cases}
1,& b=r(a),\\
0,& b\ne r(a).
\end{cases}
$$
By the entry formula for $J$, this is exactly $J_{ab}$. Hence all matrix entries agree, so $T_\sigma(M)JM=J$.

## Closure under multiplication

**Lemma.** $J^2=\mathbf 1$, where $\mathbf 1$ is the identity matrix.

For the $(i,j)$-entry of $J^2$, the sum over $k$ has only one nonzero term, namely $k=r(i)$. The remaining factor is $J_{r(i),j}$, which equals $1$ exactly when $j=r(r(i))=i$. Thus $J^2$ has the same entries as the identity matrix.

**Theorem.** If $\mathcal U_\sigma(A)$ and $\mathcal U_\sigma(B)$ hold, then $\mathcal U_\sigma(AB)$ holds.

Using the product formula for $T_\sigma$,
$$
T_\sigma(AB)J(AB)
=T_\sigma(B)T_\sigma(A)JAB
=T_\sigma(B)\bigl(T_\sigma(A)JA\bigr)B.
$$
The hypothesis $\mathcal U_\sigma(A)$ replaces $T_\sigma(A)JA$ by $J$, giving
$$
T_\sigma(B)JB.
$$
The hypothesis $\mathcal U_\sigma(B)$ then replaces this by $J$. Hence $T_\sigma(AB)J(AB)=J$.

## The explicit inverse

**Lemma.** If $\mathcal U_\sigma(M)$ holds, then
$$
\operatorname{Inv}_\sigma(M)M=\mathbf 1.
$$
Indeed,
$$
\operatorname{Inv}_\sigma(M)M
=J\,T_\sigma(M)\,J\,M
=J\bigl(T_\sigma(M)JM\bigr)
=JJ
=\mathbf 1,
$$
using the unitary condition and $J^2=\mathbf 1$.

**Lemma.** If $\mathcal U_\sigma(M)$ holds, then
$$
M\operatorname{Inv}_\sigma(M)=\mathbf 1.
$$
The previous lemma shows that $\operatorname{Inv}_\sigma(M)$ is a left inverse of $M$. Over a field, a square matrix with a left inverse is invertible, and its left inverse is its two-sided inverse; therefore $M\operatorname{Inv}_\sigma(M)=\mathbf 1$ as well. The field hypothesis is used here.

## The subgroup of unitary matrices

Let $\Gamma_\sigma=\{g\in\mathrm{GL}_n(L): T_\sigma(g)Jg=J\}$ be the unitary subgroup of $\mathrm{GL}_n(L)$ defined by $\sigma$ and $J$. For every matrix $M$ satisfying $\mathcal U_\sigma(M)$, the pair consisting of $M$ and $\operatorname{Inv}_\sigma(M)$ is a unit of the matrix ring: the two preceding lemmas give both inverse identities. Together with the membership condition $\mathcal U_\sigma(M)$, this constructs an element of $\Gamma_\sigma$. The underlying matrix of this constructed element is exactly $M$.

Conversely, for every element $g\in\Gamma_\sigma$, its underlying matrix satisfies $\mathcal U_\sigma$. Thus the matrices lying in $\Gamma_\sigma$ are precisely those satisfying the twisted unitary condition $T_\sigma(M)JM=J$. The module therefore identifies the subgroup condition with the matrix equation and supplies the explicit inverse $\operatorname{Inv}_\sigma(M)=J\,T_\sigma(M)\,J$ for each such matrix.
