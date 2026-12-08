---
module: "src/Formalism/FrobeniusOrbits/HostThickExists.lean"
declarations: ["Formalism.FrobeniusOrbits.InTranslate", "Formalism.FrobeniusOrbits.bern", "Formalism.FrobeniusOrbits.HostTops", "Formalism.FrobeniusOrbits.HostConductor"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cca2a3e871596485d762e99adad2d96859f83ded12dc89f247684e714a9dfd7f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 6, "verified": 4, "wrong": 3}
---

# Setting

The module is in the namespace `Formalism.FrobeniusOrbits`. It opens `NumberField`, `IntermediateField`, and `Ideal`, uses scoped notation for pointwise actions, and inside the namespace opens `Formalism.TwoAdicCyclotomicDecomposition`. The whole module is inside a `noncomputable section`; some definitions also open `Classical` locally. There are no ambient variables declared once for all declarations. All listed declarations are definitions, not theorems.

In the declarations below, $\mathcal O(K)$ denotes the ring of integers of a number field or intermediate field $K$, and $\operatorname{Aut}_{\mathbb Q}(K)$ denotes the $\mathbb Q$-algebra automorphism group of $K$. Reference names such as `Formalism.TwoAdicCyclotomicDecomposition.HypOdd`, `Formalism.TwoAdicCyclotomicDecomposition.IsLayer`, `Formalism.FrobeniusOrbits.hostE`, `Formalism.FrobeniusOrbits.hostF`, `Formalism.FrobeniusOrbits.Kd`, `Formalism.FrobeniusOrbits.KinE`, `Formalism.FrobeniusOrbits.galE`, `Formalism.FrobeniusOrbits.Psi`, and `Formalism.FrobeniusOrbits.cc` are used as in the supplied reference material.

For types: D5 uses a universe-polymorphic type $\alpha$ with a `Fintype` instance; D12 uses a universe-polymorphic type $L$. In D6, both $\alpha$ and $\iota$ are types in `Type` (the lowest universe), not arbitrary universes. In D7, $G$ is a type in `Type`. In D8–D11 and D13, $L$ is a type in `Type`.

## D1. `Formalism.FrobeniusOrbits.NoRel`

This defines a proposition-valued predicate `NoRel` with explicit parameters $T : \mathrm{Finset}(\mathbb N)$ and $L : \mathbb N$. It holds if and only if, for all pairwise distinct $s_1,s_2,s_3\in T$, and all integers $i,j$ with

$$
0<|i|,\qquad |i|\le L,\qquad 0<|j|,\qquad |j|\le L,\qquad i\ne j,
$$

one has

$$
j\bigl((s_2:\mathbb Z)-s_1\bigr)\ne i\bigl((s_3:\mathbb Z)-s_1\bigr).
$$

Here $s_1,s_2,s_3$ are regarded as integers by coercion.

## D2. `Formalism.FrobeniusOrbits.InTranslate`

This defines a proposition-valued predicate `InTranslate`. The natural number $n$ is implicit; the parameters $T:\mathrm{Finset}(\mathbb N)$, $u_0:\mathbb Z/n\mathbb Z$, and $x:\mathbb Z/n\mathbb Z$ are explicit. It holds if and only if there exists $s\in T$ such that, in $\mathbb Z/n\mathbb Z$,

$$
x=(s:\mathbb Z/n\mathbb Z)+u_0.
$$

## D3. `Formalism.FrobeniusOrbits.HostThickOrbit`

This is a proposition with no explicit parameters. It uses classical logic. It asserts the following.

For all natural numbers $n,L$ with $0<n$ and $2\le L$, and every finite set $T\subseteq\mathbb N$, if

$$
4Ls<n\quad\text{for all }s\in T
$$

and `NoRel T L` holds, then for all $u_0,t,h\in\mathbb Z/n\mathbb Z$, the following two assertions hold.

1. If $4L<\operatorname{addOrderOf}(h)$, then for every integer $i_0$, the number of integers $i$ with $i_0\le i<i_0+L$ such that

$$
t+i h\in T+u_0
$$

in the sense of `InTranslate T u₀ (t + i • h)` is at most $2$.

2. If $\operatorname{addOrderOf}(h)\le 4L$, then the set of $x\in\mathbb Z/n\mathbb Z$ for which there exists an integer $i$ with

$$
x=t+i h
$$

