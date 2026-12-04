---
module: "src/Formalism/CyclotomicNorms/StatementI.lean"
declarations: ["Formalism.CyclotomicNorms.Exc", "Formalism.CyclotomicNorms.BB", "Formalism.CyclotomicNorms.BBCount", "Formalism.CyclotomicNorms.RootsOfUnityCount", "Formalism.CyclotomicNorms.IdemHyp", "Formalism.CyclotomicNorms.IdempotentDrop", "Formalism.CyclotomicNorms.monicOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "01055511f73d324b7b3359096bd0621238303d3c215c8c9d8c1b3dfcdf5ea3c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 4, "verified": 7, "wrong": 3}
---

# Setting

The module is in the namespace `Formalism.CyclotomicNorms`. It opens `Finset` and `Polynomial`, and uses the scoped notation from `ComplexOrder`. It is contained in a `noncomputable section`, so all declarations below are noncomputable. There are no ambient variables or global assumptions: each declaration has its own binders. All explicitly named type parameters are in `Type` (universe 0): for example $G,\Omega$ in D6–D7, $G,k,V$ in D8, $O,K,A$ in D9–D12, and $K$ in D13–D14. In D14, `Classical` is opened locally to provide decidable instances for finite filters; this has no mathematical content. All declarations D1–D14 are definitions; there are no theorems or instances.

## D1. `Formalism.CyclotomicNorms.Exc`

This defines a predicate on three natural numbers $g,d,\ell$, all explicit. For $g,d,\ell\in\mathbb N$, the proposition $\mathrm{Exc}(g,d,\ell)$ says:

$$
\ell \text{ is prime}
\quad\text{and}\quad
g^d < \ell^{\,4\,v_\ell(g^d-1)},
$$

where $v_\ell(n)$ is `padicValNat ℓ n`, the exponent of $\ell$ in the natural number $n$.

## D2. `Formalism.CyclotomicNorms.BB`

For natural numbers $N,g$, both explicit, this defines a subset of $\mathbb N$:

$$
\mathrm{BB}(N,g)
=
\{g\}\cup
\{\ell\in\mathbb N : \exists d\in\mathbb N,\ 1\le d\le N \text{ and } \mathrm{Exc}(g,d,\ell)\}.
$$

Thus it contains $g$ together with all primes $\ell$ satisfying $\mathrm{Exc}(g,d,\ell)$ for some $d$ between $1$ and $N$.

## D3. `Formalism.CyclotomicNorms.BBCount`

This defines a proposition with no parameters. It states: for every natural $g$ with $2\le g$, both of the following hold.

1. For every natural $d$ with $1\le d$, the set

$$
\{\ell : \mathrm{Exc}(g,d,\ell)\}
$$

is finite and has `Set.ncard` at most $3$.

2. For every natural $N$, the set $\mathrm{BB}(N,g)$ is finite and has `Set.ncard` at most

$$
3N+1.
$$

## D4. `Formalism.CyclotomicNorms.RootsOfUnityCount`

This defines a proposition with no parameters. It states: for all natural numbers $\ell,w,d$, if $\ell$ is prime, $1\le w$, and $1\le d$, then both of the following hold.

1. If $\ell\ne 2$, then

$$
\#\{x\in \mathbb Z/\ell^w\mathbb Z : x^d=1\}
\le d\cdot \ell^{\,v_\ell(d)},
$$

where $v_\ell(d)=$ `padicValNat ℓ d`.

2. Always,

$$
\#\{x\in \mathbb Z/\ell^w\mathbb Z : x^d=1\}
\le 2d.
$$

Here the cardinalities are `Nat.card` of the corresponding subtype.

## D5. `Formalism.CyclotomicNorms.ChoiceCount`

This defines a proposition with no parameters. It states: for every real $Y$, natural $N$, and natural $g_1$, suppose

$$
2\le Y,\qquad 1\le N,\qquad Y\le g_1,\qquad (g_1:\mathbb R)\le 2Y,
$$

where $Y\le g_1$ is interpreted with $g_1$ coerced to $\mathbb R$. Then for every finite set $S\subseteq\mathbb N$, if every $g\in S$ satisfies

$$
Y\le g,\qquad (g:\mathbb R)\le 2Y,\qquad
\mathrm{BB}(N,g)\cap \mathrm{BB}(N,g_1)\ne\varnothing,
$$

then

$$
|S|
\le
(3N+1)\left(1+2N^2\left(Y^{3/4}+1\right)\right),
$$

where $|S|$ is the cardinality of the finite set $S$, viewed as a real number, and $Y^{3/4}$ is the real power with exponent $3/4$.

## D6. `Formalism.CyclotomicNorms.BlocksCycle`

