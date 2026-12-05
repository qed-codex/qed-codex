---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/LcvBasis.lean"
declarations: ["Formalism.DivisionValues.LocalCovolumeBasis.mem_locP'", "Formalism.DivisionValues.LocalCovolumeBasis.len_zero_of_le", "Formalism.DivisionValues.LocalCovolumeBasis.kill", "Formalism.DivisionValues.LocalCovolumeBasis.len_on", "Formalism.DivisionValues.LocalCovolumeBasis.exists_int_mul", "Formalism.DivisionValues.covolume_via_basis"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "147dae84fba8f14822633efb5a5ffa18d842b52b2013668ccce39a7a571e93a9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 3, "verified": 6, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens the namespaces `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.HermitianLatticesTheory`. The ring of integers of a number field $K$ is denoted by $\mathcal O_K$ in this account, corresponding to `𝓞 K`.

The declarations D1–D7 use ambient variables

$$
K:\mathrm{Type},\quad [\mathrm{Field}\ K],\quad [\mathrm{NumberField}\ K],\quad
V:\mathrm{Type},\quad [\mathrm{AddCommGroup}\ V],\quad [\mathrm{Module}\ (\mathcal O_K)\ V].
$$

Here both $K$ and $V$ are in `Type` (universe $0$). D8 uses the same assumptions on $K$, but no ambient $V$. D9 proves the closed proposition `Formalism.DivisionValues.LcvBasis`; its implicit $K$ is in `Type` with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex` assumptions.

The notation `localization₂ p L` denotes the localization of a submodule $L$ at a prime ideal $p$, using the prime complement. The notation `locLen p A B` denotes the natural-number local length at $p$ of $A$ relative to $B$. The notation `idx w A B` denotes the integer local index at the height-one prime $w$. The notation `HeightOneSpectrum (𝓞 K)` denotes the height-one spectrum of $\mathcal O_K$, and `InfinitePlace K` denotes the infinite places of $K$. Finite sums over height-one primes are written $\sum^{\mathrm{fin}}_w$. All module lengths below are lengths over $\mathcal O_K$, and `Module.length` takes values in extended natural numbers.

---

## D1. `Formalism.DivisionValues.LocalCovolumeBasis.mem_locP'`

Let $p$ be an ideal of $\mathcal O_K$, assume $p$ is prime, let $L\le V$ be an $\mathcal O_K$-submodule, and let $x\in V$. Then

$$
x\in \operatorname{localization}_2(p,L)
\quad\Longleftrightarrow\quad
\exists s\in \mathcal O_K,\; s\notin p \text{ and } s\cdot x\in L.
$$

This is the defining membership criterion for the localization. The proof is immediate by unfolding `localization₂` as localization with respect to the prime complement; hence it is proved by reflexivity of the equivalence.

---

## D2. `Formalism.DivisionValues.LocalCovolumeBasis.len_zero_of_le`

Let $P,Q\le V$ be $\mathcal O_K$-submodules with $P\le Q$. Consider the quotient of $P$ by the preimage under the inclusion $P\to V$ of $Q$, equivalently by $P\cap Q$. Then

$$
\operatorname{length}_{\mathcal O_K}\!\left(P/(Q\cap P)\right)=0.
$$

Since $P\le Q$, this quotient is in fact $P/P$. The proof applies the criterion that a module has length zero iff it is a subsingleton. It uses quotient induction: for two elements of the quotient represented by $x,y\in P$, the difference $x-y$ lies in $Q$ because $P\le Q$, so the two quotient classes are equal.

---

## D3. `Formalism.DivisionValues.LocalCovolumeBasis.kill`

Let $N\le V$ be an $\mathcal O_K$-submodule, let $a\in V$, and let $p$ be an ideal of $\mathcal O_K$ such that

$$
\forall r\in \mathcal O_K,\qquad r\in p \Longleftrightarrow r\cdot a\in N.
$$

Let $s\in p$, and let $y\in N+\langle a\rangle$, where $\langle a\rangle$ is the $\mathcal O_K$-span of $\{a\}$. Then

$$
s\cdot y\in N.
$$

The proof writes $y=n+c\,a$ with $n\in N$ and $c\in\mathcal O_K$. Then $s y=s n+c(s a)$. The term $s n$ lies in $N$, and $s a\in N$ by the hypothesis on $p$; hence $c(s a)\in N$. Thus $s y\in N$.

---

## D4. `Formalism.DivisionValues.LocalCovolumeBasis.len_off`

Let $N\le V$, $a\in V$, and let $p$ be a maximal ideal of $\mathcal O_K$ satisfying

$$
\forall r\in \mathcal O_K,\qquad r\in p \Longleftrightarrow r\cdot a\in N.
$$

Let $q$ be a prime ideal of $\mathcal O_K$ which is proper, $q\ne \top$, and suppose $q\ne p$. Then

$$
\operatorname{length}_{\mathcal O_K}\!\left(
\frac{\operatorname{localization}_2(q,N+\langle a\rangle)}
{\operatorname{localization}_2(q,N)}
\right)=0.
$$

More exactly, the denominator is the preimage of $\operatorname{localization}_2(q,N)$ under the subtype inclusion into $\operatorname{localization}_2(q,N+\langle a\rangle)$. The proof uses D2 by showing

$$
\operatorname{localization}_2(q,N+\langle a\rangle)\le
\operatorname{localization}_2(q,N).
$$

Since $p$ is maximal, $q$ is a proper prime distinct from $p$, so there exists $s\in p$ with $s\notin q$. Given $x$ in the localization of $N+\langle a\rangle$ at $q$, choose $t\notin q$ with $t x\in N+\langle a\rangle$. Then $s t\notin q$, and D3 gives $(s t)x\in N$. Hence $x$ lies in the localization of $N$ at $q$.

---

## D5. `Formalism.DivisionValues.LocalCovolumeBasis.len_on`

Let $N\le V$, $a\in V$, and let $q$ be a prime ideal of $\mathcal O_K$ which is also maximal. Assume

$$
\forall r\in \mathcal O_K,\qquad r\in q \Longleftrightarrow r\cdot a\in N.
$$

Then

$$
\operatorname{length}_{\mathcal O_K}\!\left(
\frac{\operatorname{localization}_2(q,N+\langle a\rangle)}
{\operatorname{localization}_2(q,N)}
\right)=1.
$$

Again the denominator is understood as the preimage under the subtype inclusion. The proof sets $M=N+\langle a\rangle$. It constructs the $\mathcal O_K$-linear map

$$
\mathcal O_K\longrightarrow \operatorname{localization}_2(q,M)/\operatorname{localization}_2(q,N),
\qquad
r\longmapsto r\cdot a \pmod{\operatorname{localization}_2(q,N)}.
$$

Using D1 and the maximality of $q$, one shows this map is surjective. Its kernel is exactly $q$, again using D1 and the hypothesis relating $q$ to $N$ and $a$. Hence the quotient is isomorphic to $\mathcal O_K/q$. Since $q$ is maximal, $\mathcal O_K/q$ is simple, so its length is $1$.

---

## D6. `Formalism.DivisionValues.LocalCovolumeBasis.le_of_image`

Let $A,N,M_1,M_2\le V$ be $\mathcal O_K$-submodules. Assume

$$
N\le M_2,\qquad M_1\le A,
$$

and assume that the images of $A\cap M_1$ and $A\cap M_2$ under the quotient map

$$
A\longrightarrow A/(A\cap N)
$$

are equal:

$$
q(A\cap M_1)=q(A\cap M_2).
$$

Then

$$
M_1\le M_2.
$$

The proof takes $x\in M_1$. Since $M_1\le A$, the class of $x$ in $A/(A\cap N)$ belongs to the image of $A\cap M_1$, hence to the image of $A\cap M_2$. Thus there exists $z\in A\cap M_2$ with the same quotient class as $x$. Then $z-x\in N$. Since $N\le M_2$ and $z\in M_2$, it follows that $x=z-(z-x)\in M_2$.

---

## D7. `Formalism.DivisionValues.LocalCovolumeBasis.key`

Let $A\le V$ be an $\mathcal O_K$-submodule. For every natural number $n$ and every $\mathcal O_K$-submodule $N\le A$, if

$$
[A:N]=n
$$

in the sense that the relative index of the additive subgroup $N$ in $A$ is $n$, and if $n\ne 0$, then the following three statements hold.

1. For every height-one prime $w$ of $\mathcal O_K$, the length

$$
\operatorname{length}_{\mathcal O_K}\!\left(
\frac{\operatorname{localization}_2(w,A)}
{\operatorname{localization}_2(w,N)}
\right)
$$

is not the top element of the extended natural numbers; equivalently it is finite.

2. The support of the function

$$
w\longmapsto \operatorname{locLen}(w,A,N)
$$

on the height-one spectrum is finite.

3. One has

$$
\log(n)
=
\sum^{\mathrm{fin}}_{w}
\log\bigl(\operatorname{absNorm}(w)\bigr)\,
\operatorname{locLen}(w,A,N),
$$

where $w$ ranges over the height-one spectrum, $\operatorname{absNorm}(w)$ is the absolute norm of the ideal $w$, and the logarithm is the real logarithm.

The proof is by strong induction on $n$.

In the case $N=A$, the relative index is $1$, so $n=1$. For every $w$, `indexBasic_locLen_self` gives $\operatorname{locLen}(w,A,A)=0$, and D2 gives the corresponding localization quotient length zero. Hence the support is empty and the logarithmic identity is $\log 1=0$.

Assume now $N<A$. Consider the finite set of intermediate submodules

$$
S=\{M\mid N<M\le A\}.
$$

This set is finite: mapping $M\in S$ to its image in the finite quotient $A/(A\cap N)$ is injective by D6. Choose a minimal element $M_0\in S$. Choose $a\in M_0\setminus N$. By minimality, for every $b\in M_0\setminus N$ one has

$$
N+\langle b\rangle=M_0.
$$

In particular,

$$
M_0=N+\langle a\rangle.
$$

Define

$$
p=\{r\in\mathcal O_K\mid r\cdot a\in N\}.
$$

Using the minimality of $M_0$, one shows that $p$ is a maximal ideal: if an ideal $J$ properly contains $p$ and contains $x$ with $x a\notin N$, then $N+\langle x a\rangle=M_0$; writing $a=n+s x a$ and reducing modulo $J$ forces $1\in J$.

The quotient $M_0/N$ is isomorphic to $\mathcal O_K/p$ via $r\mapsto r a$. Hence

$$
[M_0:N]=\operatorname{absNorm}(p).
$$

Let

$$
m=[A:M_0].
$$

Then multiplicativity of relative indices gives

$$
n=[A:N]=m\,[M_0:N]=m\,\operatorname{absNorm}(p).
$$

Since $N<M_0$, one has $\operatorname{absNorm}(p)\ge 2$, so $m<n$ and $m\ne 0$. The induction hypothesis applies to $M_0\le A$ with index $m$.

Let $w_0$ be the height-one prime corresponding to $p$. D5 gives, at $w_0$,

$$
\operatorname{length}\left(
\frac{\operatorname{localization}_2(w_0,M_0)}
{\operatorname{localization}_2(w_0,N)}
\right)=1.
$$

D4 gives, for every $w\ne w_0$,

$$
\operatorname{length}\left(
\frac{\operatorname{localization}_2(w,M_0)}
{\operatorname{localization}_2(w,N)}
\right)=0.
$$

Thus the local length of $M_0$ relative to $N$ is the indicator of $w_0$. The additivity result `indexBasic_len_add`, together with monotonicity of localization, gives for every $w$

$$
\operatorname{locLen}(w,A,N)
=
\mathbf 1_{w=w_0}
+
\operatorname{locLen}(w,A,M_0).
$$

Now the induction hypothesis for $M_0\le A$ gives finiteness of the local lengths, finiteness of the support of $\operatorname{locLen}(w,A,M_0)$, and

$$
\log(m)
=
\sum^{\mathrm{fin}}_{w}
\log(\operatorname{absNorm}(w))\,
\operatorname{locLen}(w,A,M_0).
$$

The finite support in the conclusion is contained in the union of the support from the induction hypothesis and the singleton $\{w_0\}$. The logarithmic identity follows from

$$
\log(n)=\log(m\,\operatorname{absNorm}(p))
=
\log(m)+\log(\operatorname{absNorm}(p)),
$$

using the induction identity and the singleton contribution at $w_0$. The finiteness of the first displayed localization lengths follows from the displayed additivity formula and the induction hypothesis.

---

## D8. `Formalism.DivisionValues.LocalCovolumeBasis.exists_int_mul`

Let $d$ be a natural number, let $L\le (\mathrm{Fin}\,d\to K)$ be an $\mathcal O_K$-submodule, and assume

$$
\operatorname{span}_K(L)=(\mathrm{Fin}\,d\to K).
$$

Let $e:\mathrm{Fin}\,d\to(\mathrm{Fin}\,d\to K)$ be any family of vectors. Then there exists a nonzero integer $y$ such that

$$
\forall i,\qquad y\cdot e_i\in L,
$$

where $y$ is regarded as an element of $K$.

The proof chooses a $K$-linearly independent subset of $L$ which spans the whole $K$-vector space. Since $L$ spans over $K$, this gives a $K$-basis of $(\mathrm{Fin}\,d\to K)$ whose elements lie in $L$. It then writes each $e_i$ in this basis and considers the finite set of all coordinates of all $e_i$ in this basis. The theorem `exists_integral_multiples` over $\mathbb Z$ and $\mathbb Q$ supplies a nonzero integer $y$ such that all those coordinates multiplied by $y$ are integral over $\mathbb Z$. Since $K$ is a number field and $\mathcal O_K$ is its ring of integers, these elements lie in $\mathcal O_K$. Therefore each $y e_i$ is an $\mathcal O_K$-linear combination of basis elements lying in $L$, so $y e_i\in L$.

---

## D9. `Formalism.DivisionValues.covolume_via_basis`

The theorem proves the proposition `Formalism.DivisionValues.LcvBasis`. Expanded, it says the following.

Let $K$ be a number field in `Type` with `StarRing` and `IsTotallyComplex` structures. Let $d$ be a natural number, and let

$$
X:\mathrm{InfinitePlace}(K)\to \mathrm{Mat}_{d\times d}(\mathbb C)
$$

be a family of complex matrices such that $\det X_v$ is a unit for every infinite place $v$. Let $L\le(\mathrm{Fin}\,d\to K)$ be an $\mathcal O_K$-submodule which is a $K$-lattice. Let

$$
e:\mathrm{Fin}\,d\to(\mathrm{Fin}\,d\to K)
$$

be $K$-linearly independent, and put

$$
E=\operatorname{span}_{\mathcal O_K}(\operatorname{range} e).
$$

Then the support of

$$
w\longmapsto lw(w)\cdot \operatorname{idx}(w,E,L)
$$

on the height-one spectrum is finite, and

$$
\operatorname{lcv}(X,L)
=
\frac{2}{[K:\mathbb Q]}
\sum_{v}\log\bigl((\det \operatorname{gram}(X,v,e)).re\bigr)
+
2\sum^{\mathrm{fin}}_{w} lw(w)\cdot \operatorname{idx}(w,E,L).
$$

Here $v$ runs over the infinite places, $w$ runs over the height-one spectrum, $\operatorname{gram}(X,v,e)$ is the Gram matrix at $v$ attached to $e$, and `.re` denotes the real part of the determinant.

The proof is as follows. Put $E=\operatorname{span}_{\mathcal O_K}(\operatorname{range} e)$. From the lattice hypothesis on $L$, one obtains that $L$ is finitely generated and that $\operatorname{span}_K(L)$ is the whole space $(\mathrm{Fin}\,d\to K)$.

Apply D8 to $L$ and $e$ to obtain a nonzero integer $y$ with $e'_i=y e_i\in L$ for all $i$. Since $y\ne0$, the family $e'$ is still $K$-linearly independent. Let

$$
E'=\operatorname{span}_{\mathcal O_K}(\operatorname{range} e').
$$

