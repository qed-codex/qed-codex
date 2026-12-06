---
module: "src/Formalism/GradedWeylDivisibility/StatementC.lean"
declarations: ["Formalism.GradedWeylDivisibility.cmIdx", "Formalism.GradedWeylDivisibility.bidetExp", "Formalism.GradedWeylDivisibility.colExp", "Formalism.GradedWeylDivisibility.pairW", "Formalism.GradedWeylDivisibility.ColSums", "Formalism.GradedWeylDivisibility.CompDeg", "Formalism.GradedWeylDivisibility.EvalDeg", "Formalism.GradedWeylDivisibility.StandardMonomialSpanDomain", "Formalism.GradedWeylDivisibility.StandardMonomialSpanOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c1deb59a73783b873fecd4fe435e3ee0c6c9ee589a4936536cfdb75d46634ff", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 19, "verified": 9, "wrong": 5}
---

# Setting

All declarations are in the namespace `Formalism.GradedWeylDivisibility`. The module is a `noncomputable section` and opens `MvPolynomial`; later it uses the scoped monomial-order notation, in particular the strict comparison $\prec[\mathrm{colLex}\ r\ n]$.

I use the following notation in this account. For $a\in \mathrm{Fin}(r)$ and $t\in \mathrm{Fin}(n)$, let $X_{(a,t)}$ denote the corresponding variable of $\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times \mathrm{Fin}(n),R)$. For an exponent vector $m:\mathrm{Fin}(r)\times \mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N$, let $m(a,t)$ be its value at $(a,t)$, and let $e_{(a,t)}$ denote the finitely supported function which is $1$ at $(a,t)$ and $0$ elsewhere. Thus $e_{(a,t)}$ is the exponent vector of the variable $X_{(a,t)}$. The support of a polynomial is the set of exponent vectors with nonzero coefficient. If $m$ is an exponent vector, $m\setminus(a,t)$ means that the coordinate $(a,t)$ is erased, i.e. set to zero.

Several proposition definitions quantify over a ring or domain written as `Type`. In those places the type is in Type 0, not universe-polymorphic. The only listed declaration whose ring parameter is explicitly universe-polymorphic is D9, `peel`, where $B$ is `Type*`. The declarations D26–D33 have no explicit type parameters; they are proposition-valued definitions referring to earlier propositions.

## D1. `Formalism.GradedWeylDivisibility.cmIdx`

For natural numbers $r,n$, this is an equivalence

$$
\mathrm{cmIdx}(r,n): \mathrm{Fin}(r)\times \mathrm{Fin}(n)\simeq \mathrm{Fin}(n\cdot r).
$$

It sends a pair $(a,b)$, with $a\in \mathrm{Fin}(r)$ and $b\in \mathrm{Fin}(n)$, to the element of $\mathrm{Fin}(n\cdot r)$ whose value is $b\cdot r+a$. Equivalently, it is the composite of the product-commutation equivalence $\mathrm{Fin}(r)\times \mathrm{Fin}(n)\simeq \mathrm{Fin}(n)\times \mathrm{Fin}(r)$ with the standard equivalence $\mathrm{Fin}(n)\times \mathrm{Fin}(r)\simeq \mathrm{Fin}(n\cdot r)$.

## D2. `Formalism.GradedWeylDivisibility.colLex`

For natural numbers $r,n$, this defines a monomial order on exponent vectors

$$
\mathrm{Fin}(r)\times \mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N.
$$

Its underlying comparison type is the lexicographic order on finitely supported functions $\mathrm{Fin}(n\cdot r)\to_{\mathrm{fs}}\mathbb N$. The additive equivalence to this lexicographic type is obtained by reindexing an exponent vector along the equivalence `cmIdx r n`, then applying `toLex`. The monotonicity field is proved using `Finsupp.toLex_monotone`. Thus comparisons in `colLex r n` are made after reindexing the pair $(a,b)$ to the single index $b\cdot r+a$, and then using the lexicographic order on those reindexed exponent vectors.

## D3. `Formalism.GradedWeylDivisibility.colLex_lt_iff`

For natural numbers $r,n$ and exponent vectors

$$
c,d:\mathrm{Fin}(r)\times \mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N,
$$

one has

$$
c\prec[\mathrm{colLex}\ r\ n]\ d
$$

if and only if

$$
\mathrm{toLex}\bigl(\mathrm{domCongr}(\mathrm{cmIdx}(r,n))(c)\bigr)
<
\mathrm{toLex}\bigl(\mathrm{domCongr}(\mathrm{cmIdx}(r,n))(d)\bigr).
$$

