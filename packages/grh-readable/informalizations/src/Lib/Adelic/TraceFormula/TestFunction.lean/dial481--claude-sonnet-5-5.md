---
module: "src/Lib/Adelic/TraceFormula/TestFunction.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "37cdaca6362bb3d96605a00203ae9d8d7aeb09580be076099e3d1fca984c0def", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 12, "verified": 5, "wrong": 2}
---

# Setting

All declarations live in the namespace `New`. The namespaces `NumberField`, `Polynomial`, `Matrix`, `Finset`, `IsLocalRing` and `Multiplicative` are open.

**Section "Group".** There is a type $G$ in `Type` (not an arbitrary universe). It is a group with a topology, a topological group, and Hausdorff ($T_2$).

**Section "Radical".** There are types $n,k$, both in `Type`. The type $n$ is finite with decidable equality, and $k$ is a commutative ring. There is also an explicit variable $T$, a finite subset of $n$.

**Final part.** There are types $E,n$, both in `Type`. The type $E$ is a number field that is a CM field, and $n$ is finite with decidable equality. A finite place $w$ of $E$ (`FinPlace E`) is an implicit variable.

Noncomputability is stated in each item. Two lemmas (D14 and D19) omit the CM-field hypothesis on $E$.

---

## D1. `New.TestFunction` (abbrev)

For a topological space $G$ in `Type`, `TestFunction G` is the $\mathbb C$-submodule of the space of functions $G\to\mathbb C$ given by `schwartzBruhat` applied to the whole space. It consists of the locally constant, compactly supported functions, with no further support condition.

## D2. `New.TestFunction.comp_mul_mem` (theorem)

Hypotheses: $f:G\to\mathbb C$ with $f\in$ `TestFunction G`, and $a,b\in G$.

Conclusion: the function $x\mapsto f(a^{-1}xb)$ lies in `TestFunction G`.

Proof: apply `schwartzBruhat.comp` to the hypothesis on $f$.
- The map $x\mapsto a^{-1}xb$ is paired with $x\mapsto a(xb^{-1})$.
- The second map is a left inverse of the first, which is a pure group identity.
- The maps-to condition between the two whole spaces is trivial.
- The continuity conditions follow from $G$ being a topological group.

## D3. `New.TestFunction.translate` (def)

This is a representation of $G\times G$ on `TestFunction G` over $\mathbb C$. The element $(g_1,g_2)$ sends $f$ to $x\mapsto f(g_1^{-1}xg_2)$.

It is the restriction to the submodule of the linear map "precompose with $x\mapsto g_1^{-1}xg_2$". D2 shows the submodule is preserved. The identity axiom and multiplicativity are checked by extensionality and simplification, using associativity of multiplication in $G$.

## D4. `New.TestFunction.translate_apply` (theorem)

Hypotheses: $g\in G\times G$, $f\in$ `TestFunction G`, $x\in G$.

Conclusion: $(\mathrm{translate}(g)f)(x)=f(g_1^{-1}xg_2)$.

Proof: it holds by definitional unfolding of D3.

## D5. `New.TestFunction.indicator` (def, noncomputable)

Parameters: a subgroup $K\le G$, a proof that $K$ is open, and a proof that $K$ is compact.

It is the element of `TestFunction G` whose underlying function is the indicator function of $K$, with constant value $1$. The membership proof has three parts.
- Local constancy: $K$ is open and a subgroup, hence closed, so it is clopen. The indicator of a clopen set is locally constant.
- Compact support: the function vanishes off $K$ and $K$ is compact.
- The support condition is vacuous, since the whole space is allowed.

## D6. `New.convIndicator` (def, noncomputable)

Parameters: $K$, openness and compactness proofs, as in D5.

It is a $\mathbb C$-linear map from the monoid algebra $\mathbb C[G]$ to `TestFunction G`. Let $\rho$ be the representation of $G$ on `TestFunction G` obtained by composing `translate` with the inclusion $g\mapsto(g,1)$. Let $\tilde\rho:\mathbb C[G]\to\mathrm{End}(\texttt{TestFunction } G)$ be the induced algebra homomorphism. Then $a\mapsto\tilde\rho(a)(\mathbf 1_K)$, where $\mathbf 1_K$ is the element of D5.

## D7. `New.convIndicator_single` (theorem)

