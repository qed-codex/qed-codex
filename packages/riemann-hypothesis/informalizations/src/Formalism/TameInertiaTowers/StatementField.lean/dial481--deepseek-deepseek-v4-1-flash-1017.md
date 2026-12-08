---
module: "src/Formalism/TameInertiaTowers/StatementField.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.HypOdd", "Formalism.TwoAdicCyclotomicDecomposition.HypQD", "Formalism.TwoAdicCyclotomicDecomposition.HypQD.toHypOdd"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "24aaf9380e72268caef5399860cc1c8acb05269bdefb4ce4e54a5eb17c36f77f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 11, "verified": 3, "wrong": 1}
---

# Setting

All declarations live in the namespace `Formalism.TwoAdicCyclotomicDecomposition`. The module is in a noncomputable section. It opens `NumberField` and `Ideal`, and uses scoped `Pointwise` notation. There are no module-level variables; each declaration quantifies its own parameters.

The notation $\operatorname{Gal}(L/\mathbb{Q})$ denotes the automorphism group of $L$ over $\mathbb{Q}$, $\mathcal O_L$ denotes the ring of integers of $L$, and $\operatorname{maximalRealSubfield}(L)$ denotes the maximal real subfield of $L$. The reference declarations `GalL`, `JJ`, `D2`, `I2`, `Iq`, `Id`, `u5`, etc. are used as named in the statements below.

In `IsLayer`, `sgn`, and `galMap`, the field type $L$ is universe-polymorphic (`Type*`). In the later `Layer...` propositions D7–D15, the quantified field type $L$ is explicitly a type in `Type` (universe $0$). Where a `NumberField L` structure is present, it supplies the algebra structure over $\mathbb Q$. When $h$ is a proof of `IsLayer`, the notation $h_1$ below denotes its first conjunct, namely the primitive-root proof required by `galMap`.

## D1. `Formalism.TwoAdicCyclotomicDecomposition.IsLayer`

This definition has explicit natural-number parameters $n,q,d$, an implicit universe-polymorphic field type $L$ with a field structure and an algebra structure over $\mathbb Q$, and explicit elements $\zeta,a,b:L$. It defines the proposition that all of the following hold:

1. $\zeta$ is a primitive $2^n$-th root of unity: `IsPrimitiveRoot ζ (2 ^ n)`.
2. $a^2 = -q$ in $L$, with $q$ coerced to $L$.
3. $b^2 = -d$ in $L$, with $d$ coerced to $L$.
4. The intermediate field generated over $\mathbb Q$ by the set $\{\zeta,a,b\}$ is the top intermediate field; equivalently, $L$ is generated over $\mathbb Q$ by $\zeta,a,b$.

## D2. `Formalism.TwoAdicCyclotomicDecomposition.sgn`

This definition has an implicit universe-polymorphic field type $L$ with a field structure and an algebra structure over $\mathbb Q$, and explicit parameters $\sigma:\operatorname{Gal}(L/\mathbb{Q})$ and $x:L$. It returns an element of $\mathbb Z^\times$, using classical logic: the value is $1$ if $\sigma x = x$, and is $-1$ otherwise.

## D3. `Formalism.TwoAdicCyclotomicDecomposition.galMap`

This definition has implicit parameters $n:\mathbb N$, a universe-polymorphic field type $L$ with field and $\mathbb Q$-algebra structures, and $\zeta:L$. It has explicit parameters a proof $h_\zeta$ that $\zeta$ is a primitive $2^n$-th root of unity, elements $a,b:L$, and an automorphism $\sigma:\operatorname{Gal}(L/\mathbb{Q})$. It returns an element of `GalL n`, i.e. a triple in

$$
(\mathbb Z/2^n\mathbb Z)^\times \times \mathbb Z^\times \times \mathbb Z^\times.
$$