This defines a proposition with no parameters. It states: let $G,\Omega$ be types in `Type`, with $G$ a group, $\Omega$ a finite type with decidable equality, and a multiplicative action of $G$ on $\Omega$. Let $B$ be a finite set of finite subsets of $\Omega$, let $m,p\in\mathbb N$, and let $g_0\in G$. Suppose:

1. every $b\in B$ has cardinal $m$;
2. distinct $b,b'\in B$ are disjoint;
3. every $x\in\Omega$ lies in some $b\in B$;
4. $B$ is invariant under the action: for every $g\in G$ and $b\in B$, the image $g\cdot b=\{g\cdot x:x\in b\}$ belongs to $B$;
5. $p$ is prime;
6. $|\Omega|<2p$;
7. the permutation of $\Omega$ induced by $g_0$ is a cycle;
8. the support of that permutation has cardinal $p$.

Then

$$
|B|=1 \quad\text{or}\quad |B|=|\Omega|.
$$

## D7. `Formalism.CyclotomicNorms.JordanTransitive`

This defines a proposition with no parameters. It states: let $G,\Omega$ be types in `Type`, with $G$ a group acting on the finite decidable type $\Omega$. Let $p\in\mathbb N$ and $g_0\in G$. Suppose:

1. the action of $G$ on $\Omega$ is pretransitive;
2. $p$ is prime;
3. $|\Omega|<2p$;
4. $p+3\le |\Omega|$;
5. the permutation of $\Omega$ induced by $g_0$ is a cycle;
6. the support of that permutation has cardinal $p$.

Then

$$
\text{alternatingGroup}(\Omega)
\le
\operatorname{range}(\rho)
\quad\text{and}\quad
G \text{ is not solvable},
$$

where $\rho:G\to \operatorname{Perm}(\Omega)$ is the permutation representation of the action, and $\text{alternatingGroup}(\Omega)$ is the alternating subgroup of $\operatorname{Perm}(\Omega)$.

## D8. `Formalism.CyclotomicNorms.Restriction`

This defines a proposition with no parameters. It states: let $G,k,V$ be types in `Type`, with $G$ a group, $k$ a field, $V$ an additive commutative group and a $k$-module. Let $\rho$ be a representation of $G$ on the $k$-vector space $V$. Let $N\in\mathbb N$, let $H\le G$ be a normal subgroup, let $I\le G$ be a subgroup, let $e$ be a $k$-basis of $V$ indexed by $\mathrm{Fin}\,N$, let

$$
\chi:\mathrm{Fin}\,N\to G\to k,
$$

let $\varphi\in G$, let $\pi$ be a permutation of $\mathrm{Fin}\,N$, and let $p\in\mathbb N$. Suppose:

1. $8\le N$;
2. the quotient $G/H$ is finite;
3. the quotient group $G/H$ is solvable;
4. $I\le H$;
5. $V$ is irreducible as a $k$-representation of $G$: every $k$-submodule $W$ stable under all $g\in G$ is either $0$ or $V$;
6. for all $i\in\mathrm{Fin}\,N$ and $y\in I$,

$$
\rho(y)(e_i)=\chi_i(y)e_i;
$$

7. for all distinct $i,j\in\mathrm{Fin}\,N$, there exists $y\in I$ with $\chi_i(y)\ne\chi_j(y)$;
8. for every $y\in G$,

$$
y\in I \iff \varphi y\varphi^{-1}\in I;
$$

9. for all $i\in\mathrm{Fin}\,N$ and $y\in I$,

$$
\chi_{\pi(i)}(y)=\chi_i(\varphi^{-1}y\varphi);
$$

10. $p$ is prime;
11. $|\mathrm{Fin}\,N|<2p$;
12. $p+3\le N$;
13. $p$ belongs to the cycle type of $\pi$.

Then every $k$-submodule $W\le V$ stable under all elements of $H$ is either $0$ or $V$.

## D9. `Formalism.CyclotomicNorms.IdemHyp`

The type parameters $O,K,A$ are implicit in the source. The parameters $e,c,M$ are explicit. Let $O$ be a commutative ring and a domain, let $K$ be a field, let $O$ be a $K$-algebra and let $K$ be a fraction ring of $O$. Let $A$ be an additive commutative group, a $K$-module, and an $O$-module, with the scalar tower $O\to K\to A$. Let $e:A\to A$ be a $K$-linear endomorphism, let $c\in O$, and let $M\le A$ be an $O$-submodule. The predicate $\mathrm{IdemHyp}(e,c,M)$ says:

$$
e\circ e=e,
\qquad
c\ne 0,
\qquad
\forall x\in M,\ c\cdot e(x)\in M.
$$

## D10. `Formalism.CyclotomicNorms.IdempotentLattice`

This defines a proposition with no parameters. It states: in the same context as D9, for every $K$-linear endomorphism $e:A\to A$, every $c\in O$, and every $O$-submodule $M\le A$, if $\mathrm{IdemHyp}(e,c,M)$ holds, then all three of the following hold.

