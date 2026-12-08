---
module: "src/Lib/DiscreteSeries/Theta/CasimirComparison.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0bf39c4d47d7af0003488d555a18688df853cc3ddfd2a5d90a1f02bf883bf7f5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 3, "verified": 1, "wrong": 25}
---

# Setting

Everything is in the namespace `New`, with `Finset` and `Fock` opened. I write $|X|$ for `Fintype.card X`, $n_R=|R|$ and $n_C=|C|$.

The module has two sections.
- **`SumsOfSquares`** contains D1–D6. From D3 on it fixes a type `n : Type` (in `Type`, not a larger universe) with `Fintype n`.
- **`Casimir`** contains D7–D29.

**Ambient variables of `Casimir`.**
- `R C ι : Type`, each in `Type`.
- Instances `Fintype R`, `DecidableEq R`, `Fintype C`.
- Sign functions `ε : R → ℤˣ` and `ε' : C → ℤˣ`.

**Added after D9.** From D10 on the section additionally assumes `DecidableEq C`, a type `A : Type*` (any universe), and `Ring A`, `Algebra ℂ A`.

**Modules.** In D12 and D13 the module `M : Type*` has `AddCommGroup M` and `Module ℂ M`.

**The pair `T`.** From D14 through D28 the declarations sit in `namespace FockDualPair` with an explicit variable `T : FockDualPair ε ε' ι`. `T` is an argument only where it occurs in the statement. Some declarations omit some of the instance assumptions; this is noted below.

**Conventions.**
- `twoRho l ⊤` uses the always-true relation.
- Decidability needed for sums and conditionals is supplied classically where required.
- All definitions in the Casimir section (D12, D14–D18) are noncomputable.
- Numerals and cardinalities are cast into ℤ or ℂ as needed.
- $\delta_{ab}$ denotes the indicator of $a=b$.
- "$\cdot 1$" means a scalar times the identity endomorphism (or the unit of $A$).

---

## D1. `New.three_mul_sum_range_two_mul_sub_sq`

For $c\in\mathbb Z$ and $d\in\mathbb N$, in ℤ:
$$3\sum_{k=0}^{d-1}(2k-c)^2 = 2d(d-1)(2d-1)-6c\,d(d-1)+3d\,c^2 .$$

*Proof.* Induction on $d$. The base case is trivial by simplification. In the inductive step, peel off the last summand with `sum_range_succ`, distribute the factor 3, and substitute the inductive hypothesis. The remaining polynomial identity in $c,d$ is discharged by `grind`.

## D2. `New.three_mul_sum_sq_of_injOn`

Let `α : Type*`, `s : Finset α`, `f : α → ℤ`. Hypotheses, in order:
1. $f$ is injective on $s$.
2. For every $i\in s$, $f(i)+\#s-1$ is even.
3. For every $i\in s$, $|f(i)|<\#s$.

Conclusion: $3\sum_{i\in s}f(i)^2=\#s\,(\#s^2-1)$.