The first coordinate is the unit modulo $2^n$ associated to $\sigma$ by the primitive-root automorphism map $h_\zeta.\mathrm{autToPow}$ over $\mathbb Q$; equivalently, if $\sigma(\zeta)=\zeta^k$, it is the class of $k$. The second coordinate is `sgn σ a`, namely $1$ if $\sigma$ fixes $a$ and $-1$ otherwise. The third coordinate is `sgn σ b`, defined similarly for $b$.

## D4. `Formalism.TwoAdicCyclotomicDecomposition.HypOdd`

For natural numbers $q,d$, this proposition states:

$$
q \text{ is prime},\quad d \text{ is prime},\quad q\ne d,\quad q\ne 2,\quad d\ne 2.
$$

The order of the conjuncts is exactly as listed.

## D5. `Formalism.TwoAdicCyclotomicDecomposition.HypQD`

For natural numbers $q,d$, this proposition states:

$$
q \text{ is prime},\quad d \text{ is prime},\quad q \bmod 8 = 3,\quad d \bmod 8 = 7.
$$

## D6. `Formalism.TwoAdicCyclotomicDecomposition.HypQD.toHypOdd`

This theorem takes natural numbers $q,d$ and a hypothesis $h:\text{HypQD }q\,d$, and concludes $\text{HypOdd }q\,d$. The proof unpacks $h$ into the primality of $q$, the primality of $d$, the congruence $q\equiv 3\pmod 8$, and the congruence $d\equiv 7\pmod 8$. It then constructs the five components of `HypOdd`: the two prime facts are used directly, and the three inequalities $q\ne d$, $q\ne 2$, and $d\ne 2$ are derived from the displayed congruences using `omega`.

## D7. `Formalism.TwoAdicCyclotomicDecomposition.LayerExists`

This proposition states: for every triple of natural numbers $n,q,d$, there exist a type $L$ in `Type` (universe $0$), a field structure on $L$, a number-field structure on $L$, and elements $\zeta,a,b:L$, such that `IsLayer n q d ζ a b` holds. The number-field structure supplies the algebra structure over $\mathbb Q$.

## D8. `Formalism.TwoAdicCyclotomicDecomposition.LayerGalois`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypOdd }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, and every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, the following four assertions hold:

1. $L$ is Galois over $\mathbb Q$.
2. $\dim_{\mathbb Q} L = 2^{n+1}$.
3. For all $\sigma,\tau:\operatorname{Gal}(L/\mathbb{Q})$,

$$
\operatorname{galMap}_{h_1}(a,b)(\sigma\tau)
=
\operatorname{galMap}_{h_1}(a,b)(\sigma)\,
\operatorname{galMap}_{h_1}(a,b)(\tau),
$$

where the multiplication on the right is in `GalL n`.
4. The map

$$
\sigma\mapsto \operatorname{galMap}_{h_1}(a,b)(\sigma)
$$

from $\operatorname{Gal}(L/\mathbb{Q})$ to `GalL n` is bijective.

## D9. `Formalism.TwoAdicCyclotomicDecomposition.LayerConj`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypOdd }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, every ring homomorphism $\varphi:L\to\mathbb C$, and every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$, the following are equivalent:

1. For every $x:L$, $\varphi(\sigma x)=\overline{\varphi(x)}$, where the bar denotes complex conjugation.
2. $\operatorname{galMap}_{h_1}(a,b)(\sigma)=\text{JJ }n$.

## D10. `Formalism.TwoAdicCyclotomicDecomposition.LayerReal`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypOdd }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, and every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, the following hold:

1. $L$ is a CM field.
2. For every $x:L$, $x$ belongs to $\operatorname{maximalRealSubfield}(L)$ if and only if for every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$, the condition

$$
\operatorname{galMap}_{h_1}(a,b)(\sigma)=\text{JJ }n
$$

implies $\sigma x=x$.
3. $\dim_{\mathbb Q}\operatorname{maximalRealSubfield}(L)=2^n$.

