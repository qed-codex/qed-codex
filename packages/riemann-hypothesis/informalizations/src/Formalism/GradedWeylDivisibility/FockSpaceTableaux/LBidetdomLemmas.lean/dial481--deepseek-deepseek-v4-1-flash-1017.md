---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LBidetdomLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.rowDeg_add", "Formalism.GradedWeylDivisibility.rowDeg_zero", "Formalism.GradedWeylDivisibility.rowDeg_single", "Formalism.GradedWeylDivisibility.rowTot", "Formalism.GradedWeylDivisibility.rowTot_zero", "Formalism.GradedWeylDivisibility.rowTot_add", "Formalism.GradedWeylDivisibility.rowTot_single", "Formalism.GradedWeylDivisibility.support_X_subset'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6692c5a025ba4b257c62908382c3b8fd2fa4491ca6836e6440334d8eb9778cf7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 5, "verified": 8, "wrong": 4}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and `Finset`, and the whole file is a noncomputable section. No global ambient variables are declared; each declaration carries its own binders.

All type parameters written as `Type*` in the source are universe-polymorphic; none is required to lie specifically in `Type` rather than a higher universe. For a natural number $m$, `Fin m` denotes the type of natural numbers less than $m$. For $a:\mathrm{Fin}\,r$, $a.\mathrm{val}$ is the underlying natural number. The notation $\sigma \to_0 \mathbb N$ denotes finitely supported functions, used as exponent vectors, and `support` denotes the finite set of exponent vectors with nonzero coefficient. The function `rowDeg` is the reference row-degree function.

# D1. `Formalism.GradedWeylDivisibility.support_prod_le_of_additive`

Let $\sigma,\iota,R$ be universe-polymorphic types, with $R$ a commutative semiring and with decidable equality on $\sigma$ and on $\iota$. Let

$$
F:(\sigma\to_0\mathbb N)\to\mathbb N
$$

satisfy $F(0)=0$ and

$$
F(a+b)=F(a)+F(b)
$$

for all exponent vectors $a,b$. Let $s$ be a finite set of elements of $\iota$, let $f:\iota\to \mathrm{MvPolynomial}\,\sigma\,R$, and let $b:\iota\to\mathbb N$. Assume that for every $i\in s$ and every exponent vector $m$ in the support of $f_i$,

$$
F(m)\le b_i.
$$

Then for every exponent vector $m$ in the support of

$$
\prod_{i\in s} f_i,
$$

one has

$$
F(m)\le \sum_{i\in s} b_i.
$$

Proof: the theorem is proved by induction on the finite set $s$. In the empty case the product is $1$, and the only possible support vector is $0$, so the claim follows from $F(0)=0$. In the insertion step, write the product as $f_i$ times the product over the remaining set. If $m$ lies in the support of this product, the support of a product is contained in the sum of the supports, so $m=a+c$ with $a$ in the support of $f_i$ and $c$ in the support of the remaining product. Additivity gives $F(m)=F(a)+F(c)$. The hypothesis bounds $F(a)$ by $b_i$, the induction hypothesis bounds $F(c)$ by the sum over the remaining set, and the sum formula for insertion gives the stated bound.

# D2. `Formalism.GradedWeylDivisibility.support_prod_eq_of_additive`

Let $\sigma,\iota,R$ be universe-polymorphic types, with $R$ a commutative semiring and with decidable equality on $\sigma$ and on $\iota$. Let

$$
F:(\sigma\to_0\mathbb N)\to\mathbb N
$$

satisfy $F(0)=0$ and

$$
F(a+b)=F(a)+F(b)
$$

for all exponent vectors $a,b$. Let $s$ be a finite set of elements of $\iota$, let $f:\iota\to \mathrm{MvPolynomial}\,\sigma\,R$, and let $b:\iota\to\mathbb N$. Assume that for every $i\in s$ and every exponent vector $m$ in the support of $f_i$,

$$
F(m)= b_i.
$$

Then for every exponent vector $m$ in the support of

$$
\prod_{i\in s} f_i,
$$

one has

$$
F(m)= \sum_{i\in s} b_i.
$$

Proof: the proof is the same induction on $s$ as in D1. The empty case uses $F(0)=0$. In the insertion step, an exponent vector in the support of the product decomposes as $m=a+c$, with $a$ in the support of the inserted factor and $c$ in the support of the remaining product. Additivity gives $F(m)=F(a)+F(c)$. The hypothesis gives $F(a)=b_i$, the induction hypothesis gives the equality for $F(c)$, and the sum formula for insertion gives the stated equality.