The proof is immediate from the definition of `colLex`; the source proves the equivalence by reflexivity.

## D4. `Formalism.GradedWeylDivisibility.bidetExp`

Given natural numbers $r,n,K$, a function $\mathrm{sz}:\mathrm{Fin}(K)\to\mathbb N$, a proof $\mathrm{hsz}:\forall k,\ \mathrm{sz}(k)\le n$, and row choices

$$
I:\forall k,\ \mathrm{Fin}(\mathrm{sz}(k))\to\mathrm{Fin}(r),
$$

this defines the exponent vector

$$
\sum_{k\in \mathrm{Fin}(K)}\sum_{p\in \mathrm{Fin}(\mathrm{sz}(k))}
e_{(I_k(p),\,\iota_{\mathrm{hsz}(k)}(p))},
$$

where $\iota_{\mathrm{hsz}(k)}:\mathrm{Fin}(\mathrm{sz}(k))\to\mathrm{Fin}(n)$ is the inclusion induced by the inequality $\mathrm{sz}(k)\le n$. It records, with multiplicity, the cells selected by all blocks $k$, in column $p$ and row $I_k(p)$.

## D5. `Formalism.GradedWeylDivisibility.colExp`

Given natural numbers $r,n,h$, a function $c:\mathrm{Fin}(h)\to\mathrm{Fin}(r)$, and a proof $hh:h\le n$, this defines the exponent vector

$$
\sum_{p\in \mathrm{Fin}(h)} e_{(c(p),\,\iota_{hh}(p))},
$$

where $\iota_{hh}:\mathrm{Fin}(h)\to\mathrm{Fin}(n)$ is the inclusion induced by $h\le n$. It has one selected cell in each of the first $h$ columns, namely row $c(p)$ in column $p$.

## D6. `Formalism.GradedWeylDivisibility.InterlacedAt`

Given $s:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$, and an exponent vector

$$
m:\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N,
$$

the proposition $\mathrm{InterlacedAt}(s,l,j,m)$ says that for every row $a\in\mathrm{Fin}(r)$,

$$
\sum_{\substack{b\in\mathrm{Fin}(r)\\ b\le a}} m(b,j)
\le
s+\sum_{\substack{b\in\mathrm{Fin}(r)\\ b<a}} m(b,l).
$$

Here the inequalities on rows are the natural inequalities of their underlying natural numbers.

## D7. `Formalism.GradedWeylDivisibility.Interlaced`

For an exponent vector $m$, the proposition $\mathrm{Interlaced}(m)$ says that for all columns $l,j\in\mathrm{Fin}(n)$, if $j.\mathrm{val}=l.\mathrm{val}+1$, then $\mathrm{InterlacedAt}(0,l,j,m)$ holds. Thus it is the interlacing condition between every pair of consecutive columns, with parameter $s=0$.

## D8. `Formalism.GradedWeylDivisibility.pairW`

Given columns $l,j\in\mathrm{Fin}(n)$, this defines a function

$$
\mathrm{pairW}(l,j):\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to
(\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N).
$$

For a cell $v=(a,t)$, it is $e_{(a,l)}$ if $t=j$, and it is $e_{(a,t)}=e_v$ otherwise. In other words, it is the weight assignment which sends a variable in column $j$ to the corresponding variable in column $l$, and fixes every variable outside column $j$.

## D9. `Formalism.GradedWeylDivisibility.peel`

Let $B$ be a type in any universe with a commutative ring structure. Given columns $l,j\in\mathrm{Fin}(n)$, a row $a_0\in\mathrm{Fin}(r)$, a natural number $k$, and a polynomial

$$
g\in \mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),B),
$$

the polynomial $\mathrm{peel}(l,j,a_0,k,g)$ is

$$
\sum_{\substack{m\in \operatorname{supp}(g)\\ m(a_0,l)=k}}
\mathrm{monomial}\Bigl((m\setminus(a_0,l))\setminus(a_0,j),\ \operatorname{coeff}_m(g)\Bigr).
$$

Here erasing a coordinate sets it to zero; it does not subtract one from a positive exponent. Thus for each monomial exponent $m$ of $g$ whose $(a_0,l)$-coordinate is $k$, one takes the coefficient of $m$ and uses as new exponent the vector obtained from $m$ by setting both coordinates $(a_0,l)$ and $(a_0,j)$ to zero. The resulting monomials are summed over all such $m$ in the support.

