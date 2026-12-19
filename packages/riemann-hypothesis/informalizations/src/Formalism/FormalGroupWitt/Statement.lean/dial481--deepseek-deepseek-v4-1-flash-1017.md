---
module: "src/Formalism/FormalGroupWitt/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This material develops the algebra of formal group laws in several coordinate directions, together with logarithm coordinates, integrality conditions over nonarchimedean fields, and a family of $p$-adic shift series. The central idea is to encode a formal group law by its logarithm, then impose integrality and congruence conditions on that logarithm; the main statements assert existence and uniqueness of integral formal group laws whose logarithms satisfy a functional equation, construct $p$-adic lifts of a shift logarithm, and control the resulting Gauss norms and monomial weights. The principal assertions (defined as propositions without proofs in this module) are the group, homomorphism, and congruence statements for the functional equation, the shift-group and shift-height statements, the Teichmüller-type endomorphism statements, the Gauss-norm statements for the shift logarithm and its inverse, the weight-invariance principles, and the final real series identity.

We use $A[[X_i:i\in I]]$ for the ring of multivariate formal power series over a commutative ring $A$. For a normed field $K$, a series is called integral if every coefficient has norm at most $1$. If $x\in K$, write $\operatorname{Div}_x(\Phi)$ for the condition that every coefficient of $\Phi$ has norm at most $\lVert x\rVert$. If $c>0$, write $\operatorname{HasGauss}_c(\Phi)$ for the condition that the weighted coefficient family $\{\lVert [X^\alpha]\Phi\rVert\,c^{|\alpha|}\}$ (over finitely supported multiindices $\alpha$ with $|\alpha|=\sum_i \alpha_i$) is bounded above, and write $\operatorname{gauss}_c(\Phi)=\sup_\alpha \lVert [X^\alpha]\Phi\rVert\,c^{|\alpha|}$ for its weighted Gauss norm.

<!-- lean: Formalism.FG.vX -->
**Definition 1 (First variable).** Let $A$ be a commutative ring and $I$ an index set. In $A[[X_i,Y_i:i\in I]]$, the first variable $X_i$ is the variable indexed by $(0,i)$.

<!-- lean: Formalism.FG.vY -->
**Definition 2 (Second variable).** In the same ring $A[[X_i,Y_i:i\in I]]$, the second variable $Y_i$ is the variable indexed by $(1,i)$.

<!-- lean: Formalism.FG.atXv -->
**Definition 3 (Substitution at $X$).** For a series $g\in A[[Z_i:i\in I]]$, let $\operatorname{atX}(g)$ be the series in $A[[X_i,Y_i:i\in I]]$ obtained by substituting $Z_i\mapsto X_i$ for every $i$.

<!-- lean: Formalism.FG.atYv -->
**Definition 4 (Substitution at $Y$).** Similarly, $\operatorname{atY}(g)$ is obtained by substituting $Z_i\mapsto Y_i$ for every $i$.

<!-- lean: Formalism.FG.v3 -->
**Definition 5 (Three-layer variable).** In $A[[X_i^{(0)},X_i^{(1)},X_i^{(2)}:i\in I]]$, the variable $X_i^{(a)}$ is the variable indexed by $(a,i)$ with $a\in\{0,1,2\}$.

<!-- lean: Formalism.FG.IsFGL -->
**Definition 6 (Formal group law).** A family $F=(F_i)_{i\in I}$ in $A[[X_i,Y_i:i\in I]]$ is a formal group law if:

1. every $F_i$ has zero constant term;
2. the linear part of $F_i$ is $X_i+Y_i$, meaning the coefficient of $X_j$ or $Y_j$ in $F_i$ is $1$ when $j=i$ and $0$ otherwise;
3. $F_i(X,0)=X_i$ and $F_i(0,Y)=Y_i$ for every $i$;
4. the associativity identity holds:

$$
F_i(F(X,Y),Z)=F_i(X,F(Y,Z))
$$

for every $i$, where $F(X,Y)=(F_j(X,Y))_{j\in I}$.

<!-- lean: Formalism.FG.IsCommV -->
**Definition 7 (Commutative formal group law).** A family $F=(F_i)_{i\in I}$ in $A[[X_i,Y_i:i\in I]]$ is commutative if

