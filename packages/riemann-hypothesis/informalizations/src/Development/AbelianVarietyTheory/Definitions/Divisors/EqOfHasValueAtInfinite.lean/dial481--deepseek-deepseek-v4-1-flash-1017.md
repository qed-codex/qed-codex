---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/EqOfHasValueAtInfinite.lean"
declarations: ["GlobalTheory.LGrp.transcendental_C_mul_X", "GlobalTheory.LGrp.natUnit", "GlobalTheory.LGrp.natUnit_val", "GlobalTheory.LGrp.negPowUnit", "GlobalTheory.LGrp.negPowUnit_val", "GlobalTheory.LGrp.checkFun", "GlobalTheory.LGrp.checkFun_apply", "GlobalTheory.LGrp.checkFun_checkFun", "GlobalTheory.LGrp.matFT", "GlobalTheory.LGrp.gjIntegrand", "GlobalTheory.LGrp.gjZeta", "GlobalTheory.LGrp.GJConverges", "GlobalTheory.LGrp.nabs_det_of_mem_KO", "GlobalTheory.LGrp.nabs_eq_zpow"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "775e0e799342b12b68a6d9fa96cb73cd21f1295481ab80b42bf3d7fd9cf6519f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 60, "undecided": 42, "verified": 14, "wrong": 4}
---

# Setting

The declarations are noncomputable and live in the namespace `GlobalTheory.LGrp`. The module opens `MeasureTheory` and `Matrix`.

The first part, a section called `Rational`, has no ambient variables beyond the field $\mathbb C$. In this part, $\operatorname{RatFunc}\mathbb C$ is the field of rational functions over $\mathbb C$. We write $C(a)$ for the constant rational function attached to $a\in\mathbb C$, and $X$ for the indeterminate. For a polynomial $p$, its image in $\operatorname{RatFunc}\mathbb C$ under the natural algebra map is also written $p$ when no confusion arises.

The second part, a section called `ZetaNonvanishing₂`, has ambient variables

$$
k:\mathsf{Type},\quad n:\mathsf{Type},
$$

with assumptions that $k$ is a field, carries a valuative relation, a topology, and is a nonarchimedean local field; and that $n$ is a finite type with decidable equality. Both $k$ and $n$ live in $\mathsf{Type}$ at universe level $0$, not in an arbitrary universe. In this part, $GL(n,k)$ is the general linear group, $\operatorname{resCard}(k)\in\mathbb N$, $\operatorname{nabs}_k:k^\times\to\mathbb R$, $\operatorname{ord}_k:k^\times\to\mathbb Z$, and $KO(k,n)$ is the subgroup `GlobalTheory.SplitWeil.KO k n`.

An additional measurable-space assumption on $k$ is present exactly for D49. An additional measurable-space assumption on $GL(n,k)$ is present for D51–D56. D57–D60 do not require these measurable-space assumptions. The index type $\iota$ of D15 and the group type $G$ of D46 also live in $\mathsf{Type}$ at universe level $0$.

---

## D1. `GlobalTheory.LGrp.HasValueAt`

For $R:\operatorname{RatFunc}\mathbb C$ and $x,w:\mathbb C$, the proposition

$$
\operatorname{HasValueAt}(R,x,w)
$$

means two things:

1. the denominator polynomial of $R$, evaluated at $x$, is nonzero;
2. $w$ is the value of $R$ at $x$, evaluated using the identity coefficient map $\mathbb C\to\mathbb C$.

The explicit parameters are $R$, $x$, and $w$.

---

## D2. `GlobalTheory.LGrp.HasValueAt.unique`

Let $R:\operatorname{RatFunc}\mathbb C$ and $x,w,w':\mathbb C$. If

$$
\operatorname{HasValueAt}(R,x,w)
\quad\text{and}\quad
\operatorname{HasValueAt}(R,x,w'),
$$

then $w=w'$.

The proof compares the two defining equalities for the value of $R$ at $x$.

---

## D3. `GlobalTheory.LGrp.hasValueAt_iff`

For $R:\operatorname{RatFunc}\mathbb C$ and $x,w:\mathbb C$,

$$
\operatorname{HasValueAt}(R,x,w)
$$

holds if and only if there exist polynomials $a,b:\mathbb C[X]$ such that

- $b(x)\neq 0$,
- $R$ is the image of $a$ divided by the image of $b$ under the natural map $\mathbb C[X]\to\operatorname{RatFunc}\mathbb C$,
- $w\cdot b(x)=a(x)$.

For the forward direction one takes $a$ and $b$ to be the numerator and denominator of $R$. For the converse, the condition $b(x)\neq 0$ implies $b\neq 0$; using the divisibility properties of the denominator of $R$, one shows that the denominator of $R$ also has nonzero value at $x$, and then the displayed multiplication identity gives the required evaluation equality.

---

## D4. `GlobalTheory.LGrp.hasValueAt_algebraMap`

For every polynomial $p:\mathbb C[X]$ and every $x:\mathbb C$, the rational function obtained from $p$ has value $p(x)$ at $x$:

$$
\operatorname{HasValueAt}\bigl(\operatorname{algebraMap}(p),x,p(x)\bigr).
$$

This follows from D3 by taking numerator $p$ and denominator $1$.

---

## D5. `GlobalTheory.LGrp.hasValueAt_C`

For every $a,x:\mathbb C$, the constant rational function $C(a)$ has value $a$ at $x$:

$$
\operatorname{HasValueAt}(C(a),x,a).
$$

This is D4 applied to the constant polynomial $C(a)$.

---

## D6. `GlobalTheory.LGrp.hasValueAt_one`

For every $x:\mathbb C$, the rational function $1$ has value $1$ at $x$:

$$
\operatorname{HasValueAt}(1,x,1).
$$

This is D5 with $a=1$.

---

## D7. `GlobalTheory.LGrp.hasValueAt_X`

For every $x:\mathbb C$, the indeterminate $X$ has value $x$ at $x$:

$$
\operatorname{HasValueAt}(X,x,x).
$$

This is D4 applied to the polynomial $X$.

---

## D8. `GlobalTheory.LGrp.HasValueAt.add`

Let $R,S:\operatorname{RatFunc}\mathbb C$ and $x,v,w:\mathbb C$. If

$$
\operatorname{HasValueAt}(R,x,v)
\quad\text{and}\quad
\operatorname{HasValueAt}(S,x,w),
$$

then

$$
\operatorname{HasValueAt}(R+S,x,v+w).
$$

The proof writes $R=a/b$ and $S=c/d$ using D3, with $b(x)\neq 0$ and $d(x)\neq 0$. Then $R+S=(ad+bc)/(bd)$, whose denominator has nonzero value at $x$. Evaluating gives the value $v+w$.

---

## D9. `GlobalTheory.LGrp.HasValueAt.mul`

Let $R,S:\operatorname{RatFunc}\mathbb C$ and $x,v,w:\mathbb C$. If

$$
\operatorname{HasValueAt}(R,x,v)
\quad\text{and}\quad
\operatorname{HasValueAt}(S,x,w),
$$

then

$$
\operatorname{HasValueAt}(R\cdot S,x,v\cdot w).
$$

Again write $R=a/b$ and $S=c/d$ using D3. Then $R S=(ac)/(bd)$, and the denominator has nonzero value at $x$. Multiplying the two evaluation identities gives the result.

---

## D10. `GlobalTheory.LGrp.HasValueAt.inv`

Let $R:\operatorname{RatFunc}\mathbb C$ and $x,v:\mathbb C$. If

$$
\operatorname{HasValueAt}(R,x,v)
\quad\text{and}\quad v\neq 0,
$$

then

$$
\operatorname{HasValueAt}(R^{-1},x,v^{-1}).
$$

Write $R=a/b$ with $b(x)\neq 0$. The condition $v\neq 0$ together with $v b(x)=a(x)$ implies $a(x)\neq 0$. Thus $R^{-1}=b/a$, and its value at $x$ is $b(x)/a(x)=v^{-1}$.

---

## D11. `GlobalTheory.LGrp.HasValueAt.neg`

Let $R:\operatorname{RatFunc}\mathbb C$ and $x,v:\mathbb C$. If

$$
\operatorname{HasValueAt}(R,x,v),
$$

then

$$
\operatorname{HasValueAt}(-R,x,-v).
$$

Write $-R=(-1)R$ and apply D5 for the constant $-1$ together with D9.

---

## D12. `GlobalTheory.LGrp.HasValueAt.sub`

Let $R,S:\operatorname{RatFunc}\mathbb C$ and $x,v,w:\mathbb C$. If

$$
\operatorname{HasValueAt}(R,x,v)
\quad\text{and}\quad
\operatorname{HasValueAt}(S,x,w),
$$

then

$$
\operatorname{HasValueAt}(R-S,x,v-w).
$$

Write $R-S=R+(-S)$ and combine D8 with D11.

---

## D13. `GlobalTheory.LGrp.HasValueAt.pow`

Let $R:\operatorname{RatFunc}\mathbb C$, $x,v:\mathbb C$, and $m:\mathbb N$. If

$$
\operatorname{HasValueAt}(R,x,v),
$$

then

$$
\operatorname{HasValueAt}(R^m,x,v^m).
$$

Induct on $m$. The case $m=0$ is D6. In the successor step, use the induction hypothesis and D9.

---

## D14. `GlobalTheory.LGrp.HasValueAt.zpow`

Let $R:\operatorname{RatFunc}\mathbb C$, $x,v:\mathbb C$, and $m:\mathbb Z$. If

$$
\operatorname{HasValueAt}(R,x,v)
\quad\text{and}\quad v\neq 0,
$$

then

$$
\operatorname{HasValueAt}(R^m,x,v^m).
$$

Split on whether $m$ is nonnegative or negative. For nonnegative $m$, use D13. For $m=-(k+1)$, first apply D13 to get the value of $R^{k+1}$, then use D10 and $v\neq 0$.

---

## D15. `GlobalTheory.LGrp.HasValueAt.multiset_prod`

Let $\iota$ be a type, $S$ a multiset of elements of $\iota$, $R:\iota\to\operatorname{RatFunc}\mathbb C$, $x:\mathbb C$, and $v:\iota\to\mathbb C$. Assume that for every $i$ occurring in $S$,

$$
\operatorname{HasValueAt}(R(i),x,v(i)).
$$

Then

$$
\operatorname{HasValueAt}\Bigl(\prod_{i\in S}R(i),\,x,\,\prod_{i\in S}v(i)\Bigr).
$$

The proof inducts on the multiset $S$. The empty case is D6. In the cons case, multiply the value for the head using D9 with the induction hypothesis for the tail.

---

## D16. `GlobalTheory.LGrp.eq_of_hasValueAt_infinite`

Let $R,S:\operatorname{RatFunc}\mathbb C$ and let $T\subseteq\mathbb C$ be infinite. Assume that for every $x\in T$, there exists $w:\mathbb C$ such that

$$
\operatorname{HasValueAt}(R,x,w)
\quad\text{and}\quad
\operatorname{HasValueAt}(S,x,w).
$$

Then $R=S$.

Consider $R-S$. At every $x\in T$, the value of $R-S$ is $0$, so every $x\in T$ is a root of the numerator of $R-S$. Since $T$ is infinite, that numerator is the zero polynomial. Hence $R-S=0$, so $R=S$.

---

## D17. `GlobalTheory.LGrp.IsRatIn`

For $q:\mathbb N$, $F:\mathbb C\to\mathbb C$, and $R:\operatorname{RatFunc}\mathbb C$, the proposition

$$
\operatorname{IsRatIn}(q,F,R)
$$

means that there exists a real number $r$ such that for every complex number $z$ with $\operatorname{Re}(z)>r$, the rational function $R$ has value $F(z)$ at the point

$$
q^{-z},
$$

where $q$ is viewed as a complex number and the exponent is complex.

The explicit parameters are $q$, $F$, and $R$.

---

## D18. `GlobalTheory.LGrp.IsRatIn.unique`

Let $q:\mathbb N$ with $2\le q$, let $F:\mathbb C\to\mathbb C$, and let $R,S:\operatorname{RatFunc}\mathbb C$. If

$$
\operatorname{IsRatIn}(q,F,R)
\quad\text{and}\quad
\operatorname{IsRatIn}(q,F,S),
$$

then $R=S$.

Choose real thresholds $r$ and $s$ from the two definitions. For all real $t>\max(r,s)$, both $R$ and $S$ have value $F(t)$ at $q^{-t}$. The map $t\mapsto q^{-t}$ is injective on real $t$ because $q>1$; its image of the infinite interval $(\max(r,s),\infty)$ is infinite. Then D16 gives $R=S$.

---

## D19. `GlobalTheory.LGrp.IsRatIn.mul`

Let $q:\mathbb N$, $F,G:\mathbb C\to\mathbb C$, and $R,S:\operatorname{RatFunc}\mathbb C$. If

$$
\operatorname{IsRatIn}(q,F,R)
\quad\text{and}\quad
\operatorname{IsRatIn}(q,G,S),
$$

then

$$
\operatorname{IsRatIn}\bigl(q,\; z\mapsto F(z)G(z),\; R S\bigr).
$$

Choose thresholds for the two hypotheses and take their maximum. For $z$ beyond that maximum, multiply the two pointwise value assertions using D9.

---

## D20. `GlobalTheory.LGrp.IsRatIn.add`

Let $q:\mathbb N$, $F,G:\mathbb C\to\mathbb C$, and $R,S:\operatorname{RatFunc}\mathbb C$. If

$$
\operatorname{IsRatIn}(q,F,R)
\quad\text{and}\quad
\operatorname{IsRatIn}(q,G,S),
$$

then

$$
\operatorname{IsRatIn}\bigl(q,\; z\mapsto F(z)+G(z),\; R+S\bigr).
$$

Choose thresholds for the two hypotheses and take their maximum. For $z$ beyond that maximum, add the two pointwise value assertions using D8.

---

## D21. `GlobalTheory.LGrp.HasContValue`

For $q:\mathbb N$, $F:\mathbb C\to\mathbb C$, and $z_0,w:\mathbb C$, the proposition

$$
\operatorname{HasContValue}(q,F,z_0,w)
$$

means that there exists a rational function $R:\operatorname{RatFunc}\mathbb C$ such that

- $\operatorname{IsRatIn}(q,F,R)$, and
- $\operatorname{HasValueAt}(R,q^{-z_0},w)$.

The explicit parameters are $q$, $F$, $z_0$, and $w$.

---

## D22. `GlobalTheory.LGrp.HasContValue.unique`

Let $q:\mathbb N$ with $2\le q$, let $F:\mathbb C\to\mathbb C$, and let $z_0,w,w':\mathbb C$. If

$$
\operatorname{HasContValue}(q,F,z_0,w)
\quad\text{and}\quad
\operatorname{HasContValue}(q,F,z_0,w'),
$$

then $w=w'$.

Obtain rational functions $R$ and $S$ witnessing the two hypotheses. D18 gives $R=S$. Then D2 applied at the point $q^{-z_0}$ gives $w=w'$.

---

## D23. `GlobalTheory.LGrp.IsLaurentPoly`

For $R:\operatorname{RatFunc}\mathbb C$, the proposition

$$
\operatorname{IsLaurentPoly}(R)
$$

means that there exist a natural number $m$ and a polynomial $p:\mathbb C[X]$ such that

$$
R\cdot X^m
$$

equals the image of $p$ in $\operatorname{RatFunc}\mathbb C$ under the natural algebra map.

The explicit parameter is $R$.

---

## D24. `GlobalTheory.LGrp.substRat`

For $a:\operatorname{RatFunc}\mathbb C$ and a proof $h_a$ that $a$ is transcendental over $\mathbb C$, the map

$$
\operatorname{substRat}(a,h_a):\operatorname{RatFunc}\mathbb C\to_{\mathbb C}\operatorname{RatFunc}\mathbb C
$$

is the $\mathbb C$-algebra homomorphism obtained by substituting $a$ for the indeterminate $X$. It is constructed by extending the polynomial evaluation map $p\mapsto p(a)$ to rational functions. The transcendence hypothesis guarantees that every nonzero polynomial has nonzero image, so the extension is well-defined.

The explicit parameters are $a$ and $h_a$.

---

## D25. `GlobalTheory.LGrp.substRat_X`

For $a:\operatorname{RatFunc}\mathbb C$ and $h_a$ a proof that $a$ is transcendental over $\mathbb C$,

$$
\operatorname{substRat}(a,h_a)(X)=a.
$$

This is the defining substitution property for the indeterminate. It is a simplification lemma.

---

## D26. `GlobalTheory.LGrp.substRat_C`

For $a:\operatorname{RatFunc}\mathbb C$, $h_a$ a proof that $a$ is transcendental over $\mathbb C$, and $c:\mathbb C$,

$$
\operatorname{substRat}(a,h_a)(C(c))=C(c).
$$

An algebra homomorphism fixes constants. It is a simplification lemma.

---

## D27. `GlobalTheory.LGrp.HasValueAt.substRat`

Let $a,R:\operatorname{RatFunc}\mathbb C$, let $h_a$ be a proof that $a$ is transcendental over $\mathbb C$, and let $x,y,w:\mathbb C$. If

$$
\operatorname{HasValueAt}(a,x,y)
\quad\text{and}\quad
\operatorname{HasValueAt}(R,y,w),
$$

then

$$
\operatorname{HasValueAt}\bigl(\operatorname{substRat}(a,h_a)(R),x,w\bigr).
$$

First prove by induction on polynomials that for every polynomial $p$, if $a$ has value $y$ at $x$, then $p(a)$ has value $p(y)$ at $x$; this uses D5, D7, D8, D9, and D13. Then write $R=c/d$ at the point $y$ using D3. The value of $c(a)$ at $x$ is $c(y)$, and the value of $d(a)$ at $x$ is $d(y)$; since $d(y)\neq 0$, D10 gives the inverse value. Finally use the formula expressing substitution on a quotient $c/d$.

---

## D28. `GlobalTheory.LGrp.transcendental_C_mul_X`

For every unit $u\in\mathbb C^\times$, the rational function

$$
C(u)\,X
$$

is transcendental over $\mathbb C$.

It suffices to show that $C(u)X$ is not a constant rational function. If it were $C(c)$, then for every $x:\mathbb C$, the value $u x$ of $C(u)X$ at $x$ would equal $c$. Evaluating at $x=1$ and $x=0$ gives $u=c$ and $0=c$, contradicting that $u$ is a unit.

---

## D29. `GlobalTheory.LGrp.scaleRat`

For $u\in\mathbb C^\times$, the map

$$
\operatorname{scaleRat}(u):\operatorname{RatFunc}\mathbb C\to_{\mathbb C}\operatorname{RatFunc}\mathbb C
$$

is the substitution homomorphism $\operatorname{substRat}(C(u)X)$ using the transcendence result D28. Thus it substitutes $C(u)X$ for $X$.

The explicit parameter is $u$.

---

## D30. `GlobalTheory.LGrp.reflectRat`

For $u\in\mathbb C^\times$, the map

$$
\operatorname{reflectRat}(u):\operatorname{RatFunc}\mathbb C\to_{\mathbb C}\operatorname{RatFunc}\mathbb C
$$

is the substitution homomorphism $\operatorname{substRat}((C(u)X)^{-1})$. The required transcendence of $(C(u)X)^{-1}$ follows from D28 and the fact that an element is algebraic if and only if its inverse is algebraic.

The explicit parameter is $u$.

---

## D31. `GlobalTheory.LGrp.scaleRat_X`

For $u\in\mathbb C^\times$,

$$
\operatorname{scaleRat}(u)(X)=C(u)X.
$$

This follows from D25 applied to the defining substitution of `scaleRat`. It is a simplification lemma.

---

## D32. `GlobalTheory.LGrp.reflectRat_X`

For $u\in\mathbb C^\times$,

$$
\operatorname{reflectRat}(u)(X)=(C(u)X)^{-1}.
$$

This follows from D25 applied to the defining substitution of `reflectRat`. It is a simplification lemma.

---

## D33. `GlobalTheory.LGrp.scaleRat_C`

For $u\in\mathbb C^\times$ and $c:\mathbb C$,

$$
\operatorname{scaleRat}(u)(C(c))=C(c).
$$

This follows from D26 applied to the defining substitution of `scaleRat`. It is a simplification lemma.

---

## D34. `GlobalTheory.LGrp.reflectRat_C`

For $u\in\mathbb C^\times$ and $c:\mathbb C$,

$$
\operatorname{reflectRat}(u)(C(c))=C(c).
$$

This follows from D26 applied to the defining substitution of `reflectRat`. It is a simplification lemma.

---

## D35. `GlobalTheory.LGrp.natUnit`

For $q:\mathbb N$ and a proof $h_q$ that $q\neq 0$, the unit

$$
\operatorname{natUnit}(q,h_q)\in\mathbb C^\times
$$

is the unit of $\mathbb C$ whose underlying complex number is $q$. The nonzero proof is obtained from $h_q$.

The explicit parameters are $q$ and $h_q$.

---

## D36. `GlobalTheory.LGrp.natUnit_val`

For $q:\mathbb N$ and $h_q$ a proof that $q\neq 0$,

$$
(\operatorname{natUnit}(q,h_q):\mathbb C)=q.
$$

This holds by definition. It is a simplification lemma.

---

## D37. `GlobalTheory.LGrp.negPowUnit`

For $q:\mathbb N$, a proof $h_q$ that $q\neq 0$, and $s:\mathbb C$, the unit

$$
\operatorname{negPowUnit}(q,h_q,s)\in\mathbb C^\times
$$

is the unit of $\mathbb C$ whose underlying complex number is

$$
q^{-s},
$$

where $q$ is viewed as a complex number and the exponent is complex. The nonzero proof uses $h_q$.

The explicit parameters are $q$, $h_q$, and $s$.

---

## D38. `GlobalTheory.LGrp.negPowUnit_val`

For $q:\mathbb N$, $h_q$ a proof that $q\neq 0$, and $s:\mathbb C$,

$$
(\operatorname{negPowUnit}(q,h_q,s):\mathbb C)=q^{-s}.
$$

This holds by definition. It is a simplification lemma.

---

## D39. `GlobalTheory.LGrp.HasValueAt.reflectRat`

Let $q:\mathbb N$ with $q\neq 0$, let $R:\operatorname{RatFunc}\mathbb C$, and let $z,w:\mathbb C$. If

$$
\operatorname{HasValueAt}\bigl(R,q^{-(1-z)},w\bigr),
$$

then

$$
\operatorname{HasValueAt}\bigl(\operatorname{reflectRat}(\operatorname{natUnit}(q,h_q))(R),q^{-z},w\bigr).
$$

Since $q\neq 0$, one has

$$
q^{-(1-z)}=(q\cdot q^{-z})^{-1}.
$$

The rational function $C(q)X$ has value $q\cdot q^{-z}$ at $q^{-z}$ by D5 and D7 together with D9. Its inverse therefore has value $(q\cdot q^{-z})^{-1}=q^{-(1-z)}$ at the same point, by D10. Finally apply the substitution property D27 for `reflectRat`.

---

## D40. `GlobalTheory.LGrp.HasValueAt.scaleRat`

Let $q:\mathbb N$ with $q\neq 0$, let $R:\operatorname{RatFunc}\mathbb C$, and let $z,s,w:\mathbb C$. If

$$
\operatorname{HasValueAt}\bigl(R,q^{-(z+s)},w\bigr),
$$

then

$$
\operatorname{HasValueAt}\bigl(\operatorname{scaleRat}(\operatorname{negPowUnit}(q,h_q,s))(R),q^{-z},w\bigr).
$$

The unit $\operatorname{negPowUnit}(q,h_q,s)$ has underlying complex value $q^{-s}$. The rational function $C(q^{-s})X$ has value $q^{-s}q^{-z}=q^{-(z+s)}$ at $q^{-z}$, using D5, D7, D9, and the exponential identity. Then apply D27 for the substitution `scaleRat`.

---

## D41. `GlobalTheory.LGrp.IsRatIn.shift`

Let $q:\mathbb N$ with $q\neq 0$, let $F:\mathbb C\to\mathbb C$, let $R:\operatorname{RatFunc}\mathbb C$, and let $s:\mathbb C$. If

$$
\operatorname{IsRatIn}(q,F,R),
$$

then

$$
\operatorname{IsRatIn}\Bigl(q,\; z\mapsto F(z+s),\; \operatorname{scaleRat}(\operatorname{negPowUnit}(q,h_q,s))(R)\Bigr).
$$

If the original representation is valid for $\operatorname{Re}(z)>r$, then the shifted function is represented for $\operatorname{Re}(z)>r-\operatorname{Re}(s)$, because then $\operatorname{Re}(z+s)>r$. At such $z$, the hypothesis gives a value assertion for $R$ at $q^{-(z+s)}$ with value $F(z+s)$. D40 converts this to a value assertion for the scaled rational function at $q^{-z}$ with the same value.

---

## D42. `GlobalTheory.LGrp.lFactor`

For a multiset $S$ of units of $\mathbb C$, the rational function

$$
\operatorname{lFactor}(S)
$$

is the product over all $a\in S$ of

$$
(1-C(a)X)^{-1}.
$$

For the empty multiset this is the empty product $1$.

The explicit parameter is $S$.

---

## D43. `GlobalTheory.LGrp.gammaFactor`

For $u\in\mathbb C^\times$ and a multiset $S$ of units of $\mathbb C$, the rational function

$$
\operatorname{gammaFactor}(u,S)
$$

is

$$
\frac{\operatorname{reflectRat}(u)\bigl(\operatorname{lFactor}(S^{-1})\bigr)}
     {\operatorname{lFactor}(S)},
$$

where $S^{-1}$ is the multiset obtained by replacing every unit in $S$ by its inverse.

The explicit parameters are $u$ and $S$.

---

## D44. `GlobalTheory.LGrp.lFactor_zero`

The value of `lFactor` at the empty multiset is $1$. This is the empty-product computation. It is a simplification lemma.

---

## D45. `GlobalTheory.LGrp.lFactor_singleton`

For $a\in\mathbb C^\times$,

$$
\operatorname{lFactor}(\{a\})=(1-C(a)X)^{-1}.
$$

This is the singleton-product computation. It is a simplification lemma.

---

## D46. `GlobalTheory.LGrp.checkFun`

For a group $G$ and a function $c:G\to\mathbb C$, the function

$$
\operatorname{checkFun}(c):G\to\mathbb C
$$

is defined by

$$
\operatorname{checkFun}(c)(x)=c(x^{-1}).
$$

The type $G$ and its group structure are implicit; the explicit parameter is $c$.

---

## D47. `GlobalTheory.LGrp.checkFun_apply`

For a group $G$, $c:G\to\mathbb C$, and $x:G$,

$$
\operatorname{checkFun}(c)(x)=c(x^{-1}).
$$

This holds by definition. It is a simplification lemma.

---

## D48. `GlobalTheory.LGrp.checkFun_checkFun`

For a group $G$ and $c:G\to\mathbb C$,

$$
\operatorname{checkFun}(\operatorname{checkFun}(c))=c.
$$

The proof uses function extensionality: for every $x$, both sides evaluate to $c((x^{-1})^{-1})=c(x)$. It is a simplification lemma.

---

## D49. `GlobalTheory.LGrp.matFT`

Let $k$ be as in the Setting and assume additionally that $k$ has a measurable-space structure. Let $n$ be as in the Setting. For an additive character $\psi:k\to\mathbb T$, a measure $\nu$ on $k$, and a function

$$
\Xi:\operatorname{Mat}_{n\times n}(k)\to\mathbb C,
$$

the matrix Fourier transform

$$
\operatorname{matFT}(\psi,\nu,\Xi):\operatorname{Mat}_{n\times n}(k)\to\mathbb C
$$

is defined by

$$
y\mapsto \int_x \Xi(x)\,\psi(\operatorname{trace}(xy))\,d(\operatorname{volM}(\nu,n,n))(x),
$$

where $\psi$ is coerced from the circle group to $\mathbb C$, $x$ and $y$ are $n\times n$ matrices, and $\operatorname{volM}(\nu,n,n)$ is the product measure on matrices over $k$.

The explicit parameters are $\psi$, $\nu$, and $\Xi$.

---

## D50. `GlobalTheory.LGrp.gjIntegrand`

For

$$
\Xi:\operatorname{Mat}_{n\times n}(k)\to\mathbb C,
\quad
c:GL(n,k)\to\mathbb C,
\quad
z:\mathbb C,
\quad
x\in GL(n,k),
$$

the value

$$
\operatorname{gjIntegrand}(\Xi,c,z,x)
$$

is

$$
\Xi(x_{\mathrm{val}})\,c(x)\,
\left(\operatorname{nabs}_k(\det x)_{\mathbb C}\right)^{\,z+(\lvert n\rvert-1)/2},
$$

where $x_{\mathrm{val}}$ is the underlying matrix of $x$, $\det x\in k^\times$, $\lvert n\rvert$ is the cardinality of $n$, and the power is complex power.

The explicit parameters are $\Xi$, $c$, $z$, and $x$.

---

## D51. `GlobalTheory.LGrp.gjZeta`

Assume $GL(n,k)$ has a measurable-space structure. For a measure $\mu$ on $GL(n,k)$, a function $\Xi:\operatorname{Mat}_{n\times n}(k)\to\mathbb C$, a function $c:GL(n,k)\to\mathbb C$, and $z:\mathbb C$, the zeta integral is

$$
\operatorname{gjZeta}(\mu,\Xi,c,z)
=
\int_x \operatorname{gjIntegrand}(\Xi,c,z,x)\,d\mu(x).
$$

The explicit parameters are $\mu$, $\Xi$, $c$, and $z$.

---

## D52. `GlobalTheory.LGrp.GJConverges`

For a measure $\mu$ on $GL(n,k)$, $\Xi:\operatorname{Mat}_{n\times n}(k)\to\mathbb C$, and $c:GL(n,k)\to\mathbb C$, the proposition

$$
\operatorname{GJConverges}(\mu,\Xi,c)
$$

means that there exists a real number $r$ such that for every $z:\mathbb C$ with $\operatorname{Re}(z)>r$, the function

$$
x\mapsto \operatorname{gjIntegrand}(\Xi,c,z,x)
$$

is integrable with respect to $\mu$.

The explicit parameters are $\mu$, $\Xi$, and $c$.

---

## D53. `GlobalTheory.LGrp.HasGJ`

For a measure $\mu$ on $GL(n,k)$, $\Xi:\operatorname{Mat}_{n\times n}(k)\to\mathbb C$, $c:GL(n,k)\to\mathbb C$, and $R:\operatorname{RatFunc}\mathbb C$, the proposition

$$
\operatorname{HasGJ}(\mu,\Xi,c,R)
$$

means that

- $\operatorname{GJConverges}(\mu,\Xi,c)$ holds, and
- $\operatorname{IsRatIn}(\operatorname{resCard}(k),\operatorname{gjZeta}(\mu,\Xi,c),R)$ holds.

The explicit parameters are $\mu$, $\Xi$, $c$, and $R$.

---

## D54. `GlobalTheory.LGrp.HasGJValue`

For a measure $\mu$ on $GL(n,k)$, $\Xi:\operatorname{Mat}_{n\times n}(k)\to\mathbb C$, $c:GL(n,k)\to\mathbb C$, and $z_0,w:\mathbb C$, the proposition

$$
\operatorname{HasGJValue}(\mu,\Xi,c,z_0,w)
$$

means that

- $\operatorname{GJConverges}(\mu,\Xi,c)$ holds, and
- $\operatorname{HasContValue}(\operatorname{resCard}(k),\operatorname{gjZeta}(\mu,\Xi,c),z_0,w)$ holds.

The explicit parameters are $\mu$, $\Xi$, $c$, $z_0$, and $w$.

---

## D55. `GlobalTheory.LGrp.HasGJ.unique`

For $R,S:\operatorname{RatFunc}\mathbb C$, if

$$
\operatorname{HasGJ}(\mu,\Xi,c,R)
\quad\text{and}\quad
\operatorname{HasGJ}(\mu,\Xi,c,S),
$$

then $R=S$.

The two hypotheses give two `IsRatIn` representations of the zeta integral by $R$ and by $S$. Apply D18 with $q=\operatorname{resCard}(k)$. The needed inequality $2\le\operatorname{resCard}(k)$ follows from `GlobalTheory.SplitWeil.one_lt_resCard k`.

---

## D56. `GlobalTheory.LGrp.HasGJValue.unique`

For $z_0,w,w':\mathbb C$, if

$$
\operatorname{HasGJValue}(\mu,\Xi,c,z_0,w)
\quad\text{and}\quad
\operatorname{HasGJValue}(\mu,\Xi,c,z_0,w'),
$$

then $w=w'$.

The two hypotheses give two `HasContValue` representations of the zeta integral at $z_0$. Apply D22 with $q=\operatorname{resCard}(k)$. Again $2\le\operatorname{resCard}(k)$ follows from `GlobalTheory.SplitWeil.one_lt_resCard k`.

---

## D57. `GlobalTheory.LGrp.nabs_det_of_mem_KO`

Let $x\in GL(n,k)$. If $x$ belongs to $KO(k,n)$, then

$$
\operatorname{nabs}_k(\det x)=1.
$$

The reference theorem `GlobalTheory.SplitFlip.mem_KO_iff` says that membership in $KO(k,n)$ is equivalent to all entries of $x$ and all entries of $x^{-1}$ lying in the valuation ring. A private auxiliary fact states that if every entry of a matrix lies in the valuation ring, then the valuation of its determinant is at most $1$. Applying this to $x$ gives $\operatorname{val}(\det x)\le 1$. Applying it to $x^{-1}$ gives $\operatorname{val}(\det x^{-1})\le 1$; since $\det x^{-1}=(\det x)^{-1}$, this is equivalent to $(\operatorname{val}(\det x))^{-1}\le 1$. Because $\det x$ is nonzero, its valuation is positive, so these inequalities force $\operatorname{val}(\det x)=1$. Finally `GlobalTheory.SmGL.nabs_eq_one` gives $\operatorname{nabs}_k(\det x)=1$.

---

## D58. `GlobalTheory.LGrp.nabs_eq_zpow`

For every $x\in k^\times$,

$$
\operatorname{nabs}_k(x)
=
(\operatorname{resCard}(k))^{-\operatorname{ord}_k(x)},
$$

where the exponent on the right is an integer power and $\operatorname{resCard}(k)$ is viewed as a real number.

A private lemma constructs a uniformizer unit $\varpi\in k^\times$ such that

$$
\operatorname{ord}_k(\varpi)=1
\quad\text{and}\quad
\operatorname{nabs}_k(\varpi)=(\operatorname{resCard}(k))^{-1}.
$$

Using multiplicativity of $\operatorname{nabs}$ and additivity of $\operatorname{ord}$, one proves by integer induction that for every integer $m$,

$$
\operatorname{nabs}_k(\varpi^m)=(\operatorname{resCard}(k))^{-m}
\quad\text{and}\quad
\operatorname{ord}_k(\varpi^m)=m.
$$

Now let $o=\operatorname{ord}_k(x)$. The element $x\varpi^{-o}$ has order $0$, so by `GlobalTheory.SmGL.ord_eq_zero_iff` its valuation is $1$, and hence by `GlobalTheory.SmGL.nabs_eq_one` its $\operatorname{nabs}$ is $1$. Since

$$
x=(x\varpi^{-o})\varpi^o,
$$

multiplicativity of $\operatorname{nabs}$ gives

$$
\operatorname{nabs}_k(x)=1\cdot(\operatorname{resCard}(k))^{-o},
$$

which is the desired formula.

---

## D59. `GlobalTheory.LGrp.cosetInd`

For $g\in GL(n,k)$, the function

$$
\operatorname{cosetInd}(g):\operatorname{Mat}_{n\times n}(k)\to\mathbb C
$$

is the indicator function of the set of matrices that are the underlying matrix of some $x\in GL(n,k)$ satisfying

$$
g^{-1}x\in KO(k,n).
$$

Equivalently, it is the indicator function of the image under $x\mapsto x_{\mathrm{val}}$ of the left coset

$$
\{x\in GL(n,k)\mid g^{-1}x\in KO(k,n)\}.
$$

It takes the value $1$ on that set and $0$ outside it.

The explicit parameter is $g$.

---

## D60. `GlobalTheory.LGrp.cosetInd_mem_SB`

For every $g\in GL(n,k)$, the function $\operatorname{cosetInd}(g)$ belongs to

$$
SB(\operatorname{Mat}_{n\times n}(k)),
$$

the complex vector space of locally constant compactly supported functions on the matrix space.

Let

$$
S=\{x\in GL(n,k)\mid g^{-1}x\in KO(k,n)\}.
$$

This is the preimage of $KO(k,n)$ under left multiplication by $g^{-1}$. Since $KO(k,n)$ is compact and left multiplication is a homeomorphism, $S$ is compact; its image under the continuous map $x\mapsto x_{\mathrm{val}}$ is therefore compact. Also $KO(k,n)$ is open, so $S$ is open. The map $x\mapsto x_{\mathrm{val}}$ is an open embedding of $GL(n,k)$ into matrices, and its range is the open set where the determinant is nonzero. Hence the image of $S$ under $x\mapsto x_{\mathrm{val}}$ is open. Thus the set defining $\operatorname{cosetInd}(g)$ is compact and open, so its indicator is locally constant. Its support is contained in that compact set, so it has compact support. Therefore $\operatorname{cosetInd}(g)$ lies in $SB(\operatorname{Mat}_{n\times n}(k))$.
