---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LHwinLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lhwinHt", "Formalism.GradedWeylDivisibility.LhwinShift", "Formalism.GradedWeylDivisibility.lhwinShift_mul", "Formalism.GradedWeylDivisibility.lhwinShift_one", "Formalism.GradedWeylDivisibility.lhwinShift_pow", "Formalism.GradedWeylDivisibility.lhwinShift_algebraMap", "Formalism.GradedWeylDivisibility.lhwinShift_rowGen_monomial", "Formalism.GradedWeylDivisibility.lhwin_rowDiv_shift", "Formalism.GradedWeylDivisibility.lhwin_weight_ht", "Formalism.GradedWeylDivisibility.lhwin_weight_nonneg", "Formalism.GradedWeylDivisibility.lhwin_nonneg", "Formalism.GradedWeylDivisibility.lhwin_exists_killed"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "42d92e411937d48d84a91d16a7051a3bd2961cafa6aa3f93f845d2f0bb965980", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 1, "verified": 12, "wrong": 1}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`, inside a noncomputable section, and has `MvPolynomial` opened. All type parameters such as $R$ and $\iota$ are universe-polymorphic; no declaration requires a type to lie in `Type` rather than in an arbitrary universe. The ring $R$, when present, is assumed commutative.

For natural numbers $r,n$, write

$$
A_{r,n,R}=\operatorname{MvPolynomial}(\operatorname{Fin} r\times \operatorname{Fin} n,R),
$$

the multivariate polynomial ring in variables indexed by pairs $(i,j)$, and write $A_{r,n,R}[t]$ for the univariate polynomial ring over it. For $v=(i,j)\in \operatorname{Fin} r\times \operatorname{Fin} n$, let $X_v$ denote the corresponding multivariate variable, and let $i.val\in\mathbb N$ denote the underlying natural number of $i$. Also, `Finsupp.weight` denotes the usual weighted total degree: for a finitely supported exponent vector $d$ and an integer-valued weight function $w$, its weight is the integer sum $\sum_v d(v)w(v)$.

# D1. `Formalism.GradedWeylDivisibility.lhwinHt`

For explicit natural numbers $r,n$, this defines a function

$$
\operatorname{lhwinHt}_{r,n}:\operatorname{Fin} r\times \operatorname{Fin} n\to \mathbb Z
$$

by

$$
\operatorname{lhwinHt}_{r,n}(i,j)=i.val,
$$

the row index of the variable, cast to an integer. There are no ring parameters or assumptions. The definition is in a noncomputable section.

# D2. `Formalism.GradedWeylDivisibility.LhwinShift`

Let $R$ be an implicit commutative ring, let $r,n$ be implicit natural numbers, and let

$$
P\in A_{r,n,R}[t]
$$

be an explicit univariate polynomial over the multivariate polynomial ring. Let $\mu,\delta\in\mathbb Z$ be explicit integers. Then $\operatorname{LhwinShift}(P,\mu,\delta)$ is the proposition:

> For every $k\in\mathbb N$, the coefficient of $t^k$ in $P$, namely $P_k\in A_{r,n,R}$, is weighted homogeneous with respect to the weight function $\operatorname{lhwinHt}_{r,n}$, with integer weight
> 

$$
> \mu+k\delta,
>
$$

> where $k$ is regarded as an integer.

Thus the explicit parameters are $P,\mu,\delta$; the implicit parameters are $R,r,n$, together with the assumption `[CommRing R]`.

# D3. `Formalism.GradedWeylDivisibility.lhwinShift_mul`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, and let $P,Q\in A_{r,n,R}[t]$. Let $\mu,\mu',\delta\in\mathbb Z$. Assume

$$
\operatorname{LhwinShift}(P,\mu,\delta)
$$

and

