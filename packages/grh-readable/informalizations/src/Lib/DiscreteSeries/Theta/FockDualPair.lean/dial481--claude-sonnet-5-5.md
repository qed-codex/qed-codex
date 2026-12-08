---
module: "src/Lib/DiscreteSeries/Theta/FockDualPair.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "98f04d2ef222ecc5b3dd96f6917f809f74285e548b2767e747f1065481566802", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 53, "undecided": 43, "verified": 5, "wrong": 5}
---

# Account of the module

## Setting

* Everything lies in the namespace `New` and inside a `noncomputable section`. Names such as `Fock.raiseOp_comm` therefore mean `New.Fock.raiseOp_comm`.
* The first part (D1–D39) is in a section with `Matrix`, `Fintype`, `Fock`, `MvPolynomial`, `Finset` and `GlModule` opened.
  * Ambient variables are $R, C, \iota$, each of which lies in `Type` (not in an arbitrary universe).
  * Ambient instance assumptions are `DecidableEq R`, `Fintype C`, `DecidableEq C` and `Fintype ι`. They are available to a declaration only when it needs them. Several declarations explicitly omit some of them.
  * Later, `Fintype R` is added as a further ambient assumption.
* From the reference material we use the following.
  * $\mathrm{raiseOp}\ \eta\ a$ is multiplication by $X_a$ if $\eta_a=1$, and $-\partial_a$ otherwise.
  * $\mathrm{lowerOp}\ \eta\ a$ is $\partial_a$ if $\eta_a=1$, and multiplication by $X_a$ otherwise.
  * $\mathrm{glOp}\ \eta\ a\ b=\mathrm{raiseOp}\ \eta\ a\circ\mathrm{lowerOp}\ \eta\ b$.
  * `GlModule`, its coercion to a function on matrices, and `GlModule.E ρ a b`, the action of the elementary matrix $E_{ab}$.
  * `HCParam ε`, which is $\mathbb Z$-valued functions on the index type, together with `lowestKType`, `IsKHighest` and `IsCompactPrimitive`.
* After the first part, the section `FischerDecomposition` opens `MvPolynomial Finset InnerProductSpace Fock Submodule Int Complex ComplexOrder Pi`.
  * Ambient variables there are $R, C : \text{Type}$ and $\iota : \text{Type}_*$, together with `Fintype R` and `Fintype C`. Since $\iota$ occurs in `FockDualPair.IsMatchedPair`, it is forced into `Type`. It must be in `Type` anyway for `fockPairing`.
  * $\varepsilon,\varepsilon'$ and the pair $T$ are implicit there.
  * `DecidableEq R` and `DecidableEq C` are assumed from D38 onwards.
  * The inner product space structure is scoped in the namespace `Fischer`.
* Inside the first section, after D8, the ambient variables are as follows.
  * $\varepsilon:R\to\mathbb Z^\times$ and $\varepsilon':C\to\mathbb Z^\times$ are implicit.
  * $T$ is a `FockDualPair ε ε' ι`, $l$ is an `HCParam ε`, $l'$ is an `HCParam ε'`, and $\Phi$ is a polynomial in `MvPolynomial ι ℂ`. All four are explicit variables, included only when used.

---

## D1. `New.Fock.raiseOp_comm`

For $\eta:R\to\mathbb Z^\times$, $a,b\in R$ and $P\in\mathbb C[X_r : r\in R]$:
$$\mathrm{raiseOp}\,\eta\,a(\mathrm{raiseOp}\,\eta\,b\,P)=\mathrm{raiseOp}\,\eta\,b(\mathrm{raiseOp}\,\eta\,a\,P).$$

Proof. If $a=b$ the two sides are identical. Otherwise split on whether $\eta_a=1$ and whether $\eta_b=1$. In each of the four cases unfold `raiseOp` and simplify, using that $a\ne b$, commutativity of multiplication, and the commutation of partial derivatives (`pderiv_comm`).

## D2. `New.Fock.lowerOp_comm`

The same statement for `lowerOp`:
$$\mathrm{lowerOp}\,\eta\,a(\mathrm{lowerOp}\,\eta\,b\,P)=\mathrm{lowerOp}\,\eta\,b(\mathrm{lowerOp}\,\eta\,a\,P).$$
The proof is the same: $a=b$ is trivial, otherwise a four-case split on the signs followed by simplification.

## D3. `New.Fock.lowerOp_raiseOp`

For $\eta,a,b,P$ as above:
$$\mathrm{lowerOp}\,\eta\,a(\mathrm{raiseOp}\,\eta\,b\,P)=\mathrm{raiseOp}\,\eta\,b(\mathrm{lowerOp}\,\eta\,a\,P)+\begin{cases}P&a=b\\0&a\ne b.\end{cases}$$

Proof. If $a=b$, split on $\eta_a=1$ and simplify; this is $\partial X=X\partial+1$, respectively $X(-\partial)=-\partial X+1$ with the appropriate reordering. If $a\ne b$, split on both signs and simplify using commutativity of multiplication and of partial derivatives.

## D4. `New.Fock.canonical_commutation`

The conjunction of D1, D2 and D3 for the same $\eta,a,b,P$:
$$\text{raise–raise commute}\ \wedge\ \text{lower–lower commute}\ \wedge\ \text{lower–raise relation}.$$
The proof is the triple $\langle$D1, D2, D3$\rangle$.

## D5. `New.pairSign`

A definition. Its arguments are $\sigma\in\mathbb Z^\times$, $\varepsilon:R\to\mathbb Z^\times$, $\varepsilon':C\to\mathbb Z^\times$ and $i\in R\times C$, all explicit. It returns
$$\mathrm{pairSign}\,\sigma\,\varepsilon\,\varepsilon'\,(r,c)=\sigma\cdot\varepsilon_r\cdot\varepsilon'_c\in\mathbb Z^\times.$$

## D6. `New.FockDualPair`

A structure with explicit parameters $\varepsilon:R\to\mathbb Z^\times$, $\varepsilon':C\to\mathbb Z^\times$ and $\iota$. The type $\iota$ lies in `Sort*`, i.e. in any universe. Its fields in order are:
1. `globalSign : ℤˣ`.
2. `rowShift : ℤ`.
3. `columnShift : ℤ`.
4. `varEquiv : R × C ≃ ι`, a bijection between pairs (row, column) and variable indices.

## D7. `New.FockDualPair.std`

An abbreviation, with `Fintype R` assumed. The explicit arguments are $\varepsilon,\varepsilon'$ and integers $\gamma,\gamma'$. It is the `FockDualPair ε ε' (R × C)` with `globalSign` $=1$, `rowShift` $=\gamma$, `columnShift` $=\gamma'+|R|$, and `varEquiv` the identity.

