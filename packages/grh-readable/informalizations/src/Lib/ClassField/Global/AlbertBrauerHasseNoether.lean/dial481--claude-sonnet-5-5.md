---
module: "src/Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "90d94be3e6b4c62d84eaeae802e9bd7be2129086fb65902323e09d6444db5cf0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 16, "verified": 3, "wrong": 4}
---

# Account of the module

## Setting

**Structure.** The module has three parts.
- A first part inside `namespace New`, containing D1–D8.
- A section `SecondInequality`, in which `New` is opened and there is a local low-priority instance making every finite type a `Fintype`. It contains D9–D12.
- A second part inside `namespace New`, containing D13–D23.

Many namespaces are opened, such as `NumberField`, `Cohomology`, `QZChar`, `DiscreteModule`, `DiscreteUnits` and `Units`. They only affect name resolution. No definition in the module is made noncomputable, apart from one private helper, `localSymbols` (see D21), which is noncomputable.

Throughout, $\Omega=$ `New.Ω` is the fixed algebraic closure of $\mathbb Q$ (algebraically closed, characteristic 0). "Complex conjugation" means the predicate `IsComplexConj`: an element $c$ of a group acting on $\Omega$ is a complex conjugation if there is a ring homomorphism $j:\Omega\to\mathbb C$ with $j(c\cdot x)=\overline{j(x)}$ for all $x$.

**Part 1 (D1–D8).** Variables are $\Gamma,K$ in `Type` (not a general universe), with $\Gamma$ a group with a topology and $K$ a field. From D2 on, the following are also in scope:
- an element $c\in\Gamma$;
- a $K$-algebra structure on $\Omega$;
- a multiplicative semiring action of $\Gamma$ on $\Omega$;
- an instance $G$ of `IsProGalois Γ K Ω`, i.e. $\Gamma$ is a profinite group acting as the Galois group of $\Omega/K$ with open stabilisers.

**Section SecondInequality (D9–D12).**
- D9 uses a monoid $G$ and a finite type $\iota$, both in `Type*` (any universe).
- D10–D12 use fields $K,L$ (in `Type*`) that are number fields, with $L$ a $K$-algebra and $L/K$ Galois.
- They also use a subgroup $W\le(\mathbb A_{f,K})^\times$ of the finite ideles of $K$.
- Two hypotheses are included in D10–D12: `hW_open` ($W$ is open) and `hW_pos` (for every $x\in K^\times$ totally positive, the principal idele of $x$ lies in $W$).
- $L$ is an explicit argument of D11 and D12, and does not occur in D10.

**Part 2 (D13–D23).** Variables are $\Gamma,K,L$ in `Type`, with $\Gamma$ a topological group, $K,L$ number fields, and $L$ a $K$-algebra. From D15 on, the following are also in scope:
- $K$- and $L$-algebra structures on $\Omega$, with `IsScalarTower K L Ω`;
- an action of $\Gamma$ on $\Omega$ with `IsProGalois Γ K Ω`;
- a continuous character $\chi:\Gamma\to\mathbb Q/\mathbb Z$ (an element of `QZChar Γ`), with $\ker\chi$ its kernel subgroup;
- the instance `IsProGalois (ker χ) L Ω`.

Notation: $N_{L/K}$ denotes the adelic norm `adeleNorm K L` from finite adeles of $L$ to those of $K$. It induces a homomorphism of idele groups.

---

## D1. `New.Cohomology.isTotallyPositive_of_isTotallyComplex`

**Statement.** If $K$ is totally complex (`IsTotallyComplex K`), then every $x\in K$ is totally positive: $\varphi(x)>0$ for every ring homomorphism $\varphi:K\to\mathbb R$.

**Proof.** Let $\varphi$ be given. Composing with $\mathbb R\hookrightarrow\mathbb C$ gives a complex embedding of $K$. It is real, since it equals its own conjugate. This contradicts the fact that a totally complex field has no real complex embeddings (`complexEmbedding_not_isReal`).

## D2. `New.Cohomology.isReal_comp_algebraMap`

**Statement.** Let $j:\Omega\to\mathbb C$ be a ring homomorphism with $j(c\cdot x)=\overline{j(x)}$ for all $x\in\Omega$. Then the complex embedding $j\circ(K\to\Omega)$ of $K$ is real (fixed by conjugation).

**Proof.** Check equality of embeddings pointwise. Rewrite using the hypothesis in reverse and the identification of `star` with complex conjugation.

## D3. `New.exists_isComplexConj`

