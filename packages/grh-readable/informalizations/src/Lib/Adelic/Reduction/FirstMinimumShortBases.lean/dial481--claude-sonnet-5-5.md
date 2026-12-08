---
module: "src/Lib/Adelic/Reduction/FirstMinimumShortBases.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "49a53bf4a061678d6ab144c1e81be67ca5191da12d73f14768ef9c0d674f64c2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 48, "undecided": 30, "verified": 7, "wrong": 11}
---

# Account of the module

## Setting

The whole module sits inside a `noncomputable section`. All declarations are in the namespace `New`. Those from D13 onwards are in `New.Space`, except D48, which is stated as `New.Rows.inf_le_firstMinimum_sum`. No type is required to lie in `Type`. Every `Type*` or `Type _` is universe polymorphic.

The module has five parts.

**Part 1: Transference (D1–D5).**
- Open namespaces: `Module`, `Submodule`, `MeasureTheory`, `LinearMap.BilinForm`, `Matrix`.
- Ambient variables: $E$ is a real inner product space, i.e. a normed additive commutative group with `InnerProductSpace ℝ E`.
- For a $\mathbb Z$-submodule $\Lambda\subseteq E$, `dualSubmodule (innerₗ E) Λ` is the dual lattice with respect to the inner product: the set of $y$ with $\langle y,x\rangle\in\mathbb Z$ for all $x\in\Lambda$.

**Part 2: Height (D6–D12).**
- Open: `NumberField`, `Matrix`.
- Variables:
  - $n$ is a finite type with decidable equality.
  - $R$ is a commutative ring with `StarRing`.
  - $m$ is a type.
  - $A$ is an $n\times m$ matrix over $R$.
  - $E$ is a field with `CMType E`, i.e. a CM number field with a chosen complex embedding $\Phi_w$ at each infinite place $w$.
- The unitary group `U J` is $\{g\in GL_n(R): g^{H}Jg=J\}$.
- From D7 on, $s:n\to\mathbb Z^\times$ is a sign vector and $V$ is a `Space E n s`, a structure $(J,x)$ consisting of:
  - a matrix $J$ over $E$,
  - a point $x\in GL_n(\mathbb A)$ with $x^{H}J\,x=\mathrm{stdForm}$ (this is the `gram_point` field).
- `G E s` is the adelic unitary group.

**Part 3: First minimum (D13–D38).**
- Open: `EuclideanSpace`, `Matrix`, `Finset`, `ComplexOrder`, `Norms.L2Operator`, `Prod`.
- Variables: $E$ a field with `CMType`, $n$ finite with decidable equality, $s:n\to\mathbb Z^\times$, and $V$ implicit (unless a lemma re-binds it explicitly). $m$ is a finite type.
- Matrices over $\mathbb C$ carry the $L^2$ operator norm.

**Part 4: Short basis (D39–D47).**
- Open: `NumberField`, `Matrix`, `Submodule`, `Fintype`, `Finset`, `RealInnerProductSpace`, `Prod`.
- Variables: $E,n$ in `Type*`; $E$ a field with `CMType`; $n$ finite with decidable equality; $s$; $V$ explicit; $N:\mathbb N$ with `NeZero N`.
- $\langle\cdot,\cdot\rangle$ denotes the real inner product on a complex Euclidean space (the real part of the complex inner product).
- $\Phi_w$ is the chosen embedding at $w$, and $\mathcal O_E$ is the ring of integers.

**Part 5: First minimum of a sum (D48).** A single lemma. It opens `Function`, `New`, `Space`, `EuclideanSpace`.

I write $\mathrm{vp}$ for `vecAtPoint`. $V.\mathrm{vp}(y)$ is the adelic vector $x^{-1}\cdot(\text{toAdele}\circ y)$. For an adele, `.1` is the family of its infinite components and `.2` is its finite part. $\hat O$ is the ring of integral finite adeles.

---

## D1. `New.minkowski_pow_le_abs_det`

Hypotheses, in order:
- $[\mathrm{Module.Finite}\ \mathbb R\ E]$;
- $\rho>0$ (explicit);
- $m\in\mathbb N$ with $0<m$ (explicit);
- $o$, an orthonormal basis of $E$ indexed by `Fin m` (implicit);
- $b$, a real basis of $E$ indexed by `Fin m` (implicit);
- `h_long`: every nonzero $y\in\operatorname{span}_{\mathbb Z}\{b_i\}$ has $\rho\le\|y\|$.

Conclusion: $(\rho/\sqrt m)^m\le\left|\det\big(o.\mathrm{repr}(b_i)_j\big)_{i,j}\right|$.

Proof.
1. Transport $b$ to $c$, a basis of $\mathbb R^m$, using the coordinates of $o$.
2. Any nonzero lattice vector has sup-norm of coordinates at least $\rho/\sqrt m$. Indeed $\|y\|$ is the Euclidean norm of its coordinates, which is at most $\sqrt m$ times the sup norm.
3. So the open sup-norm ball of radius $\rho/\sqrt m$ contains no nonzero point of $\operatorname{span}_{\mathbb Z}c$.
4. The lattice is countable. Minkowski's convex body theorem (`exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure`), applied to the fundamental domain of $c$, gives $\operatorname{vol}(\text{ball})\le \operatorname{vol}(\text{fund. domain})\cdot 2^m$.
5. The ball has volume $(\rho/\sqrt m)^m2^m$, and the fundamental domain has volume $|\det|$ (`ZSpan.volume_fundamentalDomain`).
6. Cancelling $2^m$ gives the claim.

