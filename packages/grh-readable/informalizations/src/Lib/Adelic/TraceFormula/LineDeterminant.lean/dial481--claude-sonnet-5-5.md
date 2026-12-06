---
module: "src/Lib/Adelic/TraceFormula/LineDeterminant.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0058079f3856a2063be5edbad8b98641de51fc97e353db4ba43e91b18df68e0d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 19, "verified": 3, "wrong": 4}
---

# Setting

- The module opens the namespaces `Module`, `LinearMap`, `Polynomial` and `InnerProductSpace`. It lies in a `noncomputable section` and in the namespace `New`. The notation $\langle x,y\rangle_{\mathbb C}$ is the inner product of a complex inner product space.
- **First part (generalized eigenspaces).**
  - $B, B'$ are complex vector spaces, with `AddCommGroup` and `Module ℂ` structures. They live in arbitrary universes (`Type*`); they are not required to lie in `Type`.
  - $A, T$ are endomorphisms of $B$, and $A', T'$ are endomorphisms of $B'$ (all `End ℂ _`). These are implicit variables.
  - From D3 onward (after D2), $B$ and $B'$ are also assumed finite-dimensional (`Module.Finite ℂ B`, `Module.Finite ℂ B'`).
  - $\operatorname{maxGenEigenspace}_A(\mu)$ denotes the maximal generalized eigenspace of $A$ for $\mu$, i.e. the union over $k$ of $\ker (A-\mu)^k$.
- **Second part (line relations).**
  - $B, B'$ are redeclared as complex inner product spaces, with `NormedAddCommGroup` and `InnerProductSpace ℂ`. Again they are in arbitrary universes.
  - $d, c$ are real numbers (implicit variables).
  - Inside the namespace `New.LineRelation`, $A,T_p,T_m,e\in\operatorname{End}_{\mathbb C}B$ and $A',T_p',T_m',e'\in \operatorname{End}_{\mathbb C}B'$ are implicit variables.
  - From D22 on, $B$ and $B'$ are finite-dimensional.

---

## D1. `New.restrictGenEigenspace` (abbrev)

Parameters: implicit $A,T\in\operatorname{End}_{\mathbb C}B$; explicit `h : Commute A T` and explicit $\mu\in\mathbb C$.

It is an endomorphism of the $\mathbb C$-module $\operatorname{maxGenEigenspace}_A(\mu)$. It is the restriction of $T$ to that submodule. This makes sense because $T$ commutes with $A$, so it maps the generalized eigenspace into itself (`End.mapsTo_maxGenEigenspace_of_comm`).

## D2. `New.restrictGenEigenspace_pow` (theorem)

Hypotheses: `h : Commute A T`, $\mu\in\mathbb C$, $i\in\mathbb N$.

Conclusion: $(\text{restrictGenEigenspace } h\,\mu)^i=\text{restrictGenEigenspace}\,(h.\mathrm{pow\_right}\ i)\,\mu$. The right side is the restriction of $T^i$, using the commutation of $A$ with $T^i$.

Proof: `End.pow_restrict`, the fact that restriction commutes with powers.

## D3. `New.trace_restrictGenEigenspace_mul` (theorem)

Hypotheses: finite-dimensional $B$, `h : Commute A T`, $\mu\in\mathbb C$.

Conclusion: the trace on $\operatorname{maxGenEigenspace}_A(\mu)$ of the restriction of $A T$ (using commutation of $A$ with $AT$) equals $\mu$ times the trace of the restriction of $T$:
$$\operatorname{tr}\big((AT)|_{E_\mu}\big)=\mu\,\operatorname{tr}\big(T|_{E_\mu}\big).$$

Proof:
1. The restrictions of $T$ and of $A$ commute (`restrict_commute`).
2. The restriction of $AT$ is, definitionally, the product (restriction of $A$)·(restriction of $T$). Commutativity lets one reorder it as (restriction of $T$)·(restriction of $A$).
3. Apply `trace_comp_eq_mul_of_commute_of_isNilpotent` with scalar $\mu$. Its nilpotency hypothesis is that the restriction of $A$ minus $\mu$ is nilpotent, which is `End.isNilpotent_restrict_maxGenEigenspace_sub_algebraMap`.

## D4. `New.trace_restrictGenEigenspace_pow_mul` (theorem)

Hypotheses: finite-dimensional $B$, `h : Commute A T`, $\mu\in\mathbb C$, $l\in\mathbb N$.

Conclusion: $\operatorname{tr}\big((A^lT)|_{E_\mu}\big)=\mu^l\operatorname{tr}\big(T|_{E_\mu}\big)$, where $E_\mu=\operatorname{maxGenEigenspace}_A(\mu)$. Commutation of $A$ with $A^lT$ comes from `Commute.self_pow` and `mul_right`.

Proof: induction on $l$.
- For $l=0$ it is a simplification, since $A^0T=T$ and $\mu^0=1$.
- For the step $l+1$, write $\mu^{l+1}=\mu\cdot\mu^l$ and use the induction hypothesis. Then apply D3 to $A^lT$ in place of $T$. Finally, identify $A^{l+1}T=A\,(A^lT)$ by `pow_succ'` and associativity.