*Proof.* Put $g(k)=2k-(\#s-1)$ for $k\in\mathbb N$; $g$ is injective.
1. The image $f(s)$ lies in $g(\{0,\dots,\#s-1\})$. For $i\in s$, evenness gives $f(i)=2k-(\#s-1)$ for an integer $k$. The bound $|f(i)|<\#s$ forces $0\le k<\#s$, so one may use `k.toNat`.
2. Both images have $\#s$ elements, by injectivity of $f$ on $s$ and of $g$. Hence they are equal.
3. Rewrite the sum over $s$ as a sum over $f(s)$, then over $g(\mathrm{range}\,\#s)$, then over $\mathrm{range}\,\#s$, using `sum_image`.
4. Apply D1 with $c=\#s-1$, $d=\#s$ and conclude by a linear combination.

## D3. `New.three_mul_sum_twoRho_sq`

For `l : n → ℤ` injective, in ℤ:
$$3\sum_{i}\big(\mathrm{twoRho}\,l\,\top\,i\big)^2=|n|\,(|n|^2-1).$$

*Proof.* Classical.
1. By `card_lt_add_card_gt_add_one`, for each $i$: $\#\{j:l_j<l_i\}+\#\{j:l_i<l_j\}+1=|n|$.
2. Unfolding `twoRho` gives $\mathrm{twoRho}\,l\,\top\,i=\#\{j:l_j<l_i\}-\#\{j:l_i<l_j\}$.
3. $\mathrm{twoRho}\,l\,\top$ is injective. If $l_a<l_b$, then `twoRho_lt_twoRho` gives different values. If $l_a=l_b$, use injectivity of $l$. The case $l_b<l_a$ is symmetric.
4. Parity: $\mathrm{twoRho}\,l\,\top\,i+|n|-1$ is even, with witness $\#\{j:l_j<l_i\}$, by steps 1 and 2.
5. Bound: $|\mathrm{twoRho}\,l\,\top\,i|<|n|$, from steps 1 and 2 by `grind`.
6. Apply D2 with $s$ the whole type and $f=\mathrm{twoRho}\,l\,\top$.

## D4. `New.sum_twoRho_eq_zero`

For `l : n → ℤ`, a relation `r` on `n` with decidable instances, and `hr`: $r(i,j)\Rightarrow r(j,i)$ for all $i,j$:
$$\sum_i\mathrm{twoRho}\,l\,r\,i=0 .$$

*Proof.* Unfold `twoRho`, split the sum of differences, and write each filter cardinality as a sum of indicators. The goal becomes equality of
$$\sum_i\sum_j[r(i,j)\wedge l_j<l_i]\quad\text{and}\quad\sum_i\sum_j[r(i,j)\wedge l_i<l_j].$$
Interchange the order of summation (`sum_comm`) on one side and compare termwise, using the symmetry hypothesis to replace $r(j,i)$ by $r(i,j)$.

## D5. `New.HCParam.HasGap.two_mul_sum_lowestKType`

For `ε : n → ℤˣ`, `l : HCParam ε`, implicit `h : ℕ`, and `hg : l.HasGap h`, in ℤ:
$$2\sum_i l.\mathrm{lowestKType}\,i=\sum_i l_i .$$

*Proof.*
1. The sum over $i$ of $\mathrm{twoRho}\,l$ for the relation $\varepsilon_i\ne\varepsilon_j$ vanishes, by D4 (the relation is symmetric).
2. The same sum for the relation $\varepsilon_i=\varepsilon_j$ vanishes, by D4.
3. Multiply through by 2 and use `two_mul_lowestKType hg`. This gives $2\,\mathrm{lowestKType}_i=l_i+\mathrm{twoRho}_{\ne}-\mathrm{twoRho}_{=}$.
4. Split the sums; the two `twoRho` sums vanish.

## D6. `New.HCParam.HasGap.casimirValue_sub_centre`

For `ε`, `l : HCParam ε`, `h : ℕ` implicit, `hg : l.HasGap h`, and `w : ℂ`, the following holds in ℂ, with the real number `casimirValue` cast to ℂ:
$$\kappa_l-2w\sum_a\mathrm{lowestKType}\,l\,a+|n|\,w^2=\sum_a\Big(\frac{l_a}{2}-w\Big)^2-\frac{|n|(|n|^2-1)}{12}.$$

*Proof.*
1. From D3 applied to `hg.injective` and cast to ℂ: $3\sum_a(\mathrm{twoRho}\,l\,\top\,a)^2=|n|(|n|^2-1)$.
2. From D5 cast to ℂ: $2\sum_a\mathrm{lowestKType}_a=\sum_a l_a$.
3. By definition of `casimirValue`: $\kappa_l=\big(\sum_a l_a^2-\sum_a\mathrm{twoRho}_a^2\big)/4$.
4. Expand $(l_a/2-w)^2=l_a^2/4-wl_a+w^2$ and sum over $a$.
5. Substitute into the goal and finish by a linear combination: $-w$ times step 2, minus step 1 divided by 12.

---

## D7. `New.FockDualPair.centredParam_injective`

Omits `Fintype R` and `DecidableEq R`. Given `T : FockDualPair ε ε' ι` (explicit), implicit `l : HCParam ε`, and `hl : l` injective, the map $r\mapsto T.\mathrm{centredParam}\,l\,r$ is injective.

*Proof.* By definition $\mathrm{centredParam}\,l\,r=l_r-2\gamma+|C|$ with $\gamma=T.\mathrm{rowShift}$. If two values agree, simplification gives $l_a=l_b$; then apply `hl`.

## D8. `New.IsMatch.three_mul_sum_sq_sub_of_le`

Implicit: `T`, `l : HCParam ε`, `l' : HCParam ε'`. Hypotheses: `hm : IsMatch T l l'` and `h_le : |C| ≤ |R|`. Conclusion in ℤ:
$$3\Big(\sum_r\big(T.\mathrm{centredParam}\,l\,r\big)^2-\sum_c\big(T.\mathrm{swap}.\mathrm{centredParam}\,l'\,c\big)^2\Big)=(n_R-n_C)\big((n_R-n_C)^2-1\big).$$

*Proof.*
1. **Every column is matched in the weak sense.** For each $c$ there is $r$ with $\mathrm{centredParam}\,l\,r=-\mathrm{swap.centredParam}\,l'\,c$. Indeed, `hm.right c` gives either a matched pair $(r,c)$, whose first condition is exactly this equation, or $|\mathrm{swap.centredParam}\,l'\,c|<n_C-n_R\le 0$. The latter is impossible, since an absolute value is nonnegative. Choose such an $r=m(c)$ for each $c$.
2. **Injectivity.** $\mathrm{centredParam}\,l$ is injective by D7 and the injectivity in `hm.hasGap_row`. $m$ is injective. If $m(c)=m(c')$, then the negatives of the two swapped centred parameters coincide. D7 for `T.swap` with `hm.hasGap_column.injective` then gives $c=c'$.
3. **Free rows.** Let `free` be the complement of the image of $m$. Then $\#\mathrm{free}=n_R-n_C$.
4. **Splitting the sum.** $\sum_r(\mathrm{centredParam}\,l\,r)^2=\sum_c(\mathrm{swap.centredParam}\,l'\,c)^2+\sum_{r\in\mathrm{free}}(\mathrm{centredParam}\,l\,r)^2$. On the image of $m$ one reindexes by $m$ and uses that squares of opposite numbers agree.
5. **Bound on free rows.** For $r\in\mathrm{free}$, $|\mathrm{centredParam}\,l\,r|<\#\mathrm{free}$. Otherwise `hm.left r` provides a matched column $c$ with $\mathrm{centredParam}\,l\,r=-\mathrm{swap.centredParam}\,l'\,c=\mathrm{centredParam}\,l\,(m(c))$. Injectivity gives $m(c)=r$, contradicting $r\in\mathrm{free}$.
6. **Parity on free rows.** $\mathrm{centredParam}\,l\,r+\#\mathrm{free}-1=(l_r+n_R-1)-2\gamma$. The first term is even by the parity field of `hm.hasGap_row`, so the whole is even, with witness $k-\gamma$ where $l_r+n_R-1=2k$.
7. Cancel the common sum and apply D2 to `free` with $f=\mathrm{centredParam}\,l$.

## D9. `New.IsMatch.three_mul_sum_sq_sub`

Same as D8 but with the additional assumption `DecidableEq C` and without `h_le`: the same identity, in ℤ, holds for any `hm : IsMatch T l l'`.

*Proof.* Split by `le_total` on $|C|$ and $|R|$.
- If $|C|\le|R|$, apply D8.
- Otherwise apply D8 to `hm.swap : IsMatch T.swap l' l`, with the inequality $|R|\le|C|$. Since `swap_swap` identifies `T.swap.swap` with `T`, this gives
$$3\Big(\sum_c(\mathrm{swap.centredParam}\,l'\,c)^2-\sum_r(\mathrm{centredParam}\,l\,r)^2\Big)=(n_C-n_R)\big((n_C-n_R)^2-1\big).$$
Negating (a linear combination with coefficient $-1$) gives the claim.

## D10. `New.sum_add_scalar_mul_add_scalar`

For `F : R → R → A` and `t : ℂ`:
$$\sum_a\sum_b\big(F_{ab}+\delta_{ab}\,t\cdot1\big)\big(F_{ba}+\delta_{ba}\,t\cdot1\big)=\sum_a\sum_bF_{ab}F_{ba}+(2t)\cdot\sum_aF_{aa}+(n_R\,t^2)\cdot1 .$$

*Proof.* First prove the termwise identity
$$\big(F_{ab}+\delta_{ab}t\cdot1\big)\big(F_{ba}+\delta_{ba}t\cdot1\big)=F_{ab}F_{ba}+\delta_{ab}\big((2t)F_{aa}+t^2\cdot 1\big).$$
For $a=b$, expand by distributivity, move scalars through products, and close by `module`. For $a\neq b$, simplify. Then sum over $a,b$ using additivity, the sum of an indicator, the sum of a constant and the cardinality of the universe, and finish with `module`.

## D11. `New.sum_mul_eq_normal_order`

For `x d : R → C → A` with the commutation hypothesis
$$d_{rc}\,x_{rc'}=x_{rc'}\,d_{rc}+\delta_{cc'}\cdot1\qquad(\forall r,c,c'),$$
the following holds, with scalars in ℂ:
$$\sum_a\sum_b\Big(\sum_cx_{ac}d_{bc}+\delta_{ab}\tfrac{n_C}{2}\cdot1\Big)\Big(\sum_cx_{bc}d_{ac}+\delta_{ba}\tfrac{n_C}{2}\cdot1\Big)$$
$$=\sum_a\sum_b\sum_c\sum_{c'}x_{ac}x_{bc'}d_{bc}d_{ac'}+(n_R+n_C)\cdot\sum_r\sum_cx_{rc}d_{rc}+\Big(\tfrac{n_Rn_C^2}{4}\Big)\cdot1 .$$

*Proof.*
1. Reordering one pair: $x_{ac}d_{bc}\,x_{bc'}d_{ac'}=x_{ac}x_{bc'}d_{bc}d_{ac'}+\delta_{cc'}\,x_{ac}d_{ac'}$. Reassociate, apply the hypothesis to $d_{bc}x_{bc'}$, and split the conditional by `noncomm_ring`.
2. Sum this identity: $\sum_a\sum_b(\sum_cx_{ac}d_{bc})(\sum_cx_{bc}d_{ac})=\sum_a\sum_b\sum_c\sum_{c'}x_{ac}x_{bc'}d_{bc}d_{ac'}+n_R\cdot\sum_r\sum_cx_{rc}d_{rc}$. This uses expansion of the product of sums and the sum of a constant over $R$.
3. Rewrite the left side with D10 for $F_{ab}=\sum_cx_{ac}d_{bc}$ and $t=n_C/2$. Insert step 2 and finish with `module`.

---

## D12. `New.GlModule.centredCasimir`

Noncomputable definition. Parameters: implicit `M : Type*` with `AddCommGroup M` and `Module ℂ M`; explicit `ρ : GlModule R M`; explicit `w : ℂ`. It is the endomorphism of $M$
$$\sum_{a\in R}\sum_{b\in R}\big(E_{ab}-\delta_{ab}\,w\cdot 1\big)\big(E_{ba}-\delta_{ba}\,w\cdot1\big),$$
where $E_{ab}$ is `ρ.E a b`, the action of the matrix unit, and the product is composition.

## D13. `New.GlModule.centredCasimir_apply`

For `ρ : GlModule R M`, `w : ℂ`, implicit `ν : R → ℤ` and `v : M`, and `hv`: $E_{aa}v=\nu_a v$ for every $a$:
$$\mathrm{centredCasimir}_w(\rho)\,v=\mathrm{casimirK}_1(\rho)\,v-\Big(2w\sum_a\nu_a\Big)v+(n_R\,w^2)\,v .$$
Here `casimirK 1` is the Casimir for the constant sign function 1, i.e. the sum of $E_{ab}E_{ba}$ over all pairs.

*Proof.*
1. By unfolding `casimir`, $\mathrm{casimirK}_1=\sum_a\sum_bE_{ab}E_{ba}$, since every pair satisfies the relation.
2. As operators, $\mathrm{centredCasimir}_w=\mathrm{casimirK}_1+(2\cdot(-w))\sum_aE_{aa}+(n_R(-w)^2)\cdot1$. This is D10 with $F=E$ and $t=-w$, after rewriting subtraction as addition of a negative.
3. Apply to $v$, use `hv`, pull scalars out of the sum, and conclude with `module`.

## D14. `New.FockDualPair.centre`

Noncomputable definition. For `T : FockDualPair ε ε' ι`, a complex number:
$$T.\mathrm{centre}=T.\mathrm{rowShift}-\frac{|C|}{2}.$$

## D15. `New.FockDualPair.raise`

Noncomputable abbreviation. For `T` and explicit `r : R`, `c : C`: the endomorphism of $\mathbb C[X_i]_{i\in\iota}$ given by `raiseOp` for the sign function `T.indexSign`, at the variable index $T.\mathrm{varEquiv}(r,c)$.

## D16. `New.FockDualPair.lower`

Noncomputable abbreviation. As D15, with `lowerOp` in place of `raiseOp`.

## D17. `New.FockDualPair.quarticOp`

Noncomputable definition. The endomorphism of `MvPolynomial ι ℂ`
$$\sum_{a\in R}\sum_{b\in R}\sum_{c\in C}\sum_{c'\in C}\mathrm{raise}_{a,c}\,\mathrm{raise}_{b,c'}\,\mathrm{lower}_{b,c}\,\mathrm{lower}_{a,c'},$$
with the product being composition in the displayed order.

## D18. `New.FockDualPair.quadraticOp`

Noncomputable definition. The endomorphism $\sum_{r\in R}\sum_{c\in C}\mathrm{raise}_{r,c}\,\mathrm{lower}_{r,c}$.

## D19. `New.FockDualPair.lower_mul_raise`

Omits `Fintype R` and `Fintype C`. For $r,r'\in R$, $c,c'\in C$:
$$\mathrm{lower}_{r,c}\,\mathrm{raise}_{r',c'}=\mathrm{raise}_{r',c'}\,\mathrm{lower}_{r,c}+\begin{cases}1&r=r'\text{ and }c=c'\\0&\text{otherwise.}\end{cases}$$

*Proof.* Work classically and compare the two operators on an arbitrary polynomial $P$. Split on the condition and simplify using `Fock.lowerOp_raiseOp`. That lemma gives a correction term $[a=b]P$ for the two variable indices; since `varEquiv` is a bijection, equality of the indices is equivalent to $r=r'\wedge c=c'$.

## D20. `New.FockDualPair.lower_mul_lower`

Omits `Fintype R`, `DecidableEq R`, `Fintype C`, `DecidableEq C`. For all $r,r',c,c'$: $\mathrm{lower}_{r,c}\mathrm{lower}_{r',c'}=\mathrm{lower}_{r',c'}\mathrm{lower}_{r,c}$.

*Proof.* Work classically; apply `Fock.lowerOp_comm` to each polynomial.

## D21. `New.FockDualPair.sum_columns_eq_quarticOp`

Omits `DecidableEq R` and `DecidableEq C`.
$$\sum_{c}\sum_{c'}\sum_{a}\sum_{b}\mathrm{raise}_{a,c}\,\mathrm{raise}_{b,c'}\,\mathrm{lower}_{a,c'}\,\mathrm{lower}_{b,c}=T.\mathrm{quarticOp}.$$

*Proof.*
1. Rewrite the iterated sums as sums over $C\times C$ and $R\times R$ with `Fintype.sum_prod_type`. Reassociate and use D20 to swap the two `lower` factors.
2. Interchange the order of summation (`sum_comm`).
3. Unfold `quarticOp`.

## D22. `New.FockDualPair.sign_mul_sign`

This statement does not involve `T`. For `n : Type*`, `δ : n → ℤˣ`, `s : ℤˣ`, `a b : n`, in ℂ:
$$\big(\text{1 if }\delta_a=\delta_b\text{, else }s\big)\cdot\big(\text{1 if }\delta_b=\delta_a\text{, else }s\big)=1 .$$

*Proof.* If $\delta_a=\delta_b$, simplify. Otherwise both conditions fail and the product is $s\cdot s$ cast to ℂ. This is 1 by `Int.units_coe_mul_self`.

## D23. `New.FockDualPair.oscRows_E_sub_centre`

For $a,b\in R$, in `End ℂ (MvPolynomial ι ℂ)`, with $\sigma=T.\mathrm{globalSign}$ cast to ℂ:
$$T.\mathrm{oscRows}.E_{ab}-\delta_{ab}\,T.\mathrm{centre}\cdot1=s_{ab}\cdot\Big(\sum_{c}\mathrm{raise}_{a,c}\,\mathrm{lower}_{b,c}+\delta_{ab}\tfrac{|C|}{2}\cdot1\Big),$$
where $s_{ab}=1$ if $\varepsilon_a=\varepsilon_b$ and $s_{ab}=\sigma$ otherwise.

*Proof.*
1. Unfolding `oscRows_E`, `oscRowsUnit` and `glOp` (which is `raiseOp` composed with `lowerOp`): $E_{ab}=s_{ab}\sum_c\mathrm{raise}_{a,c}\mathrm{lower}_{b,c}+\delta_{ab}\,\mathrm{rowShift}\cdot1$.
2. Rewrite with this. If $a=b$, then $s_{aa}=1$; unfold `centre` and finish with `module`. If $a\ne b$, simplify.

## D24. `New.FockDualPair.swap_oscRows_E_sub_centre`

For $a,b\in C$, with $s'_{ab}=1$ if $\varepsilon'_a=\varepsilon'_b$ and $\sigma$ otherwise:
$$T.\mathrm{swap.oscRows}.E_{ab}-\delta_{ab}\,T.\mathrm{swap.centre}\cdot1=-s'_{ab}\cdot\Big(\sum_{r}\mathrm{raise}_{r,b}\,\mathrm{lower}_{r,a}+\delta_{ba}\tfrac{|R|}{2}\cdot1\Big).$$

*Proof.*
1. By `swap_oscRows_E`: $E_{ab}=-s'_{ab}\sum_r\mathrm{lower}_{r,a}\mathrm{raise}_{r,b}+\delta_{ab}\,\mathrm{columnShift}\cdot1$.
2. By definition, $T.\mathrm{swap.centre}=\mathrm{columnShift}-|R|/2$.
3. Rewrite each $\mathrm{lower}_{r,a}\mathrm{raise}_{r,b}$ with D19. The condition $r=r\wedge a=b$ reduces to $a=b$. Summing the constant correction over $r$ yields $|R|$ copies.
4. For $a=b$ finish with `module`; for $a\ne b$ simplify.

## D25. `New.FockDualPair.centredCasimir_oscRows`

Writing $\Omega_w$ for `centredCasimir w` of `T.oscRows`:
$$\Omega_{T.\mathrm{centre}}=T.\mathrm{quarticOp}+(n_R+n_C)\cdot T.\mathrm{quadraticOp}+\frac{n_Rn_C^2}{4}\cdot 1 .$$

*Proof.*
1. From D19: $\mathrm{lower}_{r,c}\mathrm{raise}_{r,c'}=\mathrm{raise}_{r,c'}\mathrm{lower}_{r,c}+\delta_{cc'}$.
2. By D23, each factor of $\Omega$ is a sign $s_{ab}$ times an unsigned expression. By `smul_mul_smul_comm` and D22, the two signs multiply to 1. So
$$\Omega_{T.\mathrm{centre}}=\sum_a\sum_b\Big(\sum_c\mathrm{raise}_{a,c}\mathrm{lower}_{b,c}+\delta_{ab}\tfrac{n_C}{2}\Big)\Big(\sum_c\mathrm{raise}_{b,c}\mathrm{lower}_{a,c}+\delta_{ba}\tfrac{n_C}{2}\Big).$$
3. Apply D11 with $x=\mathrm{raise}$, $d=\mathrm{lower}$, and unfold `quarticOp` and `quadraticOp`.

## D26. `New.FockDualPair.centredCasimir_swap_oscRows`

Writing $\Omega'_w$ for `centredCasimir w` of `T.swap.oscRows`:
$$\Omega'_{T.\mathrm{swap.centre}}=T.\mathrm{quarticOp}+(n_R+n_C)\cdot T.\mathrm{quadraticOp}+\frac{n_R^2n_C}{4}\cdot1 .$$

*Proof.*
1. From D19: for $c\in C$ and $r,r'\in R$, $\mathrm{lower}_{r,c}\mathrm{raise}_{r',c}=\mathrm{raise}_{r',c}\mathrm{lower}_{r,c}+\delta_{rr'}$.
2. $\sum_c\sum_r\mathrm{raise}_{r,c}\mathrm{lower}_{r,c}=\mathrm{quadraticOp}$ by `sum_comm`.
3. By D24, `smul_mul_smul_comm`, `neg_mul_neg` and D22, the signs cancel and
$$\Omega'=\sum_a\sum_b\Big(\sum_r\mathrm{raise}_{r,b}\mathrm{lower}_{r,a}+\delta_{ba}\tfrac{n_R}{2}\Big)\Big(\sum_r\mathrm{raise}_{r,a}\mathrm{lower}_{r,b}+\delta_{ab}\tfrac{n_R}{2}\Big),\quad a,b\in C.$$
4. Reorder the sums, then apply D11 with $R$ and $C$ exchanged: $x_{c,r}=\mathrm{raise}_{r,c}$, $d_{c,r}=\mathrm{lower}_{r,c}$. The quartic term is then exactly the left side of D21, so it equals `quarticOp`. The quadratic term is `quadraticOp` by step 2. Finish with `module`.

## D27. `New.FockDualPair.centredCasimir_swap_oscRows_eq_add`

$$\Omega'_{T.\mathrm{swap.centre}}=\Omega_{T.\mathrm{centre}}+\frac{n_Rn_C(n_R-n_C)}{4}\cdot1 .$$

*Proof.* Rewrite both sides with D26 and D25. What remains is a difference of scalar multiples of the identity, equal to $n_Rn_C(n_R-n_C)/4$; this is closed by `module`.

## D28. `New.FockDualPair.sum_centredParam_sq`

Omits `DecidableEq R` and `DecidableEq C`. For `l : HCParam ε`, in ℂ:
$$\sum_r\big(T.\mathrm{centredParam}\,l\,r\big)^2=4\sum_r\Big(\frac{l_r}{2}-T.\mathrm{centre}\Big)^2.$$

*Proof.* Move the 4 into the sum and compare termwise. Unfold `centre` and push the integer casts into ℂ. The identity $l_r-2\gamma+|C|=2\big(l_r/2-(\gamma-|C|/2)\big)$ is closed by `ring`.

## D29. `New.IsMatch.centred_casimirValue_eq`

For implicit `T`, `l : HCParam ε`, `l' : HCParam ε'` and `hm : IsMatch T l l'`, in ℂ:
$$\sum_r\Big(\frac{l_r}{2}-T.\mathrm{centre}\Big)^2-\frac{n_R(n_R^2-1)}{12}+\frac{n_Rn_C(n_R-n_C)}{4}=\sum_c\Big(\frac{l'_c}{2}-T.\mathrm{swap.centre}\Big)^2-\frac{n_C(n_C^2-1)}{12}.$$

*Proof.*
1. D9, cast to ℂ, gives $3\big(\sum_r\mathrm{centredParam}\,l\,r^2-\sum_c\mathrm{swap.centredParam}\,l'\,c^2\big)=(n_R-n_C)((n_R-n_C)^2-1)$.
2. Rewrite the two sums in this identity by D28, once for `T` and once for `T.swap`.
3. The claim follows as a linear combination of the resulting identity, divided by 12.