## D2. `New.span_eq_top_of_le_norm_dual`

Hypotheses: $\Lambda:\mathrm{Submodule}\ \mathbb Z\ E$ (explicit); $[\mathrm{Module.Finite}\ \mathbb R\ E]$; $\rho>0$; `h_dual`: every nonzero $y$ in the dual submodule of $\Lambda$ has $\rho\le\|y\|$.

Conclusion: $\operatorname{span}_{\mathbb R}\Lambda=E$.

Proof.
1. Every element of $(\operatorname{span}_{\mathbb R}\Lambda)^\perp$ lies in the dual submodule, since it pairs to $0\in\mathbb Z$ with $\Lambda$.
2. Hence all its nonzero elements have norm $\ge\rho$, so the orthogonal complement is a discrete topological space.
3. A discrete real vector subspace is preconnected, hence a subsingleton. So the complement is $\bot$, and the span is $\top$.

## D3. `New.weak_transference`

Hypotheses: $\Lambda$ (explicit); $[\mathrm{Module.Finite}\ \mathbb R\ E]$; $\rho>0$; `h_dual` as in D2; $0<\operatorname{finrank}_{\mathbb R}E$.

Conclusion: there is $b\in\Lambda$, $b\ne0$, with $\|b\|<2\operatorname{finrank}_{\mathbb R}E/\rho$.

Proof. Write $d=\operatorname{finrank}_{\mathbb R}E$ and argue by contradiction: all nonzero $b\in\Lambda$ have $\|b\|\ge 2d/\rho$.
1. Then $\Lambda$ is discrete, and by D2 it spans $E$. So it is a $\mathbb Z$-lattice.
2. Choose a $\mathbb Z$-basis $b$ of $\Lambda$ indexed by `Fin d`; the rank equals $d$.
3. The inner product is nondegenerate. Let $b'$ be the dual basis, so the dual submodule is $\operatorname{span}_{\mathbb Z}b'$ (`dualSubmodule_span_of_basis`).
4. Take the matrices $A,A'$ of coordinates of $b,b'$ in an orthonormal basis $o$. Then $AA'^{T}=1$, so $|\det A'||\det A|=1$.
5. Apply D1 to $b'$ with $\rho$ and to $b$ with $2d/\rho$. This gives $\big(\tfrac{\rho}{\sqrt d}\cdot\tfrac{2d/\rho}{\sqrt d}\big)^d\le|\det A'||\det A|=1$.
6. The product inside is $2$, so $2^d\le1$. This is impossible for $d>0$.

## D4. `New.weak_transference_covering_radius`

Hypotheses: $\Lambda$ (explicit); $[\mathrm{Module.Finite}\ \mathbb R\ E]$; $\rho>0$; `h_dual` as before; a point $u\in E$.

Conclusion: there is $x\in\Lambda$ with $\|u-x\|\le(\operatorname{finrank}_{\mathbb R}E)^2/\rho$.

Proof. Induction on $\operatorname{finrank}E$, generalizing over $E$.
- Dimension $0$: $u=0$ and $x=0$ works.
- Dimension $n+1$:
  1. D3 gives a nonzero $b\in\Lambda$ with $\|b\|<2(n+1)/\rho$.
  2. Let $\Lambda'$ be the image of $\Lambda$ under orthogonal projection to $(\mathbb Rb)^\perp$. Its nonzero dual vectors have norm $\ge\rho$: they pair integrally with $\Lambda$, and are nonzero in $E$.
  3. The induction hypothesis in dimension $n$ gives $x\in\Lambda$ with $\|P(u)-P(x)\|\le n^2/\rho$, where $P$ is the projection.
  4. Hence there is $t\in\mathbb R$ with $\|u-x-tb\|\le n^2/\rho$.
  5. Take $x+\operatorname{round}(t)b\in\Lambda$. Then $\|u-(x+\operatorname{round}(t)b)\|\le n^2/\rho+\tfrac12\cdot 2(n+1)/\rho\le(n+1)^2/\rho$.

## D5. `New.span_norm_le_eq_top_of_covering`

Hypotheses: $[\mathrm{Module.Finite}\ \mathbb R\ E]$; $S\subseteq E$; $r>0$; `h_cover`: for all $u$ there is $x\in S$ with $\|u-x\|\le r$.

Conclusion: $\operatorname{span}_{\mathbb R}\{x\in S:\|x\|\le3r\}=E$.

Proof.
1. Show the orthogonal complement of the span is $0$. Suppose $y$ in it is nonzero.
2. Put $u=(2r/\|y\|)y$, so $\|u\|=2r$.
3. Pick $x\in S$ with $\|u-x\|\le r$. Then $\|x\|\le3r$, so $x$ is in the span and $\langle u,x\rangle=0$.
4. Then $\|u-x\|^2=\|u\|^2+\|x\|^2\ge4r^2>r^2$, a contradiction.

---

## D6. `New.dilationGroup`

Parameters: $n,R,m$, and the matrix $A:\mathrm{Matrix}\ n\ m\ R$ (explicit); $J:\mathrm{Matrix}\ n\ n\ R$ (implicit).

It is a subgroup of $U(J)\times R^\times$, built by `Subgroup.ofDiv`. The carrier is the set of pairs $(g,c)$ such that:
1. $gA=c\cdot A$, where $g$ is viewed as a matrix;
2. for all $v,w\in\mathrm{Matrix}_n(R)$ with $A^{H}(Jv)=0$ and $A^{H}(Jw)=0$: $w^{H}(J(gv))=w^{H}(Jv)$.

