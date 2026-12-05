---
module: "src/Formalism/LocalToGlobal/Divisibility/ClassSumLemmas.lean"
declarations: ["Formalism.L2.DIV.CSD.mem_Forms", "Formalism.L2.DIV.CSD.I_apply", "Formalism.L2.DIV.CSD.I_injective", "Formalism.L2.DIV.CSD.I_onto", "Formalism.L2.DIV.CSD.I_eq_sum", "Formalism.L2.DIV.CSD.csum_sum", "Formalism.L2.DIV.CSD.isClassSum", "Formalism.L2.DIV.CSD.wt_pos", "Formalism.L2.DIV.CSD.wt_dvd_DGam", "Formalism.L2.DIV.CSD.DGam_pos", "Formalism.L2.DIV.CSD.basis_eq", "Formalism.L2.DIV.CSD.basis_rat"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "012eec10c99e22a73032cfd60b60c7a0beafdd7276f9b4982b7dc1bf6606dbe6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 0, "verified": 12, "wrong": 0}
---

# Setting

Throughout this module, $K$ is a type in `Type` (universe 0), equipped with a field structure, a number-field structure, and a star-ring structure. These assumptions are implicit. Fix an explicit object $S$ of type `Formalism.L2.DIV.CSD K`; the structure `CSD K` itself lives in `Type 1`. The fields $S.Cl$, $S.V$, $S.\iota V$, and each $S.Gam c$ are types in `Type` (universe 0). The module is a noncomputable section in the namespace `Formalism.L2.DIV.CSD`; it opens `Formalism.DivisionValues`, `Module`, `NumberField`, and `IsDedekindDomain`, and scopes `Matrix` and `ComplexOrder`. All twelve declarations below are theorems in this context. In each theorem, $K$ and the typeclass assumptions are implicit parameters, $S$ is an explicit parameter, and any additional argument shown in the statement is explicit. The notation `star` denotes the star operation on $K$. The fields and definitions used below, such as `S.Forms`, `S.dim`, `S.basis`, `S.I`, `S.csum`, `S.H`, `S.wt`, `S.DGam`, `S.HasRatBasis`, and `S.IsRat`, are as given in the reference material.

D1. `Formalism.L2.DIV.CSD.mem_Forms`

For every $f : S.Cl \to S.V$, one has

$$
f \in S.Forms \iff \forall c\ (\gamma : S.Gam\,c),\ S.\rho\,c\,\gamma\,(f\,c)=f\,c.
$$

Proof: this is exactly the defining carrier condition of `S.Forms`; the proof is `Iff.rfl`. No earlier declaration is used.

D2. `Formalism.L2.DIV.CSD.I_apply`

For every $x : \mathrm{Fin}\,S.dim \to K$,

$$
S.I\,x = \bigl((S.basis.equivFun.symm\,x : S.Forms) : S.Cl \to S.V\bigr).
$$

Here `S.basis` is a $K$-basis of `S.Forms` indexed by $\mathrm{Fin}\,S.dim$, `equivFun.symm` sends a coordinate vector to the corresponding element of `S.Forms`, and `S.I` is the inclusion of `S.Forms` into $S.Cl \to S.V$ composed with that inverse coordinate equivalence. Proof: `rfl`. No earlier declaration is used.

D3. `Formalism.L2.DIV.CSD.I_injective`

The map $S.I$ is injective:

$$
\operatorname{Injective}(S.I).
$$

Proof: if $S.I\,x = S.I\,y$, then by subtype extensionality the two elements
$(S.basis.equivFun.symm\,x)$ and $(S.basis.equivFun.symm\,y)$ of `S.Forms` are equal. Since `S.basis.equivFun.symm` is an equivalence, in particular injective, it follows that $x=y$. This uses the definition of `S.I`, subtype extensionality, and injectivity of the basis coordinate equivalence.

D4. `Formalism.L2.DIV.CSD.I_onto`

For every $f : S.Cl \to S.V$,

$$
(\exists x : \mathrm{Fin}\,S.dim \to K,\ S.I\,x=f)
\iff
\forall c\ (\gamma : S.Gam\,c),\ S.\rho\,c\,\gamma\,(f\,c)=f\,c.
$$

Proof: forward, if $f=S.I\,x$, then the corresponding element of `S.Forms` is invariant, which gives the displayed condition. Backward, if the condition holds, then $f$ lies in `S.Forms` by definition; take $x$ to be the coordinate vector of this element under `S.basis.equivFun`. Then D2 gives $S.I\,x=f$. This uses D2 and the defining condition of `S.Forms`.

D5. `Formalism.L2.DIV.CSD.I_eq_sum`

For every $x : \mathrm{Fin}\,S.dim \to K$,

$$
S.I\,x
=
\sum_{i:\mathrm{Fin}\,S.dim} x_i \bullet (S.basis\,i : S.Cl \to S.V),
$$

where the scalar action is that on $S.Cl \to S.V$. Proof: rewrite `S.I` using D2, then use the basis reconstruction formula
$S.basis.equivFun.symm\,x = \sum_i x_i \bullet S.basis\,i$, and simplify. This uses D2 and `Basis.equivFun_symm_apply`.

D6. `Formalism.L2.DIV.CSD.csum_sum`

For every $x,y : \mathrm{Fin}\,S.dim \to K$,

$$
S.csum\,(S.I\,x)\,(S.I\,y)
=
\sum_{i}\sum_{j} \operatorname{star}(x_i)\, S.H_{ij}\, y_j .
$$

Here

$$
S.csum\,f\,g = \sum_c (S.wt\,c : K)^{-1}\, S.pair\,(f\,c)\,(g\,c),
$$

and

$$
S.H_{ij}=S.csum\,(S.basis\,i)\,(S.basis\,j).
$$

Proof: replace $S.I\,x$ and $S.I\,y$ by the finite sums from D5. Expand `S.csum` as the sum over $c$. Use additivity and star-semilinearity in the first argument and linearity in the second argument of `S.pair` to pull sums and scalars out. Interchange finite sums so that the $c$-sum is innermost. The inner $c$-sum is exactly $S.H_{ij}$ by definition. Finally ring collects the summand as $\operatorname{star}(x_i)S.H_{ij}y_j$. This uses D5, the definitions of `S.csum` and `S.H`, the semilinearity of `S.pair`, commutativity of finite sums, and ring rearrangement.

D7. `Formalism.L2.DIV.CSD.isClassSum`

The matrix $S.H$, the map $S.I$, the pairing $S.pair$, and the weight function $S.wt$ satisfy the class-sum identity:

$$
\operatorname{IsClassSum}(S.H,S.I,S.pair,S.wt).
$$

Equivalently, for all $x,y : \mathrm{Fin}\,S.dim \to K$,

$$
\operatorname{hform}(S.H,x,y)
=
\sum_c (S.wt\,c : K)^{-1}\, S.pair\,(S.I\,x\,c)\,(S.I\,y\,c).
$$

Proof: fix $x,y$. D6 gives

$$
S.csum\,(S.I\,x)\,(S.I\,y)
=
\sum_i\sum_j \operatorname{star}(x_i)\,S.H_{ij}\,y_j.
$$

Unfolding `S.csum` turns the left side into the required class sum. Rewriting by D6, then unfolding the matrix bilinear form `hform` and simplifying, gives the same double sum; ring matches the summands. This uses D6 and the formula for `hform`.

D8. `Formalism.L2.DIV.CSD.wt_pos`

For every $c : S.Cl$,

$$
0 < S.wt\,c.
$$

Since $S.wt\,c=\operatorname{card}(S.Gam\,c)$, and $S.Gam\,c$ is a finite group, it is nonempty, so its cardinality is positive. Proof: `Fintype.card_pos`. No earlier declaration is used.

D9. `Formalism.L2.DIV.CSD.wt_dvd_DGam`

For every $c : S.Cl$,

$$
S.wt\,c \mid S.DGam.
$$

Here $S.DGam$ is the least common multiple of all $S.wt$ over the finite set $S.Cl$. Proof: $c$ belongs to the universal finite set, and every member of a finite set divides the lcm of the set; use `Finset.dvd_lcm` with `Finset.mem_univ c`. No earlier declaration is used.

D10. `Formalism.L2.DIV.CSD.DGam_pos`

$$
0 < S.DGam.
$$

Proof: it suffices to show $S.DGam\neq 0$ and apply `Nat.pos_of_ne_zero`. If $S.DGam=0$, unfold `DGam` and use `Finset.lcm_eq_zero_iff` to obtain some $c$ with $S.wt\,c=0$, contradicting D8, which gives $0<S.wt\,c$. This uses D8.

D11. `Formalism.L2.DIV.CSD.basis_eq`

For every proof $h : S.HasRatBasis$,

$$
S.basis = h.choose.
$$

Here $h.choose$ is the basis of `S.Forms` selected by the existential proof $h$, indexed by $\mathrm{Fin}\,S.dim$. The definition of `S.basis` is: if `S.HasRatBasis` holds, use the chosen basis; otherwise use `finBasis K S.Forms`. Proof: unfold `S.basis` and use `dif_pos h`. No earlier declaration is used.

D12. `Formalism.L2.DIV.CSD.basis_rat`

For every proof $h : S.HasRatBasis$ and every $i : \mathrm{Fin}\,S.dim$,

$$
S.IsRat\,(S.basis\,i : S.Cl \to S.V).
$$

Proof: rewrite `S.basis` to $h.choose$ using D11. Then $h.choose_spec\,i$ gives that the chosen basis vector satisfies `S.IsRat`. This uses D11 and the defining property of $h.choose$.