Stated with classical decidability. Hypotheses: $K$, openness and compactness proofs, $b\in G$, $c\in\mathbb C$, $x\in G$.

Conclusion: the value at $x$ of `convIndicator` applied to the basis element $c\cdot b$ of $\mathbb C[G]$ equals $c$ if $b^{-1}x\in K$, and $0$ otherwise.

Proof: unfold `convIndicator`, `TestFunction.indicator` and the indicator's definition, then simplify.

## D8. `New.convIndicator_single_mul` (theorem)

Hypotheses: $K$, openness and compactness proofs, $b\in G$, $c\in\mathbb C$, $a\in\mathbb C[G]$, $x\in G$.

Conclusion: the value at $x$ of `convIndicator` applied to $(c\cdot b)*a$ equals $c$ times the value at $b^{-1}x$ of `convIndicator` applied to $a$.

Proof: unfold `convIndicator` and simplify.

## D9. Instance: smoothness of `TestFunction.translate`

Hypothesis: $G$ is weakly locally compact.

Conclusion: the representation `translate` of $G\times G$ satisfies `IsSmoothRep`. That is, for each $f$ there is a neighbourhood of $1$ in $G\times G$ on which $\mathrm{translate}(g)f=f$.

Proof:
1. Apply `schwartzBruhat.isLocallyConstant_curry` to the membership of $f$. The two maps are $((g_1,g_2),x)\mapsto g_1^{-1}xg_2$ and $((g_1,g_2),x)\mapsto g_1(xg_2^{-1})$, and the inverse relation is a group identity. This shows that $g\mapsto(x\mapsto f(g_1^{-1}xg_2))$ is locally constant on $G\times G$.
2. A locally constant function agrees with its value at $1$ on a neighbourhood of $1$.
3. For such $g$, comparing the two functions pointwise gives $\mathrm{translate}(g)f=f$.

## D10. `New.coordProjector` (def, noncomputable)

For a finite subset $T\subseteq n$ (explicit; $k$ and $n$ implicit), it is the diagonal matrix in $M_n(k)$ whose $i$-th diagonal entry is $1$ if $i\in T$ and $0$ otherwise.

## D11. `New.isIdempotentElem_coordProjector` (theorem)

For every $T$, the matrix `coordProjector T` over $k$ is idempotent.

Proof: unfold the definitions and simplify. The diagonal entries are $0$ or $1$, so their squares equal themselves. Conjunctions of membership conditions are collapsed by `ite_and`.

## D12. `New.map_radicalHom_coordProjector` (theorem)

Hypotheses: $T$ (explicit), a commutative ring $k'$ in `Type`, a ring homomorphism $f:k\to k'$, and $Z\in M_n(k)$.