**Statement.** The group $\Gamma$ is an explicit argument. Let $K$ be a number field and $w$ a real infinite place of $K$. Then some $c\in\Gamma$ is a complex conjugation.

**Proof.**
1. Let $j:\Omega\to\mathbb C$ extend the embedding of $K$ representing $w$ (via `lift`, as $\Omega$ is an algebraic closure).
2. Because $w$ is real, $j$ and $\bar j$ agree on $K$.
3. By `exists_apply_smul_eq_of_comp_algebraMap_eq`, there is $c\in\Gamma$ with $j(c\cdot x)=\overline{j(x)}$ for all $x$.
4. This $c$ is a complex conjugation, witnessed by $j$.

## D4. `New.IsComplexConj.mul_self`

**Statement.** With the instance $G$ in scope, a complex conjugation $c$ satisfies $c\cdot c=1$.

**Proof.** Take $j$ as in the definition. The action of $\Gamma$ on $\Omega$ is faithful (`G.faithful`). So it suffices to show $c\cdot(c\cdot x)=x$ for all $x$. Since $j$ is injective, this reduces to $\overline{\overline{j(x)}}=j(x)$, using `mul_smul` and the defining property of $j$.

## D5. `New.IsTotallyPositive.exists_resH2_cyclicClass_eq_zero`

**Statement.** Let $\chi\in$ `QZChar Γ` and $x\in K^\times$ with $x$ totally positive. Then there is an open subgroup $U\le\Gamma$ such that:
1. every complex conjugation $c\in\Gamma$ lies in $U$;
2. the restriction to $U$ of the class $\mathrm{cyclicClass}(\chi)(x)\in H^2(\Gamma,\Omega^\times)$ is zero. Here $x$ is regarded as a $\Gamma$-invariant of $\Omega^\times$ (written additively) via `DiscreteUnits.ofBase`.

**Proof.**
1. $\Omega^\times$ is 2-divisible (`exists_nsmul`, since $\Omega$ is algebraically closed). Choose $y$ with $y^2=x$ (additively, $2y=x$).
2. Let $U$ be the intersection of two open subgroups: the stabiliser of $y$, open by `isOpen_stabilizer`, and the kernel of $\chi+\chi$, open by `isOpen_ker`.
3. For $g\in U$, $g$ fixes $y$ and $2\chi(g)=0$. Apply `resH2_cyclicClass_eq_zero` with $k=2$, $r=y$. This gives (2).
4. For (1), let $c$ be a complex conjugation with embedding $j$.
   - By D2, $j|_K$ is real, giving a real embedding $\varphi:K\to\mathbb R$.
   - Then $j(y)^2=\varphi(x)>0$, so $\operatorname{Im}j(y)=0$.
   - Hence $j(c\cdot y)=\overline{j(y)}=j(y)$, and by injectivity $c$ fixes $y$.
   - By D4 and `map_mul_eq_one`, $(\chi+\chi)(c)=\chi(c^2)=0$.
   - So $c\in U$.

## D6. `New.IsComplexConj.false_of_isTotallyComplex`

**Statement.** If $c$ is a complex conjugation and $K$ is totally complex, then `False`.

**Proof.** Take the witness $j$. By D2, $j|_K$ is a real complex embedding of $K$. This contradicts total complexity (`complexEmbedding_not_isReal`).

## D7. `New.IsComplexConj.cyclotomicCharMod_eq_neg_one`

The topology on $\Gamma$ is not used.

**Statement.** If $c$ is a complex conjugation and $N\neq0$ is a natural number, then the mod-$N$ cyclotomic character satisfies $\chi_N(c)=-1$ in $(\mathbb Z/N)^\times$.

**Proof.**
1. Take $j$ for $c$.
2. By `cyclotomicCharMod_eq_iff`, it suffices to show that $c\cdot\zeta=\zeta^{N-1}$ for every $\zeta$ with $\zeta^N=1$. This shows that the representative of $\chi_N(c)$ in $\{0,\dots,N-1\}$ is $N-1$.
3. Both $c\cdot\zeta$ and $\zeta^{N-1}$ are inverses of $\zeta$.
   - For $c\cdot\zeta$: $j(\zeta)$ is a root of unity, so it has norm 1, so $\overline{j\zeta}\,j\zeta=1$. Injectivity of $j$ then gives $(c\cdot\zeta)\zeta=1$.
   - For $\zeta^{N-1}$: $\zeta^{N-1}\zeta=\zeta^N=1$.
   - Uniqueness of inverses (`left_inv_eq_right_inv`) gives $c\cdot\zeta=\zeta^{N-1}$.
