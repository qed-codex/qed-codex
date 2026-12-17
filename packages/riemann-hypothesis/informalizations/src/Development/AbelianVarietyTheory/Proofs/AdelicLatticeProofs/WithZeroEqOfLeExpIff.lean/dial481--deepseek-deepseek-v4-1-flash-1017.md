---
module: "src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/WithZeroEqOfLeExpIff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is a transitivity statement for places in a quadratic extension of number fields: if a number field $L$ is generated over a base field $K$ by an element $\theta$ with $\theta^2=\delta$, and if $\sigma$ is the conjugation sending $\theta$ to $-\theta$, then the primes of the ring of integers of $L$ lying above a fixed prime of the ring of integers of $K$ are either equal to a given one or are its $\sigma$-conjugate. Equivalently, conjugation acts transitively on each fiber of the restriction map on places.

The proof rests on three valuation-compatibility facts. First, an element of the multiplicative value monoid below $1$ is determined by its order relative to all negative integral powers. Second, a ring automorphism transports integer valuations along the corresponding comap of prime ideals. Third, the same transport property holds for normalized valuations on number fields.

## 1. The value monoid and threshold determination

Let

$$
M=\{0_M\}\cup\{t^k:k\in\mathbb Z\}
$$

be the multiplicative monoid obtained by adjoining an absorbing zero to the integer powers of a formal generator $t$. Thus $t^0=1$, $t^k t^l=t^{k+l}$, and $0_M\cdot m=0_M$ for every $m\in M$. The order is defined by

$$
0_M\le t^k\quad\text{for all }k,\qquad
t^k\le t^l\iff k\le l.
$$

This is the value monoid used for all valuations below.

<!-- lean: GlobalTheory.QNorm.withZero_eq_of_le_exp_iff -->
**Theorem 1.** Let $a,b\in M$ with $a\le 1$ and $b\le 1$. If for every natural number $n$,

$$
a\le t^{-n}\iff b\le t^{-n},
$$

then $a=b$.

**Proof.** Every nonzero element of $M$ that is at most $1$ has the form $t^{-n}$ for a unique $n\in\mathbb N$: if $b=t^k\le t^0=1$, then $k\le0$, so $n=-k\ge0$.

First note the following consequence. If $b\ne0_M$, $b\le1$, and $b\le t^{-n}$ implies $a\le t^{-n}$ for every $n$, then $a\le b$. Indeed, writing $b=t^{-n_0}$, the implication with $n=n_0$ gives $a\le t^{-n_0}=b$.

Also, if $a\le t^{-n}$ for every $n$, then $a=0_M$. Otherwise $a=t^k$ with $k\in\mathbb Z$, and choosing $n$ so large that $k>-n$ makes $t^k\le t^{-n}$ false.

Now suppose first that $b=0_M$. Since $0_M\le t^{-n}$ for every $n$, the equivalence gives $a\le t^{-n}$ for every $n$, hence $a=0_M=b$. The case $a=0_M$ is symmetric. If both are nonzero, then the equivalence gives $b\le t^{-n}\Rightarrow a\le t^{-n}$ for every $n$, so the consequence above yields $a\le b$. Interchanging $a$ and $b$ gives $b\le a$. Hence $a=b$. The hypotheses $a\le1$ and $b\le1$ are used precisely to put both elements in the set $\{0_M\}\cup\{t^{-n}:n\in\mathbb N\}$ and to write the nonzero one as a negative integral power.

## 2. Integer valuations under ring automorphisms

Let $R$ be a Dedekind domain. For a height-one prime ideal $\mathfrak p$ of $R$, define the integer valuation

$$
v_{\mathfrak p}:R\to M
$$

by $v_{\mathfrak p}(0)=0_M$, and for nonzero $r\in R$, by $v_{\mathfrak p}(r)=t^{-k}$, where $k$ is the exponent of $\mathfrak p$ in the prime factorization of the principal ideal $(r)$. Equivalently, for every $j\in\mathbb N$,

$$
v_{\mathfrak p}(r)\le t^{-j}\iff r\in\mathfrak p^j.
$$