1. For every $x\in M$,

$$
c\cdot e(x)\in M
\quad\text{and}\quad
c\cdot e(x)\in \operatorname{range}(e).
$$

2. For every $y\in M$, if $y\in\operatorname{range}(e)$, then there exists $x\in M$ with

$$
e(x)=y.
$$

3. For every $x\in M$, there exist $u,w\in M$ such that

$$
u\in\operatorname{range}(e),
\qquad
w\in\operatorname{range}(\mathrm{id}-e),
\qquad
c\cdot x=u+w.
$$

Here $\mathrm{id}$ is the identity $K$-linear endomorphism of $A$.

## D11. `Formalism.CyclotomicNorms.IdempotentDrop`

This defines a proposition with no parameters. It states: in the same context as D9, let $e,f,Z:A\to A$ be $K$-linear endomorphisms, let $c\in O$, and let $M\le A$ be an $O$-submodule. Suppose:

1. $\mathrm{IdemHyp}(e,c,M)$ holds;
2. $f\circ e=e\circ f$;
3. for every $x\in M$, $f(x)\in M$;
4. $Z\circ Z=Z$;
5. $Z\circ e=e\circ Z$;
6. $Z\circ f=f\circ Z$;
7. for every $x\in M$,

$$
f(Z(x))\in M
\quad\text{and}\quad
f(Z(x))\in\operatorname{range}(Z).
$$

Then for every $x\in M$,

$$
c\cdot f(e(Z(x)))\in M
\quad\text{and}\quad
c\cdot f(e(Z(x)))\in\operatorname{range}(e\circ Z).
$$

## D12. `Formalism.CyclotomicNorms.Discard`

This defines a proposition with no parameters. It states: for every $n\in\mathbb N$, every complex $n\times n$ matrices $Q$ and $\Pi$, and every real numbers $\delta,D_\ast,\eta$, suppose:

1. $Q$ is positive semidefinite;
2. $\Pi$ is Hermitian;
3. $\Pi^2=\Pi$;
4. $0\le \delta$;
5. $0<D_\ast$;
6. $\operatorname{rank}(\Pi)\le \delta D_\ast$, with the rank viewed as a real number;
7. $0\le \eta$;
8. $\eta\le 1$;
9. writing $\Re\operatorname{tr}$ for the real part of the trace,

$$
\Re\operatorname{tr}(Q^2)
\le
(1+\eta)\frac{(\Re\operatorname{tr}Q)^2}{D_\ast}.
$$

Then all three of the following hold:

$$
\Re\operatorname{tr}(\Pi Q)
\le
\sqrt{2\delta}\,\Re\operatorname{tr}(Q),
$$

$$
\Re\operatorname{tr}\bigl(B^2\bigr)
\le
\Re\operatorname{tr}(Q^2),
\qquad
B=(1-\Pi)Q(1-\Pi),
$$

and

$$
\left(1-\sqrt{2\delta}\right)\Re\operatorname{tr}(Q)
\le
\Re\operatorname{tr}(B).
$$

Here $1-\Pi$ means the identity matrix minus $\Pi$.

## D13. `Formalism.CyclotomicNorms.monicOf`

The type parameter $K$ and the natural number $N$ are implicit; the function $a$ is explicit. For a field $K$, a natural $N$, and a function $a:\mathrm{Fin}\,N\to K$, this defines the polynomial

$$
\mathrm{monicOf}(a)
=
X^N+\sum_{i\in \mathrm{Fin}\,N} a_i X^i
\in K[X],
$$

where $a_i=a(i)$. Thus it is the monic polynomial of degree $N$ with lower coefficients $a_0,\dots,a_{N-1}$ and leading coefficient $1$.

## D14. `Formalism.CyclotomicNorms.SquarefreeShare`

This defines a proposition with no parameters. It states: for every finite field $K$ (as a type in `Type`) and every natural $N$, let

$$
S_{\mathrm{good}}
=
\{a:\mathrm{Fin}\,N\to K
\mid
\operatorname{coeff}_0(\mathrm{monicOf}(a))\ne 0\},
$$

and

$$
S_{\mathrm{bad}}
=
\{a:\mathrm{Fin}\,N\to K
\mid
\operatorname{coeff}_0(\mathrm{monicOf}(a))\ne 0
\text{ and }
\mathrm{monicOf}(a)\text{ is not squarefree}
\}.
$$

Then, as an inequality of real numbers,

$$
|S_{\mathrm{bad}}|\cdot |K|
\le
2\,|S_{\mathrm{good}}|.
$$

Here $|S|$ denotes the cardinality of the finite set $S$, and $|K|$ is the number of elements of $K$, both coerced to $\mathbb R$.