$$
F_i(Y,X)=F_i(X,Y)
$$

for every $i$.

<!-- lean: Formalism.FG.IsHomV -->
**Definition 8 (Homomorphism of formal group laws).** Let $F$ and $G$ be families in $A[[X_i,Y_i:i\in I]]$, and let $\eta=(\eta_i)_{i\in I}$ be a family in $A[[Z_i:i\in I]]$. Then $\eta$ is a homomorphism from $F$ to $G$ if every $\eta_i$ has zero constant term and

$$
\eta_i(F(X,Y))=G_i(\eta(X),\eta(Y))
$$

for every $i$, where $\eta(X)=(\eta_j(X))_{j\in I}$ and $\eta(Y)=(\eta_j(Y))_{j\in I}$.

<!-- lean: Formalism.FG.IsIdMod2 -->
**Definition 9 (Identity modulo degree two).** A family $f=(f_i)_{i\in I}$ in $A[[Z_i:i\in I]]$ is identity modulo degree two if every $f_i$ has zero constant term and the coefficient of $Z_j$ in $f_i$ is $\delta_{ij}$. Equivalently, $f_i=Z_i+$ terms of total degree at least $2$.

<!-- lean: Formalism.FG.IsLogV -->
**Definition 10 (Logarithm coordinate).** A family $f=(f_i)_{i\in I}$ in $A[[Z_i:i\in I]]$ is a logarithm for a family $F=(F_i)_{i\in I}$ in $A[[X_i,Y_i:i\in I]]$ if every $F_i$ has zero constant term, $f$ is identity modulo degree two, and

$$
f_j(F(X,Y))=f_j(X)+f_j(Y)
$$

for every $j$.

<!-- lean: Formalism.FG.AddLawExample -->
**Definition 11 (Additive example).** This proposition asserts that over $\mathbb Z$, with index set $I=\{0,1\}$, the family $F_i=X_i+Y_i$ is a commutative formal group law, the identity tuple is an endomorphism of $F$, and the identity tuple is a logarithm for $F$.

<!-- lean: Formalism.FG.NotLawExample -->
**Definition 12 (Non-example).** This proposition asserts that over $\mathbb Z$, with one index, the series $X_0+2Y_0$ is not a formal group law.

<!-- lean: Formalism.FG.IsFunEqTypeV -->
**Definition 13 (Integral functional-equation condition).** Let $K$ be a normed field, let $I$ be finite, let $p,q$ be natural numbers with $q\neq0$, let $\sigma:K\to K$ be a ring homomorphism, let $M=(M_{jk})_{j,k\in I}$ be a matrix over $K$, and let $g=(g_j)_{j\in I}$ be a family in $K[[X_t:t\in T]]$. We say that $g$ satisfies the integral functional equation with data $(p,q,\sigma,M)$ if, for every $j$,

$$
g_j-p^{-1}\sum_{k\in I}M_{jk}\,\sigma(g_k)(X^q)
$$

is integral. Here $\sigma(g_k)(X^q)$ means: apply $\sigma$ coefficientwise, then substitute $X_t\mapsto X_t^q$ for every variable $X_t$.

<!-- lean: Formalism.FG.IntegralMat -->
**Definition 14 (Integral matrix).** A matrix $M=(M_{jk})_{j,k\in I}$ over $K$ is integral if $\lVert M_{jk}\rVert\le1$ for all $j,k$.

<!-- lean: Formalism.FG.FunEqGroupV -->
**Definition 15 (Functional-equation group statement).** This proposition asserts that for every nonarchimedean normed field $K$ of characteristic zero, prime $p$, $q=p^h$ with $h>0$ (so $q\neq0$), $\lVert p\rVert<1$, ring endomorphism $\sigma:K\to K$ satisfying $\lVert\sigma(a)-a^q\rVert\le\lVert p\rVert$ for all $a\in K$ with $\lVert a\rVert\le 1$ (a $q$-Frobenius lift modulo $p$), finite index set $I$, integral matrix $M$ over $K$, and family $f=(f_i)_{i\in I}$ that is identity modulo degree two and satisfies the integral functional equation with data $(p,q,\sigma,M)$, there exists a family $F=(F_i)_{i\in I}$ in $K[[X_i,Y_i:i\in I]]$ such that:

