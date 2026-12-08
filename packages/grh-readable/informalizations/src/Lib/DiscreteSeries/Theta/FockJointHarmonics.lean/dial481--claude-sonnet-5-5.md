---
module: "src/Lib/DiscreteSeries/Theta/FockJointHarmonics.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a2693f4e31dfcdfcfc744dfaab7bd042e112382e15f5ae2ca099c2b8cf8e35b6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 23, "verified": 3, "wrong": 3}
---

# Account of the module `JointHarmonicUnique`

## Setting

The whole module lies in a noncomputable section, in a section named `JointHarmonicUnique`, inside the namespace `New`. Below, $\operatorname{card}$ means the cardinality of a finite type.

**Ambient variables.**
- $R$, $C$, $\iota$ are types in `Type` (not an arbitrary universe).
- $R$ and $C$ are finite. Finiteness of $\iota$ is assumed only in the declarations that say so.
- Late in the module a `variable` line adds decidable equality on $R$ and $C$ and finiteness of $\iota$. This governs D26–D29. D9–D13 and D15–D16 carry the same assumptions explicitly.
- $\varepsilon:R\to\mathbb Z^\times$ and $\varepsilon':C\to\mathbb Z^\times$ are sign functions.
- $l:R\to\mathbb Z$ and $l':C\to\mathbb Z$ are parameters (`HCParam`), implicit.
- $T$ is a dual pair (`FockDualPair`) for $\varepsilon,\varepsilon'$ with index type $\iota$, implicit. Unless stated otherwise, $l,l',T$ are these implicit variables.