Conclusion: let $P_T$ be `coordProjector T` and $\epsilon$ the proof of D11. Applying the induced map $GL_n(k)\to GL_n(k')$ to `radicalHom ε (ofAdd Z)` gives `radicalHom ε' (ofAdd (f Z))`. Here $\epsilon'$ is the same idempotency proof over $k'$, and $f Z$ is $Z$ with $f$ applied entrywise.

Proof: compare underlying matrices. Using `coe_radicalHom`, the formula $1+\epsilon Y(1-\epsilon)$, entrywise application of $f$ to sums and differences, and the commutation of $f$ with the two-valued diagonal entries, both sides agree.

## D13. `New.IsCuspidalAt` (def)

Parameters (explicit): a proof `hw` that $w$ is split, and $\varphi\in$ `TestFunction (Gf E n)`. The result is a proposition.

It says: for every finite $T\subseteq n$ with $T\ne\emptyset$ and $T\ne n$, every $t\in GL_n(\mathrm{ResField}\,w)$, and every function $\ell: M_n(\mathrm{ResField}\,w)\to \texttt{localIntGL}\ n\ w$, the following holds. Suppose that for all matrices $Z$
$$\mathrm{reduceGL}(\ell(Z))=\mathrm{radicalHom}(P_T)(Z)\cdot t .$$
Then for every $g\in G_f$ (`Gf E n`)
$$\sum^{\text{fin}}_{Z\in M_n(\mathrm{ResField}\,w)}\varphi\bigl(g\cdot\mathrm{ofSplitPlace}_{hw}(\ell(Z))\bigr)=0.$$
The sum is a `finsum`, and $\varphi$ is viewed as a function on $G_f$.

## D14. `New.exists_radicalHom_reduceGL_eq` (theorem; CM hypothesis omitted)

Hypotheses: $T\subseteq n$ finite, $Z\in M_n(\mathrm{ResField}\,w)$.

Conclusion: there exist $Y\in M_n(\mathrm{LocField}\,w)$ and a proof that $\mathrm{radicalHom}(P_T)(Y)$ lies in $\texttt{localIntGL}\ n\ w$, such that $\mathrm{reduceGL}$ of that element equals $\mathrm{radicalHom}(P_T)(Z)$.

Proof:
1. Surjectivity of the residue map $\mathrm{LocInt}\,w\to\mathrm{ResField}\,w$, applied entrywise, gives $Y_0\in M_n(\mathrm{LocInt}\,w)$ with entrywise residue $Z$.
2. Let $Y$ be $Y_0$ pushed into $\mathrm{LocField}\,w$ by the inclusion.
3. By D12 with the inclusion, $\mathrm{radicalHom}(P_T)(Y)$ is the image of $\mathrm{radicalHom}(P_T)(Y_0)\in GL_n(\mathrm{LocInt}\,w)$. This gives integrality of it and its inverse, i.e. membership in `localIntGL`.
4. `reduceGL` is the map on $GL_n$ induced by the residue map. D12 for the residue map gives the equality.

## D15. `New.IsCuspidalAt.exists_sum_translate_eq_zero` (theorem)

Hypotheses in order: $hw$ (split), $\varphi\in$ `TestFunction (Gf E n)`, $h\varphi$ stating $\varphi$ is cuspidal at $w$, a finite $T\subseteq n$ with $T\neq\emptyset$ and $T\ne n$.

Conclusion: there exist a finite nonempty type $\iota$ in `Type` and a family $\kappa:\iota\to \mathrm{Multiplicative}(M_n(\mathrm{LocField}\,w))$ such that for every $k\in\texttt{localIntGL}\ n\ w$
$$\sum_{i\in\iota}\mathrm{translate}\bigl(1,\ \mathrm{ofSplitPlace}_{hw}(\mathrm{radicalHom}(P_T)(\kappa_i)\cdot k)\bigr)\varphi=0$$
in `TestFunction (Gf E n)`.

Proof:
1. Choose, for each $Z$, the data $Y_Z$, its integrality proof and its reduction identity from D14.
2. Take $\iota=M_n(\mathrm{ResField}\,w)$. It is finite since the residue field is finite, and nonempty. Take $\kappa_Z=\mathrm{ofAdd}(Y_Z)$.
3. Fix $k$ and check the identity at each $g\in G_f$.
4. Define $\ell(Z)=\langle\mathrm{radicalHom}(P_T)(Y_Z),\text{integrality}\rangle\cdot\langle k,hk\rangle$ in `localIntGL`.
5. Multiplicativity of `reduceGL` and the identity from D14 give $\mathrm{reduceGL}(\ell(Z))=\mathrm{radicalHom}(P_T)(Z)\cdot\mathrm{reduceGL}\langle k,hk\rangle$.
6. Apply the cuspidality hypothesis with $t=\mathrm{reduceGL}\langle k,hk\rangle$. This gives the vanishing of the finsum of $\varphi(g\cdot \mathrm{ofSplitPlace}(\ell(Z)))$.
7. Rewrite the finsum as a finite sum. Using `translate_apply` and multiplicativity of `ofSplitPlace`, this is the desired sum evaluated at $g$.

## D16. `New.IsCuspidalAt.convIndicator_mul` (theorem)

Hypotheses in order: $hw$ (split), $K\le G_f$, openness and compactness proofs of $K$, $a\in\mathbb C[G_f]$, a proof that `convIndicator` of $a$ is cuspidal at $w$, and an explicit $b\in\mathbb C[G_f]$.

Conclusion: `convIndicator` of $b*a$ is cuspidal at $w$.

Proof: introduce $T$, $t$, $\ell$, the reduction hypothesis and $g$. Then induct on $b$ with `MonoidAlgebra.induction_linear`.
- $b=0$. The function is $0$, so the sum vanishes.
- $b=b_1+b_2$. Distributivity and additivity of `convIndicator` split the function into two. The finsum splits by `finsum_add_distrib`, since the index type is finite, and the two induction hypotheses finish.
- $b=c\cdot x$ (basis element). By D8, the function at a point $y$ is $c$ times the value of `convIndicator a` at $x^{-1}y$. Reassociate the product, pull the constant $c$ out of the finsum, and apply the hypothesis on $a$ at the group element $x^{-1}g$ with the same $T,t,\ell$.

## D17. `New.HasSimpleZero` (def)

Parameter (explicit): $g\in GL_n(\mathrm{LocField}\,w)$. It is a proposition: the conjunction of
1. every entry $g_{ij}$ has valuation $\le 1$, and
2. the characteristic polynomial of the matrix over $\mathrm{ResField}\,w$ obtained by applying `residueOrZero` entrywise to $g$ has root multiplicity exactly $1$ at $0$.

## D18. `New.exists_eq_pow_of_monic_of_map_eq_pow` (theorem)

Setting: $R,K$ in `Type`. $R$ is an integrally closed domain, $K$ is a field with an $R$-algebra structure, and $K$ is the fraction field of $R$.

Hypotheses: a monic $p\in R[X]$, a polynomial $Q\in K[X]$, $j\in\mathbb N$ with $j\ne0$, and $p$ mapped to $K[X]$ equals $Q^j$.

Conclusion: there exists $P\in R[X]$ with $p=P^j$.

Proof:
1. $Q$ divides $Q^j$ because $j\neq 0$, and $Q^j$ is the image of the monic $p$.
2. By `IsIntegrallyClosed.eq_map_mul_C_of_dvd` there is $P\in R[X]$ with $\bar P\cdot C(\mathrm{lc}\,Q)=Q$, where $\bar P$ is the image of $P$ in $K[X]$.
3. Taking leading coefficients in the hypothesis, $\mathrm{lc}(Q)^j=\mathrm{lc}(\bar p)=1$ since $p$ is monic.
4. Therefore $\bar p=Q^j=\bar P^{\,j}C(\mathrm{lc}\,Q)^j=\bar P^{\,j}=\overline{P^j}$.
5. Mapping $R[X]\to K[X]$ is injective, because $R\to K$ is injective for a fraction field. Hence $p=P^j$.

## D19. `New.HasSimpleZero.charpoly_ne_pow` (theorem; CM hypothesis omitted)

Hypotheses: $g\in GL_n(\mathrm{LocField}\,w)$ with $g$ having a simple zero (D17), a polynomial $Q\in(\mathrm{LocField}\,w)[X]$, and $j\in\mathbb N$ with $1<j$.

Conclusion: $\mathrm{charpoly}(g)\ne Q^j$.

Proof (by contradiction, classically). Suppose $\mathrm{charpoly}(g)=Q^j$.
1. From D17, all entries of $g$ are integral, and the reduced matrix has characteristic polynomial with root multiplicity $1$ at $0$.
2. Let $M$ be the matrix over $\mathrm{LocInt}\,w$ with the same entries as $g$.
3. Entrywise, `residueOrZero_coe` shows that applying `residueOrZero` to $g$ gives the residue-map image of $M$.
4. $M$ maps to $g$ under the inclusion of $\mathrm{LocInt}\,w$ in $\mathrm{LocField}\,w$. By compatibility of the characteristic polynomial with ring maps (`charpoly_map`) and the assumption, the image of $\mathrm{charpoly}(M)$ in $\mathrm{LocField}\,w[X]$ is $Q^j$.
5. $\mathrm{charpoly}(M)$ is monic and $j\ne0$. $\mathrm{LocInt}\,w$ is an integrally closed domain with fraction field $\mathrm{LocField}\,w$, being a valuation subring of it. Applying D18 gives $P\in(\mathrm{LocInt}\,w)[X]$ with $\mathrm{charpoly}(M)=P^j$.
6. Reduce to the residue field. The characteristic polynomial of the reduced matrix equals $(\bar P)^j$, with $\bar P$ the residue-image of $P$, again by `charpoly_map`. Then `roots_pow`, `Multiset.count_nsmul` and `count_roots` give
$$j\cdot\mathrm{count}_0(\mathrm{roots}\,\bar P)=\text{rootMultiplicity}_0(\mathrm{charpoly}\ \text{of the reduced } g)=1.$$
7. So $j\cdot c=1$ forces $j=1$ (via `Nat.eq_one_of_mul_eq_one_right`), contradicting $1<j$.
