---
module: "src/Formalism/SubspaceCounting/GoodOrbitIntervalTileCondition.lean"
declarations: ["Formalism.G0.cell", "Formalism.G0.Marked", "Formalism.G0.CondTiles", "Formalism.G0.CondIntervals", "Formalism.G0.GoodOrbitIntervalTileCondition", "Formalism.G0.binUpper", "Formalism.G0.markedBound", "Formalism.G0.condProbAt", "Formalism.G0.MarkedRun", "Formalism.G0.ManyOrbitsRefined"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "85391272fc51e5b690a1c10f23ced9f7ee09f1b99a66a9b8061be56cf8d8fa24", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 1, "verified": 10, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.G0`. It is a `noncomputable section` and opens the scoped `BigOperators` notation for finite sums and products. All listed declarations are definitions; there are no theorems or instances among them.

The only explicitly universe-bounded type variables occur in D11: $R$ and $X$ are declared in `Type` (Lean universe 0), not in an arbitrary universe. All other declarations use concrete types such as natural numbers, real numbers, finite sets of natural numbers, or functions on finite index sets.

The declarations use the reference names `Formalism.G0.Slot`, `Formalism.G0.vertexLabel`, `Formalism.G0.prodIdealMap`, `Formalism.G0.AllButLE`, `Formalism.G0.CondA`, `Formalism.G0.window`, and `Formalism.G0.esymmR`; their meanings are not repeated here.

## D1. `Formalism.G0.cell`

This is a definition with four explicit parameters $r,u,s,c:\mathbb N$, in that order. It returns the finite set of natural numbers

$$
\{x\in\mathbb N \mid s((6r+1)u)+(c-1)u \le x < s((6r+1)u)+c u\},
$$

i.e. the integer interval from the lower endpoint inclusive to the upper endpoint exclusive. The subtraction $c-1$ is natural subtraction, truncated at $0$. There are no assumptions.

## D2. `Formalism.G0.Marked`

This is a definition with explicit parameters $T$ a finite set of natural numbers, and $r,u,s:\mathbb N$, in that order. It returns the proposition: for every $c\in\mathbb N$ with $1\le c\le 6r+1$,

$$
\bigl(\operatorname{Odd}(c)\implies T\cap \mathrm{cell}(r,u,s,c)=\varnothing\bigr)
$$

and

$$
\bigl(\operatorname{Even}(c)\implies \exists x,\ T\cap \mathrm{cell}(r,u,s,c)=\{x\}\ \text{and}\ \operatorname{Even}(x)\bigr).
$$

Here $\operatorname{Odd}$ and $\operatorname{Even}$ are the usual predicates on natural numbers. There are no additional assumptions.

## D3. `Formalism.G0.CondTiles`

This is a definition with explicit parameters $n:\mathbb N$, $T$ a finite set of natural numbers, and $r,u,M_0:\mathbb N$, in that order. It returns the proposition: for every natural number $s_0$ satisfying

$$
s_0 < \frac{n}{(6r+1)u},
$$

there exists $j\le M_0$ such that

$$
\mathrm{Marked}\left(T,r,u,(s_0+j)\bmod \frac{n}{(6r+1)u}\right)
$$

holds. Division and modulo are natural-number division and modulo. There are no additional assumptions.

## D4. `Formalism.G0.CondIntervals`

This is a definition with explicit parameters $n:\mathbb N$, $T$ a finite set of natural numbers, and $G',N_1:\mathbb N$, in that order. It returns the proposition: for every $i<n$,

$$
\left|T\cap \mathrm{window}(n,i,G')\right|\le N_1.
$$

Here $\mathrm{window}$ is the reference declaration `Formalism.G0.window`. There are no additional assumptions.

## D5. `Formalism.G0.GoodOrbitIntervalTileCondition`

This is a definition with explicit parameters

$$
n:\mathbb N,\quad T\text{ a finite set of natural numbers},\quad L_2,K,r,u,M_0,G',N_1:\mathbb N,
$$

in that order. It returns the proposition equal to the conjunction

$$
\mathrm{CondA}(n,T,L_2,K)
\;\wedge\;
\mathrm{CondTiles}(n,T,r,u,M_0)
\;\wedge\;
\mathrm{CondIntervals}(n,T,G',N_1).
$$

Here $\mathrm{CondA}$ is the reference declaration `Formalism.G0.CondA`, while $\mathrm{CondTiles}$ and $\mathrm{CondIntervals}$ are D3 and D4 above. There are no additional assumptions.

## D6. `Formalism.G0.binUpper`

This is a definition with explicit parameters $G:\mathbb N$, $\delta:\mathbb R$, and $N:\mathbb N$, in that order. It returns the real number

$$
\sum_{j\in \{N,N+1,\dots,G\}}
\binom{G}{j}\delta^j(1-\delta)^{G-j},
$$

where $\binom{G}{j}$ is the natural binomial coefficient cast to $\mathbb R$, and $G-j$ is natural subtraction. If $N>G$, the index interval is empty and the sum is $0$. There are no additional assumptions.

## D7. `Formalism.G0.markedBound`

This is a definition with explicit parameters $\delta:\mathbb R$ and $r,u:\mathbb N$, in that order. It returns the real number

$$
\bigl((1-\delta)^u\bigr)^{3r+1}
\cdot
\left(
\left(\frac{u}{2}\right)_{\mathbb R}\delta(1-\delta)^{u-1}
\right)^{3r},
$$

where $u/2$ is natural-number division, then cast to $\mathbb R$, and $u-1$ is natural subtraction. There are no additional assumptions.

## D8. `Formalism.G0.condProbAt`

This is a definition with explicit parameters $n:\mathbb N$, $\delta:\mathbb R$, $i_0:\mathbb N$, and $A$ a predicate on finite sets of natural numbers, in that order. It returns the real number

$$
\sum_{T\subseteq \{0,\dots,n-1\}}
\begin{cases}
\delta^{|T|-1}(1-\delta)^{n-|T|}, & \text{if } i_0\in T \text{ and } A(T),\\
0, & \text{otherwise}.
\end{cases}
$$

The sum is over all finite subsets $T$ of $\{0,\dots,n-1\}$. The subtractions $|T|-1$ and $n-|T|$ are natural subtraction. The definition uses classical logic. There are no additional assumptions.

## D9. `Formalism.G0.TileConditionFailureProbBound`

This is a proposition with no explicit parameters. It states: for all

$$
n:\mathbb N,\quad \delta:\mathbb R,\quad L_2,K,r,u,M_0,G',N_1,i_0:\mathbb N,
$$

if

$$
0\le \delta,\quad \delta\le 1,\quad 1\le r,\quad 1\le u,
$$

$$
(M_0+1)((6r+1)u)\le n,\quad i_0<n,
$$

then

$$
\mathrm{condProbAt}\left(n,\delta,i_0,\;T\mapsto \neg\mathrm{GoodOrbitIntervalTileCondition}(n,T,L_2,K,r,u,M_0,G',N_1)\right)
$$

is at most

$$
n\binom{L_2}{K}\delta^K
+
n(1-\mathrm{markedBound}(\delta,r,u))^{M_0}
+
n\,\mathrm{binUpper}(G',\delta,N_1-1).
$$

Here $\binom{L_2}{K}$ is cast to $\mathbb R$, the factors $n$ are natural numbers cast to $\mathbb R$, and $N_1-1$ is natural subtraction.

## D10. `Formalism.G0.MarkedRun`

This is a proposition with no explicit parameters. It states: for all finite sets $T$ of natural numbers and all $r,u,s:\mathbb N$, if $1\le u$ and $\mathrm{Marked}(T,r,u,s)$, then there exists a function

$$
f:\mathrm{Fin}(3r)\to\mathbb N
$$

such that:

1. $f$ is strictly monotone.
2. 

$$
T\cap \{s((6r+1)u),\,s((6r+1)u)+1,\,\dots,\,(s+1)((6r+1)u)-1\}
=
\{f(i)\mid i\in\mathrm{Fin}(3r)\}.
$$

Equivalently, the marked points in the block are exactly the values of $f$.
3. $f(i)$ is even for every $i\in\mathrm{Fin}(3r)$.
4. For every $i\in\mathrm{Fin}(3r)$ and every proof $h:i.\mathrm{val}+1<3r$,

$$
f(i)+u<f(\langle i.\mathrm{val}+1,h\rangle).
$$

5. For every $i\in\mathrm{Fin}(3r)$,

$$
s((6r+1)u)+u\le f(i)
\quad\text{and}\quad
f(i)+u<(s+1)((6r+1)u).
$$

## D11. `Formalism.G0.ManyOrbitsRefined`

This is a proposition with no explicit parameters. It states the following.

For all types $R$ and $X$ in `Type` (universe 0) with instances making $R$ a commutative ring, an integral domain, and a discrete valuation ring, and making $X$ an additive commutative group and an $R$-module, for all $V:\mathbb N$ and $\pi:R$, if $\pi$ is irreducible, then for all

$$
L:(\mathrm{Fin}(V)\to \mathrm{Slot})\to \mathrm{Submodule}_R(X),
$$

$$
y:\mathrm{Fin}(V)\to \mathrm{End}_R(X),
$$

$$
m,c_0,S,d:\mathbb N,
$$

$$
a,b,c,Sv:\mathrm{Fin}(V)\to\mathbb N,
$$

$$
\kappa:\mathrm{Fin}(V)\to\mathbb R,
$$

$$
G:\mathrm{Finset}(\mathrm{Fin}(V))\to \mathrm{Finset}(X),
$$

write

$$
M=L(\lambda v.\mathrm{base}).
$$

Assume:

1. $M$ is free as an $R$-module.
2. $M$ is finite as an $R$-module.
3. $\operatorname{finrank}_R(M)=d$.
4. $1\le m$.
5. $y_v y_w=y_w y_v$ for all $v,w\in\mathrm{Fin}(V)$.
6. For all $\sigma:\mathrm{Fin}(V)\to\mathrm{Slot}$ and $v$,

$$
L(\sigma[v\mapsto \mathrm{base}])\le L(\sigma[v\mapsto \mathrm{ball}]).
$$

7. For all $\sigma,v$,

$$
L(\sigma[v\mapsto \mathrm{dual}])\le L(\sigma[v\mapsto \mathrm{base}]).
$$

8. For all $\sigma,v$ and $x\in L(\sigma[v\mapsto \mathrm{ball}])$,

$$
\pi^{a(v)}x\in L(\sigma[v\mapsto \mathrm{base}]).
$$

9. For all $\sigma,v$ and $x\in L(\sigma[v\mapsto \mathrm{base}])$,

$$
\pi^{b(v)}x\in L(\sigma[v\mapsto \mathrm{dual}]).
$$

10. For all $\sigma,v$ and $x\in L(\sigma[v\mapsto \mathrm{ball}])$,

$$
\pi^{c(v)}x\in L(\sigma[v\mapsto \mathrm{dual}]).
$$

11. For all $\sigma,v$ and $x\in L(\sigma[v\mapsto \mathrm{ball}])$,

$$
y_v(x)\in L(\sigma[v\mapsto \mathrm{dual}]).
$$

12. For every finite set $B\subseteq\mathrm{Fin}(V)$ with $1\le |B|$:
    - the underlying set of $G(B)$ is contained in $L(\mathrm{vertexLabel}(B))$;
    - as real numbers,
    

$$
|G(B)|\le \left(\prod_{v\in B}\kappa_v\right)d;
$$

    - for every $x\in L(\mathrm{vertexLabel}(B))$,
    

$$
\pi^{c_0}x\in
    \left(\bigvee_{v\in B} y_v\bigl(L(\mathrm{vertexLabel}(B)[v\mapsto \mathrm{ball}])\bigr)\right)
    \vee
    \operatorname{span}_R(G(B)).
$$

    Here the join is the supremum of submodules, and the span is the $R$-linear span of the underlying set of $G(B)$.
13. $0\le \kappa_v$ for all $v$.
14. $a(v)+b(v)\le c(v)$ for all $v$.
15. $Sv(v)\le S$ for all $v$.
16. As real numbers,

$$
m\sum_{v}\kappa_v\le \frac12.
$$

Then the conclusion is the conjunction of the following three statements.

(A) For every $\beta:\mathbb N$, there exists a finite set $C$ of elements of $X$ such that:

- $C\subseteq M$;
- as real numbers,

$$
|C|\le d\,m^{\beta+1}\,e_{\beta+1}(\kappa),
$$

where $e_k(\kappa)$ denotes `Formalism.G0.esymmR κ k`;
- for every $x\in M$,

$$
\pi^{\tau+\beta S}x\in N+\operatorname{span}_R(C),
$$

where

$$
\tau=\sum_{v} m(c(v)+c_0)\in\mathbb N,
\qquad
N=\mathrm{prodIdealMap}(\pi,y,m,Sv,M).
$$

(B) The reference predicate `Formalism.G0.AllButLE` holds with arguments

$$
\pi,\quad M,\quad N,\quad 0,\quad \sum_{v} Sv(v).
$$

(C) There exists $\ell:\mathbb N$ such that the module length

$$
\operatorname{length}_R\!\left(
M \big/ \operatorname{comap}_{M\to X}\bigl(N\cap (\pi^\tau)M\bigr)
\right)
$$

is the finite extended natural $\ell$, and, as real numbers,

$$
\ell\le d\left(\tau+2S\left(m\sum_v\kappa_v\right)\right).
$$

Here $N$ and $\tau$ are as in (A), and $(\pi^\tau)M$ denotes the submodule generated by multiplying $M$ by the principal ideal $(\pi^\tau)$.
