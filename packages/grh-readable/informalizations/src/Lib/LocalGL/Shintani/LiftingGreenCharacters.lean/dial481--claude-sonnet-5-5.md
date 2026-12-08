---
module: "src/Lib/LocalGL/Shintani/LiftingGreenCharacters.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "72a2f35fe1c28ee8bf6373233ee828815ef23eac6e63f29c8d45a32987d975af", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 8, "verified": 2, "wrong": 0}
---

# Account of the module

## Setting

Everything lies in the namespace `New`. The module consists of three parts.
- Part 1 contains D1 and D2.
- Part 2 is a section "TorusLift" containing D3, D4 and D5.
- Part 3 contains D6 to D10.

The module contains only lemmas, no definitions, so nothing is noncomputable. A local low-priority instance, `Fintype.ofFinite`, is in force throughout. All types are universe-polymorphic. Nothing is required to lie in `Type` specifically, except that the coefficient semiring `ℕ` (or `ℂ`) appearing as the first argument of `Lift` is an ordinary type. Throughout, $\bar z$ (equivalently `star`, `conj`) denotes complex conjugation.

**Part 1 (D1, D2).** Variables:
- types `k, n, V, ι`;
- `k` is a field;
- `n` is a finite type with decidable equality;
- `V` is an additive commutative group and a `ℂ`-module.

The namespaces `MonoidAlgebra`, `Representation`, `Finset`, `Fintype` and `Matrix` are open.

**Part 2 (D3–D5).** Variables:
- types `k, L, K`, a natural number `r`, and an *explicit* type `k'`;
- `k, k', L, K` are fields;
- `k'` and `L` are `k`-algebras;
- `K` is a `k`-algebra and a `k'`-algebra, with the scalar tower $k\to k'\to K$;
- `k` and `k'` are finite;
- a multiplicative character $T:K\to\mathbb C$ is an explicit variable, satisfying `IsFaithfulMulChar K T` (so $K$ is algebraically closed and $T$ is injective);
- implicit `P : k[X]` and `x : K`.

A variable is included in a statement only if the statement mentions it. In particular D3 does not use the scalar tower.

**Part 3 (D6–D10).** Variables:
- types `k, k', n, K` and `r : ℕ`;
- fields `k, k', K`, with `k'` a `k`-algebra and `K` a `k`-algebra and a `k'`-algebra;
- `k` and `k'` finite;
- `n` a finite type with decidable equality;
- an explicit hypothesis `hp` saying that $\operatorname{finrank}_k k'$ is prime, which is included only in D8, D9 and D10;
- explicit `T : MulChar K ℂ` with `IsFaithfulMulChar K T`;
- implicit `c : k[X]`.

The scalar tower $k\to k'\to K$ is added as a variable after D6. It is therefore available for D7 to D10, but not for D6.

Notation from the reference material:
- `GL n k` is the general linear group.
- `GalSemidirect k k' n` is $GL_n(k')\rtimes\mathrm{Gal}(k'/k)$, with inclusion `inl` and projection `rightHom`.
- `evalGL` evaluates a function on similarity classes at an invertible matrix.
- `DescendsTo`, `Lift`, `IsLabel`, `labelChar`, `greenTau`, `greenCuspidal`, `mulMoebius`, `rankPart`, `rankInner`, `skew`, `thetaChar`, `charName`, `detChar`, `IsChar`, `IsIrreducibleChar`, `finMean` and `classInner` are used as defined there.

---

## D1. `New.sum_evalGL_prod_eq_zero_iff`

**Hypotheses, in order.**
- `k` is finite.
- `ι` is a linearly ordered finite type, with a map $b:n\to\iota$.
- $F:\iota\to\mathrm{Hall}(k)$ with $\mathrm{Lift}_{\mathbb N}(F_a,F_a)$ for every $a$.
- $A:GL_n(k)\to\mathrm{End}_{\mathbb C}(V)$.
- A vector $v\in V$ with $A_g(A_x v)=A_{gx}v$ for all $g,x\in GL_n(k)$.