1. every $F_i$ is integral;
2. $F$ is a commutative formal group law;
3. $f$ is a logarithm for $F$;
4. $F$ is unique among families $F'$ with zero constant terms satisfying

$$
f_j(F'(X,Y))=f_j(X)+f_j(Y)
$$

for every $j$.

<!-- lean: Formalism.FG.FunEqHomV -->
**Definition 16 (Functional-equation homomorphism statement).** This proposition asserts that under the hypotheses of Definition 15, for every finite index set $T$ and family $u=(u_j)_{j\in I}$ in $K[[W_t:t\in T]]$ with zero constant terms satisfying the integral functional equation with the same data $(p,q,\sigma,M)$, there exists a family $h=(h_i)_{i\in I}$ in $K[[W_t:t\in T]]$, with zero constant terms and integral coefficients, such that

$$
f_j(h)=u_j
$$

for every $j$. Here $f_j(h)$ means substituting $h_i$ for the $i$-th variable of $f_j$.

<!-- lean: Formalism.FG.FunEqCongrV -->
**Definition 17 (Functional-equation congruence statement).** This proposition asserts that under the hypotheses of Definition 15, for every finite index set $T$, families $\alpha=(\alpha_i)_{i\in I}$ and $\beta=(\beta_i)_{i\in I}$ in $K[[W_t:t\in T]]$ with zero constant terms and integral coefficients, and every integer $r\ge1$, the following are equivalent:

1. for every $i$, $\operatorname{Div}_{p^r}(\alpha_i-\beta_i)$;
2. for every $j$, $\operatorname{Div}_{p^r}(f_j(\alpha)-f_j(\beta))$.

Here $p^r$ is viewed as an element of $K$, and $f_j(\alpha)$ denotes substituting the family $\alpha$ into $f_j$.

<!-- lean: Formalism.FG.shiftLog -->
**Definition 18 (Shift logarithm).** Let $K$ be a field, let $l,m$ be natural numbers, and let $j\in\mathbb Z/m\mathbb Z$. Define $\ell_j\in K[[X_s:s\in\mathbb Z/m\mathbb Z]]$ by setting the coefficient of the monomial $X^n$ (for a finitely supported multiindex $n$ of total degree $|n|$) to be

$$
[X^n]\ell_j=\sum_{e=0}^{|n|}
\begin{cases}
\big((l:K)^e\big)^{-1},& X^n=X_{j-e}^{(l^2)^e},\\
0,& \text{otherwise},
\end{cases}
$$

using the total inverse $0^{-1}=0$ in $K$. Whenever $l\ge 2$ (the case used in all propositions below), the monomials $X_{j-e}^{(l^2)^e}$ are pairwise distinct and satisfy $(l^2)^e\ge e$, so

$$
\ell_j=\sum_{e=0}^{\infty}\big((l:K)^e\big)^{-1}X_{j-e}^{(l^2)^e}.
$$

<!-- lean: Formalism.FG.shiftMat -->
**Definition 19 (Shift matrix).** Let $K$ be a field and $m\in\mathbb N$. Define the shift matrix $C_m$ over $K$, indexed by $\mathbb Z/m\mathbb Z$, with entries

$$
(C_m)_{jk}=
\begin{cases}
1,& k=j-1,\\
0,& k\neq j-1.
\end{cases}
$$

Thus multiplication by $C_m$ reads the preceding coordinate.

<!-- lean: Formalism.FG.ShiftFunEq -->
**Definition 20 (Shift functional equation).** This proposition asserts that for every field $K$ of characteristic zero, every prime $l$, every integer $m\ge1$, and every ring homomorphism $\sigma:K\to K$, the tuple $\ell=(\ell_j)$ is identity modulo degree two and satisfies

$$
\ell_j-l^{-1}\sum_{k}(C_m)_{jk}\,\sigma(\ell_k)(X^{l^2})=X_j
$$

for every $j$. Since $C_m$ selects $k=j-1$, this is equivalently

$$
\ell_j-l^{-1}\sigma(\ell_{j-1})(X^{l^2})=X_j,
$$

where $(X^{l^2})$ denotes the substitution $X_s\mapsto X_s^{l^2}$ in every variable.

<!-- lean: Formalism.FG.ShiftGroup -->
**Definition 21 (Shift group).** This proposition asserts that for every prime $l$ and every $m\ge1$, there exists a family $F=(F_j)_{j\in\mathbb Z/m\mathbb Z}$ in $\mathbb Z_l[[X_j,Y_j:j\in\mathbb Z/m\mathbb Z]]$ such that $F$ is a commutative formal group law and, after extending coefficients from $\mathbb Z_l$ to $\mathbb Q_l$, the tuple $\ell=(\ell_j)$ is a logarithm for $F$.

<!-- lean: Formalism.FG.iterV -->
**Definition 22 (Iteration of a self-substitution).** Let $A$ be a commutative ring, let $I$ be an index set, and let $e=(e_i)_{i\in I}$ be a family in $A[[Z_i:i\in I]]$. Define

$$
e^{[0]}_i=Z_i,\qquad e^{[n+1]}_i=e_i(e^{[n]}).
$$

Thus $e^{[n]}$ is the $n$-fold composition of the self-substitution $e$ with itself, starting from the identity tuple.

<!-- lean: Formalism.FG.ShiftHeight -->
**Definition 23 (Shift height).** This proposition asserts that for every prime $l$, $m\ge1$, and family $F$ over $\mathbb Z_l$ in two sets of variables indexed by $\mathbb Z/m\mathbb Z$ such that after scalar extension to $\mathbb Q_l$ the tuple $\ell$ is a logarithm for $F$, there exists a family $e=(e_j)_{j\in\mathbb Z/m\mathbb Z}$ in $\mathbb Z_l[[X_s:s\in\mathbb Z/m\mathbb Z]]$ such that:

1. $e$ is an endomorphism of $F$;
2. after scalar extension to $\mathbb Q_l$,

$$
\ell_j(e)=l\,\ell_j(X)
$$

for every $j$;
3. for every $j$ and every exponent vector $n$, all coefficients of

$$
e_j-X_{j-1}^{l^2}
$$

are divisible by $l$ in $\mathbb Z_l$;
4. for every $j$ and every exponent vector $n$, all coefficients of

$$
e^{[m]}_j-X_j^{l^{2m}}
$$

are divisible by $l$ in $\mathbb Z_l$.

<!-- lean: Formalism.FG.ShiftTeich -->
**Definition 24 (Teichmüller endomorphism).** This proposition asserts that for every prime $l$, $m\ge1$, family $F$ as in Definition 23, commutative domain $A$ of characteristic zero, ring homomorphism $\varphi:\mathbb Z_l\to A$, and element $u\in A$ satisfying

$$
u^{(l^2)^m}=u,
$$

the family

$$
h_j=u^{(l^2)^{j_0}}X_j
$$

(where $j_0\in\{0,\ldots,m-1\}$ is the representative of $j\in\mathbb Z/m\mathbb Z$) is an endomorphism of the scalar extension $\varphi(F)$.

<!-- lean: Formalism.FG.zlToW -->
**Definition 25 (Map from $l$-adic integers to Witt vectors).** Let $l$ be prime. Define a ring homomorphism

$$
\mathbb Z_l\longrightarrow W_l(\overline{\mathbb F}_l)
$$

as the composition obtained by first applying the inverse of the canonical Witt-vector equivalence $\mathbb Z_l\cong W_l(\mathbb F_l)$, and then applying the coefficient extension $W_l(\mathbb F_l)\to W_l(\overline{\mathbb F}_l)$.

<!-- lean: Formalism.FG.WittCharZero -->
**Definition 26 (Characteristic-zero Witt vectors).** This proposition asserts that for every prime $l$, the Witt-vector ring $W_l(\overline{\mathbb F}_l)$ has characteristic zero.

<!-- lean: Formalism.FG.WittTeichRoot -->
**Definition 27 (Teichmüller roots in Witt vectors).** This proposition asserts that for every prime $l$ and every integer $d\ge1$, there exists an element $\zeta\in W_l(\overline{\mathbb F}_l)$ that is a primitive root of unity of order $l^d-1$.

<!-- lean: Formalism.FG.ShiftTeichWitt -->
**Definition 28 (Shift Teichmüller statement in Witt vectors).** This proposition asserts that for every prime $l$, $m\ge1$, and family $F$ as in Definition 23, there exists $\zeta\in W_l(\overline{\mathbb F}_l)$ that is a primitive root of unity of order $l^{2m}-1$, such that after applying the map of Definition 25 to the coefficients of $F$, the family

$$
h_j=\zeta^{(l^2)^{j_0}}X_j
$$

is an endomorphism of the resulting formal group law, where $j_0\in\{0,\ldots,m-1\}$ is the representative of $j\in\mathbb Z/m\mathbb Z$.

<!-- lean: Formalism.FG.GaussLogShift -->
**Definition 29 (Gauss norm of the shift logarithm).** This proposition asserts that for every nonarchimedean normed field $K$ of characteristic zero, prime $l$ with $\lVert l\rVert<1$, $m\ge1$, and $c>0$ satisfying

$$
c^{l^2-1}\le \lVert l\rVert,
$$

for every $j$ we have

$$
\operatorname{HasGauss}_c(\ell_j)
\quad\text{and}\quad
\operatorname{gauss}_c(\ell_j)=c.
$$

<!-- lean: Formalism.FG.GaussExpShift -->
**Definition 30 (Gauss norm of the inverse shift).** This proposition asserts that under the hypotheses of Definition 29, if $g=(g_j)_{j\in\mathbb Z/m\mathbb Z}$ is a family in $K[[X_s:s\in\mathbb Z/m\mathbb Z]]$ with zero constant terms such that

$$
\ell_j(g)=X_j
$$

for every $j$ (so $g$ is a compositional inverse of the shift logarithm), then for every $j$,

$$
\operatorname{HasGauss}_c(g_j)
\quad\text{and}\quad
\operatorname{gauss}_c(g_j)=c.
$$

<!-- lean: Formalism.FG.WeightInvariance -->
**Definition 31 (Weight invariance).** This proposition asserts that for every commutative domain $A$, finite index set $I$, natural number $N$, primitive $N$-th root of unity $\zeta\in A^\times$, weight function $\operatorname{wt}:I\to\mathbb Z$, and series $P\in A[[X_i:i\in I]]$ satisfying

$$
P((\zeta^{\operatorname{wt}(i)}X_i)_{i\in I})=P(X),
$$

for every exponent vector $n=(n_i)_{i\in I}$ with nonzero coefficient in $P$, the integer $N$ divides

$$
\sum_{i\in I} n_i\operatorname{wt}(i).
$$

<!-- lean: Formalism.FG.LetterWeights -->
**Definition 32 (Letter weights).** This proposition asserts that for every commutative domain $A$, prime $l$, even integer $d\ge1$, primitive root of unity $\zeta\in A^\times$ of order $l^d-1$, and series $P\in A[[X_s:s\in\mathbb Z/d\mathbb Z]]$ invariant under

$$
X_s\longmapsto \zeta^{\varepsilon_s l^{s_0}}X_s
$$

(where $s_0\in\{0,\ldots,d-1\}$ is the representative of $s\in\mathbb Z/d\mathbb Z$ and $\varepsilon_s=1$ if $s_0$ is even and $-1$ if $s_0$ is odd), for every exponent vector $n=(n_s)_s$ with nonzero coefficient in $P$,

$$
l^d-1 \mid \sum_s n_s\,\varepsilon_s\,l^{s_0}.
$$

<!-- lean: Formalism.FG.GamSum -->
**Definition 33 (Real series identity).** This proposition asserts that for every integer $l\ge2$, the real series

$$
\sum_{i=0}^{\infty}\frac{1}{l^{2i+1}}
$$

converges to

$$
\frac{l}{l^2-1},
$$

and the identity

$$
\frac{1}{l^2-1}+\frac{l}{l^2-1}=\frac{1}{l-1}
$$

holds.