## D5. `New.trace_pow_mul_eq_sum` (theorem)

Hypotheses: finite-dimensional $B$, `h : Commute A T`, a finset $S\subseteq\mathbb C$ (implicit), `hS`: for all $\mu\notin S$, $\operatorname{maxGenEigenspace}_A(\mu)=\bot$, and $l\in\mathbb N$.

Conclusion:
$$\operatorname{tr}_B(A^lT)=\sum_{\mu\in S}\mu^l\,\operatorname{tr}\big(T|_{E_\mu}\big).$$

Proof:
1. The set of $\mu$ with nonzero generalized eigenspace is contained in $S$, hence finite.
2. The generalized eigenspaces are independent and span $B$ (`independent_maxGenEigenspace`, `iSup_maxGenEigenspace_eq_top`), so $B$ is their internal direct sum.
3. $A^lT$ commutes with $A$, so it preserves each generalized eigenspace. By `trace_eq_sum_trace_restrict'`, the trace of $A^lT$ is the sum over the finite set of nonzero eigenspaces of the traces of the restrictions.
4. Enlarge the index set to $S$. Extra terms vanish because the corresponding space is a subsingleton, so the restriction is zero and has trace $0$.
5. Replace each term by $\mu^l\operatorname{tr}(T|_{E_\mu})$ using D4.

## D6. `New.eq_of_sum_pow_mul_eq` (theorem)

Hypotheses: finset $S\subseteq\mathbb C$, functions $a,a':\mathbb C\to\mathbb C$, `h_sum`: for all $l\in\mathbb N$, $\sum_{\mu\in S}\mu^l a(\mu)=\sum_{\mu\in S}\mu^l a'(\mu)$, and $\mu\in S$.

Conclusion: $a(\mu)=a'(\mu)$.

Proof:
1. The monoid homomorphisms $\mathbb N\to\mathbb C$ (as $\text{Multiplicative}\ \mathbb N\to\mathbb C$) given by $l\mapsto\nu^l$ ($\nu\in\mathbb C$) are linearly independent. This follows from `linearIndependent_monoidHom` (independence of distinct characters) composed with the injectivity of $\nu\mapsto$ `powersHom ℂ ν`.
2. The hypothesis says that the two linear combinations $\sum_{\nu\in S}a(\nu)\,\nu^{(\cdot)}$ and $\sum_{\nu\in S}a'(\nu)\,\nu^{(\cdot)}$ agree as functions.
3. Linear independence (`linearIndependent_iff'ₛ`) then gives equality of coefficients on $S$.

## D7. `New.exists_finset_maxGenEigenspace_eq_bot` (theorem)

Hypotheses: $A\in\operatorname{End}B$, $A'\in\operatorname{End}B'$ (explicit), $\mu\in\mathbb C$ (explicit), with $B,B'$ finite-dimensional.

