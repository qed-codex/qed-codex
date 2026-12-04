---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/SamePartIffOfNeZero.lean"
declarations: ["GlobalTheory.BadShare.SamePart", "GlobalTheory.BadShare.BB", "GlobalTheory.BadShare.HasDiv", "GlobalTheory.BadShare.HasPrimeFactor", "GlobalTheory.BadShare.Good", "GlobalTheory.BadShare.badBound", "GlobalTheory.BadShare.bb_iff", "GlobalTheory.BadShare.bb_of_dvd", "GlobalTheory.BadShare.factPrimeThree", "GlobalTheory.BadShare.not_two_primes"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d40449b357148b4b5dfe7b314b804ea0261ea0fce436ee4523e2f4bd9b15a7d5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 18, "verified": 10, "wrong": 3}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.BadShare`, with `Polynomial` and `Classical` opened. Throughout, when a declaration uses `g`, it is a natural number equipped with the implicit assumption `Fact g.Prime`, i.e. $g$ is prime. In the early definitions this `g` is an explicit parameter; in the later theorems it is an implicit section parameter. Some declarations have no such `g`.

Polynomials are over `ZMod g`, written $(ZMod g)[X]$; with $g$ prime this is a field. The algebraic closure is `AlgebraicClosure (ZMod g)`, and `aroots` denotes roots in a multiset over that algebraic closure. The type variables used below are declared as `Type`, not as arbitrary universes: this applies to $k$ in D1, D16, D17 and to $\iota$ in D11, D12, D23, D24.

---

### D1. `GlobalTheory.BadShare.SamePart`

For an implicit type $k$ with an implicit field structure, and explicit parameters $l:\mathbb N$ and $x,y:k$, the proposition $\operatorname{SamePart}_l(x,y)$ is defined by

$$
\operatorname{primeToPart}_l(x)=\operatorname{primeToPart}_l(y),
$$

where $\operatorname{primeToPart}$ is the external function `Formalism.CyclotomicNorms.primeToPart`. The parameters $k$ and the field instance are implicit; $l,x,y$ are explicit.

---

### D2. `GlobalTheory.BadShare.BB`

For explicit natural numbers $g,N,l$, the local proposition $\mathrm{BB}(g,N,l)$ is defined as

$$
l\in \mathrm{BB}(N,g),
$$

where the right-hand side is the external set `Formalism.CyclotomicNorms.BB`. All three natural parameters are explicit.

---

### D3. `GlobalTheory.BadShare.sqSet`

Let $g:\mathbb N$ be an explicit prime with implicit instance `Fact g.Prime`, and let $N:\mathbb N$ be explicit. Then $\operatorname{sqSet}(g,N)$ is the finite set of polynomials in $(ZMod g)[X]$ obtained as follows. First take all polynomials

$$
X^N+\sum_{i:\mathrm{Fin}\,N} C(c_i)X^i
$$

for all coefficient functions $c:\mathrm{Fin}\,N\to ZMod g$, i.e.

$$
X^N+\sum_{i=0}^{N-1} c_i X^i.
$$

Then filter this finite image by the conditions that the polynomial is squarefree and has nonzero constant coefficient. Thus

$$
\operatorname{sqSet}(g,N)
=
\{f:\text{ of the above form}\mid \operatorname{Squarefree}(f)\land f(0)\neq 0\}.
$$

---

### D4. `GlobalTheory.BadShare.degType`

Let $g:\mathbb N$ be an explicit prime with implicit instance `Fact g.Prime`, and let $f:(ZMod g)[X]$ be explicit. The multiset $\operatorname{degType}(g,f)$ is the multiset of natural numbers obtained by taking the normalized irreducible factorization of $f$ and mapping each factor to its natural degree:

$$
\operatorname{degType}(g,f)
=
\operatorname{map}(\operatorname{natDegree})(\operatorname{normalizedFactors}(f)).
$$

---

### D5. `GlobalTheory.BadShare.torusCard`

For explicit prime $g:\mathbb N$ and explicit $f:(ZMod g)[X]$, the natural number $\operatorname{torusCard}(g,f)$ is

$$
\operatorname{torusCard}(g,f)
=
\prod_{d\in \operatorname{degType}(g,f)} (g^d-1),
$$

where the product is the product of a multiset of natural numbers.

---

### D6. `GlobalTheory.BadShare.mass`

For explicit prime $g:\mathbb N$, explicit $N:\mathbb N$, and an explicit predicate

$$
A:(ZMod g)[X]\to \mathrm{Prop},
$$

the real number $\operatorname{mass}(g,N,A)$ is the finite sum

$$
\operatorname{mass}(g,N,A)
=
\sum_{\substack{f\in \operatorname{sqSet}(g,N)\\ A(f)}} 
\frac{1}{(\operatorname{torusCard}(g,f):\mathbb R)}.
$$

The sum is over the finite set of polynomials in `sqSet` satisfying $A$.

---

### D7. `GlobalTheory.BadShare.RootsApart`

For explicit prime $g:\mathbb N$, explicit $N:\mathbb N$, and explicit $f:(ZMod g)[X]$, the proposition $\operatorname{RootsApart}(g,N,f)$ says: for every natural number $l$, if $l$ is prime and $l\notin \mathrm{BB}(g,N)$, then for all roots $x,y$ of $f$ in the algebraic closure of $ZMod g$,

$$
\operatorname{SamePart}_l(x,y)\implies x=y.
$$

Here $x,y$ range over the multiset of roots `f.aroots`.

---

### D8. `GlobalTheory.BadShare.RootsAvoid`

For explicit prime $g:\mathbb N$, explicit unit $c:(ZMod g)^\times$, and explicit $f:(ZMod g)[X]$, the proposition $\operatorname{RootsAvoid}(g,c,f)$ says: for every prime $l$ with $l\neq g$, and every root $x$ of $f$ in the algebraic closure of $ZMod g$,

$$
\neg\,\operatorname{SamePart}_l\!\left(x,\; \operatorname{algebraMap}(c)\right),
$$

where $\operatorname{algebraMap}$ is the map from $ZMod g$ to its algebraic closure and $c$ is coerced to an element of $ZMod g$.

---

### D9. `GlobalTheory.BadShare.HasDiv`

For explicit prime $g:\mathbb N$, explicit $a:\mathbb N$, and explicit $f:(ZMod g)[X]$, the proposition $\operatorname{HasDiv}(g,a,f)$ says:

$$
\exists h:(ZMod g)[X],\quad h\mid f \land \operatorname{natDegree}(h)=a.
$$

Thus $f$ has a polynomial divisor of degree $a$.

---

### D10. `GlobalTheory.BadShare.HasPrimeFactor`

For explicit prime $g:\mathbb N$, explicit $N:\mathbb N$, and explicit $f:(ZMod g)[X]$, the proposition $\operatorname{HasPrimeFactor}(g,N,f)$ says:

$$
\exists h:(ZMod g)[X],\quad
\operatorname{Irreducible}(h)\land h\mid f
\land \operatorname{Nat.Prime}(\operatorname{natDegree}(h))
\land N<2\operatorname{natDegree}(h)
\land \operatorname{natDegree}(h)+3\le N.
$$

The degree of $h$ is a prime natural number and satisfies the two displayed inequalities.

---

### D11. `GlobalTheory.BadShare.Good`

Let $g:\mathbb N$ be an explicit prime with implicit instance `Fact g.Prime`. Let $\iota:\mathrm{Type}$ be implicit, $m:\mathbb N$ implicit, $N:\mathbb N$ explicit, $\chi:\iota\to \mathrm{Fin}\,m\to (ZMod g)^\times$ explicit, and $F:\iota\to (ZMod g)[X]$ explicit. Then

$$
\operatorname{Good}(g,N,\chi,F)
$$

is defined as the conjunction of the two external predicates

$$
\operatorname{IsGood}(N,g,F,\chi)
$$

and

$$
\operatorname{IsGood}(N,g,F,(\lambda v\,j.\,(\chi(v,j))^{-1})).
$$

Thus the same external goodness condition must hold for the family $\chi$ and for its pointwise inverse.

---

### D12. `GlobalTheory.BadShare.goodSet`

Let $g:\mathbb N$ be an explicit prime with implicit instance `Fact g.Prime`. Let $\iota:\mathrm{Type}$ be implicit with implicit `Fintype` instance, $m:\mathbb N$ implicit, $N:\mathbb N$ explicit, and $\chi:\iota\to \mathrm{Fin}\,m\to (ZMod g)^\times$ explicit. Then $\operatorname{goodSet}(g,N,\chi)$ is the finite set of families

$$
F:\iota\to (ZMod g)[X]
$$

such that every coordinate $F(v)$ lies in $\operatorname{sqSet}(g,N)$, filtered by the predicate $\operatorname{Good}(g,N,\chi,F)$. Equivalently, it is the product over $\iota$ of the finite sets `sqSet g N`, filtered by `Good`.

---

### D13. `GlobalTheory.BadShare.badBound`

For five explicit real parameters $g,f,m,N,q:\mathbb R$, the real number $\operatorname{badBound}(g,f,m,N,q)$ is defined by

$$
\frac{3f}{g}
+\frac{23 f \log g}{\sqrt g}
+2 f m\left(\frac{1}{4q}+\frac{1+\log N}{g-1}\right)
+\frac{N}{2}\left(\frac78\right)^f
+\exp\!\left(-\frac{f}{10\log N}\right),
$$

where $\log$, $\sqrt{\ }$, and $\exp$ are the real logarithm, square root, and exponential. There is no primality assumption on this real $g$.

---

### D14. `GlobalTheory.BadShare.bb_iff`

For all natural numbers $g,N,l$, with all three parameters implicit, one has

$$
\mathrm{BB}(g,N,l)
\iff
l=g
\lor
\left(
l\text{ is prime}
\land
\exists d:\mathbb N,\ 
1\le d\land d\le N
\land
g^d<l^{\,4\operatorname{padicValNat}_l(g^d-1)}
\right).
$$

The proof unfolds the local `BB`, the external set `BB`, and the external predicate `Exc`; it rewrites membership in the union $\{g\}\cup\{\ell\mid\exists d,\ldots\}$ and rearranges the existential quantifier and the primality conjunct.

---

### D15. `GlobalTheory.BadShare.bb_of_dvd`

Let $g,N,l,d$ be implicit natural numbers. Assume, in order:
1. $l$ is prime;
2. $1\le d$;
3. $d\le N$;
4. $g^d-1\neq 0$;
5. $l\mid g^d-1$;
6. $g^d<l^4$.

Then $\mathrm{BB}(g,N,l)$ holds.

The proof uses the lemma that a prime divisor of a nonzero natural number gives $p$-adic valuation at least one. Thus $\operatorname{padicValNat}_l(g^d-1)\ge 1$, so from $g^d<l^4$ one gets

$$
g^d<l^4\le l^{4\operatorname{padicValNat}_l(g^d-1)}.
$$

Then the criterion of D14 gives the right-hand disjunction.

---

### D16. `GlobalTheory.BadShare.eq_of_pow_eq`

Let $k$ be an implicit field, $l,M,a$ implicit natural numbers, and $x,y:k$ implicit. Assume explicitly:

$$
M\text{ is coprime to }l,\quad
x^M=1,\quad
y^M=1,\quad
M\neq 0,\quad
x^{l^a}=y^{l^a}.
$$

Then $x=y$.

The proof uses the auxiliary fact that if $r\equiv s\pmod{\operatorname{orderOf}(z)}$, then $z^r=z^s$. Since $M$ and $l$ are coprime, choose the inverse $u$ of $l^a$ modulo $M$. For any $z$ with $z^M=1$, the order of $z$ divides $M$, so

$$
(z^{l^a})^u=z.
$$

Applying this to $x$ and $y$, and using $x^{l^a}=y^{l^a}$, gives $x=y$.

---

### D17. `GlobalTheory.BadShare.samePart_iff`

Let $k$ be an implicit field, $l$ an implicit natural number, and $x,y:k$ implicit. Assume $l$ is prime and both $x$ and $y$ have finite order. Then

$$
\operatorname{SamePart}_l(x,y)
\iff
\exists a:\mathbb N,\quad x^{l^a}=y^{l^a}.
$$

The proof uses two auxiliary facts about `primeToPart`:
- if $a$ is at least the exponent of $l$ in $\operatorname{orderOf}(x)$, then
  

$$
(\operatorname{primeToPart}_l x)^{l^a}=x^{l^a};
$$

- 
  

$$
(\operatorname{primeToPart}_l x)^{\operatorname{orderOf}(x)/l^{\operatorname{factorization}_l(\operatorname{orderOf}(x))}}=1.
$$

For the forward direction, choose $a$ to be the maximum of the two $l$-adic exponents of the orders. The first auxiliary fact gives $x^{l^a}=(\operatorname{primeToPart}_l x)^{l^a}=(\operatorname{primeToPart}_l y)^{l^a}=y^{l^a}$.

For the backward direction, enlarge the given $a$ to a common $A$ dominating both $l$-adic exponents. Then $x^{l^A}=y^{l^A}$. Put

$$
M=\frac{\operatorname{orderOf}(x)}{l^{\operatorname{factorization}_l(\operatorname{orderOf}(x))}}
\cdot
\frac{\operatorname{orderOf}(y)}{l^{\operatorname{factorization}_l(\operatorname{orderOf}(y))}}.
$$

Then $M$ is coprime to $l$ and nonzero. The second auxiliary fact shows that the $M$-th powers of both prime-to-$l$ parts are $1$. The first auxiliary fact and $x^{l^A}=y^{l^A}$ show that the $l^A$-th powers of the prime-to-$l$ parts are equal. Applying D16 gives equality of the prime-to-$l$ parts.

---

### D18. `GlobalTheory.BadShare.root_ne_zero`

Let $g$ be an implicit prime, $f:(ZMod g)[X]$ implicit, and $x$ in the algebraic closure implicit. Assume explicitly that $f(0)\neq 0$ and that $x$ is a root of $f$ in the algebraic closure. Then $x\neq 0$.

The proof argues by contradiction. If $x=0$, then being a root gives $f(0)=0$. More precisely, `coeff_zero_eq_aeval_zero'` and injectivity of the map from $ZMod g$ to its algebraic closure turn the root condition into $f.\operatorname{coeff}(0)=0$, contradicting the hypothesis.

