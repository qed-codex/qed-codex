---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/Mirabolic.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results are the mirabolic Mackey property and the statement that the mirabolic subgroup, together with its upper unitriangular subgroup, forms a Mackey pair. The central construction is an elementary pair of matrices, denoted below by $\mathcal X_{R,s,l,t}$ and $\mathcal Y_{R,s,l,t}$, whose product relation transports one matrix to another by conjugation and shifts the superdiagonal sum by a prescribed nonzero scalar. A nontrivial additive character then detects that shift.

Throughout, $k$ is a field and $n\ge 0$. Matrices are square of size $n+1$ over $k$, with rows and columns indexed by $0,\dots,n$. We write $\delta_{ij}$ for the Kronecker delta. A matrix is upper unitriangular if every diagonal entry is $1$ and every entry strictly below the diagonal is $0$. A matrix is mirabolic if its last row is the standard row vector $(0,\dots,0,1)$, equivalently its last-row entries are $\delta_{j,n}$. The superdiagonal sum of a matrix $R$ is
\[
\sigma(R)=\sum_{i=0}^{n-1} R_{i,i+1}.
\]
For $g$ in the general linear group $GL_{n+1}(k)$, let $\operatorname{mat}(g)$ denote its underlying matrix. Products of general linear elements are ordinary matrix products, and $g^{-1} u g$ denotes the product with factors in that written order.

An additive character from $k$ to a commutative monoid $A$ is a map $\chi:k\to A$ satisfying $\chi(0)=1$ and $\chi(x+y)=\chi(x)\chi(y)$ for all $x,y\in k$. It is nontrivial if it is not the constant character $1$. Every value $\chi(x)$ is a unit, because $\chi(x)\chi(-x)=\chi(0)=1$.

For a group $G$, a subgroup $U\le G$, a commutative monoid $A$, and a function $\phi:G\to A$, we say that $(U,\phi)$ is a Mackey pair if $\phi(1)=1$, the restriction of $\phi$ to $U$ is multiplicative, and for every $g\notin U$ there exists $u\in U$ such that $g^{-1}ug\in U$ and $\phi(g^{-1}ug)\ne\phi(u)$.

