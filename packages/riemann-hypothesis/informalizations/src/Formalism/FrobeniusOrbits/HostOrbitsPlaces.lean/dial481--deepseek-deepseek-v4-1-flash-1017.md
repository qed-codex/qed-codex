---
module: "src/Formalism/FrobeniusOrbits/HostOrbitsPlaces.lean"
declarations: ["Formalism.FrobeniusOrbits.HostOrbits", "Formalism.FrobeniusOrbits.placeOf", "Formalism.FrobeniusOrbits.HostFiniteOrder"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d07c96819b0038324736c63143f3cf03af503f901cd1e957ad5ab6130deb3a37", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 2, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.FrobeniusOrbits`, inside a noncomputable section. It opens `NumberField`, `IntermediateField`, and `Formalism.TwoAdicCyclotomicDecomposition`. There are no ambient variables or global hypotheses. For a natural number $e$, `GG e` is a product type; an element will be written as a pair $(x,y)$, where $x \in G0$ and $y \in HGrp e$. For $x \in G0 = \mathbb Z^\times \times \mathbb Z^\times$, write $x=(x_1,x_2)$. The subgroup `Psi e` of `GG e` is used throughout. All declarations are definitions, and all except `placeOf` define propositions. The only explicit universe restriction occurs in D5: the field type $L$ there is a type in `Type`, not in an arbitrary universe.

## D1. `Formalism.FrobeniusOrbits.HostOrbits`

`HostOrbits` is a proposition. It asserts that for every natural number $e$ and every $\varphi \in GG e$, if the first component $x$ of $\varphi=(x,y)$ satisfies

$$
x=c_0 \quad\text{or}\quad x=((1: \mathbb Z^\times),(-1: \mathbb Z^\times)),
$$

then both of the following hold:

1. For every $\tau \in \Psi e$ and every natural number $i$,

$$
\varphi^i \tau \in \Psi e \quad\Longleftrightarrow\quad i \text{ is even}.
$$

Here powers and multiplication are taken in the group `GG e`.

2. If $x=c_0$ and $y\neq 1$ in `HGrp e`, then the order of $y$ is even and the order of $\varphi$ in `GG e` equals the order of $y$ in `HGrp e`:

$$
\operatorname{Even}(\operatorname{orderOf}(y))
\quad\text{and}\quad
\operatorname{orderOf}(\varphi)=\operatorname{orderOf}(y).
$$

There are no parameters.

## D2. `Formalism.FrobeniusOrbits.placeOf`

For each natural number $e$, which is an implicit parameter, and each explicit element $g=(x,y)\in GG e$, with $x=(x_1,x_2)\in G0$, the definition produces an element `placeOf g` of `GG e` as follows:

$$
\operatorname{placeOf}(g)=
\begin{cases}
g, & \text{if } x_2=1,\\
c_c(e)\cdot g, & \text{otherwise}.
\end{cases}
$$

The comparison $x_2=1$ is in $\mathbb Z^\times$, and multiplication by $c_c(e)$ is in `GG e`.

## D3. `Formalism.FrobeniusOrbits.HostOrbitsPlaces`

`HostOrbitsPlaces` is a proposition. It asserts that for every natural number $e$, every $\varphi=(x,y)\in GG e$, and every $\tau=(u,v)\in \Psi e$, if

$$
x=c_0 \quad\text{or}\quad x=((1: \mathbb Z^\times),(-1: \mathbb Z^\times)),
$$

then for every natural number $i$, writing

$$
h=\operatorname{placeOf}(\varphi^i \tau)=(h_1,h_2)\in GG e,
$$

the following three statements hold:

1. The `HGrp e`-component satisfies

$$
h_2=y^i v.
$$

2. If $x=c_0$, then the `G0`-component satisfies

$$
h_1=u.
$$

3. If $x=((1: \mathbb Z^\times),(-1: \mathbb Z^\times))$, then

$$
h_1=
\begin{cases}
1\cdot u, & \text{if } i \text{ is even},\\
(\operatorname{sg}(e))_1\cdot u, & \text{if } i \text{ is odd},
\end{cases}
$$

where $1$ is the identity of $G0$, the multiplication is in $G0$, and $(\operatorname{sg}(e))_1$ is the first component of `sg e`.

There are no parameters.

## D4. `Formalism.FrobeniusOrbits.HostOrbitCount`

`HostOrbitCount` is a proposition. It asserts that for every natural number $e$, every $\varphi=(x,y)\in GG e$ with $x=c_0$, and every $\tau\in \Psi e$, the natural-number cardinality of the image set

$$
\{\operatorname{placeOf}(\varphi^i \tau) \mid i\in \mathbb N\}
$$

is equal to the order of $y$ in `HGrp e`:

$$
\operatorname{ncard}\bigl(\{\operatorname{placeOf}(\varphi^i \tau)\mid i\in\mathbb N\}\bigr)
=
\operatorname{orderOf}(y).
$$

There are no parameters.

## D5. `Formalism.FrobeniusOrbits.HostFiniteOrder`

`HostFiniteOrder` is a proposition. It asserts the following, for all natural numbers $e,q,d$:

Assume `HypOdd q d`. Let $L$ be a type in `Type` equipped with `Field L` and `NumberField L` instances. Let $\zeta,a,b\in L$. Assume `IsLayer (e+2) q d ζ a b`. Then for all natural numbers $k,g$, if $g$ is prime, then for every $k\times k$ matrix $M$ over the field `hostE ζ a b`, if

$$
M^g=1 \quad\text{and}\quad M\neq 1,
$$

then

$$
g-1 \le 2^{e+2} k.
$$

Here $M^g=1$ is equality in the matrix ring, $M\neq 1$ means $M$ is not the identity matrix, and $g-1$ is natural-number subtraction. There are no parameters.