## D10. `Formalism.GradedWeylDivisibility.ColLexInitMinor`

This is the proposition: for every type $R$ in Type 0 with `[CommRing R]` and `[Nontrivial R]`, every $r,n,s:\mathbb N$, every row map $I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)$, and every proof $hs:s\le n$, if $I$ is strictly monotone, then

$$
(\mathrm{colLex}\ r\ n).\mathrm{degree}(\mathrm{initMinor}(R,I,hs))
=
\sum_{p\in\mathrm{Fin}(s)} e_{(I(p),\,\iota_{hs}(p))},
$$

and

$$
(\mathrm{colLex}\ r\ n).\mathrm{leadingCoeff}(\mathrm{initMinor}(R,I,hs))=1.
$$

Here $\mathrm{initMinor}$ is the reference initial minor, and $\iota_{hs}:\mathrm{Fin}(s)\to\mathrm{Fin}(n)$ is induced by $s\le n$.

## D11. `Formalism.GradedWeylDivisibility.MinorExpLt`

This is the proposition: for every $r,n,s:\mathbb N$, every row map $I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)$, and every $hs:s\le n$, if $I$ is strictly monotone, then for every permutation $\sigma$ of $\mathrm{Fin}(s)$, if $\sigma\neq 1$, then

$$
\sum_{q\in\mathrm{Fin}(s)} e_{(I(\sigma(q)),\,\iota_{hs}(q))}
\prec[\mathrm{colLex}\ r\ n]
\sum_{q\in\mathrm{Fin}(s)} e_{(I(q),\,\iota_{hs}(q))}.
$$

Thus any nontrivial permutation of the row choices gives an exponent vector strictly smaller in the column-lexicographic order than the diagonal exponent vector.

## D12. `Formalism.GradedWeylDivisibility.ColumnLexBideterminant`

This is the proposition: for every type $R$ in Type 0 with `[CommRing R]` and `[Nontrivial R]`, every $r,n,K:\mathbb N$, every $\mathrm{sz}:\mathrm{Fin}(K)\to\mathbb N$, every proof $\mathrm{hsz}:\forall k,\ \mathrm{sz}(k)\le n$, and every

$$
I:\forall k,\ \mathrm{Fin}(\mathrm{sz}(k))\to\mathrm{Fin}(r),
$$

if each $I_k$ is strictly monotone, then

$$
(\mathrm{colLex}\ r\ n).\mathrm{degree}(\mathrm{bideterminant}(R,\mathrm{sz},\mathrm{hsz},I))
=
\mathrm{bidetExp}(\mathrm{sz},\mathrm{hsz},I),
$$

and

$$
(\mathrm{colLex}\ r\ n).\mathrm{leadingCoeff}(\mathrm{bideterminant}(R,\mathrm{sz},\mathrm{hsz},I))=1.
$$

The `bideterminant` is the reference product of initial minors.

## D13. `Formalism.GradedWeylDivisibility.ColSums`

This is the proposition: for every type $R$ in Type 0 with `[CommRing R]`, every $r,n:\mathbb N$, every $\nu:\mathrm{Fin}(n)\to\mathbb N$, and every polynomial

$$
f\in\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),R),
$$

if $f\in\mathrm{dualWeyl}(R,r,n,\nu)$, then for every monomial exponent $m\in\operatorname{supp}(f)$ and every column $t\in\mathrm{Fin}(n)$,

$$
\sum_{a\in\mathrm{Fin}(r)} m(a,t)=\nu(t).
$$

Thus every monomial in a dual Weyl polynomial has prescribed column sums $\nu$.

## D14. `Formalism.GradedWeylDivisibility.SSYTPeel`

This is the proposition: for every $r,n:\mathbb N$, every $\nu:\mathrm{Fin}(n)\to\mathbb N$, and every exponent vector $m$, if

$$
\forall t\in\mathrm{Fin}(n),\quad \sum_{a\in\mathrm{Fin}(r)}m(a,t)=\nu(t),
$$

and $\mathrm{Interlaced}(m)$ holds, and $m\neq 0$, then there exist $h:\mathbb N$, a proof $hh:h\le n$, and a row map $c:\mathrm{Fin}(h)\to\mathrm{Fin}(r)$ such that:
1. $c$ is strictly monotone;
2. for every $t\in\mathrm{Fin}(n)$, $t.\mathrm{val}<h$ if and only if $0<\nu(t)$;
3. $\mathrm{colExp}(c,hh)\le m$ coordinatewise;
4. the difference $m-\mathrm{colExp}(c,hh)$ is interlaced;
5. for every $t\in\mathrm{Fin}(n)$,