# D3. `Formalism.GradedWeylDivisibility.rowDeg_add`

For natural numbers $r,n$, exponent vectors

$$
m,m':\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N,
$$

and $a:\mathrm{Fin}\,r$,

$$
\mathrm{rowDeg}(m+m')(a)=\mathrm{rowDeg}(m)(a)+\mathrm{rowDeg}(m')(a).
$$

Proof: unfold `rowDeg` as the finite sum over $s:\mathrm{Fin}\,n$ of the coefficient at $(a,s)$. Addition of finitely supported functions is pointwise, so each coefficient of $m+m'$ is the sum of the corresponding coefficients of $m$ and $m'$. The finite sum over $s$ of these pointwise sums is rewritten using distributivity of finite sums over addition.

# D4. `Formalism.GradedWeylDivisibility.rowDeg_zero`

For natural numbers $r,n$ and $a:\mathrm{Fin}\,r$,

$$
\mathrm{rowDeg}(0)(a)=0,
$$

where $0$ is the zero exponent vector on $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$.

Proof: unfold `rowDeg`; every coefficient of the zero finitely supported function is zero, so the finite sum over $\mathrm{Fin}\,n$ is zero.

# D5. `Formalism.GradedWeylDivisibility.rowDeg_single`

For natural numbers $r,n$, elements $b,a:\mathrm{Fin}\,r$, and $s:\mathrm{Fin}\,n$,

$$
\mathrm{rowDeg}\bigl(\mathrm{single}((b,s),1)\bigr)(a)
=
\begin{cases}
1,& b=a,\\
0,& b\ne a.
\end{cases}
$$

Equivalently,

$$
\mathrm{rowDeg}\bigl(\mathrm{single}((b,s),1)\bigr)(a)
=
\text{if } b=a \text{ then } 1 \text{ else } 0.
$$

Proof: unfold `rowDeg` and use the defining property of a finitely supported singleton. For fixed $a$, the coefficient at $(a,t)$ is nonzero only if $b=a$ and $t=s$. If $b=a$, the sum over $t:\mathrm{Fin}\,n$ has exactly one nonzero term, equal to $1$. If $b\ne a$, every term is zero.

# D6. `Formalism.GradedWeylDivisibility.rowPart`

The implicit parameters are natural numbers $r,n$. The explicit parameters are a natural number $k$ and an exponent vector

$$
m:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N.
$$

The definition is

$$
\mathrm{rowPart}(k,m)
=
\sum_{\substack{a:\mathrm{Fin}\,r\\ a.\mathrm{val}<k}}
\mathrm{rowDeg}(m)(a),
$$

a natural number. Thus it is the sum of the row degrees of $m$ over exactly those rows whose numeric index is less than $k$. The declaration lies in the noncomputable section.

# D7. `Formalism.GradedWeylDivisibility.rowPart_zero`

For natural numbers $r,n$ and $k:\mathbb N$,

$$
\mathrm{rowPart}(k,0)=0,
$$

where $0$ is the zero exponent vector on $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$.

Proof: use the definition of `rowPart` and D4, `rowDeg_zero`; every row degree of the zero vector is zero, so the filtered finite sum is zero.

# D8. `Formalism.GradedWeylDivisibility.rowPart_add`

For natural numbers $r,n$, $k:\mathbb N$, and exponent vectors

$$
m,m':\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N,
$$