This equivalence is immediate from the definition and remains valid for $r=0$.

<!-- lean: GlobalTheory.QNorm.intValuation_of_eq_comap -->
**Theorem 2.** Let $\alpha:R\to R$ be a ring automorphism. Let $\mathfrak p,\mathfrak q$ be height-one primes of $R$ with

$$
\mathfrak q=\alpha^{-1}(\mathfrak p).
$$

Then for every $r\in R$,

$$
v_{\mathfrak q}(r)=v_{\mathfrak p}(\alpha(r)).
$$

**Proof.** Since $\alpha$ is an automorphism, for every $j\in\mathbb N$,

$$
\mathfrak q^j=(\alpha^{-1}\mathfrak p)^j=\alpha^{-1}(\mathfrak p^j).
$$

Hence

$$
r\in\mathfrak q^j\iff \alpha(r)\in\mathfrak p^j.
$$

Using the threshold description of integer valuations, we get

$$
v_{\mathfrak q}(r)\le t^{-j}\iff v_{\mathfrak p}(\alpha(r))\le t^{-j}
$$

for every $j\in\mathbb N$. If $r=0$, both valuations are $0_M$. If $r\ne0$, write

$$
v_{\mathfrak q}(r)=t^{-k},\qquad v_{\mathfrak p}(\alpha(r))=t^{-l}
$$

with $k,l\in\mathbb N$. Here $\alpha(r)\ne0$ because $\alpha$ is injective. The threshold equivalence says that for every $j$,

$$
k\ge j\iff l\ge j.
$$

Taking $j=k$ gives $l\ge k$, and taking $j=l$ gives $k\ge l$. Thus $k=l$, so the valuations agree. The Dedekind hypothesis supplies the height-one primes and the prime factorization used to define $v_{\mathfrak p}$, while the automorphism hypothesis is used to identify powers of $\mathfrak q$ with preimages of powers of $\mathfrak p$.

## 3. Field valuations under ring automorphisms

Let $E$ be a number field with ring of integers $\mathcal O_E$. For a height-one prime $\mathfrak P$ of $\mathcal O_E$, let

$$
U_{\mathfrak P}:E\to M
$$

be the normalized discrete valuation extending $v_{\mathfrak P}$. Explicitly, for $z=c/d$ with $c,d\in\mathcal O_E$ and $d\ne0$,

$$
U_{\mathfrak P}(z)=\frac{v_{\mathfrak P}(c)}{v_{\mathfrak P}(d)},
$$

with $U_{\mathfrak P}(0)=0_M$; the quotient is taken in the group $M\setminus\{0_M\}$ when $c\ne0$. This is well defined because $\mathcal O_E$ is a Dedekind domain and $E$ is its fraction field.

<!-- lean: GlobalTheory.QNorm.valuation_of_eq_comap -->
**Theorem 3.** Let $\tau:E\to E$ be a ring automorphism, and let $\widetilde\tau:\mathcal O_E\to\mathcal O_E$ be the induced automorphism. Let $\mathfrak P,\mathfrak Q$ be height-one primes of $\mathcal O_E$ with

$$
\mathfrak Q=\widetilde\tau^{-1}(\mathfrak P).
$$

Then for every $z\in E$,

$$
U_{\mathfrak Q}(z)=U_{\mathfrak P}(\tau(z)).
$$

**Proof.** Write $z=c/d$ with $c,d\in\mathcal O_E$ and $d\ne0$. Since $\tau$ is an automorphism, $\tau(z)=\tau(c)/\tau(d)$ and $\tau(d)\ne0$. The induced automorphism $\widetilde\tau$ sends an element of $\mathcal O_E$ to the integral element whose image in $E$ is its image under $\tau$. Applying Theorem 2 to $\widetilde\tau$ and to the elements $c,d$ gives

$$
v_{\mathfrak Q}(c)=v_{\mathfrak P}(\widetilde\tau(c)),
\qquad
v_{\mathfrak Q}(d)=v_{\mathfrak P}(\widetilde\tau(d)).
$$