Proof of subgroup-ness.
- It contains $1$.
- It is closed under $x\mapsto x\,y^{-1}$. For (1), compute $(gk^{-1})A=(cd^{-1})A$ by cancelling $d$ and using $kA=dA$.
- For (2), use $A^{H}J(k^{-1}v)=0$, obtained from `New.U.gram_invariant` and (1), and the conditions for $g$ and $k$.

## D7. `New.Space.archCoords`

For $V:\mathrm{Space}\ E\ n\ s$, an additive monoid homomorphism $(n\to E)\to_+\mathrm{EuclideanSpace}\ \mathbb C\ (\mathrm{InfinitePlace}\ E\times n)$. It sends $y$ to the vector whose $(w,i)$ coordinate is the infinite component at $w$ of the $i$-th entry of $V.\mathrm{vp}(y)$. Additivity holds because $\mathrm{vp}$ is additive.

## D8. `New.Space.latticeBall` (abbrev)

For $V$ and $r:\mathbb R$ (explicit), the set $\{y\in V.\mathrm{baseLattice}:\|V.\mathrm{archCoords}\,y\|\le r\}\subseteq(n\to E)$.

## D9. `New.Space.firstMinimum`

A real number: the infimum (`sInf`) of the set $\{1\}\cup\{\|V.\mathrm{archCoords}\,y\|: y\in V.\mathrm{baseLattice},\,y\ne0\}$.

## D10. `New.Space.height`

For $g\in G\,E\,s$: $\mathrm{height}_V(g)=\big((V.\mathrm{move}\ g).\mathrm{firstMinimum}\big)^{-1}$.

## D11. `New.Space.IsModerate`

For $F:G\,E\,s\to\mathbb C$: there exist $C\in\mathbb R$ and $B\in\mathbb N$ with $\|F(g)\|\le C\cdot\mathrm{height}_V(g)^B$ for all $g$.

## D12. `New.Space.IsRapid`

For $F:G\,E\,s\to\mathbb C$: for every $B\in\mathbb N$ there is $C\in\mathbb R$ with $\|F(g)\|\cdot\mathrm{height}_V(g)^B\le C$ for all $g$.

---

## D13. `New.Space.stdForm_dotProduct_fst`

For $a,b:n\to\mathbb A_E$ and an infinite place $w$:
$$\big(\overline a\cdot(\mathrm{stdForm}_{E,s}\,b)\big).1\,w=\overline{(a_i.1\,w)_i}\cdot\big(\mathrm{signMatrix}\ s\cdot(b_i.1\,w)_i\big).$$
Proof: unfold. `stdForm` is diagonal, so use `mulVec_diagonal`, `fst_sum` and the definition of `signMatrix`.

## D14. `New.Space.eq_zero_of_vecAtPoint_fst_eq_zero`

For $a:n\to E$ and a place $w$, if $(V.\mathrm{vp}(a)_i.1\,w)_i=0$ then $a=0$.

Proof.
1. $x\cdot V.\mathrm{vp}(a)=\mathrm{toAdele}\circ a$.
2. Take the $w$-component at coordinate $i$. The left side is $\sum_jx_{ij}.1\,w\cdot0=0$, and the right side is $\Phi_w(a_i)$.
3. Since $\Phi_w$ is injective, $a_i=0$.

## D15. `New.Space.vecAtPoint_move`

For $g\in G\,E\,s$ and $\xi:n\to E$: $(V.\mathrm{move}\ g).\mathrm{vp}(\xi)=\big(g^{-1}\big).\mathrm{adeleMatrix}\cdot V.\mathrm{vp}(\xi)$.

Proof: the point of $V.\mathrm{move}\,g$ is $x\cdot g$ (viewed as an adelic matrix), so its inverse is $g^{-1}.\mathrm{adeleMatrix}\cdot x^{-1}$. Then use `mulVec_mulVec`.

## D16. `New.Space.move_ratEmbed_mul_vecAtPoint_mulVec`

For $\gamma\in U(V.J)$, $g\in G\,E\,s$ and $y:n\to E$:
$$(V.\mathrm{move}(\mathrm{ratEmbed}\,\gamma\cdot g)).\mathrm{vp}(\gamma y)=(V.\mathrm{move}\,g).\mathrm{vp}(y).$$

Proof (calc).
1. Rewrite the left side with D15 and `New.Space.ratEmbed_mulVec_vecAtPoint`. It becomes $(\mathrm{ratEmbed}\gamma\cdot g)^{-1}.\mathrm{adele}\cdot(\mathrm{ratEmbed}\gamma).\mathrm{adele}\cdot V.\mathrm{vp}(y)$.
2. Use `mulVec_mulVec`, multiplicativity of `adeleMatrix`, and the group identity $(ab)^{-1}a=b^{-1}$ to get $g^{-1}.\mathrm{adele}\cdot V.\mathrm{vp}(y)$.
3. That equals the right side by D15.

## D17. `New.Space.baseLattice_move_ratEmbed_mul`

For $\gamma\in U(V.J)$ and $g\in G$: as sets in $n\to E$,
$$(V.\mathrm{move}(\mathrm{ratEmbed}\gamma\cdot g)).\mathrm{baseLattice}=\{\gamma y: y\in(V.\mathrm{move}\,g).\mathrm{baseLattice}\}.$$