$$
\sum_{a\in\mathrm{Fin}(r)}(m-\mathrm{colExp}(c,hh))(a,t)
=
\nu(t)-(\text{if }t.\mathrm{val}<h\text{ then }1\text{ else }0).
$$

The subtraction $m-\mathrm{colExp}(c,hh)$ is the pointwise subtraction of exponent vectors, and the final subtraction in natural numbers is truncated natural subtraction.

## D15. `Formalism.GradedWeylDivisibility.SSYTExists`

This is the proposition: for every $r,n:\mathbb N$, every $\nu:\mathrm{Fin}(n)\to\mathbb N$, and every exponent vector $m$, if

$$
\forall t\in\mathrm{Fin}(n),\quad \sum_{a\in\mathrm{Fin}(r)}m(a,t)=\nu(t)
$$

and $\mathrm{Interlaced}(m)$ holds, then there exist $K:\mathbb N$, $\mathrm{sz}:\mathrm{Fin}(K)\to\mathbb N$, a proof $\mathrm{hsz}:\forall k,\ \mathrm{sz}(k)\le n$, and row maps

$$
I:\forall k,\ \mathrm{Fin}(\mathrm{sz}(k))\to\mathrm{Fin}(r)
$$

such that

$$
\mathrm{shapeDeg}(\mathrm{sz})=\nu,
$$

each $I_k$ is strictly monotone, and

$$
\mathrm{bidetExp}(\mathrm{sz},\mathrm{hsz},I)=m.
$$

## D16. `Formalism.GradedWeylDivisibility.CompDeg`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]`, every $r,n:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$, every exponent vector $\omega$, every $s:\mathbb N$, and every polynomial

$$
f\in\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),B),
$$

if

$$
\mathrm{degreeOf}(\mathrm{none},\mathrm{colAddGen}(B,l,j,f))\le s,
$$

then

$$
\mathrm{degreeOf}\bigl(\mathrm{none},
\mathrm{colAddGen}(B,l,j,
\mathrm{weightedHomogeneousComponent}(\mathrm{pairW}(l,j),\omega,f))\bigr)
\le s.
$$

Here `colAddGen` is the reference column-addition map, and `none` is the new optional variable used there.

## D17. `Formalism.GradedWeylDivisibility.LeadComp`

This is the proposition: for every type $R$ in Type 0 with `[CommRing R]`, every $r,n:\mathbb N$, every type $M$ in Type 0 with `[AddCommMonoid M]`, every weight function

$$
w:\mathrm{Fin}(r)\times\mathrm{Fin}(n)\to M,
$$

and every polynomial $f$, one has

$$
(\mathrm{colLex}\ r\ n).\mathrm{degree}\Bigl(
\mathrm{weightedHomogeneousComponent}\bigl(w,
\mathrm{Finsupp.weight}(w,(\mathrm{colLex}\ r\ n).\mathrm{degree}(f)),f\bigr)\Bigr)
=
(\mathrm{colLex}\ r\ n).\mathrm{degree}(f).
$$

Thus the weighted homogeneous component of $f$ whose weight is the weight of the leading exponent still has the same leading exponent under `colLex`.

## D18. `Formalism.GradedWeylDivisibility.PeelDecomp`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]`, every $r,n:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$ with $l\neq j$, every row $a_0\in\mathrm{Fin}(r)$, every exponent vector $\omega$, and every polynomial $g$, if $g$ is weighted homogeneous for the weight $\mathrm{pairW}(l,j)$ with weight $\omega$, then

$$
g=
\sum_{k=0}^{\omega(a_0,l)}
X_{(a_0,l)}^{\,k}\,
X_{(a_0,j)}^{\,\omega(a_0,l)-k}\,
\mathrm{peel}(l,j,a_0,k,g).
$$

The sum is over $k\in \mathrm{range}(\omega(a_0,l)+1)$.

## D19. `Formalism.GradedWeylDivisibility.PeelHomog`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]`, every $r,n:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$ with $l\neq j$, every row $a_0\in\mathrm{Fin}(r)$, every exponent vector $\omega$, every $k:\mathbb N$, and every polynomial $g$, if $g$ is weighted homogeneous for $\mathrm{pairW}(l,j)$ with weight $\omega$, then:
1. $\mathrm{peel}(l,j,a_0,k,g)$ is weighted homogeneous for $\mathrm{pairW}(l,j)$ with weight $\omega\setminus(a_0,l)$;
2. for every monomial exponent $m\in\operatorname{supp}(\mathrm{peel}(l,j,a_0,k,g))$, one has

