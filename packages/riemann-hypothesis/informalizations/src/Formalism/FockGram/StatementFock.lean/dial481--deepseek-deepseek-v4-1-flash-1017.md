---
module: "src/Formalism/FockGram/StatementFock.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module constructs a weighted Fock (bosonic) pairing on multivariate polynomials over a commutative ring equipped with an involution, and states several propositions relating this pairing to Gram matrices, symmetric powers, permanents, and determinant formulas. The central idea is that the monomial $X^m$ is assigned the weight

$$
w(m)=\prod_{v} m(v)!,
$$

the product of the factorials of the exponents. The module then defines the induced Gram matrices and symmetric-power matrices, and defines the propositions below as formal statements without proofs in this file.

<!-- lean: Formalism.E.fock -->
**Definition 1 (Weighted Fock pairing).** Let $R$ be a commutative ring with involution $r\mapsto r^\ast$, and let $\tau$ be a set of variables. For a polynomial $p\in R[\tau]$, write $p_m$ for the coefficient of the monomial with exponent vector $m$, and let $\operatorname{supp}(p)$ be the finite set of exponent vectors with $p_m\neq 0$. Define

$$
\mathcal B_R(p,q)
=
\sum_{m\in \operatorname{supp}(p)}
p_m\, q_m^\ast\, w(m),
$$

where $w(m)=\prod_v m(v)!$ is embedded in $R$ by the canonical ring map. Terms with $m\notin \operatorname{supp}(p)$ vanish, so this is the full finite sum over all exponent vectors.

<!-- lean: Formalism.E.fockGram -->
**Definition 2 (Gram matrix).** For any index set $I$, any family $v_i\in R[\tau]$, $i\in I$, define the Gram matrix

$$
\operatorname{Gram}_R(v_i)_{i,j\in I}
=
\bigl(\mathcal B_R(v_i,v_j)\bigr)_{i,j\in I}.
$$

<!-- lean: Formalism.E.symMono -->
**Definition 3 (Symmetrized monomial).** Let $S$ be a set, let $a$ be a nonnegative integer, and let $e:S\to R[\tau]$. For a multiset $s\in \operatorname{Sym}^a(S)$ of cardinality $a$, define

$$
\operatorname{SymMono}_a(e)(s)
=
\prod_{i\in s} e_i,
$$

the product being taken over the multiset $s$. Since $R[\tau]$ is commutative, the order is irrelevant. When $e_i=X_i$ are the standard variables, $\operatorname{SymMono}_a(e)(s)$ is the monomial whose exponent vector is the multiplicity function of $s$.

<!-- lean: Formalism.E.symFact -->
**Definition 4 (Multinomial factorial weight).** For a multiset $s$, define

$$
\operatorname{symFact}(s)
=
\prod_{v} \operatorname{mult}_v(s)!,
$$

where $\operatorname{mult}_v(s)$ is the multiplicity of $v$ in $s$. This is the factorial weight $w(m)$ of the exponent vector determined by $s$.

<!-- lean: Formalism.E.symPow -->
**Definition 5 (Symmetric power matrix).** Let $S$ be a finite set and let $M=(M_{ij})_{i,j\in S}$ be a matrix over $R$. Define the matrix $P_a(M)$, indexed by $\operatorname{Sym}^a(S)$, by

$$
P_a(M)_{s,t}
=
\left[\prod_{v\in S} X_v^{\operatorname{mult}_v(t)}\right]
\prod_{i\in s}\left(\sum_{j\in S} M_{ij}X_j\right),
$$

the coefficient of the monomial $\prod_{v\in S} X_v^{\operatorname{mult}_v(t)}$ in the product of the linear forms determined by the rows of $M$ at the elements of $s$. This is the matrix of the $a$-th symmetric power of the linear endomorphism represented by $M$, with rows indexed by $s$ and columns by $t$.

<!-- lean: Formalism.E.symGram -->
**Definition 6 (Gram matrix on symmetric powers).** For a finite set $S$ and a matrix $G=(G_{ij})_{i,j\in S}$, define

$$
Q_a(G)=P_a(G)D_a,
$$

where $D_a$ is the diagonal matrix indexed by $\operatorname{Sym}^a(S)$ with diagonal entry

$$
(D_a)_{t,t}=\operatorname{symFact}(t).
$$

Equivalently,

$$
Q_a(G)_{s,t}=P_a(G)_{s,t}\,\operatorname{symFact}(t).
$$

<!-- lean: Formalism.E.FockSesq -->
**Assertion 7 (Sesquilinearity).** This proposition asserts that for every commutative ring $R$ with involution and every variable set $\tau$, the pairing $\mathcal B_R$ is additive and $R$-linear in its first argument, and additive and conjugate-linear in its second argument: for $c\in R$,

$$
\mathcal B_R(c p,q)=c\,\mathcal B_R(p,q),
\qquad
\mathcal B_R(p,c q)=c^\ast\,\mathcal B_R(p,q).
$$

Equivalently, it asserts that there exists an $R$-linear map $B$ from $R[\tau]$ into the module of conjugate-linear maps $R[\tau]\to R$ satisfying $B(p,q)=\mathcal B_R(p,q)$ for all $p,q$.

<!-- lean: Formalism.E.FockHerm -->
**Assertion 8 (Hermitian symmetry).** This proposition asserts that for every commutative ring $R$ with involution, every variable set $\tau$, and all $p,q\in R[\tau]$,

$$
\mathcal B_R(p,q)^\ast=\mathcal B_R(q,p).
$$

