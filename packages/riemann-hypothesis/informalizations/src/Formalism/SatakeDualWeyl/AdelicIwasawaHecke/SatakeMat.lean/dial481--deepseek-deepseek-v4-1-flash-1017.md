---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SatakeMat.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs the explicit upper-triangular coset representatives $G(\pi,S,c)=(1+N(S,c))D(\pi,S)$ for the Satake double cosets in $\mathrm{GL}_n(L)$ and establishes their matrix, double-coset, and integrality properties. The main results are: the cardinality of the set of upper off-diagonal Satake pairs $\mathcal P(S)$ equals the inversion count $\nu(I_n,S)$; every representative $G(\pi,S,c)$ lies in the double coset $\Gamma_O D_j(\pi)\Gamma_O$ with $j=|S|$; integrality of $G(\pi,S,c)^{-1}G(\pi,S',c')$ forces $S\subseteq S'$ when $\pi^{-1}\notin O$ and forces $\pi^{-1}(c'_p-c_p)\in O$ when $S=S'$; and consequently the residue-parametrized representatives $R_{\varpi,j}(S,r)$ are pairwise distinct modulo $\Gamma_O$.

Throughout, let $L$ be a field, let $O\subseteq L$ be a subring, and let $n$ be a natural number. Write $I_n=\{0,\ldots,n-1\}$ for the ordered index set, and write $\mathrm{GL}_n(L)$ for the general linear group of $n\times n$ matrices over $L$. For a unit $g\in\mathrm{GL}_n(L)$, we also write $g$ for its underlying matrix. Let $\Gamma_O\subseteq \mathrm{GL}_n(L)$ be the image of the natural coefficient-extension map from the general linear group of matrices over $O$ to $\mathrm{GL}_n(L)$; this is the integral general linear subgroup.

For finite subsets $T,S$ of an ordered set, define
\[
\nu(T,S)=\sum_{a\in S}\#\{l\in T\setminus S: a<l\}.
\]
For a natural number $j$ and $\pi\in L$, let $D_j(\pi)$ be the $n\times n$ diagonal matrix whose $i$-th diagonal entry is $\pi$ if $i<j$ and is $1$ otherwise, where $i<j$ is understood through the natural value of $i\in I_n$.

<!-- lean: Formalism.UG.P.satakePairs -->
**Definition 1 (Satake pairs).** For a subset $S\subseteq I_n$, let
\[
\mathcal P(S)=\{(a,l)\in I_n^2: a\in S,\ l\notin S,\ a<l\}.
\]
Thus $\mathcal P(S)$ consists of the upper off-diagonal pairs whose row lies in $S$ and whose column lies outside $S$.

<!-- lean: Formalism.UG.P.satakePairs_card -->
**Theorem 2 (Counting Satake pairs).** For every $S\subseteq I_n$,
\[
\#\mathcal P(S)=\nu(I_n,S).
\]
Indeed, partition the pairs by their first coordinate $a\in S$; for each such $a$, the second coordinate runs over exactly the elements $l\notin S$ with $a<l$.

<!-- lean: Formalism.UG.P.satakeN -->
**Definition 3 (Upper nilpotent coefficient matrix).** For $S\subseteq I_n$ and a function $c:\mathcal P(S)\to O$, define the $n\times n$ matrix $N(S,c)$ over $L$ by
\[
N(S,c)_{a,l}=
\begin{cases}
c_{a,l}, & (a,l)\in\mathcal P(S),\\
0, & (a,l)\notin\mathcal P(S),
\end{cases}
\]
where $c_{a,l}$ denotes $c(a,l)$ regarded as an element of $L$.

<!-- lean: Formalism.UG.P.satakeN_mem -->
**Lemma 4 (Entries of the coefficient matrix).** For every $S$, every $c:\mathcal P(S)\to O$, and all $a,l\in I_n$, the entry $N(S,c)_{a,l}$ lies in $O$. This is immediate from the definition, since $c_{a,l}\in O$ and $0\in O$.

