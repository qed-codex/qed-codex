---
module: "src/Lib/ClassField/HeckeCharacter/SplittingCharacters.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "81e2eb4eca3d3b0f0c528f756889c13f264024dc53b963974428ae04018113e0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 4, "verified": 11, "wrong": 0}
---

# Setting

- The module lies in a noncomputable section, inside the namespace `New`. The namespaces `New.WeilData` and `Fintype` are open. Hence $\upsilon$ denotes the splitting character `New.SplittingChar.υ`, a Hecke character of $E$, and $\operatorname{card} n$ denotes the cardinality of a finite type $n$.
- Ambient variables: a field $E$ lying in `Type` (not an arbitrary universe) with a `CMType` structure. This structure includes the CM number field structure and the chosen complex embeddings $\Phi$.
- From D3 onward there is also an ambient `WeilData E` structure. D1 and D2 do not use it.
- In the namespace `New.AutChar`, the module fixes implicit variables $\nu,\nu'$ in `AutChar E`, $\chi$ in `HeckeChar E`, and $k,l\in\mathbb N$.
- `HeckeChar E` is the group of continuous circle-valued characters of the idele group $(\mathbb A_E)^\times$ that are trivial on principal ideles. Its elements are evaluated through their underlying character, and the group law is pointwise multiplication. `AutChar E` is the group of continuous circle-valued characters of the norm-one adeles $\mathrm{unitary}(\mathbb A_E)$ that are trivial on the elements coming from $E$.
- `divStar` is the continuous homomorphism $(\mathbb A_E)^\times\to\mathrm{unitary}(\mathbb A_E)$, $x\mapsto x\,\overline{x^{-1}}$.
- `AutChar.baseChange` is the group homomorphism $\nu\mapsto\nu\circ\mathrm{divStar}$ from `AutChar E` to `HeckeChar E`.
- `AutChar.spaceChar a k` is the Hecke character $\mathrm{baseChange}(a)\cdot(\upsilon^{-1})^k$.
- The bar (`star`) on ideles is the involution induced from the star on $\mathbb A_E$.

## D1. `New.divStar_eq_iff`

Implicit arguments: an idele $y\in(\mathbb A_E)^\times$ and a norm-one adele $u\in\mathrm{unitary}(\mathbb A_E)$.

Statement: $\mathrm{divStar}(y)=u$ if and only if $y=u\cdot\bar y$ as elements of $\mathbb A_E$.

Proof. Equality in the subtype is equality of underlying adeles. By `New.coe_divStar`, the underlying adele of $\mathrm{divStar}(y)$ is $y\cdot\overline{y^{-1}}$. The claim is then the general fact `Units.mul_inv_eq_iff_eq_mul`, applied to the unit $\bar y$.

## D2. `New.divStar_eq_one_iff`

Implicit argument: an idele $x$.

Statement: $\mathrm{divStar}(x)=1\iff\bar x=x$.

Proof. Apply D1 with $u=1$. The coercion of $1$ is $1$, and $1\cdot\bar x=\bar x$. So the condition becomes $x=\bar x$ as adeles. Equality of units is equality of their underlying adeles, and `Units.coe_star` says that the underlying adele of the star of a unit is the star of the underlying adele. After using symmetry of equality, this is exactly $\bar x=x$.

## D3. `New.HeckeChar.exists_baseChange_eq`

Hypotheses, with `WeilData E` in force: an implicit Hecke character $\xi$, and a hypothesis `h_fixed` saying that $\xi(x)=1$ for every idele $x$ with $\bar x=x$.

Conclusion: there exists $\nu\in\mathrm{AutChar}\,E$ with $\mathrm{baseChange}(\nu)=\xi$.

Proof.
1. Let $f$ be the underlying monoid homomorphism of `divStar`. It is continuous.
2. Topological facts are established as follows.
   - The opposite of $\mathbb A_E$ is second countable, since it is homeomorphic to $\mathbb A_E$.
   - The unit group $(\mathbb A_E)^\times$ is second countable, because it embeds topologically into a product.
   - $\mathrm{unitary}(\mathbb A_E)$ is locally compact, because it is a closed subset of $\mathbb A_E$.