Conclusion: there is a finset $S\subseteq\mathbb C$ with $\mu\in S$, such that for all $\nu\notin S$ both $\operatorname{maxGenEigenspace}_A(\nu)=\bot$ and $\operatorname{maxGenEigenspace}_{A'}(\nu)=\bot$.

Proof: by independence of the generalized eigenspaces (`Submodule.finite_ne_bot_of_iSupIndep`), the sets of $\nu$ with nonzero eigenspace are finite for $A$ and for $A'$. Take $S$ to be $\mu$ together with the union of these two finite sets.

## D8. `New.trace_restrictGenEigenspace_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h : Commute A T`, `h' : Commute A' T'`; `h_trace`: for all $l$, $\operatorname{tr}_B(A^lT)=\operatorname{tr}_{B'}(A'^lT')$; $\mu\in\mathbb C$.

Conclusion: $\operatorname{tr}\big(T|_{E_\mu(A)}\big)=\operatorname{tr}\big(T'|_{E_\mu(A')}\big)$.

Proof: take $S$ from D7 for $\mu$. Apply D6 with $a(\nu)=\operatorname{tr}(T|_{E_\nu(A)})$ and $a'(\nu)=\operatorname{tr}(T'|_{E_\nu(A')})$. The hypothesis of D6 holds because both sides are expressed by D5 (applied to $A,T$ and to $A',T'$) as $\operatorname{tr}(A^lT)$ and $\operatorname{tr}(A'^lT')$, which are equal by `h_trace`.

## D9. `New.trace_restrictGenEigenspace_eq_of_ne_zero` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h`, `h'` as in D8; `h_trace`: for all $l$, $\operatorname{tr}_B(A^{l+1}T)=\operatorname{tr}_{B'}(A'^{l+1}T')$; $\mu\ne0$ (implicit $\mu$, hypothesis `hμ`).

Conclusion: $\operatorname{tr}(T|_{E_\mu(A)})=\operatorname{tr}(T'|_{E_\mu(A')})$.

