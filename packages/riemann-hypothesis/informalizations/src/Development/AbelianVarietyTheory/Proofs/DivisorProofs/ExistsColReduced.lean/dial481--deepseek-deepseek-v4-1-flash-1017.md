---
module: "src/Development/AbelianVarietyTheory/Proofs/DivisorProofs/ExistsColReduced.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $F$ be a field and let $n\ge 0$. Write $\mathrm{GL}_n(F)$ for the group of invertible $n\times n$ matrices over $F$, with rows and columns indexed by $\{0,\dots,n-1\}$ in the usual order. Let $U_n(F)$ be the subgroup of upper unitriangular matrices: those invertible matrices whose entries below the diagonal are zero and whose diagonal entries are all $1$.

<!-- lean: GlobalTheory.FinGL.Bruhat.mono -->
For a permutation $\tau$ of $\{0,\dots,n-1\}$ and nonzero scalars $d_c\in F^\times$, define the monomial matrix $M(\tau,d)$ by

$$
M(\tau,d)_{a,c}=
\begin{cases}
d_c,& a=\tau(c),\\
0,& a\ne \tau(c).
\end{cases}
$$

Thus its $c$-th column has a single nonzero entry $d_c$, placed in row $\tau(c)$.

The main result is the Bruhat decomposition for $\mathrm{GL}_n(F)$: every invertible matrix $g$ can be written as

$$
g=u\,M(\tau,d)\,u'
$$

with $u,u'\in U_n(F)$, and the monomial factor $M(\tau,d)$ is uniquely determined by $g$. The proof has two parts. First, column reduction by upper unitriangular column operations produces a matrix whose columns have lowest nonzero entries in distinct rows. Second, a comparison of entries shows that the monomial middle factor is unique.

## Auxiliary lemmas

<!-- lean: GlobalTheory.FinGL.Bruhat.perm_eq_of_le -->
**Lemma 1 (permutation bounded by the identity).** Let $\tau$ be a permutation of $\{0,\dots,n-1\}$. If $\tau(b)\le b$ for every $b$, then $\tau(b)=b$ for every $b$.

Indeed, since $\tau$ is a permutation,

$$
\sum_{b}\tau(b)=\sum_{b} b.
$$

The inequality $\tau(b)\le b$ holds termwise, so equality of the sums forces $\tau(b)=b$ for every $b$.

<!-- lean: GlobalTheory.FinGL.Bruhat.mul_mono -->
**Lemma 2 (right multiplication by a monomial matrix).** For any matrix $A$ and any monomial matrix $M(\tau,d)$,

$$
(A\,M(\tau,d))_{a,c}=A_{a,\tau(c)}\,d_c.
$$

The sum defining the matrix product has only one nonzero contribution, coming from the row $\tau(c)$ of the monomial matrix.

<!-- lean: GlobalTheory.FinGL.Bruhat.mono_mul -->
**Lemma 3 (left multiplication by a monomial matrix).** For any matrix $A$,

$$
(M(\tau,d)\,A)_{a,c}=d_{\tau^{-1}(a)}\,A_{\tau^{-1}(a),c}.
$$

Again only one term in the matrix product survives, this time the one corresponding to the inverse permutation at row $a$.

<!-- lean: GlobalTheory.FinGL.Bruhat.mem_unip_of -->
**Lemma 4 (upper triangular matrices with diagonal $1$).** If an $n\times n$ matrix $A$ satisfies $A_{i,j}=0$ whenever $j<i$, and $A_{i,i}=1$ for every $i$, then $A$ is the underlying matrix of an element of $U_n(F)$.

Since $A$ is upper triangular, its determinant is the product of its diagonal entries, hence equals $1$. Therefore $A$ is invertible. Its zero pattern and diagonal entries make it upper unitriangular, so it lies in $U_n(F)$.

<!-- lean: GlobalTheory.FinGL.Bruhat.mono_unique -->
**Lemma 5 (uniqueness of the monomial factor).** Suppose $u,u'\in U_n(F)$, and suppose $M(\tau,d)$ and $M(\tau',d')$ are monomial matrices. If