Then

$$
E'\le L,\qquad E'\le E.
$$

Both $E$ and $E'$ are finitely generated. The $K$-rank of $L$ is $d$ because $L$ spans the whole space, and the $K$-rank of $E$ is $d$ because $e$ is a linearly independent family of $d$ vectors spanning $E$ over $K$.

Use the height–Gram determinant theorem `Formalism.HN.height_gram_determinant`. For the family $e$, it gives the product formula

$$
\operatorname{ht}_X(E)
=
\prod_v (\det \operatorname{gram}(X,v,e)).re.
$$

For the family $e'$, it gives, for every finitely generated module $M$ containing $E'$ with the appropriate rank,

$$
\operatorname{ht}_X(M)\,[M:E']
=
\operatorname{ht}_X(E').
$$

Applying this with $M=L$ and $M=E$, and writing

$$
r_L=[L:E'],\qquad r_E=[E:E'],
$$

one obtains

$$
\operatorname{ht}_X(L)\,r_L=\operatorname{ht}_X(E'),
\qquad
\operatorname{ht}_X(E)\,r_E=\operatorname{ht}_X(E').
$$

The place-lattice structure theorem `Formalism.HN.place_lattice_structure` gives positivity of heights of finitely generated submodules, so $r_L$ and $r_E$ are nonzero.

Apply D7 (`key`) to the pair $E'\le L$ with index $r_L$, and to the pair $E'\le E$ with index $r_E$. This yields finiteness of all relevant local lengths, finiteness of the supports of

$$
w\mapsto \operatorname{locLen}(w,L,E')
\quad\text{and}\quad
w\mapsto \operatorname{locLen}(w,E,E'),
$$

and the two logarithmic identities

$$
\log r_L
=
\sum^{\mathrm{fin}}_w
\log(\operatorname{absNorm}(w))\,
\operatorname{locLen}(w,L,E'),
$$

$$
\log r_E
=
\sum^{\mathrm{fin}}_w
\log(\operatorname{absNorm}(w))\,
\operatorname{locLen}(w,E,E').
$$

For each height-one prime $w$, apply `indexBasic_lidx_via` with

$$
A=E,\qquad B=L,\qquad D=E'.
$$

This gives

$$
\operatorname{idx}(w,E,L)
=
\operatorname{locLen}(w,E,E')
-
\operatorname{locLen}(w,L,E').
$$

Since

$$
lw(w)=\frac{\log(\operatorname{absNorm}(w))}{[K:\mathbb Q]},
$$

the summand $lw(w)\operatorname{idx}(w,E,L)$ is

$$
\frac{1}{[K:\mathbb Q]}
\left(
f_E(w)-f_L(w)
\right),
$$

where

$$
f_E(w)=\log(\operatorname{absNorm}(w))\operatorname{locLen}(w,E,E'),
$$

$$
f_L(w)=\log(\operatorname{absNorm}(w))\operatorname{locLen}(w,L,E').
$$

The supports of $f_E$ and $f_L$ are finite by D7, so the support of $w\mapsto lw(w)\operatorname{idx}(w,E,L)$ is finite. This proves the first part of `LcvBasis`.

For the main identity, unfold the definition of `lcv`:

$$
\operatorname{lcv}(X,L)
=
\frac{2}{[K:\mathbb Q]}
\log \operatorname{ht}_X(L).
$$

The height-index relations above and the product formula for $\operatorname{ht}_X(E)$ imply

$$
\log \operatorname{ht}_X(L)
=
\sum_v
\log\bigl((\det \operatorname{gram}(X,v,e)).re\bigr)
+
\log r_E-\log r_L.
$$

Replacing $\log r_E$ and $\log r_L$ by the two finite sums supplied by D7, and using the expression for $\operatorname{idx}(w,E,L)$ as the difference of the two local lengths, gives exactly

$$
\operatorname{lcv}(X,L)
=
\frac{2}{[K:\mathbb Q]}
\sum_{v}\log\bigl((\det \operatorname{gram}(X,v,e)).re\bigr)
+
2\sum^{\mathrm{fin}}_{w} lw(w)\cdot \operatorname{idx}(w,E,L).
$$

This completes the proof of `LcvBasis`.