## D8. `New.FockDualPair.swap`

An abbreviation with $T$ explicit. For $T$ a `FockDualPair ε ε' ι`, the pair `T.swap` is a `FockDualPair ε' ε ι` with:
* `globalSign` $=-T.\mathrm{globalSign}$.
* `rowShift` $=T.\mathrm{columnShift}$.
* `columnShift` $=T.\mathrm{rowShift}$.
* `varEquiv` $=$ the composite of the swap $C\times R\simeq R\times C$ with $T.\mathrm{varEquiv}$.

## D9. `New.FockDualPair.swap_swap`

For any $T$: $T.\mathrm{swap}.\mathrm{swap}=T$. No finiteness or decidability assumptions are used.

Proof. Unfold `swap` and use $-(-x)=x$. The remaining equality, which concerns the composite of two swap equivalences, holds by reflexivity.

## D10. `New.FockDualPair.varSign`

An abbreviation, with $T$ explicit: $R\times C\to\mathbb Z^\times$ given by $\mathrm{pairSign}\,T.\mathrm{globalSign}\,\varepsilon\,\varepsilon'$. So $\mathrm{varSign}(r,c)=T.\mathrm{globalSign}\cdot\varepsilon_r\varepsilon'_c$.

## D11. `New.FockDualPair.indexSign`

A simp-abbreviation, $\iota\to\mathbb Z^\times$, equal to $T.\mathrm{varSign}\circ T.\mathrm{varEquiv}^{-1}$.

## D12. `New.FockDualPair.vacuumWeight`

A definition with $T$ explicit and $s\in\mathbb Z^\times$, valued in $\mathbb Z$:
$$\mathrm{vacuumWeight}\,s=T.\mathrm{rowShift}-\#\{c\in C : T.\mathrm{globalSign}\cdot s\cdot\varepsilon'_c\ne1\}.$$

## D13. `New.FockDualPair.relWeight`

An abbreviation with explicit $T$, $l$ and $r\in R$:
$$\mathrm{relWeight}\,r=l.\mathrm{lowestKType}(r)-T.\mathrm{vacuumWeight}(\varepsilon_r)\in\mathbb Z.$$

## D14. `New.FockDualPair.centredParam`

A simp-abbreviation with explicit $T$, $l$ and $r\in R$:
$$\mathrm{centredParam}\,r=l(r)-2\,T.\mathrm{rowShift}+|C|\in\mathbb Z.$$

## D15. `New.Fock.glOp_commutator`

Here $\iota$ is any type with `DecidableEq`. For $\eta:\iota\to\mathbb Z^\times$ and $i,j,k,m\in\iota$, in the endomorphism ring of $\mathbb C[X_\iota]$:
$$[\mathrm{glOp}\,\eta\,i\,j,\ \mathrm{glOp}\,\eta\,k\,m]=\big(\text{if } j=k \text{ then } \mathrm{glOp}\,\eta\,i\,m \text{ else }0\big)-\big(\text{if } i=m \text{ then } \mathrm{glOp}\,\eta\,k\,j \text{ else }0\big).$$

Proof. Argue pointwise on $P$. First prove an ordering lemma:
$$\mathrm{glOp}\,p\,q(\mathrm{glOp}\,r\,s\,P)=\mathrm{raiseOp}\,p\,\mathrm{raiseOp}\,r\,\mathrm{lowerOp}\,q\,\mathrm{lowerOp}\,s\,P+(\text{if } q=r \text{ then } \mathrm{glOp}\,p\,s\,P \text{ else }0).$$
This follows from D3. Apply it to both products. The normally ordered terms coincide after D1 and D2, so they cancel. What remains is the two conditional terms, which simplify to the claim.

## D16. `New.Fock.glOp_neg`