Therefore

$$
U_{\mathfrak Q}(z)
=\frac{v_{\mathfrak Q}(c)}{v_{\mathfrak Q}(d)}
=\frac{v_{\mathfrak P}(\widetilde\tau(c))}{v_{\mathfrak P}(\widetilde\tau(d))}
=U_{\mathfrak P}\!\left(\frac{\widetilde\tau(c)}{\widetilde\tau(d)}\right)
=U_{\mathfrak P}(\tau(z)).
$$

If $c=0$, both sides are $0_M$. The number-field hypothesis ensures that $E$ is the fraction field of $\mathcal O_E$, and the automorphism hypothesis ensures that $\tau$ preserves integrality and maps nonzero denominators to nonzero denominators.

## 4. Quadratic conjugation and places

Let $K\subset L$ be number fields, with rings of integers $\mathcal O_K\subset\mathcal O_L$. A quadratic conjugation datum consists of elements $\delta\in K$, $\theta\in L$, and a $K$-algebra automorphism $\sigma$ of $L$ such that:

1. $\delta$ is not a square in $K$;
2. $\theta^2=\delta$ in $L$;
3. $\sigma(\theta)=-\theta$;
4. every element of $L$ is of the form $u+v\theta$ with $u,v\in K$.

Let $\widetilde\sigma$ be the induced automorphism of $\mathcal O_L$. For a height-one prime $\mathfrak r$ of $\mathcal O_L$, write

$$
\mathfrak r_K=\mathfrak r\cap \mathcal O_K
$$

for its contraction to $\mathcal O_K$, and let $V_{\mathfrak r}$ be the normalized valuation on $L$ associated to $\mathfrak r$, as in Section 3.

*Lemma 1.* For every $g\in\mathcal O_K$,

$$
\widetilde\sigma(\iota(g))=\iota(g),
$$

where $\iota:\mathcal O_K\to\mathcal O_L$ is the natural inclusion.

**Proof.** Both sides are elements of $\mathcal O_L$. Their images in $L$ agree because $\sigma$ fixes $K$, and $\iota(g)$ lies in the image of $K$ in $L$. Since the inclusion $\mathcal O_L\to L$ is injective, the elements themselves are equal.

*Lemma 2.* Under the quadratic conjugation datum, for every $x\in\mathcal O_L$ there exists $m\in\mathcal O_K$ such that

$$
\iota(m)=x\,\widetilde\sigma(x).
$$

**Proof.** View $x$ as an element of $L$ and write $x=u+v\theta$ with $u,v\in K$. Since $\sigma$ fixes $K$ and sends $\theta$ to $-\theta$,

$$
\sigma(x)=u-v\theta.
$$

Using $\theta^2=\delta$, we obtain

$$
x\sigma(x)=(u+v\theta)(u-v\theta)=u^2-v^2\delta\in K.
$$

The element $x\sigma(x)$ is integral over $\mathbb Z$, because $x$ and $\sigma(x)$ both lie in $\mathcal O_L$, and products of integral elements are integral. Since it lies in $K$ and is integral over $\mathbb Z$, it lies in $\mathcal O_K$, the integral closure of $\mathbb Z$ in $K$. Let $m\in\mathcal O_K$ be its preimage. The element $x\widetilde\sigma(x)\in\mathcal O_L$ has the same image in $L$ as $x\sigma(x)$, hence as $\iota(m)$. Injectivity of $\mathcal O_L\to L$ gives $\iota(m)=x\widetilde\sigma(x)$.

We can now state the main theorem.

<!-- lean: GlobalTheory.QNorm.conj_places_transitive -->
**Theorem 4.** Assume the quadratic conjugation datum above. Then:

1. For every height-one prime $\mathfrak r$ of $\mathcal O_L$, there exists a height-one prime $\mathfrak r'$ of $\mathcal O_L$ such that

$$
\mathfrak r'_K=\mathfrak r_K
$$

and