$$
\mathrm{rowPart}(k,m+m')
=
\mathrm{rowPart}(k,m)+\mathrm{rowPart}(k,m').
$$

Proof: use the definition of `rowPart`, D3 `rowDeg_add`, and distributivity of finite sums over addition. The sum over the filtered rows of the sum of row degrees splits into the sum of the two filtered sums.

# D9. `Formalism.GradedWeylDivisibility.rowPart_single`

For natural numbers $r,n$, $k:\mathbb N$, $b:\mathrm{Fin}\,r$, and $s:\mathrm{Fin}\,n$,

$$
\mathrm{rowPart}\bigl(k,\mathrm{single}((b,s),1)\bigr)
=
\begin{cases}
1,& b.\mathrm{val}<k,\\
0,& \text{otherwise}.
\end{cases}
$$

Equivalently,

$$
\mathrm{rowPart}\bigl(k,\mathrm{single}((b,s),1)\bigr)
=
\text{if } b.\mathrm{val}<k \text{ then } 1 \text{ else } 0.
$$

Proof: unfold `rowPart` and use D5 `rowDeg_single`. The sum becomes the finite sum over rows $a$ with $a.\mathrm{val}<k$ of the indicator of $b=a$. Such a sum is $1$ exactly when $b$ itself belongs to the filtered set of rows, i.e. exactly when $b.\mathrm{val}<k$, and is $0$ otherwise.

# D10. `Formalism.GradedWeylDivisibility.rowTot`

The implicit parameters are natural numbers $r,n$. The explicit parameter is an exponent vector

$$
m:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N.
$$

The definition is

$$
\mathrm{rowTot}(m)=\sum_{a:\mathrm{Fin}\,r}\mathrm{rowDeg}(m)(a),
$$

a natural number. Thus it is the sum of all row degrees of $m$. The declaration lies in the noncomputable section.

# D11. `Formalism.GradedWeylDivisibility.rowTot_zero`

For natural numbers $r,n$,

$$
\mathrm{rowTot}(0)=0,
$$

where $0$ is the zero exponent vector on $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$.

Proof: use the definition of `rowTot` and D4 `rowDeg_zero`; the sum over all rows of zero row degrees is zero.

# D12. `Formalism.GradedWeylDivisibility.rowTot_add`

For natural numbers $r,n$ and exponent vectors

$$
m,m':\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N,
$$

$$
\mathrm{rowTot}(m+m')=\mathrm{rowTot}(m)+\mathrm{rowTot}(m').
$$

Proof: use the definition of `rowTot`, D3 `rowDeg_add`, and distributivity of finite sums over addition.

# D13. `Formalism.GradedWeylDivisibility.rowTot_single`

For natural numbers $r,n$, $b:\mathrm{Fin}\,r$, and $s:\mathrm{Fin}\,n$,

$$
\mathrm{rowTot}\bigl(\mathrm{single}((b,s),1)\bigr)=1.
$$

Proof: unfold `rowTot` and use D5 `rowDeg_single`. The sum over all rows $a$ of the indicator of $b=a$ is $1$, because exactly the row $a=b$ contributes.

# D14. `Formalism.GradedWeylDivisibility.support_X_subset'`

Let $\sigma,R$ be universe-polymorphic types, with $R$ a commutative semiring. For every $v:\sigma$,

$$
\mathrm{support}(X_v)\subseteq
\{\mathrm{single}(v,1)\},
$$

where $X_v$ is the polynomial variable indexed by $v$ in $\mathrm{MvPolynomial}\,\sigma\,R$.

Proof: this follows directly from the standard support inclusion for monomials: the variable $X_v$ is the monomial with coefficient $1$ and exponent vector $\mathrm{single}(v,1)$, so its support is contained in the singleton consisting of that exponent vector.

# D15. `Formalism.GradedWeylDivisibility.initMinor_term_support`

Let $R$ be a commutative ring, let $r,n,s$ be natural numbers, let $I:\mathrm{Fin}\,s\to\mathrm{Fin}\,r$, and let $hs:s\le n$. Let $\sigma$ be a permutation of $\mathrm{Fin}\,s$, and let

$$
m:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N.
$$

Assume that

$$
m\in
\mathrm{support}\left(
\prod_{i:\mathrm{Fin}\,s}
X_{(I(\sigma(i)),\,\mathrm{castLE}(hs,i))}
\right),
$$

where the second coordinate is the element of $\mathrm{Fin}\,n$ obtained from $i$ using $hs$. Then

$$
\Bigl(\forall k:\mathbb N,\quad
\mathrm{rowPart}(k,m)
=
\#\{p:\mathrm{Fin}\,s\mid (I(p)).\mathrm{val}<k\}
\Bigr)
$$

and

$$
\mathrm{rowTot}(m)=s.
$$

Proof: apply D2 twice. For the first assertion, fix $k$. Use the additive function $\mathrm{rowPart}(k,\cdot)$, whose zero and additivity properties are D7 and D8. The index set is all of $\mathrm{Fin}\,s$, the factors are the variables $X_{(I(\sigma(i)),\mathrm{castLE}(hs,i))}$, and the bound for the $i$-th factor is $1$ if $(I(\sigma(i))).\mathrm{val}<k$, and $0$ otherwise. For each factor, D14 puts every support vector inside the singleton at the corresponding exponent vector, and D9 computes $\mathrm{rowPart}(k,\cdot)$ on that singleton as exactly the stated indicator. D2 then gives the sum of these indicators over $i:\mathrm{Fin}\,s$. Reindexing the finite sum along the permutation $\sigma$ changes it to the sum over $p:\mathrm{Fin}\,s$ of the indicator of $(I(p)).\mathrm{val}<k$. A finite sum of Boolean indicators is the cardinality of the filtered set, yielding the first equality.

For the second assertion, use D2 with the additive function `rowTot`, whose zero and additivity properties are D11 and D12, and with all bounds equal to $1$. D14 and D13 verify that every support vector of each variable factor has `rowTot` equal to $1$. The resulting sum over $i:\mathrm{Fin}\,s$ of $1$ is $s$, so $\mathrm{rowTot}(m)=s$.

# D16. `Formalism.GradedWeylDivisibility.initMinor_support`

Let $R$ be a commutative ring, let $r,n,s$ be natural numbers, let $I:\mathrm{Fin}\,s\to\mathrm{Fin}\,r$, and let $hs:s\le n$. Let

$$
m:\mathrm{Fin}\,r\times \mathrm{Fin}\,n\to_0\mathbb N
$$

and assume that

$$
m\in \mathrm{support}(\mathrm{initMinor}(R,I,hs)).
$$

Then

$$
\Bigl(\forall k:\mathbb N,\quad
\mathrm{rowPart}(k,m)\le \min(k,s)
\Bigr)
$$

and

$$
\mathrm{rowTot}(m)=s.
$$

Proof: split on whether $I$ is injective.

If $I$ is injective, unfold the determinant definition of `initMinor`. The determinant is a finite sum over permutations of $\mathrm{Fin}\,s$ of signed products of the matrix entries. Since $m$ lies in the support of this finite sum, it lies in the support of at least one summand. That summand is a scalar multiple of a product of variables of the form used in D15. Removing the scalar factor, D15 applies to that product and gives, for every $k$,

$$
\mathrm{rowPart}(k,m)
=
\#\{p:\mathrm{Fin}\,s\mid (I(p)).\mathrm{val}<k\},
$$

and also $\mathrm{rowTot}(m)=s$. To bound the cardinality, injectivity of $I$ gives

$$
\#\{p:\mathrm{Fin}\,s\mid (I(p)).\mathrm{val}<k\}
\le
\#\{a:\mathrm{Fin}\,r\mid a.\mathrm{val}<k\}.
$$

The latter cardinality is $\min(r,k)$, hence at most $k$. Also

$$
\#\{p:\mathrm{Fin}\,s\mid (I(p)).\mathrm{val}<k\}
\le
\#(\mathrm{Fin}\,s)=s.
$$

Therefore it is at most $\min(k,s)$. The equality $\mathrm{rowTot}(m)=s$ is the second conclusion from D15.

If $I$ is not injective, choose distinct $p,q:\mathrm{Fin}\,s$ with $I(p)=I(q)$. Then rows $p$ and $q$ of the matrix defining `initMinor` are equal, so the determinant is zero. Hence `initMinor` is the zero polynomial, its support is empty, contradicting the hypothesis that $m$ lies in that support. Thus the noninjective case cannot occur, and the stated conclusions hold in the injective case.

# D17. `Formalism.GradedWeylDivisibility.sum_min_eq_shapeDeg`

Let $n,K$ be natural numbers, let $sz:\mathrm{Fin}\,K\to\mathbb N$, let $hsz$ be the assumption

$$
\forall j:\mathrm{Fin}\,K,\quad sz(j)\le n,
$$

and let $k:\mathbb N$. Then

$$
\sum_{j:\mathrm{Fin}\,K}\min(k,sz(j))
=
\sum_{\substack{t:\mathrm{Fin}\,n\\ t.\mathrm{val}<k}}
\mathrm{shapeDeg}(sz,t).
$$

Proof: rewrite each `shapeDeg` value using its defining cardinality, then rewrite cardinalities as finite sums of Boolean indicators. Interchange the finite sums over $t$ and $j$. For a fixed $j$, the inner sum over $t:\mathrm{Fin}\,n$ with $t.\mathrm{val}<k$ of the indicator of $t.\mathrm{val}<sz(j)$ is the cardinality of

$$
\{t:\mathrm{Fin}\,n\mid t.\mathrm{val}<k\ \text{and}\ t.\mathrm{val}<sz(j)\}.
$$

This set is the same as

$$
\{t:\mathrm{Fin}\,n\mid t.\mathrm{val}<\min(k,sz(j))\}.
$$

Since $hsz$ gives $sz(j)\le n$, the threshold $\min(k,sz(j))$ is at most $n$. The standard finite-cardinality formula for initial segments of `Fin n` then gives cardinality $\min(k,sz(j))$. Summing these equalities over $j:\mathrm{Fin}\,K$ yields the stated identity.