---

### D19. `GlobalTheory.BadShare.samePart_iff_of_ne_zero`

Let $g$ be an implicit prime, $l$ an implicit natural number, and $x,y$ nonzero elements of the algebraic closure of $ZMod g$. Assume $l$ is prime. Then

$$
\operatorname{SamePart}_l(x,y)
\iff
\exists a:\mathbb N,\quad x^{l^a}=y^{l^a}.
$$

The proof uses the auxiliary fact that every nonzero element of the algebraic closure of the finite field $ZMod g$ has finite multiplicative order. Indeed, such an element is integral over $ZMod g$; the intermediate field it generates is a finite extension of a finite field, hence finite, and its nonzero elements form a finite group. Applying D17 to these finite-order elements gives the result.

---

### D20. `GlobalTheory.BadShare.rootsAvoid_iff`

Let $g$ be an implicit prime, $c:(ZMod g)^\times$ implicit, and $f:(ZMod g)[X]$ implicit. Assume explicitly that $f(0)\neq 0$. Then $\operatorname{RootsAvoid}(g,c,f)$ is equivalent to: for every prime $l\neq g$, every root $x$ of $f$ in the algebraic closure, and every natural $a$,

$$
x^{l^a}
\neq
\left(\operatorname{algebraMap}(c)\right)^{l^a}.
$$