Proof: cancel the factor $\mu\neq0$. By D3 it suffices to show equality of the traces of the restrictions of $AT$ and $A'T'$. This is D8 applied to $AT$ and $A'T'$, whose hypothesis reads $\operatorname{tr}(A^l\cdot AT)=\operatorname{tr}(A'^l\cdot A'T')$. After rewriting $A^l\cdot AT=A^{l+1}T$, this is `h_trace`.

## D10. `New.trace_restrictGenEigenspace_one` (theorem)

Hypotheses: finite-dimensional $B$, $A\in\operatorname{End}B$ (explicit), $\mu\in\mathbb C$.

Conclusion: the trace on $E_\mu(A)$ of the restriction of the identity (with `Commute.one_right A`) equals $\operatorname{finrank}_{\mathbb C}E_\mu(A)$, cast to $\mathbb C$.

Proof: `trace_one`.

## D11. `New.charpoly_eq_of_finrank_maxGenEigenspace_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h_finrank`: for all $\mu$, $\dim E_\mu(A)=\dim E_\mu(A')$.

Conclusion: $A$ and $A'$ have the same characteristic polynomial.

Proof:
1. The root multiplicity of $\mu$ in the characteristic polynomial equals $\dim E_\mu$ (`finrank_maxGenEigenspace_eq`, with `count_roots`). So the multisets of roots coincide.
2. Over $\mathbb C$ (algebraically closed), a monic polynomial is the product of $(X-r)$ over its roots (`eq_prod_roots_of_monic`). Both characteristic polynomials are monic, so they are equal.

## D12. `New.charpoly_eq_of_trace_pow_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h_trace`: for all $l\in\mathbb N$, $\operatorname{tr}_B(A^l)=\operatorname{tr}_{B'}(A'^l)$.

Conclusion: $A.\mathrm{charpoly}=A'.\mathrm{charpoly}$.

Proof: apply D11. For each $\mu$, injectivity of the cast $\mathbb N\to\mathbb C$ reduces the claim to equality of the dimensions as complex numbers. By D10 these dimensions are the traces of the restriction of the identity. D8 applies with $T=T'=1$: since $A^l\cdot1=A^l$, its hypothesis is `h_trace`.

## D13. `New.finrank_maxGenEigenspace_zero_of_det_ne_zero` (theorem)

Hypotheses: finite-dimensional $B$, $T\in\operatorname{End}B$ with $\det T\ne0$.

Conclusion: $\dim\operatorname{maxGenEigenspace}_T(0)=0$.

Proof: the dimension is the root multiplicity of $0$ in the characteristic polynomial. That multiplicity is zero, since otherwise $0$ is a root, so the constant coefficient is zero. The determinant is $\pm$ that constant coefficient (`det_eq_sign_charpoly_coeff`), so it would vanish, a contradiction.

## D14. `New.charpoly_eq_of_trace_pow_succ_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; $\det T\ne0$; $\det T'\ne0$; `h_trace`: for all $i$, $\operatorname{tr}_B(T^{i+1})=\operatorname{tr}_{B'}(T'^{i+1})$.

Conclusion: $T.\mathrm{charpoly}=T'.\mathrm{charpoly}$.

Proof: apply D11, and for each $\mu$ compare dimensions as complex numbers.
- If $\mu=0$, both dimensions are $0$ by D13.
- If $\mu\ne0$, write the dimensions as traces of the restricted identity (D10). Apply D9 with $A=T$, $A'=T'$ and the identity endomorphisms in the roles of $T,T'$. Its hypothesis reduces to `h_trace` after $\cdot\,1$ is simplified.

## D15. `New.det_one_add_smul_of_isIdempotentElem` (theorem)

Hypotheses: finite-dimensional $B$, $e\in\operatorname{End}B$ idempotent (`IsIdempotentElem e`), $c\in\mathbb C$ (explicit).

Conclusion: $\det(1+c\cdot e)=(1+c)^{\dim\operatorname{range}e}$.

Proof:
1. On $\operatorname{range}e$ the map $1+ce$ acts as multiplication by $1+c$, since $e$ is the identity on its range. So $\operatorname{range}e$ is stable.
2. The restriction of $1+ce$ to $\operatorname{range}e$ is $(1+c)\cdot 1$.
3. The induced map on the quotient $B/\operatorname{range}e$ is the identity, since $e$ maps into the range.
4. Multiplicativity of the determinant along the sub/quotient decomposition (`det_eq_det_mul_det`), together with $\det((1+c)\cdot 1)=(1+c)^{\dim}$ (`det_smul`) and $\det 1=1$, gives the result.

---

## D16. `New.LineRelation` (structure)

A `Prop`-valued structure. Parameters, all explicit: $d,c\in\mathbb R$ and $A,T_p,T_m,e\in\operatorname{End}_{\mathbb C}B$, where $B$ is an implicit complex inner product space. Fields, in order:

1. `d_pos`: $0<d$.
2. `c_pos`: $0<c$.
3. `idem`: $e$ is idempotent.
4. `adjoint`: for all $x,y\in B$, $\langle T_px,y\rangle=\langle x,T_my\rangle$.
5. `mul_eq`: $T_pT_m=d\cdot(1+c\cdot e)$, with $d,c$ cast to $\mathbb C$.
6. `commute_plus`: $A$ commutes with $T_p$.
7. `commute_minus`: $A$ commutes with $T_m$.

## D17. `New.LineRelation.mean_eq` (theorem)

Hypothesis: `h : LineRelation d c A Tp Tm e`.

Conclusion: $e=c^{-1}\cdot\big(d^{-1}\cdot(T_pT_m)-1\big)$.

Proof: substitute `mul_eq`. Cancel $d^{-1}d$ (using $d\ne0$ from `d_pos`) and then cancel the added $1$. Finally cancel $c^{-1}c$ (using `c_pos`).

## D18. `New.LineRelation.commute_mean` (theorem)

Hypothesis: `h : LineRelation d c A Tp Tm e`. Conclusion: $A$ commutes with $e$.

Proof: rewrite $e$ by D17. $A$ commutes with $T_pT_m$ (from the two commutation fields), hence with scalar multiples of it. $A$ also commutes with $1$, hence with the difference, and so with the outer scalar multiple.

## D19. `New.LineRelation.mapsTo_mean` (theorem)

Hypotheses: `h : LineRelation d c A Tp Tm e`; a submodule $H$ (implicit); `h_plus`: $T_p$ maps $H$ into $H$; `h_minus`: $T_m$ maps $H$ into $H$.

Conclusion: $e$ maps $H$ into $H$.

Proof: for $x\in H$, by D17, $ex=c^{-1}(d^{-1}T_p(T_mx)-x)$. This lies in $H$ because $H$ is closed under $T_m$, then $T_p$, scalars, and subtraction.

## D20. `New.LineRelation.restrict` (theorem)

Hypotheses: `h : LineRelation d c A Tp Tm e`; a submodule $H$ (implicit); `hA`, `h_plus`, `h_minus`: $A$, $T_p$, $T_m$ each map $H$ into $H$.

Conclusion: restricting everything to $H$ gives a line relation with the same $d,c$:
$$\text{LineRelation } d\,c\ (A|_H)\ (T_p|_H)\ (T_m|_H)\ (e|_H).$$
Here $e|_H$ uses D19.

Proof, field by field:
- `d_pos` and `c_pos` are inherited.
- `idem`, `mul_eq`: check on each $x\in H$ using the corresponding identity of $h$ applied to $x$.
- `adjoint`: inner products on $H$ are inner products in $B$, so it follows from `h.adjoint`.
- `commute_plus`, `commute_minus`: by `restrict_commute`.

## D21. `New.LineRelation.restrict_maxGenEigenspace` (theorem)

Hypotheses: `h : LineRelation d c A Tp Tm e`; $\alpha\in\mathbb C$.

Conclusion: restricting to $\operatorname{maxGenEigenspace}_A(\alpha)$ gives a line relation
$$\text{LineRelation } d\,c\ (\text{restrictGenEigenspace}\ A\ \alpha)\ (\text{restrictGenEigenspace}\ T_p\ \alpha)\ (\text{restrictGenEigenspace}\ T_m\ \alpha)\ (\text{restrictGenEigenspace}\ e\ \alpha),$$
using the commutations `Commute.refl A`, `h.commute_plus`, `h.commute_minus`, `h.commute_mean`.

Proof: apply D20 with $H=\operatorname{maxGenEigenspace}_A(\alpha)$. The needed stability facts all come from `End.mapsTo_maxGenEigenspace_of_comm`.

## D22. `New.LineRelation.norm_det_sq` (theorem)

Hypotheses: finite-dimensional $B$ and $B'$; `h : LineRelation d c A Tp Tm e`.

Conclusion (real numbers): $\|\det T_p\|^2=d^{\dim B}\,(1+c)^{\dim\operatorname{range}e}$.

Proof:
1. From the `adjoint` field, $T_p^\dagger=T_m$.
2. Since $\mathbb R\to\mathbb C$ is injective, work in $\mathbb C$. There, $\|\det T_p\|^2=\det(T_mT_p)$, using `normDet_eq_norm_det`, $T_p^\dagger=T_m$, and `normDet_sq`.
3. The determinant is multiplicative and $\mathbb C$ is commutative, so $\det(T_mT_p)=\det(T_pT_m)$.
4. By `mul_eq`, `det_smul` and D15, this equals $d^{\dim B}(1+c)^{\dim\operatorname{range}e}$. Finally, cast back to $\mathbb R$.

## D23. `New.LineRelation.det_ne_zero` (theorem)

Hypotheses: finite-dimensional $B$, $B'$; `h : LineRelation d c A Tp Tm e`.

Conclusion: $\det T_p\ne0$.

Proof: it suffices that $\|\det T_p\|^2\neq0$. By D22 this is $d^{\dim B}(1+c)^{\dim\operatorname{range}e}$, which is positive since $d>0$ and $c>0$.

## D24. `New.LineRelation.finrank_range_eq_of_charpoly_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h : LineRelation d c A Tp Tm e`; `h' : LineRelation d c A' Tp' Tm' e'` (same $d,c$); `h_charpoly`: $T_p.\mathrm{charpoly}=T_p'.\mathrm{charpoly}$.

Conclusion: $\dim\operatorname{range}e=\dim\operatorname{range}e'$.

Proof:
1. The dimensions $\dim B$ and $\dim B'$ are the natural degrees of the characteristic polynomials, so they are equal.
2. The determinants are $\pm$ the constant coefficients of the characteristic polynomials (with the sign depending on the dimension), so $\det T_p=\det T_p'$.
3. By D22 for both, $d^{\dim B'}(1+c)^{\dim\operatorname{range}e}=d^{\dim B'}(1+c)^{\dim\operatorname{range}e'}$. Cancel $d^{\dim B'}>0$ to get $(1+c)^{\dim\operatorname{range}e}=(1+c)^{\dim\operatorname{range}e'}$.
4. Since $1+c>1$, the map $n\mapsto(1+c)^n$ is injective (`pow_right_injective₀`), giving the claim.

## D25. `New.LineRelation.finrank_range_restrictGenEigenspace_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h`, `h'` line relations with the same $d,c$ on $B$ and $B'$; `h_trace`: for all $l,i\in\mathbb N$, $\operatorname{tr}_B(A^{l+1}T_p^{i+1})=\operatorname{tr}_{B'}(A'^{l+1}T_p'^{i+1})$; $\alpha\in\mathbb C$ with $\alpha\neq0$.

Conclusion: the restriction of $e$ to $\operatorname{maxGenEigenspace}_A(\alpha)$ and the restriction of $e'$ to $\operatorname{maxGenEigenspace}_{A'}(\alpha)$ have ranges of equal dimension.

Proof:
1. Show that the restrictions of $T_p$ and $T_p'$ to the $\alpha$-generalized eigenspaces have equal characteristic polynomials. Use D14. Its determinant hypotheses come from D23 applied to the restricted line relations of D21.
2. For D14's trace hypothesis, rewrite $(T_p|)^{i+1}$ as the restriction of $T_p^{i+1}$ using D2. Then apply D9 with $T=T_p^{i+1}$, $T'=T_p'^{i+1}$ and `h_trace l i`, using $\alpha\ne0$.
3. Conclude by D24 applied to the two restricted line relations (D21), using the equality of characteristic polynomials.

## D26. `New.LineRelation.trace_mul_mean_eq` (theorem)

Hypotheses: finite-dimensional $B,B'$; `h`, `h'` line relations (same $d,c$) on $B$ and $B'$; `h_trace`: for all $l,i\in\mathbb N$, $\operatorname{tr}_B(A^{l+1}T_p^{i+1})=\operatorname{tr}_{B'}(A'^{l+1}T_p'^{i+1})$.

Conclusion: $\operatorname{tr}_B(Ae)=\operatorname{tr}_{B'}(A'e')$.

Proof:
1. Take $S$ from D7 (for $A,A'$ and $\mu=0$). Write $A=A^1$ and $A'=A'^1$. Apply D5 twice, with $T=e$ using `h.commute_mean` and $T'=e'$ using `h'.commute_mean`, both with $l=1$. This turns both traces into sums over $S$ of $\alpha\cdot\operatorname{tr}(e|_{E_\alpha})$ and $\alpha\cdot\operatorname{tr}(e'|_{E_\alpha})$.
2. Compare the sums termwise. For $\alpha=0$ both terms vanish because of the factor $0$.
3. For $\alpha\neq0$, the restriction of $e$ to $E_\alpha(A)$ is idempotent, by D21. So its trace equals the dimension of its range (`IsProj.trace` for the projection onto the range). The same holds for $e'$.
4. Those dimensions agree by D25, since $\alpha\ne0$.
