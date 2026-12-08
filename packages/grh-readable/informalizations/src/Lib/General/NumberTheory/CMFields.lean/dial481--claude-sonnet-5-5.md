---
module: "src/Lib/General/NumberTheory/CMFields.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e76a8037dce94d7c525fb8164774059c486f13546ecc29a24b389cfcded84077", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 6, "verified": 6, "wrong": 0}
---

# Setting

The module has two sections.

**Section `CMCriterion`.** It opens the namespaces `NumberField`, `InfinitePlace`, `Module` and `Fintype`. It contains only D1, whose full name is `New.isCMField_of_forall_exists_conj`.

**Section `CMAdjoinRoot`.** It opens `NumberField`, `Polynomial`, `AdjoinRoot`, `Algebra` and `ComplexConjugate`. So $E[X]$ is the polynomial ring over $E$, and $\overline{\,\cdot\,}$ (written conj) is the star ring endomorphism, i.e. complex conjugation on $\mathbb C$ or on a CM field. It then enters the namespace `New`. Declarations D2–D12 live there. The ambient variables are:

- a field $E$ that is a number field;
- an implicit polynomial $P\in E[X]$;
- an instance of the fact that $P$ is irreducible.

After D9, the assumption that $E$ is a CM field is added as a variable. It is in force for D10, D11 and D12. D3 explicitly omits the number-field assumption on $E$. D4 adds the CM assumption for $E$ by itself. D5–D9 do not assume $E$ is CM.

All types live in arbitrary universes. Nothing is required to lie in `Type` specifically. D7 is the only definition and is noncomputable.

$\mathbb A_f(K)$ denotes `New.𝔸f K`, the finite adele ring of a number field $K$. The ring $\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ is an algebra over $\mathbb A_f(E)$ via `New.adeleAlgebra`. By `New.algebraMap_eq_finAdeleIncl`, the structure map equals `finAdeleIncl`, i.e. `adeleMap` applied to the structure map $E\to \mathrm{AdjoinRoot}\,P$. The element $\mathrm{root}\,P$ of $\mathrm{AdjoinRoot}\,P$ is regarded in $\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ through the canonical map from a number field to its finite adeles. Likewise, elements of $E$ and of $\mathrm{AdjoinRoot}\,P$ are regarded in their finite adeles.

The star on $\mathbb A_f(K)$ and on a CM field comes from the instances in the reference material (`New.instStarRing𝔸f` and the CM star). The map $\bar{\ }:\mathbb A_f(E)\to\mathbb A_f(E)$ is this star.

The hypothesis used repeatedly, written $(H_\nu)$ for a rational number $\nu$, is: for every ring homomorphism $\sigma:E\to\mathbb C$ and every complex root $r$ of the polynomial $P^\sigma$ (the image of $P$ under $\sigma$), one has $r\bar r=\nu$.

---

## D1. `New.isCMField_of_forall_exists_conj`

**Statement.** Let $E$ (explicit) and $L$ (implicit) be fields. Assume:

- $E$ is totally complex;
- $L$ is an $E$-algebra;
- $L$ is a number field.

Assume also $h_{conj}$: for every $x\in L$ there is $y\in L$ such that $\varphi(y)=\overline{\varphi(x)}$ for every ring homomorphism $\varphi:L\to\mathbb C$.

