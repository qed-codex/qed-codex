---
module: "src/Lib/ClassField/Global/NormTheorems.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a35fb9ee1b03cc2685aa3c9def723285a805dc4dab986c49c6ab3e7c6f8c48d3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 5, "verified": 1, "wrong": 0}
---

# Setting

All six declarations are theorems, stated as lemmas, in the namespace `New`. Nothing is defined, so computability does not arise. The namespaces `Subgroup`, `QZChar`, `QuotientGroup`, `Set`, `Module`, `Function`, `IsScalarTower` and `Algebra` are open. D1 is stated with the pointwise action of a group on subsets available.

**Ambient variables.**
- $\Gamma$ is a group with a topology. It lies in `Type`, and it is explicit.
- $K$ and $L$ lie in `Type` (not in an arbitrary universe) and are implicit. Each is a field carrying the structure `EmbeddedNumberField`. This means each is a number field with a chosen algebra structure over the fixed algebraic closure $\Omega$ of $\mathbb Q$ (`New.Ω`).
- There is an algebra structure $K\to L$.
- $\Gamma$ acts on $\Omega$ by ring automorphisms, and `IsProGalois Γ K Ω` holds. So $\Gamma$ is a profinite group acting as the Galois group of $\Omega/K$ with open stabilisers.
- $\chi$ is a continuous character $\Gamma\to\mathbb Q/\mathbb Z$ (an element of `QZChar Γ`). It is an explicit variable.

**Later assumptions.** After D2 the module makes $\Gamma$ implicit and adds three assumptions:
- `IsScalarTower K L Ω`;
- `IsProGalois (ker χ) L Ω`, named `hχ`, where $\ker\chi\le\Gamma$ carries the subspace topology;
- `IsGalois K L`.

**Which variables each declaration uses.**
- D1 and D2 use only $\Gamma$ and $K$ (with $\chi$ and $L$ not in play).
- D3 uses $K$, $L$, the scalar tower and `IsGalois K L`. Its statement does not mention $\chi$ or `hχ`.
- D4 drops the two `EmbeddedNumberField` structures and assumes plain `NumberField K` and `NumberField L`. $\Omega$ then does not occur in its statement.
- D5 omits `IsGalois K L`.
- D6 keeps all the assumptions.

**Notation.**
- $\mathbb A_f^K$ is the ring of finite adeles of $K$, and $(\mathbb A_f^K)^\times$ is the group of finite ideles.
- $\iota_K:K^\times\to(\mathbb A_f^K)^\times$ is `principalIdele`.
- $\mathrm{Off}(S)$ is `idelesUnitOff S`, the subgroup of ideles that are local units at all places outside $S$.
- $\mathrm{Art}_\Gamma$ is `artinMap Γ`, the global Artin map to the topological abelianisation $\Gamma^{ab}$.
- $\bar\chi=$ `abelianLift χ` is the induced homomorphism $\Gamma^{ab}\to\mathbb Q/\mathbb Z$, written multiplicatively.
- $N_{\mathbb A}$ is `adeleNorm K L`, the adelic norm $\mathbb A_f^L\to\mathbb A_f^K$.
- $\mathrm{Gal}(\Omega/K)$ and $\mathrm{Gal}(L/K)$ are the automorphism groups over $K$.

---

## D1. `New.isClosed_range_artinMap`

**Statement.** For $\Gamma$ and $K$ as in the Setting, the range of $\mathrm{Art}_\Gamma$ is a closed subset of $\Gamma^{ab}$.

**Proof.**
1. Put $H=\mathrm{Off}(\emptyset)\sqcup\ker\mathrm{Art}_\Gamma$, a subgroup of $(\mathbb A_f^K)^\times$.
2. $H$ has finite index, by `New.finiteIndex_idele_subgroup_of_isOpen`. Its two hypotheses are checked as follows.
   - $H$ is open. It contains the open subgroup $\mathrm{Off}(\emptyset)$ (`New.isOpen_idelesUnitOff`), and a subgroup containing an open subgroup is open.
   - $H$ contains $\iota_K(x)$ for each totally positive $x$. This holds because `New.artinMap_principalIdele_eq_one_of_isTotallyPositive` puts $\iota_K(x)$ in the kernel of $\mathrm{Art}_\Gamma$.
