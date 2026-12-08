---
module: "src/Lib/DiscreteSeries/Theta/BlockRule.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0f98e2443b87364cc590cd8d2ee3a98b5934625c1710bded013f75af9efa9be5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 5, "verified": 24, "wrong": 0}
---

# Setting

The module lives in `namespace New` inside a `noncomputable section`, with `Fintype` and `Finset` opened. There are no module-wide ambient variables until the section `BlockRule` (before D13), which declares:

- types $n, n'$ in `Type`, with `Fintype n` and `Fintype n'`;
- sign functions $s : n \to \mathbb{Z}^\times$ and $t : n' \to \mathbb{Z}^\times$;
- integers $\gamma,\gamma'$, all implicit;
- parameters $l : \mathrm{HCParam}\ s$ and $l' : \mathrm{HCParam}\ t$, so $l : n\to\mathbb Z$ and $l' : n'\to\mathbb Z$, implicit.

`card` means `Fintype.card`. In `HasGap h` the gap is a natural number. For integer-valued comparisons, naturals are cast to $\mathbb Z$. For units $u,v\in\mathbb Z^\times=\{\pm1\}$, the expression $(u v)\cdot y$ means the product of the unit, cast to $\mathbb Z$, with $y$.

All finite types $R, C, n, n', \iota$ occurring below lie in `Type`, not in an arbitrary universe.

---

## D1. `New.doubledBlock`

Definition. For $d : \mathbb N$ (explicit), `doubledBlock d` is the finset of integers
$$\{\, d-1-2b : b\in\{0,\dots,d-1\}\,\} = \{d-1, d-3,\dots,-(d-1)\}\subset\mathbb Z,$$
that is, the image of `range d` under $b\mapsto (d:\mathbb Z)-1-2b$.

## D2. `New.centredBlock`

Definition. For $e:\mathbb Z$ and $d:\mathbb N$ (both explicit), `centredBlock e d` is the image of `doubledBlock d` under $x\mapsto 2e+x$. It is the finset $\{2e+d-1-2b : 0\le b<d\}$.

## D3. `New.shiftedEntry`

Definition. Parameters: $\iota$ in `Type` (implicit); $\gamma:\mathbb Z$, $m:\mathbb N$, $l:\iota\to\mathbb Z$, $i:\iota$ (explicit). Its value is
$$\mathrm{shiftedEntry}\ \gamma\ m\ l\ i = l(i)-2\gamma+m\in\mathbb Z.$$

## D4. `New.IsBlockRule`

Structure, valued in `Prop`. Parameters: implicit $n,n'$ in `Type` with `Fintype` instances, implicit $s:n\to\mathbb Z^\times$ and $t:n'\to\mathbb Z^\times$. Explicit: $\gamma,\gamma':\mathbb Z$, $l:\mathrm{HCParam}\ s$, $l':\mathrm{HCParam}\ t$.

Write $N=500\,(\mathrm{card}\,n+\mathrm{card}\,n')^3$. The fields, in order, are:

1. `hasGap_left`: $l$ has gap $N$ (`l.HasGap N`).
2. `hasGap_right`: $l'$ has gap $N$.
3. `entries_of_le`: if $\mathrm{card}\,n\le\mathrm{card}\,n'$, then
 $$\{\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ (r)\}_{r\in n'} = \{\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ (c)\}_{c\in n}\ \cup\ \mathrm{doubledBlock}(\mathrm{card}\,n'-\mathrm{card}\,n),$$
 as images of the universal finsets. The natural subtraction is used here.
4. `entries_of_ge`: if $\mathrm{card}\,n'\le\mathrm{card}\,n$, then
 $$\{\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ (c)\}_{c} = \{\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ (r)\}_{r}\ \cup\ \mathrm{doubledBlock}(\mathrm{card}\,n-\mathrm{card}\,n').$$
5. `sign_of_pos`: for all $c:n$, $r:n'$, if $\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c=\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r$ and this common value is $>0$, then $s(c)=t(r)$.
6. `sign_of_neg`: same hypothesis, but with the common value $<0$; the conclusion is $s(c)=-t(r)$.

## D5. `New.mem_doubledBlock`

Theorem. For implicit $d:\mathbb N$ and $x:\mathbb Z$:
$$x\in\mathrm{doubledBlock}\ d\iff |x|<d\ \wedge\ \mathrm{Even}(x+d-1).$$
Proof. Unfold the definition. The forward direction takes $x=d-1-2b$ with $b<d$ and checks both conditions by integer arithmetic. The backward direction uses the witness $b=\big((d-1-x)/2\big).\mathrm{toNat}$, again checked by arithmetic.

## D6. `New.mem_centredBlock`

Theorem. For implicit $e,y:\mathbb Z$ and $d:\mathbb N$:
$$y\in\mathrm{centredBlock}\ e\ d\iff \exists b:\mathbb N,\ b<d\ \wedge\ y=2e+d-1-2b.$$
Proof. Unfold both definitions and use `image_image`. Then match the witnesses $b$ and conclude by arithmetic.

## D7. `New.card_doubledBlock`

Theorem. For $d:\mathbb N$, $\#\mathrm{doubledBlock}\ d=d$.
Proof. The map $b\mapsto d-1-2b$ is injective, so the image has the cardinality of `range d`, which is $d$.

## D8. `New.card_centredBlock`

Theorem. For $e:\mathbb Z$ and $d:\mathbb N$, $\#\mathrm{centredBlock}\ e\ d=d$.
Proof. Translation by $2e$ is injective, so the cardinality equals that of `doubledBlock d`. Then apply D7.

## D9. `New.image_neg_centredBlock`

Theorem. For $e:\mathbb Z$ and $d:\mathbb N$ (explicit), the image of `centredBlock e d` under negation equals `centredBlock (-e) d`.
Proof. By extensionality using D6. In the forward direction, the element $-(2e+d-1-2b)$ is written with the index $d-1-b$. In the backward direction, the element $y=-2e+d-1-2b$ is the negative of the element of `centredBlock e d` with index $d-1-b$. All index and equation checks are arithmetic.

## D10. `New.lt_sign_mul_iff`

Theorem. For implicit $d:\mathbb N$, $u,v:\mathbb Z^\times$, $y:\mathbb Z$:
$$d<(uv)\,y\iff d<|y|\ \wedge\ (0<y\to v=u)\ \wedge\ (y<0\to v=-u).$$
Proof. Case split $u,v\in\{1,-1\}$ using `Int.units_eq_one_or`. In each of the four cases, simplify with `lt_abs` and close by `omega`.

## D11. `New.exists_matched_of_entries_eq`

Theorem. Implicit data: $C,R$ in `Type` with `Fintype`, $s:C\to\mathbb Z^\times$, $t:R\to\mathbb Z^\times$, $a:C\to\mathbb Z$, $b:R\to\mathbb Z$, $d:\mathbb N$. Hypotheses, in order:

- `hcard`: $\mathrm{card}\,R=\mathrm{card}\,C+d$;
- `ha`: $a$ is injective;
- `hb`: $b$ is injective;
- `hparity`: $\forall r,\ \mathrm{Even}(b(r)+d-1)$;
- `hentries`: $b(R)=a(C)\cup\mathrm{doubledBlock}\ d$;
- `hpos`: $\forall c\,r$, $a(c)=b(r)\to 0<a(c)\to s(c)=t(r)$;
- `hneg`: $\forall c\,r$, $a(c)=b(r)\to a(c)<0\to s(c)=-t(r)$.

Conclusion, a conjunction:

- (i) for every $r$, either there is $c$ with $b(r)=a(c)$ and $d<(t(r)s(c))\,b(r)$, or $|b(r)|<d$;
- (ii) for every $c$ there is $r$ with $b(r)=a(c)$ and $d<(t(r)s(c))\,b(r)$.

Proof.

1. Show $a(C)$ is disjoint from the block. The cardinality of $b(R)=a(C)\cup\text{block}$ is $\mathrm{card}\,R$. This equals $\mathrm{card}\,C+d$, which is $\#a(C)+\#\text{block}$ by injectivity of $a$ and D7. Equality of the cardinalities of the union and the sum forces disjointness.
2. For $a(c)=b(r)$, the value $b(r)$ is not in the block. By D5 and the parity hypothesis this gives $d<|b(r)|$ (strictly). Then D10 with the sign hypotheses `hpos` and `hneg` gives $d<(t(r)s(c))\,b(r)$.
3. For (i), $b(r)$ lies in $a(C)\cup\text{block}$. In the first case it equals some $a(c)$, handled by step 2. In the second case D5 gives $|b(r)|<d$.
4. For (ii), $a(c)\in b(R)$, so $a(c)=b(r)$ for some $r$. Then use step 2.

## D12. `New.entries_eq_of_exists_matched`

Theorem. Implicit data are as in D11. Hypotheses, in order: `hcard` ($\mathrm{card}\,R=\mathrm{card}\,C+d$); `hb` ($b$ injective); `hparity` ($\forall r$, Even$(b(r)+d-1)$); `hrows` (statement (i) of D11); `hcols` (statement (ii) of D11). There is no injectivity of $a$ and no entry-equality hypothesis.

Conclusion: $b(R)=a(C)\cup\mathrm{doubledBlock}\ d$, and the `hpos`-type and `hneg`-type implications of D11 hold:
$a(c)=b(r)\wedge 0<a(c)\Rightarrow s(c)=t(r)$, and $a(c)=b(r)\wedge a(c)<0\Rightarrow s(c)=-t(r)$.

Proof.

1. Inclusion $b(R)\subseteq a(C)\cup\text{block}$. By `hrows`, either $b(r)=a(c)$, or $|b(r)|<d$ and, by parity and D5, $b(r)$ is in the block.
2. Cardinality: $\#(a(C)\cup\text{block})\le\#a(C)+d\le\mathrm{card}\,C+d=\mathrm{card}\,R=\#b(R)$, using injectivity of $b$ and D7. Together with the inclusion, `Finset.eq_of_subset_of_card_le` gives equality.
3. Signs. If $a(c)=b(r)$, `hcols` gives $r'$ with $b(r')=a(c)$ and the inequality. Injectivity of $b$ gives $r'=r$. D10 then yields the two sign implications for $b(r)$, which equals $a(c)$.

---

## D13. `New.shiftedEntry_injective`

Theorem (in section `BlockRule`). For implicit $g:\mathbb N$ and `hl : l.HasGap g`, and explicit $m:\mathbb N$, the function $\mathrm{shiftedEntry}\ \gamma'\ m\ l : n\to\mathbb Z$ is injective. The integer $\gamma'$ is the ambient variable.
Proof. Equality of shifted entries gives $l(x)=l(y)$, and `hl.injective` gives $x=y$.

## D14. `New.even_shiftedEntry_add_sub_one`

Theorem. Hypotheses: $g:\mathbb N$ implicit, `hl : l.HasGap g`, implicit $m,d:\mathbb N$ with `hd : card n = m + d`, and $c:n$. Conclusion: $\mathrm{Even}(\mathrm{shiftedEntry}\ \gamma'\ m\ l\ c+d-1)$.
Proof. Use the parity field of `hl`, namely $\mathrm{Even}(l(c)+\mathrm{card}\,n-1)$, and substitute $\mathrm{card}\,n=m+d$ and the definition; this is linear arithmetic.

## D15. `New.centredParam_swap_std`

Theorem (stated with `Fintype n` omitted, but `Fintype n'` is in force). For $c:n$:
$$\big(\mathrm{FockDualPair.std}\ t\ s\ \gamma\ (-\gamma')\big).\mathrm{swap}.\mathrm{centredParam}\ (-l)\ c=-\,\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c.$$
Here `std t s γ (−γ')` is the dual pair for rows $n'$ and columns $n$.
Proof. Unfold `centredParam`. The swapped pair has row shift $-\gamma'+\mathrm{card}\,n'$, and its number of columns is $\mathrm{card}\,n'$. So the left side is $-l(c)-2(-\gamma'+\mathrm{card}\,n')+\mathrm{card}\,n'$. Then `ring`.

## D16. `New.isMatchedPair_std_iff`

Theorem. For $r:n'$ and $c:n$, with $T=\mathrm{FockDualPair.std}\ t\ s\ \gamma\ (-\gamma')$:
$$T.\mathrm{IsMatchedPair}\ l'\ (-l)\ r\ c\iff \mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r=\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c\ \wedge\ |\mathrm{card}\,n'-\mathrm{card}\,n|<(t(r)s(c))\cdot\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r.$$
Proof. Unfold `IsMatchedPair`. Rewrite with D15 and `neg_neg`. Then simplify `centredParam` for $T$ (which equals the shifted entry, since the row shift is $\gamma$ and there are $\mathrm{card}\,n$ columns) and `pairSign` (global sign $1$, so $\mathrm{varSign}(r,c)=t(r)s(c)$).

## D17. `New.isMatch_std_iff`

Theorem. With $T=\mathrm{std}\ t\ s\ \gamma\ (-\gamma')$:
$\mathrm{IsMatch}\ T\ l'\ (-l)$ holds iff the following four statements hold.

1. $l$ has gap $500(\mathrm{card}\,n+\mathrm{card}\,n')^3$.
2. $l'$ has gap $500(\mathrm{card}\,n+\mathrm{card}\,n')^3$.
3. For all $r:n'$: either there is $c:n$ with $\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r=\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c$ and $|\mathrm{card}\,n'-\mathrm{card}\,n|<(t(r)s(c))\cdot\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r$; or $|\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r|<\mathrm{card}\,n'-\mathrm{card}\,n$.
4. For all $c:n$: either there is $r:n'$ with the same two conditions, or $|\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c|<\mathrm{card}\,n-\mathrm{card}\,n'$.

Proof. The centred parameter of a row $r$ is $\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r$ by definition. This is used as a lemma, equal by `rfl`.

- Forward direction. The row-gap field of `IsMatch` is for $l'$ with the sum of cards in the other order; `add_comm` converts it. The column-gap field is for $-l$; `HasGap.neg` with `neg_neg` and `add_comm` converts it. The `left` field becomes item 3 via D16. The `right` field becomes item 4 via D16 and D15, using `abs_neg`.
- Backward direction. This is the same reasoning reversed, using `HasGap.neg` to pass from $l$ to $-l$.

## D18. `New.IsMatch.std_symm`

Theorem. From `IsMatch (std t s γ (−γ')) l' (−l)` one obtains `IsMatch (std s t γ' (−γ)) l (−l')`.
Proof. Apply D17 to the hypothesis. Apply D17 in the other direction to the goal, with the roles of $(n,s,l,\gamma')$ and $(n',t,l',\gamma)$ exchanged. The two gap conditions are swapped, with `add_comm` for the card sum. The row clause for the new pair is the old column clause, and vice versa. In the matching alternatives, the equation is reversed (`heq.symm`) and the inequality is transported by `abs_sub_comm`, `mul_comm`, and rewriting with the equation.

## D19. `New.IsBlockRule.symm`

Theorem. If `IsBlockRule γ γ' l l'` then `IsBlockRule γ' γ l' l`.
Proof, field by field.

- The gaps come from the other gap, using `add_comm` on the card sum.
- `entries_of_le` of the result is `entries_of_ge` of the hypothesis, and vice versa.
- `sign_of_pos` of the result follows from `sign_of_pos` of the hypothesis (equation reversed) by symmetry of equality.
- `sign_of_neg` of the result follows from `sign_of_neg` of the hypothesis, followed by `neg_neg`.

## D20. `New.IsMatch.exists_row_of_le`

Theorem. Hypotheses: `h : IsMatch (std t s γ (−γ')) l' (−l)`, `hle : card n ≤ card n'`, $c:n$. Conclusion: there exists $r:n'$ with $\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r=\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c$ and $|\mathrm{card}\,n'-\mathrm{card}\,n|<(t(r)s(c))\cdot\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r$.
Proof. Take the column clause (item 4 of D17) for $c$. Its second alternative says $|\cdot|<\mathrm{card}\,n-\mathrm{card}\,n'\le0$, which is impossible because absolute values are nonnegative. So the first alternative holds.

## D21. `New.isBlockRule_iff_isMatch_of_le`

Theorem. Assuming `hle : card n ≤ card n'`:
$$\mathrm{IsBlockRule}\ \gamma\ \gamma'\ l\ l'\iff \mathrm{IsMatch}\ (\mathrm{std}\ t\ s\ \gamma\ (-\gamma'))\ l'\ (-l).$$
Proof. Write $\mathrm{card}\,n'=\mathrm{card}\,n+d$, so $\mathrm{card}\,n'-\mathrm{card}\,n=d$ in $\mathbb Z$.

- Forward. From `entries_of_le` get the entry equality with block $d$. Apply D11 with $a=\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l$ and $b=\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'$. Injectivity comes from D13 for both gaps, and parity from D14 (applied to $l'$ with $\mathrm{card}\,n'=\mathrm{card}\,n+d$). The sign hypotheses are `sign_of_pos` and `sign_of_neg`. This gives the row and column matching statements. Then D17 reassembles `IsMatch`: gaps are taken directly, rows come from (i), and columns use the left alternative from (ii).
- Backward. D17 gives the gaps and the row statement. D20 gives the column matching. Apply D12 with $b=\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'$ (injective by D13, parity by D14). This yields the entry equality and the two sign implications. These supply `entries_of_le`, `sign_of_pos`, `sign_of_neg`. For `entries_of_ge`, assume $\mathrm{card}\,n'\le\mathrm{card}\,n$. Then $d=0$, the block is empty, and the entry equality reverses.

## D22. `New.isBlockRule_iff_isMatch`

Theorem. With no assumption on cardinalities:
$$\mathrm{IsBlockRule}\ \gamma\ \gamma'\ l\ l'\iff \mathrm{IsMatch}\ (\mathrm{std}\ t\ s\ \gamma\ (-\gamma'))\ l'\ (-l).$$
Proof. Use totality of $\le$ on the cardinalities. If $\mathrm{card}\,n\le\mathrm{card}\,n'$, apply D21. If $\mathrm{card}\,n'\le\mathrm{card}\,n$, then for the forward direction apply D19 to the hypothesis, then D21 with the roles of the two sides exchanged, then D18. For the backward direction apply D18 to the hypothesis, then D21 backward, then D19.

## D23. `New.IsBlockRule.neg`

Theorem. If `h : IsBlockRule γ γ' l l'`, then
$$\mathrm{IsBlockRule}\ (\mathrm{card}\,n-\gamma)\ (\mathrm{card}\,n'-\gamma')\ (-l\text{ regarded for the signs }-s)\ (-l'\text{ regarded for the signs }t).$$
Proof.

- Two lemmas are used. First, $\mathrm{shiftedEntry}\ (m-\delta)\ m\ (-f)=\mathrm{Neg}\circ\mathrm{shiftedEntry}\ \delta\ m\ f$. Second, $\mathrm{doubledBlock}\ d$ is invariant under negation, which is D9 with $e=0$.
- Gaps. `HasGap.neg` gives gap for $-l$ and $-l'$. For the signs $-s$ the gap condition is $-s(i)\ne-s(j)$, which is equivalent to $s(i)\ne s(j)$. So the gap structure of $-l$ with respect to $-s$ is that of $-l$ with respect to $s$.
- Entries. Both entry equations come from `entries_of_le` and `entries_of_ge` of `h`. Compose them with negation using `image_image` and `image_union`, together with the negation-invariance of the block.
- Signs. A positive common value for the negated data corresponds to a negative common value for the original data. The sign condition `sign_of_neg` of `h` then gives $s(c)=-t(r)$, which is the required relation between $-s(c)$ and $t(r)$. Symmetrically, `sign_of_pos` of `h` handles the other case.

## D24. `New.IsBlockRule.neg_signs`

Theorem. If `IsBlockRule γ γ' l l'`, then `IsBlockRule γ γ' (l for the signs −s) (l' for the signs −t)`.
Proof. Apply D23 (neg), then D19 (symm), then D23 again, then D19 again. The parameters $\mathrm{card}-(\mathrm{card}-\gamma)$ and double negations are simplified with `sub_sub_cancel` and `neg_neg`.

## D25. `New.IsBlockRule.shift`

Theorem. If `h : IsBlockRule γ γ' l l'`, and $u,u':\mathbb Z$ (explicit), then
$$\mathrm{IsBlockRule}\ (\gamma+u)\ (\gamma'+u')\ (c\mapsto l(c)+2u')\ (r\mapsto l'(r)+2u).$$
The shifted $l$ is regarded as a parameter for $s$, and the shifted $l'$ for $t$.
Proof. The key identity is $\mathrm{shiftedEntry}\ (\delta+v)\ m\ (f+2v)=\mathrm{shiftedEntry}\ \delta\ m\ f$. The lemma about gaps says a gap-$g$ parameter stays gap-$g$ after adding the constant $2v$: injectivity is preserved, parity is preserved (since $2v$ is even), and differences are unchanged. Gap fields follow with $v=u'$ for $l$ and $v=u$ for $l'$. The remaining four fields are exactly those of `h`, because all shifted entries are unchanged.

## D26. `New.IsBlockRule.shiftedEntry_ne_zero`

Theorem. If `h : IsBlockRule γ γ' l l'`, `hle : card n ≤ card n'`, and $c:n$, then $\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c\ne0$.
Proof. By D22, `h` gives `IsMatch`. D20 yields a row $r$ with equal entries and $|\mathrm{card}\,n'-\mathrm{card}\,n|<(t(r)s(c))\cdot(\text{entry})$. If the entry were $0$, the right side is $0$ and the left side is nonnegative, a contradiction.

## D27. `New.isBlockRule_iff_of_offsets`

Theorem. Implicit $e,p,p':\mathbb Z$. Hypotheses: `hle : card n ≤ card n'`; `hp : card n − 2γ = p − 2e`; `hp' : card n' − 2γ' = p' − 2e`. Then $\mathrm{IsBlockRule}\ \gamma\ \gamma'\ l\ l'$ holds iff all of the following hold:

- $l$ has gap $500(\mathrm{card}\,n+\mathrm{card}\,n')^3$;
- $l'$ has gap $500(\mathrm{card}\,n+\mathrm{card}\,n')^3$;
- $\{l'(r)+p\}_{r\in n'}=\{l(c)+p'\}_{c\in n}\cup\mathrm{centredBlock}\ e\ (\mathrm{card}\,n'-\mathrm{card}\,n)$;
- for all $c:n$, $r:n'$ with $l(c)+p'=l'(r)+p$: $\big(s(c)\ne t(r)\iff l(c)+p'<2e\big)$.

Proof. From `hp`, `hp'` we get $l'(r)+p=2e+\mathrm{shiftedEntry}\ \gamma\ (\mathrm{card}\,n)\ l'\ r$ and $l(c)+p'=2e+\mathrm{shiftedEntry}\ \gamma'\ (\mathrm{card}\,n')\ l\ c$. Rewrite the images as translates by $2e$ of the shifted-entry images. Translation by $2e$ is injective on finsets, which allows cancelling it from the set equation. The sign condition becomes: shifted entry $<0$ iff $s(c)\ne t(r)$.

- Forward direction. The set equation is `entries_of_le`. For the sign iff: if $s(c)\ne t(r)$, the entry is not positive (otherwise `sign_of_pos` gives equality of signs) and is nonzero by D26, so it is negative. If the entry is negative, `sign_of_neg` gives $s(c)=-t(r)$, hence $s(c)\ne t(r)$.
- Backward direction. `entries_of_le` is the set equation. For `entries_of_ge`, if also $\mathrm{card}\,n'\le\mathrm{card}\,n$, the cardinalities are equal, the block is empty, and the set equation reverses. `sign_of_pos` follows from the iff by contraposition. `sign_of_neg` follows from the iff, converting $s(c)\ne t(r)$ to $s(c)=-t(r)$ by `Int.units_ne_iff_eq_neg`.

## D28. `New.isBlockRule_iff_of_character`

Theorem. Implicit $e:\mathbb Z$. Hypotheses: `hle : card n ≤ card n'`; `hγ : γ = e + (card n)/2`; `hγ' : γ' = e + (card n')/2`, with integer division (floor). Then $\mathrm{IsBlockRule}\ \gamma\ \gamma'\ l\ l'$ holds iff:

- both gap conditions with $500(\mathrm{card}\,n+\mathrm{card}\,n')^3$;
- $\{l'(r)+(\mathrm{card}\,n\bmod 2)\}_{r\in n'}=\{l(c)+(\mathrm{card}\,n'\bmod 2)\}_{c\in n}\cup\mathrm{centredBlock}\ e\ (\mathrm{card}\,n'-\mathrm{card}\,n)$;
- for all $c,r$ with $l(c)+(\mathrm{card}\,n'\bmod2)=l'(r)+(\mathrm{card}\,n\bmod2)$: $\big(s(c)\ne t(r)\iff l(c)+(\mathrm{card}\,n'\bmod2)<2e\big)$.

Proof. Apply D27 with $p=\mathrm{card}\,n\bmod2$ and $p'=\mathrm{card}\,n'\bmod2$. The two offset hypotheses hold by `omega`, since $m-2(m/2)=m\bmod2$.

## D29. `New.isBlockRule_iff_of_character_conj`

Theorem. Implicit $e:\mathbb Z$. Hypotheses: `hle : card n ≤ card n'`; `hγ : γ = e + ((card n)+1)/2`; `hγ' : γ' = e + ((card n')+1)/2`. Then $\mathrm{IsBlockRule}\ \gamma\ \gamma'\ l\ l'$ holds iff:

- both gap conditions with $500(\mathrm{card}\,n+\mathrm{card}\,n')^3$;
- $\{l'(r)-(\mathrm{card}\,n\bmod2)\}_{r}=\{l(c)-(\mathrm{card}\,n'\bmod2)\}_{c}\cup\mathrm{centredBlock}\ e\ (\mathrm{card}\,n'-\mathrm{card}\,n)$;
- for all $c,r$ with $l(c)-(\mathrm{card}\,n'\bmod2)=l'(r)-(\mathrm{card}\,n\bmod2)$: $\big(s(c)\ne t(r)\iff l(c)-(\mathrm{card}\,n'\bmod2)<2e\big)$.

Proof. Verify by `omega` that $\mathrm{card}\,n-2\gamma=-(\mathrm{card}\,n\bmod2)-2e$ and likewise for $n'$. Apply D27 with $p=-(\mathrm{card}\,n\bmod2)$ and $p'=-(\mathrm{card}\,n'\bmod2)$. Then rewrite additions of negatives as subtractions (`sub_eq_add_neg`).
