---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/TraceReal.lean"
declarations: ["Formalism.HermitianLatticesTheory.traceReal_star", "Formalism.HermitianLatticesTheory.traceReal_star_rat", "Formalism.HermitianLatticesTheory.traceReal_trace_smul", "Formalism.HermitianLatticesTheory.traceReal_mult", "Formalism.HermitianLatticesTheory.traceReal_lower", "Formalism.HermitianLatticesTheory.traceReal_main", "Formalism.HermitianLatticesTheory.traceReal"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bf74543eec3d9c16963013aa6f4b480288aa252955a1c55a14da092683b4b74a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 1, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLatticesTheory`, with `Module` and `Matrix` opened, and is a `noncomputable section`. The section `TR` declares ambient variables `K` and `V`, both types in `Type` (universe 0), with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup V]`, `[Module K V]`.
Later in the same section it adds `[Module (NumberField.RingOfIntegers K) V]` and `[IsScalarTower (NumberField.RingOfIntegers K) K V]`, and still later `[FiniteDimensional K V]`. The declarations D1–D4 use only the part of this context that appears in their statements; in particular, they do not use `V`. The declaration D8 is outside the section and has no ambient parameters. We write $O_K$ for `NumberField.RingOfIntegers K`, $\operatorname{tr}^K_{\mathbb Q}$ for `Algebra.trace ℚ K`, and $\overline{z}$ for `starRingEnd K z`. Real casts of rationals are written by applying the coercion to $\mathbb R$.

## D1. `Formalism.HermitianLatticesTheory.traceReal_star`

Let $K$ be a type in `Type` with `Field K`, `NumberField K`, and `StarRing K`. For every $z:K$,

$$
\operatorname{tr}^K_{\mathbb Q}(\overline z)=\operatorname{tr}^K_{\mathbb Q}(z).
$$

The proof constructs the $\mathbb Q$-algebra automorphism of $K$ induced by the ring automorphism `starRingAut`, checks that it fixes rationals, and applies `Algebra.trace_eq_of_algEquiv` to conclude that the trace is unchanged by this automorphism. Since this automorphism sends $z$ to $\overline z$, the displayed equality follows.

## D2. `Formalism.HermitianLatticesTheory.traceReal_star_rat`

Let $K$ be as in D1. For every rational $q:\mathbb Q$,

$$
\overline{\operatorname{algebraMap}_{\mathbb Q,K}(q)}
=
\operatorname{algebraMap}_{\mathbb Q,K}(q).
$$

The proof rewrites $\operatorname{algebraMap}_{\mathbb Q,K}(q)$ as the rational cast of $q$ in $K$, and then uses that the star operation fixes rational casts.

## D3. `Formalism.HermitianLatticesTheory.traceReal_trace_smul`

Let $K$ be a type in `Type` with `Field K` and `NumberField K`. For every $q:\mathbb Q$ and $z:K$,

$$
\operatorname{tr}^K_{\mathbb Q}\bigl(\operatorname{algebraMap}_{\mathbb Q,K}(q)\cdot z\bigr)
=
q\cdot \operatorname{tr}^K_{\mathbb Q}(z).
$$

The proof rewrites $\operatorname{algebraMap}_{\mathbb Q,K}(q)\cdot z$ as the scalar action $q\bullet z$, uses $\mathbb Q$-linearity of the trace (`map_smul`), and identifies scalar multiplication in $\mathbb Q$ with multiplication.

## D4. `Formalism.HermitianLatticesTheory.traceReal_den`

Let $K$ be a type in `Type` with `Field K` and `NumberField K`. For every $a:K$, there exist a nonzero integer $k$ and an element $\alpha\in O_K$ such that

$$
(k:K)\cdot a = (\alpha:K).
$$

The proof applies `exists_integral_multiples` to the singleton set $\{a\}$ over $\mathbb Z$ inside $\mathbb Q$ and $K$, obtaining a nonzero integer $k$ such that $k\bullet a$ is integral over $\mathbb Z$. This integral element is viewed as an element $\alpha$ of the ring of integers $O_K$. The equality $(k:K)\cdot a=(\alpha:K)$ then follows from the identification of integer scalar multiplication with multiplication by the integer cast.

## D5. `Formalism.HermitianLatticesTheory.traceReal_mult`

Let $K,V$ be types in `Type`, with
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup V]`, `[Module K V]`,
`[Module (NumberField.RingOfIntegers K) V]`, and
`[IsScalarTower (NumberField.RingOfIntegers K) K V]`.
Let $M$ be an $O_K$-submodule of $V$, assume $M$ is a $K$-lattice (`Submodule.IsLattice K M`), and let $x:V$. Then there exists a nonzero integer $n$ such that

$$
n\bullet x\in M.
$$

The proof is a direct application of the reference theorem `Bl.general_b_fact_second'''''.goal1` to $M$, the lattice hypothesis, and $x$.

## D6. `Formalism.HermitianLatticesTheory.traceReal_lower`

Let $K,V$ be as in D5, with the same module and scalar-tower assumptions. Let

$$
h: V \to_{\star K} (V \to_K K)
$$

be a $K$-semilinear form in the first variable and $K$-linear in the second. Assume

$$
\forall x:V,\quad x\ne 0 \implies 0<\operatorname{tr}^K_{\mathbb Q}(h(x)(x)).
$$

Let $L$ be an $O_K$-submodule of $V$, and assume $L$ is a $K$-lattice (`Submodule.IsLattice K L`). Then there exists a real number $l>0$ such that for every $x\in L$ with $x\ne 0$,

$$
l \le \operatorname{cast}_{\mathbb R}\!\left(\operatorname{tr}^K_{\mathbb Q}(h(x)(x))\right).
$$

The proof first uses `isAddTorsionFree_ringOfIntegers_submodule L` to know that $L$ is torsion-free over $\mathbb Z$, and uses finiteness over $O_K$ together with `Module.Finite.trans` to know that $L$ is finite over $\mathbb Z$. It chooses a $\mathbb Z$-basis $b$ of $L$, writes $e_i$ for the image of $b_i$ in $V$, and defines the rational Gram matrix

$$
G_{ij}=\operatorname{tr}^K_{\mathbb Q}(h(e_i)(e_j)).
$$

For an integer vector $c$, the quadratic form

$$
\operatorname{tr}^K_{\mathbb Q}\!\left(h\!\left(\sum_i c_i e_i\right)\!\left(\sum_i c_i e_i\right)\right)
$$

is computed as $c^T G c$ using `thetaSummable_expand`. If $c\ne 0$, then $\sum_i c_i b_i\ne 0$ by linear independence of the basis, so the positivity hypothesis on $h$ gives strict positivity of this rational quadratic form on every nonzero integer vector. The reference result `thetaSummable_ratpos` then extends this positivity to every nonzero rational vector. Applying `thetaSummable_coercive_rat` to $G$ gives a real $l>0$ such that

$$
l\sum_i w_i^2 \le w^T G w
$$

for every rational vector $w$. Finally, for $x\in L\setminus\{0\}$, write $x=\sum_i c_i e_i$ with integer coordinates $c$. Since $c\ne 0$, some coordinate is nonzero, hence $\sum_i c_i^2\ge 1$. Applying the coercivity inequality to $c$ and rewriting the right-hand side as the trace of $h(x)(x)$ yields the desired lower bound $l$.

## D7. `Formalism.HermitianLatticesTheory.traceReal_main`

Let $K,V$ be as in D6, with the additional assumption `[FiniteDimensional K V]`. Let

$$
h: V \to_{\star K} (V \to_K K)
$$

be a $K$-semilinear form, assume $h$ is symmetric (`h.IsSymm`), and assume

$$
\forall x:V,\quad x\ne 0 \implies 0<\operatorname{tr}^K_{\mathbb Q}(h(x)(x)).
$$

Then there exist a natural number $N$ and an additive homomorphism

$$
\iota: V \to \operatorname{EuclideanSpace}_{\mathbb R}(\operatorname{Fin} N)
$$

such that:

1. For all $x,y:V$,

$$
\langle \iota(x),\iota(y)\rangle_{\mathbb R}
=
\operatorname{cast}_{\mathbb R}\!\left(\operatorname{tr}^K_{\mathbb Q}(h(x)(y))\right).
$$

2. For every $a:K$, there exists a real constant $C$ such that for all $x:V$,

$$
\|\iota(a\bullet x)\| \le C\,\|\iota(x)\|.
$$

3. For every $O_K$-submodule $M$ of $V$, if $M$ is a $K$-lattice (`Submodule.IsLattice K M`), then there exists an instance of `DiscreteTopology` on `zmap ι M`, and with that topology `zmap ι M` is a $\mathbb Z$-lattice in the Euclidean space (`IsZLattice ℝ (zmap ι M)`). Here `zmap ι M` is the $\mathbb Z$-submodule of the Euclidean space obtained by applying the additive map $\iota$ to $M$, as in the reference material.

The proof proceeds as follows. First it regards $V$ as a $\mathbb Q$-vector space via the algebra map $\mathbb Q\to K$, and uses finite-dimensionality of $V$ over $K$ and of $K$ over $\mathbb Q$ to get finite-dimensionality over $\mathbb Q$. It defines the rational bilinear form

$$
B(x,y)=\operatorname{tr}^K_{\mathbb Q}(h(x)(y)).
$$

The additivity and $\mathbb Q$-homogeneity in both variables are checked using D2 and D3; in the first variable the star in the semilinearity of $h$ is absorbed using D2 and D3. The symmetry hypothesis on $h$, together with D1, shows that $B$ is symmetric. Since $2$ is invertible in $\mathbb Q$, `LinearMap.BilinForm.exists_orthogonal_basis` gives a $B$-orthogonal basis $v_i$ of $V$ over $\mathbb Q$, indexed by $\operatorname{Fin}(\operatorname{finrank}_{\mathbb Q} V)$. The diagonal values

$$
d_i=B(v_i,v_i)
$$

are positive rationals by the positivity hypothesis. The map $\iota$ is then defined by the coordinates

$$
(\iota(x))_i=\sqrt{d_i}\cdot (v_i\text{-coordinate of }x)_{\mathbb R}.
$$

The orthogonality of the basis gives the inner-product identity in item 1. The coordinate bound `PiLp.norm_apply_le` gives

$$
|(v_i\text{-coordinate of }x)|\le \frac{\|\iota(x)\|}{\sqrt{d_i}},
$$

and expanding $a\bullet x$ in the basis yields the uniform bound in item 2, with $C=\sum_i \|\iota(a\bullet v_i)\|/\sqrt{d_i}$.

For item 3, fix a lattice $M$. The lower bound from D6 gives $l>0$ such that every nonzero $x\in M$ satisfies

$$
l\le \operatorname{cast}_{\mathbb R}\!\left(\operatorname{tr}^K_{\mathbb Q}(h(x)(x))\right)
=\|\iota(x)\|^2.
$$

Hence the image `zmap ι M` has an open singleton at zero of radius $\sqrt l$, giving `DiscreteTopology`. To see that it spans the whole Euclidean space, D5 is applied to each $x\in V$ to find a nonzero integer $n$ with $n\bullet x\in M$. Then $\iota(n\bullet x)=n\bullet\iota(x)\in zmap ι M$, so $\iota(x)$ lies in the real span of `zmap ι M`. In particular, for each basis vector $v_i$, the vector $\iota(v_i)$ is a positive scalar multiple of the corresponding standard basis vector, and after dividing by $\sqrt{d_i}$ each standard basis vector lies in the real span. Thus the real span is all of the Euclidean space, so `zmap ι M` is a $\mathbb Z$-lattice. The proof returns $N=\operatorname{finrank}_{\mathbb Q} V$.

## D8. `Formalism.HermitianLatticesTheory.traceReal`

The theorem `traceReal` has no parameters and its statement is the closed proposition `Formalism.HermitianLatticesTheory.TraceReal` from the reference material. The proof introduces an arbitrary $K,V$ and all assumptions appearing in the definition of `TraceReal`, including the finite-dimensionality and $O_K$-module structures, together with a semilinear form $h$, its symmetry, and the strict positivity of the trace form on nonzero vectors. It then applies D7, `traceReal_main`, to those data, obtaining exactly the existential statement required by `TraceReal`.