**Notation used in this account.**
- $\sigma$ is the global sign of $T$. $\gamma$ and $\gamma'$ are its row and column shifts.
- $\mathrm{vs}(r,c)=\sigma\varepsilon_r\varepsilon'_c$ is `varSign`.
- For $T^{\mathrm{sw}}$ (the swapped pair), $\mathrm{vs}^{\mathrm{sw}}(c,r)=-\sigma\varepsilon'_c\varepsilon_r$.
- $X_{(r,c)}$ and $\partial_{(r,c)}$ denote the variable and partial derivative indexed by $T.\mathrm{varEquiv}(r,c)$ in $\mathbb C[X_i:i\in\iota]$.
- $\mathrm{pol}(P;a,b,s)=\sum_{c:\ \mathrm{vs}(b,c)=s}X_{(a,c)}\,\partial_{(b,c)}P$ is `polarisation`. The corresponding sum for $T^{\mathrm{sw}}$ is $\mathrm{pol}^{\mathrm{sw}}$.
- $\mathrm{cp}(l,r)=l_r-2\gamma+\operatorname{card}C$ is `centredParam`. For the swapped pair, $\mathrm{cp}^{\mathrm{sw}}(l',c)=l'_c-2\gamma'+\operatorname{card}R$.
- $\mathrm{rel}(l,r)$ is `relWeight`, namely $\mathrm{lowestKType}(l)_r-\mathrm{vacuumWeight}(\varepsilon_r)$.
- "Matched pair $(r,c)$" is `IsMatchedPair`. It means $\mathrm{cp}(l,r)=-\mathrm{cp}^{\mathrm{sw}}(l',c)$ and $|\operatorname{card}R-\operatorname{card}C|<\mathrm{vs}(r,c)\,\mathrm{cp}(l,r)$.
- The structure `IsMatch` has four fields:
  - `hasGap_row`: $l$ has gap $500(n+n')^3$.
  - `hasGap_column`: $l'$ has gap $500(n'+n)^3$.
  - `left`: each row $r$ is matched, or $|\mathrm{cp}(l,r)|<n-n'$.
  - `right`: each column $c$ is matched, or $|\mathrm{cp}^{\mathrm{sw}}(l',c)|<n'-n$.

  Here $n=\operatorname{card}R$ and $n'=\operatorname{card}C$.
- $\langle\cdot,\cdot\rangle$ is the Fischer inner product (scoped instances from `Fischer`). It satisfies $\langle X_bP,Q\rangle=\langle P,\partial_bQ\rangle$ and $\langle P,X_bQ\rangle=\langle\partial_bP,Q\rangle$ (`New.Fischer.inner_X_mul`).
- The complex order is in force, so $0\le z$ for complex $z$ makes sense.

**Opened namespaces** (from D2 on): `MvPolynomial`, `Finset`, `InnerProductSpace`, `ComplexOrder`, `Fischer`, `Fock`, `Int`, `Units`, `DiscreteSeries`, `FockDualPair`.

**Attributes.** D1 and D2 are tagged as local `grind` lemmas. This has no mathematical content.

---

## D1. `New.DiscreteSeries.int_unit_val_eq_one_or_neg_one`

**Statement.** For every unit $x\in\mathbb Z^\times$, the integer underlying $x$ equals $1$ or $-1$.

**Proof.** A unit of $\mathbb Z$ is a unit element, and by `Int.isUnit_iff` such an element is $\pm1$.

---

## D2. `New.HCParam.HasGap.two_mul_relWeight`

**Statement.** Let $h\in\mathbb N$ be implicit, let $r\in R$ be explicit, and let `hg` say that $l$ has gap $h$. Then
$$2\,\mathrm{rel}(l,r)=l_r+\sum_{j\in R}\varepsilon_r\varepsilon_j\operatorname{sign}(l_j-l_r)-\Bigl(2\gamma-\bigl(\operatorname{card}C-\textstyle\sum_{c\in C}\mathrm{vs}(r,c)\bigr)\Bigr).$$

**Proof.** Two identities are proved first.

1. *Rows.* $\mathrm{twoRho}(l,\ne_\varepsilon)_r-\mathrm{twoRho}(l,=_\varepsilon)_r=\sum_j\varepsilon_r\varepsilon_j\operatorname{sign}(l_j-l_r)$.
   - Unfold `twoRho` as differences of cardinalities of filtered sets.
   - Write each cardinality as a sum of indicators and combine termwise.
   - Each term is a finite case check on whether $\varepsilon_j=\varepsilon_r$ and on the sign of $l_j-l_r$.
2. *Columns.* $2\cdot\#\{c:\sigma\varepsilon_r\varepsilon'_c\ne1\}=\operatorname{card}C-\sum_c\mathrm{vs}(r,c)$.
   - Expand as sums over $c$.
   - Each $\sigma\varepsilon_r\varepsilon'_c$ is $\pm1$, and the termwise identity is checked in both cases.

Then unfold `relWeight` and `vacuumWeight` (the latter is $\gamma-\#\{c:\sigma\varepsilon_r\varepsilon'_c\ne1\}$). Rewrite $2\,\mathrm{lowestKType}(l)_r$ by `New.two_mul_lowestKType` as $l_r+\mathrm{twoRho}(\ne)-\mathrm{twoRho}(=)$. Substitute the two identities and close by ring arithmetic.

---

## D3. `New.IsMatch.hasLargeGap`

**Statement.** Assume $\iota$ is finite, $T,l,l'$ satisfy `IsMatch`, and $A\in\mathbb N$ with $A\le\operatorname{card}\iota$. Then $l$ has gap $500(\operatorname{card}R)^3+A$ (`HasLargeGap A`).

**Proof.**
1. $\operatorname{card}\iota=nn'$, via the bijection $T.\mathrm{varEquiv}$ with $R\times C$.
2. $nn'\le nn'^2$.
3. So $500n^3+A\le500n^3+nn'^2\le500(n+n')^3$, the last by expanding.
4. Apply monotonicity of the gap (`HasGap.mono`) to the row gap $500(n+n')^3$ from the match.

---

## D4. `New.IsMatch.col_eq_of_isMatchedPair`

**Statement.** Assume `IsMatch`, $r\in R$ and $c,d\in C$, with $(r,c)$ and $(r,d)$ both matched pairs. Then $c=d$.

**Proof.** Both matchings give $-\mathrm{cp}^{\mathrm{sw}}(l',c)=\mathrm{cp}(l,r)=-\mathrm{cp}^{\mathrm{sw}}(l',d)$. Hence $l'_c=l'_d$. Then $c=d$ since $l'$ is injective, which follows from the column gap field.

---

## D5. `New.IsMatch.row_eq_of_isMatchedPair`

**Statement.** Assume `IsMatch`, $a,r\in R$ and $c\in C$, with $(a,c)$ and $(r,c)$ both matched pairs. Then $a=r$.

**Proof.** Both give $\mathrm{cp}(l,a)=-\mathrm{cp}^{\mathrm{sw}}(l',c)=\mathrm{cp}(l,r)$. Hence $l_a=l_r$, and $a=r$ by injectivity of $l$ (row gap field).

---

## D6. `New.IsMatch.sum_cols_le_sum_rows`

**Statement.** Assume `IsMatch`, and let $F:R\to\mathbb Z$ and $G:C\to\mathbb Z$. Assume:
- (matched) $G_c\le F_r$ whenever $(r,c)$ is a matched pair;
- (rows) $0\le F_r$ whenever $|\mathrm{cp}(l,r)|<n-n'$;
- (cols) $G_c\le0$ whenever $|\mathrm{cp}^{\mathrm{sw}}(l',c)|<n'-n$.

Then $\sum_{c}G_c\le\sum_rF_r$.

**Proof.** Let $m(r,c)$ be the indicator of a matched pair. The chain is
$$\sum_cG_c\ \le\ \sum_c\sum_r m(r,c)F_r\ =\ \sum_r\sum_c m(r,c)F_r\ \le\ \sum_rF_r.$$

- *First step, for each $c$.* By the column field of `IsMatch`, either $c$ is matched or it is free.
  - If $c$ is matched to $r$, then $r$ is the only such row by D5. The inner sum is $F_r\ge G_c$ by (matched).
  - If $c$ is free, no row is matched with $c$, since the matching inequality contradicts the freeness bound. The inner sum is $0\ge G_c$ by (cols).
- *Middle step.* Interchange the finite sums.
- *Last step, for each $r$.* By the row field, either $r$ is matched or it is free.
  - If $r$ is matched to $c$, then $c$ is unique by D4. The inner sum is exactly $F_r$.
  - If $r$ is free, no column is matched with $r$. The inner sum is $0\le F_r$ by (rows).

---

## D7. `New.IsMatch.relWeight_eq_neg`

**Statement.** Assume `IsMatch` and that $(r,c)$ is a matched pair. Then $\mathrm{rel}(l,r)=-\mathrm{rel}^{\mathrm{sw}}(l',c)$, where $\mathrm{rel}^{\mathrm{sw}}$ is `relWeight` for $T^{\mathrm{sw}}$.

**Proof.** Define
- $F_j=\mathrm{vs}^{\mathrm{sw}}(c,j)-\varepsilon_r\varepsilon_j\operatorname{sign}(l_j-l_r)$ for $j\in R$;
- $G_d=\varepsilon'_c\varepsilon'_d\operatorname{sign}(l'_d-l'_c)-\mathrm{vs}(r,d)$ for $d\in C$.

Unfolding the sign definition and the matching conditions gives three facts:
- $G_d=F_j$ whenever $(j,d)$ is matched;
- $F_j=0$ for free rows;
- $G_d=0$ for free columns.

Apply D6 to $(F,G)$ and to $(-F,-G)$. This gives $\sum_dG_d=\sum_jF_j$. Distribute the sums.

The matched pair gives $l_r-2\gamma+n'=-(l'_c-2\gamma'+n)$. Combine D2 for $(T,r)$, with the row gap, and D2 for $(T^{\mathrm{sw}},c)$, with the column gap. Conclude by linear arithmetic.

---

## D8. `New.IsMatch.sign_mul_relWeight_nonneg`

**Statement.** Assume `IsMatch`, $r\in R$ and $s\in\mathbb Z^\times$, with $\operatorname{card}C-\operatorname{card}R<s\,\mathrm{cp}(l,r)$. Then $0\le s\,\mathrm{rel}(l,r)$.

**Proof.**
1. *Preliminaries.* $l$ is injective and each $l_j+n-1$ is even. For $\varepsilon_i\ne\varepsilon_j$ we have $2n\le|l_i-l_j|$, by weakening the row gap to $n$.
2. *The set $S$.* Put $v_j=\lfloor(s\,\mathrm{cp}(l,j)+n-n')/2\rfloor$ and let $S$ be the integer interval $[0,v_r]$. The map $v$ is injective on $R$, by injectivity of $l$ and parity. Hence $\#\{j:v_j\in S\}\le\#S$.
3. *Test functions.*
   - $F_j=s\,\varepsilon_r\varepsilon_j\operatorname{sign}(l_j-l_r)+(2\text{ if }v_j\in S,\text{ else }0)-1$.
   - $G_c=s\,\mathrm{vs}(r,c)-1$.
4. *Hypotheses of D6.*
   - (matched) holds by arithmetic from the matching inequality.
   - (rows) holds from the gap bound.
   - (cols) $G_c\le0$ holds because $s\,\mathrm{vs}=\pm1$.
5. *Apply D6.* After simplification,
$$s\sum_c\mathrm{vs}(r,c)\le s\sum_j\varepsilon_r\varepsilon_j\operatorname{sign}(l_j-l_r)+2\#\{j:v_j\in S\}-n+n'.$$
6. *Conclude.* Use D2, multiplied by $s$, together with the cardinality bound and $\#S=v_r+1$. This yields $-1\le2\,s\,\mathrm{rel}(l,r)$. Since $s\,\mathrm{rel}(l,r)$ is an integer, it is nonnegative.

---

## D9. `New.DiscreteSeries.polarisation_one_eq_of_lt`

**Statement.** Assume decidable equality on $R$ and $C$. Let $P\in\mathbb C[X_\iota]$ be killed by all compact raising operators of $T.\mathrm{oscRows}$ for $l$ (that is, $E_{ab}P=0$ whenever $\varepsilon_a=\varepsilon_b$ and $l_b<l_a$). Let $a,b\in R$ with $\varepsilon_a=\varepsilon_b$ and $l_b<l_a$. Then $\mathrm{pol}(P;a,b,1)=\mathrm{pol}(P;b,a,-1)$.

**Proof.** Since $l_b<l_a$, $a\ne b$. By `New.Fischer.oscRows_E_eq_polarisation_sub`, $E_{ab}P=\mathrm{pol}(P;a,b,1)-\mathrm{pol}(P;b,a,-1)$, because the correction term is present only for $a=b$. The left side is $0$ by hypothesis.

---

## D10. `New.DiscreteSeries.inner_polarisation_eq_zero`

**Statement.** Assume decidable equality on $R$ and $C$. Let $l$ be injective. Let $P$ be killed by the compact raising operators of $T.\mathrm{oscRows}$ for $l$. Assume $P$ is Laplace-harmonic for $T^{\mathrm{sw}}$. Let $s\in\mathbb Z^\times$ and $a,b\in R$ with $\varepsilon_a=\varepsilon_b$. Then
$$\langle\mathrm{pol}(P;b,a,-s),\ \mathrm{pol}(P;a,b,s)\rangle=0.$$

**Proof.**

*Notation.*
- $u_a(c,d)=\partial_{(a,c)}\partial_{(a,d)}P$, which is symmetric in $c,d$ by `New.pderiv_comm`.
- $N_s(a,b)=\sum_{d:\mathrm{vs}(a,d)=-s}\ \sum_{c:\mathrm{vs}(a,c)=s}\langle u_a(c,d),u_b(c,d)\rangle$.
- $N_{-s}=N_s$, by swapping the two sums and using symmetry of $u$.

*Step 1.* For $\varepsilon_a=\varepsilon_b$ the inner product equals $N_s(a,b)$.
- Expand both polarisations and use `inner_X_mul`.
- The variables $(a,c)$ and $(b,d)$ are distinct, because their signs differ and $\mathrm{varEquiv}$ is injective. So $\partial_{(b,d)}X_{(a,c)}=0$ in the product rule.

*Step 2.* $N_1(a,b)\ge0$ for $\varepsilon_b=\varepsilon_a$. Use trichotomy of $l_b$ against $l_a$.
- If $l_b<l_a$, D9 identifies the two polarisations, so $N_1$ is a self inner product.
- If $l_b=l_a$, then $b=a$ by injectivity, and $N_1(a,a)$ is a sum of self inner products.
- If $l_b>l_a$, use $N_{-1}=N_1$ together with D9 for the pair $(b,a)$.

*Step 3.* $\sum_{b:\varepsilon_b=\varepsilon_a}N_1(a,b)=0$.
- Reduce to fixed columns $c,d$ with $\mathrm{vs}(\cdot,c)=1$ and $\mathrm{vs}(\cdot,d)=-1$ on rows of sign $\varepsilon_a$. Necessarily $\varepsilon'_c\ne\varepsilon'_d$.
- For the swapped pair, the Laplacian at $(c,d)$ is a sum over rows $b$. The index set of this sum is exactly $\{b:\varepsilon_b=\varepsilon_a\}$, and it gives $\mathrm{fockLaplacian}^{\mathrm{sw}}(c,d)P=-\sum_bu_b(c,d)$.
- This vanishes by the Laplace-harmonicity hypothesis. Hence each inner sum is $0$.

*Step 4.* A vanishing sum of nonnegative terms has all terms zero. So $N_1(a,b)=0$ for $\varepsilon_b=\varepsilon_a$. By $N_{-1}=N_1$ and Step 1, the claim holds for both signs.

---

## D11. `New.DiscreteSeries.polarisation_eq_zero_of_isCompactPrimitive`

**Statement.** Assume decidable equality on $R$ and $C$. Let $l$ be injective, let $P$ be killed by the compact raising operators for $l$, and assume $P$ is Laplace-harmonic for $T^{\mathrm{sw}}$. Let $s\in\mathbb Z^\times$ and $a,b\in R$ with $\varepsilon_a=\varepsilon_b$ and $s\,l_b<s\,l_a$. Then $\mathrm{pol}(P;a,b,s)=0$.

**Proof.**
- First, $\mathrm{pol}(P;b,a,-s)=\mathrm{pol}(P;a,b,s)$. For $s=1$ this is D9. For $s=-1$ it is D9 with $a,b$ exchanged.
- By D10, $\langle v,v\rangle=0$ for $v=\mathrm{pol}(P;a,b,s)$. Hence $v=0$.

---

## D12. `New.DiscreteSeries.polarisation_self_eq_smul_of_isCompactPrimitive`

**Statement.** Assume decidable equality on $R$ and $C$, and $\iota$ finite. Let $l$ be injective. Let $P$ be killed by the compact raising operators for $l$, and be Laplace-harmonic for $T^{\mathrm{sw}}$. Let $s\in\mathbb Z^\times$ and $a\in R$. Assume $E_{aa}P=\mathrm{lowestKType}(l)_a\cdot P$ and $0\le s\,\mathrm{rel}(l,a)$. Put $k=s\,\mathrm{rel}(l,a)$. Then:
- $\mathrm{pol}(P;a,a,s)=k\,P$, and
- $\partial_{(a,c)}P=0$ for every $c$ with $\mathrm{vs}(a,c)=-s$.

**Proof.**
1. *Diagonal identity.* $\mathrm{pol}(P;a,a,s)=\mathrm{pol}(P;a,a,-s)+kP$. This follows from `oscRows_E_eq_polarisation_sub` at $a=b$, which expresses $E_{aa}P$ as $\mathrm{pol}(1)-\mathrm{pol}(-1)+\mathrm{vacuumWeight}\cdot P$, together with the weight hypothesis. Treat $s=\pm1$ separately.
2. *Positivity.* By `inner_X_mul`, $\langle\mathrm{pol}(P;a,a,-s),P\rangle=\sum_{c:\mathrm{vs}(a,c)=-s}\langle\partial_{(a,c)}P,\partial_{(a,c)}P\rangle\ge0$. Hence $k\langle\mathrm{pol}(-s),P\rangle\ge0$.
3. *Orthogonality.* D10 with $b=a$ gives $\langle\mathrm{pol}(-s),\mathrm{pol}(s)\rangle=0$. By step 1 this equals $\langle\mathrm{pol}(-s),\mathrm{pol}(-s)\rangle+k\langle\mathrm{pol}(-s),P\rangle=0$.
4. Both summands are nonnegative, so $\mathrm{pol}(P;a,a,-s)=0$. Then $\mathrm{pol}(P;a,a,s)=kP$.
5. With $\mathrm{pol}(-s)=0$, step 2 gives a sum of self inner products equal to $0$. So each $\partial_{(a,c)}P$ with $\mathrm{vs}(a,c)=-s$ vanishes.

---

## D13. `New.DiscreteSeries.polarisation_eq_of_isCompactPrimitive`

**Statement.** Assume the hypotheses of D12 (decidable equality, $\iota$ finite, $l$ injective, $P$ compact-primitive for $l$, $P$ Laplace-harmonic for $T^{\mathrm{sw}}$). Let $a\in R$ and $s\in\mathbb Z^\times$. Then both of the following hold.
- For every $b$ with $\varepsilon_a=\varepsilon_b$ and $s\,l_b<s\,l_a$, $\mathrm{pol}(P;a,b,s)=0$.
- If $E_{aa}P=\mathrm{lowestKType}(l)_a P$ and $0\le s\,\mathrm{rel}(l,a)$, then $\mathrm{pol}(P;a,a,s)=(s\,\mathrm{rel}(l,a))P$ and $\partial_{(a,c)}P=0$ whenever $\mathrm{vs}(a,c)=-s$.

**Proof.** The pair (D11, D12).

---

## D14. `New.FockDualPair.IsTermwiseHarmonic.isLaplaceHarmonic`

(Finiteness of $R$ is omitted from the hypotheses; only finiteness of $C$ is needed.)

**Statement.** If $\Phi$ is termwise harmonic for $T$, it is Laplace-harmonic for $T$.

**Proof.** Take $a,b$ with $\varepsilon_a\ne\varepsilon_b$. The Laplacian is a sum over columns $c$ with $\mathrm{vs}(a,c)=-1$ of operators `glOp` applied to $\Phi$. For each such $c$:
- $\varepsilon_b=-\varepsilon_a$, so $\mathrm{vs}(b,c)=1$;
- the operator is (raise at $(a,c)$, which is $-\partial_{(a,c)}$) after (lower at $(b,c)$, which is $\partial_{(b,c)}$). It sends $\Phi$ to $-\partial_{(a,c)}\partial_{(b,c)}\Phi$, which is $0$ by termwise harmonicity.

So the sum vanishes.

---

## D15. `New.FockDualPair.IsJointHighest.isPreJointHarmonic`

**Statement.** Assume decidable equality on $R$ and $C$, and $\iota$ finite. Let $\nu:C\to\mathbb Z$ and let $\Phi$ be joint highest for $T,l,l'$ with row weight $\mathrm{lowestKType}(l)$ and column weight $\nu$. Then $\Phi$ is pre-joint-harmonic for $T,l,l'$.

**Proof.** The column $K$-highest condition has two components, the weight condition and compact primitivity of $\Phi$ for the column action; take the second. The five fields of pre-joint-harmonicity are:
- nonvanishing, from the joint-highest hypothesis;
- column compact primitivity, from the extracted component;
- row Laplace harmonicity, from D14 applied to termwise harmonicity for $T$;
- row $K$-highest property, directly from the hypothesis;
- column Laplace harmonicity, from D14 applied to termwise harmonicity for $T^{\mathrm{sw}}$.

---

## D16. `New.FockDualPair.IsPreJointHarmonic.sub_smul`

**Statement.** Assume decidable equality on $R$ and $C$, and $\iota$ finite. Let $P,Q\in\mathbb C[X_\iota]$ and $c\in\mathbb C$. Let $P$ and $Q$ be pre-joint-harmonic for $T,l,l'$, and assume $P\ne cQ$. Then $P-cQ$ is pre-joint-harmonic.

**Proof.** Destructure both hypotheses and check each field for $P-cQ$.
- Nonvanishing is the hypothesis $P\ne cQ$.
- The following conditions are linear in the polynomial, so they pass to $P-cQ$: killing by column compact raising operators, row Laplacians, row compact raising operators and column Laplacians.
- The weight condition $E_{aa}(P-cQ)=\mathrm{lowestKType}(l)_a(P-cQ)$ follows by distributing the scalar and commuting scalars.

---

## D17. `New.FockDualPair.matchingPoint` (noncomputable def)

**Parameters.** All explicit: $T$ a dual pair for $\varepsilon,\varepsilon'$ on $\iota$; $l:\mathrm{HCParam}\ \varepsilon$; $l':\mathrm{HCParam}\ \varepsilon'$; $i\in\iota$. Finiteness of $R$ and $C$ is in force. The value lies in $\mathbb C$.

**Definition.** Let $(r,c)=T.\mathrm{varEquiv}^{-1}(i)$. Then $\mathrm{matchingPoint}(T,l,l',i)=1$ if $(r,c)$ is a matched pair, and $0$ otherwise. It is the indicator of matched positions, regarded as a point $\iota\to\mathbb C$.

---

## D18. `New.FockDualPair.matchingPoint_ne_zero_iff`

**Statement.** For $r\in R$ and $c\in C$ (implicit $T,l,l'$): the matching point at $T.\mathrm{varEquiv}(r,c)$ is nonzero iff $(r,c)$ is a matched pair.

**Proof.** Unfold the definition and use $\mathrm{varEquiv}^{-1}\circ\mathrm{varEquiv}=\mathrm{id}$. A conditional $1$-or-$0$ is nonzero iff its condition holds, since $1\ne0$.

---

## D19. `New.DiscreteSeries.IsEigenDirection` (inductive proposition)

**Parameters.** All explicit: $F\in\mathbb C[X_\iota]$, $x:\iota\to\mathbb C$, $i\in\iota$. The result is a `Prop`.

**Constructor** `intro`, with arguments in order:
- a type $\kappa$ in `Type`;
- a finite subset $S\subseteq\kappa$;
- two maps $a,b:\kappa\to\iota$;
- an element $j\in\kappa$;
- a scalar $\mu\in\mathbb C$;
- `mem`: $j\in S$;
- `direction_eq`: $b_j=i$;
- `ne_zero_iff`: for every $k\in\kappa$, $x(a_k)\ne0\iff k=j$;
- `eigen`: $\sum_{k\in S}X_{a_k}\,\partial_{b_k}F=\mu F$.

So $i$ is an eigen direction of $F$ at $x$ exactly when such data exist.

---

## D20. `New.DiscreteSeries.bind₁_X_add_C_pderiv`

**Statement.** Let $\tau$ be a type in any universe, $x:\tau\to\mathbb C$, $G\in\mathbb C[X_\tau]$ and $i\in\tau$. Let $\mathrm{sh}_x$ be the algebra endomorphism sending $X_j\mapsto X_j+x_j$. Then $\mathrm{sh}_x(\partial_iG)=\partial_i(\mathrm{sh}_xG)$.

**Proof.** Induction on $G$ by the standard principle for multivariate polynomials.
- Constants: both sides are $0$.
- Sums: additivity.
- Multiplication by a variable $X_n$: split into $n=i$ and $n\ne i$, and simplify with the product rule and the induction hypothesis.

---

## D21. `New.DiscreteSeries.coeff_zero_bind₁_X_add_C`

**Statement.** For $x:\tau\to\mathbb C$ and $G\in\mathbb C[X_\tau]$, the coefficient of the zero monomial in $\mathrm{sh}_xG$ equals $\mathrm{eval}_x(G)$.

**Proof.** Rewrite the coefficient at $0$ as the constant coefficient. Induct on $G$: constants, sums, and multiplication by $X_n$. In the last case the constant coefficient of $\mathrm{sh}_xG\cdot(X_n+x_n)$ is $x_n$ times that of $\mathrm{sh}_xG$, matching evaluation.

---

## D22. `New.DiscreteSeries.exists_not_isEigenDirection`

**Statement.** Let $F\in\mathbb C[X_\iota]$ and $x:\iota\to\mathbb C$, with $F\ne0$ and $\mathrm{eval}_xF=0$. Then there is $i\in\iota$ with $\partial_iF\ne0$ and $i$ not an eigen direction of $F$ at $x$ (D19). No finiteness of $\iota$ is assumed. The proof uses classical logic.

**Proof.**
1. Put $H=\mathrm{sh}_xF$. By D20, $\mathrm{sh}_x$ commutes with every $\partial_i$. Also $\mathrm{sh}_{-x}H=F$, so $H\ne0$.
2. Pick $n$ in the support of $H$ of minimal total degree. By D21 the constant coefficient of $H$ is $\mathrm{eval}_xF=0$, so $n\ne0$. Choose $i$ with $n_i\ne0$ and write $n=t+e_i$.
3. By minimality, $\mathrm{coeff}_m(H)=0$ whenever $\deg m\le\deg t$.
4. $\mathrm{coeff}_t(\partial_iH)=(t_i+1)\mathrm{coeff}_n(H)\ne0$. If $\partial_iF=0$ then $\partial_iH=\mathrm{sh}_x(\partial_iF)=0$, a contradiction. So $\partial_iF\ne0$.
5. Suppose $i$ is an eigen direction with data $\kappa,S,a,b,j,\mu$ and $b_j=i$.
   - For all $u,v$, $\mathrm{coeff}_t(X_u\partial_vH)=0$. This is a coefficient of $\partial_vH$ at $t-e_u+e_v$ (when $t_u>0$), which has degree $\deg t$ and so vanishes by step 3.
   - Only $k=j$ has $x_{a_k}\ne0$. Hence $x_{a_j}\mathrm{coeff}_t(\partial_{b_j}H)=\sum_{k\in S}x_{a_k}\mathrm{coeff}_t(\partial_{b_k}H)$.
   - This sum equals $\mathrm{coeff}_t\bigl(\mathrm{sh}_x\sum_{k\in S}X_{a_k}\partial_{b_k}F\bigr)$. Indeed $\mathrm{sh}_x$ turns $X_{a_k}$ into $X_{a_k}+x_{a_k}$, and the $X_{a_k}$ part contributes $0$ by the first bullet.
   - By the eigen equation this equals $\mathrm{coeff}_t(\mu H)=0$ by step 3.
   - This contradicts $x_{a_j}\ne0$ and $\mathrm{coeff}_t(\partial_iH)\ne0$.

---

## D23. `New.IsMatch.lt_or_exists_isMatchedPair`

**Statement.** Assume `IsMatch`, $r\in R$, $c\in C$ and $s\in\mathbb Z^\times$ with $\mathrm{vs}(r,c)=s$. Then at least one of the following holds.
1. $\operatorname{card}C-\operatorname{card}R<-s\,\mathrm{cp}(l,r)$.
2. $\operatorname{card}C-\operatorname{card}R<s\,\mathrm{cp}(l,r)$ and $(r,c)$ is matched.
3. There is $d\in C$ with $\varepsilon'_d=\varepsilon'_c$, $s\,l'_d<s\,l'_c$ and $(r,d)$ matched.
4. There is $a\in R$ with $\varepsilon_a=\varepsilon_r$, $s\,l_r<s\,l_a$ and $(a,c)$ matched.

**Proof.** Assume (1) fails.
- Then $|\mathrm{cp}(l,r)|\ge n-n'$, so $r$ is not free. By the row field, $r$ is matched to some $d$.
- The matching inequality and failure of (1) force $\mathrm{vs}(r,d)=s$. Cancelling gives $\varepsilon'_d=\varepsilon'_c$, and $|n-n'|<s\,\mathrm{cp}(l,r)$.
- Compare $s\,l'_d$ with $s\,l'_c$.
  - If $s\,l'_d<s\,l'_c$, (3) holds.
  - If they are equal, then $d=c$ by injectivity of $l'$ and $s\ne0$. Since $n'-n\le|n-n'|<s\,\mathrm{cp}(l,r)$, (2) holds.
  - If $s\,l'_d>s\,l'_c$, then from $\mathrm{cp}(l,r)=-\mathrm{cp}^{\mathrm{sw}}(l',d)$ the column $c$ is not free. By the column field, $c$ is matched with some row $a$. The matching relations give $s\,l_r<s\,l_a$ and $\mathrm{vs}(a,c)=s$, hence $\varepsilon_a=\varepsilon_r$. So (4) holds.

---

## D24. `New.IsMatch.isEigenDirection_of_polarisation`

**Statement.** Assume `IsMatch`, $F\in\mathbb C[X_\iota]$, $a,r\in R$, $c\in C$ and $\mu\in\mathbb C$. Assume $(a,c)$ is a matched pair and $\mathrm{pol}(F;a,r,\mathrm{vs}(r,c))=\mu F$. Then $T.\mathrm{varEquiv}(r,c)$ is an eigen direction of $F$ at the matching point.

**Proof.** The matching point is nonzero at $\mathrm{varEquiv}(a,d)$ iff $(a,d)$ is matched (D18), iff $d=c$ (D4). Apply the constructor of D19 with:
- $\kappa=C$;
- $S=\{d:\mathrm{vs}(r,d)=\mathrm{vs}(r,c)\}$;
- $a_d=\mathrm{varEquiv}(a,d)$ and $b_d=\mathrm{varEquiv}(r,d)$;
- $j=c$ and the given $\mu$.

Then `mem` is clear and `direction_eq` is by definition. `ne_zero_iff` is the fact just proved. `eigen` is the definition of the polarisation together with the hypothesis.

---

## D25. `New.IsMatch.isEigenDirection_of_swap_polarisation`

**Statement.** Assume `IsMatch`, $F\in\mathbb C[X_\iota]$, $r\in R$, $c,d\in C$ and $\mu\in\mathbb C$. Assume $(r,d)$ is a matched pair and $\mathrm{pol}^{\mathrm{sw}}(F;d,c,\mathrm{vs}^{\mathrm{sw}}(c,r))=\mu F$. Then $T.\mathrm{varEquiv}(r,c)$ is an eigen direction of $F$ at the matching point.

**Proof.** The matching point at $\mathrm{varEquiv}(a,d)$ is nonzero iff $a=r$ (D18 and D5). Unfolded, the swapped polarisation is $\sum X_{\mathrm{varEquiv}(a,d)}\,\partial_{\mathrm{varEquiv}(a,c)}F$ over rows $a$ with $\mathrm{vs}^{\mathrm{sw}}(c,a)=\mathrm{vs}^{\mathrm{sw}}(c,r)$. Apply D19 with:
- $\kappa=R$;
- $S$ the set of these $a$;
- the maps $a\mapsto\mathrm{varEquiv}(a,d)$ and $a\mapsto\mathrm{varEquiv}(a,c)$;
- $j=r$ and $\mu$.

---

## D26. `New.IsMatch.eval_matchingPoint_ne_zero`

(Decidable equality on $R,C$ and finiteness of $\iota$ are now in force.)

**Statement.** Assume `IsMatch` and that $F$ is pre-joint-harmonic for $T,l,l'$. Then $F$ does not vanish at the matching point.

**Proof.** Suppose $\mathrm{eval}_{x}F=0$ with $x$ the matching point.
1. Destructure the hypothesis on $F$ into the five fields. Rewrite the row Laplace field as Laplace harmonicity for $T^{\mathrm{sw}\,\mathrm{sw}}$, using $T^{\mathrm{sw}\,\mathrm{sw}}=T$ (`swap_swap`).
2. D22 gives $i$ with $\partial_iF\ne0$ that is not an eigen direction. Write $i=\mathrm{varEquiv}(r,c)$ and $s=\mathrm{vs}(r,c)$.
3. *Claim.* For $u\in\mathbb Z^\times$ with $\operatorname{card}C-\operatorname{card}R<u\,\mathrm{cp}(l,r)$:
   - $\mathrm{pol}(F;r,r,u)=(u\,\mathrm{rel}(l,r))F$, and
   - $\partial_{(r,d)}F=0$ whenever $\mathrm{vs}(r,d)=-u$.

   This is D12, using injectivity of $l$, the row raising condition, column Laplace harmonicity, the weight condition at $r$, and D8 for nonnegativity.
4. Apply D23 to $(r,c,s)$. The four cases are as follows.
   1. *Case 1.* The claim with $u=-s$ gives $\partial_{(r,c)}F=0$. This contradicts $\partial_iF\ne0$.
   2. *Case 2.* The claim with $u=s$ gives $\mathrm{pol}(F;r,r,s)=\mu F$ for a scalar $\mu$, and $(r,c)$ is matched. D24 with $a=r$ makes $i$ an eigen direction, a contradiction.
   3. *Case 3.* Here $(r,d)$ is matched, $\varepsilon'_d=\varepsilon'_c$ and $s\,l'_d<s\,l'_c$. Note $\mathrm{vs}^{\mathrm{sw}}(c,r)=-s$. D11 for $T^{\mathrm{sw}}$ applies, with injectivity of $l'$, the column compact-primitivity and harmonicity for $T^{\mathrm{sw}\,\mathrm{sw}}$. It gives $\mathrm{pol}^{\mathrm{sw}}(F;d,c,-s)=0=0\cdot F$. D25 makes $i$ an eigen direction, a contradiction.
   4. *Case 4.* Here $(a,c)$ is matched, $\varepsilon_a=\varepsilon_r$ and $s\,l_r<s\,l_a$. D11 with injectivity of $l$, the row raising condition and column Laplace harmonicity gives $\mathrm{pol}(F;a,r,s)=0=0\cdot F$. D24 makes $i$ an eigen direction, a contradiction.

---

## D27. `New.IsMatch.unique`

**Statement.** Assume `IsMatch`. If $P$ and $Q$ are both pre-joint-harmonic for $T,l,l'$, then $P=cQ$ for some $c\in\mathbb C$.

**Proof.** Let $x$ be the matching point and $c=\mathrm{eval}_xP/\mathrm{eval}_xQ$. This is defined since $\mathrm{eval}_xQ\ne0$ by D26. Then $\mathrm{eval}_x(P-cQ)=0$. If $P\ne cQ$, D16 shows $P-cQ$ is pre-joint-harmonic, so D26 gives $\mathrm{eval}_x(P-cQ)\ne0$, a contradiction.

---

## D28. `New.IsJointHarmonic.exists_eq_smul_of_row_weight`

**Statement.** Let $\Phi$ be a joint harmonic for $T,l,l'$. Let $P\in\mathbb C[X_\iota]$ satisfy:
- $P$ is termwise harmonic for $T$;
- $P$ is termwise harmonic for $T^{\mathrm{sw}}$;
- $P$ is $K$-highest for the row action with $l$ and weight $\mathrm{lowestKType}(l)$;
- $P$ is killed by the compact raising operators of the column action $T^{\mathrm{sw}}.\mathrm{oscRows}$ for $l'$.

Then $P=c\Phi$ for some $c\in\mathbb C$.

**Proof.**
- If $P=0$, take $c=0$.
- Otherwise build the pre-joint-harmonic structure for $P$.
  - Nonvanishing is the case assumption.
  - Column compact primitivity is the last hypothesis.
  - Row $K$-highestness is the third hypothesis.
  - Both Laplace conditions come from D14 applied to the two termwise harmonicity hypotheses.
- $\Phi$ is pre-joint-harmonic by D15, applied to its joint-highest field.
- The match, obtained from the structure `IsJointHarmonic` by its parent `IsMatch`, together with D27, gives the scalar.

---

## D29. `New.IsJointHarmonic.exists_eq_smul_of_column_weight`

**Statement.** Let $\Phi$ be a joint harmonic for $T,l,l'$. Let $P$ satisfy:
- $P$ is termwise harmonic for $T$;
- $P$ is termwise harmonic for $T^{\mathrm{sw}}$;
- $P$ is killed by the compact raising operators of $T.\mathrm{oscRows}$ for $l$;
- $P$ is $K$-highest for the column action $T^{\mathrm{sw}}.\mathrm{oscRows}$ with $l'$ and weight $\mathrm{lowestKType}(l')$.

Then $P=c\Phi$ for some $c\in\mathbb C$.

**Proof.** By `New.IsJointHarmonic.swap`, $\Phi$ is a joint harmonic for $T^{\mathrm{sw}},l',l$. Apply D28 to it. The two harmonicity hypotheses are exchanged. The column-weight and row-primitivity hypotheses become the row-weight and column-primitivity hypotheses of D28. The identity $T^{\mathrm{sw}\,\mathrm{sw}}=T$ is used to rewrite the row action back.