Proof.
1. By D16, $\gamma y$ lies in the left lattice iff $y\in(V.\mathrm{move}\,g).\mathrm{baseLattice}$.
2. For $\subseteq$, given $z$ in the left lattice, take $y=\gamma^{-1}z$.
3. For $\supseteq$, apply the equivalence directly.

## D18. `New.Space.norm_archCoords_move_ratEmbed_mul_mulVec`

$\|(V.\mathrm{move}(\mathrm{ratEmbed}\gamma\cdot g)).\mathrm{archCoords}(\gamma y)\|=\|(V.\mathrm{move}\,g).\mathrm{archCoords}(y)\|$. Proof: unfold `archCoords` and use D16.

## D19. `New.Space.exists_smul_mem_baseLattice`

For $\xi:n\to E$, there is $N\in\mathbb N$ with $N\ne0$ and $N\cdot\xi\in V.\mathrm{baseLattice}$. Proof: apply `New.exists_forall_mul_mem_Ô` to the finitely many finite parts $V.\mathrm{vp}(\xi)_i.2$.

## D20. `New.Space.le_firstMinimum_iff`

For $l:\mathbb R$: $l\le V.\mathrm{firstMinimum}\iff l\le1\ \wedge\ \forall y\in V.\mathrm{baseLattice},\ y\ne0\to l\le\|V.\mathrm{archCoords}\,y\|$.

Proof: the defining set is bounded below by $0$ and nonempty. Apply `le_csInf_iff` and unfold membership in the inserted set.

## D21. `New.Space.firstMinimum_le`

For $y\in V.\mathrm{baseLattice}$ with $y\ne0$: $V.\mathrm{firstMinimum}\le\|V.\mathrm{archCoords}\,y\|$. Proof: the second component of D20 with $l=$ firstMinimum.

## D22. `New.Space.firstMinimum_le_one`

$V.\mathrm{firstMinimum}\le1$ (a simp lemma). Proof: the first component of D20.

## D23. `New.Space.mem_baseLattice_of_vecAtPoint_eq`

Extra assumption $[\mathrm{DecidableEq}\ m]$. Implicit: $\xi:n\to E$, $t:m\to\mathbb Z^\times$, $W:\mathrm{Space}\ E\ m\ t$, $\eta:m\to E$, $k:\mathrm{Matrix}\ n\ m\ \mathbb A_E$, $N\in\mathbb N$.

Hypotheses:
- `h_crd`: $V.\mathrm{vp}(\xi)=(N\cdot k)\cdot W.\mathrm{vp}(\eta)$;
- `hk_int`: $N\cdot(k_{ij}.2)\in\hat O$ for all $i,j$;
- `hη`: $\eta\in W.\mathrm{baseLattice}$.

Conclusion: $\xi\in V.\mathrm{baseLattice}$.

Proof: the finite part of coordinate $i$ equals $\sum_jN(k_{ij}).2\cdot W.\mathrm{vp}(\eta)_j.2$. Each term is in $\hat O$, and $\hat O$ is closed under sums and products.

## D24. `New.Space.norm_archCoords_le_of_vecAtPoint_eq`

Same implicit data as D23, plus $c:\mathbb R$.

Hypotheses:
- `hk_norm`: for every infinite place $w$, the operator norm of the complex matrix $(k_{ij}.1\,w)$ is $\le c$;
- `h_crd` as in D23.

Conclusion: $\|V.\mathrm{archCoords}\,\xi\|\le N\cdot c\cdot\|W.\mathrm{archCoords}\,\eta\|$.

Proof.
1. $c\ge0$, because it bounds a norm.
2. At each place $w$, the vector $(V.\mathrm{vp}(\xi)_i.1\,w)_i$ equals $N\cdot A_wv_w$, where $A_w$ is the complex matrix at $w$ and $v_w$ is the corresponding vector for $W.\mathrm{vp}(\eta)$.
3. By `l2_opNorm_mulVec`, the sum of squared moduli at $w$ is $\le N^2c^2\sum_j\|v_{w,j}\|^2$.
4. Sum over $w$ and take square roots (`le_of_sq_le_sq`).

## D25. `New.Space.mem_and_norm_le_of_vecAtPoint`

Explicit: $\xi$, $W$, $\eta$, $k$, $N$. Implicit: $t$, $c$. Hypotheses: `hk_norm` and `h_crd` as in D24, with $[\mathrm{DecidableEq}\ m]$.

Conclusion, a conjunction:
- $\big((\forall i,j,\ N(k_{ij}).2\in\hat O)\to\eta\in W.\mathrm{baseLattice}\to\xi\in V.\mathrm{baseLattice}\big)$;
- $\|V.\mathrm{archCoords}\,\xi\|\le N\,c\,\|W.\mathrm{archCoords}\,\eta\|$.

Proof: the pair (D23, D24).

## D26. `New.Space.exists_smul_mulVec_mem_latticeBall`

Hypothesis: $\Omega\subseteq G_f(E,n)$ is compact (implicit set, explicit compactness proof).

Conclusion: there exists $c\in\mathbb N$, $c\ne0$, such that for all $\gamma\in U(V.J)$, $g,g'\in G\,E\,s$ and $R\in\mathbb R$ (all implicit), if
- the finite component of $g^{-1}\cdot\mathrm{ratEmbed}\gamma\cdot g'$ lies in $\Omega$, and
- for every infinite place $w$, the operator norm of the complex matrix of the $w$-component of $g^{-1}\,\mathrm{ratEmbed}\gamma\,g'$ is $\le R$,