<!-- lean: Formalism.UG.P.satakeN_mul_self -->
**Lemma 5 (Two coefficient matrices multiply to zero).** For any $c,c':\mathcal P(S)\to O$,
\[
N(S,c)N(S,c')=0.
\]
Indeed, the $(a,l)$-entry is $\sum_{b}N(S,c)_{a,b}N(S,c')_{b,l}$. If $b\in S$, then $N(S,c)_{a,b}=0$ because its column index $b$ must lie outside $S$; if $b\notin S$, then $N(S,c')_{b,l}=0$ because its row index $b$ must lie in $S$. Hence every summand vanishes.

<!-- lean: Formalism.UG.P.satakeN_mul_diag -->
**Lemma 6 (Diagonal of a product of coefficient matrices).** For any $S,S'\subseteq I_n$, any $c:\mathcal P(S)\to O$, any $c':\mathcal P(S')\to O$, and every $a\in I_n$,
\[
(N(S,c)N(S',c'))_{a,a}=0.
\]
For the sum over $b$, if $a<b$ then the second factor $N(S',c')_{b,a}$ vanishes because it would require $b<a$; if $a\not<b$, then the first factor $N(S,c)_{a,b}$ vanishes because it requires $a<b$. Thus all terms are zero.

<!-- lean: Formalism.UG.P.satakeN_diag -->
**Lemma 7 (Diagonal of the coefficient matrix).** For every $S$, every $c:\mathcal P(S)\to O$, and every $a\in I_n$,
\[
N(S,c)_{a,a}=0.
\]
This follows because the defining condition for a nonzero entry includes $a<a$, which is impossible.

<!-- lean: Formalism.UG.P.satakeN_lower -->
**Lemma 8 (Lower entries of the coefficient matrix).** If $l<a$, then
\[
N(S,c)_{a,l}=0.
\]
Indeed, a nonzero entry would require $a<l$, contradicting $l<a$.

<!-- lean: Formalism.UG.P.satakeD -->
**Definition 9 (Diagonal matrix attached to a subset).** For $\pi\in L$ and $S\subseteq I_n$, let $D(\pi,S)$ be the diagonal matrix with
\[
D(\pi,S)_{a,a}=
\begin{cases}
\pi, & a\in S,\\
1, & a\notin S.
\end{cases}
\]

<!-- lean: Formalism.UG.P.satakeD_mul_inv -->
**Lemma 10 (First inverse identity for the diagonal matrix).** If $\pi\neq 0$ and $S\subseteq I_n$, then
\[
D(\pi,S)D(\pi^{-1},S)=1.
\]
On each diagonal entry, the product is $\pi\pi^{-1}=1$ if the index lies in $S$, and $1\cdot 1=1$ otherwise. The hypothesis $\pi\neq 0$ is used exactly to make $\pi^{-1}$ exist.

<!-- lean: Formalism.UG.P.satakeD_inv_mul -->
**Lemma 11 (Second inverse identity for the diagonal matrix).** If $\pi\neq 0$ and $S\subseteq I_n$, then
\[
D(\pi^{-1},S)D(\pi,S)=1.
\]
The proof is the same diagonal computation as in Lemma 10.

<!-- lean: Formalism.UG.P.satakeGL -->
**Definition 12 (Satake matrix).** For $\pi\in L$ with $\pi\neq 0$, for $S\subseteq I_n$, and for $c:\mathcal P(S)\to O$, define
\[
G(\pi,S,c)=(1+N(S,c))D(\pi,S)\in \mathrm{GL}_n(L).
\]
Its inverse is
\[
G(\pi,S,c)^{-1}=D(\pi^{-1},S)(1-N(S,c)).
\]
Indeed, $N(S,c)^2=0$ by Lemma 5, so $(1+N(S,c))(1-N(S,c))=1$ and $(1-N(S,c))(1+N(S,c))=1$; the inverse of $D(\pi,S)$ is $D(\pi^{-1},S)$ by Lemmas 10 and 11.

<!-- lean: Formalism.UG.P.satakeGL_apply -->
**Lemma 13 (Entries of the Satake matrix).** For all $a,l\in I_n$,
\[
G(\pi,S,c)_{a,l}
=
\bigl(\delta_{a,l}+N(S,c)_{a,l}\bigr)
\begin{cases}
\pi, & l\in S,\\
1, & l\notin S.
\end{cases}
\]
This is the usual formula for right multiplication by a diagonal matrix: the $l$-th column is scaled by the $l$-th diagonal entry of $D(\pi,S)$.

<!-- lean: Formalism.UG.P.satakeGL_lower -->
**Lemma 14 (Lower entries of the Satake matrix).** If $l<a$, then
\[
G(\pi,S,c)_{a,l}=0.
\]
For $l<a$, the Kronecker term $\delta_{a,l}$ is zero, and $N(S,c)_{a,l}=0$ by Lemma 8; hence the product is zero.

<!-- lean: Formalism.UG.P.satakeGL_diag -->
**Lemma 15 (Diagonal of the Satake matrix).** For every $a\in I_n$,
\[
G(\pi,S,c)_{a,a}=
\begin{cases}
\pi, & a\in S,\\
1, & a\notin S.
\end{cases}
\]
Here $\delta_{a,a}=1$ and $N(S,c)_{a,a}=0$ by Lemma 7.

<!-- lean: Formalism.UG.P.satake_mem_glint -->
**Lemma 16 (Integrality criterion).** Let $g\in\mathrm{GL}_n(L)$. If every entry of $g$ and every entry of $g^{-1}$ lies in $O$, then $g\in\Gamma_O$. Indeed, form matrices $M,M'$ over $O$ with those entries. The coefficient-extension map from matrices over $O$ to matrices over $L$ is injective because $O\subseteq L$. The images of $M$ and $M'$ are $g$ and $g^{-1}$, so $MM'=1$ and $M'M=1$ over $O$. Thus $M$ is a unit over $O$ mapping to $g$, so $g\in\Gamma_O$.

<!-- lean: Formalism.UG.P.satake_glint_entry -->
**Lemma 17 (Entries of integral elements).** If $g\in\Gamma_O$, then every entry of $g$ lies in $O$. Indeed, $g$ is the image of a unit over $O$, so its entries are images of elements of $O$.

<!-- lean: Formalism.UG.P.satakeU -->
**Definition 18 (Unipotent factor).** For $S\subseteq I_n$ and $c:\mathcal P(S)\to O$, define
\[
U(S,c)=1+N(S,c)\in\mathrm{GL}_n(L).
\]
Since $N(S,c)^2=0$ by Lemma 5, its inverse is $1-N(S,c)$.

<!-- lean: Formalism.UG.P.satakeU_mem -->
**Lemma 19 (The unipotent factor is integral).** For every $S$ and $c:\mathcal P(S)\to O$,
\[
U(S,c)\in\Gamma_O.
\]
The entries of $U(S,c)=1+N(S,c)$ and of its inverse $1-N(S,c)$ are sums or differences of $0$, $1$, and entries of $N(S,c)$. By Lemma 4 all entries of $N(S,c)$ lie in $O$, and $O$ is closed under addition and subtraction and contains $0,1$. Lemma 16 then gives $U(S,c)\in\Gamma_O$.

<!-- lean: Formalism.UG.P.satakeP -->
**Definition 20 (Permutation matrix).** For a permutation $\sigma$ of $I_n$, let $P(\sigma)\in\mathrm{GL}_n(L)$ be the permutation matrix whose row $a$ has a single $1$ in column $\sigma(a)$ and zeros elsewhere. Its inverse is $P(\sigma^{-1})$.

<!-- lean: Formalism.UG.P.permMatrix_mem_integralGL -->
**Lemma 21 (Permutation matrices are integral).** For every permutation $\sigma$ of $I_n$,
\[
P(\sigma)\in\Gamma_O.
\]
The entries of $P(\sigma)$ and of $P(\sigma^{-1})$ are all $0$ or $1$, hence lie in $O$; Lemma 16 applies.

<!-- lean: Formalism.UG.P.satake_exists_perm -->
**Lemma 22 (Permutation moving a subset to an initial segment).** For every $S\subseteq I_n$, there exists a permutation $\sigma$ of $I_n$ such that for every $a\in I_n$,
\[
a\in S \iff \sigma(a)<|S|.
\]
Indeed, identify $S$ with the initial segment $\{0,\ldots,|S|-1\}$ by a bijection, extend that bijection to a permutation of $I_n$ by matching the complement of $S$ with the remaining indices, and use $|S|\le n$.

<!-- lean: Formalism.UG.P.satakeGL_mem_doset -->
**Theorem 23 (Double-coset form of the Satake matrix).** Let $\pi\neq 0$, let $S\subseteq I_n$, and let $c:\mathcal P(S)\to O$. There exist $u,v\in\Gamma_O$ such that
\[
G(\pi,S,c)=u\,D_{|S|}(\pi)\,v
\]
as matrices over $L$. More explicitly, choose $\sigma$ as in Lemma 22. Then conjugation by $P(\sigma)$ sends the diagonal matrix $D_{|S|}(\pi)$ to $D(\pi,S)$, because the $(a,a)$-entry of $P(\sigma)D_{|S|}(\pi)P(\sigma^{-1})$ is the $(\sigma(a),\sigma(a))$-entry of $D_{|S|}(\pi)$ (so the diagonal entry at $\sigma(a)$ moves to position $a$), and by Lemma 22 this is $\pi$ exactly when $a\in S$. Hence
\[
G(\pi,S,c)=U(S,c)P(\sigma)D_{|S|}(\pi)P(\sigma^{-1}).
\]
By Lemma 19, $U(S,c)\in\Gamma_O$, and by Lemma 21, $P(\sigma),P(\sigma^{-1})\in\Gamma_O$. Thus $u=U(S,c)P(\sigma)$ and $v=P(\sigma^{-1})$ lie in $\Gamma_O$.

<!-- lean: Formalism.UG.P.satakeGL_inv_mul_apply -->
**Theorem 24 (Entries of an inverse product).** Let $\pi\neq 0$, let $S,S'\subseteq I_n$, let $c:\mathcal P(S)\to O$, let $c':\mathcal P(S')\to O$, and let $a,l\in I_n$. Then
\[
\bigl(G(\pi,S,c)^{-1}G(\pi,S',c')\bigr)_{a,l}
=
\begin{cases}
\pi^{-1}, & a\in S,\\
1, & a\notin S,
\end{cases}
\cdot
\bigl((1-N(S,c))(1+N(S',c'))\bigr)_{a,l}
\cdot
\begin{cases}
\pi, & l\in S',\\
1, & l\notin S'.
\end{cases}
\]
This follows by substituting the inverse formula from Definition 12,
\[
G(\pi,S,c)^{-1}G(\pi,S',c')
=
D(\pi^{-1},S)(1-N(S,c))(1+N(S',c'))D(\pi,S'),
\]
and extracting entries. The left factor comes from the diagonal matrix $D(\pi^{-1},S)$ multiplying on the left, and the right factor comes from $D(\pi,S')$ multiplying on the right.

<!-- lean: Formalism.UG.P.satake_subset_of_mem -->
**Theorem 25 (Integrality forces subset inclusion).** Let $\pi\neq 0$, and assume $\pi^{-1}\notin O$. Let $S,S'\subseteq I_n$, let $c:\mathcal P(S)\to O$, and let $c':\mathcal P(S')\to O$. If
\[
G(\pi,S,c)^{-1}G(\pi,S',c')\in\Gamma_O,
\]
then $S\subseteq S'$.

Suppose for contradiction that some $a\in S$ does not lie in $S'$. By Lemma 17, the $(a,a)$-entry of the integral product lies in $O$. By Theorem 24, this entry equals
\[
\pi^{-1}\cdot \bigl((1-N(S,c))(1+N(S',c'))\bigr)_{a,a}\cdot 1,
\]
because $a\in S$ and $a\notin S'$. Expanding the middle factor on the diagonal gives
\[
1+N(S',c')_{a,a}-N(S,c)_{a,a}-(N(S,c)N(S',c'))_{a,a}.
\]
The first term is $1$; the two single $N$-terms vanish by Lemma 7; and the product term vanishes by Lemma 6. Thus the middle diagonal entry is $1$, so the $(a,a)$-entry of the product is $\pi^{-1}$. Hence $\pi^{-1}\in O$, contradicting the hypothesis $\pi^{-1}\notin O$. Therefore $S\subseteq S'$.

<!-- lean: Formalism.UG.P.satake_entry_of_mem -->
**Theorem 26 (Integrality forces coefficient congruence).** Let $\pi\neq 0$, let $S\subseteq I_n$, let $c,c':\mathcal P(S)\to O$, and assume
\[
G(\pi,S,c)^{-1}G(\pi,S,c')\in\Gamma_O.
\]
Then for every $p=(a,l)\in\mathcal P(S)$,
\[
\pi^{-1}\bigl(c'_p-c_p\bigr)\in O,
\]
where $c'_p-c_p$ is computed in $L$.

Fix $p=(a,l)\in\mathcal P(S)$. The $(a,l)$-entry of the integral product lies in $O$ by Lemma 17. By Theorem 24, since $a\in S$ and $l\notin S$, this entry is
\[
\pi^{-1}\bigl((1-N(S,c))(1+N(S,c'))\bigr)_{a,l}.
\]
Because $a<l$, the Kronecker term in the expansion of $(1-N(S,c))(1+N(S,c'))$ vanishes. The product $N(S,c)N(S,c')$ is zero by Lemma 5, and the remaining off-diagonal contributions are $N(S,c')_{a,l}=c'_p$ and $-N(S,c)_{a,l}=-c_p$. Hence the middle entry is $c'_p-c_p$, so the full entry is $\pi^{-1}(c'_p-c_p)$, and it lies in $O$.

<!-- lean: Formalism.UG.P.satakeRes -->
**Definition 27 (Residue type).** For an element $\varpi\in O$, let
\[
R_\varpi=O/(\varpi),
\]
where $(\varpi)$ is the principal ideal generated by $\varpi$ in $O$.

<!-- lean: Formalism.UG.P.satakeSec -->
**Definition 28 (Section of the residue map).** For $\varpi\in O$, let
\[
s_\varpi:R_\varpi\to O
\]
be a section of the quotient map $O\to O/(\varpi)$; thus $s_\varpi(r)$ is a chosen representative of the residue class $r$.

<!-- lean: Formalism.UG.P.satakeSec_mk -->
**Lemma 29 (The section maps back to the residue class).** For every $\varpi\in O$ and every $r\in R_\varpi$, the quotient class of $s_\varpi(r)$ is $r$. This is exactly the defining property of the section.

<!-- lean: Formalism.UG.P.satakeRep -->
**Definition 30 (Residue representative).** Let $\varpi\in O$, put $\rho=\iota(\varpi)\in L$ for the inclusion $\iota:O\to L$, and assume $\rho\neq 0$. Fix a natural number $j$. For a pair
\[
i=(S,r),
\]
where $S\subseteq I_n$ satisfies $|S|=j$ and $r:\mathcal P(S)\to R_\varpi$ is a residue-valued coefficient function, define
\[
R_{\varpi,j}(i)=G\bigl(\rho,S,s_\varpi\circ r\bigr)\in\mathrm{GL}_n(L).
\]
Thus $R_{\varpi,j}(i)$ is the Satake matrix whose coefficients are the chosen representatives of the residue classes $r(p)$.

<!-- lean: Formalism.UG.P.satakeRep_inj -->
**Theorem 31 (Injectivity on integral left cosets).** Let $\varpi\in O$, put $\rho=\iota(\varpi)\in L$, and assume $\rho\neq 0$ and $\rho^{-1}\notin O$. Fix $j\in\mathbb N$. Let
\[
i=(S,r),\qquad i'=(S',r')
\]
be pairs as in Definition 30, with $|S|=|S'|=j$ and $r:\mathcal P(S)\to R_\varpi$, $r':\mathcal P(S')\to R_\varpi$. If
\[
R_{\varpi,j}(i)^{-1}R_{\varpi,j}(i')\in\Gamma_O,
\]
then $i=i'$.

Write $c=s_\varpi\circ r$ and $c'=s_\varpi\circ r'$. By Theorem 25 applied to $c,c'$, the integrality of $R_{\varpi,j}(i)^{-1}R_{\varpi,j}(i')$ gives $S\subseteq S'$. Since $|S|=|S'|=j$, we get $S=S'$.

Now fix $p\in\mathcal P(S)$. By Theorem 26,
\[
\rho^{-1}\bigl(c'_p-c_p\bigr)\in O.
\]
Let $y\in O$ be this element. Then in $O$,
\[
c'_p-c_p=\varpi y,
\]
because $\rho=\iota(\varpi)$ and $\rho^{-1}$ is the inverse of $\iota(\varpi)$ in $L$; the hypothesis $\rho\neq0$ is used here. Hence $c'_p-c_p\in(\varpi)$, so $c'_p$ and $c_p$ have the same class in $R_\varpi$. By Lemma 29, the class of $c_p=s_\varpi(r(p))$ is $r(p)$, and the class of $c'_p=s_\varpi(r'(p))$ is $r'(p)$. Therefore $r(p)=r'(p)$ for every $p\in\mathcal P(S)$. Since also $S=S'$, we conclude $r=r'$ and hence $i=i'$.
