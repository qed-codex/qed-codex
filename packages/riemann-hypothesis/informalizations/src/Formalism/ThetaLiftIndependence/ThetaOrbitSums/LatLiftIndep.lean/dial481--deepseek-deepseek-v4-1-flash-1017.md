---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/LatLiftIndep.lean"
declarations: ["Formalism.ThetaLiftIndependence.LatticeLiftIndependence.gmap_mul", "Formalism.ThetaLiftIndependence.LatticeLiftIndependence.gmap_one", "Formalism.ThetaLiftIndependence.LatticeLiftIndependence.gmap_inv_gmap", "Formalism.ThetaLiftIndependence.LatticeLiftIndependence.conj_mem_autL", "Formalism.ThetaLiftIndependence.LatticeLiftIndependence.conjEquiv", "Formalism.ThetaLiftIndependence.LatticeLiftIndependence.latWt_gmap", "Formalism.ThetaLiftIndependence.latLiftIndep"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "43f74fdf65eb13b40b40553e151237c00bf327f138fa973d31121ed0b774c1d8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 1, "verified": 7, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It first enters the namespace `Formalism.ThetaLiftIndependence`, then the nested namespace `LatticeLiftIndependence` for D1–D7. D8 is stated after closing that nested namespace, so it belongs directly to `Formalism.ThetaLiftIndependence`. The module opens `Formalism.HermitianLatticesTheory`; for D8 it also opens the nested `LatticeLiftIndependence` namespace.

All type variables are universe-polymorphic. No type is required to lie specifically in `Type` rather than in a higher universe.

For D1–D3 the ambient variables are `R`, `K`, and `V`. The assumptions are: `R` is a commutative ring; `K` is a field with a star-ring structure; `K` is an `R`-algebra; `V` is an additive commutative group; `V` is a `K`-module and an `R`-module; and the `R`-action is compatible with the `K`-action through a scalar tower from `R` to `K` to `V`. These ambient variables and instances are implicit.

For D4–D7 the ambient variables are `K` and `V`. The assumptions are: `K` is a field, a number field, and a star ring; `V` is an additive commutative group; `V` is a `K`-module and a module over the ring of integers of `K`; and there is a scalar tower from the ring of integers of `K` to `K` to `V`. Write $O_K$ for the ring of integers of $K$, i.e. `NumberField.RingOfIntegers K`.

The module relies on the reference declarations `Formalism.HermitianLatticesTheory.gmap`, `Formalism.HermitianLatticesTheory.isom`, `Formalism.ThetaLiftIndependence.autL`, `Formalism.ThetaLiftIndependence.latWt`, `Formalism.ThetaLiftIndependence.IsClassReps`, `Formalism.ThetaLiftIndependence.latLift`, and `Formalism.ThetaLiftIndependence.LatLiftIndep`. These are not redefined here.

---

## D1. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.gmap_mul`

Assume the ambient variables and instances for the `Gen` section described above. Let $a$ and $b$ be $K$-linear automorphisms of $V$. Let $L$ be an $R$-submodule of $V$. Then

$$
\operatorname{gmap}(a\circ b,L)
=
\operatorname{gmap}\bigl(a,\operatorname{gmap}(b,L)\bigr).
$$

Here the product of automorphisms is composition: $a\circ b$ means first apply $b$, then $a$. The explicit parameters are $a$, $b$, and $L$; the ambient variables are implicit.

Proof: unfold the definition of `gmap`, use the fact that the image of an image under a composite linear map is the image under the composite, and then close by reflexivity.

---

## D2. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.gmap_one`

With the same ambient variables and instances as D1, let $L$ be an $R$-submodule of $V$. Then

$$
\operatorname{gmap}(\operatorname{id}_V,L)=L,
$$

where $\operatorname{id}_V$ is the identity $K$-linear automorphism of $V$. The explicit parameter is $L$; the identity automorphism and ambient variables are implicit.

Proof: prove equality of submodules by extensionality and simplify using the definition of `gmap`. The identity map fixes every element, so its image of $L$ is $L$.

---

## D3. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.gmap_inv_gmap`

With the same ambient variables and instances as D1, let $g$ be a $K$-linear automorphism of $V$, and let $L$ be an $R$-submodule of $V$. Then

$$
\operatorname{gmap}\bigl(g^{-1},\operatorname{gmap}(g,L)\bigr)=L.
$$

The explicit parameters are $g$ and $L$; ambient variables are implicit.

Proof: use D1 backwards to rewrite the left side as

$$
\operatorname{gmap}(g^{-1}\circ g,L).
$$

Since $g^{-1}\circ g=\operatorname{id}_V$, D2 gives the result $L$.

---

## D4. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.conj_mem_autL`

Assume the ambient variables and instances for the `Lat` section. Let $h$ be the reference sesquilinear form on $V$. Let $g$ be a $K$-linear automorphism of $V$, with hypothesis $hg$ that $g\in\operatorname{isom}(h)$. Let $M$ be an $O_K$-submodule of $V$. Let $a$ be a $K$-linear automorphism of $V$, with hypothesis $ha$ that $a\in\operatorname{autL}(h,M)$. Then

$$
g\circ a\circ g^{-1}\in
\operatorname{autL}\bigl(h,\operatorname{gmap}(g,M)\bigr).
$$

The explicit parameters are $h$, $hg$, and $ha$. The parameters $g$, $M$, and $a$ are implicit.

Proof: membership in $\operatorname{autL}(h,\operatorname{gmap}(g,M))$ has two parts. First, $g\circ a\circ g^{-1}$ belongs to $\operatorname{isom}(h)$. This follows from subgroup closure: $g$ and $a$ are in $\operatorname{isom}(h)$, and $g^{-1}$ is in $\operatorname{isom}(h)$ by inverse closure. Second, applying the map $g\circ a\circ g^{-1}$ to the lattice $\operatorname{gmap}(g,M)$ gives back $\operatorname{gmap}(g,M)$. Using D1 and D3, this image reduces to

$$
\operatorname{gmap}\bigl(g,\operatorname{gmap}(a,M)\bigr).
$$

Since $ha$ says $\operatorname{gmap}(a,M)=M$, this becomes $\operatorname{gmap}(g,M)$.

---

## D5. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.conjEquiv`

Assume the ambient variables and instances for the `Lat` section. Let $h$ be the reference sesquilinear form. Let $g$ be a $K$-linear automorphism of $V$ (implicit), with hypothesis $hg$ that $g\in\operatorname{isom}(h)$. Let $M$ be an $O_K$-submodule of $V$. The definition produces an equivalence between the type of elements of $\operatorname{autL}(h,M)$ and the type of elements of $\operatorname{autL}(h,\operatorname{gmap}(g,M))$:

$$
\operatorname{conjEquiv}(h,hg,M):
\operatorname{autL}(h,M)\;\simeq\;
\operatorname{autL}\bigl(h,\operatorname{gmap}(g,M)\bigr).
$$

The forward map sends an element $a$ to $g\circ a\circ g^{-1}$; its membership in the target is exactly D4. The inverse map sends an element $b$ to $g^{-1}\circ b\circ g$; its membership in the source follows by applying D4 to $g^{-1}$ and $b$, then using D3 to rewrite $\operatorname{gmap}(g^{-1},\operatorname{gmap}(g,M))$ back to $M$. The left and right inverse laws are proved by subtype extensionality and associativity of composition. The explicit parameters are $h$, $hg$, and $M$; $g$ is implicit.

---

## D6. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.latWt_gmap`

Assume the ambient variables and instances for the `Lat` section. Let $h$ be the reference sesquilinear form. Let $g$ be a $K$-linear automorphism of $V$ (implicit), with hypothesis $hg$ that $g\in\operatorname{isom}(h)$. Let $M$ be an $O_K$-submodule of $V$. Then

$$
\operatorname{latWt}\bigl(h,\operatorname{gmap}(g,M)\bigr)
=
\operatorname{latWt}(h,M).
$$

The explicit parameters are $h$, $hg$, and $M$; $g$ is implicit.

Proof: unfold `latWt`. The equivalence from D5 gives an equality of natural cardinalities between $\operatorname{autL}(h,M)$ and $\operatorname{autL}(h,\operatorname{gmap}(g,M))$, using the cardinality transport for equivalences. Since `latWt` is the complex inverse of that cardinality, the two weights are equal.

---

## D7. `Formalism.ThetaLiftIndependence.LatticeLiftIndependence.reps_inv`

Assume the ambient variables and instances for the `Lat` section. Let $h$ be the reference sesquilinear form, let $L$ be an $O_K$-submodule of $V$, and let $s$ be a finite set of $O_K$-submodules of $V$ (implicit) satisfying $hs:\operatorname{IsClassReps}(h,L,s)$. Let $N$, $N'$, and $N''$ be $O_K$-submodules of $V$ (implicit), with hypotheses $hN$ that $N\in s$ and $hN''$ that $N''\in s$. Let $g$ and $g'$ be $K$-linear automorphisms of $V$ (implicit), with hypotheses $hg$ that $g\in\operatorname{isom}(h)$ and $hg'$ that $g'\in\operatorname{isom}(h)$. Suppose

$$
\operatorname{gmap}(g,N')=N
\qquad\text{and}\qquad
\operatorname{gmap}(g',N'')=N'.
$$

Then

$$
N''=N.
$$

The explicit parameters are $h$, $L$, $hs$, $hN$, $hN''$, $hg$, $hg'$, $e$, and $e'$. The parameters $s$, $N$, $N'$, $N''$, $g$, and $g'$ are implicit.

Proof: apply the uniqueness clause of $hs$ to $N$. Since $hN$ gives $N\in s$, and $hs$ includes that every member of $s$ lies in the genus, $N$ is in the genus of $L$. The identity automorphism shows that $N$ itself is a representative for $N$ in $s$, so the unique representative is $N$. On the other hand, $g\circ g'$ lies in $\operatorname{isom}(h)$ by subgroup closure. Using D1 and the two given equalities, $g\circ g'$ maps $N''$ to $N$. Thus $N''$ is also a representative for $N$ in $s$. Uniqueness forces $N''=N$.

---

## D8. `Formalism.ThetaLiftIndependence.latLiftIndep`

The theorem has no explicit parameters. Its conclusion is exactly the named proposition

$$
\texttt{Formalism.ThetaLiftIndependence.LatLiftIndep}.
$$

No additional hypotheses are introduced by the theorem itself; the hypotheses are those appearing in the definition of `LatLiftIndep` from the reference material.

Proof: work classically and introduce the data appearing in the definition of `LatLiftIndep`. For each member $N$ of the first finite set $s$, use the second class-representative hypothesis and the fact that $N$ lies in the genus to choose an element $i(N)$ of the second finite set $s'$, together with an automorphism $g\in\operatorname{isom}(h)$, such that $\operatorname{gmap}(g,i(N))=N$. Similarly, for each member $N$ of $s'$, choose $j(N)\in s$ and an automorphism $g'\in\operatorname{isom}(h)$ such that $\operatorname{gmap}(g',j(N))=N$. D7 shows that $j(i(N))=N$ for all $N\in s$, and that $i(j(N))=N$ for all $N\in s'$. Hence $i$ and $j$ are inverse bijections between $s$ and $s'$.

Now unfold `latLift`, which is the finite sum over $N\in s$ of

$$
\operatorname{latWt}(h,N)\, f(N)\, \Theta(N).
$$

Apply the finite-sum reindexing theorem along the bijection $i$, with inverse $j$. For each $N\in s$, choose $g\in\operatorname{isom}(h)$ with $\operatorname{gmap}(g,i(N))=N$. Rewriting $N$ backwards as $\operatorname{gmap}(g,i(N))$, D6 gives

$$
\operatorname{latWt}\bigl(h,\operatorname{gmap}(g,i(N))\bigr)
=
\operatorname{latWt}(h,i(N)).
$$

The invariance hypotheses for $f$ and $\Theta$ give

$$
f\bigl(\operatorname{gmap}(g,i(N))\bigr)=f(i(N)),
\qquad
\Theta\bigl(\operatorname{gmap}(g,i(N))\bigr)=\Theta(i(N)).
$$

Therefore the summand for $N$ in the first sum equals the summand for $i(N)$ in the second sum. The reindexing bijection proves

$$
\operatorname{latLift}(h,s,f,\Theta)
=
\operatorname{latLift}(h,s',f,\Theta).
$$

This establishes the proposition `Formalism.ThetaLiftIndependence.LatLiftIndep`.