and `InTranslate T u₀ x` holds has cardinality at most $1$.

Here $i h$ denotes the integer multiple of $h$ in the additive group $\mathbb Z/n\mathbb Z$, and `Finset.Ico i₀ (i₀ + L)` is the integer interval $[i_0,i_0+L)$.

## D4. `Formalism.FrobeniusOrbits.HostThickExists`

This is a proposition with no explicit parameters. It asserts that there exists a real number $C>0$ such that for all natural numbers $n,L$ with $2\le L$, there exists a finite set $T\subseteq\mathbb N$ satisfying:

1. $4Ls<n$ for every $s\in T$;
2. `NoRel T L` holds;
3. the lower bound

$$
n\cdot \exp\!\left(-C\sqrt{\log n\cdot \log L}\right)/L\le |T|,
$$

where $n$ and $|T|$ are regarded as real numbers and $\log$ is the real logarithm.

## D5. `Formalism.FrobeniusOrbits.bern`

This defines a real-valued function. The type $\alpha$ is implicit and universe-polymorphic, with an implicit `Fintype α` instance. The parameters $\delta:\mathbb R$ and $T:\mathrm{Finset}(\alpha)$ are explicit. The value is

$$
\operatorname{bern}(\delta,T)=\delta^{|T|}(1-\delta)^{|\alpha|-|T|},
$$

where $|\alpha|$ is `Fintype.card α` and $|T|$ is the cardinality of the finite set $T$.

## D6. `Formalism.FrobeniusOrbits.HostTops`

This is a proposition with no explicit parameters, using classical logic. Its bound types $\alpha$ and $\iota$ both lie in `Type` (the lowest universe), and both have implicit `Fintype` instances.

The proposition says: for all finite types $\alpha,\iota$, all $\delta,\beta:\mathbb R$, all $\omega:\iota\to\mathbb R$, and all predicates

$$
\mathrm{BAD}:\iota\to\alpha\to\mathrm{Finset}(\alpha)\to\mathrm{Prop},
$$

if

$$
0<\delta,\qquad \delta\le 1,\qquad 0\le\beta,\qquad 0\le\omega(p)\ \text{for all }p,
$$

and

$$
16\le \delta|\alpha|,
$$

and if for all $p\in\iota$ and $t\in\alpha$,

$$
\sum_{T\subseteq \alpha}\begin{cases}
\operatorname{bern}(\delta,T),& t\in T\ \text{and}\ \mathrm{BAD}(p,t,T),\\
0,&\text{otherwise},
\end{cases}
\le \beta\delta,
$$

where the sum is over all finite subsets $T\subseteq\alpha$, then there exists a finite set $T\subseteq\alpha$ such that

$$
\frac{\delta|\alpha|}{2}\le |T|,\qquad |T|\le 2\delta|\alpha|,
$$

and

$$
\sum_{p\in\iota}\omega(p)\cdot \#\{t\in T:\mathrm{BAD}(p,t,T)\}
\le
4\beta\delta|\alpha|\sum_{p\in\iota}\omega(p).
$$

The cardinalities and sums are interpreted as real numbers.

## D7. `Formalism.FrobeniusOrbits.HostProG`

This is a proposition with no explicit parameters. The group $G$ is a type in `Type` (the lowest universe), with implicit assumptions that $G$ is a group, a topological space, a topological group, compact, and totally disconnected.

The proposition asserts: for every prime $g:\mathbb N$, if every open normal subgroup $N\trianglelefteq G$ has index a power of $g$, i.e. for every open normal $N$ there exists $m:\mathbb N$ with

$$
N.\mathrm{index}=g^m,
$$

then every element $x\in G$ of finite order has order a power of $g$: there exists $m:\mathbb N$ such that

$$
\operatorname{orderOf}(x)=g^m.
$$

## D8. `Formalism.FrobeniusOrbits.HostStab`

This is a proposition with no explicit parameters. It quantifies over natural numbers $e,q,d$ satisfying `Formalism.TwoAdicCyclotomicDecomposition.HypOdd q d`. The field $L$ is a type in `Type` (the lowest universe), with implicit `Field L` and `NumberField L` instances. It also quantifies over $\zeta,a,b:L$ satisfying `Formalism.TwoAdicCyclotomicDecomposition.IsLayer (e+2) q d ζ a b`.

Then, for all natural numbers $k,g$ with $g$ prime and