$$
\operatorname{LhwinShift}(Q,\mu',\delta).
$$

Then

$$
\operatorname{LhwinShift}(PQ,\mu+\mu',\delta).
$$

Proof: fix $k$. The coefficient of $t^k$ in $PQ$ is the finite sum over all pairs $(i,j)$ with $i+j=k$ of the product $P_iQ_j$. By the two shift hypotheses, $P_i$ is weighted homogeneous of weight $\mu+i\delta$, and $Q_j$ is weighted homogeneous of weight $\mu'+j\delta$. Their product is weighted homogeneous of weight

$$
(\mu+i\delta)+(\mu'+j\delta)=\mu+\mu'+k\delta.
$$

The sum of these homogeneous terms is again weighted homogeneous of the same weight, using the standard closure of weighted homogeneous polynomials under finite sums.

# D4. `Formalism.GradedWeylDivisibility.lhwinShift_one`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, and let $\delta\in\mathbb Z$. Then

$$
\operatorname{LhwinShift}(1,0,\delta),
$$

where $1$ is the constant polynomial $1\in A_{r,n,R}[t]$.

Proof: fix $k$. The coefficient of $t^k$ in $1$ is $1$ when $k=0$, and $0$ otherwise. For $k=0$, the constant polynomial $1$ is weighted homogeneous of weight $0$. For $k\neq0$, the zero polynomial is weighted homogeneous of any weight. Hence each coefficient has the required weight $0+k\delta$, which is $0$ when $k=0$.

# D5. `Formalism.GradedWeylDivisibility.lhwinShift_pow`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, and $P\in A_{r,n,R}[t]$. Let $\mu,\delta\in\mathbb Z$. Assume

$$
\operatorname{LhwinShift}(P,\mu,\delta).
$$

Then for every $e\in\mathbb N$,

$$
\operatorname{LhwinShift}(P^e,e\cdot \mu,\delta),
$$

where $e\cdot\mu$ is the natural scalar multiple of $\mu$ in the additive group $\mathbb Z$, i.e. $\mu+\cdots+\mu$ with $e$ summands.

Proof: induction on $e$. For $e=0$, $P^0=1$, $0\cdot\mu=0$, and the claim is exactly D4. For the successor step, $P^{e+1}=P^eP$. By the induction hypothesis, $P^e$ has shift $(e\cdot\mu,\delta)$; by the given hypothesis, $P$ has shift $(\mu,\delta)$. D3 then gives the product shift $(e\cdot\mu+\mu,\delta)=((e+1)\cdot\mu,\delta)$.

# D6. `Formalism.GradedWeylDivisibility.lhwinShift_prod`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, and let $\iota$ be an arbitrary universe-polymorphic index type. Let $s$ be a finite set of indices in $\iota$, let

$$
P:\iota\to A_{r,n,R}[t]
$$

be a family of polynomials, let $\mu:\iota\to\mathbb Z$, and let $\delta\in\mathbb Z$. Assume that for every $i\in s$,

$$
\operatorname{LhwinShift}(P_i,\mu_i,\delta).
$$

Then

$$
\operatorname{LhwinShift}\left(\prod_{i\in s}P_i,\sum_{i\in s}\mu_i,\delta\right).
$$

Proof: induction on the finite set $s$. For $s=\varnothing$, the product is $1$ and the sum is $0$, so D4 applies. For the insertion step $s=\{i\}\cup s'$ with $i\notin s'$, the product and sum split as

$$
\prod_{j\in \{i\}\cup s'}P_j=P_i\prod_{j\in s'}P_j,\qquad
\sum_{j\in \{i\}\cup s'}\mu_j=\mu_i+\sum_{j\in s'}\mu_j.
$$

The hypothesis at $i$ and the induction hypothesis on $s'$ are combined by D3.

# D7. `Formalism.GradedWeylDivisibility.lhwinShift_algebraMap`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, and let $c\in R$ and $\delta\in\mathbb Z$. Then

$$
\operatorname{LhwinShift}\left(\operatorname{algebraMap}\left(R,A_{r,n,R}[t]\right)(c),0,\delta\right).
$$

This algebra-map image is the constant univariate polynomial whose coefficient is the constant multivariate polynomial $c$.

Proof: fix $k$. The coefficient of $t^k$ in this constant polynomial is $c$ when $k=0$, and $0$ otherwise. For $k=0$, the constant polynomial $c$ is weighted homogeneous of weight $0$. For $k\neq0$, the zero polynomial is weighted homogeneous of any weight. Hence the required weights $0+k\delta$ are attained.

# D8. `Formalism.GradedWeylDivisibility.lhwinShift_gen`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, let $a,b\in\operatorname{Fin} r$, and let $v=(i,j)\in\operatorname{Fin} r\times\operatorname{Fin} n$. Define the polynomial

$$
T_{a,b,v}
=
C(X_v)+
\begin{cases}
t\,C(X_{(a,j)}), & i=b,\\
0, & i\neq b,
\end{cases}
$$

in $A_{r,n,R}[t]$, where $C$ denotes the constant-polynomial embedding from $A_{r,n,R}$ into $A_{r,n,R}[t]$, and $t$ is the univariate variable. Then

$$
\operatorname{LhwinShift}\left(T_{a,b,v},\operatorname{lhwinHt}_{r,n}(v),a.val-b.val\right).
$$

Proof: fix $k$. The coefficient of $t^k$ in the sum is the sum of the coefficients from the two summands. The first summand $C(X_v)$ contributes $X_v$ at $k=0$ and $0$ otherwise; $X_v$ is weighted homogeneous of weight $\operatorname{lhwinHt}_{r,n}(v)$. If $i\neq b$, the second summand is zero. If $i=b$, the second summand is $t\,C(X_{(a,j)})$. Its coefficient is $X_{(a,j)}$ at $k=1$ and $0$ otherwise. Since $i=b$, one has

$$
\operatorname{lhwinHt}_{r,n}(a,j)
= a.val
= i.val+(a.val-b.val)
= \operatorname{lhwinHt}_{r,n}(v)+1\cdot(a.val-b.val).
$$

Thus in every case the coefficient at $t^k$ is weighted homogeneous of weight

$$
\operatorname{lhwinHt}_{r,n}(v)+k(a.val-b.val).
$$

# D9. `Formalism.GradedWeylDivisibility.lhwinShift_rowGen_monomial`

Let $R$ be an explicit commutative ring, $r,n\in\mathbb N$, let $a,b\in\operatorname{Fin} r$, let

$$
d:\operatorname{Fin} r\times\operatorname{Fin} n\to_0\mathbb N
$$

be a finitely supported exponent vector, and let $c\in R$. Let $\operatorname{monomial}(d,c)$ denote the monomial with exponent vector $d$ and coefficient $c$. Then

$$
\operatorname{LhwinShift}\left(
\operatorname{rowGen}_R(a,b)(\operatorname{monomial}(d,c)),
\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d),
a.val-b.val
\right),
$$

where `rowGen` is the algebra map from the reference material.

Proof: applying the algebra map `rowGen` to a monomial gives $c$ times the product over variables of the images of those variables, each raised to its exponent in $d$. The constant coefficient $c$ has shift $(0,\delta)$ by D7. Each variable $v$ maps to the generator $T_{a,b,v}$ from D8, which has shift $(\operatorname{lhwinHt}_{r,n}(v),a.val-b.val)$. Raising such a generator to the exponent $d(v)$ multiplies its weight by $d(v)$ by D5. The finite product of all these factors has total weight the sum $\sum_v d(v)\operatorname{lhwinHt}_{r,n}(v)=\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d)$, with the same shift $a.val-b.val$, by D6. Combining this product with the constant factor by D3 gives the stated result.

# D10. `Formalism.GradedWeylDivisibility.lhwin_rowDiv_shift`

Let $R$ be an explicit commutative ring, $r,n\in\mathbb N$, let $H\in\mathbb Z$, let $a,b\in\operatorname{Fin} r$, let $k\in\mathbb N$, and let $f\in A_{r,n,R}$. Assume that $f$ is weighted homogeneous with respect to $\operatorname{lhwinHt}_{r,n}$ of weight $H$:

$$
\operatorname{IsWeightedHomogeneous}(\operatorname{lhwinHt}_{r,n},f,H).
$$

Then

$$
\operatorname{IsWeightedHomogeneous}\left(
\operatorname{lhwinHt}_{r,n},
\operatorname{rowDiv}_R(a,b,k)(f),
H+k(a.val-b.val)
\right).
$$

Here `rowDiv` is the coefficient-of-`rowGen` operation from the reference material.

Proof: write $f$ as the finite sum of its monomials. Since `rowDiv` is coefficient extraction from the algebra map `rowGen`, it is additive in $f$. For each monomial $d$ occurring with coefficient $\operatorname{coeff}_d(f)\neq0$, the homogeneity of $f$ gives

$$
\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d)=H.
$$