The proof first notes that the image of the unit $c$ in the algebraic closure is nonzero. It unfolds `RootsAvoid` and applies D19 to each root $x$, using D18 to know $x\neq 0$. The negation of the existence of $a$ with equality becomes the displayed universal inequality.

---

### D21. `GlobalTheory.BadShare.sqSet_eq_monicOf`

Let $g$ be an implicit prime and $N:\mathbb N$ explicit. Then

$$
\operatorname{sqSet}(g,N)
=
\left\{
\operatorname{monicOf}(c)
\mid c:\mathrm{Fin}\,N\to ZMod g
\right\}
$$

filtered by the conditions that the polynomial is squarefree and has nonzero constant coefficient. Here $\operatorname{monicOf}$ is the external polynomial

$$
X^N+\sum_{i:\mathrm{Fin}\,N} C(c_i)X^i.
$$

The proof is definitional equality: the expression used to define `sqSet` is exactly the expansion of `monicOf`.

---

### D22. `GlobalTheory.BadShare.mem_sqSet`

Let $g$ be an implicit prime, $N:\mathbb N$ implicit, and $f:(ZMod g)[X]$ implicit. Then

$$
f\in \operatorname{sqSet}(g,N)
\iff
f\text{ is monic}
\land
\operatorname{natDegree}(f)=N
\land
\operatorname{Squarefree}(f)
\land
f(0)\neq 0.
$$