For $\eta:\iota\to\mathbb Z^\times$ and $i,j\in\iota$, with $-\eta$ the pointwise negation:
$$\mathrm{glOp}\,(-\eta)\,i\,j=\big(\text{if }\eta_i=\eta_j\text{ then }-1\text{ else }1\big)\cdot(\mathrm{lowerOp}\,\eta\,i\circ\mathrm{raiseOp}\,\eta\,j).$$

Proof. Each unit is $1$ or $-1$. Split into four cases and unfold the definitions.

## D17. `New.FockDualPair.oscRowsUnit`

A definition. The arguments are $T$ and $a,b\in R$, and it returns an endomorphism of $\mathbb C[X_\iota]$:
$$\mathrm{oscRowsUnit}\,a\,b=s_{ab}\cdot\sum_{c\in C}\mathrm{glOp}\,T.\mathrm{indexSign}\,(T.\mathrm{varEquiv}(a,c))\,(T.\mathrm{varEquiv}(b,c))\ +\ \delta_{ab}\,T.\mathrm{rowShift}.$$
Here $s_{ab}=1$ if $\varepsilon_a=\varepsilon_b$ and $s_{ab}=T.\mathrm{globalSign}$ (as a complex number) otherwise. The final term is the integer $T.\mathrm{rowShift}$ times the identity if $a=b$, and $0$ otherwise.

## D18. `New.FockDualPair.sum_glOp_commutator`

Write $S_{pq}=\sum_{x\in C}\mathrm{glOp}\,T.\mathrm{indexSign}\,(T.\mathrm{varEquiv}(p,x))\,(T.\mathrm{varEquiv}(q,x))$. For $a,b,c,d\in R$:
$$S_{ab}S_{cd}-S_{cd}S_{ab}=(\text{if } b=c \text{ then } S_{ad} \text{ else }0)-(\text{if } a=d \text{ then } S_{cb} \text{ else }0).$$
`Fintype R` is not assumed.

Proof. Expand both products into double sums over $C\times C$ and exchange summation order. Combine the two double sums termwise and apply D15 with the indices $\mathrm{varEquiv}(a,x)$, $\mathrm{varEquiv}(b,x)$, $\mathrm{varEquiv}(c,y)$, $\mathrm{varEquiv}(d,y)$. Since `varEquiv` is injective, $\mathrm{varEquiv}(b,x)=\mathrm{varEquiv}(c,y)$ iff $b=c\wedge x=y$, and similarly for the other condition. The inner sums over $y$ then collapse.

## D19. `New.ite_units_eq_mul_ite_units_eq`

For $\sigma,s,t,u\in\mathbb Z^\times$, in $\mathbb C$:
$$(\text{if } s=t \text{ then } 1 \text{ else }\sigma)\cdot(\text{if } t=u \text{ then } 1 \text{ else }\sigma)=(\text{if } s=u \text{ then } 1 \text{ else }\sigma).$$
Proof. Each of the four units is $\pm1$. Check all sixteen cases by simplification.

## D20. `New.FockDualPair.oscRowsUnit_commutator`

Assuming no `Fintype R` or `Fintype ι`, for $a,b,c,d\in R$, with $U_{pq}=T.\mathrm{oscRowsUnit}\ p\ q$:
$$U_{ab}U_{cd}-U_{cd}U_{ab}=(\text{if } b=c \text{ then } U_{ad} \text{ else }0)-(\text{if } a=d \text{ then } U_{cb} \text{ else }0).$$

Proof. Let $\mathrm{sign}(p,q)$ be the scalar $s_{pq}$ of D17 and $\mathrm{rowSum}(p,q)=S_{pq}$. Then:
* $U_{pq}=\mathrm{sign}(p,q)\,S_{pq}+\delta_{pq}T.\mathrm{rowShift}\cdot1$.
* $\mathrm{sign}(p,p)=1$.
* $\mathrm{sign}(p,q)\,\mathrm{sign}(q,r)=\mathrm{sign}(p,r)$, by D19.

The scalar multiples of the identity are central, so the commutator equals $\mathrm{sign}(a,b)\mathrm{sign}(c,d)\,[S_{ab},S_{cd}]$. Rewrite this using D18 and the unit decomposition. Then split on $b=c$ and on $a=d$, and use the sign identities and commutativity of multiplication to finish.

## D21. `New.single_mul_single_sub_single_mul_single`

For $a,b,c,d\in R$ and $x,y\in\mathbb C$, in $R\times R$ complex matrices (with $R$ finite):
$$E_{ab}(x)E_{cd}(y)-E_{cd}(y)E_{ab}(x)=(\text{if } b=c \text{ then } E_{ad}(xy) \text{ else }0)-(\text{if } a=d \text{ then } E_{cb}(xy) \text{ else }0),$$
where $E_{pq}(z)$ is the matrix with entry $z$ at $(p,q)$ and zeros elsewhere. Proof: split on $b=c$ and $a=d$ and simplify, using $yx=xy$.

## D22. `New.FockDualPair.oscRows`

A definition with $T$ explicit, a `GlModule R (MvPolynomial ι ℂ)`.
* The action is the linear map $\rho(X)=\sum_{a,b}X_{ab}\cdot T.\mathrm{oscRowsUnit}\,a\,b$. It is built by `liftLinear` from $(a,b)\mapsto\mathrm{id}.\mathrm{smulRight}(\mathrm{oscRowsUnit}\,a\,b)$.
* The bracket property is proved by induction on the matrices $X$ and $Y$.
  * The zero and additive cases follow from bilinearity.
  * The case of two scalar multiples of elementary matrices uses D21 to compute the matrix commutator. It uses D20, in the form $(xU_{ab})(yU_{cd})-(yU_{cd})(xU_{ab})=\ldots$ with the scalars pulled out, to compute the operator commutator, and compares the two.

