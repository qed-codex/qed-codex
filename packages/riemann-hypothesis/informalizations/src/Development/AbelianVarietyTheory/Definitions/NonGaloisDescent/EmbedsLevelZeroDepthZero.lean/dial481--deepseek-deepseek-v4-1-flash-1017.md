---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/EmbedsLevelZeroDepthZero.lean"
declarations: ["GlobalTheory.LocGL.levelRep", "GlobalTheory.LocGL.levelRep_apply", "GlobalTheory.LocGL.KO_le_normalizer", "GlobalTheory.LocGL.unipRad_eq_unipRadical", "GlobalTheory.LocGL.unipRad_two_eq", "GlobalTheory.LocGL.coe_leviTwo_symm", "GlobalTheory.LocGL.exists_uniformizer", "GlobalTheory.LocGL.isUnram_mul", "GlobalTheory.LocGL.isUnram_inv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c5263e2f978c20d8368be8c35a57a6e5ee46c370cd4955dbc665f5a0b5ecd7d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 126, "undecided": 16, "verified": 9, "wrong": 101}
---

# Setting

The module is a `noncomputable` section. All type variables appearing below are in `Type` (universe $0$), not in an arbitrary universe; in particular `DepthZeroSp` is explicitly declared as a `Type`.

After a general section for arbitrary groups, the main ambient data are:

- a nonarchimedean local field $k$ with valuation, topology, and local-field structure;
- its valuation ring $\mathcal O[k]$ and residue field $\kappa=\mathcal k[k]$;
- finite types $\alpha,n$, a family $m:\alpha\to\mathrm{Type}$ with finite decidable fibers, a linear order on $\alpha$, and finite decidable type $n$;
- complex vector spaces $V,W$ with additive commutative group and $\mathbb C$-module structures.

Unless otherwise stated, definitions and theorems in the main section use these ambient assumptions. The standard subgroups `KO k n`, `KOne k n` of $\mathrm{GL}_n(k)$ and the representation-theoretic notions `fixed`, `Jacquet`, `twKer`, `IsSmooth`, etc. are those from the referenced files and are not redefined here. The notation $\mathrm{GL}_n(k)$ is written in the source as `GL n k`; similarly for the residue field.

Several declarations explicitly omit some ambient typeclass assumptions; this is noted below.

---

### D1. `GlobalTheory.LocGL.levelRep`

Let $G,M$ be groups and $V$ a complex vector space. Let $\rho$ be a complex representation of $G$ on $V$. Let $P,J\le G$, with a proof $h_P:P\le N_G(J)$. Let $q:P\to M$ be a surjective group homomorphism, and assume $h_k:\ker q\subseteq J$, i.e. for every $p\in P$, $q(p)=1$ implies $p\in J$.

Then `levelRep` is the representation of $M$ on the fixed subspace $\operatorname{fixed}(\rho,J)$ obtained by first restricting $\rho$ to the action of $P$ on the $J$-fixed vectors, and then descending along the surjection $q$. The descent is well-defined because elements of $\ker q$ lie in $J$, hence act trivially on $J$-fixed vectors.

---

### D2. `GlobalTheory.LocGL.levelRep_apply`

With the same data as D1, for $p\in P$ and $v\in\operatorname{fixed}(\rho,J)$,

$$
\bigl(\operatorname{levelRep}(\rho,h_P,q,h_q,h_k)(q(p))\bigr)(v)=\rho(p)(v)
$$

as an equality in $V$. The proof is the defining computation for `descend`, using `descend_apply`.

---

### D3. `GlobalTheory.LocGL.toKO`

For the local field $k$ and finite type $n$, this is a multiplicative equivalence

$$
\operatorname{GL}_n(\mathcal O[k])\;\simeq\; \mathrm{KO}(k,n),
$$

where $\mathrm{KO}(k,n)\le \operatorname{GL}_n(k)$ is the standard integral compact subgroup. The map sends a unit matrix over $\mathcal O[k]$ to its image under the scalar extension $\mathcal O[k]\hookrightarrow k$. It is a `MulEquiv`.

---

### D4. `GlobalTheory.LocGL.redK`

This is the monoid homomorphism

$$
\mathrm{KO}(k,n)\longrightarrow \operatorname{GL}_n(\kappa),
$$

obtained by first identifying an element of $\mathrm{KO}(k,n)$ with a unit matrix over $\mathcal O[k]$ via `toKO`, and then applying reduction modulo the maximal ideal of $\mathcal O[k]$, i.e. the residue map.

---

### D5. `GlobalTheory.LocGL.redK_apply`

Let $g\in\mathrm{KO}(k,n)$ and $i,j\in n$. Then the $(i,j)$-entry of `redK k n g` is

$$
\operatorname{residue}\left(\left\langle g_{ij}, h_{ij}\right\rangle\right),
$$

where $g_{ij}\in k$ is the $(i,j)$-entry of the underlying matrix of $g$, and $h_{ij}$ is the proof that $g_{ij}$ lies in $\mathcal O[k]$, supplied by `StepData.intM_of_mem_KO`. The proof unfolds `toKO` after choosing a preimage.

---

### D6. `GlobalTheory.LocGL.redK_eq_iff`

Let $g\in\mathrm{KO}(k,n)$, $i,j\in n$, and $x\in\mathcal O[k]$. Then

$$
(\operatorname{redK}(g))_{ij}=\operatorname{residue}(x)
\iff
\operatorname{valuation}_k(g_{ij}-x)<1.
$$

The proof uses D5 and the residue comparison lemma `StepData.residue_eq_iff_lt`.

---

### D7. `GlobalTheory.LocGL.redK_eq_zero_iff`

Let $g\in\mathrm{KO}(k,n)$, $i,j\in n$. Then

$$
(\operatorname{redK}(g))_{ij}=0
\iff
\operatorname{valuation}_k(g_{ij})<1.
$$

The proof uses D5 and `StepData.residue_eq_zero_iff_lt`.

---

### D8. `GlobalTheory.LocGL.redK_surjective`

The reduction map

$$
\operatorname{redK}:\mathrm{KO}(k,n)\to \operatorname{GL}_n(\kappa)
$$

is surjective.

Proof: for each entry of a given $x\in\operatorname{GL}_n(\kappa)$, choose a lift in $\mathcal O[k]$ using surjectivity of the residue map. These lifts form a matrix $A$ whose reduction is $x$. Its determinant reduces to the nonzero determinant of $x$, hence is a unit in $\mathcal O[k]$; therefore $A$ is a unit matrix over $\mathcal O[k]$. Its image under `toKO` maps to $x$ under `redK`.

---

### D9. `GlobalTheory.LocGL.redK_eq_one_iff`

For $g\in\mathrm{KO}(k,n)$,

$$
\operatorname{redK}(g)=1
\iff
(g:\operatorname{GL}_n(k))\in \mathrm{KOne}(k,n).
$$

The proof uses that `toKO` is surjective, reduces the statement to a unit matrix over $\mathcal O[k]$, and unfolds the definition of `KOne`.

---

### D10. `GlobalTheory.LocGL.levelPre`

For a subgroup $H\le \operatorname{GL}_n(\kappa)$, `levelPre H` is the subgroup of $\operatorname{GL}_n(k)$ defined by

$$
\operatorname{levelPre}(H)
=
\left\{g\in \mathrm{KO}(k,n)\ \middle|\ \operatorname{redK}(g)\in H\right\}.
$$

Formally it is the image under the inclusion $\mathrm{KO}(k,n)\hookrightarrow \operatorname{GL}_n(k)$ of the inverse image of $H$ under `redK`.

---

### D11. `GlobalTheory.LocGL.mem_levelPre`

For $H\le \operatorname{GL}_n(\kappa)$ and $g\in\operatorname{GL}_n(k)$,

$$
g\in \operatorname{levelPre}(H)
\iff
\exists h:g\in \mathrm{KO}(k,n),\quad
\operatorname{redK}(\langle g,h\rangle)\in H.
$$

---

### D12. `GlobalTheory.LocGL.coe_mem_levelPre`

For $H\le \operatorname{GL}_n(\kappa)$ and $g\in\mathrm{KO}(k,n)$,

$$
(g:\operatorname{GL}_n(k))\in \operatorname{levelPre}(H)
\iff
\operatorname{redK}(g)\in H.
$$

---

### D13. `GlobalTheory.LocGL.levelPre_le_KO`

For every $H\le \operatorname{GL}_n(\kappa)$,

$$
\operatorname{levelPre}(H)\le \mathrm{KO}(k,n).
$$

This follows from D11.

---

### D14. `GlobalTheory.LocGL.KOne_le_levelPre`

For every $H\le \operatorname{GL}_n(\kappa)$,

$$
\mathrm{KOne}(k,n)\le \operatorname{levelPre}(H).
$$

The proof uses `StepData.KOne_le_KO` and D9: elements of `KOne` reduce to the identity, hence lie in every $H$.

---

### D15. `GlobalTheory.LocGL.levelPre_bot`

$$
\operatorname{levelPre}(\bot)=\mathrm{KOne}(k,n),
$$

where $\bot$ is the trivial subgroup of $\operatorname{GL}_n(\kappa)$. The proof is antisymmetry using D11 and D9 on one side, and D14 on the other.

---

### D16. `GlobalTheory.LocGL.levelPre_top`

$$
\operatorname{levelPre}(\top)=\mathrm{KO}(k,n).
$$

The proof uses D13 and D11 with the top subgroup.

---

### D17. `GlobalTheory.LocGL.levelPre_mono`

If $H\le H'$ are subgroups of $\operatorname{GL}_n(\kappa)$, then

$$
\operatorname{levelPre}(H)\le \operatorname{levelPre}(H').
$$

The proof is monotonicity of inverse image and image of subgroups.

---

### D18. `GlobalTheory.LocGL.isOpen_levelPre`

For every $H\le \operatorname{GL}_n(\kappa)$, the subset

$$
\operatorname{levelPre}(H)\subseteq \operatorname{GL}_n(k)
$$

is open. The proof uses D14 and the reference theorem `StepData.isOpen_KOne`, together with openness of a subgroup containing an open subgroup.

---

### D19. `GlobalTheory.LocGL.isCompact_levelPre`

For every $H\le \operatorname{GL}_n(\kappa)$, the subset $\operatorname{levelPre}(H)$ is compact. The proof uses that it is closed (because it is open by D18), that it is contained in the compact set $\mathrm{KO}(k,n)$, and the reference theorem `SplitFlip.isCompact_KO`.

---

### D20. `GlobalTheory.LocGL.levelPre_le_normalizer`

Let $H,U\le \operatorname{GL}_n(\kappa)$. If

$$
H\le N_{\operatorname{GL}_n(\kappa)}(U),
$$

then

$$
\operatorname{levelPre}(H)
\le
N_{\operatorname{GL}_n(k)}(\operatorname{levelPre}(U)).
$$

The proof is elementwise: for $p\in\operatorname{levelPre}(H)$ and $u\in\operatorname{levelPre}(U)$, one checks that the reduction of $p u p^{-1}$ lies in $U$, using multiplicativity of `redK` and the normalizer hypothesis.

---

### D21. `GlobalTheory.LocGL.KO_le_normalizer`

$$
\mathrm{KO}(k,n)\le N_{\operatorname{GL}_n(k)}(\mathrm{KOne}(k,n)).
$$

The proof rewrites `KO` and `KOne` as `levelPre(top)` and `levelPre(bot)` using D15–D16, then applies D20 and the fact that the top subgroup normalizes everything.

---

### D22. `GlobalTheory.LocGL.levelZero`

For a complex representation $\pi$ of $\operatorname{GL}_n(k)$ on $V$, `levelZero π` is the representation of $\operatorname{GL}_n(\kappa)$ on

$$
\operatorname{fixed}(\pi,\mathrm{KOne}(k,n))
$$

obtained by descending the action of $\mathrm{KO}(k,n)$ on these fixed vectors along the surjection `redK`. The required normality is D21, and the kernel condition is D9.

---

### D23. `GlobalTheory.LocGL.levelZero_apply`

For $\pi$, $g\in\mathrm{KO}(k,n)$, and $v\in\operatorname{fixed}(\pi,\mathrm{KOne}(k,n))$,

$$
\bigl(\operatorname{levelZero}(\pi)(\operatorname{redK}(g))\bigr)(v)=\pi(g)(v)
$$

as an equality in $V$. This is a special case of D2.

---

### D24. `GlobalTheory.LocGL.levelZeroMap`

Let $f:\pi\to\sigma$ be an intertwining map between complex representations of $\operatorname{GL}_n(k)$ on $V$ and $W$. Then `levelZeroMap f` is an intertwining map

$$
\operatorname{levelZero}(\pi)\longrightarrow \operatorname{levelZero}(\sigma).
$$

It is the restriction of $f$ to the `KOne`-fixed subspaces. Its intertwining property is checked after applying `redK_surjective`.

---

### D25. `GlobalTheory.LocGL.inflateK`

For a representation $\rho$ of $\operatorname{GL}_n(\kappa)$ on $W$, `inflateK ρ` is the representation of $\mathrm{KO}(k,n)$ on $W$ obtained by composing $\rho$ with `redK`:

$$
g\mapsto \rho(\operatorname{redK}(g)).
$$

---

### D26. `GlobalTheory.LocGL.parahoric`

Let $e:(\Sigma a:\alpha,\,m(a))\simeq n$. Then `parahoric k e` is the subgroup

$$
\operatorname{levelPre}\bigl(\operatorname{parab}_\kappa(e)\bigr)
\le \operatorname{GL}_n(k),
$$

where `parab` is the standard parabolic subgroup of $\operatorname{GL}_n(\kappa)$ determined by the block decomposition $e$.

---

### D27. `GlobalTheory.LocGL.proRad`

Let $e:(\Sigma a:\alpha,\,m(a))\simeq n$. Then `proRad k e` is

$$
\operatorname{levelPre}\bigl(\operatorname{unipRad}_\kappa(e)\bigr)
\le \operatorname{GL}_n(k),
$$

the preimage of the unipotent radical of the standard parabolic over the residue field.

---

### D28. `GlobalTheory.LocGL.leviK`

For the family $m:\alpha\to\mathrm{Type}$, `leviK k m` is the subgroup of

$$
\operatorname{Levi}_k(m)=\prod_{a:\alpha}\operatorname{GL}_{m(a)}(k)
$$

given by the product

$$
\prod_{a:\alpha}\mathrm{KO}(k,m(a)).
$$

---

### D29. `GlobalTheory.LocGL.leviKOne`

Similarly, `leviKOne k m` is the product subgroup

$$
\prod_{a:\alpha}\mathrm{KOne}(k,m(a))
\le \operatorname{Levi}_k(m).
$$

---

### D30. `GlobalTheory.LocGL.jMinus`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$,

$$
\mathrm{jMinus}(e)
=
\operatorname{unipRadLower}_k(e)\cap \mathrm{KOne}(k,n).
$$

---

### D31. `GlobalTheory.LocGL.jLevi`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$,

$$
\mathrm{jLevi}(e)
=
\operatorname{image}\left(\mathrm{leviKOne}(k,m)\xrightarrow{\operatorname{leviEmb}_k(e)}\operatorname{GL}_n(k)\right).
$$

---

### D32. `GlobalTheory.LocGL.jPlus`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$,

$$
\mathrm{jPlus}(e)
=
\operatorname{unipRad}_k(e)\cap \mathrm{KO}(k,n).
$$

---

### D33. `GlobalTheory.LocGL.parahoricProj`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$, `parahoricProj e` is a monoid homomorphism

$$
\operatorname{parahoric}_k(e)\longrightarrow \operatorname{Levi}_\kappa(m).
$$

It first sends an element of the parahoric subgroup to its reduction in the parabolic subgroup of $\operatorname{GL}_n(\kappa)$, using that `levelPre` lies in `KO`, and then applies the Levi projection `leviProj` over the residue field.

---

### D34. `GlobalTheory.LocGL.redLevi`

For $m:\alpha\to\mathrm{Type}$, `redLevi k m` is the componentwise reduction homomorphism

$$
\operatorname{leviK}_k(m)=\prod_{a:\alpha}\mathrm{KO}(k,m(a))
\longrightarrow
\prod_{a:\alpha}\operatorname{GL}_{m(a)}(\kappa)
=
\operatorname{Levi}_\kappa(m).
$$

On the $a$-component it is `redK k (m a)`.

---

### D35. `GlobalTheory.LocGL.mem_parahoric`

Let $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and $g\in\operatorname{GL}_n(k)$. Then

$$
g\in \operatorname{parahoric}_k(e)
\iff
g\in\mathrm{KO}(k,n)
\quad\text{and}\quad
\forall a,b:\alpha,\ \forall i:m(a),\ \forall j:m(b),\quad
b<a \implies
\operatorname{valuation}_k(g_{e\langle a,i\rangle,\,e\langle b,j\rangle})<1.
$$

The proof uses D11, `mem_parab_iff`, and D7.

---

### D36. `GlobalTheory.LocGL.mem_proRad`

Let $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and $g\in\operatorname{GL}_n(k)$. Then

$$
g\in \operatorname{proRad}_k(e)
\iff
g\in \operatorname{parahoric}_k(e)
\quad\text{and}\quad
\forall a:\alpha,\ \forall i,j:m(a),\quad
\operatorname{valuation}_k\!\left(g_{e\langle a,i\rangle,\,e\langle a,j\rangle}-\delta_{ij}\right)<1,
$$

where $\delta_{ij}$ is the $(i,j)$-entry of the identity matrix of size $m(a)$. The proof reduces the condition over $\kappa$ using D6 and D7, together with `mem_unipRad`.

---

### D37. `GlobalTheory.LocGL.proRad_le_parahoric`

For every $e$,

$$
\operatorname{proRad}_k(e)\le \operatorname{parahoric}_k(e).
$$

The proof is monotonicity of `levelPre` applied to `unipRad_le_parab`.

---

### D38. `GlobalTheory.LocGL.parahoric_le_normalizer`

For every $e$,

$$
\operatorname{parahoric}_k(e)
\le
N_{\operatorname{GL}_n(k)}(\operatorname{proRad}_k(e)).
$$

The proof applies D20 to `parab_le_normalizer`.

---

### D39. `GlobalTheory.LocGL.parahoricProj_eq_one_iff`

For $p\in\operatorname{parahoric}_k(e)$,

$$
\operatorname{parahoricProj}(e)(p)=1
\iff
(p:\operatorname{GL}_n(k))\in\operatorname{proRad}_k(e).
$$

The proof uses `coe_mem_unipRad` and D12.

---

### D40. `GlobalTheory.LocGL.parahoricProj_surjective`

For every $e$, the map

$$
\operatorname{parahoricProj}(e):\operatorname{parahoric}_k(e)\to\operatorname{Levi}_\kappa(m)
$$

is surjective. Proof: given $x$ in the residue Levi, lift `leviEmb_κ(e)(x)` to some $g\in\mathrm{KO}(k,n)$ using D8; the lift lies in the parahoric by the residue calculation, and projecting recovers $x$ using `leviProj_leviEmb`.

---

### D41. `GlobalTheory.LocGL.redLevi_apply`

No finiteness of $\alpha$ and no linear order on $\alpha$ are needed here. For $g\in\operatorname{leviK}_k(m)$ and $a:\alpha$,

$$
\operatorname{redLevi}(g)(a)
=
\operatorname{redK}_{m(a)}\bigl(\langle g_a,\ h_a\rangle\bigr),
$$

where $g_a\in\operatorname{GL}_{m(a)}(k)$, $h_a$ is the proof that $g_a\in\mathrm{KO}(k,m(a))$, and $\operatorname{redLevi}(g)(a)$ is the $a$-component in the residue Levi. This is definitional.

---

### D42. `GlobalTheory.LocGL.redLevi_surjective`

No finiteness of $\alpha$ and no linear order on $\alpha$ are needed here. The map

$$
\operatorname{redLevi}:\operatorname{leviK}_k(m)\to\operatorname{Levi}_\kappa(m)
$$

is surjective. Proof: choose a preimage under `redK` in each component using D8.

---

### D43. `GlobalTheory.LocGL.redLevi_eq_one_iff`

No finiteness of $\alpha$ and no linear order on $\alpha$ are needed here. For $g\in\operatorname{leviK}_k(m)$,

$$
\operatorname{redLevi}(g)=1
\iff
(g:\operatorname{Levi}_k(m))\in\operatorname{leviKOne}_k(m).
$$

The proof checks each component using D9.

---

### D44. `GlobalTheory.LocGL.leviK_le_normalizer`

No finiteness of $\alpha$ and no linear order on $\alpha$ are needed here.

$$
\operatorname{leviK}_k(m)
\le
N_{\operatorname{Levi}_k(m)}(\operatorname{leviKOne}_k(m)).
$$

The proof checks componentwise using D21.

---

### D45. `GlobalTheory.LocGL.leviEmb_mem_KO`

Only the linear order on $\alpha$ is omitted; finiteness of $\alpha$ is still used. For $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and $g\in\operatorname{leviK}_k(m)$,

$$
\operatorname{leviEmb}_k(e)(g)\in \mathrm{KO}(k,n).
$$

The proof checks integrality of the block diagonal matrix: diagonal blocks are integral by membership in `leviK`, and off-diagonal blocks vanish. It then applies the criterion `StepData.mem_KO` to the matrix and its inverse.

---

### D46. `GlobalTheory.LocGL.redK_leviEmb`

Only the linear order on $\alpha$ is omitted. For $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and $g\in\operatorname{leviK}_k(m)$,

$$
\operatorname{redK}_n\bigl(\langle \operatorname{leviEmb}_k(e)(g),\ h\rangle\bigr)
=
\operatorname{leviEmb}_\kappa(e)\bigl(\operatorname{redLevi}(g)\bigr),
$$

where $h$ is the proof of D45. The proof compares entries block by block using `redK_apply`, D7 for off-diagonal zero entries, and the componentwise description D41.

---

### D47. `GlobalTheory.LocGL.leviEmb_mem_parahoric`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and $g\in\operatorname{leviK}_k(m)$,

$$
\operatorname{leviEmb}_k(e)(g)\in\operatorname{parahoric}_k(e).
$$

The proof combines D45 and D46 with `leviEmb_mem_parab` over the residue field, then uses D11.

---

### D48. `GlobalTheory.LocGL.parahoricProj_leviEmb`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and $g\in\operatorname{leviK}_k(m)$,

$$
\operatorname{parahoricProj}(e)\bigl(\langle \operatorname{leviEmb}_k(e)(g),h\rangle\bigr)
=
\operatorname{redLevi}(g),
$$

where $h$ is the proof from D47. The proof applies `leviProj_leviEmb` over $\kappa$ and uses D46.

---

### D49. `GlobalTheory.LocGL.KOne_le_proRad`

For every $e$,

$$
\mathrm{KOne}(k,n)\le \operatorname{proRad}_k(e).
$$

This is D14 with $H=\operatorname{unipRad}_\kappa(e)$.

---

### D50. `GlobalTheory.LocGL.jLevi_le_KOne`

Only the linear order on $\alpha$ is omitted. For every $e$,

$$
\operatorname{jLevi}_k(e)\le \mathrm{KOne}(k,n).
$$

The proof takes an element of the form $\operatorname{leviEmb}_k(e)(g)$ with $g\in\operatorname{leviKOne}_k(m)$, shows $g\in\operatorname{leviK}_k(m)$, uses D46 to identify its reduction, uses D43 to see the reduction is trivial, and then applies D9.

---

### D51. `GlobalTheory.LocGL.jMinus_le_proRad`

For every $e$,

$$
\operatorname{jMinus}_k(e)\le \operatorname{proRad}_k(e).
$$

The proof uses that `jMinus` is contained in `KOne`, then applies D49.

---

### D52. `GlobalTheory.LocGL.jLevi_le_proRad`

For every $e$,

$$
\operatorname{jLevi}_k(e)\le \operatorname{proRad}_k(e).
$$

The proof composes D50 with D49.

---

### D53. `GlobalTheory.LocGL.jPlus_le_proRad`

For every $e$,

$$
\operatorname{jPlus}_k(e)\le \operatorname{proRad}_k(e).
$$

The proof checks the defining conditions of D36: the off-diagonal condition follows from membership in `unipRad`, and the diagonal condition from the identity comparison in `unipRad`.

---

### D54. `GlobalTheory.LocGL.parahoricInv`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and a complex representation $\pi$ of $\operatorname{GL}_n(k)$ on $V$, `parahoricInv e π` is the representation of the residue Levi subgroup $\operatorname{Levi}_\kappa(m)$ on

$$
\operatorname{fixed}(\pi,\operatorname{proRad}_k(e))
$$

obtained by descending the action of the parahoric subgroup along `parahoricProj`. The required normality is D38, the surjectivity D40, and the kernel condition D39.

---

### D55. `GlobalTheory.LocGL.parahoricInv_apply`

For $p\in\operatorname{parahoric}_k(e)$ and $v\in\operatorname{fixed}(\pi,\operatorname{proRad}_k(e))$,

$$
\bigl(\operatorname{parahoricInv}(e,\pi)(\operatorname{parahoricProj}(e)(p))\bigr)(v)
=
\pi(p)(v)
$$

in $V$. This is D2 specialized to D54.

---

### D56. `GlobalTheory.LocGL.parahoricInv_redLevi`

For $g\in\operatorname{leviK}_k(m)$ and $v\in\operatorname{fixed}(\pi,\operatorname{proRad}_k(e))$,

$$
\bigl(\operatorname{parahoricInv}(e,\pi)(\operatorname{redLevi}(g))\bigr)(v)
=
\pi(\operatorname{leviEmb}_k(e)(g))(v)
$$

in $V$. The proof rewrites `redLevi(g)` as `parahoricProj` of `leviEmb_k(e)(g)` using D48, then applies D55.

---

### D57. `GlobalTheory.LocGL.leviLevelZero`

For any type $\alpha$, family $m:\alpha\to\mathrm{Type}$ with finite decidable fibers, and a complex representation $\tau$ of $\operatorname{Levi}_k(m)$ on $W$, `leviLevelZero τ` is the representation of $\operatorname{Levi}_\kappa(m)$ on

$$
\operatorname{fixed}(\tau,\operatorname{leviKOne}_k(m))
$$

obtained by descending the action of $\operatorname{leviK}_k(m)$ along the surjection `redLevi`. The normality is D44, the surjectivity D42, and the kernel condition D43. No finiteness of the index type $\alpha$ or linear order is required for this definition.

---

### D58. `GlobalTheory.LocGL.leviLevelZero_apply`

No finiteness of $\alpha$ and no linear order on $\alpha$ are needed here. For $g\in\operatorname{leviK}_k(m)$ and $v\in\operatorname{fixed}(\tau,\operatorname{leviKOne}_k(m))$,

$$
\bigl(\operatorname{leviLevelZero}(\tau)(\operatorname{redLevi}(g))\bigr)(v)
=
\tau(g)(v)
$$

in $W$. This is a special case of D2.

---

### D59. `GlobalTheory.LocGL.toJacquet`

For $e:(\Sigma a:\alpha,\,m(a))\simeq n$ and a representation $\pi$ of $\operatorname{GL}_n(k)$ on $V$, `toJacquet e π` is an intertwining map

$$
\operatorname{parahoricInv}(e,\pi)
\longrightarrow
\operatorname{leviLevelZero}(\operatorname{jacU}(e,\pi)).
$$

Underlying it is the quotient map by the twisted kernel $\operatorname{twKer}(\pi,\operatorname{unipRad}_k(e),1)$, restricted to the `proRad`-fixed vectors. Well-definedness uses D52 to show that `jLevi` acts trivially on the relevant fixed vectors.

---

### D60. `GlobalTheory.LocGL.toJacquet_apply`

For $v\in\operatorname{fixed}(\pi,\operatorname{proRad}_k(e))$,

$$
\operatorname{toJacquet}(e,\pi)(v)
=
\operatorname{Quotient.mk}(v)
\quad\text{in}\quad
\operatorname{Jacquet}(\pi,\operatorname{unipRad}_k(e)).
$$

This is definitional.

---

### D61. `GlobalTheory.LocGL.detChar_of_mem_KO`

Let $\nu:k^\times\to\mathbb C^\times$ be unramified, i.e. trivial on valuation-one elements. If $g\in\mathrm{KO}(k,n)$, then

$$
\operatorname{detChar}_n(\nu)(g)=1.
$$

The proof uses `StepData.valuation_det_of_mem_KO` to see that $\det(g)$ has valuation $1$, and then applies the definition of unramified character.

---

### D62. `GlobalTheory.LocGL.deltaHalf_of_mem_leviK`

For $g\in\operatorname{leviK}_k(m)$,

$$
\operatorname{deltaHalf}_{k,m}(g)=1.
$$

The proof uses the product formula for `deltaHalf`, the unramifiedness of all `absPow` characters, and D61 componentwise.

---

### D63. `GlobalTheory.LocGL.parahoricInv₂`

Let $a,b$ be finite decidable types, $e:a\oplus b\simeq n$, and $\pi$ a representation of $\operatorname{GL}_n(k)$ on $V$. Then

$$
\operatorname{parahoricInv}_2(e,\pi)
$$

is the representation of $\operatorname{GL}_a(\kappa)\times\operatorname{GL}_b(\kappa)$ on

$$
\operatorname{fixed}(\pi,\operatorname{proRad}_k(\operatorname{two}(e)))
$$

obtained by composing `parahoricInv (two e) π` with the identification

$$
\operatorname{GL}_a(\kappa)\times\operatorname{GL}_b(\kappa)\simeq
\operatorname{Levi}_\kappa(\operatorname{Two} a b)
$$

given by `leviTwo`.

---

### D64. `GlobalTheory.LocGL.redProd`

For finite decidable types $a,b$, `redProd k a b` is the monoid homomorphism

$$
\mathrm{KO}(k,a)\times \mathrm{KO}(k,b)
\longrightarrow
\operatorname{GL}_a(\kappa)\times\operatorname{GL}_b(\kappa)
$$

sending $(g,h)$ to $(\operatorname{redK}(g),\operatorname{redK}(h))$. Formally it is the composition of the product equivalence of subgroups with `redK.prodMap`.

---

### D65. `GlobalTheory.LocGL.redProd_surjective`

The map `redProd k a b` is surjective. The proof applies D8 to each component and combines the preimages into a pair.

---

### D66. `GlobalTheory.LocGL.prodLevelZero`

Let $\tau$ be a complex representation of $\operatorname{GL}_a(k)\times\operatorname{GL}_b(k)$ on $W$. Then `prodLevelZero τ` is the representation of

$$
\operatorname{GL}_a(\kappa)\times\operatorname{GL}_b(\kappa)
$$

on

$$
\operatorname{fixed}\bigl(\tau,\mathrm{KOne}(k,a)\times\mathrm{KOne}(k,b)\bigr)
$$

obtained by descending the action of

$$
\mathrm{KO}(k,a)\times\mathrm{KO}(k,b)
$$

along `redProd`. Normality is checked componentwise using D21; the kernel condition uses D9.

---

### D67. `GlobalTheory.LocGL.prodLevelZero_apply`

For $g\in\mathrm{KO}(k,a)\times\mathrm{KO}(k,b)$ and
$v\in\operatorname{fixed}(\tau,\mathrm{KOne}(k,a)\times\mathrm{KOne}(k,b))$,

$$
\bigl(\operatorname{prodLevelZero}(\tau)(\operatorname{redProd}(g))\bigr)(v)
=
\tau(g)(v)
$$

in $W$. This is a special case of D2.

---

### D68. `GlobalTheory.LocGL.parahoricInv₂_apply`

For $e:a\oplus b\simeq n$, $g\in\mathrm{KO}(k,a)\times\mathrm{KO}(k,b)$, and
$v\in\operatorname{fixed}(\pi,\operatorname{proRad}_k(\operatorname{two}(e)))$,

$$
\bigl(\operatorname{parahoricInv}_2(e,\pi)(\operatorname{redProd}(g))\bigr)(v)
=
\pi(\operatorname{emb}_2(k,e)(g))(v)
$$

in $V$. The proof identifies `leviTwo(redProd(g))` with `redLevi` of the corresponding element of `leviK`, then uses D56.

---

### D69. `GlobalTheory.LocGL.toJacquet₂`

For $e:a\oplus b\simeq n$ and $\pi$, `toJacquet₂ e π` is an intertwining map

$$
\operatorname{parahoricInv}_2(e,\pi)
\longrightarrow
\operatorname{prodLevelZero}(\operatorname{jacU}_2(e,\pi)).
$$

Underlying it is the quotient map by $\operatorname{twKer}(\pi,\operatorname{unipRad}_k(\operatorname{two}(e)),1)$, restricted to the relevant fixed vectors. The intertwining property uses D52 for `jLevi_le_proRad` in the two-block case.

---

### D70. `GlobalTheory.LocGL.toJacquet₂_apply`

For $v\in\operatorname{fixed}(\pi,\operatorname{proRad}_k(\operatorname{two}(e)))$,

$$
\operatorname{toJacquet}_2(e,\pi)(v)
=
\operatorname{Quotient.mk}(v)
\quad\text{in}\quad
\operatorname{Jacquet}(\pi,\operatorname{unipRad}_k(\operatorname{two}(e))).
$$

This is definitional.

---

### D71. `GlobalTheory.LocGL.unipRad_eq_of_le`

Let $R$ be a field. Let $e:(\Sigma a:\alpha,\,m(a))\simeq \mathrm{Fin}\,N$, and let $c:\mathrm{Fin}\,N\to\mathbb N$ satisfy

$$
c(j)\le c(i)
\iff
\operatorname{blk}(e)(j)\le \operatorname{blk}(e)(i)
$$

for all $i,j:\mathrm{Fin}\,N$. Then

$$
\operatorname{unipRad}_R(e)
=
\operatorname{FiniteGL.unipRadical}_R(c).
$$

The proof compares the defining conditions: the parabolic/unipotent-radical condition from $e$ is equivalent, using the hypothesis, to the strict-block condition defining `FiniteGL.unipRadical`.

---

### D72. `GlobalTheory.LocGL.unipRad_eq_unipRadical`

For $e:(\Sigma a:\mathrm{Fin}\,h,\, \mathrm{Fin}(d(a)))\simeq\mathrm{Fin}\,N$,

$$
\operatorname{unipRad}_R(e)
=
\operatorname{FiniteGL.unipRadical}_R(\operatorname{Parabolic.blockOf}(e)).
$$

This follows from D71 with $c=\operatorname{blockOf}(e)$.

---

### D73. `GlobalTheory.LocGL.unipRad_two_eq`

For $h_N:r+t=N$,

$$
\operatorname{unipRad}_R(\operatorname{two}(\operatorname{stdSum}(h_N)))
=
\operatorname{FiniteGL.unipRadical}_R(\operatorname{FiniteGL.twoBlocks}(N,r)).
$$

The proof applies D71 and checks the order condition for the two-block decomposition.

---

### D74. `GlobalTheory.LocGL.coe_leviEquiv_symm`

For $e:(\Sigma a:\mathrm{Fin}\,h,\, \mathrm{Fin}(d(a)))\simeq\mathrm{Fin}\,N$ and
$x\in\prod_{a}\operatorname{GL}_{\mathrm{Fin}(d(a))}(R)$,

$$
\left((\operatorname{Parabolic.leviEquiv}(e))^{-1}(x):\operatorname{GL}_N(R)\right)
=
\operatorname{leviEmb}_R(e)(x).
$$

The proof chooses a preimage under `leviEquiv`, then compares matrix entries block by block using `leviEmb_apply_same`, `leviEmb_apply_ne`, and the defining property of `leviEquiv`.

---

### D75. `GlobalTheory.LocGL.coe_leviTwo_symm`

For $h_N:r+t=N$, $c:\mathrm{Fin}\,N\to\mathbb N$ with `IsTwoBlock r c`, and
$x\in\operatorname{GL}_r(R)\times\operatorname{GL}_t(R)$,

$$
\left((\operatorname{Parabolic.leviTwo}(h_N,c))^{-1}(x):\operatorname{GL}_N(R)\right)
=
\operatorname{emb}_2(R,\operatorname{stdSum}(h_N))(x).
$$

The proof is the matrix-entry identity `val_emb₂`.

---

### D76. `GlobalTheory.LocGL.finInd`

For $e:(\Sigma a:\mathrm{Fin}\,h,\, \mathrm{Fin}(d(a)))\simeq\mathrm{Fin}\,N$ and a complex representation
$\sigma$ of $\operatorname{Levi}_R(\mathrm{Fin}\circ d)$, `finInd e σ` is the parabolic induction

$$
\operatorname{hcInd}\bigl(\operatorname{blockOf}(e),\ 
\sigma\circ \operatorname{leviEquiv}(e)\bigr).
$$

It is a representation of $\operatorname{GL}_N(R)$ on the corresponding induced space `Parabolic.IndSpace`.

---

### D77. `GlobalTheory.LocGL.finRes`

For $e:(\Sigma a:\mathrm{Fin}\,h,\, \mathrm{Fin}(d(a)))\simeq\mathrm{Fin}\,N$ and a representation
$\kappa$ of $\operatorname{GL}_N(R)$ on $V$, `finRes e κ` is the representation of
$\operatorname{Levi}_R(\mathrm{Fin}\circ d)$ on

$$
\operatorname{fixed}\bigl(\kappa,\operatorname{FiniteGL.unipRadical}_R(\operatorname{blockOf}(e))\bigr)
$$

obtained by composing `Parabolic.hcRes (blockOf e) κ` with the inverse of `leviEquiv(e)`.

---

### D78. `GlobalTheory.LocGL.fixedLevelPre`

Let $\pi$ be a representation of $\operatorname{GL}_n(k)$ on $V$. Let $U,U'\le \operatorname{GL}_n(\kappa)$ and $h_U:U=U'$. Then `fixedLevelPre π h_U` is a $\mathbb C$-linear equivalence

$$
\operatorname{fixed}(\pi,\operatorname{levelPre}(U))
\simeq
\operatorname{fixed}(\operatorname{levelZero}(\pi),U').
$$

The forward map sends $v$ to $v$, regarded as fixed under `KOne` (using D14), together with the proof that it is $U'$-fixed: for $x\in U'$, lift $x$ to $g\in\mathrm{KO}(k,n)$ using D8, then use $h_U$ and the fact that $v$ is fixed by $\operatorname{levelPre}(U)$. The inverse forgets the outer fixedness. The two maps are inverse on the nose.

---

### D79. `GlobalTheory.LocGL.parahoricInvEquiv`

For $e:(\Sigma a:\mathrm{Fin}\,h,\, \mathrm{Fin}(d(a)))\simeq\mathrm{Fin}\,N$ and a representation
$\pi$ of $\operatorname{GL}_N(k)$ on $V$, there is an equivalence of representations of the residue Levi subgroup

$$
\operatorname{parahoricInv}(e,\pi)
\simeq
\operatorname{finRes}_\kappa(e,\operatorname{levelZero}(\pi)).
$$

Here `finRes` is taken over the residue field $\kappa$. The underlying linear equivalence is D78 with $U=\operatorname{unipRad}_\kappa(e)$, using D72 to identify $\operatorname{levelPre}(U)$ with `unipRadical(blockOf e)`. The intertwining property is checked on the image of `redLevi`, using D56 and the definition of `levelZero`.

---

### D80. `GlobalTheory.LocGL.parahoricInv₂Equiv`

For $h_N:r+t=N$ and a representation $\pi$ of $\operatorname{GL}_N(k)$ on $V$, there is an equivalence

$$
\operatorname{parahoricInv}_2(\operatorname{stdSum}(h_N),\pi)
\simeq
\operatorname{Parabolic.twoRes}\bigl(h_N,\operatorname{isTwoBlock\_twoBlocks}(N,r),\operatorname{levelZero}(\pi)\bigr)
$$

of representations of $\operatorname{GL}_r(\kappa)\times\operatorname{GL}_t(\kappa)$. The underlying linear equivalence is D78 with $U=\operatorname{unipRad}_\kappa(\operatorname{two}(\operatorname{stdSum}(h_N)))$, using D73. The intertwining property is checked using D56 and the identification D75.

---

### D81. `GlobalTheory.LocGL.unitIncl`

For $k$, `unitIncl` is the monoid homomorphism

$$
\mathcal O[k]^\times\longrightarrow k^\times
$$

induced by the inclusion $\mathcal O[k]\hookrightarrow k$ on units.

---

### D82. `GlobalTheory.LocGL.unitRes`

For $k$, `unitRes` is the monoid homomorphism

$$
\mathcal O[k]^\times\longrightarrow \kappa^\times
$$

induced by reduction modulo the maximal ideal on units.

---

### D83. `GlobalTheory.LocGL.valuation_eq_one_iff`

For $x\in k^\times$,

$$
\operatorname{valuation}_k(x)=1
\iff
\exists u:\mathcal O[k]^\times,\quad \operatorname{unitIncl}(u)=x.
$$

The proof uses the standard criterion for the valuation ring: an element of valuation $1$ is a unit of $\mathcal O[k]$, and conversely the image of a unit has valuation $1$.

---

### D84. `GlobalTheory.LocGL.IsTameLift`

Let $\chi':k^\times\to\mathbb C^\times$ and $\chi:\kappa^\times\to\mathbb C^\times$ be characters. `IsTameLift χ' χ` is the proposition

$$
\forall u:\mathcal O[k]^\times,\quad
\chi'(\operatorname{unitIncl}(u))
=
\chi(\operatorname{unitRes}(u)).
$$

Thus $\chi'$ is a lift of $\chi$ through the residue map on integral units.

---

### D85. `GlobalTheory.LocGL.IsTameLift.mul`

If $h:\operatorname{IsTameLift}(\chi',\chi)$ and
$h':\operatorname{IsTameLift}(\psi',\psi)$, then

$$
\operatorname{IsTameLift}(\chi'\psi',\chi\psi).
$$

The proof is pointwise on $u\in\mathcal O[k]^\times$, using multiplicativity and the two hypotheses.

---

### D86. `GlobalTheory.LocGL.IsTameLift.detChar_eq`

Let $h:\operatorname{IsTameLift}(\chi',\chi)$. For $g\in\mathrm{KO}(k,n)$,

$$
\operatorname{detChar}_n(\chi')(g)
=
\operatorname{detChar}_n(\chi)(\operatorname{redK}(g)).
$$

The proof uses surjectivity of `toKO`, the fact that determinant commutes with the maps $\mathcal O[k]\to k$ and $\mathcal O[k]\to\kappa$, and the defining equality of the tame lift on the determinant unit.

---

### D87. `GlobalTheory.LocGL.IsTameLift.isTame`

If $h:\operatorname{IsTameLift}(\chi',\chi)$, then $\chi'$ is tame:

$$
\forall x\in k^\times,\quad
\operatorname{valuation}_k(x-1)<1
\implies
\chi'(x)=1.
$$

The proof shows such an $x$ has valuation $1$, lifts it to a unit $u\in\mathcal O[k]^\times$ using D83, and uses the defining equality of the lift and the fact that $u$ reduces to $1$ in the residue field.

---

### D88. `GlobalTheory.LocGL.isSmoothChar_of_isTame`

If $\chi':k^\times\to\mathbb C^\times$ is tame, then its kernel is open, i.e. $\operatorname{IsSmoothChar}(\chi')$. The proof observes that

$$
\{x:k^\times\mid \operatorname{valuation}_k(x-1)<1\}
$$

is open (as the preimage of the open unit ball under a continuous map), contains a neighborhood of $1$, and is contained in the kernel by tameness.

---

### D89. `GlobalTheory.LocGL.exists_uniformizer`

There exists $\varpi\in k^\times$ such that

$$
\operatorname{valuation}_k(\varpi)=\operatorname{uniformizer}(k).
$$

The proof uses surjectivity of the valuation onto the value group and rules out value zero.

---

### D90. `GlobalTheory.LocGL.exists_isTameLift`

Let $\chi:\kappa^\times\to\mathbb C^\times$, let $\varpi\in k^\times$ satisfy
$\operatorname{valuation}_k(\varpi)=\operatorname{uniformizer}(k)$, and let $c\in\mathbb C^\times$. Then there exists a character
$\chi':k^\times\to\mathbb C^\times$ such that

$$
\operatorname{IsTameLift}(\chi',\chi)
\quad\text{and}\quad
\chi'(\varpi)=c.
$$

The proof decomposes an arbitrary $x\in k^\times$ as a power of $\varpi$ times an integral unit, defines $\chi'$ on the residue unit part by $\chi$ and on the uniformizer power by the unramified character with value $c$, and verifies the lift and normalization conditions.

---

### D91. `GlobalTheory.LocGL.zkHom`

For $k,n$, `zkHom k n` is the monoid homomorphism

$$
k^\times\times \mathrm{KO}(k,n)\longrightarrow \operatorname{GL}_n(k),
\qquad
(z,g)\mapsto \operatorname{scalar}_n(z)\,g.
$$

The construction uses that scalar matrices commute with all matrices.

---

### D92. `GlobalTheory.LocGL.ZK`

For $k,n$, `ZK k n` is the subgroup of $\operatorname{GL}_n(k)$ defined as the range of `zkHom k n`. Equivalently, it is generated by scalar matrices from $k^\times$ and $\mathrm{KO}(k,n)$.

---

### D93. `GlobalTheory.LocGL.mem_ZK`

For $g\in\operatorname{GL}_n(k)$,

$$
g\in\mathrm{ZK}(k,n)
\iff
\exists z:k^\times,\ \exists x\in\mathrm{KO}(k,n),\quad
\operatorname{scalar}_n(z)\,x=g.
$$

---

### D94. `GlobalTheory.LocGL.KO_le_ZK`

$$
\mathrm{KO}(k,n)\le \mathrm{ZK}(k,n).
$$

The proof uses D93 with $z=1$.

---

### D95. `GlobalTheory.LocGL.scalar_mem_ZK`

For every $z:k^\times$,

$$
\operatorname{scalar}_n(z)\in\mathrm{ZK}(k,n).
$$

The proof uses D93 with $x=1$.

---

### D96. `GlobalTheory.LocGL.ExtendsCentral`

Let $\omega:k^\times\to\mathbb C^\times$ and let $\rho$ be a representation of $\operatorname{GL}_n(\kappa)$ on $W$. `ExtendsCentral ω ρ` is the proposition

$$
\forall z:k^\times,\ \forall h:(\operatorname{scalar}_n(z)\in\mathrm{KO}(k,n)),\ \forall w:W,\quad
\rho\bigl(\operatorname{redK}(\langle \operatorname{scalar}_n(z),h\rangle)\bigr)(w)
=
(\omega(z):\mathbb C)\,w.
$$

Thus the central character of $\rho$ on integral scalars extends $\omega$.

---

### D97. `GlobalTheory.LocGL.scalar_mem_KO`

For $u\in\mathcal O[k]^\times$,

$$
\operatorname{scalar}_n(\operatorname{unitIncl}(u))\in\mathrm{KO}(k,n).
$$

The proof exhibits the corresponding scalar matrix over $\mathcal O[k]$.

---

### D98. `GlobalTheory.LocGL.redK_scalar`

For $u\in\mathcal O[k]^\times$,

$$
\operatorname{redK}\bigl(\langle \operatorname{scalar}_n(\operatorname{unitIncl}(u)),h\rangle\bigr)
=
\operatorname{scalar}_n(\operatorname{unitRes}(u)),
$$

where $h$ is the proof from D97. The proof compares entries using D6 and D7.

---

### D99. `GlobalTheory.LocGL.extendsCentral_iff`

Assume $n$ is nonempty. For $\omega:k^\times\to\mathbb C^\times$ and $\rho$ a representation of $\operatorname{GL}_n(\kappa)$ on $W$,

$$
\operatorname{ExtendsCentral}(\omega,\rho)
\iff
\forall u:\mathcal O[k]^\times,\ \forall w:W,\quad
\rho(\operatorname{scalar}_n(\operatorname{unitRes}(u)))(w)
=
(\omega(\operatorname{unitIncl}(u)):\mathbb C)\,w.
$$

One direction uses D98. Conversely, if $\operatorname{scalar}_n(z)\in\mathrm{KO}(k,n)$, the valuations of $z$ and $z^{-1}$ are both at most $1$, hence $z$ lies in the image of $\mathcal O[k]^\times$; then D83 and D98 reduce to the assumed condition.

---

### D100. `GlobalTheory.LocGL.IsTameLift.extendsCentral`

Assume $n$ is nonempty. Let $h:\operatorname{IsTameLift}(\omega,\omega_0)$, and suppose $\rho$ has central character $\omega_0$:

$$
\forall z,w,\quad
\rho(\operatorname{scalar}_n(z))(w)=(\omega_0(z):\mathbb C)\,w.
$$

Then

$$
\operatorname{ExtendsCentral}(\omega,\rho).
$$

The proof applies D99: for $u\in\mathcal O[k]^\times$, the central character gives $\omega_0(\operatorname{unitRes}(u))$, and the tame lift gives $\omega(\operatorname{unitIncl}(u))=\omega_0(\operatorname{unitRes}(u))$.

---

### D101. `GlobalTheory.LocGL.exists_hasCentralChar`

Let $R$ be a commutative ring, $W$ a finite-dimensional complex vector space, and $\rho$ an irreducible complex representation of $\operatorname{GL}_n(R)$ on $W$. Then there exists a character

$$
\omega:R^\times\to\mathbb C^\times
$$

such that $\rho$ has central character $\omega$:

$$
\forall z:R^\times,\ \forall w:W,\quad
\rho(\operatorname{scalar}_n(z))(w)=(\omega(z):\mathbb C)\,w.
$$

The proof uses Schur’s lemma: each central scalar acts by a scalar on the irreducible representation; these scalars define a group homomorphism, and the action identity is checked on a nonzero vector.

---

### D102. `GlobalTheory.LocGL.extZK`

Let $\rho$ be a representation of $\operatorname{GL}_n(\kappa)$ on $W$, let $\omega:k^\times\to\mathbb C^\times$, and let $h:\operatorname{ExtendsCentral}(\omega,\rho)$. Then `extZK ρ ω h` is a representation of the subgroup $\mathrm{ZK}(k,n)$ on $W$. It is obtained by descending the twisted representation of $k^\times\times \mathrm{KO}(k,n)$ along the surjective map `zkHom k n` onto its range; the twist uses $\omega$ on the scalar factor and $\rho\circ\operatorname{redK}$ on the $\mathrm{KO}$ factor. The hypothesis $h$ shows that the kernel of `zkHom` acts trivially.

---

### D103. `GlobalTheory.LocGL.extZK_apply`

Let $z:k^\times$, $g\in\mathrm{KO}(k,n)$, $x\in\mathrm{ZK}(k,n)$, and suppose

$$
\operatorname{scalar}_n(z)\,g=x.
$$

Then for $w:W$,

$$
\operatorname{extZK}(\rho,\omega,h)(x)(w)
=
(\omega(z):\mathbb C)\cdot \rho(\operatorname{redK}(g))(w).
$$

The proof unfolds the descent and uses the defining factorization of $x$ through `zkHom`.

---

### D104. `GlobalTheory.LocGL.extZK_KO`

For $g\in\mathrm{KO}(k,n)$ and $w:W$,

$$
\operatorname{extZK}(\rho,\omega,h)\bigl(\langle g,h_g\rangle\bigr)(w)
=
\rho(\operatorname{redK}(g))(w),
$$

where $h_g$ is the proof that $g\in\mathrm{ZK}(k,n)$ via D94. This follows from D103 with $z=1$.

---

### D105. `GlobalTheory.LocGL.extZK_scalar`

For $z:k^\times$ and $w:W$,

$$
\operatorname{extZK}(\rho,\omega,h)\bigl(\langle \operatorname{scalar}_n(z),h_z\rangle\bigr)(w)
=
(\omega(z):\mathbb C)\,w,
$$

where $h_z$ is the proof from D95. This follows from D103 with $g=1$.

---

### D106. `GlobalTheory.LocGL.DepthZeroSp`

For $\rho$, $\omega$, and $h:\operatorname{ExtendsCentral}(\omega,\rho)$, `DepthZeroSp ρ ω h` is the type

$$
\operatorname{cIndSpace}\bigl(\mathrm{ZK}(k,n),\,\operatorname{extZK}(\rho,\omega,h)\bigr).
$$

It is explicitly declared as a `Type` (universe $0$). It is the compactly induced space attached to the representation `extZK` of the subgroup `ZK`.

---

### D107. `GlobalTheory.LocGL.instAddCommGroupDepthZeroSp`

For every $\rho,\omega,h$, the type `DepthZeroSp ρ ω h` has an additive commutative group structure, inherited from the `Submodule`/`cIndSpace` structure. It is an instance.

---

### D108. `GlobalTheory.LocGL.instModuleComplexDepthZeroSp`

For every $\rho,\omega,h$, `DepthZeroSp ρ ω h` has a $\mathbb C$-module structure, inherited from the `Submodule`/`cIndSpace` structure. It is an instance.

---

### D109. `GlobalTheory.LocGL.depthZero`

For $\rho,\omega,h$, `depthZero ρ ω h` is the representation of $\operatorname{GL}_n(k)$ on `DepthZeroSp ρ ω h` obtained by compact induction from the subgroup $\mathrm{ZK}(k,n)$ and the representation `extZK ρ ω h`:

$$
\operatorname{depthZero}(\rho,\omega,h)
=
\operatorname{cInd}\bigl(\mathrm{ZK}(k,n),\operatorname{extZK}(\rho,\omega,h)\bigr).
$$

---

### D110. `GlobalTheory.LocGL.depthZero_apply`

For $g,x\in\operatorname{GL}_n(k)$ and $f\in\operatorname{DepthZeroSp}(\rho,\omega,h)$,

$$
\bigl(\operatorname{depthZero}(\rho,\omega,h)(g)(f)\bigr)(x)
=
f(xg)
$$

as elements of $W$, after coercing through the nested subtype structure of `DepthZeroSp`. This is definitional from compact induction.

---

### D111. `GlobalTheory.LocGL.isSmooth_depthZero`

For every $\rho,\omega,h$,

$$
\operatorname{IsSmooth}\bigl(\operatorname{depthZero}(\rho,\omega,h)\bigr).
$$

The proof identifies the fixed-point condition with that of the smooth part of the induced representation and applies `isSmooth_smoothRep`.

---

### D112. `GlobalTheory.LocGL.hasCentralChar_depthZero`

For every $\rho,\omega,h$,

$$
\operatorname{HasCentralChar}\bigl(\operatorname{depthZero}(\rho,\omega,h),\omega\bigr).
$$

That is, for $z:k^\times$ and $f$ in the depth-zero space,

$$
\operatorname{depthZero}(\rho,\omega,h)(\operatorname{scalar}_n(z))(f)
=
(\omega(z):\mathbb C)\,f.
$$

The proof uses D105 and commutation of scalar matrices with the argument of the compactly induced function.

---

### D113. `GlobalTheory.LocGL.canonFun`

Using classical choice, for $\rho,\omega,h$, $w\in W$, and $g\in\operatorname{GL}_n(k)$, `canonFun ρ ω h w g` is defined by

$$
\operatorname{canonFun}(\rho,\omega,h,w,g)
=
\begin{cases}
\operatorname{extZK}(\rho,\omega,h)(g)(w), & g\in\mathrm{ZK}(k,n),\\
0, & g\notin\mathrm{ZK}(k,n).
\end{cases}
$$

This is a noncomputable definition.

---

### D114. `GlobalTheory.LocGL.canonFun_mul`

For $w:W$, $g\in\operatorname{GL}_n(k)$, and $x\in\mathrm{ZK}(k,n)$,

$$
\operatorname{canonFun}(\rho,\omega,h,w,gx)
=
\operatorname{canonFun}\bigl(\rho,\omega,h,\operatorname{extZK}(\rho,\omega,h)(x)(w),g\bigr).
$$

The proof splits on whether $g\in\mathrm{ZK}$; if so, it uses multiplicativity of `extZK`, and if not, it uses that $gx\notin\mathrm{ZK}$ iff $g\notin\mathrm{ZK}$.

---

### D115. `GlobalTheory.LocGL.canon`

For $\rho,\omega,h$, `canon ρ ω h` is an intertwining map

$$
\operatorname{extZK}(\rho,\omega,h)
\longrightarrow
(\operatorname{depthZero}(\rho,\omega,h))\circ(\mathrm{ZK}(k,n)\hookrightarrow \operatorname{GL}_n(k)).
$$

It sends $w:W$ to the compactly supported function $g\mapsto \operatorname{canonFun}(\rho,\omega,h,w,g)$, regarded as an element of the compact-induction space. Its support is contained in the single coset corresponding to the subgroup `ZK`, and the construction uses D114 for the intertwining property.

---

### D116. `GlobalTheory.LocGL.canon_injective`

The map `canon ρ ω h` is injective. The proof evaluates both sides at the identity element of $\operatorname{GL}_n(k)$; the value of `canonFun` at $1$ is the original vector.

---

### D117. `GlobalTheory.LocGL.conjK`

Let $\rho$ be a representation of $\operatorname{GL}_n(\kappa)$ on $W$, and let $g\in\operatorname{GL}_n(k)$. Put

$$
H_g=\mathrm{KO}(k,n)\cap (\mathrm{KO}(k,n))^{\operatorname{conj}(g^{-1})},
$$

where the second factor means the inverse image of $\mathrm{KO}(k,n)$ under conjugation by $g^{-1}$. Then `conjK ρ g` is the representation of $H_g$ on $W$ given by

$$
x\mapsto \rho\bigl(\operatorname{redK}(g^{-1}xg)\bigr).
$$

It is the inflation of $\rho$ composed with conjugation by $g^{-1}$, restricted to $H_g$.

---

### D118. `GlobalTheory.LocGL.resK`

With the same $H_g$, `resK ρ g` is the representation of $H_g$ on $W$ obtained by restricting `inflateK ρ` to the intersection $H_g\le \mathrm{KO}(k,n)$. Thus $x\in H_g$ acts by

$$
\rho(\operatorname{redK}(x)).
$$

---

### D119. `GlobalTheory.LocGL.InertEquiv`

For representations $\pi$ of $\operatorname{GL}_n(k)$ on $V$ and $\sigma$ on $W$, `InertEquiv π σ` is the proposition

$$
\exists \nu:k^\times\to\mathbb C^\times,\quad
\operatorname{IsUnram}(\nu)
\ \wedge\
\operatorname{Nonempty}\bigl(\sigma\simeq \operatorname{twist}(\pi,\operatorname{detChar}_n(\nu))\bigr).
$$

Thus $\sigma$ is inertially equivalent to $\pi$ if it is isomorphic to $\pi$ twisted by an unramified determinant character.

---

### D120. `GlobalTheory.LocGL.isUnram_mul`

If $\nu$ and $\mu$ are unramified characters $k^\times\to\mathbb C^\times$, then so is $\nu\mu$. The proof is pointwise: on valuation-one elements both factors are $1$.

---

### D121. `GlobalTheory.LocGL.isUnram_inv`

If $\nu$ is unramified, then so is $\nu^{-1}$. The proof is pointwise.

---

### D122. `GlobalTheory.LocGL.InertEquiv.of_equiv`

If $\pi\simeq\sigma$, then `InertEquiv π σ`. The proof takes the trivial unramified character $1$, uses `twist_one`, and takes the given equivalence.

---

### D123. `GlobalTheory.LocGL.InertEquiv.symm`

If `InertEquiv π σ`, then `InertEquiv σ π`. The proof uses the inverse unramified character $\nu^{-1}$, applies `twistEquiv`, and uses `twist_twist` together with $\nu^{-1}\nu=1$ and `twist_one`.

---

### D124. `GlobalTheory.LocGL.InertEquiv.trans`

If `InertEquiv π σ` and `InertEquiv σ τ`, then `InertEquiv π τ`. The proof composes the equivalences after twisting by the second character, uses `twist_twist`, and takes the product of the two unramified characters (D120).

---

### D125. `GlobalTheory.LocGL.levelZeroTwist`

Let $\pi$ be a representation of $\operatorname{GL}_n(k)$ on $V$, and let $\nu:k^\times\to\mathbb C^\times$ be unramified. Then there is an equivalence of representations of $\operatorname{GL}_n(\kappa)$

$$
\operatorname{levelZero}\bigl(\operatorname{twist}(\pi,\operatorname{detChar}_n(\nu))\bigr)
\simeq
\operatorname{levelZero}(\pi).
$$

The underlying linear map is the identity between the two fixed subspaces, using D61 to see that the twisting character is trivial on `KOne`. The intertwining property is checked after applying `redK_surjective`.

---

### D126. `GlobalTheory.LocGL.InertEquiv.levelZero`

If `InertEquiv π σ`, then

$$
\operatorname{Nonempty}\bigl(\operatorname{levelZero}(\sigma)\simeq \operatorname{levelZero}(\pi)\bigr).
$$

The proof extracts an unramified character $\nu$ and an equivalence
$\sigma\simeq \operatorname{twist}(\pi,\operatorname{detChar}_n(\nu))$. Applying `levelZeroMap` gives an equivalence
$\operatorname{levelZero}(\sigma)\simeq \operatorname{levelZero}(\operatorname{twist}(\pi,\operatorname{detChar}_n(\nu)))$, and composing with D125 gives the desired equivalence to $\operatorname{levelZero}(\pi)$.