## D11. `Formalism.TwoAdicCyclotomicDecomposition.LayerDecompTwo`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypQD }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, every ideal $P$ of $\mathcal O_L$ that is prime and lies over the ideal $(2)$ of $\mathbb Z$, and every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$,

$$
\sigma\in \operatorname{Stab}_{\operatorname{Gal}(L/\mathbb{Q})}(P)
$$

if and only if

$$
\operatorname{galMap}_{h_1}(a,b)(\sigma)\in \text{D2 }n.
$$

Here the stabilizer is taken for the natural Galois action on ideals.

## D12. `Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTwo`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypQD }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, every prime ideal $P$ of $\mathcal O_L$ lying over $(2)$, and every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$, the following are equivalent:

1. For every $x:\mathcal O_L$, $\sigma\cdot x-x\in P$.
2. $\operatorname{galMap}_{h_1}(a,b)(\sigma)\in \text{I2 }n$.

## D13. `Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTame`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypOdd }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, and every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, both of the following hold:

1. For every prime ideal $P$ of $\mathcal O_L$ lying over the ideal $(q)$ of $\mathbb Z$, and every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$,

$$
\bigl(\forall x:\mathcal O_L,\ \sigma\cdot x-x\in P\bigr)
\iff
\operatorname{galMap}_{h_1}(a,b)(\sigma)\in \text{Iq }n.
$$

2. For every prime ideal $P$ of $\mathcal O_L$ lying over the ideal $(d)$ of $\mathbb Z$, and every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$,

$$
\bigl(\forall x:\mathcal O_L,\ \sigma\cdot x-x\in P\bigr)
\iff
\operatorname{galMap}_{h_1}(a,b)(\sigma)\in \text{Id }n.
$$

## D14. `Formalism.TwoAdicCyclotomicDecomposition.LayerFrob`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypOdd }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, every $h:\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, every natural number $p$ that is prime, with $p\ne2$, $p\ne q$, and $p\ne d$, and every prime ideal $P$ of $\mathcal O_L$ lying over $(p)$, the following hold:

1. There exists $\sigma:\operatorname{Gal}(L/\mathbb{Q})$ such that $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$.
2. For every $\sigma:\operatorname{Gal}(L/\mathbb{Q})$, $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$ if and only if, writing

$$
\operatorname{galMap}_{h_1}(a,b)(\sigma)=(u,s,t)
$$

with $u\in(\mathbb Z/2^n\mathbb Z)^\times$ and $s,t\in\mathbb Z^\times$, one has:

$$
u \equiv p \pmod{2^n},
$$

$$
s = \left(\frac{-q}{p}\right),
$$

and

$$
t = \left(\frac{-d}{p}\right),
$$

where the right-hand sides are Jacobi symbols evaluated as integers, and $s,t$ are identified with their integer values.

## D15. `Formalism.TwoAdicCyclotomicDecomposition.LayerEFGTwo`

This proposition states: for all natural numbers $n,q,d$, if $1\le n$ and $\text{HypQD }q\,d$, then for every type $L$ in `Type` with field and number-field structures, every $\zeta,a,b:L$, and every proof of $\text{IsLayer }n\,q\,d\,\zeta\,a\,b$, the following six assertions hold, in this order:

1. The ramification index of $(2)$ in $\mathcal O_L$ is $2^{n-1}$.
2. The inertia degree of $(2)$ in $\mathcal O_L$ is $2$.
3. The number of prime ideals of $\mathcal O_L$ over $(2)$ is $2$.
4. The number of prime ideals of $\mathcal O_{\operatorname{maximalRealSubfield}(L)}$ over $(2)$ is $1$.
5. The ramification index of $(2)$ in $\mathcal O_{\operatorname{maximalRealSubfield}(L)}$ is $2^{n-1}$.
6. The inertia degree of $(2)$ in $\mathcal O_{\operatorname{maximalRealSubfield}(L)}$ is $2$.