<!-- lean: Formalism.E.FockBridge -->
**Assertion 9 (Integer and Gaussian specializations).** For $p,q\in \mathbb Z[\tau]$, define

$$
\mathcal B_{\mathbb Z}(p,q)
=
\sum_{m\in \operatorname{supp}(p)} p_m q_m w(m).
$$

For $p,q\in \mathbb Z[i][\tau]$, define

$$
\mathcal B_{\mathbb Z[i]}(p,q)
=
\sum_{m\in \operatorname{supp}(p)} p_m \overline{q_m} w(m),
$$

where the bar is complex conjugation on Gaussian integers. This proposition asserts that these are exactly the specializations of the general Fock pairing: for all $p,q\in \mathbb Z[\tau]$, $\mathcal B_{\mathbb Z}(p,q)=\mathcal B_R(p,q)$ with $R=\mathbb Z$, and for all $p,q\in \mathbb Z[i][\tau]$, $\mathcal B_{\mathbb Z[i]}(p,q)=\mathcal B_R(p,q)$ with $R=\mathbb Z[i]$.

<!-- lean: Formalism.E.FockPerm -->
**Assertion 10 (Permanent formula).** This proposition asserts that for every commutative ring $R$ with involution, variable set $\tau$, nonnegative integer $a$, and homogeneous polynomials $x_r,y_u\in R[\tau]$ ($0\le r,u<a$) of degree $1$,

$$
\mathcal B_R\left(\prod_{r=0}^{a-1} x_r,\prod_{u=0}^{a-1} y_u\right)
=
\operatorname{per}\bigl(\mathcal B_R(x_r,y_u)\bigr)_{0\le r,u<a},
$$

where the permanent is the sum over permutations $\pi$ of $\{0,\dots,a-1\}$ of $\prod_{r=0}^{a-1}\mathcal B_R(x_r,y_{\pi(r)})$, with the empty product interpreted as $1$.

<!-- lean: Formalism.E.FockGramSym -->
**Assertion 11 (Fock Gram compatibility with symmetric powers).** This proposition asserts that for every commutative ring $R$ with involution, finite set $S$, variable set $\tau$, nonnegative integer $a$, and family $e:S\to R[\tau]$ of homogeneous polynomials of degree $1$,

$$
\operatorname{Gram}_R\bigl(\operatorname{SymMono}_a(e)\bigr)
=
Q_a\bigl(\operatorname{Gram}_R(e)\bigr),
$$

where the left-hand Gram matrix is indexed by $\operatorname{Sym}^a(S)$, and the right-hand matrix is the symmetric-power Gram matrix $Q_a(G)$ of $G=\operatorname{Gram}_R(e)$ with entries $G_{ij}=\mathcal B_R(e_i,e_j)$.

<!-- lean: Formalism.E.DetSymPow -->
**Assertion 12 (Determinant of a symmetric power).** For a finite set $S$ and a nonnegative integer $a$, put

$$
\kappa(S,a)=\binom{\max(|S|+a-1,\,0)}{|S|}
$$

(using truncated natural-number subtraction, so $\kappa(S,0)=0$ when $|S|>0$, while $\kappa(\emptyset,a)=1$ for all $a$). This proposition asserts that for every commutative ring $R$, finite set $S$, nonnegative integer $a$, and matrix $M$ over $R$ indexed by $S$,

$$
\det P_a(M)=\det(M)^{\kappa(S,a)}.
$$

<!-- lean: Formalism.E.DetSymGram -->
**Assertion 13 (Determinant of the symmetric Gram matrix).** This proposition asserts that for every commutative ring $R$, finite set $S$, nonnegative integer $a$, and matrix $G$ over $R$ indexed by $S$,

$$
\det Q_a(G)
=
\det(G)^{\kappa(S,a)}
\prod_{t\in \operatorname{Sym}^a(S)} \operatorname{symFact}(t),
$$

where the factorial weights are embedded in $R$.

<!-- lean: Formalism.E.DetFockSym -->
**Assertion 14 (Determinant for symmetrized linear forms).** This proposition asserts that for every commutative ring $R$ with involution, finite set $S$, variable set $\tau$, nonnegative integer $a$, and family $e:S\to R[\tau]$ of homogeneous polynomials of degree $1$,

$$
\det \operatorname{Gram}_R\bigl(\operatorname{SymMono}_a(e)\bigr)
=
\det\bigl(\operatorname{Gram}_R(e)\bigr)^{\kappa(S,a)}
\prod_{t\in \operatorname{Sym}^a(S)} \operatorname{symFact}(t).
$$

<!-- lean: Formalism.E.FockStd -->
**Assertion 15 (Standard monomial basis).** This proposition asserts that for every commutative ring $R$ with involution, finite set $S$, nonnegative integer $a$, and the map $X:S\to R[S]$ sending $i$ to the variable $X_i$,

$$
\operatorname{Gram}_R\bigl(\operatorname{SymMono}_a(X)\bigr)
=
\operatorname{diag}\bigl(\operatorname{symFact}(t)\bigr)_{t\in \operatorname{Sym}^a(S)}
$$

and

$$
\det \operatorname{Gram}_R\bigl(\operatorname{SymMono}_a(X)\bigr)
=
\prod_{t\in \operatorname{Sym}^a(S)} \operatorname{symFact}(t),
$$

stating that the symmetrized monomials are mutually orthogonal for the standard Fock pairing with squared norms $\operatorname{symFact}(t)$.