4. An element of $\mathbb Z/N$ with representative $N-1$ equals $-1$.

## D8. `New.IsComplexConj.cyclotomicChar_eq_neg_one`

The topology on $\Gamma$ is not used.

**Statement.** If $c$ is a complex conjugation and $l$ is prime, then the $l$-adic cyclotomic character satisfies $\chi_{l}(c)=-1$ in $\mathbb Z_l^\times$.

**Proof.** Two elements of $\mathbb Z_l$ agree when their images in $\mathbb Z/l^r$ agree for every $r$ (`ext_of_toZModPow`). By `cyclotomicCharMod_prime_pow_eq`, the image of $\chi_l(c)$ mod $l^r$ is $\chi_{l^r}(c)$. By D7 with $N=l^r$ this equals $-1$.

---

## D9. `New.exists_mul_prod_eq_one`

**Statement.** Let $G$ be a monoid and $\iota$ a finite type. Let $\psi:G\to\mathbb C$ be a monoid homomorphism and $c_i:G\to\mathbb C$ ($i\in\iota$) monoid homomorphisms. Suppose that for every $x\in G$ with $c_i(x)\neq-1$ for all $i$, we have $\psi(x)=1$. Then there is a finite subset $T\subseteq\iota$ with $\psi\cdot\prod_{i\in T}c_i=1$. The product is taken pointwise in the monoid of homomorphisms $G\to\mathbb C$.

**Proof.** By contradiction, suppose no such $T$ exists.
1. For each $x$, expanding the product over the powerset gives $\sum_{T\subseteq\iota}\big(\prod_{i\in T}c_i\big)(x)=\prod_i(1+c_i(x))$.
2. For each $x$, $\prod_i(1+c_i(x))=\psi(x)\prod_i(1+c_i(x))$. If some $c_i(x)=-1$ the product vanishes. Otherwise $\psi(x)=1$ by hypothesis.
3. Therefore the formal sums $\sum_T[\prod_Tc_i]$ and $\sum_T[\psi\prod_Tc_i]$ in the free $\mathbb C$-module on homomorphisms give the same function on $G$. By linear independence of distinct monoid homomorphisms into $\mathbb C$, they are equal as formal sums.
4. Compare the coefficients at the trivial homomorphism.
   - On the right the coefficient is zero by the contradiction hypothesis.
   - On the left, $T=\emptyset$ contributes $1$ (empty product), which gives a nonzero coefficient.
   - This is a contradiction.

## D10. `New.exists_hasPrimeDensity_addChar_uniformizer`

**Setting.** $K$ a number field, $W\le(\mathbb A_{f,K})^\times$ open and containing the principal ideles of all totally positive elements (`hW_open`, `hW_pos`).

**Statement.** Let $f$ be an additive character of the group $(\mathbb A_{f,K})^\times/W$ (written additively), with values in $\mathbb C$. Then there is a natural number $m$ such that the function on finite places $v\mapsto f([\text{locIdele}_v(\varpi_v)])$ has prime density $\delta_f-m$ in the sense of `HasPrimeDensity`. Here $\varpi_v$ is the chosen uniformizer of $K_v$, and $\delta_f=1$ if $f$ is trivial and $0$ otherwise.

**Proof.**
- *$f$ trivial.* Take $m=0$. The function is constant $1$, so `hasPrimeDensity_const` applies.
- *$f$ nontrivial.*
  1. Let $\psi=f\circ(\text{quotient map})$, a homomorphism $(\mathbb A_{f,K})^\times\to\mathbb C$. Then $W\le\ker\psi$.
  2. For an infinite place $w$, define $\mathrm{sgn}_w:K^\times\to\mathbb C$ by $x\mapsto\Phi_w(x)/|\Phi_w(x)|$.
  3. If $\mathrm{sgn}_w(x)\ne-1$ for all $w$, then $x$ is totally positive. Otherwise a real embedding $\varphi$ with $\varphi(x)\le 0$ would give a real place $w$ with $\mathrm{sgn}_w(x)=-1$.
  4. So $\psi$ kills the principal ideles of all such $x$. Apply D9 to $\psi\circ\text{principalIdele}$ and the family $(\mathrm{sgn}_w)$. This gives a finite set $T$ of infinite places with $\psi(x)\prod_{w\in T}\mathrm{sgn}_w(x)=1$ on $K^\times$.
  5. This says that $\psi$, as a character into $\mathbb C^\times$, is of Hecke type $n=\mathbf 1_T$ (`IsHeckeOfType`). Its kernel contains $W$ and so is open.
  6. $\psi\neq1$ because $f\ne0$.
  7. Apply `IsHeckeOfType.exists_hasPrimeDensity_neg_natCast` with $S=\emptyset$. This gives $m$ with density $-m$ for the Hecke coefficients, which unfold to the stated function.