<!-- lean: Formalism.EigenvalueLevelCeiling.pairU -->
**Definition 1 (First pair matrix).** For a matrix $R$, indices $s,l\in\{0,\dots,n-1\}$, and scalar $t\in k$, define $\mathcal X_{R,s,l,t}$ by
\[
(\mathcal X_{R,s,l,t})_{ij}=\delta_{ij}+t\,R_{i,l}\,\delta_{j,s+1}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.pairV -->
**Definition 2 (Second pair matrix).** For a matrix $R$, indices $s,l\in\{0,\dots,n-1\}$, and scalar $t\in k$, define $\mathcal Y_{R,s,l,t}$ by
\[
(\mathcal Y_{R,s,l,t})_{ij}=\delta_{ij}+t\,\delta_{i,l}\,R_{s+1,j}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.pairU_apply -->
**Lemma 3 (Entries of the first pair matrix).** For all $i,j$,
\[
(\mathcal X_{R,s,l,t})_{ij}=\delta_{ij}+t\,R_{i,l}\,\delta_{j,s+1}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.pairV_apply -->
**Lemma 4 (Entries of the second pair matrix).** For all $i,j$,
\[
(\mathcal Y_{R,s,l,t})_{ij}=\delta_{ij}+t\,\delta_{i,l}\,R_{s+1,j}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.pair_comm -->
**Lemma 5 (Commutation relation of the pair matrices).** For every matrix $R$, indices $s,l$, and scalar $t$,
\[
\mathcal X_{R,s,l,t}\,R=R\,\mathcal Y_{R,s,l,t}.
\]
Indeed, if $E$ is the matrix with a single $1$ in position $(l,s+1)$, then $\mathcal X_{R,s,l,t}=I+tRE$ and $\mathcal Y_{R,s,l,t}=I+tER$. Hence both sides equal $R+tRER$.

<!-- lean: Formalism.EigenvalueLevelCeiling.pairU_isUniU -->
**Lemma 6 (The first pair matrix is upper unitriangular under a vanishing-row hypothesis).** Assume $l\le s$ and assume that for every row index $j>s$ and every column $b<j$, one has $R_{j,b}=0$. Then for every $t$, the matrix $\mathcal X_{R,s,l,t}$ is upper unitriangular.

For the diagonal, the correction term is nonzero only at row $s+1$; there it is $tR_{s+1,l}$, which vanishes because $s+1>s$ and $l<s+1$. For an entry strictly below the diagonal, the identity term is zero. The correction term can be nonzero only in column $s+1$; then the row index is $>s+1>s$, so the same vanishing-row hypothesis gives $R_{i,l}=0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.pairV_isUniU -->
**Lemma 7 (The second pair matrix is upper unitriangular under the same hypothesis).** Under the hypotheses $l\le s$ and $R_{j,b}=0$ for all $j>s$ and $b<j$, the matrix $\mathcal Y_{R,s,l,t}$ is upper unitriangular for every $t$.

The correction term can affect the diagonal only in row $l$, where it is $tR_{s+1,l}$; this vanishes because $s+1>s$ and $l<s+1$. If an entry lies strictly below the diagonal and the correction term is nonzero, then its row is $l$ and its column is $j<l\le s<s+1$, so the vanishing-row hypothesis gives $R_{s+1,j}=0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.one_castSucc_succ -->
**Lemma 8 (Identity entries on the superdiagonal are zero).** For every $a\in\{0,\dots,n-1\}$, the identity matrix satisfies $I_{a,a+1}=0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.supd_pairU -->
**Lemma 9 (Superdiagonal sum of the first pair matrix).** For every $R,s,l,t$,
\[
\sigma(\mathcal X_{R,s,l,t})=tR_{s,l}.
\]
The identity contributes zero on the superdiagonal. The correction term contributes only when $i=s$, giving $tR_{s,l}$.

<!-- lean: Formalism.EigenvalueLevelCeiling.supd_pairV -->
**Lemma 10 (Superdiagonal sum of the second pair matrix).** For every $R,s,l,t$,
\[
\sigma(\mathcal Y_{R,s,l,t})=tR_{s+1,l+1}.
\]
The identity contributes zero on the superdiagonal. The correction term contributes only when $i=l$, giving $tR_{s+1,l+1}$.

<!-- lean: Formalism.EigenvalueLevelCeiling.exists_gl_of_isUniU -->
**Theorem 11 (Upper unitriangular matrices are invertible).** Every upper unitriangular matrix $M$ over a field $k$ is the underlying matrix of some element of $GL_{n+1}(k)$. Since $M$ is upper triangular with all diagonal entries equal to $1$, its determinant is $1$, hence nonzero, so $M$ is invertible.

<!-- lean: Formalism.EigenvalueLevelCeiling.supd_one -->
**Lemma 12 (Superdiagonal sum of the identity).** The identity matrix satisfies $\sigma(I)=0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.supd_mul -->
**Lemma 13 (Superdiagonal sums add under multiplication of upper unitriangular matrices).** If $B$ and $C$ are upper unitriangular, then
\[
\sigma(BC)=\sigma(B)+\sigma(C).
\]
For fixed $i$, the entry $(BC)_{i,i+1}$ is $\sum_j B_{i,j}C_{j,i+1}$. Since $B$ is upper unitriangular, $B_{i,j}=0$ for $j<i$. Since $C$ is upper unitriangular, $C_{j,i+1}=0$ for $j>i+1$. Thus only $j=i$ and $j=i+1$ contribute, and the diagonal entries equal $1$, so the entry is $C_{i,i+1}+B_{i,i+1}$. Summing over $i$ gives the claim.

<!-- lean: Formalism.EigenvalueLevelCeiling.isMirab_of_isUniU -->
**Lemma 14 (Upper unitriangular matrices are mirabolic).** If $B$ is upper unitriangular, then its last row is the standard row vector $(0,\dots,0,1)$. The final diagonal entry is $1$, and every entry to its left lies strictly below the diagonal, hence is $0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.exists_bad -->
**Lemma 15 (A bad row and a bad entry).** Let $H$ be a matrix whose last row is standard, and suppose $H$ is not upper unitriangular. Then there exist $s,l\in\{0,\dots,n-1\}$ with $l\le s$ such that:
1. for every row index $j>s$, one has $H_{j,j}=1$ and $H_{j,b}=0$ for all $b<j$;
2. $H_{s,l}\ne \delta_{l,s}$.

Call a row $j$ bad if it fails to have diagonal entry $1$ and all entries below the diagonal zero. Since $H$ is not upper unitriangular, some row is bad. The last row is not bad because it is standard. Let $s$ be the largest bad row; then every row $j>s$ is good. If $H_{s,s}\ne 1$, take $l=s$. If $H_{s,s}=1$, then badness of row $s$ gives some $b<s$ with $H_{s,b}\ne0$, and we take $l=b$. In both cases $l\le s$ and $H_{s,l}\ne\delta_{l,s}$.

<!-- lean: Formalism.EigenvalueLevelCeiling.mirabolic_mackey_pair -->
**Theorem 16 (Existence of a conjugating pair with changed character).** Let $k$ be a finite field, let $A$ be a commutative monoid, and let $\chi:k\to A$ be a nontrivial additive character. Let $H\in GL_{n+1}(k)$ have mirabolic underlying matrix $\operatorname{mat}(H)$, and suppose $\operatorname{mat}(H)$ is not upper unitriangular. Then there exists $G\in GL_{n+1}(k)$ such that $\operatorname{mat}(G)$ is upper unitriangular, $\operatorname{mat}(H^{-1}GH)$ is upper unitriangular, and
\[
\chi\!\left(\sigma(\operatorname{mat}(H^{-1}GH))\right)
\ne
\chi\!\left(\sigma(\operatorname{mat}(G))\right).
\]

Apply Lemma 15 to $\operatorname{mat}(H)$, obtaining $s,l$ with $l\le s$ and the good-row condition above. Set
\[
c=\delta_{l,s}-\operatorname{mat}(H)_{s,l}.
\]
By the bad-entry conclusion, $c\ne0$. Since $\chi$ is nontrivial, choose $x\in k$ with $\chi(x)\ne1$, and set $t=x/c$. Let $G$ be an element of $GL_{n+1}(k)$ with underlying matrix $\mathcal X_{\operatorname{mat}(H),s,l,t}$; this exists by Lemma 11, since Lemma 6 shows that this matrix is upper unitriangular. Lemma 5 gives
\[
\mathcal X_{\operatorname{mat}(H),s,l,t}\,\operatorname{mat}(H)
=
\operatorname{mat}(H)\,\mathcal Y_{\operatorname{mat}(H),s,l,t}.
\]
Multiplying on the left by $\operatorname{mat}(H)^{-1}$ shows that $\operatorname{mat}(H^{-1}GH)$ is $\mathcal Y_{\operatorname{mat}(H),s,l,t}$, which is upper unitriangular by Lemma 7.

By Lemma 9 and Lemma 10,
\[
\sigma(\operatorname{mat}(G))=t\,\operatorname{mat}(H)_{s,l},
\qquad
\sigma(\operatorname{mat}(H^{-1}GH))=t\,\operatorname{mat}(H)_{s+1,l+1}.
\]
The good-row condition gives $\operatorname{mat}(H)_{s+1,l+1}=\delta_{l,s}$. Hence
\[
\sigma(\operatorname{mat}(H^{-1}GH))
=
\sigma(\operatorname{mat}(G))+t(\delta_{l,s}-\operatorname{mat}(H)_{s,l})
=
\sigma(\operatorname{mat}(G))+x.
\]
Therefore
\[
\chi(\sigma(\operatorname{mat}(H^{-1}GH)))
=
\chi(\sigma(\operatorname{mat}(G)))\,\chi(x).
\]
If the two character values were equal, cancellation by the unit $\chi(\sigma(\operatorname{mat}(G)))$ would give $\chi(x)=1$, contradiction.

<!-- lean: Formalism.EigenvalueLevelCeiling.mirabolic_is_mackey -->
**Theorem 17 (The mirabolic subgroup is a Mackey pair).** Let $k$ be a finite field, let $A$ be a commutative monoid, and let $\chi:k\to A$ be a nontrivial additive character. Let $P\le GL_{n+1}(k)$ be a subgroup such that, for every $g\in GL_{n+1}(k)$,
\[
g\in P \quad\Longleftrightarrow\quad \operatorname{mat}(g)\text{ is mirabolic}.
\]
Let $U\le P$ be a subgroup such that, for every $p\in P$,
\[
p\in U \quad\Longleftrightarrow\quad \operatorname{mat}(p)\text{ is upper unitriangular}.
\]
Define $\phi:P\to A$ by $\phi(p)=\chi(\sigma(\operatorname{mat}(p)))$. Then $(U,\phi)$ is a Mackey pair.

First, $\phi(1_P)=\chi(\sigma(I))=\chi(0)=1$ by Lemma 12. Second, if $u,u'\in U$, then $\operatorname{mat}(u)$ and $\operatorname{mat}(u')$ are upper unitriangular by the defining property of $U$. Their product has underlying matrix $\operatorname{mat}(u)\operatorname{mat}(u')$, so Lemma 13 gives
\[
\sigma(\operatorname{mat}(uu'))=\sigma(\operatorname{mat}(u))+\sigma(\operatorname{mat}(u')).
\]
Since $\chi$ is additive,
\[
\phi(uu')=\phi(u)\phi(u').
\]
Finally, let $p\in P$ with $p\notin U$. Then $\operatorname{mat}(p)$ is mirabolic by the defining property of $P$, and it is not upper unitriangular by the defining property of $U$. Because $k$ is finite and $\chi$ is nontrivial, Theorem 16 applies to $p$ and gives $G\in GL_{n+1}(k)$ such that $\operatorname{mat}(G)$ is upper unitriangular, $\operatorname{mat}(p^{-1}Gp)$ is upper unitriangular, and
\[
\chi(\sigma(\operatorname{mat}(p^{-1}Gp)))
\ne
\chi(\sigma(\operatorname{mat}(G))).
\]
Since $\operatorname{mat}(G)$ is upper unitriangular, Lemma 14 shows that $G$ is mirabolic, so $G\in P$ by the defining property of $P$. Thus $G$ may be viewed as an element $u$ of $P$, and the defining property of $U$ gives $u\in U$. The conjugate $p^{-1}up$ lies in $P$ because $P$ is a subgroup. Its underlying matrix is $\operatorname{mat}(p^{-1}Gp)$, which is upper unitriangular, so $p^{-1}up\in U$ by the defining property of $U$. The displayed character inequality is exactly
\[
\phi(p^{-1}up)\ne\phi(u).
\]
Hence $(U,\phi)$ is a Mackey pair.