$$
m(a_0,l)=0\quad\text{and}\quad m(a_0,j)=0.
$$

## D20. `Formalism.GradedWeylDivisibility.PeelLead`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]` and `[IsDomain B]`, every $r,n:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$ with $l<j$, every row $a_0\in\mathrm{Fin}(r)$, every exponent vector $\omega$, every polynomial $g$, and every $K:\mathbb N$, suppose:
1. $g$ is weighted homogeneous for $\mathrm{pairW}(l,j)$ with weight $\omega$;
2. for every row $b\in\mathrm{Fin}(r)$, if $b<a_0$, then $\omega(b,l)=0$;
3. $\mathrm{peel}(l,j,a_0,K,g)\neq 0$;
4. for every $k$, if $K<k$, then $\mathrm{peel}(l,j,a_0,k,g)=0$.
Then

$$
(\mathrm{colLex}\ r\ n).\mathrm{degree}(g)
=
e_{(a_0,l)}K+e_{(a_0,j)}(\omega(a_0,l)-K)
+
(\mathrm{colLex}\ r\ n).\mathrm{degree}(\mathrm{peel}(l,j,a_0,K,g)).
$$

The subtraction in the exponent is natural subtraction.

## D21. `Formalism.GradedWeylDivisibility.EvalDeg`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]`, every type $\tau$ in Type 0 with `[DecidableEq τ]`, and every $x,y,c\in\tau$ such that $x\neq y$, $x\neq c$, and $y\neq c$, for every polynomial

$$
p\in\mathrm{MvPolynomial}(\tau,B),
$$

one has

$$
\mathrm{degreeOf}\bigl(c,\ \mathrm{aeval}(\varphi,p)\bigr)
\le
\mathrm{degreeOf}(c,p)+\mathrm{degreeOf}(y,p),
$$

where $\varphi$ is the variable map sending $x$ to $1$, sending $y$ to $-X_c$, and sending every other variable $v$ to $X_v$.

## D22. `Formalism.GradedWeylDivisibility.PeelDegBound`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]` and `[IsDomain B]`, every $r,n:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$ with $l\neq j$, every row $a_0\in\mathrm{Fin}(r)$, every $K,e,s:\mathbb N$, and every sequence of polynomials

$$
w:\mathbb N\to\mathrm{MvPolynomial}(\mathrm{Fin}(r)\times\mathrm{Fin}(n),B),
$$

suppose:
1. for every $k$ and every monomial exponent $m\in\operatorname{supp}(w_k)$, one has $m(a_0,l)=0$ and $m(a_0,j)=0$;
2. $w_K\neq 0$;
3. the polynomial

$$
\mathrm{colAddGen}\Bigl(B,l,j,
\sum_{k=0}^{K} X_{(a_0,l)}^{\,k}X_{(a_0,j)}^{\,e+(K-k)}w_k\Bigr)
$$

has `none`-degree at most $s$.
Then

$$
e\le s
$$

and

$$
\mathrm{degreeOf}(\mathrm{none},\mathrm{colAddGen}(B,l,j,w_K))
\le
s-e+K.
$$

All subtractions are natural subtraction.

## D23. `Formalism.GradedWeylDivisibility.TwoColumn`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]` and `[IsDomain B]`, every $r,n:\mathbb N$, columns $l,j\in\mathrm{Fin}(n)$ with $l<j$, every $a_0,s:\mathbb N$, every exponent vector $\omega$, and every polynomial $g$, if:
1. $g\neq 0$;
2. $g$ is weighted homogeneous for $\mathrm{pairW}(l,j)$ with weight $\omega$;
3. for every row $b\in\mathrm{Fin}(r)$, if $b.\mathrm{val}<a_0$, then $\omega(b,l)=0$;
4. $\mathrm{degreeOf}(\mathrm{none},\mathrm{colAddGen}(B,l,j,g))\le s$;
then

$$
\mathrm{InterlacedAt}(s,l,j,(\mathrm{colLex}\ r\ n).\mathrm{degree}(g)).
$$