**Private lemma `index_re_le_sum_of_hasPrimeDensity`** (without the hypothesis `hW_pos`). Assume $W$ has finite index and $N_{L/K}(y)\in W$ for every finite idele $y$ of $L$. Let $d(f)$ be densities of the uniformizer functions for all characters $f$. Then $\operatorname{Re}[(\mathbb A_{f,K})^\times:W]\le\operatorname{Re}\sum_f[L:K]\,d(f)$.

Sketch of proof:
- Let $D(v)$ be the set of places of $L$ over $v$ with the same norm $q$. These places are Galois conjugate, so $|D(v)|\le[L:K]$.
- For almost all $v$, if $D(v)\ne\emptyset$ then the uniformizer idele at $v$ lies in $W$. This uses unramifiedness of the quotient map (`eventually_unramified`) and the local norm.
- Compare with `hasPrimeDensity_card_degree_one`, using `HasPrimeDensity.sum`, `HasPrimeDensity.re_le_re`, and orthogonality of characters.

**Private lemma `hasPrimeDensity_addChar_uniformizer_of_adeleNorm_mem`.** Under the norm hypothesis, the density in D10 is exactly $\delta_f$, i.e. every $m=0$.
- $W$ has finite index by `finiteIndex_idele_subgroup_of_isOpen`.
- Choose $m(f)$ for each $f$ by D10. The previous lemma gives $\operatorname{Re}(\text{index})\le\operatorname{Re}\sum_g[L:K](\delta_g-m(g))$. The left side is positive, which forces all $m(g)=0$.

**Private lemma `index_le_finrank_of_adeleNorm_mem`.** Under the norm hypothesis, $[(\mathbb A_{f,K})^\times:W]\le[L:K]$. This follows from the previous two lemmas.

## D11. `New.frequently_prime_uniformizer_div_mem_of_adeleNorm_mem`

**Statement.** Let $L$ be as in the Setting, with $N_{L/K}(y)\in W$ for every $y\in(\mathbb A_{f,L})^\times$. Let $a\in(\mathbb A_{f,K})^\times$. Then, frequently with respect to the cofinite filter, a finite place $v$ of $K$ satisfies both of the following:
- its norm $q_v$ is prime;
- $\text{locIdele}_v(\varpi_v)/a\in W$.

**Proof.**
1. $W$ has finite index.
2. Suppose the claim fails. Then, for almost all $v$ with prime norm, the ratio $\text{locIdele}_v(\varpi_v)/a$ is not in $W$.
3. Consider the function $v\mapsto\sum_f f(a^{-1})\,f([\text{uniformizer idele at }v])$. By the private lemma above and `HasPrimeDensity.sum`, it has density $\sum_f f(a^{-1})\delta_f=1$.
4. By orthogonality of characters, its value at $v$ is the index if the ratio lies in $W$ and $0$ otherwise. So it is eventually $0$ at prime-norm places.
5. `HasPrimeDensity.re_le_re` compared with `hasPrimeDensity_const 0` gives $1\le 0$, a contradiction.

## D12. `New.second_inequality`

**Statement.** Under $N_{L/K}(y)\in W$ for all $y\in(\mathbb A_{f,L})^\times$, together with the section hypotheses, all three of the following hold:
1. $W$ has finite index;
2. $[(\mathbb A_{f,K})^\times:W]\le[L:K]$;
3. for every $a\in(\mathbb A_{f,K})^\times$, frequently in the cofinite filter, a place $v$ has $q_v$ prime and $\text{locIdele}_v(\varpi_v)/a\in W$.

**Proof.** Combine `finiteIndex_idele_subgroup_of_isOpen`, the private index bound, and D11.

---

## D13. `New.map_adeleNorm_principalIdele` (local simp lemma)

**Statement.** For $x\in L^\times$, the image of the principal idele of $x$ under the idele-group map induced by $N_{L/K}$ is the principal idele of $\mathrm{Norm}_{L/K}(x)\in K^\times$.