The proof unfolds `sqSet` as a filtered image. In the forward direction, a polynomial of the form $X^N+\sum_{i<N}c_iX^i$ is monic and has degree $N$, because the lower sum has degree $<N$; the filter gives squarefreeness and nonzero constant coefficient. In the backward direction, if $f$ is monic of degree $N$, write it as its coefficient sum

$$
f=X^N+\sum_{i=0}^{N-1} f_i X^i,
$$

using the monic degree-$N$ expansion. Taking $c_i=f_i$ realizes $f$ in the image, and the squarefree and constant-coefficient hypotheses put it in the filtered set.

---

### D23. `GlobalTheory.BadShare.good_iff`

Let $g$ be an implicit prime, $\iota$ an implicit type, $m,N$ implicit natural numbers, $\chi:\iota\to \mathrm{Fin}\,m\to (ZMod g)^\times$ implicit, and $F:\iota\to (ZMod g)[X]$ implicit. Then $\operatorname{Good}(g,N,\chi,F)$ is equivalent to the conjunction of:
1. for every $v:\iota$, $F(v)\in \operatorname{sqSet}(g,N)$;
2. for every $v:\iota$, $\operatorname{RootsApart}(g,N,F(v))$;
3. for every $v:\iota$ and $j:\mathrm{Fin}\,m$,
   