$$
u\,M(\tau,d)=M(\tau',d')\,u',
$$

then $(\tau,d)=(\tau',d')$.

Compare the $(\tau(b),b)$-entry of both sides. By Lemma 2, the left side equals

$$
u_{\tau(b),\tau(b)}\,d_b=d_b,
$$

because $u$ has diagonal entries $1$. By Lemma 3, the right side equals

$$
d'_{\tau'^{-1}(\tau(b))}\,u'_{\tau'^{-1}(\tau(b)),b}.
$$

Thus

$$
d_b=d'_{\tau'^{-1}(\tau(b))}\,u'_{\tau'^{-1}(\tau(b)),b}.
$$

Let $\rho=\tau'^{-1}\circ\tau$. If $b<\rho(b)$, then $u'_{\rho(b),b}=0$, since $u'$ is upper triangular and $\rho(b)$ lies strictly below $b$. The displayed equality would then give $d_b=0$, impossible because $d_b\in F^\times$. Hence $\rho(b)\le b$ for every $b$. By Lemma 1, $\rho(b)=b$ for every $b$, so $\tau(b)=\tau'(b)$. Substituting $\rho(b)=b$ into the displayed equality and using $u'_{b,b}=1$, we obtain $d_b=d'_b$. Therefore $(\tau,d)=(\tau',d')$.

## Column reduction

<!-- lean: GlobalTheory.FinGL.Bruhat.exists_col_reduced -->
**Lemma 6 (column-reduced form).** For every $g\in\mathrm{GL}_n(F)$, there exist $v\in U_n(F)$ and a permutation $\sigma$ such that, for $H=gv$,

$$
H_{\sigma(c),c}\ne 0
$$

for every column $c$, and

$$
H_{a,c}=0 \qquad\text{whenever }\sigma(c)<a.
$$

Thus each column has a nonzero entry in row $\sigma(c)$, and all entries below that row vanish.

Consider all pairs $(v,f)$, where $v\in U_n(F)$ and $f\colon\{0,\dots,n-1\}\to\mathbb N$, such that

$$
H_{a,c}=0 \qquad\text{whenever } f(c)\le a,
$$

where $H=gv$. Such pairs exist: for example, take $v$ to be the identity and $f(c)=n$ for all $c$, in which case the condition is vacuous. Among all such pairs, choose one for which the sum $\sum_c f(c)$ is minimal.

Since $H$ is invertible, no column of $H$ is zero. Therefore $f(c)>0$ for every $c$; if $f(c)=0$, then every entry of column $c$ would vanish.

We claim that for any $v'\in U_n(F)$ such that $H'=gv'$ satisfies $H'_{a,c}=0$ whenever $f(c)\le a$, and for every column $c$, there exists a (necessarily unique) row $a\in\{0,\dots,n-1\}$ with $a+1=f(c)$ and $H'_{a,c}\ne 0$. Indeed, if no such row existed, then replacing $f(c)$ by $f(c)-1$ and leaving all other values unchanged would still satisfy the zero condition for $H'$ (using $f(c)>0$; note that if $f(c)>n$, no row $a\in\{0,\dots,n-1\}$ equals $f(c)-1$, so the condition remains satisfied), while strictly decreasing $\sum_k f(k)$, contradicting minimality. Applying this to $H=gv$, there is a unique row $s(c)\in\{0,\dots,n-1\}$ with

$$
s(c)+1=f(c)
$$

and

$$
H_{s(c),c}\ne 0.
$$

We now show that $s$ is injective. Suppose $k<c$ and $s(k)=s(c)$. Then $f(k)=f(c)$. Since $H_{s(c),k}\ne 0$, we may form

$$
\alpha=-\frac{H_{s(c),c}}{H_{s(c),k}}\in F.
$$

Let $T$ be the elementary matrix equal to the identity except for the entry $\alpha$ in row $k$, column $c$. Because $k<c$, this matrix is upper unitriangular, so $T\in U_n(F)$. Put $H'=HT$. Then only column $c$ changes:

$$
H'_{a,c}=H_{a,c}+\alpha H_{a,k}.
$$