## D23. `New.FockDualPair.oscRows_apply`

For $X$ an $R\times R$ complex matrix: $T.\mathrm{oscRows}(X)=\sum_{a}\sum_{b}X_{ab}\cdot T.\mathrm{oscRowsUnit}\,a\,b$. The proof unfolds the definition and `liftLinear_apply`. No `Fintype ι` is assumed.

## D24. `New.FockDualPair.oscRows_E`

For $a,b\in R$: $T.\mathrm{oscRows.E}\ a\ b=T.\mathrm{oscRowsUnit}\ a\ b$. Proof: unfold `oscRows` and `E`.

## D25. `New.FockDualPair.fockLaplacian`

A definition with $T$ and $a,b\in R$, an endomorphism of $\mathbb C[X_\iota]$:
$$\mathrm{fockLaplacian}\,a\,b=\sum_{c\in C,\ T.\mathrm{varSign}(a,c)=-1}\mathrm{glOp}\,T.\mathrm{indexSign}\,(T.\mathrm{varEquiv}(a,c))\,(T.\mathrm{varEquiv}(b,c)).$$

## D26. `New.FockDualPair.polarisation`

A definition with explicit arguments $T$, $\Phi$, $a,b\in R$ and $s\in\mathbb Z^\times$, valued in $\mathbb C[X_\iota]$:
$$\mathrm{polarisation}\,\Phi\,a\,b\,s=\sum_{c\in C,\ T.\mathrm{varSign}(b,c)=s}X_{T.\mathrm{varEquiv}(a,c)}\cdot\partial_{T.\mathrm{varEquiv}(b,c)}\Phi.$$

## D27. `New.FockDualPair.IsMatchedPair`

An abbreviation, a proposition with explicit arguments $T$, $l$, $l'$, $r\in R$ and $c\in C$. It is the conjunction of two statements, with integer casts understood:
1. $T.\mathrm{centredParam}\,l\,r=-\,T.\mathrm{swap}.\mathrm{centredParam}\,l'\,c$.
2. $\big|\,|R|-|C|\,\big|<T.\mathrm{varSign}(r,c)\cdot T.\mathrm{centredParam}\,l\,r$, with the sign cast to $\mathbb Z$.

## D28. `New.FockDualPair.IsTermwiseHarmonic`

A proposition with arguments $T$, $\Phi$. It says that for all $a,b\in R$ and $c\in C$ with $\varepsilon_a\ne\varepsilon_b$,
$$\partial_{T.\mathrm{varEquiv}(a,c)}\,\partial_{T.\mathrm{varEquiv}(b,c)}\Phi=0.$$

## D29. `New.FockDualPair.IsLaplaceHarmonic`

A proposition with arguments $T$, $\Phi$. It says that for all $a,b\in R$ with $\varepsilon_a\ne\varepsilon_b$, $T.\mathrm{fockLaplacian}\ a\ b\ \Phi=0$.

## D30. `New.FockDualPair.IsPreJointHarmonic`

A structure in `Prop`, with parameters $T,l,l',\Phi$. Its fields in order are:
1. `ne_zero`: $\Phi\ne0$.
2. `isCompactPrimitive_cols`: `T.swap.oscRows.IsCompactPrimitive l' Φ`.
3. `isLaplaceHarmonic`: `T.IsLaplaceHarmonic Φ`.
4. `isKHighest_rows`: `l.IsKHighest T.oscRows l.lowestKType Φ`.
5. `isLaplaceHarmonic_swap`: `T.swap.IsLaplaceHarmonic Φ`.

## D31. `New.FockDualPair.IsJointHighest`

A structure in `Prop`, with parameters $T,l,l',\Phi$, then $\nu:R\to\mathbb Z$ and $\nu':C\to\mathbb Z$. Its fields in order are:
1. `ne_zero`: $\Phi\ne0$.
2. `isKHighest_cols`: `l'.IsKHighest T.swap.oscRows ν' Φ`.
3. `isTermwiseHarmonic`: `T.IsTermwiseHarmonic Φ`.
4. `isKHighest_rows`: `l.IsKHighest T.oscRows ν Φ`.
5. `isTermwiseHarmonic_swap`: `T.swap.IsTermwiseHarmonic Φ`.

## D32. `New.FockDualPair.swap_indexSign`

$T.\mathrm{swap}.\mathrm{indexSign}=-T.\mathrm{indexSign}$ as functions $\iota\to\mathbb Z^\times$ (pointwise negation). No finiteness or decidability assumptions are used.

Proof. Take an index $i$ and unfold `pairSign`. The swapped sign at $(c,r)$ is $-g\,\varepsilon'_c\varepsilon_r$, and $T.\mathrm{varSign}(r,c)=g\,\varepsilon_r\varepsilon'_c$. Rearrange the product.

## D33. `New.FockDualPair.swap_oscRows_E`