By D9, the $k$-th coefficient of `rowGen` applied to that monomial is weighted homogeneous of weight

$$
\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d)+k(a.val-b.val)
=H+k(a.val-b.val).
$$

Summing these homogeneous contributions over the support of $f$ gives the claim, using closure of weighted homogeneous polynomials under finite sums.

# D11. `Formalism.GradedWeylDivisibility.lhwin_weight_ht`

For $r,n\in\mathbb N$ and a finitely supported exponent vector

$$
d:\operatorname{Fin} r\times\operatorname{Fin} n\to_0\mathbb N,
$$

one has the identity in $\mathbb Z$

$$
\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d)
=
\sum_{a:\operatorname{Fin} r}
a.val\cdot
\left(
\operatorname{Finsupp.weight}(\operatorname{rowW}_{r,n})(d)(a)
\right),
$$

where the row weight $\operatorname{Finsupp.weight}(\operatorname{rowW}_{r,n})(d)(a)$ is a natural number and is cast to $\mathbb Z$ in the product. Here `rowW` is the reference row-weight function.

Equivalently, the left side is the sum over all variables $(i,j)$ of $d(i,j)\cdot i.val$, while the right side first groups exponents by row and then multiplies by the row index.

Proof: use linearity in the finitely supported exponent vector. The identity is immediate for $d=0$. It is additive in $d$, because both sides are additive in the exponent vector. For a singleton $d$ supported at $v=(i,j)$ with coefficient $c$, the left side is $c\cdot i.val$. On the right side, only the row $a=i$ contributes, and its row weight is $c$, so the right side is also $i.val\cdot c$. This proves the formula.