**Notation.** Put
$$\chi=\Big(\prod_{a\in\iota}\mathrm{rankPart}_{\,|\{i:b(i)=a\}|}(F_a)\Big).\mathrm{evalGL},\qquad \kappa(p)=\prod_{a}(F_a).\mathrm{evalGL}\big(\mathrm{blockHom}_b^{\,a}(p)\big),$$
where $p$ ranges over the parabolic subgroup attached to $b$.

**Conclusion.**
$$\sum^{\mathrm{fin}}_{g\in GL_n(k)}\overline{\chi(g)}\cdot A_g v=0\iff\forall y\in GL_n(k):\ \sum^{\mathrm{fin}}_{p\in\mathrm{parabolic}(b)}\overline{\kappa(p)}\cdot A_{py}v=0 .$$
The sums are finite sums.

**Proof.**
1. Let $L:\mathbb C[G]\to V$, $G=GL_n(k)$, be the linear map $\sum c_g g\mapsto\sum c_gA_gv$. Left translation by $g$ intertwines $A_g$ with $L$, so $\ker L$ is stable under the left regular representation. This gives a quotient representation $\rho$ on $\mathbb C[G]/\ker L$.
2. $\chi$ is a character. It lies in `virtualChars ℕ`, by `Lift.evalGL_mem_virtualChars` applied to a product built with `Lift.rankPart_of_hasCommonLift` and `Lift.mul`. Then `isChar_of_mem_virtualChars` applies.
3. $\kappa$ is a character of the parabolic subgroup. Here `comp_mem_virtualChars` is applied to the `evalGL` of each $F_a$ along `blockHom`.
4. `classInner_evalGL_prod`, applied to the class function $\mathrm{char}\,\rho$, gives $\langle\chi,\mathrm{char}\,\rho\rangle=\langle\kappa,\mathrm{char}(\rho|_{\text{parabolic}})\rangle$.
5. By `IsChar.asAlgebraHom_groupAlgElem_eq_zero_iff`, together with step 4, the group-algebra element of $\bar\chi$ kills $\rho$ exactly when the element of $\bar\kappa$ kills the restricted representation.
6. Unfolding the quotient, the formula `asAlgebraHom_eq_sum`, and the finite-sum conversion turn step 5 into an equivalence between two "for all $y$" statements. The first is $\forall y,\ \sum_g\overline{\chi(g)}A_{gy}v=0$. The second is the parabolic statement.
7. The first statement is equivalent to the case $y=1$.
   - Forward: apply $A_y$ to the sum for $y=1$. Reindex by conjugation by $y$, using that $\chi$ is a class function and the hypothesis on $A$.
   - Backward: specialise to $y=1$.

---

## D2. `New.evalGL_detChar`

**Statement.** For a character $\chi:k^\times\to\mathbb C$ (a `MulChar k ℂ`) and $g\in GL_n(k)$ (here `k` is just a field, no finiteness):
$$(\mathrm{detChar}\,\chi).\mathrm{evalGL}\,g=\chi(\det g).$$
It is tagged as a simp lemma.

**Proof.** Unfold `Hall.evalGL` and `detChar`. The class of $g$ has dimension $|n|$ and characteristic polynomial $\mathrm{charpoly}(g)$. The identity `det_eq_sign_charpoly_coeff` rewrites $\det g$ as $(-1)^{|n|}$ times the constant coefficient of that polynomial. Simplification finishes.

---

## D3. `New.natDegree_dvd_iff_of_common_root`

**Hypotheses, in order.**
- The explicit type `k'`, with the Part 2 assumptions except for the tower and `T`. The scalar tower is omitted.
- $P\in k[X]$ irreducible.
- $S\in k'[X]$ irreducible.
- $z\in K$ with $S(z)=0$ and $P(z)=0$.
- $n\in\mathbb N$.

**Conclusion.**
$$\deg S\mid n\iff\deg P\mid\operatorname{finrank}_k k'\cdot n .$$

