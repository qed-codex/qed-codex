---
module: "src/Formalism/HermitianLattices/DefsCS.lean"
declarations: ["Formalism.HermitianLatticesTheory.FinIntermediate", "Formalism.HermitianLatticesTheory.IsomOfTrace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7d97832985df85078b7f5bc291b7253830f2ecb7ad6ddfca1af713cdf5b6a5d1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 4, "verified": 2, "wrong": 1}
---

# Setting

The module is a noncomputable section. It opens the `Module` namespace and places all declarations in the namespace `Formalism.HermitianLatticesTheory`. No ambient variables are declared once for all; every quantified variable is local to its declaration. No local notation is introduced. The module contains only definitions, no theorems or instances.

The first definition is universe-polymorphic: its types `V`, `W`, and `R` lie in arbitrary universes (`Type*`). In the remaining definitions, all quantified types `K`, `V`, and `W` lie specifically in `Type` (that is, `Type 0`), not in arbitrary universes. We write $O_K$ for `NumberField.RingOfIntegers K`, and $h(x,y)$ for the value of a map $h : V \to_{\star K} (V \to_K K)$ on $x,y$. The property `h.IsSymm` is the symmetry assumption on such an $h$. The notation `genus h L`, `isom h`, and `zmap` refers to the corresponding declarations in the reference material or in D1 below.

---

## D1. `Formalism.HermitianLatticesTheory.zmap`

This defines a function taking an additive homomorphism and a submodule and producing an integer submodule.

Parameters and assumptions, in order:

- implicit types `V`, `W`, and `R`, each in an arbitrary universe;
- implicit assumptions `[AddCommGroup V]`, `[AddCommGroup W]`, `[Ring R]`, and `[Module R V]`;
- explicit parameter `ι : V →+ W`, an additive homomorphism;
- explicit parameter `M : Submodule R V`, an $R$-submodule of $V$.

The output is a $\mathbb Z$-submodule of `W`.

Definition: view `M` as an additive subgroup of $V$, map this additive subgroup through `ι`, and regard the resulting additive subgroup of $W$ as a $\mathbb Z$-submodule of $W$. No $R$-module structure on $W$ and no $R$-linearity of `ι` are assumed.

---

## D2. `Formalism.HermitianLatticesTheory.TraceReal`

This is a proposition with no explicit parameters at the declaration level. It asserts the following.

For every pair of types `K` and `V` in `Type`, with assumptions, in order,

- `[Field K]`,
- `[NumberField K]`,
- `[StarRing K]`,
- `[AddCommGroup V]`,
- `[Module K V]`,
- `[FiniteDimensional K V]`,
- `[Module O_K V]`,
- `[IsScalarTower O_K K V]`,

and for every star-linear map

$$
h : V \to_{\star K} (V \to_K K),
$$

if `h.IsSymm` holds and if for every nonzero $x \in V$,

$$
0 < \operatorname{tr}_{\mathbb Q}^K(h(x,x)),
$$

then there exist a natural number $N$ and an additive homomorphism

$$
\iota : V \to \mathbb R^N,
$$

where $\mathbb R^N$ is `EuclideanSpace ℝ (Fin N)`, such that all three of the following hold:

1. For all $x,y \in V$,

$$
\langle \iota(x), \iota(y)\rangle_{\mathbb R}
=
\mathbb R\!\left(\operatorname{tr}_{\mathbb Q}^K(h(x,y))\right).
$$

2. For every $a \in K$, there exists a real number $C$ such that for every $x \in V$,

$$
\|\iota(a\cdot x)\| \le C\,\|\iota(x)\|.
$$

3. For every $O_K$-submodule $M \subseteq V$, if $M$ is a $K$-lattice (`Submodule.IsLattice K M`), then there exists a discrete topology on `zmap ι M` such that `zmap ι M` is an $\mathbb R$-Z-lattice (`IsZLattice ℝ (zmap ι M)`).

---

## D3. `Formalism.HermitianLatticesTheory.GenusCovol`

This is a proposition with no explicit parameters at the declaration level. It asserts the following.

For every pair of types `K` and `V` in `Type`, with assumptions, in order,

- `[Field K]`,
- `[NumberField K]`,
- `[StarRing K]`,
- `[AddCommGroup V]`,
- `[Module K V]`,
- `[FiniteDimensional K V]`,
- `[Module O_K V]`,
- `[IsScalarTower O_K K V]`,

and for every star-linear map

$$
h : V \to_{\star K} (V \to_K K),
$$

if `h.IsSymm` holds and if for every nonzero $x \in V$,

$$
0 < \operatorname{tr}_{\mathbb Q}^K(h(x,x)),
$$

then for every natural number $N$, every additive homomorphism

$$
\iota : V \to \mathbb R^N,
$$

satisfying

$$
\langle \iota(x), \iota(y)\rangle_{\mathbb R}
=
\mathbb R\!\left(\operatorname{tr}_{\mathbb Q}^K(h(x,y))\right)
$$

for all $x,y \in V$, and for every pair of $O_K$-submodules $L,M \subseteq V$, if $L$ is a $K$-lattice and $M$ belongs to `genus h L`, then, given discrete-topology and $\mathbb R$-Z-lattice structures on both `zmap ι L` and `zmap ι M`, the covolumes satisfy

$$
\operatorname{covol}(\operatorname{zmap}(\iota,M))
=
\operatorname{covol}(\operatorname{zmap}(\iota,L)).
$$

The discrete-topology and Z-lattice assumptions occur in the order: `[DiscreteTopology (zmap ι L)]`, `[IsZLattice ℝ (zmap ι L)]`, `[DiscreteTopology (zmap ι M)]`, `[IsZLattice ℝ (zmap ι M)]`.

---

## D4. `Formalism.HermitianLatticesTheory.ShortVectors`

This is a proposition with no explicit parameters at the declaration level. It asserts the following.

For every natural number $N$ and every pair of real numbers $c,C$, if $0<c$, then there exists a real number $B$ such that for every $\mathbb Z$-submodule

$$
\Lambda \subseteq \mathbb R^N,
$$

with a discrete topology and with an $\mathbb R$-Z-lattice structure (`IsZLattice ℝ Λ`), if every nonzero element $v \in \Lambda$ satisfies

$$
c \le \|v\|,
$$

and if

$$
\operatorname{covol}(\Lambda) \le C,
$$

then there exists a family

$$
v : \mathrm{Fin}(N) \to \mathbb R^N
$$

such that:

1. for every $i$, $v_i \in \Lambda$;
2. the family $v$ is linearly independent over $\mathbb R$;
3. for every $i$, $\|v_i\| \le B$.

Thus the conclusion gives $N$ linearly independent vectors in $\Lambda$, all of norm at most $B$.

---

## D5. `Formalism.HermitianLatticesTheory.GenusScale`

This is a proposition with no explicit parameters at the declaration level. It asserts the following.

For every pair of types `K` and `V` in `Type`, with assumptions, in order,

- `[Field K]`,
- `[NumberField K]`,
- `[StarRing K]`,
- `[AddCommGroup V]`,
- `[Module K V]`,
- `[FiniteDimensional K V]`,
- `[Module O_K V]`,
- `[IsScalarTower O_K K V]`,

and for every star-linear map

$$
h : V \to_{\star K} (V \to_K K),
$$

if `h.IsSymm` holds, then for every $O_K$-submodule $L \subseteq V$, if $L$ is a $K$-lattice, there exists a natural number $d$ such that:

1. $0<d$;
2. for every $M \in \text{genus}(h,L)$, for every $x \in M$, and for every $y \in M$,

$$
(d:K)\, h(x,y) \in (1 : \operatorname{Submodule}_{O_K}(K)).
$$

Here $(1 : \operatorname{Submodule}_{O_K}(K))$ is the $O_K$-submodule of $K$ generated by the element $1$, equivalently the image of $O_K$ in $K$ under the algebra map. Thus the condition says that the scaled values $d\,h(x,y)$ lie in $O_K$ inside $K$. There is no positivity assumption on $h$ in this declaration.

---

## D6. `Formalism.HermitianLatticesTheory.FinIntermediate`

This is a proposition with no explicit parameters at the declaration level. It asserts the following.

For every type `W` in `Type`, with `[AddCommGroup W]`, and for every pair of additive subgroups $P,Q \le W$, if

1. $P \le Q$, and
2. the quotient $Q / P$ is finite, where $P$ is regarded as a subgroup of $Q$ via the inclusion (`P.addSubgroupOf Q`),

then the set

$$
\{\, M \le W \mid P \le M \le Q \,\}
$$

of additive subgroups $M$ of $W$ lying between $P$ and $Q$ is finite.

---

## D7. `Formalism.HermitianLatticesTheory.IsomOfTrace`

This is a proposition with no explicit parameters at the declaration level. It asserts the following.

For every pair of types `K` and `V` in `Type`, with assumptions, in order,

- `[Field K]`,
- `[NumberField K]`,
- `[StarRing K]`,
- `[AddCommGroup V]`,
- `[Module K V]`,

and for every star-linear map

$$
h : V \to_{\star K} (V \to_K K)
$$

and every $K$-linear equivalence $g : V \simeq_K V$, if for all $x,y \in V$,

$$
\operatorname{tr}_{\mathbb Q}^K(h(gx,gy))
=
\operatorname{tr}_{\mathbb Q}^K(h(x,y)),
$$

then

$$
g \in \operatorname{isom}(h).
$$

Here `isom h` is the subgroup from the reference material. There is no finite-dimensionality assumption, no $O_K$-module structure assumption, and no symmetry or positivity assumption on $h$ in this declaration.
