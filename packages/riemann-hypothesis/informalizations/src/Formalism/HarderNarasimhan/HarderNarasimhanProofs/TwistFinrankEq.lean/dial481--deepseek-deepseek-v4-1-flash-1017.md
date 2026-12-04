---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/TwistFinrankEq.lean"
declarations: ["Formalism.HN.twist_finrank_eq", "Formalism.HN.twist_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8ac7a43814cc95d314d53d43a0252d86a1113aba3d49b8f59699da4372dd8c03", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens the namespaces `Module` and `NumberField`, and all declarations live in the namespace `Formalism.HN`.

No ambient variables are declared once for the whole module; each theorem introduces its own parameters. The notation `nPl K` refers to `Formalism.HN.nPl K`, the number of infinite places of the number field $K$. The notation `Module.finrank ℚ K` is the degree of $K$ over $\mathbb Q$.

In D1, the field $K$ is explicitly a term of `Type` in universe $0$, not an arbitrary universe. In D2, the third hypothesis is `Formalism.HN.ShiftInvariance` specialized to universe levels $0,0,0,0$, and the conclusion `Formalism.HN.Twist` is the universe-zero proposition as defined in the reference material.

---

## D1. `Formalism.HN.twist_finrank_eq`

Let $K$ be a type in `Type` with the structures `Field K`, `NumberField K`, and `IsTotallyComplex K`. The theorem states

$$
(\operatorname{finrank}_{\mathbb Q} K : \mathbb R)
=
2\,(\operatorname{nPl} K : \mathbb R),
$$

where $\operatorname{nPl} K$ is the cardinality of the set of infinite places of $K$.

The proof first proves the corresponding natural-number equality. It uses `NumberField.InfinitePlace.card_add_two_mul_card_eq_rank K`. Since $K$ is totally complex, every infinite place is complex, so the subtype of real infinite places is empty. Also, the subtype of complex infinite places is equivalent to the whole type of infinite places. Rewriting the Mathlib cardinality relation with these two facts gives the natural-number equality

$$
\operatorname{finrank}_{\mathbb Q} K = 2\operatorname{nPl} K.
$$

Finally, casting this natural-number equality to $\mathbb R$ gives the stated real equality.

---

## D2. `Formalism.HN.twist_of`

The theorem has three explicit hypotheses, in this order:

1. `Formalism.HN.RescaleCovol`;
2. `Formalism.HN.PlLat`;
3. `Formalism.HN.ShiftInvariance.{0,0,0,0}`.

Under these hypotheses, it proves

$$
\texttt{Formalism.HN.Twist}.
$$

Thus it derives the twist-invariance proposition for Hermitian lattices from the covolume rescaling statement, the positivity/lattice statement, and the shift-invariance statement.

The proof unfolds `Twist`. Let $K,V,\iota$ be as quantified there, with the field, number field, star-ring, totally-complex, module, scalar-tower, finite-index, and decidable-equality assumptions. Let $b$ be a $K$-basis of $V$, let $X$ be a family of complex matrices indexed by infinite places, and let $c$ be a positive real-valued function on infinite places. Assume every determinant $\det X_v$ is a unit. Put

$$
X'_v = (c_v : \mathbb C)\cdot X_v,
\qquad
t = \frac{1}{\operatorname{nPl} K}\sum_v \log(c_v).
$$

Fix a finitely generated $\mathcal O_K$-submodule $L\subseteq V$. The goal is to prove the four assertions in `Twist` for this data.

First, the proof checks that every determinant $\det X'_v$ is a unit. This follows from the determinant formula for scalar multiplication of matrices, the positivity of $c_v$, and the assumption that $\det X_v$ is a unit.

Next, because $L$ is finitely generated, every submodule $N\le L$ is finitely generated. The proof uses that the module $L$ is Noetherian, obtained from its finite generation, and then takes a submodule $N\le L$, pulls it back along the inclusion $N\hookrightarrow L$, maps it forward again, and obtains finite generation of $N$.

The proof then establishes a key comparison for every $N\le L$:

$$
\operatorname{rk}(\operatorname{realize}(b,X'),N)
=
\operatorname{rk}(\operatorname{realize}(b,X),N),
$$

and

$$
\deg(\operatorname{realize}(b,X'),N)
=
\deg(\operatorname{realize}(b,X),N)
+
t\cdot \operatorname{rk}(\operatorname{realize}(b,X),N).
$$

For the rank equality, it applies `PlLat` twice: once to $X$ and once to $X'$. `PlLat` gives

$$
\operatorname{rk}(\operatorname{realize}(b,X),N)
=
\operatorname{finrank}_{\mathbb Q}K \cdot \operatorname{rk}_K(N),
$$

and the same formula for $X'$, hence the two ranks are equal.

For the degree formula, the proof applies `RescaleCovol` to $N$, obtaining

$$
\operatorname{covol}(\operatorname{realize}(b,X'),N)
=
\left(\prod_v c_v\right)^{-2\operatorname{rk}_K(N)}
\cdot
\operatorname{covol}(\operatorname{realize}(b,X),N).
$$

The lattice property from `PlLat` gives discreteness of the base lattice, so its covolume is positive. Taking negative logarithms and using the definition of degree gives

$$
\deg(\operatorname{realize}(b,X'),N)
=
\deg(\operatorname{realize}(b,X),N)
+
2\operatorname{rk}_K(N)\log\left(\prod_v c_v\right).
$$

The logarithm of the product is the sum of the logarithms, and the rank formula from `PlLat` together with D1,

$$
\operatorname{finrank}_{\mathbb Q}K = 2\operatorname{nPl}K,
$$

converts the coefficient $2\operatorname{rk}_K(N)$ into

$$
\frac{1}{\operatorname{nPl}K}\left(\sum_v \log(c_v)\right)
\operatorname{rk}(\operatorname{realize}(b,X),N).
$$

This is exactly the stated degree comparison with $t$.

The proof also applies `PlLat` to $L$ itself, once for $X$ and once for $X'$, to obtain that $L$ is a lattice for both realizations.

Now the proof applies `ShiftInvariance` to the two realizations
$\operatorname{realize}(b,X)$ and $\operatorname{realize}(b,X')$ on the common lattice $L$, with shift constant $t$. The rank and degree comparison just proved verifies the hypothesis required by `ShiftInvariance`. From this application the proof extracts:

- if $L\ne 0$, then
  

$$
\operatorname{muMax}(\operatorname{realize}(b,X'),L)
  =
  \operatorname{muMax}(\operatorname{realize}(b,X),L)+t,
$$

  and
  

$$
\operatorname{muMin}(\operatorname{realize}(b,X'),L)
  =
  \operatorname{muMin}(\operatorname{realize}(b,X),L)+t;
$$

- for every real $\theta$,
  

$$
\operatorname{hnStep}(\operatorname{realize}(b,X'),L,\theta+t)
  =
  \operatorname{hnStep}(\operatorname{realize}(b,X),L,\theta).
$$

Next, the proof shows that if $L\ne 0$, then the rank of $L$ under the base realization is nonzero. From `PlLat`,

$$
\operatorname{rk}(\operatorname{realize}(b,X),L)
=
\operatorname{finrank}_{\mathbb Q}K \cdot \operatorname{rk}_K(L).
$$

The field degree is positive. Since $L$ is finitely generated and nonzero, choosing a finite generating set and rewriting $\operatorname{rk}_K(L)$ as the $K$-dimension of the $K$-span of $L$, the proof shows that this span is nonzero; otherwise $L$ would be zero, contrary to the hypothesis. Hence $\operatorname{rk}_K(L)>0$, so the product is positive and in particular nonzero as a real number.

Using the key comparison for $N=L$, the proof obtains the slope formula for $L\ne 0$:

$$
\operatorname{slope}(\operatorname{realize}(b,X'),L)
=
\operatorname{slope}(\operatorname{realize}(b,X),L)+t.
$$

Indeed,

$$
\operatorname{slope}
=
\frac{\deg}{\operatorname{rk}},
$$

the ranks agree, the degree increases by $t$ times the rank, and the rank is nonzero.

Finally, the proof assembles the four clauses of `Twist`:

1. The slope clause is the formula just proved.
2. The $\operatorname{muMax}$ and $\operatorname{muMin}$ clause is the shift result obtained from `ShiftInvariance`.
3. For the definitions `muDef`, `muMaxDef`, and `muMinDef`, the proof substitutes the slope shift and the $\operatorname{muMax}/\operatorname{muMin}$ shifts. Since each of these definitions has a factor $2$ in front of the corresponding slope or extremal invariant, and the remaining terms are unchanged, each shifts by $2t$. The final algebra is completed by ring simplification.
4. The `hnStep` clause is exactly the shift identity supplied by `ShiftInvariance`, applied with shift $t$.