**Proof.** `aesop`, essentially from `adeleNorm_algebraMap` (the adelic norm of an element of $L$ is the field norm).

## D14. `New.adeleNorm_mem_closure`

**Statement.** For a finite adele $y$ of $L$ and a finite place $v$ of $K$, the $v$-component of $N_{L/K}(y)$ lies in the closure, in the completion $K_v$, of the set $\{\mathrm{Norm}_{L/K}(x):x\in L\}$ (embedded in $K_v$).

**Proof.**
1. The map $y\mapsto N_{L/K}(y)_v$ is continuous.
2. On elements coming from $x\in L$ it takes the value $\mathrm{Norm}(x)$.
3. $L$ is dense in $\mathbb A_{f,L}$.
4. Apply `map_mem_closure`.

## D15. `New.abelianLift_artinAt_eq_one_of_mem_closure`

**Statement.** Let $v$ be a finite place of $K$ and $u\in K_v^\times$ whose underlying element lies in the closure of $\{\mathrm{Norm}_{L/K}(x):x\in L\}$ in $K_v$. Then $\bar\chi(\mathrm{artinAt}_v(u))=1$, where $\bar\chi=$ `abelianLift χ` is the induced character on the topological abelianisation.

**Proof.**
1. The set of units $w$ with $\bar\chi(\mathrm{artinAt}_v(w))=1$ is closed. It is the preimage of the discrete set $\{1\}$ under a continuous map, by `continuous_hom_locField_units` and `continuous_abelianLift`.
2. The inclusion of units into $K_v$ is open, so $u$ lies in the closure of the preimage of the set of norms.
3. By `closure_minimal`, it suffices to treat units $w$ equal to $\mathrm{Norm}(z)$ for some $z\in L$. Then $z\ne0$.
4. Put $x=\mathrm{Norm}(z)\in K^\times$, so the $v$-component of the principal idele of $x$ is $w$.
5. By `abelianLift_artinAt_eq_one_iff` (for `placeOver v`), the claim is equivalent to the vanishing of the restriction to the decomposition group of the cyclic class of $x$.
6. That class is zero by `cyclicClass_eq_zero_iff_norm`, since $x$ is a norm from $L$.

## D16. `New.abelianLift_artinMap_adeleNorm` (simp)

**Statement.** For every finite idele $y\in(\mathbb A_{f,L})^\times$, $\bar\chi(\mathrm{artinMap}(N_{L/K}(y)))=1$.

**Proof.** By `abelianLift_artinMap_eq_finprod`, the left side is a finite product over $v$ of $\bar\chi(\mathrm{artinAt}_v(\text{component}_v))$. Each factor is $1$ by D15, applicable because the $v$-component of a norm idele lies in the required closure (D14). Then use `finprod_eq_one_of_forall_eq_one`.

## D17. `New.exists_localNorm_of_abelianLift_artinAt`

**Statement.** Let $w$ be a finite place of $L$ and $x\in(K_{v})^\times$, where $v=w|_K$ is the place of $K$ below $w$. If $\bar\chi(\mathrm{artinAt}_v(x))=1$, then there is $y\in L_w^\times$ with $\mathrm{localNorm}_{K,w}(y)=x$.

**Proof.**
1. `placeOver w` lies over $w$, and hence over $v$.
2. By `abelianLift_artinAt`, the hypothesis becomes the statement that $\chi$ restricted to the decomposition group of `placeOver w` kills $\mathrm{localArtin}(x)$.
3. The elements of that decomposition group killed by $\chi$ are exactly those coming from the decomposition group of the same place inside $\ker\chi$.
4. Apply the field `exists_localNorm_eq` of `IsPlaceOver.isNormCompatible`. Use $\psi=$ the inclusion $\ker\chi\to\Gamma$, $j=1$, and tower compatibility of the algebra maps. Take the character to be the pullback of $\chi$ to the decomposition group.

## D18. `New.relIndex_mul_index_sup`

**Statement.** Let $E$ be a group, $G$ a commutative group, $f:E\to G$ a homomorphism, $J,N\le G$ and $U\le E$. Assume:
- $f(E)\cdot J=G$;
- for all $x\in E$, $f(x)\in J\iff x\in U$.

Then
$$[U:\,f^{-1}(N)\cap U]\cdot[G:\,f(E)\cdot(N\cap J)]=[J:N\cap J],$$
where the relative indices are those of `relIndex` (the first is the index of $f^{-1}(N)\cap U$ in $U$, the last of $N\cap J$ in $J$).