For $a,b\in C$:
$$T.\mathrm{swap}.\mathrm{oscRows.E}\,a\,b=t_{ab}\cdot\Big(-\sum_{r\in R}\mathrm{lowerOp}\,T.\mathrm{indexSign}\,(T.\mathrm{varEquiv}(r,a))\circ\mathrm{raiseOp}\,T.\mathrm{indexSign}\,(T.\mathrm{varEquiv}(r,b))\Big)+\delta_{ab}\,T.\mathrm{columnShift}.$$
Here $t_{ab}=1$ if $\varepsilon'_a=\varepsilon'_b$ and $t_{ab}=T.\mathrm{globalSign}$ otherwise.

Proof.
* One step: $T.\mathrm{indexSign}(\mathrm{varEquiv}(r,a))=T.\mathrm{indexSign}(\mathrm{varEquiv}(r,b))$ iff $\varepsilon'_a=\varepsilon'_b$.
* A second step: $\sum_r\mathrm{glOp}\,T.\mathrm{swap}.\mathrm{indexSign}\ldots$ equals $(\text{if }\varepsilon'_a=\varepsilon'_b\text{ then }-1\text{ else }1)\cdot\sum_r\mathrm{lowerOp}\circ\mathrm{raiseOp}$. This uses D32 and D16.
* Conclusion: rewrite with D24, the definition of `oscRowsUnit` (applied to `T.swap`, whose global sign is $-g$ and row shift is `columnShift`), and this sum. Then split on $\varepsilon'_a=\varepsilon'_b$.

**Export.** After this section the names `vacuumWeight`, `oscRowsUnit`, `oscRows`, `oscRows_E`, `fockLaplacian`, `polarisation`, `IsMatchedPair`, `IsTermwiseHarmonic` and `swap_oscRows_E` are exported from `FockDualPair` into `New`.

## D34. `New.IsMatch`

A structure in `Prop` with parameters $T,l,l'$. Its fields in order are:
1. `hasGap_row`: `l.HasGap (500 * (|R| + |C|)^3)`.
2. `hasGap_column`: `l'.HasGap (500 * (|C| + |R|)^3)`.
3. `left`: for each $r\in R$, either $\exists c\in C,\ T.\mathrm{IsMatchedPair}\ l\ l'\ r\ c$, or $|T.\mathrm{centredParam}\,l\,r|<|R|-|C|$, taken in $\mathbb Z$.
4. `right`: for each $c\in C$, either $\exists r\in R,\ T.\mathrm{IsMatchedPair}\ l\ l'\ r\ c$, or $|T.\mathrm{swap}.\mathrm{centredParam}\,l'\,c|<|C|-|R|$, taken in $\mathbb Z$.

## D35. `New.IsJointHarmonic`

A structure in `Prop` with parameters $T,l,l',\Phi$. It extends `IsMatch T l l'`. Its single extra field is `isJointHighest`: `T.IsJointHighest l l' Φ l.lowestKType l'.lowestKType`.

## D36. `New.FockDualPair.IsMatchedPair.swap`

Here $T$ is implicit. Let $l:\mathrm{HCParam}\ \varepsilon$ and $l':\mathrm{HCParam}\ \varepsilon'$ be implicit, and $r\in R$, $c\in C$. From `hrc : T.IsMatchedPair l l' r c` we get `T.swap.IsMatchedPair l' l c r`.

Proof. Destructure `hrc` into its two parts, $h_{\rm param}$ and $h_{\rm large}$.
* Show $T.\mathrm{swap}.\mathrm{varSign}(c,r)=-T.\mathrm{varSign}(r,c)$ as integers, by unfolding `pairSign` and rearranging products.
* Show $T.\mathrm{swap}.\mathrm{centredParam}\,l'\,c=-T.\mathrm{centredParam}\,l\,r$ from $h_{\rm param}$ and $-(-x)=x$.
* The first required component is $h_{\rm param}$ after rewriting `T.swap.swap` to `T`, using D9.
* The second component follows from $h_{\rm large}$ after rewriting $||C|-|R||$ as $||R|-|C||$, substituting the two identities above, and cancelling the double negation in the product.

## D37. `New.IsMatch.swap`

For `hm : IsMatch T l l'`, we get `IsMatch T.swap l' l`.

The proof gives the four fields of the structure:
* `hasGap_row` is `hm.hasGap_column`.
* `hasGap_column` is `hm.hasGap_row`.
* `left c` is obtained from `hm.right c`, by transporting the existential witness with D36. The second disjunct is literally the required one.
* `right r` is obtained from `hm.left r` in the same way. A rewrite with `swap_swap` is needed to match the form.

## D38. `New.FockDualPair.IsJointHighest.swap`

Assume `Fintype ι`. Let $\nu:R\to\mathbb Z$, $\nu':C\to\mathbb Z$ and $P\in\mathbb C[X_\iota]$. From `hP : T.IsJointHighest l l' P ν ν'` we get `T.swap.IsJointHighest l' l P ν' ν`.

The fields are:
* `ne_zero` is `hP.ne_zero`.
* `isKHighest_cols` is `hP.isKHighest_rows`, after rewriting `T.swap.swap` to `T`.
* `isTermwiseHarmonic` is `hP.isTermwiseHarmonic_swap`.
* `isKHighest_rows` is `hP.isKHighest_cols`.
* `isTermwiseHarmonic_swap` is `hP.isTermwiseHarmonic`, after the same rewrite.

## D39. `New.IsJointHarmonic.swap`

Assume `Fintype ι`. From `hP : IsJointHarmonic T l l' P` we get `IsJointHarmonic T.swap l' l P`. The proof pairs `hP.toIsMatch.swap` (D37) with `hP.isJointHighest.swap` (D38). The latter has weights $l'.\mathrm{lowestKType}$ and $l.\mathrm{lowestKType}$ in the swapped order, which is exactly what `IsJointHarmonic T.swap l' l P` requires.