3. By `New.divStar_surjective`, $f$ is surjective. The source is σ-compact and the target locally compact, so $f$ is an open map. A continuous open surjection is a quotient map.
4. By `h_fixed` and D2, $\ker f\le\ker\xi$.
5. Hence $\xi$ factors through $f$. This gives a homomorphism $\nu:\mathrm{unitary}(\mathbb A_E)\to\mathrm{Circle}$ with $\nu(f(x))=\xi(x)$ for all ideles $x$.
6. $\nu$ is continuous: its composite with the quotient map $f$ is $\xi$, which is continuous.
7. $\nu$ is trivial on rational points. Let $u\in\mathrm{unitary}(\mathbb A_E)$ be the image of some $a\in E$ under `New.toAdele`.
   - Then $a\bar a=1$. Indeed `toAdele` is injective, it respects products, it commutes with star by `New.star_toAdele`, and $u\bar u=1$.
   - By `New.exists_eq_mul_star`, applied with `New.WeilData.j_ne_zero` and the identity $\bar j=-j$, there is $b\neq0$ in $E$ with $b=a\bar b$.
   - Let $y$ be the principal idele attached to $b$, that is, the unit of $\mathbb A_E$ obtained from $b\ne0$ via `toAdele`. By D1 and the relations above, $f(y)=u$.
   - Therefore $\nu(u)=\xi(y)=1$, because $\xi$ is trivial on principal ideles.
8. Together, steps 5–7 give an element $\nu$ of `AutChar E`. Its base change agrees with $\xi$ at every idele, by the factorisation identity of step 5. Hence $\mathrm{baseChange}(\nu)=\xi$.

## D4. `New.HeckeChar.exists_baseChange_iff`

For an implicit Hecke character $\xi$:
$$\big(\exists\,\nu\in\mathrm{AutChar}\,E,\ \mathrm{baseChange}(\nu)=\xi\big)\iff\forall x\in(\mathbb A_E)^\times,\ \bar x=x\to\xi(x)=1.$$

Proof. The direction ($\Leftarrow$) is D3. For ($\Rightarrow$), suppose $\xi=\mathrm{baseChange}(\nu)$ and $\bar x=x$. Then $\xi(x)=\nu(\mathrm{divStar}\,x)$. By D2, $\mathrm{divStar}\,x=1$, and a character takes the value $1$ at $1$.

## D5. `New.HeckeChar.IsSplitting` (definition)

Parameters, both explicit: a Hecke character $\chi$ and a natural number $k$. The definition is a proposition: for every idele $x$ with $\bar x=x$, one has $\chi(x)=\upsilon(x)^k$. The power is taken in `Circle`.

## D6. `New.AutChar.spaceChar_eq_iff`

For $\nu\in\mathrm{AutChar}\,E$, $\chi\in\mathrm{HeckeChar}\,E$ and $k\in\mathbb N$:
$$\nu.\mathrm{spaceChar}\,k=\chi\iff\mathrm{baseChange}(\nu)=\chi\cdot\upsilon^k.$$

Proof. Unfolding, the left side reads $\mathrm{baseChange}(\nu)\cdot(\upsilon^{-1})^k=\chi$. Since $(\upsilon^{-1})^k=(\upsilon^k)^{-1}$ (`inv_pow`), the equivalence is the group-theoretic rule that $a\,b^{-1}=c\iff a=c\,b$ (`mul_inv_eq_iff_eq_mul`).

## D7. `New.HeckeChar.isSplitting_iff`

For a Hecke character $\chi$ and $k\in\mathbb N$: $\chi$ is a splitting with exponent $k$ if and only if there exists a unique $\nu\in\mathrm{AutChar}\,E$ with $\nu.\mathrm{spaceChar}\,k=\chi$.