$$
\operatorname{RootsAvoid}(g,\chi(v,j),F(v))
   \land
   \operatorname{RootsAvoid}(g,(\chi(v,j))^{-1},F(v));
$$

4. there is no natural $a$ with $1\le a$, $2a\le N$, and $\operatorname{HasDiv}(g,a,F(v))$ for all $v$;
5. there exists $v:\iota$ such that $\operatorname{HasPrimeFactor}(g,N,F(v))$.

The proof unfolds `Good` as the conjunction of the two external `IsGood` predicates. The first external predicate supplies the monic/degree/constant-coefficient data, squarefreeness, roots-apart property, avoidance for $\chi$, the no-small-divisor condition, and the prime-factor condition; the second supplies avoidance for $\chi^{-1}$. The monic/degree/squarefree/nonzero-constant data are converted into membership in `sqSet` by D22. Conversely, from the displayed conditions one reconstructs both external `IsGood` records, using D22 to recover the first three components and using classical logic to pass between the no-small-divisor condition and the negation of its existential form.

---

### D24. `GlobalTheory.BadShare.mem_goodSet_iff_good`

Let $g$ be an implicit prime, $\iota$ an implicit type with implicit `Fintype` instance, $m,N$ implicit, $\chi$ implicit, and $F:\iota\to (ZMod g)[X]$ implicit. Then

$$
F\in \operatorname{goodSet}(g,N,\chi)
\iff
\operatorname{Good}(g,N,\chi,F).
$$

The proof unfolds `goodSet` and uses membership in a filtered product set. Membership in the product of the `sqSet` coordinates is equivalent to each $F(v)$ lying in `sqSet(g,N)`, and the filter condition is precisely `Good`. The forward direction extracts the filter condition; the backward direction uses D23 to obtain each coordinate membership in `sqSet(g,N)` from `Good`.

---

### D25. `GlobalTheory.BadShare.torusCard_irreducible`

Let $g$ be an implicit prime, $f:(ZMod g)[X]$ implicit, and assume explicitly that $f$ is irreducible. Then

$$
\operatorname{torusCard}(g,f)=g^{\operatorname{natDegree}(f)}-1.
$$

The proof uses that the normalized irreducible factorization of an irreducible polynomial is the singleton multiset containing its normalization. Thus `degType` is the singleton of the natural degree of that normalization, and the degree of the normalization equals the degree of $f$. The product over a singleton gives $g^{\operatorname{natDegree}(f)}-1$.

---

### D26. `GlobalTheory.BadShare.torusCard_mul`

Let $g$ be an implicit prime and $f,h:(ZMod g)[X]$ implicit. Assume explicitly $f\neq 0$ and $h\neq 0$. Then