Then $L$ is a CM field. This means that $[L:K]=2$, where $K$ is the maximal real subfield of $L$ (the structure's field `is_quadratic`).

**Proof.**

1. $L$ is totally complex by `isTotallyComplex_of_algebra`. Set $K=$ `maximalRealSubfield` $L$.
2. The map sending an infinite place $v$ of $L$ to its restriction to $K$ is injective. Suppose $v,w$ have the same restriction, and let $x\in L$. Pick $y$ by $h_{conj}$.
   - The product $xy$ lies in $K$, since every embedding sends it to $|\varphi(x)|^2$, a real number.
   - For every place $u$ of $L$, $u(xy)=u(x)^2$. This follows from multiplicativity, `norm_embedding_eq`, the property of $y$, and `norm_star`.
   - As $v$ and $w$ agree on $K$, $v(x)^2=w(x)^2$. Hence $v(x)=w(x)$.
   - So $v=w$ by the extensionality of places.
3. The restriction map is surjective (`comap_surjective`). It is therefore a bijection, and $L$ and $K$ have the same number of infinite places.
4. $K$ is totally real, and $L$ is totally complex. By `sum_mult_eq`, $\dim_{\mathbb Q}K=\#\mathrm{places}(K)$ and $\dim_{\mathbb Q}L=2\,\#\mathrm{places}(L)$.
5. By the tower law `finrank_mul_finrank`, $\dim_{\mathbb Q}K\cdot[L:K]=\dim_{\mathbb Q}L$. With the equal place counts this yields $[L:K]=2$.

---

## D2. `New.instNumberFieldAdjoinRoot_lib`

**Statement.** For $E$ a number field and $P$ irreducible over $E$, the ring $\mathrm{AdjoinRoot}\,P$ is a number field.

**Proof.** Irreducibility gives $P\ne0$, so `powerBasis` is a finite basis of $\mathrm{AdjoinRoot}\,P$ over $E$. Hence $\mathrm{AdjoinRoot}\,P$ is a finite $E$-module. Then `NumberField.of_module_finite` applies.

---

## D3. `New.adjoinRoot_embedding_root_mul_star`

**Statement.** Here $E$ need not be assumed a number field. Let $\nu\in\mathbb Q$ (implicit) satisfy $(H_\nu)$. Let $\varphi:\mathrm{AdjoinRoot}\,P\to\mathbb C$ be a ring homomorphism. Then $\varphi(\mathrm{root}\,P)\cdot\overline{\varphi(\mathrm{root}\,P)}=\nu$.

**Proof.** Apply $(H_\nu)$ to $\sigma=\varphi\circ(\text{canonical map }E\to\mathrm{AdjoinRoot}\,P)$ and $r=\varphi(\mathrm{root}\,P)$. One checks that $r$ is a root of $P^\sigma$:

- $P^\sigma\neq 0$, since $P\neq0$.
- By `map_map` and `eval_map`, evaluating $P^\sigma$ at $r$ gives $\varphi(P(\mathrm{root}\,P))=\varphi(0)=0$.

---

## D4. `New.isCMField_adjoinRoot_of_forall_root_mul_star_eq`

**Statement.** Let $E$ be a CM field (this is assumed in addition to the ambient variables). Let $\nu\in\mathbb Q$ (implicit) satisfy $(H_\nu)$. Then $\mathrm{AdjoinRoot}\,P$ is a CM field.

**Proof.** Apply D1 with the field $E$ (totally complex, since it is CM) and $L=\mathrm{AdjoinRoot}\,P$. Take $x\in L$ and write $x=[q]$ for some $q\in E[X]$ (`AdjoinRoot.induction_on`). Take $y=q^{\mathrm{conj}}(\nu/\mathrm{root}\,P)$, the polynomial with conjugated coefficients evaluated at $\nu/\mathrm{root}\,P$. Fix an embedding $\varphi$ of $L$ into $\mathbb C$.

- For $a\in E$, $\varphi(\bar a)=\overline{\varphi(a)}$. This is `New.map_star_complex` applied to $\varphi$ composed with the canonical map $E\to L$.
- $\varphi(\mathrm{root}\,P)\overline{\varphi(\mathrm{root}\,P)}=\nu$ by D3.
- Hence $\nu/\varphi(\mathrm{root}\,P)=\overline{\varphi(\mathrm{root}\,P)}$.
  - If $\varphi(\mathrm{root}\,P)=0$, then $\nu=0$ by the previous item, and both sides vanish.
  - Otherwise this follows by cancelling.
- Expanding the evaluation of $q^{\mathrm{conj}}$ as a sum over coefficients and using these facts gives $\varphi(y)=\overline{\varphi(x)}$.

---

## D5. `New.adjoinRoot_root_mul_star`

**Statement.** Assume $\mathrm{AdjoinRoot}\,P$ is a CM field, so that star is defined on it. Let $\nu\in\mathbb Q$ (implicit) satisfy $(H_\nu)$. Then $\mathrm{root}\,P\cdot\overline{\mathrm{root}\,P}=\nu$ in $\mathrm{AdjoinRoot}\,P$.

**Proof.** The canonical embedding of the number field into $\mathbb C^{\text{embeddings}}$ is injective (`canonicalEmbedding_injective`). So it suffices to compare the coordinates at each embedding $\varphi$. There, use `New.map_star_complex` to rewrite $\varphi(\bar x)$ as $\overline{\varphi(x)}$, and then D3.

---

## D6. `New.aeval_root_finAdele_map`

**Statement.** For $q\in E[X]$, let $q'$ be the polynomial over $\mathbb A_f(E)$ obtained by applying the canonical map $E\to\mathbb A_f(E)$ to the coefficients. Evaluating $q'$ at $\mathrm{root}\,P\in\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ (as an $\mathbb A_f(E)$-algebra evaluation) gives the image in $\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ of the class $[q]\in\mathrm{AdjoinRoot}\,P$.

**Proof.** Express the right side as an evaluation of $q$ at $\mathrm{root}\,P$ over $E$ (`aeval_eq`). Expand both evaluations as sums over the coefficients. Each coefficient of $q'$ acts through the structure map, which equals `finAdeleIncl` by `New.algebraMap_eq_finAdeleIncl`, i.e. `adeleMap` of the structure map. The two sums then agree after simplification, using `New.adeleMap_algebraMap`.

---

## D7. `New.adjoinRootAdelePowerBasis` (noncomputable definition)

**Parameter.** Besides the ambient variables, an explicit hypothesis $hP$ that $P$ is monic.

**Value.** A power basis of $\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ over $\mathbb A_f(E)$ with the following fields.

- Generator: $\mathrm{root}\,P$, viewed in $\mathbb A_f(\mathrm{AdjoinRoot}\,P)$.
- Dimension: the dimension of the power basis `powerBasis'` of $\mathrm{AdjoinRoot}\,P$ over $E$ for the monic $P$, namely $\deg P$.
- Basis: `New.adeleBasis` applied to the basis of that power basis. This transports the $E$-basis $1,\mathrm{root}\,P,\dots$ of $\mathrm{AdjoinRoot}\,P$ to an $\mathbb A_f(E)$-basis of $\mathbb A_f(\mathrm{AdjoinRoot}\,P)$.
- `basis_eq_pow`: the $i$-th basis vector equals the generator raised to the $i$-th power. This is proved by unfolding the definition of the adelic basis and simplifying.

---

## D8. `New.aeval_root_finAdele_surjective`

**Statement.** For monic $P$, the $\mathbb A_f(E)$-algebra evaluation map $\mathbb A_f(E)[X]\to\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ at $\mathrm{root}\,P$ is surjective.

**Proof.** Surjectivity of an algebra map means that its range is $\top$. The range of the evaluation equals the subalgebra generated by $\{\mathrm{root}\,P\}$ (`adjoin_singleton_eq_range_aeval`). By `PowerBasis.adjoin_gen_eq_top` applied to the power basis of D7, this subalgebra is $\top$.

---

## D9. `New.aeval_root_finAdele_eq_zero_iff`

**Statement.** For monic $P$ and $q\in\mathbb A_f(E)[X]$: $q(\mathrm{root}\,P)=0$ if and only if $P'$ divides $q$. Here $P'$ is $P$ mapped to $\mathbb A_f(E)[X]$ coefficientwise.

**Proof.** Let $B$ be the power basis of D7. Using `B.adjoin_gen_eq_top`, build the structure `IsAdjoinRootMonic` for the minimal polynomial $m$ of $B.\mathrm{gen}$ over $\mathbb A_f(E)$.

1. By D6 applied to $q=P$, and since $[P]=0$, $B.\mathrm{gen}$ is a root of $P'$.
2. Hence $P'=m$. Both are monic. Moreover $m$ divides $P'$, because $P'$ evaluates to $0$ (`A.mem_ker_map`). Also $\deg P'=\deg P=\dim B$, using `powerBasis'_dim` and `Monic.natDegree_map`. Finally $\deg m=\dim B$ by `PowerBasis.natDegree_minpoly`. So $\deg P'\le\deg m$ and `eq_of_monic_of_dvd_of_natDegree_le` gives $P'=m$.
3. Rewrite with this equality. The claim becomes: $m$ divides $q$ iff $q(B.\mathrm{gen})=0$. This is `A.mem_ker_map`.

---

## D10. `New.aeval_root_finAdele_map_conj_comp`

**Statement.** Assume $E$ and $\mathrm{AdjoinRoot}\,P$ are both CM fields. Let $c\in E[X]$ (implicit) satisfy $[c]=\overline{\mathrm{root}\,P}$ in $\mathrm{AdjoinRoot}\,P$. Let $q\in\mathbb A_f(E)[X]$. Let $c'$ be $c$ mapped coefficientwise to $\mathbb A_f(E)$, and let $q^{\mathrm{conj}}$ be $q$ with the star applied to each coefficient. Then
$$\big(q^{\mathrm{conj}}\circ c'\big)(\mathrm{root}\,P)=\overline{q(\mathrm{root}\,P)}\quad\text{in }\mathbb A_f(\mathrm{AdjoinRoot}\,P).$$

**Proof.**

1. $c'(\mathrm{root}\,P)=\overline{\mathrm{root}\,P}$ in the finite adeles. This uses D6, then the hypothesis on $c$, then `New.star_algebraMap_finAdele`.
2. The structure map $\mathbb A_f(E)\to\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ equals `adeleMap` of the canonical map $E\to\mathrm{AdjoinRoot}\,P$ (`New.algebraMap_eq_finAdeleIncl`).
3. Induct on $q$ with `Polynomial.induction_on'`.
   - Sums: the claim is additive in $q$, so it is immediate from the two hypotheses.
   - Monomials $aX^n$: simplify using step 1, step 2, `New.adeleMap_star` (adeleMap commutes with star between CM fields), and the identification of star with the conjugation ring endomorphism.

---

## D11. `New.IsFinAdelePresentation` (structure, a proposition)

**Parameters.**

- $P\in E[X]$ (explicit);
- an instance that $P$ is irreducible;
- an instance that $\mathrm{AdjoinRoot}\,P$ is a CM field;
- $\varepsilon:\mathbb A_f(E)[X]\to\mathbb A_f(\mathrm{AdjoinRoot}\,P)$ (explicit), an $\mathbb A_f(E)$-algebra homomorphism.

As in the ambient variables, $E$ is a CM number field.

**Fields, in order.**

1. `surjective`: $\varepsilon$ is surjective.
2. `eq_zero_iff`: for every $q\in\mathbb A_f(E)[X]$, $\varepsilon(q)=0$ iff $P'\mid q$, where $P'$ is $P$ mapped coefficientwise to $\mathbb A_f(E)$.
3. `apply_map`: for every $q\in E[X]$, $\varepsilon(q')=[q]$, where $q'$ is $q$ mapped coefficientwise to $\mathbb A_f(E)$, and $[q]\in\mathrm{AdjoinRoot}\,P$ is viewed in the finite adeles.
4. `apply_map_conj_comp`: for every $c\in E[X]$ (implicit) with $[c]=\overline{\mathrm{root}\,P}$, and every $q\in\mathbb A_f(E)[X]$, $\varepsilon\big(q^{\mathrm{conj}}\circ c'\big)=\overline{\varepsilon(q)}$.

---

## D12. `New.adjoinRoot_cm_presentation`

**Statement.** Let $E$ be a CM field. Let $P$ be monic (explicit hypothesis). Let $\nu\in\mathbb Q$ (implicit) satisfy $(H_\nu)$. Then there exists a CM-field structure on $\mathrm{AdjoinRoot}\,P$ such that, with it:

- $\mathrm{root}\,P\cdot\overline{\mathrm{root}\,P}=\nu$, and
- `IsFinAdelePresentation` holds for $P$ and the evaluation map at $\mathrm{root}\,P$, $\mathbb A_f(E)[X]\to\mathbb A_f(\mathrm{AdjoinRoot}\,P)$.

**Proof.** The CM structure is given by D4 applied to $(H_\nu)$. The equation $\mathrm{root}\,P\cdot\overline{\mathrm{root}\,P}=\nu$ is D5. The fields of the presentation are supplied as follows:

- `surjective`: D8;
- `eq_zero_iff`: D9;
- `apply_map`: D6;
- `apply_map_conj_comp`: D10.