---

The following declarations are in the namespace `New.Fischer`.

## D40. `New.Fischer.oscRows_E_eq_polarisation_sub`

Let $a,b\in R$, $P\in\mathbb C[X_\iota]$, with $\varepsilon_a=\varepsilon_b$. Then
$$T.\mathrm{oscRows.E}\,a\,b\,P=T.\mathrm{polarisation}\,P\,a\,b\,1-T.\mathrm{polarisation}\,P\,b\,a\,(-1)+\big(\text{if }a=b\text{ then }T.\mathrm{vacuumWeight}(\varepsilon_a)\text{ else }0\big)\cdot P.$$

Proof.
* Since $\varepsilon_a=\varepsilon_b$, we have $T.\mathrm{varSign}(a,c)=T.\mathrm{varSign}(b,c)$ for all $c$.
* Termwise,
$$\mathrm{glOp}\,T.\mathrm{indexSign}\,(\mathrm{varEquiv}(a,c))\,(\mathrm{varEquiv}(b,c))\,P=\begin{cases}X_{(a,c)}\,\partial_{(b,c)}P&\text{if }\mathrm{varSign}(b,c)=1,\\-X_{(b,c)}\partial_{(a,c)}P-\delta_{ab}P&\text{otherwise,}\end{cases}$$
where $X_{(a,c)}$ abbreviates $X_{\mathrm{varEquiv}(a,c)}$. This is by cases and `ring`.
* Now use D24 and the definition of `oscRowsUnit` (coefficient $1$), and split the sum over $c$ by the sign. Signs not equal to $1$ equal $-1$. The $-\delta_{ab}P$ terms add up to $-\delta_{ab}\cdot\#\{c:\ \mathrm{varSign}(a,c)\ne1\}\cdot P$, which together with $\mathrm{rowShift}\cdot P$ gives the `vacuumWeight`. Finish by case split and `ring`.

## D41. `New.Fischer.instNormedAddCommGroupMvPolynomialComplex_lib`

A scoped instance of `NormedAddCommGroup (MvPolynomial ι ℂ)` for $\iota\in\text{Type}$. It is built with `Core.toNormedAddCommGroup` from an inner-product core with
$$\langle P,Q\rangle=\mathrm{fockPairing}_{\mathbb C}\big(\mathrm{map}(\bar{\ }\,)P\big)\,Q,$$
i.e. the Fock pairing of the coefficientwise conjugate of $P$ with $Q$. Concretely this is $\sum_d d!\,\overline{P_d}\,Q_d$, by `fockPairing_eq_sum`. The norm is the one induced by this core. The core obligations are:
* Conjugate symmetry, from `map_fockPairing`, `fockPairing_comm` and double conjugation.
* Nonnegativity of the real part of $\langle P,P\rangle$, from `fockPairing_star_self_pos`.
* Additivity in the first slot, by simplification.
* Conjugate-homogeneity in the first slot, by manipulation with `C_mul'`.
* Definiteness, from `fockPairing_star_self_pos`.

## D42. `New.Fischer.instInnerProductSpaceComplexMvPolynomial_lib`

A scoped instance of `InnerProductSpace ℂ (MvPolynomial ι ℂ)`. It is obtained from the same inner-product core as D41 by `InnerProductSpace.ofCore`. Hence the inner product is the one above, conjugate-linear in the first slot.

## D43. `New.Fischer.inner_X_mul`

A scoped simp lemma. For $b\in\iota$ and $P,Q\in\mathbb C[X_\iota]$:
$$\langle X_bP,Q\rangle=\langle P,\partial_bQ\rangle\ \wedge\ \langle P,X_bQ\rangle=\langle\partial_bP,Q\rangle.$$

Proof. Unfold the inner product. Use `fockPairing_mul_X` (the pairing with $f\cdot X_i$ equals the pairing of $f$ with $\partial_i g$). Use commutativity of multiplication, and `fockPairing_comm` to move $X_b$ to the other slot. Use `pderiv_map`, which says conjugation of coefficients commutes with $\partial_b$.

## D44. `New.Fischer.polyDegreeLE`

A definition with $j\in\mathbb Z$ (for $\iota\in\text{Type}$), a $\mathbb C$-submodule of $\mathbb C[X_\iota]$:
$$\mathrm{polyDegreeLE}\,j=\mathrm{restrictSupport}\,\{d:\iota\to_0\mathbb N\mid\deg d\le j\},$$
the polynomials all of whose monomials have total degree $\le j$. Here $\deg d$ is cast to $\mathbb Z$.

## D45. `New.Fischer.instFiniteComplexSubtypeMvPolynomialMemSubmodulePolyDegreeLE`

For `Fintype ι` and $j\in\mathbb Z$: `polyDegreeLE j` is a finite $\mathbb C$-module, `Module.Finite ℂ (polyDegreeLE j)`.

