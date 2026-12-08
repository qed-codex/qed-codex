---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsSpan.lean"
declarations: ["Formalism.UG.P.csSpan_approx", "Formalism.UG.P.span_recovery_of_integral_adelic_approx"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "86cbbe2232adb35df11dd205a30fe69cc6fde0ac59ee7616d78df250ade41418", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 2, "wrong": 2}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.UG.P`. It opens `Matrix`, `TensorProduct`, `NumberField`, `IsDedekindDomain`, and `Formalism.UG`.

Throughout the first three declarations, $F$ and $E$ are types in `Type` with

$$
[\text{Field }F],\ [\text{NumberField }F],\ [\text{Field }E],\ [\text{NumberField }E],\ [\text{Algebra }F\,E],
$$

and $n$ is a type in `Type` with $[\text{Fintype }n]$ and $[\text{DecidableEq }n]$ when it occurs. These parameters are implicit typeclass parameters. The fourth declaration has no ambient type parameters.

Write $\mathcal O_F$ and $\mathcal O_E$ for the rings of integers of $F$ and $E$. Write

$$
\mathcal A := E \otimes_F \mathrm{FiniteAdeleRing}(\mathcal O_F,F).
$$

Write

$$
\mathcal S := \mathrm{tensInt}\bigl(\mathrm{FiniteAdeleRing}(\mathcal O_F,F)\bigr)(\mathrm{intOE}(E))(\mathrm{intAd}(F)),
$$

a subring of $\mathcal A$. Write $\iota : E \to \mathcal A$ for `Formalism.UG.inclE` with respect to the finite adele ring. For $D:\mathcal O_F$, write

$$
L_D := \texttt{Formalism.UG.P.levelafC }E\,D \in \mathcal A.
$$

For a submodule $\Lambda$ over $\mathcal O_E$, write $\mathrm{latS}_{\mathcal S}(\Lambda)$ for the submodule `Formalism.UG.latS` with finite adele ring, subring $\mathcal S$, and $\Lambda$. For $g\in GL_n(\mathcal A)$, write $\mathrm{globLat}_g(\Lambda)$ for `Formalism.UG.CS.globLat g Λ`. The componentwise map induced by $\iota$ sends $x:n\to E$ to $i\mapsto \iota(x_i)$.

## D1. `Formalism.UG.P.csSpan_approx`

Let $F,E$ be as in the Setting; the type $n$ is not involved. The parameters are:

- implicit: $F,E$ with their field, number-field, and algebra assumptions;
- explicit: $hA$, a proof of `Formalism.UG.CS.IntAdApprox`;
- explicit: $D:\mathcal O_F$;
- explicit: $hD:D\neq 0$;
- implicit: $s:\mathcal A$;
- explicit: $hs:s\in\mathcal S$.

The conclusion is that there exist $x:E$ and $w\in\mathcal S$ such that $x$ is integral over $\mathbb Z$ and

$$
s=\iota(x)+L_D\,w.
$$

Proof: Apply `Subring.closure_induction` to $s\in\mathcal S$, using the description of $\mathcal S=\mathrm{tensInt}(\cdots)$ as the closure of the union of two generating families: elements of the form $a\otimes 1$ with $a\in \mathrm{intOE}(E)$, and elements of the form $1\otimes y$ with $y\in\mathrm{intAd}(F)$.

For a generator $a\otimes 1$, write $a=\mathrm{algebraMap}_{\mathcal O_E\to E}(e)$ with $e\in\mathcal O_E$. Choose $x=a$, which is integral over $\mathbb Z$, and $w=0$. For a generator $1\otimes y$, apply the hypothesis $hA$ to $D$ and $y$, obtaining $r:\mathcal O_F$ and $y'\in\mathrm{intAd}(F)$ with

$$
y=\mathrm{algebraMap}_{\mathcal O_F\to\mathbb A_F^{\mathrm{fin}}}(r)
  +\mathrm{algebraMap}_{\mathcal O_F\to\mathbb A_F^{\mathrm{fin}}}(D)\,y'.
$$

Then $1\otimes y=\iota(\mathrm{algebraMap}_{\mathcal O_F\to E}(r))+L_D(1\otimes y')$. The first element is integral over $\mathbb Z$, and $1\otimes y'\in\mathcal S$ by `Formalism.UG.P.levelaf_tmul_mem`. The identification $L_D(1\otimes y')$ uses `Formalism.UG.P.adelstab_incl_C`.

The zero and one cases are immediate with $x=0$ or $x=1$ and $w=0$. For addition and negation, use integrality under sums and negatives and the additive closure of $\mathcal S$. For multiplication, if

$$
s_1=\iota(x_1)+L_Dw_1,\qquad s_2=\iota(x_2)+L_Dw_2,
$$

then

$$
s_1s_2=\iota(x_1x_2)
+L_D\bigl(w_1\iota(x_2)+\iota(x_1)w_2+L_Dw_1w_2\bigr).
$$

The element $x_1x_2$ is integral over $\mathbb Z$. The term in parentheses lies in $\mathcal S$: $w_1,w_2\in\mathcal S$, $\iota(x_1),\iota(x_2)\in\mathcal S$ by `Formalism.UG.P.adelstabL_incl_int`, and $L_D\in\mathcal S$ by `Formalism.UG.P.levelafC_mem`.

## D2. `Formalism.UG.P.csSpan_fwd`

Let $F,E,n$ be as in the Setting. The parameters are:

- implicit: $F,E,n$ and their field, number-field, algebra, finiteness, and decidable-equality assumptions;
- explicit: $\Lambda:\mathrm{Submodule}(\mathcal O_E,n\to E)$;
- explicit: $g\in GL_n(\mathcal A)$;
- explicit: $u:n\to\mathcal A$;
- explicit: $hu$, the hypothesis that

$$
u\in \mathrm{span}_{\mathcal S}\bigl(\iota(\mathrm{globLat}_g(\Lambda))\bigr),
$$

where $\iota$ is applied componentwise.

The conclusion is

$$
(g^{-1})\cdot u\in \mathrm{latS}_{\mathcal S}(\Lambda),
$$

where $g^{-1}$ is the inverse in $GL_n(\mathcal A)$ and $\cdot$ is matrix-vector multiplication over $\mathcal A$.

Proof: Define the $\mathcal S$-linear map $\Phi:\mathcal A^n\to\mathcal A^n$ by $v\mapsto (g^{-1})\cdot v$. One shows that the $\mathcal S$-span of the componentwise $\iota$-image of $\mathrm{globLat}_g(\Lambda)$ is contained in the preimage under $\Phi$ of $\mathrm{latS}_{\mathcal S}(\Lambda)$. Indeed, for a generator $\iota(x)$ with $x\in\mathrm{globLat}_g(\Lambda)$, the defining membership condition for `Formalism.UG.CS.globLat` gives

$$
\Phi(\iota(x))=(g^{-1})\cdot\iota(x)\in\mathrm{latS}_{\mathcal S}(\Lambda).
$$

Hence the whole span is contained in $\Phi^{-1}(\mathrm{latS}_{\mathcal S}(\Lambda))$, by `Submodule.span_le`. Applying this containment to $hu$ gives the desired conclusion.

## D3. `Formalism.UG.P.csSpan_back`

Let $F,E,n$ be as in the Setting. The parameters are:

- explicit: $hA$, a proof of `Formalism.UG.CS.IntAdApprox`;
- explicit: $\Lambda:\mathrm{Submodule}(\mathcal O_E,n\to E)$;
- explicit: $hfin$, the assumption that $\Lambda$ is finite as an $\mathcal O_E$-module;
- explicit: $hspan$, the assumption that the $E$-linear span of the underlying set of $\Lambda$ is all of $E^n$;
- explicit: $g\in GL_n(\mathcal A)$;
- explicit: $u:n\to\mathcal A$;
- explicit: $hu$, the hypothesis that

$$
(g^{-1})\cdot u\in \mathrm{latS}_{\mathcal S}(\Lambda).
$$

The conclusion is

$$
u\in \mathrm{span}_{\mathcal S}\bigl(\iota(\mathrm{globLat}_g(\Lambda))\bigr),
$$

with componentwise $\iota$.

Proof: The proof proceeds in several steps.

1. Apply `Formalism.UG.P.adelstabL_lower` to $\Lambda$ and $hspan$. This gives $c_1\neq 0$ such that for every $v:n\to\mathcal A$ whose coordinates all lie in $\mathcal S$, the vector with coordinates $L_{c_1}v_i$ lies in $\mathrm{latS}_{\mathcal S}(\Lambda)$.

2. Apply `Formalism.UG.P.adelstabL_upper` to $\Lambda$ and $hfin$. This gives $c_2\neq 0$ such that for every $v\in\mathrm{latS}_{\mathcal S}(\Lambda)$ and every coordinate $i$, one has $L_{c_2}v_i\in\mathcal S$.

3. Apply `Formalism.UG.P.levelaf_exists_denom` to $g$. This gives $d\neq 0$ and $c\in\mathcal S$ with underlying element $L_d$, such that $c\cdot g$ and $c\cdot g^{-1}$ have all entries in $\mathcal S$. Then `Formalism.UG.P.adelstab_entries` applied to $g$ and to $g^{-1}$ gives, for all $i,j$,

$$
L_d\,g_{ij}\in\mathcal S,\qquad L_d\,(g^{-1})_{ij}\in\mathcal S.
$$

4. Put $w=(g^{-1})\cdot u$. By $hu$, $w\in\mathrm{latS}_{\mathcal S}(\Lambda)$. Since $u=g\cdot w$, for each $i$,

$$
u_i=\sum_j g_{ij}w_j.
$$

Using step 3 and step 2, every summand in

$$
L_{d c_2}u_i=L_{d c_2}\sum_j g_{ij}w_j
$$

lies in $\mathcal S$. Hence $L_{d c_2}u_i\in\mathcal S$ for all $i$.

5. For any $v:n\to\mathcal A$ with all $v_i\in\mathcal S$, one shows

$$
(g^{-1})\cdot (L_{c_1d}v)\in\mathrm{latS}_{\mathcal S}(\Lambda).
$$

Indeed, coordinate $i$ of the left-hand side equals

$$
L_{c_1}\sum_j \bigl(L_d(g^{-1})_{ij}\bigr)v_j.
$$

The inner sum has all coordinates in $\mathcal S$ by step 3 and $v_j\in\mathcal S$, so step 1 gives the claimed membership.

6. For each coordinate $i$, apply `Formalism.UG.P.csSpan_approx` to the element $L_{d c_2}u_i\in\mathcal S$, with the nonzero integer-of-$F$ element $d c_2(c_1d)$. This gives $x'_i:E$, integral over $\mathbb Z$, and $w_i\in\mathcal S$ such that

$$
L_{d c_2}u_i=\iota(x'_i)+L_{d c_2(c_1d)}w_i.
$$

Set $\alpha=\mathrm{algebraMap}_{\mathcal O_F\to E}(d c_2)$. Since $d c_2\neq 0$, $\alpha\neq 0$ by `Formalism.UG.P.adelstab_algebraMap_ne_zero`, so $\iota(\alpha)=L_{d c_2}$ is a unit. Dividing the displayed equality by $L_{d c_2}$, and writing $x_i=x'_i/\alpha$, gives

$$
u_i=\iota(x_i)+L_{c_1d}w_i.
$$

Thus $u=\iota(x)+L_{c_1d}w$ componentwise.

7. Show that $x\in\mathrm{globLat}_g(\Lambda)$. From the previous equality,

$$
\iota(x)=u-L_{c_1d}w.
$$

Applying $(g^{-1})\cdot(-)$,

$$
(g^{-1})\cdot\iota(x)
=(g^{-1})\cdot u-(g^{-1})\cdot(L_{c_1d}w).
$$

The first term lies in $\mathrm{latS}_{\mathcal S}(\Lambda)$ by $hu$. The second lies in $\mathrm{latS}_{\mathcal S}(\Lambda)$ by step 5 applied to $w$, since every $w_i\in\mathcal S$. Hence the difference lies in $\mathrm{latS}_{\mathcal S}(\Lambda)$, which is precisely the defining condition for $x\in\mathrm{globLat}_g(\Lambda)$.

8. Let $\beta=\mathrm{algebraMap}_{\mathcal O_F\to E}(c_1d)$. For each $k$, let $e_k:n\to E$ be the vector with $\beta$ in coordinate $k$ and $0$ elsewhere. Then $e_k\in\mathrm{globLat}_g(\Lambda)$. Indeed, $\iota(e_k)=L_{c_1d}\cdot v_k$, where $v_k$ is the vector with $1$ in coordinate $k$ and $0$ elsewhere. Since $v_k$ has all coordinates in $\mathcal S$, step 5 gives $(g^{-1})\cdot\iota(e_k)\in\mathrm{latS}_{\mathcal S}(\Lambda)$.

9. Finally,

$$
u=\iota(x)+\sum_k w_k\bullet\iota(e_k),
$$

where the scalar $w_k\in\mathcal S$ acts on the vector. At coordinate $i$, only the $k=i$ term survives and it equals $w_iL_{c_1d}$, matching the expression from step 6. The first summand lies in the $\mathcal S$-span because $x\in\mathrm{globLat}_g(\Lambda)$; each summand lies in the span because $e_k\in\mathrm{globLat}_g(\Lambda)$ and $w_k\in\mathcal S$. Therefore $u$ lies in the stated span.

## D4. `Formalism.UG.P.span_recovery_of_integral_adelic_approx`

The only parameter is explicit: $hIntAdApprox$, a proof of `Formalism.UG.CS.IntAdApprox`. The conclusion is the proposition `Formalism.UG.CS.SpanRecover`.

Proof: Unfold the universal statement `Formalism.UG.CS.SpanRecover`, introducing arbitrary admissible $F,E,n,\Lambda,g,u$ together with the finiteness and spanning hypotheses. The required equivalence is proved in two directions. The forward direction is exactly `Formalism.UG.P.csSpan_fwd`. The reverse direction is exactly `Formalism.UG.P.csSpan_back`, applied with the given hypothesis $hIntAdApprox$, the finiteness assumption on $\Lambda$, and the spanning assumption on $\Lambda$. Hence the equivalence holds for all such data, which is `Formalism.UG.CS.SpanRecover`.