$$
\operatorname{torusCard}(g,fh)
=
\operatorname{torusCard}(g,f)\operatorname{torusCard}(g,h).
$$

The proof uses the multiplicativity of normalized irreducible factorization for nonzero polynomials. Therefore `degType` of a product is the multiset sum of the `degType` multisets. The product defining `torusCard` over a multiset sum splits into the product of the two products.

---

### D27. `GlobalTheory.BadShare.mass_nonneg`

Let $g$ be an implicit prime, $N:\mathbb N$ explicit, and $A:(ZMod g)[X]\to\mathrm{Prop}$ explicit. Then

$$
0\le \operatorname{mass}(g,N,A).
$$

The proof is that `mass` is a finite sum of terms $(\operatorname{torusCard}(g,f):\mathbb R)^{-1}$. Since a natural number cast to $\mathbb R$ is nonnegative, each inverse is nonnegative. Hence the whole finite sum is nonnegative.

---

### D28. `GlobalTheory.BadShare.mass_mono`

Let $g$ be an implicit prime, $N:\mathbb N$ implicit, and $A,B:(ZMod g)[X]\to\mathrm{Prop}$ implicit. Assume explicitly that for every $f\in \operatorname{sqSet}(g,N)$,

$$
A(f)\implies B(f).
$$

Then

$$
\operatorname{mass}(g,N,A)\le \operatorname{mass}(g,N,B).
$$

The proof compares the two finite sums over filtered subsets of `sqSet`. The set of $f\in \operatorname{sqSet}(g,N)$ satisfying $A$ is contained in the set satisfying $B$. The sum over the smaller set is at most the sum over the larger set because all remaining summands are nonnegative reciprocals of natural casts.

---

### D29. `GlobalTheory.BadShare.exists_primitive`

Let $g$ be an implicit prime and $d:\mathbb N$ explicit with explicit hypothesis $d\neq 0$. Then there exists a polynomial $P:(ZMod g)[X]$ such that:
- $P$ is monic;
- $P$ is irreducible;
- $\operatorname{natDegree}(P)=d$;
- for every root $x$ of $P$ in the algebraic closure of $ZMod g$ and every $n:\mathbb N$,
  

$$
x^n=1 \iff (g^d-1)\mid n.
$$

The proof constructs the finite field $\mathrm{GaloisField}(g,d)$. Its unit group is cyclic; choose a generator $\alpha$. The order of $\alpha$ is $g^d-1$, using the cyclicity, the cardinality of the unit group, and the cardinality formula for the Galois field. The field element $\alpha$ generates the whole Galois field as an intermediate field over $ZMod g$: every nonzero element is a power of $\alpha$, and zero is in the generated subfield. Hence $\alpha$ is a primitive element. Let $P$ be the minimal polynomial of $\alpha$. Then $P$ is monic and irreducible, and its degree is $d$, using the primitive-element criterion and the finrank formula for the Galois field. For a root $x$ of $P$, irreducibility and monicity of $P$ imply that the minimal polynomial of $x$ is also $P$. Then $x^n=1$ is equivalent to the minimal polynomial of $x$ dividing $X^n-1$, hence to $\alpha^n=1$, hence to $\operatorname{orderOf}(\alpha)\mid n$, i.e. to $g^d-1\mid n$.

---

### D30. `GlobalTheory.BadShare.factPrimeThree`

This is a local instance providing

$$
\operatorname{Fact}(\operatorname{Nat.Prime}(3)),
$$

i.e. the fact that $3$ is prime. It is proved by numeral computation. It has no parameters.

---

### D31. `GlobalTheory.BadShare.not_two_primes`

Let $l,a,n,p$ be implicit natural numbers. Assume explicitly:
1. $l$ is prime;
2. $p$ is prime;
3. $p\neq 2$;
4. $2\mid n$;
5. $p\mid n$.

Then

$$
\neg\, n\mid l^a.
$$

The proof argues by contradiction. If $n\mid l^a$, then from $2\mid n$ one gets $2\mid l^a$, hence $2\mid l$ because $l$ is prime. Since $2$ and $l$ are primes, this gives $l=2$. Similarly, from $p\mid n$ one gets $p\mid l^a$, hence $p\mid l$, and since $p$ and $l$ are primes, $p=l$. Therefore $p=2$, contradicting $p\neq 2$.