For every $a\ge f(c)=f(k)$, both $H_{a,c}$ and $H_{a,k}$ vanish, so $H'_{a,c}=0$. Thus $H'$ still satisfies the same zero condition with the same function $f$. But by the choice of $\alpha$,

$$
H'_{s(c),c}=0.
$$

This contradicts the previous paragraph applied to the matrix $H'=g(vT)$, since $vT\in U_n(F)$ and the same minimizing function $f$ still works. Therefore $s$ is injective. Since the finite set $\{0,\dots,n-1\}$ is mapped injectively to itself, $s$ is bijective. Let $\sigma$ be the corresponding permutation. Then $H_{\sigma(c),c}\ne 0$. Moreover, if $\sigma(c)<a$, then $f(c)=\sigma(c)+1\le a$, so $H_{a,c}=0$. This proves the lemma.

## Existence of the decomposition

<!-- lean: GlobalTheory.FinGL.Bruhat.exists_decomp -->
**Lemma 7 (existence of a Bruhat decomposition).** For every $g\in\mathrm{GL}_n(F)$, there exist $u,u'\in U_n(F)$, a permutation $\sigma$, and nonzero scalars $d_c\in F^\times$ such that

$$
g=u\,M(\sigma,d)\,u'.
$$

Apply Lemma 6 to $g$, obtaining $v\in U_n(F)$, a permutation $\sigma$, and $H=gv$ such that $H_{\sigma(c),c}\ne 0$ and $H_{a,c}=0$ whenever $\sigma(c)<a$. Define

$$
d_c=H_{\sigma(c),c}\in F^\times
$$

and define a matrix $u$ by

$$
u_{a,b}=\frac{H_{a,\sigma^{-1}(b)}}{H_{b,\sigma^{-1}(b)}}.
$$

The denominator is nonzero because $H_{b,\sigma^{-1}(b)}=H_{\sigma(\sigma^{-1}(b)),\sigma^{-1}(b)}\ne 0$ by the column-reduction property. For $a>b$, the numerator vanishes by the column-reduction property, since $\sigma(\sigma^{-1}(b))=b<a$. Thus $u$ is upper triangular. Its diagonal entries are $1$, so $u\in U_n(F)$ by Lemma 4.

For every $a,c$, using Lemma 2,

$$
(u\,M(\sigma,d))_{a,c}
=u_{a,\sigma(c)}\,d_c
=\frac{H_{a,c}}{H_{\sigma(c),c}}\,H_{\sigma(c),c}
=H_{a,c}.
$$

Hence $u\,M(\sigma,d)=H=gv$. Since $v\in U_n(F)$, also $v^{-1}\in U_n(F)$, and therefore

$$
g=u\,M(\sigma,d)\,v^{-1}.
$$

Taking $u'=v^{-1}$ gives the desired decomposition.

## The Bruhat decomposition

<!-- lean: GlobalTheory.FinGL.Bruhat.bruhat -->
**Theorem (Bruhat decomposition).** For every $g\in\mathrm{GL}_n(F)$, there is a unique pair $(\tau,d)$, where $\tau$ is a permutation of $\{0,\dots,n-1\}$ and $d_c\in F^\times$ for every $c$, such that

$$
g=u\,M(\tau,d)\,u'
$$

for some $u,u'\in U_n(F)$. Equivalently, every invertible matrix has a Bruhat decomposition, and the monomial middle factor is unique.

Existence is Lemma 7. For uniqueness, suppose

$$
g=u\,M(\tau,d)\,u'=v\,M(\tau',d')\,v'
$$

with $u,u',v,v'\in U_n(F)$. Rearranging the equality gives

$$
(u^{-1}v)\,M(\tau',d')=M(\tau,d)\,(u'v'^{-1}).
$$

Since $U_n(F)$ is a subgroup, both $u^{-1}v$ and $u'v'^{-1}$ lie in $U_n(F)$. By Lemma 5, applied to the monomial factors $M(\tau',d')$ and $M(\tau,d)$, we obtain $(\tau',d')=(\tau,d)$. Thus the monomial factor is unique.