# D12. `Formalism.GradedWeylDivisibility.lhwin_weight_nonneg`

For every finitely supported exponent vector

$$
d:\operatorname{Fin} r\times\operatorname{Fin} n\to_0\mathbb N,
$$

one has

$$
0\le \operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d)
$$

in $\mathbb Z$.

Proof: rewrite the weight using D11. Each summand is

$$
a.val\cdot \operatorname{Finsupp.weight}(\operatorname{rowW}_{r,n})(d)(a),
$$

with both factors nonnegative natural numbers, hence its cast to $\mathbb Z$ is nonnegative. A finite sum of nonnegative integers is nonnegative.

# D13. `Formalism.GradedWeylDivisibility.lhwin_nonneg`

Let $R$ be a commutative ring, $r,n\in\mathbb N$, let $g\in A_{r,n,R}$, and let $z\in\mathbb Z$. Assume

$$
g\neq0
$$

and that $g$ is weighted homogeneous with respect to $\operatorname{lhwinHt}_{r,n}$ of weight $z$. Then

$$
0\le z.
$$

Proof: since $g\neq0$, there exists a monomial exponent vector $d$ such that $\operatorname{coeff}_d(g)\neq0$. Weighted homogeneity gives

$$
\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(d)=z.
$$

By D12, this weight is nonnegative, so $0\le z$.