$$
2^{e+2}k<g-1,
$$

and for every subgroup

$$
\Gamma\le \mathrm{GL}_k\bigl(\texttt{hostE}\,\zeta\,a\,b\bigr),
$$

if every element $\gamma\in\Gamma$ has order a power of $g$, meaning there exists $m:\mathbb N$ with

$$
\operatorname{orderOf}(\gamma)=g^m,
$$

then $\Gamma$ is the trivial subgroup $\bot$.

## D9. `Formalism.FrobeniusOrbits.HostOrdinary`

This is a proposition with no explicit parameters. It quantifies over $e,q,d:\mathbb N$ satisfying `Formalism.FrobeniusOrbits.HostHyp q d`. The field $L$ is a type in `Type` (the lowest universe), with implicit `Field L` and `NumberField L` instances. It quantifies over $\zeta,a,b:L$ satisfying

$$
\texttt{IsLayer}\,(e+2)\,q\,d\,\zeta\,a\,b.
$$

It then quantifies over a natural number $p$ with $p$ prime, and a prime ideal

$$
P\trianglelefteq \mathcal O(\texttt{hostE}\,\zeta\,a\,b)
$$

lying over the principal ideal $(p)\subseteq\mathbb Z$.

The asserted equivalence is:

$$
\begin{aligned}
&\Bigl(\forall \sigma,\tau\in \operatorname{Aut}_{\mathbb Q}(\texttt{hostE}\,\zeta\,a\,b),\\
&\qquad \tau\in \operatorname{Stab}(P)\implies
\bigl(\texttt{galE}\,e\,\zeta\,a\,b\,(\sigma\tau)\in \texttt{Psi}\,e
\iff \texttt{galE}\,e\,\zeta\,a\,b\,\sigma\in \texttt{Psi}\,e\bigr)\Bigr)\\
&\iff
\#\{\text{prime ideals over }(p)\text{ in }\mathcal O(\texttt{Kd}\,b)\}=2.
\end{aligned}
$$

Here $\operatorname{Stab}(P)$ is the stabilizer of the ideal $P$ under the natural action of automorphisms on ideals.

## D10. `Formalism.FrobeniusOrbits.HostUnimodular`

This is a proposition with no explicit parameters. It quantifies over $e,q,d:\mathbb N$ satisfying `Formalism.FrobeniusOrbits.HostHyp q d`. The field $L$ is a type in `Type` (the lowest universe), with implicit `Field L` and `NumberField L` instances. It quantifies over $\zeta,a,b:L$ satisfying

$$
\texttt{IsLayer}\,(e+2)\,q\,d\,\zeta\,a\,b.
$$

Then it quantifies over an automorphism

$$
\sigma\in \operatorname{Aut}_{\mathbb Q}(\texttt{hostE}\,\zeta\,a\,b)
$$

such that

$$
\texttt{galE}\,e\,\zeta\,a\,b\,\sigma=\texttt{cc}\,e.
$$

For every ideal $\mathfrak b\trianglelefteq \mathcal O(\texttt{hostE}\,\zeta\,a\,b)$, if

$$
\operatorname{differentIdeal}\bigl(\mathcal O(\texttt{KinE}\,\zeta\,a\,b),\,
\mathcal O(\texttt{hostE}\,\zeta\,a\,b)\bigr)
=
\mathfrak b\cdot(\sigma\cdot\mathfrak b),
$$

then for every $x\in \texttt{hostE}\,\zeta\,a\,b$,

$$
x\in \mathfrak b^{-1}
$$

as a fractional ideal if and only if for every $y\in \mathfrak b^{-1}$,

$$
\operatorname{Trace}_{\texttt{hostE}\,\zeta\,a\,b/\texttt{KinE}\,\zeta\,a\,b}
\bigl(x\cdot \sigma(y)\bigr)
$$

lies in the image of the canonical map

$$
\mathcal O(\texttt{KinE}\,\zeta\,a\,b)\to \texttt{KinE}\,\zeta\,a\,b.
$$

Here $\mathfrak b^{-1}$ is the inverse fractional ideal of $\mathfrak b$, viewed as a fractional ideal of $\texttt{hostE}\,\zeta\,a\,b$ with denominators the nonzero divisors of its ring of integers.

## D11. `Formalism.FrobeniusOrbits.HostConductor`