**Proof.**
1. By `root_pow_card_pow_eq_self_iff`, applied to $S$ over $k'$, $\deg S\mid n\iff z^{|k'|^n}=z$.
2. By the same lemma applied to $P$ over $k$, $\deg P\mid m\iff z^{|k|^m}=z$. Take $m=\operatorname{finrank}\cdot n$.
3. Since $|k'|=|k|^{\operatorname{finrank}_kk'}$ (`natCard_eq_pow_finrank`), $z^{|k'|^n}=z^{|k|^{\operatorname{finrank}\cdot n}}$. Rewriting with `Nat.pow_mul` matches the two sides.

---

## D4. `New.exists_rankInner_labelChar_eq_finMean`

**Hypotheses, in order.**
- Part 2 setting, with `k'` and `T` explicit.
- $P\in k[X]$ irreducible.
- $x\in K$ with $P(x)=0$.
- $x$ is integral over $k'$.
- $k'(x)$ is finite-dimensional over $k'$ and finite as a type.
- $n\in\mathbb N$ and $c\in k'[X]$ with `IsLabel n c`.
- $c\mid P^{\,\mathrm{map}}$, where $P^{\mathrm{map}}$ is $P$ mapped into $k'[X]$.

Write $f=\operatorname{finrank}_{k'}k'(x)$.

**Conclusion.** There exist $b\in\mathbb N$ and $a:\mathrm{Fin}\,b\to\mathbb N$ with:
1. Every root $z\in K$ of $c$ has the form $z^{|k'|^v}=x^{|k|^{a_j}}$ for some $j<b$ and $v<f$, with $a_j<\deg P$.
2. $b\cdot f=n$.
3. For every $B\in\mathrm{Hall}(k')$:
$$(-1)^n\,\mathrm{rankInner}_n\big(\mathrm{labelChar}_T(c),\mathrm{mulMoebius}(B)\big)=\mathrm{finMean}_{u\in(k'(x)^\times)^b}\Big[\prod_{j<b}\overline{\theta_j(u_j)}\cdot B\big(\mathrm{class}(M_u)\big)\Big].$$
   - Here $\theta_j=\mathrm{thetaChar}_T\big(|k'(x)|,\,x^{|k|^{a_j}}\big)$.
   - $M_u$ is the $k'$-linear endomorphism of $k'(x)^b$ given by coordinatewise multiplication by $u$.
   - $\mathrm{class}$ is `simClassOf`.

**Proof.** Induction through `IsLabel.induction_irreducible_mul` over $K$. The statement to prove for each label includes the divisibility hypothesis as an implication.

*Base case* ($c=1$, $n=0$). Take $b=0$. Both sides are evaluated at the unique class of dimension $0$ (`eq_simClassOf_zero_of_dim_eq_zero`). They agree by direct simplification of `rankInner`, `mulMoebius`, and the mean over a one-point type.

*Step.* Pass from $c$ to $Sc$, where $S$ is monic irreducible with nonzero constant term, with a root $z\in K$.
1. $z$ is a root of $P$, because $S\mid Sc\mid P^{\mathrm{map}}$.
2. By D3, applied once to $S$ and once to $\mathrm{minpoly}_{k'}(x)$ (whose degree is $f$), $\deg S\mid d\iff f\mid d$ for all $d$. Hence $\deg S=f$.
3. `exists_pow_card_pow_eq_of_root` gives $e<\deg P$ with $z=x^{|k|^e}$.
4. The induction hypothesis for $c$ (note $c\mid Sc\mid P^{\mathrm{map}}$) gives $b$ and $a$. For $Sc$ take $b+1$ and the tuple $(e,a_0,\dots)$ obtained by prepending $e$.
   - Property 2 is arithmetic.
   - Property 1 uses `exists_pow_card_pow_eq_of_root` for roots of $S$, and the induction hypothesis for roots of $c$.
5. Let $\theta=\mathrm{thetaChar}_T(|k'(x)|,x^{|k|^e})$. Define $B'$ on classes $o$ by
$$B'(o)=(-1)^f\,\mathrm{finMean}_{w\in k'(x)^\times}\overline{\theta(w)}\,B\big(\mathrm{class}(M_w\oplus o)\big).$$
6. Show $\mathrm{skew}_f(\mathrm{greenTau}_T(S),\mathrm{mulMoebius}\,B)=\mathrm{mulMoebius}\,B'$. This uses `rankInner_greenCuspidal_mulMoebius`, `greenTau_eq`, and the definitions of `skew` and `rankInner`.
7. A block lemma shows that the class of $M_w\oplus M_u$ equals the class of the multiplication endomorphism by the tuple $(w,u)$. It is proved by choosing equivalences with `exists_equiv_simClassOf_out`, and combining them with the cons linear equivalence in `simClassOf_eq_of_equiv`.
8. `labelChar` is multiplicative and agrees with `greenTau` on the irreducible $S$ (`labelChar_eq_greenTau`). `rankInner_mul_eq_rankInner_skew`, using `greenTau_eq_zero_of_dim_ne`, then moves $S$ across. The result is the rank inner product of $\mathrm{labelChar}(c)$ against $\mathrm{mulMoebius}\,B'$, which is handled by the induction hypothesis applied to $B'$.
9. Finally, split the mean over $(k'(x)^\times)^{b+1}$ as an iterated mean over the first coordinate and the rest, using `finMean_equiv` and `finMean_prod`. Use the block lemma and power identities for $\theta$.

---

## D5. `New.exists_isChar_descendsTo_labelChar`

**Hypotheses, in order.**
- Part 2 setting, with `L` also finite.
- $P\in k[X]$ irreducible.
- `IsLabel r P`.
- $x\in K$ with $P(x)=0$.
- $\operatorname{finrank}_kL=r$.

**Conclusion.** There exists $\Phi:GL_r(k')\rtimes\mathrm{Gal}(k'/k)\to\mathbb C$ (with index type $\mathrm{Fin}\,r$) such that:
- $\Phi$ is a character (`IsChar`);
- $\Phi$ descends, in the sense of `DescendsTo`, to $\mathrm{mulMoebius}\big(\mathrm{greenCuspidal}_k(\mathrm{thetaChar}_T(|k|^r,x))\big)\in\mathrm{Hall}(k)$;
- $\Phi$ descends to $(-1)^r\cdot\mathrm{mulMoebius}\big(\mathrm{labelChar}_T(P^{\mathrm{map}})\big)\in\mathrm{Hall}(k')$.

**Proof.**
1. From `IsLabel`: $P$ is monic, $\deg P=r$, and $P(0)\ne0$. Then $x$ is integral over $k'$. The fields $k'(x)$ and $k'\otimes_kL$ are finite.
2. D4, with $c=P^{\mathrm{map}}$ and trivial divisibility, gives $g$, $a$, the root property and the averaging formula (called `h_avg`).
3. D3, with $S=\mathrm{minpoly}_{k'}x$, gives $\deg P\mid\operatorname{finrank}_kk'\cdot f$, say with quotient $s$. Therefore $L$ embeds into $k'(x)$ as a $k$-algebra (`nonempty_algHom_of_finrank_dvd`). Fix the embedding $\psi$.
4. Let $F,F_x$ be the Frobenius automorphisms of $k'$ and $k'(x)$ over $k$. Put $n_{(i,j)}=a_i+\deg P\cdot j$. For $m\in\mathbb N$ let $\chi_m:k'\otimes_kL\to k'(x)$ be the $k'$-algebra map induced from $F_x^{-m}\circ\psi$. Then $\chi_0$ composed with $\mathrm{map}(F^{n_i},\mathrm{id})$ equals $F_x^{n_i}\circ\chi_{a_i}$. This is checked on pure tensors and extended additively.
5. The private lemma `bijective_frobeniusAlgEquivOfAlgebraic_pow_of_roots`, together with the root property and the identity $g f=\deg P$, shows that $(i,j)\mapsto F^{n_{(i,j)}}$ is a bijection $\mathrm{Fin}\,g\times\mathrm{Fin}\,s\to\mathrm{Gal}(k'/k)$.
   - Surjectivity: given the $u$-th Frobenius power, its image of $x$ is a root of $P^{\mathrm{map}}$, so it lies in an orbit described by the root property. A modular-arithmetic argument with `root_pow_card_pow_eq_iff_modEq` then gives the index.
   - A cardinality count gives bijectivity.
6. Using coordinates with respect to the trace-dual basis, the product map $\pi=(\chi_{a_j})_j:k'\otimes_kL\to k'(x)^g$ is injective. A dimension count makes it a $k'$-linear equivalence $E$. Hence for units $t$, $\mathrm{class}(\text{mult. by }t)=\mathrm{class}(\text{mult. by }\pi t)$ (`simClassOf_eq_of_equiv`).
7. `exists_torus_induced_descendsTo`, applied with $\theta=\mathrm{thetaChar}_T(|k|^{\deg P},x)$ and the map $\varphi=\mathrm{val}\circ\chi_0$, gives a character $\Phi$. It descends to $\mathrm{mulMoebius}(\mathrm{greenCuspidal}_k\theta)$, and descends to any $X\in\mathrm{Hall}(k')$ satisfying a given norm-twisted rank-inner identity.
8. For $X=(-1)^r\cdot\mathrm{mulMoebius}(\mathrm{labelChar}_T(P^{\mathrm{map}}))$, verify that identity by a chain of equalities for each $B$:
   - pull the scalar out of `rankInner`;
   - apply `h_avg`;
   - reindex the mean by `finMean_equiv` along the equivalence of unit groups induced by $E$;
   - apply the private lemma `conj_thetaChar_prod_eq_prod_conj_thetaChar`. It rewrites the product over $j<g$ of conjugated theta-characters as the conjugate of a single theta-character of the product of Galois conjugates. Its proof uses `thetaChar_eq_apply_norm_pow` and the bijection of step 5.

---

## D6. `New.evalGL_labelChar_map`

**Hypotheses, in order.** The Part 3 setting without the scalar tower and without `hp`.
- $\sigma\in\mathrm{Gal}(k'/k)$.
- $c\in k'[X]$ with `IsLabel r c`.
- $g\in GL_n(k')$.

**Conclusion.**
$$(\mathrm{labelChar}_T\,c).\mathrm{evalGL}\big(\sigma(g)\big)=\big(\mathrm{labelChar}_T(c^{\sigma})\big).\mathrm{evalGL}(g),$$
where $\sigma(g)$ and $c^\sigma$ apply $\sigma$ entrywise, respectively to the coefficients.

**Proof.**
1. Give $k'$ a second algebra structure over itself, using $\sigma$ as the structure map. For it the Galois group of $k'$ over $k'$ is trivial: any $\tau$ fixes $\sigma(z)$, and $\sigma$ is surjective.
2. By `exists_forall_apply_eq_pow`, $\sigma(y)=y^{a}$ with $a=|k|^i$. Hence, by `aroots_map_frobenius_pow`, the roots in $K$ of a polynomial mapped by the twisted structure are the $a$-th powers of its roots. Mapping by $\sigma$ also preserves irreducibility.
3. The private lemma `lift_labelChar_map_of_forall_eq_one` gives $\mathrm{Lift}_{\mathbb C}$ from $\mathrm{labelChar}_T(c^{\mathrm{twist}})$ to $\mathrm{labelChar}_T(c)$. It is proved by induction on labels.
   - For an irreducible factor $P$, it uses `labelChar_eq_greenTau`, `greenTau_eq` and `rankPart_greenCuspidal_pow`.
   - It also uses the private lemma `lift_brauerLift_pow_of_forall_eq_one`, which lifts `brauerLift` to its $a$-th-power twist via `hasCommonLift_of_gal_trivial`.
   - It then applies `Lift.rankPart_mulMoebius_mul_constOne`.
   - Factors combine by `Lift.mul`.
4. The private lemma `evalGL_map_eq_of_lift` says: if $F$ lifts to $F'$ over $\mathbb C$ and the structure map is surjective, then $F'.\mathrm{evalGL}(g^{\mathrm{map}})=F.\mathrm{evalGL}\,g$. Its proof takes a common lift $\Phi$ and uses the identity element of the trivial Galois group, whose fixed field is $k'$, with `DescendsTo.iff_comp_inl_eq_evalGL`.
5. The twisted structure map is $\sigma$, so the claim follows.

---

## D7. `New.lift_detChar`

**Hypotheses, in order.** The Part 3 setting, with the scalar tower $k\to k'\to K$.
- $\chi\in\mathrm{MulChar}(k,\mathbb C)$.
- $\chi'\in\mathrm{MulChar}(k',\mathbb C)$.
- `h_name`: the element of $k'$ underlying $\mathrm{charName}_T(\chi')$ equals the image under $k\to k'$ of the element of $k$ underlying $\mathrm{charName}_T(\chi)$.

**Conclusion.** $\mathrm{Lift}_{\mathbb N}(\mathrm{detChar}\,\chi,\ \mathrm{detChar}\,\chi')$.

**Proof.** Fix $m$.
1. Put $x=\mathrm{image}_{K}(\mathrm{charName}_T\chi)$. Define the monoid homomorphism $\nu:M_m(k')\to\mathbb C$ by $\nu(M)=\mathrm{thetaChar}_T(|k|,x)(\det M\text{ in }K)$.
2. `exists_norm_char_semidirect`, for the Galois action `galActionGL` and $\nu$, gives a character $\vartheta$ of $GL_m(k')\rtimes\mathrm{Gal}(k'/k)$. It satisfies $\vartheta(s)=\prod_\tau\nu(\tau\cdot s_{\mathrm{left}})$, and it descends on cosets of $\sigma$ whose fixed field is $k$ via $\nu$ of the underlying matrix. Take $\vartheta$ as common lift. It lies in `virtualChars ℕ` by `IsChar.mem_virtualChars`.
3. Descent to $\mathrm{detChar}\,\chi$ over $k$: use the descent property of $\vartheta$, the identity `RingHom.map_det`, `thetaChar_charName` and the scalar-tower compatibility. This reduces to D2.
4. Descent to $\mathrm{detChar}\,\chi'$ over $k'$ is equivalent (`DescendsTo.iff_comp_inl_eq_evalGL`) to $\vartheta(\mathrm{inl}\,g)=(\mathrm{detChar}\,\chi').\mathrm{evalGL}\,g$. Let $z=\det g\in K$. Then
$$\vartheta(\mathrm{inl}\,g)=\mathrm{thetaChar}_T\big(|k|,x\big)\Big(\prod_{\tau}\tau(\det g)\Big)=\mathrm{thetaChar}_T(|k|,x)\big(z^{\sum_{i<\operatorname{finrank}_kk'}|k|^i}\big).$$
The first equality uses $\det(\tau g)=\tau(\det g)$. The second uses `Algebra.norm_eq_prod_automorphisms` and `algebraMap_norm_eq_pow_sum`.
5. By `thetaChar_eq_apply_norm_pow`, this equals $\mathrm{thetaChar}_T(|k'|,x)(z)$. By `thetaChar_charName` for $\chi'$ and `h_name`, this equals $\chi'(\det g)$, which is the required value by D2.

---

## D8. `New.hasFixedField_iff_ne_one`

**Hypotheses, in order.** The Part 3 setting with the tower, with finiteness of $k,k'$ not used, and $hp$: $\operatorname{finrank}_kk'$ is prime. Also $\sigma\in\mathrm{Gal}(k'/k)$.

**Conclusion.** $\mathrm{HasFixedField}_k(\sigma)\iff\sigma\ne1$. That is, the image of $k$ in $k'$ equals the set of fixed points of $\sigma$ if and only if $\sigma$ is not the identity.

**Proof.**
1. Let $\mathrm{fixed}$ be the $k$-subalgebra of $k'$ on which $\sigma$ agrees with the identity. The fixed-field condition is equivalent to $\mathrm{fixed}=\bot$.
2. Since $\operatorname{finrank}_kk'$ is prime, the lattice of intermediate subalgebras is a simple order (`isSimpleOrder_of_finrank_prime`). Hence $\mathrm{fixed}=\bot\iff\mathrm{fixed}<\top$.
3. $\mathrm{fixed}<\top\iff\mathrm{fixed}\ne\top\iff\sigma\ne1$.

---

## D9. `New.DescendsTo.card_mul_classInner`

**Hypotheses, in order.** `hp` (prime degree) and the Part 3 setting with tower.
- $F,G\in\mathrm{Hall}(k)$.
- $\Phi,\Psi:\mathrm{GalSemidirect}(k,k',n)\to\mathbb C$.
- $\Phi$ and $\Psi$ are class functions.
- $\Phi$ descends to $F$ and $\Psi$ descends to $G$.

**Conclusion.**
$$|\mathrm{Gal}(k'/k)|\cdot\langle\Phi,\Psi\rangle=\langle\Phi\circ\mathrm{inl},\Psi\circ\mathrm{inl}\rangle+\big(|\mathrm{Gal}(k'/k)|-1\big)\cdot\mathrm{rankInner}_{|n|}(F,G).$$

**Proof.**
1. Let $\pi=\mathrm{rightHom}$. For $\sigma\in\mathrm{Gal}$ define
$$\mathrm{coset}(\sigma)=[\,\cdot:\ker\pi\,]\cdot\mathrm{finMean}_s\big(\mathbf 1_{\pi s=\sigma}\,\overline{\Phi(s)}\Psi(s)\big).$$
2. For $\sigma=1$, $\mathrm{coset}(1)=\langle\Phi\circ\mathrm{inl},\Psi\circ\mathrm{inl}\rangle$. This uses that $\pi$ is surjective with $\pi(s)=s_{\mathrm{right}}$, so the index of $\ker\pi$ is the group order of Galois group (`index_ker`).
3. For $\sigma\ne1$, D8 gives that $\sigma$ has fixed field $k$. `exists_isRootChoice_GL` provides a root choice. `IsRootChoice.index_mul_finMean_eq_classInner` is applied with the two descent hypotheses and the class-function invariances. It gives $\mathrm{coset}(\sigma)=\langle F.\mathrm{evalGL},G.\mathrm{evalGL}\rangle$, which equals $\mathrm{rankInner}_{|n|}(F,G)$ by `classInner_evalGL`.
4. $|\mathrm{Gal}|\langle\Phi,\Psi\rangle=\sum_\sigma\mathrm{coset}(\sigma)$ by `index_ker`, `finMean_sum` and surjectivity of $\pi$.
5. Split off the term $\sigma=1$ (`add_sum_erase`). Substitute steps 2 and 3, and count $|\mathrm{Gal}|-1$ remaining terms.

---

## D10. `New.shintani_lift_labelChar`

**Hypotheses, in order.** `hp` and the Part 3 setting with tower, with `T` faithful. Also $c\in k[X]$ with `IsLabel r c`.

**Conclusion.** $\mathrm{Lift}_{\mathbb N}$ from $\mathrm{labelChar}_T(c)\in\mathrm{Hall}(k)$ to $\mathrm{labelChar}_T(c^{\mathrm{map}})\in\mathrm{Hall}(k')$, where $c^{\mathrm{map}}$ is $c$ mapped along $k\to k'$.

**Proof.** Induction through `IsLabel.induction_irreducible_mul` over $K$, with the conclusion as predicate.
- *Base case:* $c=1$, by simplification.
- *Step:* given $P$ (monic, irreducible, with $P(0)\ne0$ and a root $x\in K$) and the statement for $c$, it suffices to prove the statement for $P$ alone. Indeed, $\mathrm{labelChar}$ and polynomial mapping are multiplicative, and `Lift.mul` combines.

*Case 1: $P(1)=0$.* Then $P=X-1$ by `minpoly.eq_of_irreducible_of_monic`. By `labelChar_X_sub_C`, using that `charName` of the trivial character is $1$, $\mathrm{labelChar}_T(P)=\mathrm{rankPart}_1(\mathrm{detChar}\,1)$. The same holds for $P^{\mathrm{map}}$ over $k'$. D7 (with `h_name` verified by simplification) gives $\mathrm{Lift}_{\mathbb N}(\mathrm{detChar}\,1,\mathrm{detChar}\,1)$. Applying `Lift.rankPart_of_hasCommonLift` at dimension $1$ gives the claim.

*Case 2: $P(1)\ne0$.* Put $m=\deg P\ne0$. Then `IsLabel m P`. By `labelChar_eq_greenTau` and `greenTau_eq`,
$$\mathrm{labelChar}_T(P)=(-1)^m\,\mathrm{rankPart}_m\big(\mathrm{greenCuspidal}_k\theta\big),\qquad\theta=\mathrm{thetaChar}_T(|k|^m,x).$$
A finite field $L$ of degree $m$ over $k$ exists (`finrank_extension`). D5 then gives a character $J$ that descends to $\mathrm{mulMoebius}(\mathrm{greenCuspidal}_k\theta)$ and to $(-1)^m\cdot\mathrm{mulMoebius}(\mathrm{labelChar}_T(P^{\mathrm{map}}))$. The private lemma `lift_labelChar_of_not_isRoot_one` finishes, as follows. Write $Y=\mathrm{labelChar}_T(P)$ and $Y'=\mathrm{labelChar}_T(P^{\mathrm{map}})$.
1. By `rankPart_labelChar`, it suffices to lift $\mathrm{rankPart}_mY$ to $\mathrm{rankPart}_mY'$.
2. From `exists_lift_brauerLift` obtain $B$ with a $\mathbb Z$-lift of $\mathrm{brauerLift}_k\theta$ to $B$. Take a common lift $\beta$ in degree $m$. Take also a common lift $\Phi$ obtained from `Lift.rankPart_mulMoebius_mul_constOne`. Then $\Phi$ descends to $Y$ over $k$, and $\Phi\circ\mathrm{inl}=C.\mathrm{evalGL}$ with $C=(-1)^m\mathrm{rankPart}_m(\mathrm{mulMoebius}(B)\cdot\mathrm{constOne})$.
3. Two rank inner products are computed.
   - $\mathrm{rankInner}_m(\mathrm{mulMoebius}(\mathrm{greenCuspidal}_k\theta),\mathrm{brauerLift}_k\theta)=1$. This is the private lemma `rankInner_greenCuspidal_mulMoebius_brauerLift`. It uses `rankInner_labelChar_mul_constOne` and `rankInner_labelChar`.
   - $\mathrm{rankInner}_m((-1)^m\mathrm{mulMoebius}(Y'),B)=\mathrm{rankInner}_m(Y',C)$. This is the private lemma `rankInner_neg_one_pow_smul_mulMoebius_labelChar`.
4. Apply D9 to $J,\beta$. Let $N=\langle J,\beta\rangle$, an integer by `IsChar.exists_classInner_eq`. Combined with step 3, this gives $\langle Y'.\mathrm{evalGL},\Phi\circ\mathrm{inl}\rangle=1+|\mathrm{Gal}|(N-1)$.
5. Apply D9 to $\Phi,\Phi$. With $\mathrm{rankInner}_m(Y,Y)=1$, this gives $|\mathrm{Gal}|\langle\Phi,\Phi\rangle=\langle\Phi\circ\mathrm{inl},\Phi\circ\mathrm{inl}\rangle+|\mathrm{Gal}|-1$.
6. Define $\Psi(s)=Y'.\mathrm{evalGL}(s_{\mathrm{left}})$ if $s_{\mathrm{right}}=1$, and $\Psi(s)=\Phi(s)$ otherwise.
   - `IsLabel.isIrreducibleChar_labelChar` shows $Y'.\mathrm{evalGL}$ is an irreducible character.
   - It is stable under the Galois action, by the private lemma `labelChar_map_evalGL_galActionGL`, which derives from D6.
   - `IsIrreducibleChar.extend_semidirect`, with steps 4 and 5, shows that $\Psi$ is an irreducible character.
7. $\Psi$ descends to $Y$: identify cosets of $\sigma\ne1$ by D8, and use the descent of $\Phi$. $\Psi$ descends to $Y'$ via `inl`. Hence $\Psi$, in `virtualChars ℕ`, is a common lift. `Lift.rankPart_of_hasCommonLift` gives the lift of the rank-$m$ parts.