3. Let $C=\mathrm{Art}_\Gamma(\mathrm{Off}(\emptyset))$. It is compact. The source is compact by `New.isCompact_idelesUnitOff_empty`, and $\mathrm{Art}_\Gamma$ is continuous by `New.continuous_artinMap`.
4. The range of $\mathrm{Art}_\Gamma$ equals $\bigcup_{q}\mathrm{Art}_\Gamma(\mathrm{out}\,q)\cdot C$, where $q$ runs over cosets of $H$.
   - The ideles are the union of the cosets $\mathrm{out}(q)H$.
   - The image of $H$ equals the image of $\mathrm{Off}(\emptyset)$, since the kernel contributes nothing.
5. Each translate of $C$ is compact, and the union is finite because $H$ has finite index. So the range is compact.
6. A compact subset of the Hausdorff space $\Gamma^{ab}$ is closed.

---

## D2. `New.artinMap_surjective`

**Statement.** $\mathrm{Art}_\Gamma:(\mathbb A_f^K)^\times\to\Gamma^{ab}$ is surjective. Here $\Gamma$ is explicit and $K$ implicit.

**Proof.**
1. Fix $\sigma\in\Gamma^{ab}$. We must show $\sigma$ lies in the range.
2. The range is a closed subgroup (D1). By `New.QZChar.mem_of_forall_abelianLift` it suffices to prove the following. If $\psi$ is a continuous character of $\Gamma$ with $\bar\psi$ trivial on the range, then $\bar\psi(\sigma)=1$.
3. Fix such $\psi$. Put $U=\ker\psi$ and $F=$ `fixedFieldOf U`.
4. **Reduction.** It suffices to show $[\Gamma:U]=1$.
   - Then $U=\Gamma$.
   - Lift $\sigma$ to some $g\in\Gamma$, using surjectivity of the quotient map.
   - By `New.QZChar.abelianLift_mk` and `New.QZChar.toHom_apply`, $\bar\psi(\sigma)=\psi(g)$ in additive notation, which is $0$ since $g\in U$.
5. **Counting places.** For every finite place $v$ of $K$, the set of places $w$ of $F$ with $w\mid v$ and $w.q=v.q$ has cardinality $[F:K]$.
   - By hypothesis on $\psi$ and `New.artinMap_locIdele`, $\bar\psi$ is trivial on $\mathrm{artinAt}_v(x)$ for every $x\in K_v^\times$. Indeed $\mathrm{artinAt}_v(x)=\mathrm{Art}_\Gamma(\mathrm{locIdele}_v x)$ lies in the range.
   - Apply `New.IsPlaceOver.artinAt_trivial_iff_decompGroup_le` to the place `placeOver v` (using `New.FinPlace.isPlaceOver_placeOver`). It gives that the decomposition group of `placeOver v` lies in $U$.
   - By `New.IsPlaceOver.ncard_above_mul_relIndex_eq_finrank` with $L=F$, the number of places of $F$ above $v$, times the relative index of the decomposition group in $U$, equals $[F:K]$.
   - That relative index is 1, because the decomposition group is contained in $U$.
   - By `New.IsPlaceOver.q_eq_and_comap_ne_self_of_decompGroup_le`, every place above $v$ has $w.q=v.q$. So the extra condition $w.q=v.q$ is automatic.
6. **Comparing densities.**
   - `New.hasPrimeDensity_const` says the constant function $[F:K]$ has prime density $[F:K]$.
   - `New.hasPrimeDensity_card_degree_one`, applied to $F$ and the constant 1, says $v\mapsto\#\{w\mid v,\ w.q=v.q\}$ has prime density 1.
   - By step 5 the two functions agree at every $v$. So `New.HasPrimeDensity.re_le_re` gives $[F:K]\le1$.
7. By `New.finrank_fixedFieldOf`, $[F:K]=[\Gamma:U]$, and this index is positive. Hence $[\Gamma:U]=1$.

---

## D3. `New.exists_isProGalois_ker_of_isCyclic`

**Statement.** Assume $K,L$ are as in the Setting, with `IsScalarTower K L Ω` and `IsGalois K L`. Suppose $\mathrm{Gal}(L/K)$ is cyclic. Then there exists a continuous character $\chi:\mathrm{Gal}(\Omega/K)\to\mathbb Q/\mathbb Z$ such that `IsProGalois (ker χ) L Ω` holds.