Proof. It is contained in `restrictTotalDegree ι ℂ j.toNat`. The inclusion is by monotonicity of `restrictSupport`, since $\deg d\le j$ implies $\deg d\le j.\mathrm{toNat}$ (using `toNat_le_toNat`). `finiteDimensional_of_le` then applies.

## D46. `New.Fischer.X_mul_mem_polyDegreeLE`

For $c\in\iota$, $k,m\in\mathbb Z$ and $Q\in\mathrm{polyDegreeLE}\,k$ with $k+1\le m$: $X_cQ\in\mathrm{polyDegreeLE}\,m$. The proof unfolds the support condition and uses the degree of $d+e_c$ (`Finsupp.degree_single`).

## D47. `New.Fischer.pderiv_mem_polyDegreeLE`

For $c\in\iota$, $k,m\in\mathbb Z$ and $Q\in\mathrm{polyDegreeLE}\,k$ with $k-1\le m$: $\partial_cQ\in\mathrm{polyDegreeLE}\,m$. The proof unfolds the support condition and uses `coeff_pderiv` and `Finsupp.degree_single`.

## D48. `New.Fischer.glOp_mem_polyDegreeLE`

For $\eta:\iota\to\mathbb Z^\times$, $a,b\in\iota$, $i,j\in\mathbb Z$ and $P\in\mathrm{polyDegreeLE}\,j$ with $j+\eta_a\le i+\eta_b$ (units cast to $\mathbb Z$):
$$\mathrm{glOp}\,\eta\,a\,b\,P\in\mathrm{polyDegreeLE}\,i.$$

Proof.
* First, $\mathrm{lowerOp}\,\eta\,b\,P\in\mathrm{polyDegreeLE}\,(j-\eta_b)$. This follows by cases on $\eta_b=\pm1$ from D46 and D47: $\partial$ lowers the degree bound by one, and $X$ raises it by one.
* Then split on $\eta_a$. If $\eta_a=1$, $\mathrm{raiseOp}$ is multiplication by $X_a$, and D46 gives the bound $i$, by linear arithmetic from the hypothesis. If $\eta_a=-1$, apply D47 with $m=i$ in the same way.

## D49. `New.Fischer.perpInDegree`

An abbreviation with $j\in\mathbb Z$ and a submodule $G\subseteq\mathbb C[X_\iota]$, giving a submodule:
$$\mathrm{perpInDegree}\,j\,G=(\mathrm{polyDegreeLE}\,j\sqcap G)^{\perp}\sqcap\mathrm{polyDegreeLE}\,j.$$
The orthogonal complement is taken for the inner product above.

## D50. `New.Fischer.eq_zero_of_mem_perpInDegree`

For a submodule $N$, $j\in\mathbb Z$ and $P\in\mathrm{perpInDegree}\,j\,N$ with $P\in N$: $P=0$. Proof: $P$ lies in $\mathrm{polyDegreeLE}\,j\sqcap N$ and is orthogonal to that submodule, so $\langle P,P\rangle=0$, hence $P=0$.

## D51. `New.Fischer.fockLaplacian_eq_zero`

Hypotheses:
* $a,b\in R$.
* $G$ is a submodule of $\mathbb C[X_\iota]$ and $j\in\mathbb Z$.
* $P,Q\in\mathbb C[X_\iota]$.
* `ih`: $\mathrm{polyDegreeLE}\,k\le G$ for all $k<j$.
* `hP`: $P\in\mathrm{perpInDegree}\,j\,G$.
* `hab`: $\varepsilon_a\ne\varepsilon_b$.
* `hQ`: $Q=T.\mathrm{fockLaplacian}\ a\ b\ P$.
* `hG`: if $Q\in G$ then $T.\mathrm{oscRows.E}\ b\ a\ Q\in G$.

Conclusion: $Q=0$.

Proof. Put $A_c=\mathrm{glOp}\,T.\mathrm{indexSign}\,(\mathrm{varEquiv}(b,c))\,(\mathrm{varEquiv}(a,c))\,Q$.
* **Degree of $Q$.** $Q$ is the sum over $c$ with $\mathrm{varSign}(a,c)=-1$ of $\mathrm{glOp}\ldots(a,c)(b,c)P$. By D48, applied termwise, $Q\in\mathrm{polyDegreeLE}\,(j-2)$. Here $\mathrm{varSign}(b,c)=-\mathrm{varSign}(a,c)$ because $\varepsilon_a\ne\varepsilon_b$, and `indexSign` of a variable is its `varSign`.
* **Degrees of the $A_c$.** By D48 again, $A_c\in\mathrm{polyDegreeLE}\,j$ for every $c$. If $\mathrm{varSign}(a,c)=1$, then $A_c\in\mathrm{polyDegreeLE}\,(j-4)$.
* **Membership in $G$.** By `ih`, $\mathrm{polyDegreeLE}\,(j-2)\le G$, so $Q\in G$. By `hG`, $E_{ba}Q\in G$. By D24 and the definition of `oscRowsUnit`, with $\varepsilon_b\ne\varepsilon_a$ and $b\ne a$, we have $E_{ba}Q=T.\mathrm{globalSign}\cdot\sum_cA_c$. Since the global sign is a nonzero scalar, $\sum_cA_c\in G$.
* **Term identity.** The quantity "if $\mathrm{varSign}(a,c)=-1$ then $\langle Q,\mathrm{glOp}\ldots(a,c)(b,c)P\rangle$ else $0$" equals $-\langle A_c,P\rangle$. In the first case, $\mathrm{glOp}\ldots(a,c)(b,c)=-\partial_{(a,c)}\partial_{(b,c)}$ and $A_c=X_{(b,c)}X_{(a,c)}Q$. Then D43 gives the identity. In the second case, $A_c\in\mathrm{polyDegreeLE}\,(j-4)\subseteq G$ and $A_c$ has degree $\le j$, so it is orthogonal to $P$ by `hP`.
* **Conclusion.** Then $\langle Q,Q\rangle=\langle Q,\sum_c\ldots P\rangle=-\sum_c\langle A_c,P\rangle=-\langle\sum_cA_c,P\rangle=0$. The last step holds because $\sum_cA_c$ lies in $\mathrm{polyDegreeLE}\,j\sqcap G$, which is orthogonal to $P$. So $Q=0$.