then for every $y\in(V.\mathrm{move}\,g').\mathrm{baseLattice}$: $(c:E)\cdot(\gamma y)\in(V.\mathrm{move}\,g).\mathrm{latticeBall}\big(c\,R\,\|(V.\mathrm{move}\,g').\mathrm{archCoords}\,y\|\big)$.

Proof.
1. The image of $\Omega$ in $\mathrm{Matrix}_n(\mathbb A_f)$ is compact. The set of matrices with entries in $\hat O$ is an open neighbourhood of $0$. By `New.exists_natCast_smul_mem_of_isCompact` there is $c\ne0$ with $c\cdot M\in\mathrm{Matrix}(\hat O)$ for every such matrix $M$.
2. Use D15 and `ratEmbed_mulVec_vecAtPoint`. This gives $(V.\mathrm{move}\,g).\mathrm{vp}(c\gamma y)=c\cdot(g^{-1}\mathrm{ratEmbed}\gamma\,g').\mathrm{adele}\cdot(V.\mathrm{move}\,g').\mathrm{vp}(y)$.
3. Apply D23 (integrality from step 1, together with $y$ in the lattice) and D24 (with $k$ the adele matrix of $g^{-1}\mathrm{ratEmbed}\gamma\,g'$).

## D27. `New.Space.isIntegral_form`

$V$ is explicit. For $a,b\in V.\mathrm{baseLattice}$, the element $\overline a\cdot V.J\,b\in E$ is integral over $\mathbb Z$.

Proof.
1. Its finite part $\mathrm{toAdele}(\cdot).2$ equals $\sum_i\overline{V.\mathrm{vp}(a)_i.2}\cdot V.\mathrm{vp}(b)_i.2$. This uses `stdForm_vecAtPoint` and unfolds the diagonal form.
2. Each term is in $\hat O$ (by `star_mem_Ô` and closure under products), so the sum is.
3. Conclude by `algebraMap_mem_Ô` and `toAdele_apply_snd`.

## D28. `New.Space.coordsAt`

$V$ explicit; for an infinite place $w$ and $a:n\to E$, the element of $\mathrm{EuclideanSpace}\ \mathbb C\ n$ with $i$-th coordinate $V.\mathrm{vp}(a)_i.1\,w$.

## D29. `New.Space.norm_coordsAt_le`

$\|V.\mathrm{coordsAt}\,w\,a\|\le\|V.\mathrm{archCoords}\,a\|$. Proof: both are square roots of sums of squares of moduli. The left sum is the single $w$-summand of the right sum, which is $\le$ the full sum.

## D30. `New.Space.norm_form_le`

For $w$ and $a,b:n\to E$: $\|\Phi_w(\overline a\cdot V.J\,b)\|\le\|V.\mathrm{coordsAt}\,w\,a\|\cdot\|V.\mathrm{coordsAt}\,w\,b\|$.

Proof.
1. $\Phi_w(\overline a\cdot V.J\,b)=\sum_i\overline{\mathrm{coordsAt}\,a_i}\cdot(s_i\cdot\mathrm{coordsAt}\,b_i)$. This uses `stdForm_vecAtPoint` and `toAdele_apply_fst`.
2. Apply the triangle inequality, with $|s_i|=1$.
3. Apply Cauchy–Schwarz in the form $\sum xy\le\sqrt{\sum x^2}\sqrt{\sum y^2}$.

## D31. `New.Space.norm_form_le_norm_archCoords_mul`

$\|\Phi_w(\overline a\cdot V.J\,b)\|\le\|V.\mathrm{archCoords}\,a\|\cdot\|V.\mathrm{archCoords}\,b\|$. Proof: D30, then D29 for each factor.

## D32. `New.Space.form_eq_zero_of_norm_mul_lt_one`

For $a,b\in V.\mathrm{baseLattice}$ with $\|\mathrm{archCoords}\,a\|\cdot\|\mathrm{archCoords}\,b\|<1$: $\overline a\cdot V.J\,b=0$.

Proof: by D27 the form value is integral. By D31 all its conjugates $\Phi_w$ have norm $<1$. Apply `New.eq_zero_of_forall_norm_lt_one`.

## D33. `New.Space.eq_zero_of_isotropic_of_definite`

Implicit $s$, $V$. Hypotheses: `h_definite`: $s_i=s_j$ for all $i,j$; $\xi:n\to E$; `h_iso`: $\overline\xi\cdot V.J\,\xi=0$. Conclusion: $\xi=0$.

Proof.
1. Fix a place $w$ (the set of places is nonempty) and put $v_j=V.\mathrm{vp}(\xi)_j.1\,w$.
2. D13 with `stdForm_vecAtPoint` and `h_iso` give $\bar v\cdot\mathrm{signMatrix}(s)\,v=0$.
3. With constant sign, $\mathrm{signMatrix}(s)\,v=s_i\,v$ for any fixed $i$. So $\bar v\cdot v=0$, hence $v=0$.
4. By D14, $\xi=0$.

## D34. `New.Space.one_le_firstMinimum`

Hypothesis: `h_definite` as above. Conclusion: $1\le V.\mathrm{firstMinimum}$.

Proof: by D20 it suffices to show every nonzero lattice $y$ has $\|\mathrm{archCoords}\,y\|\ge1$. If $\|\mathrm{archCoords}\,y\|<1$, the product of norms of $y$ with itself is $<1$ (since $t^2\le t$ for $0\le t\le1$). Then D32 gives $\bar y\cdot J y=0$, and D33 gives $y=0$, a contradiction.

## D35. `New.Space.firstMinimum_move_eq_one`

For definite $s$ and any $g$: $(V.\mathrm{move}\,g).\mathrm{firstMinimum}=1$. Proof: `le_antisymm` of D22 and D34 (applied to the moved space, which has the same $J$ and $s$).

## D36. `New.Space.finite_latticeBall`

$V$ explicit. For all $r$, `V.latticeBall r` is finite.

Proof.
1. The box $\prod_i\big(\bar B(0,r)\times\hat O\big)\subseteq(n\to\mathbb A_E)$ is compact (a product of a closed ball and `isCompact_Ô`).
2. Its image under multiplication by $V.x^{-1}$ is compact.
3. By `isCovolOneLattice_ratVectors.finite_preimage`, the set of $y$ with $V.\mathrm{vp}(y)$ in the box is finite.
4. Every element of the ball satisfies this: the finite parts lie in $\hat O$ by the lattice condition, and each coordinate modulus is at most $\|V.\mathrm{archCoords}\,y\|\le r$.

## D37. `New.Space.norm_archCoords_pos`

For $y\ne0$: $0<\|V.\mathrm{archCoords}\,y\|$. Proof: otherwise $\mathrm{archCoords}\,y=0$, so all $w$-components of $V.\mathrm{vp}(y)$ vanish at some fixed $w$. D14 then gives $y=0$.

## D38. `New.Space.firstMinimum_pos`

$0<V.\mathrm{firstMinimum}$.

Proof.
1. Let $S=\{1\}\cup\{\|\mathrm{archCoords}\,y\|: y\in\mathrm{latticeBall}\,1,\,y\ne0\}$. It is finite by D36.
2. Let $l$ be its minimum; $l>0$ by D37, and $l\le1$.
3. Use D20 to show $l\le V.\mathrm{firstMinimum}$. For nonzero lattice $y$:
   - if $\|\mathrm{archCoords}\,y\|\le1$, then $l\le\|\mathrm{archCoords}\,y\|$ by minimality;
   - otherwise $l\le1<\|\mathrm{archCoords}\,y\|$.

---

## D39. `New.Space.smul_mem_baseLattice_of_trace_int`

Parameters: $V$ explicit; $d\in\mathcal O_E$ (implicit) with `h_diff`: $d\in$ the different ideal of $\mathcal O_E$ over $\mathbb Z$; $a:n\to E$ (implicit); `h_trace`: for every $\xi\in V.\mathrm{baseLattice}$ there is $k\in\mathbb Z$ with $\mathrm{Tr}_{E/\mathbb Q}(\bar\xi\cdot V.J\,a)=k$ (cast to $\mathbb R$).

Conclusion: $d\cdot a\in V.\mathrm{baseLattice}$.

Proof. Fix $i$.
1. The map $\xi\mapsto(V.\mathrm{vp}(\xi)_i.2)_i$ has dense range. It factors as $y\mapsto V.x_f^{-1}\cdot y$ after the entrywise algebraMap $E\to\mathbb A_f$, and the algebraMap has dense range (`denseRange_algebraMap_finAdele`).
2. For all $y\in\hat O^n$, $\psi_f(\bar y\cdot(\mathrm{finite\ part\ of\ }V.\mathrm{vp}(a)))=1$. This is shown by a closedness argument: the property is closed, and the set $\hat O^n$ is open.
3. On rational $\xi$ in the lattice, the pairing equals the image of $\bar\xi\cdot V.J\,a$ (by `stdForm_vecAtPoint`). Then `ψf_coe` and `fourierChar_eq_one_iff` give $\psi_f=1$ from the integer trace.
4. Specialize to $y=\mathrm{Pi.single}\ i\ \bar u$ with $u\in\hat O$. This gives $\psi_f(u\cdot V.\mathrm{vp}(a)_i.2)=1$ for all $u\in\hat O$.
5. By `forall_ψf_mul_eq_one_iff`, $d\cdot V.\mathrm{vp}(a)_i.2\in\hat O$, which is the claim.

## D40. `New.Space.inner_archCoords_two_div_smul`

$V$ explicit; $d\in E$; $x\in\mathrm{EuclideanSpace}\ \mathbb C\ (\mathrm{InfinitePlace}\,E\times n)$; $\xi:n\to E$. Then
$$\langle x,\ V.\mathrm{archCoords}((2/d)\cdot\xi)\rangle=\sum_w2\cdot\Big(\sum_i\overline{V.\mathrm{vp}(\xi)_i.1\,w}\cdot\frac{x(w,i)}{\overline{\Phi_w(d)}}\Big).\mathrm{re}.$$

Proof: $\mathrm{archCoords}((2/d)\xi)$ has $(w,i)$ coordinate $\tfrac{2}{\Phi_w d}\,V.\mathrm{vp}(\xi)_i.1\,w$. The one-variable identity $\langle z,\tfrac2e v\rangle=2\,\mathrm{Re}(\bar v\,z/\bar e)$ then holds termwise, and sums are expanded.

## D41. `New.Space.firstMinimum_le_norm_of_inner_int`

Parameters: $V$ explicit; $d\in\mathcal O_E$ with $d\ne0$ and $d\in$ the different ideal; $x$ a nonzero vector of $\mathrm{EuclideanSpace}\ \mathbb C\ (\mathrm{InfinitePlace}\,E\times n)$; `h_int`: for every $\xi\in V.\mathrm{baseLattice}$ there is an integer $k$ with $\langle x,V.\mathrm{archCoords}((2/d)\xi)\rangle=k$.

Conclusion: $V.\mathrm{firstMinimum}\le\|x\|$.

Proof.
1. Define the adelic vector $t=(V.x^{-1})^{H}\cdot\big(i\mapsto(w\mapsto x(w,i)/\overline{\Phi_w d},\,0)\big)$.
2. By D40, $\langle x,\mathrm{archCoords}((2/d)\xi)\rangle=\sum_w2\,\mathrm{Re}\big((\overline{\mathrm{toAdele}\circ\xi}\cdot t).1\,w\big)$.
3. For each coordinate $i$ and $b\in E$, $\sum_w2\,\mathrm{Re}(\Phi_w b\cdot t_i.1\,w)$ is rational. Apply D19 to $\mathrm{Pi.single}\ i\ \bar b$ to get an $M\ne0$ with $M\cdot\mathrm{Pi.single}\ i\ \bar b$ in the lattice. Then `h_int` shows $M$ times the sum is an integer.
4. By `exists_eq_Φ_of_forall_sum_re_rat` there are $c_i\in E$ with $t_i.1\,w=\Phi_w(c_i)$ for all $w$.
5. $V.J$ is invertible (`isUnit_J`), so choose $a$ with $V.J\,a=c$.
6. Compute $((V.x)^{H}t)_i.1\,w$ in two ways. This gives $\|x(w,i)\|=\|\Phi_w(d)\cdot V.\mathrm{vp}(a)_i.1\,w\|$. Hence $\|x\|=\|V.\mathrm{archCoords}(d\cdot a)\|$.
7. To show $d\cdot a$ is in the lattice, apply D39. The trace hypothesis follows from `trace_eq_sum_Φ` together with D40 and the integrality `h_int`.
8. $d\,a\ne0$, since otherwise $x=0$.
9. Apply D21.

## D42. `New.Space.exists_norm_sub_archCoords_le`

Parameters: $V$ explicit; $d\in\mathcal O_E$, $d\ne0$, $d\in$ different ideal; $u\in\mathrm{EuclideanSpace}\ \mathbb C\ (\mathrm{InfinitePlace}\,E\times n)$.

Conclusion: there is $a\in V.\mathrm{baseLattice}$ with
$$\|u-V.\mathrm{archCoords}((2/d)\,a)\|\le\frac{\big(2\,(\#\mathrm{InfinitePlace}\,E)\cdot\#n\big)^2}{V.\mathrm{firstMinimum}}.$$

Proof.
1. Let $\Lambda$ be the $\mathbb Z$-submodule of this Euclidean space (viewed as a real inner product space) that is the image of $V.\mathrm{baseLattice}$ under $\xi\mapsto\mathrm{archCoords}((2/d)\xi)$.
2. If $x$ is a nonzero element of its dual submodule, then each $\langle x,\mathrm{archCoords}((2/d)\xi)\rangle$ is an integer. By D41, $\|x\|\ge V.\mathrm{firstMinimum}$.
3. Apply D4 with $\rho=V.\mathrm{firstMinimum}>0$ (D38).
4. The real dimension of the space is $2\cdot\#\mathrm{places}\cdot\#n$, by `finrank_real_of_complex`.

## D43. `New.Space.span_eq_top_of_span_archCoords`

For $S\subseteq(n\to E)$: if $\operatorname{span}_{\mathbb R}(V.\mathrm{archCoords}''S)=\top$, then $\operatorname{span}_ES=\top$.

Proof.
1. Otherwise, take a nonzero $E$-linear functional $\varphi:(n\to E)\to E$ vanishing on $\operatorname{span}_ES$.
2. Fix a place $w$. Define an $\mathbb R$-linear map $\psi$ on $\mathrm{EuclideanSpace}\ \mathbb C\ (\mathrm{places}\times n)$ by $\psi(u)=\sum_i\big(\sum_j(V.x_{ij}.1\,w)\,u(w,j)\big)\Phi_w(\varphi(e_i))$.
3. Then $\psi(\mathrm{archCoords}\,\xi)=\Phi_w(\varphi\,\xi)$. This uses $x\cdot V.\mathrm{vp}(\xi)=\mathrm{toAdele}\circ\xi$ and $\varphi\xi=\sum_i\xi_i\varphi(e_i)$.
4. $\psi$ vanishes on $\mathrm{archCoords}''S$, hence is $0$ on the span, which is everything.
5. So $\Phi_w(\varphi\,\xi)=0$ for all $\xi$, hence $\varphi=0$, a contradiction.

## D44. `New.Space.instNeZeroNatCoeMonoidWithZeroHomIdealRingOfIntegersAbsNormDifferentIdealInt`

Local variables: $E,n:\mathrm{Type}^*$; $E$ a field with `NumberField E`; $n$ finite. The instance states `NeZero` of the natural number $\big|\mathrm{differentIdeal}\ \mathbb Z\ (\mathcal O_E)\big|_{\mathrm{absNorm}}$, i.e. $\mathrm{absNorm}$ of the different ideal.

Proof: the absolute norm vanishes iff the ideal is $\bot$ (`Ideal.absNorm_eq_zero_iff`), and the different ideal is nonzero (`differentIdeal_ne_bot`).

## D45. `New.Space.shortBasisConst`

A `noncomputable abbrev`. Here $E,n$ are explicit via `variable (E n) in`; $E$ is a number field and $n$ is finite. For $N:\mathbb N$ explicit:
$$\mathrm{shortBasisConst}(E,n,N)=6\cdot N\cdot\big(\#\mathrm{InfinitePlace}\,E\cdot\#n\big)^2\in\mathbb N.$$

## D46. `New.Space.exists_short_basis`

Parameters: $V$ explicit; $N:\mathbb N$ with `NeZero N`; `h_diff`: the cast $(N:\mathcal O_E)$ lies in the different ideal.

Conclusion: there is $Y\in GL_n(E)$ such that for every $j$, the column $j$ of $Y$ lies in `V.latticeBall (shortBasisConst E n N / V.firstMinimum)`.

Proof.
1. By `New.exists_GL_col_mem_of_span` it suffices to show that the $E$-span of this latticeBall is everything.
2. If $n$ is empty this is trivial.
3. Otherwise let $r=\big(2\#\mathrm{places}\cdot\#n\big)^2/V.\mathrm{firstMinimum}>0$.
4. $\mathrm{archCoords}((2/N)\cdot a)=(2/N)\cdot\mathrm{archCoords}\,a$ (real scalar).
5. D42 with $d=N$ gives the covering hypothesis for $S=\{(2/N)\mathrm{archCoords}(a):a\in V.\mathrm{baseLattice}\}$ with radius $r$.
6. D5 then shows the real span of the elements of $S$ of norm $\le3r$ is the whole space.
7. If $\|(2/N)\mathrm{archCoords}\,a\|\le3r$, then $\|\mathrm{archCoords}\,a\|\le\tfrac N2\cdot3r=\mathrm{shortBasisConst}/V.\mathrm{firstMinimum}$.
8. So the real span of $\mathrm{archCoords}''(\mathrm{latticeBall})$ is the whole space, and D43 yields the $E$-span statement.

## D47. `New.Space.exists_short_basis_stdSpace`

Parameters: $E,n$ implicit; $N:\mathbb N$ with `NeZero N`; `h_diff` as in D46; $g\in G_f(E,n)$. There is no $V$ or $s$.

Conclusion: there is $Y\in GL_n(E)$ such that
1. the matrix $g^{-1}\cdot Y.\mathrm{map}(\mathrm{algebraMap}\ E\ \mathbb A_f)$ is an integer matrix over $\hat O$ (`IsIntMatrix`), i.e. all entries lie in $\hat O$;
2. for every ring homomorphism $\varphi:E\to\mathbb C$ and all $i,j$: $\|\varphi(Y_{ij})\|\le\mathrm{shortBasisConst}(E,n,N)$.

Proof.
1. Let $P=(\mathrm{stdSpace}\ E\ n).\mathrm{move}\,(1,g)$, a space with constant signs $1$.
2. Apply D46 to $P$ to get $Y$ with columns in `P.latticeBall (shortBasisConst/P.firstMinimum)`.
3. (1): the $(i,j)$ entry of $g^{-1}Y$ equals the finite part of $P.\mathrm{vp}(\text{col}_jY)_i$ (by D15 for the standard space). It is in $\hat O$ by baseLattice membership.
4. (2): $\|\varphi(Y_{ij})\|$ is the modulus of the $(\mathrm{mk}\,\varphi,i)$ coordinate of $P.\mathrm{archCoords}(\text{col}_j)$. This is $\le$ the whole norm, which is $\le\mathrm{shortBasisConst}/P.\mathrm{firstMinimum}$.
5. By D34 (constant signs), $P.\mathrm{firstMinimum}\ge1$, so this is $\le\mathrm{shortBasisConst}$.

---

## D48. `New.Rows.inf_le_firstMinimum_sum`

Implicit: $E,n,n'$ in `Type*`; $E$ a field with `CMType`; $n,n'$ finite with decidable equality; $s:n\to\mathbb Z^\times$, $s':n'\to\mathbb Z^\times$; $g\in G\,E\,s$, $h\in G\,E\,s'$; $V:\mathrm{Space}\ E\ n\ s$, $W:\mathrm{Space}\ E\ n'\ s'$.

Conclusion:
$$\min\big((V.\mathrm{move}\,g).\mathrm{firstMinimum},\ (W.\mathrm{move}\,h).\mathrm{firstMinimum}\big)\le\big((V.\mathrm{sum}\ W).\mathrm{move}(G.\mathrm{sum}(g,h))\big).\mathrm{firstMinimum}.$$

Proof. Use D20 for the right-hand space.
1. The bound $\le1$ follows because the min is $\le$ the first minimum of $V.\mathrm{move}\,g$, which is $\le1$ (D22).
2. Let $y$ be a nonzero element of the baseLattice of the sum-moved space, indexed by $n\oplus n'$.
3. Unfolding the block-diagonal structure (`vecAtPoint_move`, `Matrix.fromBlocks_mulVec`), $y\circ\mathrm{inl}\in(V.\mathrm{move}\,g).\mathrm{baseLattice}$ and $y\circ\mathrm{inr}\in(W.\mathrm{move}\,h).\mathrm{baseLattice}$.
4. $\|\mathrm{archCoords}\,y\|^2=\|\mathrm{archCoords}(y\circ\mathrm{inl})\|^2+\|\mathrm{archCoords}(y\circ\mathrm{inr})\|^2$.
5. Since $y\ne0$, one of the two parts is nonzero.
6. Say the left part is nonzero. Then $\min\le(V.\mathrm{move}\,g).\mathrm{firstMinimum}\le\|\mathrm{archCoords}(y\circ\mathrm{inl})\|\le\|\mathrm{archCoords}\,y\|$ (D21 and the square identity). The right part is symmetric.