**Proof.**
1. **A restriction map.** By `New.exists_galois_restrict` applied to the map $L\to\Omega$, there is a continuous homomorphism $\varphi:\mathrm{Gal}(\Omega/K)\to\mathrm{Gal}(L/K)$. It satisfies $\iota(\varphi(g)x)=g\,\iota(x)$ for all $g$ and $x\in L$, where $\iota:L\to\Omega$ is the structure map. The hypothesis of that lemma follows from the scalar tower.
2. **A character with trivial kernel.** `New.QZChar.exists_ker_eq_of_isCyclic` applies to the trivial open subgroup of $\mathrm{Gal}(L/K)$. Its quotient is cyclic by assumption. It gives a character $\psi$ of $\mathrm{Gal}(L/K)$ with $\ker\psi=1$.
3. **The character.** Take $\chi=\psi\circ\varphi$, that is `QZChar.comap φ ψ`. By `New.IsProGalois.of_fixingSubgroup_eq`, it suffices to show that the subgroup of $\mathrm{Gal}(\Omega/K)$ fixing $\iota(L)$ pointwise equals $\ker\chi$.
4. **Equality of the two subgroups.**
   - By the identity in step 1 and injectivity of $\iota$, an element $g$ fixes $L$ pointwise iff $\varphi(g)=1$.
   - Since $\ker\psi=1$, $\varphi(g)=1$ iff $g\in\ker(\psi\circ\varphi)$. This holds by unfolding the definition of `New.QZChar.comap`.

---

## D4. `New.hasse_norm`

**Statement.** Let $K,L$ be number fields, with an algebra structure $K\to L$, `IsGalois K L`, and cyclic $\mathrm{Gal}(L/K)$. Let $x\in K^\times$. Suppose:
- (h_loc) for every finite place $v$ of $K$, the image of $x$ in the completion $K_v$ lies in the topological closure of $\{\,N_{L/K}(y)\text{ mapped to }K_v : y\in L\,\}$;
- (hx_pos) $x$ is totally positive, meaning $\varphi(x)>0$ for every ring homomorphism $\varphi:K\to\mathbb R$.

Then there is $z\in L^\times$ whose norm $N_{L/K}(z)$ equals $x$. This is the Hasse norm theorem for cyclic extensions.

**Proof.**
1. Give $L$ the algebra structure over $\Omega$ coming from a chosen embedding of $L$ into $\Omega$, and give $K$ the composite embedding. This makes the instances needed by the earlier results available, including the scalar tower.
2. By D3 (applied to the cyclic group $\mathrm{Gal}(L/K)$), obtain a character $\chi$ of $\mathrm{Gal}(\Omega/K)$ with `IsProGalois (ker χ) L Ω`.
3. Let $\alpha\in H^2(\mathrm{Gal}(\Omega/K),\Omega^\times)$ be `cyclicClass` of $\chi$ evaluated on $x$. Here $x$ is viewed as an invariant of $\Omega^\times$ through `DiscreteUnits.ofBase`.
4. By `New.IsTotallyPositive.exists_resH2_cyclicClass_eq_zero`, since $x$ is totally positive, there is an open subgroup $U$ of $\mathrm{Gal}(\Omega/K)$ with two properties. It contains every complex conjugation, and the restriction of $\alpha$ to $U$ is zero.
5. **Local triviality.** Let $A$ be a place of $\Omega$ above a finite place $v$ of $K$. Then the restriction of $\alpha$ to the decomposition group of $A$ is zero.
   - From (h_loc), `New.abelianLift_artinAt_eq_one_of_mem_closure` shows that $\bar\chi$ of the local Artin symbol at $v$ of $\iota_K(x)$ is 1.
   - By `New.IsPlaceOver.abelianLift_artinAt_eq_one_iff`, this is equivalent to that restriction vanishing.
6. Apply `New.albert_brauer_hasse_noether`, with the local vanishing of step 5 and the properties of $U$ from step 4. It gives $\alpha=0$.
7. By `New.cyclicClass_eq_zero_iff_norm`, applied with `hχ` as its pro-Galois hypothesis, $\alpha=0$ iff $x$ is a norm from $L^\times$. This yields $z$.

---

## D5. `New.index_ker_abelianLift_comp_artinMap`

**Statement.** Assume `IsScalarTower K L Ω` and `IsProGalois (ker χ) L Ω`; `IsGalois K L` is not assumed. For the explicit $\chi$,
$$\bigl[(\mathbb A_f^K)^\times:\ker(\bar\chi\circ\mathrm{Art}_\Gamma)\bigr]=[L:K].$$

