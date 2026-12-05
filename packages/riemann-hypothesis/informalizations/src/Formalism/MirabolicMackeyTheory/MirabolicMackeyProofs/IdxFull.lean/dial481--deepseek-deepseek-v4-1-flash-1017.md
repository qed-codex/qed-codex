---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/IdxFull.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.idxFull_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "42fce40306edc5b177795fd1247db2df873e075932963d69f538e09e13155452", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.EigenvalueLevelCeiling`. It opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`, and inside its namespace it opens `Formalism.DivisionValues`. There are no section variables or local notation declared in the module. The only declaration is a theorem, not marked noncomputable.

The relevant quantified types are in `Type`: the field $K$ is a type in `Type` with `Field`, `NumberField`, and `StarRing` structures, and $Z$ is a type in `Type` with an additive commutative group structure, a $K$-module structure, an $\mathcal O_K$-module structure, a scalar tower from $\mathcal O_K$ through $K$ to $Z$, and finite-dimensionality over $K$. Here $\mathcal O_K$ denotes the ring of integers of $K$.

## D1. `Formalism.EigenvalueLevelCeiling.idxFull_of`

This theorem has two explicit hypotheses:

- `hMono : IdxMono`;
- `hSc : IdxScaleIn`.

Its conclusion is `IdxFull`.

Unfolding the conclusion `IdxFull`, the theorem states the following. For every number field $K$ with a star-ring structure, every finite-dimensional $K$-vector space $Z$ with compatible $\mathcal O_K$-module structure, every height-one prime $w$ of $\mathcal O_K$, and every $\mathcal O_K$-submodules $M$, $Th$, $ThK$ of $Z$, assume:

- $M$, $Th$, and $ThK$ are full $\mathcal O_K$-lattices in $Z$, i.e. `IsLatIn ⊤ M`, `IsLatIn ⊤ Th`, and `IsLatIn ⊤ ThK` hold;
- $Th \le M$;
- $\sigma \in K$ is nonzero;
- $Th \le \operatorname{sc}_\sigma(ThK)$.

Then for all real numbers $E$ and $r$, if

$$
\operatorname{lix}_w(M,Th) \le (\dim_K Z)\,E + r,
$$

then

$$
\operatorname{lix}_w(M,ThK)
\le
(\dim_K Z)\bigl(E-\operatorname{vw}_w(\sigma)\bigr)+r.
$$

Here the values of $\operatorname{lix}_w$ are regarded as real numbers in the two inequalities.

For the proof, write

$$
T=\operatorname{sc}_\sigma(ThK).
$$

First, apply the hypothesis `hSc` to the whole ambient $K$-vector space $\top$, with $A=M$, $B=ThK$, and scaling element $\sigma$. The assumptions `IsLatIn ⊤ M`, `IsLatIn ⊤ ThK`, and $\sigma\ne 0$ are available. This gives two conclusions: $T$ is again a full lattice, i.e. `IsLatIn ⊤ T`, and the integer equality

$$
\operatorname{lix}_w(M,T)
=
\operatorname{lix}_w(M,ThK)
+
(\dim_K \top)\,\operatorname{vw}_w(\sigma).
$$

Next, apply `hMono` with ambient $K$-vector space $\top$, $A=M$, $B=Th$, and $B'=T$. The required full-lattice hypotheses are `IsLatIn ⊤ M`, `IsLatIn ⊤ Th`, and the just obtained `IsLatIn ⊤ T`. The inclusion $Th\le T$ is the assumed inequality $Th\le \operatorname{sc}_\sigma(ThK)$. This yields

$$
\operatorname{lix}_w(M,T)\le \operatorname{lix}_w(M,Th).
$$

The proof then coerces this integer inequality to a real inequality. From the scaling equality, after coercing to real numbers and using that the top submodule has dimension $\dim_K Z$, it obtains

$$
\operatorname{lix}_w(M,T)
=
\operatorname{lix}_w(M,ThK)
+
(\dim_K Z)\,\operatorname{vw}_w(\sigma)
$$

as real numbers.

Finally, combine the assumed real inequality

$$
\operatorname{lix}_w(M,Th)
\le
(\dim_K Z)E+r
$$

with

$$
\operatorname{lix}_w(M,T)\le \operatorname{lix}_w(M,Th)
$$

and the displayed equality for $\operatorname{lix}_w(M,T)$. Linear arithmetic gives the desired inequality

$$
\operatorname{lix}_w(M,ThK)
\le
(\dim_K Z)\bigl(E-\operatorname{vw}_w(\sigma)\bigr)+r.
$$

The hypothesis $Th\le M$ is not used in the proof.