**Proof.**
1. The second hypothesis says $U=f^{-1}(J)$.
2. Show $[J:(N\cap J)f(E)\cap J]=[G:f(E)(N\cap J)]$, using `relIndex_sup_left`, associativity of $\sqcup$, $f(E)J=G$, and `relIndex_top_right`.
3. Show $[(N\cap J)f(E)\cap J:\,N\cap J]$ is the relative index of $f^{-1}(N)$ in $f^{-1}(J)$. This uses the modular law, `relIndex_sup_left`, `map_comap_eq`, `relIndex_comap`, `comap_inf` and `inf_relIndex_right`.
4. Multiplicativity of relative indices along the tower $N\cap J\le(N\cap J)f(E)\cap J\le J$ gives the claim.

## D19. `New.relIndex_norm_unit_pow`

**Statement.** Assume:
- $L/K$ is Galois of prime degree $l$;
- $S$ is a finite set of finite places of $K$ with $K^\times$-principal ideles together with `idelesUnitOff S` generating the whole idele group (`principalIdele.range ⊔ idelesUnitOff S = ⊤`);
- every place $w$ of $L$ with $w|_K\notin S$ has ramification index $1$ over $K$;
- $T$ is the preimage of $S$ under restriction of places $L\to K$.

Then in $\mathbb N$:
$$\Big([S\text{-units of }K:\ \mathrm{Norm}(T\text{-units of }L)]\cdot l\Big)^{l-1}\cdot l^{|T|+r_\infty(L)}=(l^l)^{|S|+r_\infty(K)},$$
where $r_\infty$ is the number of infinite places and the bracket is the relative index (`relIndex`) of the norm image of the $T$-units inside the $S$-units of $K$.

**Proof.**
1. By Dirichlet's $S$-unit theorem (`SUnit.dirichlet_unit_theorem`), both unit groups are finitely generated, with ranks $r_S,r_T$ satisfying $r_S+1=|S|+r_\infty(K)$ and $r_T+1=|T|+r_\infty(L)$. The set $T$ is finite, being the preimage of a finite set under a map that is cofinite-to-cofinite.
2. It suffices to prove Tate's formula
   $$[\ldots]^{l-1}\cdot\mathrm{cokerKerIndex}(l\text{ on }T\text{-units})=\mathrm{cokerKerIndex}(l\text{ on }S\text{-units})^l.$$
   By `cokerKerIndex_eq_pow_finrank`, $\mathrm{cokerKerIndex}(l)=l^{\mathrm{rank}}$, and the stated identity follows by arithmetic on exponents.
3. Tate's formula is `tate_index_formula_norm`, with $U=T$-units of $L$ and $V=S$-units of $K$. Its hypotheses are checked as follows.
   - $V$ is the preimage of $U$ under $K\to L$. At places of $L$ over places outside $S$ (unramified), valuations of elements of $K$ agree with those of their images in $L$.
   - $U$ is Galois-stable, using `locMap` and `v_locMap_eq_of_surjective`.
   - Hilbert-90-type condition: suppose $gz/z\in U$ for all $g$.
     - Form $n=$ principal idele of $\mathrm{Norm}(z)$, and by `exists_idele_eq_uniformizer_zpow` an idele $a$ with $v$-valuation $v(n)/[L:K]$.
     - By `exists_valuation_eq_of_mem_sup` and the generation hypothesis, there is $x\in K^\times$ with the same valuations as $a$ off $S$.
     - Using the product formula for the norm over automorphisms and Galois invariance of valuations, $x/z$ is a $T$-unit.
   - Non-vanishing of $\mathrm{cokerKerIndex}$ holds by `cokerKerIndex_eq_pow_finrank`.

## D20. `New.isUnramifiedAtInfinitePlaces_of_mem_ker`

No number-field hypothesis is used.

**Statement.** If every complex conjugation $c\in\Gamma$ lies in $\ker\chi$, then $L/K$ is unramified at the infinite places (`IsUnramifiedAtInfinitePlaces K L`).

**Proof.**
1. Every infinite place of $L$ is of the form (place of) $j\circ(L\to\Omega)$ for some $j:\Omega\to\mathbb C$, since restriction of places from $\Omega$ is surjective.
2. By `isUnramified_iff`, it suffices to show: if the place of $K$ below it is real, then this place of $L$ is real.
3. Suppose $j|_K$ is real. Then `exists_apply_smul_eq_of_comp_algebraMap_eq` gives $g\in\Gamma$ with $j(g\cdot x)=\overline{j(x)}$. So $g$ is a complex conjugation, and $g\in\ker\chi$.
4. As an element of $\ker\chi$ (acting as Galois group over $L$), $g$ satisfies the hypothesis of D2 for the field $L$. So $j|_L$ is real.