**Proof.** The proof is a chain of three equalities.
1. The index of $\ker(\bar\chi\circ\mathrm{Art}_\Gamma)$ equals the index of $\ker\bar\chi$ in $\Gamma^{ab}$. The lemma `index_comap_of_surjective` applies along $\mathrm{Art}_\Gamma$, which is surjective by D2.
2. The index of $\ker\bar\chi$ equals the index of $\ker\chi$ in $\Gamma$. Pull back along the surjective quotient map $\Gamma\to\Gamma^{ab}$. Composing it with $\bar\chi$ gives the character $\chi$ itself.
3. By `New.eq_fixingSubgroup_of_isProGalois`, applied with `hχ`, the index of $\ker\chi$ equals $[L:K]$.

---

## D6. `New.abelianLift_artinMap_eq_one_iff`

**Statement.** Assume `IsScalarTower K L Ω`, `IsProGalois (ker χ) L Ω` and `IsGalois K L`. For the character $\chi$ and a finite idele $a\in(\mathbb A_f^K)^\times$,
$$\bar\chi(\mathrm{Art}_\Gamma(a))=1\iff\exists\,x\in K^\times,\ \exists\,y\in(\mathbb A_f^L)^\times:\ x\text{ is totally positive and }a=\iota_K(x)\cdot N_{\mathbb A}(y).$$
Here $N_{\mathbb A}(y)$ is the image of $y$ under the unit-level map induced by `adeleNorm K L`.

**Proof.**
1. **Definitions.**
   - Let $P\subseteq K^\times$ be the subgroup of totally positive elements. It is the intersection, over all real embeddings $\varphi$, of the preimages of the positive reals under $\varphi$. Membership in $P$ is exactly total positivity.
   - Let $W=\iota_K(P)\sqcup N_{\mathbb A}\bigl((\mathbb A_f^L)^\times\bigr)$.
   - Let $N=\ker(\bar\chi\circ\mathrm{Art}_\Gamma)$.
2. **$W$ is open.** It suffices that $W$ contains a neighbourhood of 1.
   - The image of $\mathrm{Off}(\emptyset)$ under the unit-level adelic norm is closed. It is a continuous image of a compact set, by `New.isCompact_idelesUnitOff_empty`.
   - By `New.QZChar.eventually_artinAt_eq_one`, for $b$ near 1 we have $b\in\mathrm{Off}(\emptyset)$ and $\bar\chi(\mathrm{artinAt}_v(b_v))=1$ for all $v$.
   - For such $b$ it suffices to show $b$ lies in the norm image of $\mathrm{Off}(\emptyset)$. By `New.mem_of_locIdele_mem` and the closedness just noted, it is enough that each $\mathrm{locIdele}_v(b_v)$ lie in that image.
   - Fix $v$. By `New.FinPlace.comap_surjective`, choose a place $w$ of $L$ above $v$.
   - By `New.exists_localNorm_of_abelianLift_artinAt`, there is $y\in L_w^\times$ whose local norm is $b_v$.
   - Local norms preserve absolute value (`New.norm_localNorm`), and $b_v$ is a unit. So $y$ is a local unit.
   - Then $\mathrm{locIdele}_w(y)\in\mathrm{Off}(\emptyset)$ by `New.locIdele_mem_idelesUnitOff`.
   - By `New.adeleNorm_locIdele`, its norm is $\mathrm{locIdele}_v(b_v)$.
3. **Applying the second inequality.** $W$ contains $\iota_K(x)$ for each totally positive $x$, and it contains all norms of ideles of $L$, directly from its definition. So `New.second_inequality`, applied to $L$, shows that $W$ has finite index and $[(\mathbb A_f^K)^\times:W]\le[L:K]$.
4. **$W\le N$.**
   - $\iota_K(P)\subseteq N$ by `New.artinMap_principalIdele_eq_one_of_isTotallyPositive`.
   - The norm image lies in $N$ by `New.abelianLift_artinMap_adeleNorm`.
5. **$W=N$.** Suppose $W\subsetneq N$. Then the index of $N$ is strictly smaller than the index of $W$, which is at most $[L:K]$. But the index of $N$ equals $[L:K]$ by D5, a contradiction.
6. **Conclusion.** $a\in N$ iff $a\in W$. Unfolding $W$ as a join of subgroups, and using the characterisation of $P$, gives the stated existence of $x$ and $y$. The equation is obtained after commuting the two sides.