$$
V_{\mathfrak r'}(y)=V_{\mathfrak r}(\sigma(y))
$$

for every $y\in L$.

2. If $\mathfrak r,\mathfrak s$ are height-one primes of $\mathcal O_L$ with

$$
\mathfrak s_K=\mathfrak r_K,
$$

then either $\mathfrak s=\mathfrak r$, or

$$
V_{\mathfrak s}(y)=V_{\mathfrak r}(\sigma(y))
$$

for every $y\in L$.

**Proof.** For the first assertion, fix a height-one prime $\mathfrak r$ of $\mathcal O_L$, and set

$$
\mathfrak r'=\widetilde\sigma^{-1}(\mathfrak r).
$$

Since $\widetilde\sigma$ is an automorphism of $\mathcal O_L$, the ideal $\mathfrak r'$ is again a height-one prime. For $g\in\mathcal O_K$, Lemma 1 gives

$$
g\in\mathfrak r'_K
\iff \widetilde\sigma(\iota(g))\in\mathfrak r
\iff \iota(g)\in\mathfrak r
\iff g\in\mathfrak r_K.
$$

Thus $\mathfrak r'_K=\mathfrak r_K$. Applying Theorem 3 to the ring automorphism $\sigma$ of $L$ and to the primes $\mathfrak r'=\widetilde\sigma^{-1}(\mathfrak r)$ and $\mathfrak r$ gives

$$
V_{\mathfrak r'}(y)=V_{\mathfrak r}(\sigma(y))
$$

for every $y\in L$.

For the second assertion, let $\mathfrak r,\mathfrak s$ be height-one primes of $\mathcal O_L$ with $\mathfrak s_K=\mathfrak r_K$. If $\mathfrak s=\mathfrak r$, there is nothing to prove. Suppose $\mathfrak s\ne\mathfrak r$. We will show that $\mathfrak s=\widetilde\sigma^{-1}(\mathfrak r)$, after which Theorem 3 gives the desired valuation equality.

Assume for contradiction that $\mathfrak s\ne\widetilde\sigma^{-1}(\mathfrak r)$. In the ring of integers $\mathcal O_L$, every nonzero prime is maximal. If $\mathfrak s\subseteq\mathfrak r$, maximality would force $\mathfrak s=\mathfrak r$, contrary to assumption. Hence $\mathfrak s\not\subseteq\mathfrak r$. Similarly, if $\mathfrak s\subseteq\widetilde\sigma^{-1}(\mathfrak r)$, maximality would force $\mathfrak s=\widetilde\sigma^{-1}(\mathfrak r)$, contrary to assumption. Hence $\mathfrak s\not\subseteq\widetilde\sigma^{-1}(\mathfrak r)$.

For additive subgroups, containment in the union of two subgroups implies containment in one of them. Therefore, since $\mathfrak s$ is contained in neither $\mathfrak r$ nor $\widetilde\sigma^{-1}(\mathfrak r)$, it is not contained in their union. Choose

$$
x\in\mathfrak s
$$

such that $x\notin\mathfrak r$ and $x\notin\widetilde\sigma^{-1}(\mathfrak r)$. The second condition means $\widetilde\sigma(x)\notin\mathfrak r$.

By Lemma 2, choose $m\in\mathcal O_K$ with

$$
\iota(m)=x\widetilde\sigma(x).
$$

Since $x\in\mathfrak s$, the product $x\widetilde\sigma(x)$ lies in $\mathfrak s$, so $m\in\mathfrak s_K$. By the hypothesis $\mathfrak s_K=\mathfrak r_K$, we have $m\in\mathfrak r_K$, hence $\iota(m)\in\mathfrak r$. Thus

$$
x\widetilde\sigma(x)\in\mathfrak r.
$$

But $\mathfrak r$ is prime, so either $x\in\mathfrak r$ or $\widetilde\sigma(x)\in\mathfrak r$, contradicting the choice of $x$. Hence $\mathfrak s=\widetilde\sigma^{-1}(\mathfrak r)$. Applying Theorem 3 once more gives

$$
V_{\mathfrak s}(y)=V_{\mathfrak r}(\sigma(y))
$$

for every $y\in L$. This completes the proof.