## D21. `New.card_range_abelianLift_comp_artinAt`

**Statement.** Assume $L/K$ is Galois of prime degree $l$, and let $v$ be a finite place of $K$. Let $R_v$ be the range of the homomorphism $\bar\chi\circ\mathrm{artinAt}_v$ (a subgroup of $\mathbb Q/\mathbb Z$ written multiplicatively). Then
$$|R_v|^{\,l-1}\cdot l^{\,\#\{w\text{ place of }L:\ w|_K=v\}}=l^l.$$

**Proof.**
1. By `ncard_above_mul_relIndex_eq_finrank` (for the open subgroup $\ker\chi$), the number of places of $L$ over $v$ times $[\mathrm{decompGroup}(\texttt{placeOver }v):\,\ker\chi\cap\mathrm{decompGroup}]$ equals $l$.
2. By `range_abelianLift_comp_artinAt`, $R_v$ is the image of the decomposition group under $\chi$. Its size is that relative index, by `relIndex_ker`.
3. Since $l$ is prime, one of the two factors is $1$ and the other is $l$.
   - Case A: $l$ places and $|R_v|=1$. Then $1\cdot l^l=l^l$.
   - Case B: one place and $|R_v|=l$. Then $l^{l-1}\cdot l=l^l$.

**Private definition `localSymbols`** (noncomputable). For $\chi$ and a finite set $S$ of places of $K$, it is the homomorphism $(\mathbb A_{f,K})^\times\to\prod_{v\in S}R_v$ sending an idele $a$ to the tuple $(\bar\chi(\mathrm{artinAt}_v(a_v)))_{v\in S}$, with each coordinate viewed in the range subgroup $R_v$.

**Private lemma `relIndex_ker_localSymbols_pow_mul_pow`.** Let $L/K$ be Galois of prime degree $l$, $S$ a finite set of places (as a `Finset`), and the preimage $T$ of $S$ in $L$ finite. Then, with $\tau=$ `localSymbols`,
$$[\mathrm{ideles\ unit\ off\ }S:\ \ker\tau\cap\ldots]^{\,l-1}\cdot l^{|T|}=(l^l)^{|S|}.$$
The first factor is the relative index of $\ker\tau$ in `idelesUnitOff S`.

Proof sketch:
- `idelesUnitOff S` maps onto the whole product, since each coordinate is reached by `locIdele`. So the relative index equals $\prod_{v\in S}|R_v|$.
- $|T|=\sum_{v\in S}\#\{w|_K=v\}$.
- Multiply D21 over $v\in S$.

## D22. `New.exists_map_norm_eq_of_abelianLift_artinAt_eq_one`

**Statement.** Assume $L/K$ is Galois with $[L:K]$ prime and every complex conjugation lies in $\ker\chi$. Let $x\in K^\times$ be such that for every finite place $v$ of $K$, $\bar\chi(\mathrm{artinAt}_v(\text{component of the principal idele of }x\text{ at }v))=1$. Then there is $z\in L^\times$ with $\mathrm{Norm}_{L/K}(z)=x$.

**Proof.**
1. By `exists_idele_classGroup_hom` for $L$, choose idele representatives $\mathrm{rep}(c)$ of the ideal classes. By `exists_superset_sup_idelesUnitOff_eq_top`, choose a finite set $S$ of places of $K$ with principal ideles and `idelesUnitOff S` generating everything, and containing all of:
   - the places where some $N_{L/K}(\mathrm{rep}(c))$ has non-unit component;
   - the places where inertia of some place above is not contained in $\ker\chi$ (finite by `finite_ramified`);
   - the places where $x$ has non-unit valuation.
2. Let $\tau=$ `localSymbols χ S`. Then $\tau$ kills all norm ideles (by D15 and D14).
3. Let $W=\mathrm{principalIdele}(K^\times)\cdot(\ker\tau\cap\texttt{idelesUnitOff }S)$.
4. $W$ is open: it contains a neighbourhood of $1$, by `eventually_artinAt_eq_one`.
5. Every norm idele lies in $W$. Write a general idele $y$ as $\mathrm{rep}(\mathrm{cl}\,y)$ times a principal idele times a unit idele. The norm of the representative lies off $S$ in the unit group, by the choice of $S$.
6. By the private lemma behind D12, $[(\mathbb A_{f,K})^\times:W]\le l$.
7. Let $T$ be the preimage of $S$ in $L$, $E=S$-units of $K$, and $N=\mathrm{Norm}(T\text{-units of }L)$.
8. Places of $L$ whose restriction to $K$ lies outside $S$ have ramification index $1$. This uses `ramification_in_tower` and the inertia containment from step 1.
9. D19 (with this unramified hypothesis), the local count (private lemma of D21), and D20 together with `card_infinitePlace` cancel to give $[E:N]\cdot l=[\mathrm{idelesUnitOff}\,S:\ker\tau]$.
10. D18 (with $f=$ principalIdele, $J=$ idelesUnitOff $S$) and $[\,\cdot:W]\le l$ give $[E:N]\le[E:\text{principal}^{-1}(\ker\tau)\cap E]$.
11. $N\subseteq\mathrm{principal}^{-1}(\ker\tau)$, by D13 and the fact that $\tau$ kills norm ideles. The index of $N$ in $E$ is finite by step 9.
12. Hence the two subgroups of $E$ coincide. Since $x\in E$ has trivial symbols, $x\in N$, so $x=\mathrm{Norm}(z)$ for some $T$-unit $z$.

## D23. `New.albert_brauer_hasse_noether`

**Statement.** Let $\alpha\in H^2(\Gamma,\Omega^\times)$, that is, `(unitsModule Γ).H2`. Assume:
- (`h_dec`) for every valuation subring $A$ of $\Omega$ lying over a finite place of $K$, the restriction of $\alpha$ to the decomposition group of $A$ is zero;
- $U\le\Gamma$ is an open subgroup containing every complex conjugation of $\Gamma$ (`h_conj`), and the restriction of $\alpha$ to $U$ is zero (`h_res`).

Then $\alpha=0$.

**Proof.** First the case where $U$ is normal of prime index, then a reduction to it.

*Prime-index normal case.*
1. $\Gamma/U$ has prime order, hence is cyclic. By `exists_ker_eq_of_isCyclic` there is a continuous character $\chi$ with $\ker\chi=U$.
2. By `cyclicClass_spec`, since $\mathrm{res}_U\alpha=0$, we have $\alpha=\mathrm{cyclicClass}(\chi)(x)$ for some $x\in K^\times$ (viewed as an invariant of $\Omega^\times$).
3. For each finite place $v$, `h_dec` applied to `placeOver v` together with `abelianLift_artinAt_eq_one_iff` gives that the symbol $\bar\chi(\mathrm{artinAt}_v(\text{component}_v\text{ of principal idele of }x))$ equals $1$.
4. Let $L$ be the fixed field of $\ker\chi$. It is Galois over $K$ of degree $[\Gamma:U]$, which is prime (`finrank_fixedFieldOf`).
5. By D22, $x$ is a norm from $L$.
6. By `cyclicClass_eq_zero_iff_norm`, $\alpha=0$.

*Reduction to that case.* The general $U$ is handled by a `wlog` on "normal of prime index".
1. $U$ has finite index. Let $W$ be its normal core, an open subgroup (closed of finite index).
2. $\mathrm{res}_W\alpha$ is the image of $\mathrm{res}_U\alpha$ under the natural map between the cohomology groups, so it is $0$.
3. Apply `mem_of_prime_step` with the subgroup $\bot$ of $H^2$. It remains to show the following step. Let $U'\supseteq W$ be open and $V\trianglelefteq U'$ open of prime index, with $W\subseteq V$. If $\mathrm{res}_V\mathrm{res}_{U'}\alpha=0$, then $\mathrm{res}_{U'}\alpha=0$.
4. Apply the prime-index case with $\Gamma$ replaced by $U'$ (a profinite group over the fixed field of $U'$, a number field), with the class $\mathrm{res}_{U'}\alpha$ and the subgroup $V$.
5. The decomposition hypothesis for $U'$: for $A$ over a place, `h_dec` applies to the place below it (`isPlaceOver_below`). Then `resH2_subgroupOf_eq_zero_symm` transfers vanishing from the decomposition group to the intersection with $U'$.
6. The complex-conjugation hypothesis for $U'$: let $g\in U'$ be a complex conjugation with embedding $j$. For each $b\in\Gamma$, $bgb^{-1}$ is a complex conjugation (embedding $j\circ b^{-1}$), so it lies in $U$. Hence $g$ lies in the normal core $W\subseteq V$.