Proof.
1. For $\bar x=x$ we have $\upsilon(x)^{-1}=\upsilon(x)$. This follows from the field `υ_star` of the splitting character, which gives $\upsilon(\bar x)=\upsilon(x)^{-1}$, together with $\bar x=x$.
2. Unique existence of $\nu$ is equivalent to the condition $(\chi\upsilon^k)(x)=1$ for all $x$ with $\bar x=x$.
   - By D6, the condition on $\nu$ becomes $\mathrm{baseChange}(\nu)=\chi\upsilon^k$.
   - Since `baseChange` is injective (`New.AutChar.baseChange_injective`), unique existence of such a $\nu$ is the same as membership of $\chi\upsilon^k$ in the range of `baseChange`.
   - By D4, this is the stated condition on fixed ideles.
3. It remains to compare this with the definition of `IsSplitting`, one idele $x$ at a time. The identity $\chi(x)=\upsilon(x)^k$ is equivalent to $\chi(x)\cdot\upsilon(x)^k=1$. Here the value of the $k$-th power of the character $\upsilon$ at $x$ is the $k$-th power of $\upsilon(x)$ (`ContinuousMonoidHom.pow_apply`). The equivalence uses the characterisation of a product being $1$ as one factor being the inverse of the other, `inv_pow`, and step 1.

## D8. `New.HeckeChar.IsSplitting.autChar` (definition)

Implicit parameters: $\chi$ and $k$. Explicit parameter: a proof $h$ that $\chi$ is a splitting with exponent $k$. The value is an element of `AutChar E`: the witness chosen (by `Exists.choose`) from the existence part of the unique-existence statement given by D7 applied to $h$.

## D9. `New.AutChar.spaceChar_autChar`

For a proof `h_split` that $\chi$ is a splitting with exponent $k$: $(h_{\rm split}.\mathrm{autChar}).\mathrm{spaceChar}\,k=\chi$.

Proof. This is the defining property of the chosen witness, namely the first component of the specification of the `choose` of D8 (obtained from the unique-existence statement of D7).

## D10. `New.AutChar.spaceChar_mul`

