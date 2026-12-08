---
module: "src/Formalism/SuccessiveMinima/DefsMink.lean"
declarations: ["Formalism.FN.latJ", "Formalism.FN.boxJ", "Formalism.FN.Gj", "Formalism.FN.GjTop", "Formalism.FN.GjLevel"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8052c351a0a160e8a9b9fc1a922a54930fef102bad84a2c3375961dff4dcea2d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 4, "verified": 5, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.FN`. It opens the namespaces `MeasureTheory`, `Module`, `Metric`, and `Set`, and uses scoped notation from `Pointwise` and `ENNReal`.

In the account below:

- `volume` means the ambient volume measure on the relevant coordinate space $\mathbb R^n$, identified with functions $\mathrm{Fin}(n)\to\mathbb R$.
- $\mathbb R_{\ge0}^{\infty}$ denotes the extended nonnegative reals. The notation “conversion of a real $x$ to $\mathbb R_{\ge0}^{\infty}$” refers to the usual coercion of a real number into this type.
- Set addition is Minkowski sum, and scalar multiplication of a set by a real number is pointwise.
- For $n:\mathbb N$, $\mathrm{Fin}(n)$ is the finite index set $\{0,\dots,n-1\}$. If $i:\mathrm{Fin}(n)$, then $i_{\mathbb N}$ denotes its underlying natural number.
- There are no global variables or assumptions; every parameter is introduced in its declaration.
- All declarations are definitions. The declarations D4–D9 define propositions, not theorems. There are no instances.
- In D8 and D9 the type $E$ lies in `Type` (Type 0), not in an arbitrary universe. All other types appearing are concrete: $\mathbb N$, $\mathbb Z$, $\mathbb R$, $\mathbb R_{\ge0}^{\infty}$, $\mathrm{Fin}(n)$, and function spaces.

## D1. `Formalism.FN.latJ`

This is a definition with explicit parameters $n:\mathbb N$ and $j:\mathbb N$. It defines a subset of the function space $\mathrm{Fin}(n)\to\mathbb R$, consisting of all functions $k$ such that:

1. for every $i:\mathrm{Fin}(n)$, the value $k(i)$ is an integer, i.e. there exists $m:\mathbb Z$ with $k(i)=m$;
2. for every $i:\mathrm{Fin}(n)$, if $j\le i_{\mathbb N}$, then $k(i)=0$.

Thus `latJ(n,j)` is the set of integer vectors whose coordinates with index at least $j$ vanish.

## D2. `Formalism.FN.boxJ`

This is a definition with explicit parameters $n:\mathbb N$ and $j:\mathbb N$. It defines a subset of $\mathrm{Fin}(n)\to\mathbb R$, consisting of all functions $u$ such that for every $i:\mathrm{Fin}(n)$, if $i_{\mathbb N}<j$, then

$$
0\le u(i) \quad\text{and}\quad u(i)<1.
$$

Coordinates with index at least $j$ are unrestricted. If $j>n$, all coordinates are restricted to the half-open interval $[0,1)$. If $j=0$, there is no restriction.

## D3. `Formalism.FN.Gj`

This is a definition with explicit parameters $n:\mathbb N$, $j:\mathbb N$, and $A$, where $A$ is a subset of $\mathrm{Fin}(n)\to\mathbb R$. It returns an element of $\mathbb R_{\ge0}^{\infty}$, namely

$$
\operatorname{volume}\bigl(\operatorname{boxJ}(n,j)\cap (A+\operatorname{latJ}(n,j))\bigr),
$$

where $A+\operatorname{latJ}(n,j)$ is the Minkowski sum of $A$ and $\operatorname{latJ}(n,j)$.

## D4. `Formalism.FN.GjTop`

This proposition has no explicit parameters. It asserts that for every natural number $n$ and every subset $A\subseteq \mathrm{Fin}(n)\to\mathbb R$,

$$
\operatorname{Gj}(n,n,A)\le 1,
$$

where the inequality is in $\mathbb R_{\ge0}^{\infty}$.

## D5. `Formalism.FN.GjLevel`

This proposition has no explicit parameters. It asserts that for all natural numbers $n,j$ and every subset $A\subseteq \mathrm{Fin}(n)\to\mathbb R$, if

1. $j<n$;
2. $A$ is open;
3. for all $x,y\in A$, if every coordinate difference $x(i)-y(i)$ is an integer, then for every $i:\mathrm{Fin}(n)$ with $j\le i_{\mathbb N}$, one has $x(i)=y(i)$,

then

$$
\operatorname{Gj}(n,j,A)\le \operatorname{Gj}(n,j+1,A)
$$

in $\mathbb R_{\ge0}^{\infty}$.

## D6. `Formalism.FN.GjScale`

This proposition has no explicit parameters. It asserts that for all natural numbers $n,j$, every subset $C\subseteq \mathrm{Fin}(n)\to\mathbb R$, and all real numbers $t,t'$, if

1. $j\le n$;
2. $C$ is open;
3. $C$ is convex over $\mathbb R$;
4. $C$ is symmetric under negation: for every $x\in C$, one has $-x\in C$;
5. $C$ is bounded;
6. $0<t$;
7. $t\le t'$,

then

$$
\operatorname{toENN}\left(\left(\frac{t'}{t}\right)^{n-j}\right)
\cdot \operatorname{Gj}(n,j,t\cdot C)
\le
\operatorname{Gj}(n,j,t'\cdot C),
$$

where the product and inequality are in $\mathbb R_{\ge0}^{\infty}$, the exponent $n-j$ is a natural number, and $t\cdot C$, $t'\cdot C$ are scalar multiples of the set $C$.

## D7. `Formalism.FN.MinkCore`

This proposition has no explicit parameters. It asserts that for every natural number $n$, every subset $C\subseteq \mathrm{Fin}(n)\to\mathbb R$, and every function $\lambda:\mathrm{Fin}(n)\to\mathbb R$, if

1. $C$ is open;
2. $C$ is convex over $\mathbb R$;
3. $C$ is symmetric under negation: for every $x\in C$, one has $-x\in C$;
4. $C$ is bounded;
5. $\lambda(i)>0$ for every $i:\mathrm{Fin}(n)$;
6. $\lambda$ is monotone with respect to the order on $\mathrm{Fin}(n)$ and the usual order on $\mathbb R$;
7. for every $j:\mathrm{Fin}(n)$, for all $x,y\in \lambda(j)\cdot C$, if every coordinate difference $x(i)-y(i)$ is an integer, then for every $i:\mathrm{Fin}(n)$ with $j\le i$, one has $x(i)=y(i)$,

then

$$
\bigl(\operatorname{volume}(C)\bigr)_{\mathrm{toReal}}
\cdot
\prod_{i:\mathrm{Fin}(n)}\lambda(i)
\le 1.
$$

Here the volume of $C$ is first taken in $\mathbb R_{\ge0}^{\infty}$ and then converted to a real number. The product is over all indices $i:\mathrm{Fin}(n)$; when $n=0$, it is the empty product, equal to $1$.

## D8. `Formalism.FN.SuccMinFacts`

This proposition has no explicit parameters. It asserts the following universally quantified statement.

Let $E$ be a type in `Type` (Type 0), equipped with a normed additive commutative group structure, a real normed vector space structure, and finite-dimensionality over $\mathbb R$. Let $L$ be a $\mathbb Z$-submodule of $E$, with the discrete topology on $L$ and with the property named `IsZLattice` for the real field and $L$. Let $K\subseteq E$.

Assume:

1. $K$ is compact;
2. $K$ is convex over $\mathbb R$;
3. $K$ is symmetric under negation: for every $x\in K$, one has $-x\in K$;
4. $0$ belongs to the interior of $K$.

Then there exists a function

$$
v:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)\to E
$$

such that all of the following hold:

1. $v$ is linearly independent over $\mathbb R$;
2. $v(i)\in L$ for every $i:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$;
3. $v(i)\in s_i\cdot K$ for every $i$, where
   

$$
s_i=\operatorname{succMin}\bigl(L,K,i_{\mathbb N}+1\bigr)
$$

   using the reference definition `Formalism.FN.succMin`;
4. $0<s_i$ for every $i$;
5. the function $i\mapsto s_i$ on $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$ is monotone;
6. for every $i:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$ and every $u\in E$, if
   

$$
u\in L
   \quad\text{and}\quad
   u\in s_i\cdot \operatorname{interior}(K),
$$

   then
   

$$
u\in \operatorname{span}_{\mathbb R}\{v(k)\mid k:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E),\ k<i\}.
$$

   The span is the real span in $E$, and $k<i$ is taken in the order on $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$.

## D9. `Formalism.FN.AdaptedBasis`

This proposition has no explicit parameters. It asserts the following universally quantified statement.

Let $E$ be a type in `Type` (Type 0), equipped with a normed additive commutative group structure, a real normed vector space structure, and finite-dimensionality over $\mathbb R$. Let $L$ be a $\mathbb Z$-submodule of $E$, with the discrete topology on $L$ and with the property named `IsZLattice` for the real field and $L$. Let

$$
v:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)\to E.
$$

Assume:

1. $v$ is linearly independent over $\mathbb R$;
2. $v(i)\in L$ for every $i:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$.

Then there exists a $\mathbb Z$-basis

$$
b:\operatorname{Basis}\bigl(\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E),\mathbb Z,L\bigr)
$$

of $L$, indexed by $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$, such that for every $j:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E)$,

$$
\operatorname{span}_{\mathbb R}\{b(i)\mid i:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E),\ i\le j\}
=
\operatorname{span}_{\mathbb R}\{v(i)\mid i:\mathrm{Fin}(\operatorname{finrank}_{\mathbb R}E),\ i\le j\}.
$$

Here each $b(i)$ is an element of $L$ and is coerced to an element of $E$, and both spans are real submodules of $E$.