This is a proposition with no explicit parameters. It quantifies over $e,q,d:\mathbb N$ satisfying `Formalism.FrobeniusOrbits.HostHyp q d`. The field $L$ is a type in `Type` (the lowest universe), with implicit `Field L` and `NumberField L` instances. It quantifies over $\zeta,a,b:L$ satisfying

$$
\texttt{IsLayer}\,(e+2)\,q\,d\,\zeta\,a\,b.
$$

For every positive natural number $m$, the assertion is

$$
\operatorname{Nonempty}\bigl(\operatorname{Hom}_{\mathbb Q}
(\texttt{hostE}\,\zeta\,a\,b,\ \mathrm{CyclotomicField}(m,\mathbb Q))\bigr)
\iff
N_{e,q,d}\mid m,
$$

where $N_{e,q,d}$ is

$$
N_{e,q,d}=
\begin{cases}
q d,& e=0,\\
2^{e+2}q d,& e\ne 0.
\end{cases}
$$

Thus there exists a $\mathbb Q$-algebra homomorphism from $\texttt{hostE}\,\zeta\,a\,b$ to the $m$-th cyclotomic field over $\mathbb Q$ exactly when the displayed integer divides $m$.

## D12. `Formalism.FrobeniusOrbits.etaF`

This defines an integer-valued function. The field $L$ is implicit and universe-polymorphic, with implicit `Field L` and `NumberField L` instances. The parameters $\zeta,a,b:L$ and the ideal

$$
\mathfrak p\trianglelefteq \mathcal O(\texttt{hostF}\,\zeta\,a\,b)
$$

are explicit. The value is

$$
\eta_F(\zeta,a,b,\mathfrak p)=
\begin{cases}
1,& \#\{\text{primes over }\mathfrak p\text{ in }\mathcal O(\texttt{hostE}\,\zeta\,a\,b)\}=2,\\
-1,& \text{otherwise}.
\end{cases}
$$

## D13. `Formalism.FrobeniusOrbits.HostEta`

This is a proposition with no explicit parameters. It quantifies over $e,q,d:\mathbb N$ satisfying `Formalism.FrobeniusOrbits.HostHyp q d`. The field $L$ is a type in `Type` (the lowest universe), with implicit `Field L` and `NumberField L` instances. It quantifies over $\zeta,a,b:L$ satisfying

$$
\texttt{IsLayer}\,(e+2)\,q\,d\,\zeta\,a\,b.
$$

The proposition is the conjunction of three statements.

1. For every nonzero prime ideal

$$
\mathfrak p\trianglelefteq \mathcal O(\texttt{hostF}\,\zeta\,a\,b),
$$

the number of primes over $\mathfrak p$ in $\mathcal O(\texttt{hostE}\,\zeta\,a\,b)$ is either $2$, or is $1$ and the inertia degree of $\mathfrak p$ in $\mathcal O(\texttt{hostE}\,\zeta\,a\,b)$ is $2$.

2. For every prime $p$, with $p\ne 2$, $p\ne q$, and $p\ne d$, for every prime ideal

$$
P\trianglelefteq \mathcal O(\texttt{hostE}\,\zeta\,a\,b)
$$

lying over $(p)$, and for every automorphism

$$
\sigma\in \operatorname{Aut}_{\mathbb Q}(\texttt{hostE}\,\zeta\,a\,b),
$$

if $\sigma$ is an arithmetic Frobenius at $P$, then

$$
\eta_F\!\left(\zeta,a,b,\,
P^{c}\right)=-1
\iff
\texttt{galE}\,e\,\zeta\,a\,b\,\sigma=\texttt{cc}\,e,
$$

where $P^{c}$ is the contraction of $P$ along

$$
\mathcal O(\texttt{hostF}\,\zeta\,a\,b)\to
\mathcal O(\texttt{hostE}\,\zeta\,a\,b).
$$

3. For every prime $p$ such that

$$
p=2\quad\text{or}\quad p=q\quad\text{or}\quad (p=d\text{ and }2\le e),
$$

and for every prime ideal

$$
P\trianglelefteq \mathcal O(\texttt{hostE}\,\zeta\,a\,b)
$$

lying over $(p)$, one has

$$
\eta_F\!\left(\zeta,a,b,\,P^{c}\right)=1,
$$

again with $P^{c}$ the contraction of $P$ to $\mathcal O(\texttt{hostF}\,\zeta\,a\,b)$.
