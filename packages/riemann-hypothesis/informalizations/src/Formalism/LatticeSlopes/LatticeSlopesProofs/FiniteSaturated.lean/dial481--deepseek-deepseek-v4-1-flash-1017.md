---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/FiniteSaturated.lean"
declarations: ["Formalism.F.finite_mem_norm_le", "Formalism.F.sub_mem_of_starProjection_eq", "Formalism.F.mem_of_starProjection_mem_span_orthQuotient", "Formalism.F.finiteSaturated_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "97bbbed0a7531975c759d81ed12174d076f7067d6a9b4984b97011d6821dab4d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The file is a noncomputable section in the namespace `Formalism.F`, with `Module` and `Submodule` opened. It declares a universe `u`.

For D1–D3, the ambient type `E` is a type in a universe, equipped with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`. Submodules of `E` are ℤ-submodules unless explicitly stated otherwise. Orthogonal complements and `starProjection` are taken with respect to the real inner product. The notation `DiscreteTopology L` for a submodule `L` means the subtype topology on `L` is discrete.

For D4–D5, `E` is specifically a type in `Type u`, with the same three instances, and the hypothesis `hS` is `Formalism.F.ShortVector.{u}`. All declarations below are theorems; there are no new definitions, structures, or classes in this module.

---

## D1. `Formalism.F.finite_mem_norm_le` (theorem)

Let `E` be as in the setting. Let `L` be a ℤ-submodule of `E`, assume that `L` has discrete topology, and let `C : ℝ`. Then the set

$$
\{\,v:E \mid v\in L \ \text{and}\ \|v\|\le C\,\}
$$

is finite.

Proof: The discreteness of the subtype `L` gives that the underlying set of `L` is closed in `E` and discrete as a metric subset. The closed ball of radius `C` around `0` is bounded. The proof applies the metric result that a discrete set intersected with a bounded set inside a closed set is finite, using closedness of `L`, boundedness of the closed ball, and discreteness of `L`. The displayed set is contained in the intersection of `L` with that closed ball, since its elements lie in `L` and have norm at most `C`. Hence it is finite.

---

## D2. `Formalism.F.sub_mem_of_starProjection_eq` (theorem)

Let `E` be as in the setting. Let `W` be an ℝ-submodule of `E`, and let `x,z : E`. If

$$
\operatorname{proj}_{W^\perp}(x)=\operatorname{proj}_{W^\perp}(z),
$$

where `proj` denotes the orthogonal projection `starProjection` onto the orthogonal complement $W^\perp$, then

$$
x-z\in W.
$$

Proof: By linearity of the projection,

$$
\operatorname{proj}_{W^\perp}(x-z)
=\operatorname{proj}_{W^\perp}(x)-\operatorname{proj}_{W^\perp}(z)=0.
$$

For orthogonal projection onto $W^\perp$, having projection zero is equivalent to lying in the double orthogonal complement $(W^\perp)^\perp$. Since the space is finite-dimensional, $(W^\perp)^\perp=W$. Therefore $x-z\in W$.

---

## D3. `Formalism.F.mem_of_starProjection_mem_span_orthQuotient` (theorem)

Let `E` be as in the setting. Let `L`, `M`, and `N₁` be ℤ-submodules of `E`. Assume that `M` is saturated in `L`, in the sense of `Formalism.F.IsSaturated L M`, and that

$$
N_1\le M.
$$

Let `x : E`, assume $x\in L$, and assume that the orthogonal projection of `x` onto $(\operatorname{span}_{\mathbb R} N_1)^\perp$ lies in the real span of the submodule `Formalism.F.quot M N₁`, viewed as a subset of `E`. In symbols:

$$
\operatorname{proj}_{(\operatorname{span}_{\mathbb R} N_1)^\perp}(x)
\in \operatorname{span}_{\mathbb R}\bigl(\texttt{Formalism.F.quot } M\,N_1\bigr).
$$

Then $x\in M$.

Proof: Write $\pi$ for the orthogonal projection onto $(\operatorname{span}_{\mathbb R} N_1)^\perp$. The submodule `Formalism.F.quot M N₁` is the image of `M` under $\pi$, with scalars restricted from ℝ to ℤ. From the hypothesis and the description of spans of images under the linear map $\pi$, one obtains some

$$
y\in \operatorname{span}_{\mathbb R} M
$$

such that $\pi(y)=\pi(x)$. By D2, applied to $W=\operatorname{span}_{\mathbb R} N_1$, this gives

$$
x-y\in \operatorname{span}_{\mathbb R} N_1.
$$

Since $N_1\le M$, we have $\operatorname{span}_{\mathbb R} N_1\le \operatorname{span}_{\mathbb R} M$, so $x-y\in \operatorname{span}_{\mathbb R} M$. Together with $y\in \operatorname{span}_{\mathbb R} M$, this gives

$$
x=(x-y)+y\in \operatorname{span}_{\mathbb R} M.
$$

Finally, since $x\in L$ and $M$ is saturated in `L`, membership in $\operatorname{span}_{\mathbb R} M$ forces $x\in M$.

---

## D4. `Formalism.F.finite_saturated_rank_le_covol_le` (theorem)

Assume `Formalism.F.ShortVector.{u}` holds, witnessed by `hS`. Let `E : Type u` be equipped with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`. Let `k : ℕ`. Then for every ℤ-submodule `L` of `E`, every assumption that `L` has discrete topology, and every `X : ℝ`, the set

$$
\left\{\,N:\operatorname{Submodule}_{\mathbb Z}(E)
\ \middle|\ 
\texttt{Formalism.F.IsSaturated } L\,N
\ \wedge\ 
\texttt{Formalism.F.rk } N\le k
\ \wedge\ 
\texttt{Formalism.F.covol } N\le X
\,\right\}
$$

is finite.

Proof: The proof is by induction on `k`.

A private auxiliary lemma is used: if `N` is a discrete ℤ-submodule and contains a nonzero vector $v\in N$, then

$$
0<\texttt{Formalism.F.rk } N.
$$

This follows because the rank is the ℤ-finrank of `N`, and a nonzero element gives a nonzero element of the finite-dimensional ℤ-module `N`, so the finrank is positive.

For the base case $k=0$, fix `L`, its discrete topology, and `X`. Any `N` in the set is saturated in `L`, hence $N\le L$, so `N` is discrete because it is a subset of the discrete set `L`. If $N\ne\bot$, then `N` contains a nonzero vector, so the auxiliary lemma gives $0<\texttt{Formalism.F.rk } N$, contradicting `rk N ≤ 0`. Hence $N=\bot$. Thus the whole set is contained in the singleton $\{\bot\}$, and is finite.

For the induction step, assume the result for `k`. Fix `L`, its discrete topology, and `X`. Consider the finite set

$$
B=\left\{\,v:E\ \middle|\ 
v\in L,\quad
\|v\|\le \sqrt{k+1}\cdot \max(1,X),\quad
v\ne 0
\,\right\}.
$$

This is finite by D1. For each $v\in B$, set

$$
S_v=\texttt{Formalism.F.satur } L\,(\operatorname{span}_{\mathbb Z}\{v\}).
$$

Using `Formalism.F.saturation_properties`, $S_v$ is saturated in `L`, contains $\operatorname{span}_{\mathbb Z}\{v\}$, and has the same rank as that span. Since $v\ne 0$, the span $\operatorname{span}_{\mathbb Z}\{v\}$ is discrete and has positive rank by the auxiliary lemma. Hence $S_v$ has positive rank. Also `covol S_v > 0`, using `Formalism.F.covol_pos'`.

Now apply `Formalism.F.degree_quotient` to the pair `(L, S_v)`. It gives that `Formalism.F.quot L S_v` is discrete, that

$$
\texttt{Formalism.F.rk } L
=
\texttt{Formalism.F.rk } S_v
+
\texttt{Formalism.F.rk }(\texttt{Formalism.F.quot } L\,S_v),
$$

and that the degrees decompose additively. By the induction hypothesis, applied to the quotient `Formalism.F.quot L S_v` and the bound

$$
X/\texttt{Formalism.F.covol } S_v,
$$

the set of saturated submodules of that quotient with rank at most `k` and covol at most `X / covol S_v` is finite.

For fixed $v\in B$, define

$$
T_v=
\left\{\,N:\operatorname{Submodule}_{\mathbb Z}(E)
\ \middle|\ 
\texttt{Formalism.F.IsSaturated } L\,N,\quad
\texttt{Formalism.F.rk } N\le k+1,\quad
\texttt{Formalism.F.covol } N\le X,\quad
S_v\le N
\,\right\}.
$$

The proof shows that $T_v$ is finite by mapping $N\mapsto \texttt{Formalism.F.quot } N\,S_v$. For $N\in T_v$, the quotient `Formalism.F.quot N S_v` is saturated in `Formalism.F.quot L S_v`; the saturation condition is checked using D3, with $M=N$, $N_1=S_v$, and the fact that $N$ is saturated in `L`. Also, applying `Formalism.F.degree_quotient` to `(N, S_v)` gives

$$
\texttt{Formalism.F.rk } N
=
\texttt{Formalism.F.rk } S_v
+
\texttt{Formalism.F.rk }(\texttt{Formalism.F.quot } N\,S_v).
$$

Since `rk S_v > 0` and `rk N ≤ k+1`, it follows that

$$
\texttt{Formalism.F.rk }(\texttt{Formalism.F.quot } N\,S_v)\le k.
$$

The degree decomposition for `(N, S_v)` gives, after exponentiating and using positivity of covolumes,

$$
\texttt{Formalism.F.covol } N
=
\texttt{Formalism.F.covol } S_v
\cdot
\texttt{Formalism.F.covol }(\texttt{Formalism.F.quot } N\,S_v).
$$

Therefore `covol N ≤ X` implies

$$
\texttt{Formalism.F.covol }(\texttt{Formalism.F.quot } N\,S_v)
\le X/\texttt{Formalism.F.covol } S_v.
$$

Thus the image of $T_v$ under this quotient map lies in the finite set supplied by the induction hypothesis. The map is injective on $T_v$: if two elements $N,N'\in T_v$ have equal quotients by $S_v$, then for every $x\in N$, the projection of $x$ lies in the span of `Formalism.F.quot N' S_v`, and D3 gives $x\in N'$. Hence $N\le N'$, and symmetrically $N'\le N$, so $N=N'$. Thus $T_v$ is finite.

Finally, every element $N$ of the original set lies in

$$
\{\bot\}\ \cup\ \bigcup_{v\in B} T_v.
$$

Indeed, if $N=\bot$, this is immediate. If $N\ne\bot$, then $N$ is discrete because $N\le L$, so the hypothesis `ShortVector` gives a nonzero vector

$$
v\in N
$$

with

$$
\|v\|\le \sqrt{\texttt{Formalism.F.rk } N}
\cdot
\texttt{Formalism.F.covol } N^{\,1/\texttt{Formalism.F.rk } N}.
$$

Since `rk N ≤ k+1` and `rk N > 0`, we have $\sqrt{\texttt{Formalism.F.rk } N}\le \sqrt{k+1}$. Since `covol N ≤ X` and `covol N > 0`, the real power $\texttt{Formalism.F.covol } N^{1/\texttt{Formalism.F.rk } N}$ is at most $\max(1,X)$. Hence $v\in B$. Also $S_v\le N$: an element of $S_v$ lies in `L` and in the real span of $\operatorname{span}_{\mathbb Z}\{v\}$; because $v\in N$, this real span is contained in the real span of `N`, and saturation of `N` in `L` puts the element in `N`. Therefore $N\in T_v$. This proves the desired finiteness.

---

## D5. `Formalism.F.finiteSaturated_of` (theorem)

Assume `Formalism.F.ShortVector.{u}` holds, witnessed by `hS`. Then `Formalism.F.FiniteSaturated.{u}` holds. Explicitly, for every type `E : Type u` with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every ℤ-submodule `L` of `E` with discrete topology, and for every `X : ℝ`, the set

$$
\left\{\,N:\operatorname{Submodule}_{\mathbb Z}(E)
\ \middle|\ 
\texttt{Formalism.F.IsSaturated } L\,N
\ \wedge\ 
\texttt{Formalism.F.covol } N\le X
\,\right\}
$$

is finite.

Proof: Fix `E`, `L`, the discreteness assumption on `L`, and `X`. For any `N` in the displayed set, `N` is saturated in `L`, so `Formalism.F.degree_quotient` applies and gives in particular

$$
\texttt{Formalism.F.rk } L
=
\texttt{Formalism.F.rk } N
+
\texttt{Formalism.F.rk }(\texttt{Formalism.F.quot } L\,N).
$$

Therefore

$$
\texttt{Formalism.F.rk } N\le \texttt{Formalism.F.rk } L.
$$

Hence the displayed set is contained in the finite set from D4, applied with

$$
k=\texttt{Formalism.F.rk } L
$$

and with the same bound `X`. Thus the displayed set is finite.