# D14. `Formalism.GradedWeylDivisibility.lhwin_exists_killed`

Assume `RowDivClosedGraded`, introduced as the explicit hypothesis $h_2$. Let $r,n\in\mathbb N$, let

$$
M\le \operatorname{MvPolynomial}(\operatorname{Fin} r\times\operatorname{Fin} n,\mathbb Q)
$$

be a $\mathbb Q$-submodule, and assume that $M$ is `RowDivClosed` and that $M\neq \bot$, where $\bot$ is the zero submodule. Then there exists $v\in M$ such that

$$
v\neq0
$$

and, for every $a,b\in\operatorname{Fin} r$ with $a<b$ and every $k\in\mathbb N$ with $1\le k$,

$$
\operatorname{rowDiv}_{\mathbb Q}(a,b,k)(v)=0.
$$

Thus $v$ is a nonzero element of $M$ killed by all positive row-division operations from a smaller row $a$ to a larger row $b$.

Proof: first show that $M$ contains a nonzero element which is weighted homogeneous for $\operatorname{lhwinHt}_{r,n}$ of some nonnegative integer weight. Since $M\neq\bot$, choose $f\in M$ with $f\neq0$. Choose a monomial exponent vector $d$ with $\operatorname{coeff}_d(f)\neq0$. Let

$$
\mu(a)=\operatorname{Finsupp.weight}(\operatorname{rowW}_{r,n})(d)(a)
$$

for each row $a$, and let

$$
N=\sum_{a:\operatorname{Fin} r}a.val\cdot \mu(a)\in\mathbb N.
$$

Using the hypothesis `RowDivClosedGraded` applied to $M$, the element $f$, and the weight vector $\mu$, the weighted homogeneous component

$$
v=\operatorname{weightedHomogeneousComponent}(\operatorname{rowW}_{r,n},\mu,f)
$$

lies in $M$. Its $d$-coefficient is the same as that of $f$, because $d$ has row-weight exactly $\mu$, so $v\neq0$. Moreover, if any exponent vector $e$ has nonzero coefficient in $v$, then its row-weight must be $\mu$; D11 then gives

$$
\operatorname{Finsupp.weight}(\operatorname{lhwinHt}_{r,n})(e)
=
\sum_{a:\operatorname{Fin} r}a.val\cdot \mu(a)
=N.
$$

Hence $v$ is $\operatorname{lhwinHt}_{r,n}$-homogeneous of integer weight $N$. Therefore the set of natural numbers $N$ for which there exists a nonzero element of $M$ homogeneous of weight $N$ is nonempty.

Let $N_0$ be the least such natural number, and choose $v\in M$, $v\neq0$, homogeneous of weight $N_0$. We prove that this $v$ is killed by all positive row divisions $a<b$. Suppose not: for some $a,b\in\operatorname{Fin} r$ with $a<b$ and some $k\ge1$,

$$
w=\operatorname{rowDiv}_{\mathbb Q}(a,b,k)(v)\neq0.
$$

Since $M$ is `RowDivClosed`, $w\in M$. By D10, $w$ is $\operatorname{lhwinHt}_{r,n}$-homogeneous of weight

$$
N_0+k(a.val-b.val).
$$

By D13 applied to the nonzero homogeneous element $w$, this weight is nonnegative. Since $a<b$ gives $a.val<b.val$, and since $k\ge1$, we have

$$
N_0+k(a.val-b.val)<N_0.
$$

Let $m$ be the natural number obtained by converting the nonnegative integer $N_0+k(a.val-b.val)$ to $\mathbb N$. Then $m<N_0$, and $w$ is a nonzero element of $M$ homogeneous of weight $m$. This contradicts the minimality of $N_0$. Hence no such $a,b,k$ exist, and the chosen $v$ is killed by every positive row division from a smaller row to a larger row.