## D52. `New.Fischer.isLaplaceHarmonic_of_isKHighest`

Let $\nu:R\to\mathbb Z$, $l:\mathrm{HCParam}\ \varepsilon$ and $P\in\mathbb C[X_\iota]$.

Hypotheses:
* `hP`: `l.IsKHighest T.oscRows ν P`.
* `h_zero`: for all $a,b\in R$ with $\varepsilon_a\ne\varepsilon_b$, if $T.\mathrm{fockLaplacian}\ a\ b\ P$ is `l`-K-highest for `T.oscRows` of weight $\nu+e_a-e_b$ (with $e_a$ the indicator function `Pi.single a 1`), then $T.\mathrm{fockLaplacian}\ a\ b\ P=0$.

Conclusion: `T.IsLaplaceHarmonic P`.

Proof.
* **Commutation relation.** For $x,z,a,b$ with $\varepsilon_x=\varepsilon_z$, let $\Lambda_{ab}$ denote $T.\mathrm{fockLaplacian}\ a\ b$, applied to a polynomial. Then
$$E_{xz}\Lambda_{ab}P=\Lambda_{ab}E_{xz}P+(\text{if }z=a\text{ then }\Lambda_{xb}P\text{ else }0)-(\text{if }b=x\text{ then }\Lambda_{az}P\text{ else }0).$$
This is proved by unfolding the definitions and using D1, D2 and D3.
* **Induction.** It suffices to show $\Lambda_{ab}P=0$ for all pairs with $\varepsilon_a\ne\varepsilon_b$. Use `Finite.int_weight_induction` with weight $(a,b)\mapsto l_b-l_a$. So assume the claim for all pairs of strictly smaller weight, and take a pair $(a,b)$.
* **Applying `h_zero`.** It remains to show $\Lambda_{ab}P$ is K-highest of weight $\nu+e_a-e_b$.
  * The weight condition follows from the relation with $x=z$, since $E_{xx}P=\nu_xP$.
  * For the raising condition, take $x,z$ with $\varepsilon_x=\varepsilon_z$ and $l_z<l_x$. Then $E_{xz}P=0$, so $E_{xz}\Lambda_{ab}P$ is a combination of $\Lambda_{xb}P$ (if $z=a$) and $\Lambda_{az}P$ (if $b=x$). In the first case $\varepsilon_x=\varepsilon_a\ne\varepsilon_b$ and $l_b-l_x<l_b-l_a$. In the second case $\varepsilon_z=\varepsilon_b\ne\varepsilon_a$ and $l_z-l_a<l_b-l_a$. Both terms vanish by the induction hypothesis.

## D53. `New.Fischer.mapsTo_perpInDegree`

Let $a,b\in R$ with $\varepsilon_a=\varepsilon_b$, let $N,G$ be submodules of $\mathbb C[X_\iota]$, and let $j\in\mathbb Z$. Assume `hN`: $N\le G.\mathrm{comap}(T.\mathrm{oscRows.E}\ b\ a)$, i.e. $E_{ba}N\subseteq G$. Then $T.\mathrm{oscRows.E}\ a\ b$ maps $\mathrm{perpInDegree}\,j\,G$ into $\mathrm{perpInDegree}\,j\,N$.

Proof.
* **Degree preservation.** For $\varepsilon_a=\varepsilon_b$, $E_{ab}$ preserves $\mathrm{polyDegreeLE}\,j$. Each term of $\sum_c\mathrm{glOp}\ldots(a,c)(b,c)$ preserves the degree bound by D48, because the two indices have equal sign. The rest of `oscRowsUnit` is a scalar combination of the identity.
* **Adjointness.** For all $y,z$: $\langle z,E_{ab}y\rangle=\langle E_{ba}z,y\rangle$. This follows from D40, the definition of `polarisation`, and D43. The cases $a=b$ and $a\ne b$ are treated separately.
* **Conclusion.** Let $y$ lie in $\mathrm{perpInDegree}\,j\,G$. Then $E_{ab}y$ has degree $\le j$. For $z\in\mathrm{polyDegreeLE}\,j\sqcap N$, we have $\langle z,E_{ab}y\rangle=\langle E_{ba}z,y\rangle$. Moreover $E_{ba}z$ has degree $\le j$ (the degree preservation applied with $b,a$) and lies in $G$ by `hN`. Hence $\langle E_{ba}z,y\rangle=0$.
