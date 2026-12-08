---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/OrbitSg.lean"
declarations: ["Formalism.FrobeniusOrbits.OrbitSg.orderOf_negOne", "Formalism.FrobeniusOrbits.OrbitSg.orderOf_oneNeg", "Formalism.FrobeniusOrbits.OrbitSg.emb", "Formalism.FrobeniusOrbits.OrbitSg.sg_fst_ne_one", "Formalism.FrobeniusOrbits.OrbitSg.emb_injective", "Formalism.FrobeniusOrbits.hostOrbitCountSg"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fabe7ac7c2d9fddf0f3f68412d7f87ffc0ad45cb83d2a76e62448d977c7d721d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is written inside a `noncomputable section`, in the namespace `Formalism.FrobeniusOrbits`. Declarations D1–D5 are in the nested namespace `Formalism.FrobeniusOrbits.OrbitSg`; after that namespace is closed, it is opened, so D6 refers to those names unqualified. No ambient variables are declared. All types occurring here, namely `ℤˣ`, `G0`, `HGrp e`, `GG e`, and `ℤˣ × HGrp e`, lie in `Type` (Lean’s `Type 0`); no universe parameters occur. Here `G0 = ℤˣ × ℤˣ`, `GG e = G0 × HGrp e`, and `sg e` is the previously defined element `((-1,1),1)` of `GG e`. The module uses earlier declarations `Psi`, `placeOf`, `HostOrbitCountSg`, and `hostOrbitsPlaces` from the same namespace. The definition D3 is in the noncomputable section.

## D1. `Formalism.FrobeniusOrbits.OrbitSg.orderOf_negOne`

The theorem has no parameters. It states that the order of the element `-1` in the unit group `ℤˣ` is `2`:

$$
\operatorname{orderOf}(-1:\mathbb Z^\times)=2.
$$

The proof supplies the fact that `2` is prime (`Nat.prime_two`) and applies `orderOf_eq_prime`. The required nonidentity and square-one conditions for `-1` are discharged by decision.

## D2. `Formalism.FrobeniusOrbits.OrbitSg.orderOf_oneNeg`

The theorem has no parameters. It states that the order of the element

$$
((1,-1):G0)=((1,-1):\mathbb Z^\times\times\mathbb Z^\times)
$$

is `2`:

$$
\operatorname{orderOf}((1,-1):G0)=2.
$$

The proof is the same pattern as D1: it supplies the fact that `2` is prime and applies `orderOf_eq_prime`, with the nonidentity and square-one conditions checked by decision.

## D3. `Formalism.FrobeniusOrbits.OrbitSg.emb`

This is a noncomputable definition. It has an implicit parameter `e : ℕ`, an explicit parameter `τ : GG e`, and an explicit parameter `x : ℤˣ × HGrp e`. It returns an element of `GG e`.

Write

$$
\tau=(a,b)\in G0\times HGrp(e)=GG(e),
$$

where $a\in G0$ and $b\in HGrp(e)$, and write

$$
x=(s,t)\in \mathbb Z^\times\times HGrp(e).
$$

Then

$$
\operatorname{emb}(\tau)(x)
=
\left(
\bigl(\text{if }s=1\text{ then }1_{G0}\text{ else }(-1,1)\bigr)\cdot a,\;
t\cdot b
\right).
$$

The first multiplication is in `G0`, and the second multiplication is in `HGrp e`. The “else” value $(-1,1)$ is the first component of `sg e`.

## D4. `Formalism.FrobeniusOrbits.OrbitSg.sg_fst_ne_one`

For an explicit parameter `e : ℕ`, the theorem states

$$
(sg(e)).1\ne 1
$$

in `G0`. Since `sg e = ((-1,1),1)`, this says $(-1,1)\ne (1,1)$ in `ℤˣ × ℤˣ`. The proof unfolds `sg` and uses decidable equality.

## D5. `Formalism.FrobeniusOrbits.OrbitSg.emb_injective`

For an implicit parameter `e : ℕ` and an explicit parameter `τ : GG e`, the theorem states that the map

$$
x\mapsto \operatorname{emb}(\tau)(x)
$$

from `ℤˣ × HGrp e` to `GG e` is injective.

The proof takes two points $(s,t)$ and $(s',t')$ with equal images. Equality of the second coordinates gives $t\cdot\tau.2=t'\cdot\tau.2$, hence $t=t'$ by cancellation. Equality of the first coordinates, after cancelling the common right factor $\tau.1$, gives equality of

$$
\text{if }s=1\text{ then }1\text{ else }(sg(e)).1
$$

and the corresponding expression for $s'$. Every unit of $\mathbb Z$ is either $1$ or $-1$. If $s$ and $s'$ are both $1$ or both $-1$, then $s=s'$. In the mixed cases, the equality would force $(sg(e)).1=1$, contradicting D4. Hence $s=s'$, and together with $t=t'$ this proves injectivity.

## D6. `Formalism.FrobeniusOrbits.hostOrbitCountSg`

The theorem has no parameters and proves the proposition `Formalism.FrobeniusOrbits.HostOrbitCountSg`. Spelled out, this says: for every natural number `e`, every $\varphi\in GG(e)$ with

$$
\varphi.1=(1,-1)\in G0,
$$

and every $\tau\in\Psi(e)$,

$$
\operatorname{orderOf}(\varphi)
=
\operatorname{Nat.lcm}\bigl(2,\operatorname{orderOf}(\varphi.2)\bigr),
$$

and the natural cardinality of the set

$$
\{\operatorname{placeOf}(\varphi^i\cdot\tau)\mid i\in\mathbb N\}
$$

is $\operatorname{orderOf}(\varphi)$.

The proof fixes $e,\varphi,\tau$, assumes $\varphi.1=(1,-1)$ and $\tau\in\Psi(e)$, and proceeds as follows. First, using `Prod.orderOf`, the hypothesis $\varphi.1=(1,-1)$, and D2, it computes

$$
\operatorname{orderOf}(\varphi)
=
\operatorname{lcm}\bigl(\operatorname{orderOf}(\varphi.1),\operatorname{orderOf}(\varphi.2)\bigr)
=
\operatorname{lcm}\bigl(2,\operatorname{orderOf}(\varphi.2)\bigr).
$$

This gives the first conjunct.

For the cardinality statement, it applies the earlier theorem `Formalism.FrobeniusOrbits.hostOrbitsPlaces` with the right disjunct $\varphi.1=(1,-1)$. This gives, for every $i$, both coordinates of $\operatorname{placeOf}(\varphi^i\cdot\tau)$. Let

$$
x=(-1,\varphi.2)\in \mathbb Z^\times\times HGrp(e).
$$

Then

$$
x^i=((-1)^i,\varphi.2^i).
$$

Using the definition D3 of `emb`, and the fact that $(-1)^i=1$ exactly when $i$ is even, the proof shows

$$
\operatorname{placeOf}(\varphi^i\cdot\tau)
=
\operatorname{emb}(\tau)(x^i)
$$

for every $i$. Hence the sequence $i\mapsto\operatorname{placeOf}(\varphi^i\cdot\tau)$ is the composition of `emb τ` with the power sequence $i\mapsto x^i$.

Therefore its range is the image under `emb τ` of the set of powers of $x$. By D5, `emb τ` is injective, so the natural cardinality of this range equals the natural cardinality of the set of powers of $x$. The set of powers of $x$ is the underlying set of the submonoid generated by $x$, and `Nat.card_submonoidPowers` identifies its cardinality with $\operatorname{orderOf}(x)$. Finally, using `Prod.orderOf` and D1,

$$
\operatorname{orderOf}(x)
=
\operatorname{lcm}\bigl(\operatorname{orderOf}(-1),\operatorname{orderOf}(\varphi.2)\bigr)
=
\operatorname{lcm}\bigl(2,\operatorname{orderOf}(\varphi.2)\bigr),
$$

which equals $\operatorname{orderOf}(\varphi)$ by the first conjunct. Thus the cardinality is $\operatorname{orderOf}(\varphi)$, completing the proof of `HostOrbitCountSg`.