For $\nu,\nu'\in\mathrm{AutChar}\,E$ and $k,l\in\mathbb N$:
$$(\nu\nu').\mathrm{spaceChar}(k+l)=\nu.\mathrm{spaceChar}\,k\cdot\nu'.\mathrm{spaceChar}\,l.$$

Proof. Unfold `spaceChar` on the left. Use multiplicativity of `baseChange` and the law $(\upsilon^{-1})^{k+l}=(\upsilon^{-1})^k(\upsilon^{-1})^l$. Rearrange the four factors using commutativity of the group (`mul_mul_mul_comm`). The result is the definition of the two `spaceChar` factors on the right.

## D11. `New.AutChar.spaceChar_inv_mul_upsilonU1_pow`

For $\nu\in\mathrm{AutChar}\,E$ and $k\in\mathbb N$:
$$(\nu^{-1}\cdot\mathrm{upsilonU1}^k).\mathrm{spaceChar}\,k=(\nu.\mathrm{spaceChar}\,k)^{-1}.$$

Proof. Unfold `spaceChar` and use that `baseChange` is a homomorphism, so it commutes with products, inverses and powers. Use `New.WeilData.baseChange_upsilonU1`, which says $\mathrm{baseChange}(\mathrm{upsilonU1})=\upsilon^2$. The left side becomes $\mathrm{baseChange}(\nu)^{-1}\,\upsilon^{2k}\,\upsilon^{-k}$ and the right side is $\mathrm{baseChange}(\nu)^{-1}\,\upsilon^{k}$. These agree because `HeckeChar E` is a commutative group (verified by the `group` tactic).

## D12. `New.AutChar.spaceChar_add_two_mul`

For $\nu\in\mathrm{AutChar}\,E$ and $k,l\in\mathbb N$:
$$(\nu\cdot\mathrm{upsilonU1}^l).\mathrm{spaceChar}(k+2l)=\nu.\mathrm{spaceChar}\,k.$$

Proof. Unfold `spaceChar`, and use that `baseChange` is a homomorphism together with $\mathrm{baseChange}(\mathrm{upsilonU1})=\upsilon^2$. The left side is $\mathrm{baseChange}(\nu)\,\upsilon^{2l}\,\upsilon^{-(k+2l)}$, which equals $\mathrm{baseChange}(\nu)\,\upsilon^{-k}$ in a commutative group.

## D13. `New.AutChar.spaceChar_stdChar`

For a finite type $n$ (in any universe) and signs $s:n\to\{\pm1\}=\mathbb Z^\times$, with `WeilData E` in force:
$$(\mathrm{stdChar}\,s).\mathrm{spaceChar}(\operatorname{card}n)=\upsilon^{\,-(\mathrm{negCount}(-s)-\mathrm{negCount}(s))},$$
where the two counts are cast into $\mathbb Z$ and the exponent is an integer power in the group `HeckeChar E`.

Proof. Unfold `spaceChar` and `stdChar`, so `stdChar s` is $\mathrm{upsilonU1}^{\mathrm{negCount}(s)}$. Using that `baseChange` respects powers and `baseChange_upsilonU1`, the left side is $\upsilon^{2\,\mathrm{negCount}(s)}\cdot\upsilon^{-\operatorname{card}n}$. Rewrite $\operatorname{card}n$ as $\mathrm{negCount}(-s)+\mathrm{negCount}(s)$ using `New.Exchange.negCount_neg_add`. The exponent computation, which is an integer identity in a commutative group, is then closed by the `group` tactic.

## D14. `New.AutChar.spaceChar_rankTwist_eq_ite`

For $\nu\in\mathrm{AutChar}\,E$ and a finite type $n$ (both explicit):
$$(\mathrm{rankTwist}\,\nu\,n).\mathrm{spaceChar}(\operatorname{card}n)=\begin{cases}\mathrm{baseChange}(\nu)&\operatorname{card}n\text{ even},\\ \mathrm{baseChange}(\nu)\cdot\upsilon^{-1}&\operatorname{card}n\text{ odd}.\end{cases}$$

Proof.
1. First show that the left side equals $\nu.\mathrm{spaceChar}(\operatorname{card}n\bmod2)$. By definition, `rankTwist ν n` is $\nu\cdot\mathrm{upsilonU1}^{\lfloor\operatorname{card}n/2\rfloor}$. Apply D12 with $k=\operatorname{card}n\bmod 2$ and $l=\lfloor\operatorname{card}n/2\rfloor$. The index $k+2l$ equals $\operatorname{card}n$ by `Nat.mod_add_div`.
2. Split on the parity of $\operatorname{card}n$.
   - Even case: $\operatorname{card}n\bmod2=0$, and `spaceChar` with $k=0$ is $\mathrm{baseChange}(\nu)\cdot 1=\mathrm{baseChange}(\nu)$.
   - Odd case: $\operatorname{card}n\bmod2=1$, and `spaceChar` with $k=1$ is $\mathrm{baseChange}(\nu)\cdot\upsilon^{-1}$.

## D15. `New.AutChar.inv_spaceChar_rankTwist_inv`

For $\nu\in\mathrm{AutChar}\,E$ and a finite type $n$ (both explicit):
$$\Big((\mathrm{rankTwist}\,\nu^{-1}\,n).\mathrm{spaceChar}(\operatorname{card}n)\Big)^{-1}=\begin{cases}\mathrm{baseChange}(\nu)&\operatorname{card}n\text{ even},\\ \mathrm{baseChange}(\nu)\cdot\upsilon&\operatorname{card}n\text{ odd}.\end{cases}$$

Proof. Apply D14 to $\nu^{-1}$, and use that $\mathrm{baseChange}(\nu^{-1})=\mathrm{baseChange}(\nu)^{-1}$, so the left side is the inverse of the corresponding conditional expression. Split on the parity of $\operatorname{card}n$. In the even case the inverse of $\mathrm{baseChange}(\nu)^{-1}$ is $\mathrm{baseChange}(\nu)$. In the odd case the inverse of $\mathrm{baseChange}(\nu)^{-1}\upsilon^{-1}$ is $\mathrm{baseChange}(\nu)\,\upsilon$, using commutativity.