## D24. `Formalism.GradedWeylDivisibility.LeadInterlaced`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]` and `[IsDomain B]`, every $r,n:\mathbb N$, every $\nu:\mathrm{Fin}(n)\to\mathbb N$, and every polynomial $f$, if $f\in\mathrm{dualWeyl}(B,r,n,\nu)$ and $f\neq 0$, then

$$
\mathrm{Interlaced}\bigl((\mathrm{colLex}\ r\ n).\mathrm{degree}(f)\bigr).
$$

## D25. `Formalism.GradedWeylDivisibility.StandardMonomialSpanDomain`

This is the proposition: for every type $B$ in Type 0 with `[CommRing B]` and `[IsDomain B]`, every $r,n:\mathbb N$, and every $\nu:\mathrm{Fin}(n)\to\mathbb N$,

$$
\mathrm{dualWeyl}(B,r,n,\nu)
=
\operatorname{span}_B
\left\{
f\ \middle|\ 
\begin{array}{l}
\exists K:\mathbb N,\ \mathrm{sz}:\mathrm{Fin}(K)\to\mathbb N,\ 
\mathrm{hsz}:\forall k,\ \mathrm{sz}(k)\le n,\\
I:\forall k,\ \mathrm{Fin}(\mathrm{sz}(k))\to\mathrm{Fin}(r),\\
\mathrm{shapeDeg}(\mathrm{sz})=\nu\ \text{and}\ 
f=\mathrm{bideterminant}(B,\mathrm{sz},\mathrm{hsz},I)
\end{array}
\right\}.
$$

There is no strict-monotonicity hypothesis on the maps $I$ in this proposition, and there is no `Antitone ν` hypothesis.

## D26. `Formalism.GradedWeylDivisibility.ColLexInitMinorOf`

This is the proposition

$$
\mathrm{MinorExpLt}\longrightarrow \mathrm{ColLexInitMinor}.
$$

It has no explicit parameters.

## D27. `Formalism.GradedWeylDivisibility.ColumnLexBideterminantOf`

This is the proposition

$$
\mathrm{ColLexInitMinor}\longrightarrow \mathrm{ColumnLexBideterminant}.
$$

It has no explicit parameters.

## D28. `Formalism.GradedWeylDivisibility.SSYTExistsOf`

This is the proposition

$$
\mathrm{SSYTPeel}\longrightarrow \mathrm{SSYTExists}.
$$

It has no explicit parameters.

## D29. `Formalism.GradedWeylDivisibility.PeelDegBoundOf`

This is the proposition

$$
\mathrm{EvalDeg}\longrightarrow \mathrm{PeelDegBound}.
$$

It has no explicit parameters.

## D30. `Formalism.GradedWeylDivisibility.TwoColumnOf`

This is the proposition

$$
\mathrm{PeelDecomp}\longrightarrow
\mathrm{PeelHomog}\longrightarrow
\mathrm{PeelLead}\longrightarrow
\mathrm{PeelDegBound}\longrightarrow
\mathrm{TwoColumn}.
$$

Equivalently, it is the proposition that the four assumptions `PeelDecomp`, `PeelHomog`, `PeelLead`, and `PeelDegBound`, in that order, imply `TwoColumn`.

## D31. `Formalism.GradedWeylDivisibility.LeadInterlacedOf`

This is the proposition

$$
\mathrm{CompDeg}\longrightarrow
\mathrm{LeadComp}\longrightarrow
\mathrm{TwoColumn}\longrightarrow
\mathrm{LeadInterlaced}.
$$

Equivalently, the three assumptions `CompDeg`, `LeadComp`, and `TwoColumn` imply `LeadInterlaced`.

## D32. `Formalism.GradedWeylDivisibility.SMSAssembly`

This is the proposition

$$
\mathrm{ColumnLexBideterminant}\longrightarrow
\mathrm{ColSums}\longrightarrow
\mathrm{SSYTExists}\longrightarrow
\mathrm{LeadInterlaced}\longrightarrow
\mathrm{StandardMonomialSpanDomain}.
$$

Equivalently, the four assumptions `ColumnLexBideterminant`, `ColSums`, `SSYTExists`, and `LeadInterlaced` imply `StandardMonomialSpanDomain`.

## D33. `Formalism.GradedWeylDivisibility.StandardMonomialSpanOf`

This is the proposition

$$
\mathrm{StandardMonomialSpanDomain}\longrightarrow
\mathrm{StandardMonomialSpan}.
$$

The proposition `StandardMonomialSpan` is the reference proposition of that name; D33 asserts that the domain version implies it.
