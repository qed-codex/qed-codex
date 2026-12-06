---
module: "src/Lib/Adelic/TraceFormula/LineCount.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "528d6db85c1fcd5539a70a50620fa1f146056fc8926b97aea4f433ecfa84370a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 4, "verified": 12, "wrong": 10}
---

# Setting

- Everything lives in the namespace `New`. The namespaces `Matrix` and `Finset` are open, and `Polynomial` is also open in the second section. I write $\#S$ for the cardinality of a finset.
- A local instance gives `Prop` its linear order, where $p\le q$ means $p\Rightarrow q$. It is used so that Prop-valued level functions such as $x\mapsto (x\neq i)$ and $x\mapsto (x=i)$ can be passed to `New.parabolic`.
- Nothing is noncomputable. The module contains theorems and one structure, which is a `Prop`.
- First section. The types $F$ and $n$ lie in `Type`, not in a general universe. $F$ is a field, $n$ is a finite type with decidable equality, $i\in n$ is an implicit variable, and $g,h\in GL_n(F)$ are implicit.
  - From D14 onward, $F$ is additionally a finite type with decidable equality.
- Second section. Again $F,n\in$ `Type`, with $F$ a field and $n$ finite with decidable equality. The element $i\in n$ and the matrices $M,N\in \mathrm{Mat}_{n\times n}(F)$ are implicit.
- For $g\in GL_n(F)$, "$g_{ji}$" means the entry of the underlying matrix. $\mathrm{BlockTriangular}(M,b)$ means: $b(c)<b(a)\Rightarrow M_{ac}=0$. $\mathrm{toSquareBlockProp}(M,p)$ is the square submatrix of $M$ with rows and columns indexed by the subtype $\{j: p(j)\}$.
- In sums, $\sum_{P(z)} f(z)$ means the sum over the finset of $z$ satisfying $P$. $\langle\xi,z\rangle=\sum_k \xi_k z_k$ is the dot product. $e_i=\mathrm{Pi.single}\ i\ 1$ is the standard basis vector.

## D1. `New.prop_lt_iff_not_and`

For propositions $p,q$ (implicit), in the local order on `Prop`: $p<q \iff (\neg p\wedge q)$.

Proof: unfold $<$ as "$\le$ and not $\ge$" (`lt_iff_le_not_ge`). Rewrite $\le$ on `Prop` as implication (`le_Prop_eq`). The rest is propositional logic.

## D2. `New.mem_parabolic_iff_blockTriangular`

Let $\alpha\in$ `Type` be a linear order and $\mathrm{lev}:n\to\alpha$ (implicit). Then $g\in$ `New.parabolic` $\mathrm{lev}$ iff the matrix of $g$ is block triangular with respect to $\mathrm{lev}$. The proof is `Iff.rfl`, since this is the definition of the carrier of the subgroup.

## D3. `New.mem_parabolic_ne`

$g\in \mathrm{parabolic}(x\mapsto x\ne i)\iff \forall j\ne i,\ g_{ji}=0$.

Proof: use D2.
- (⇒) For $j\ne i$, the level of $i$ is "false" and the level of $j$ is "true". By D1 the strict inequality holds, so block triangularity gives $g_{ji}=0$.
- (⇐) Suppose the level of $b$ is strictly below that of $a$. By D1, $b\ne i$ is false and $a\ne i$ holds. So $b=i$ and $a\neq i$, and the hypothesis gives $g_{ab}=0$.

## D4. `New.mem_parabolic_eq`

$g\in \mathrm{parabolic}(x\mapsto x=i)\iff \forall j\ne i,\ g_{ij}=0$.

Proof: as D3, via D2 and D1.
- (⇒) For $j\neq i$ the level of $j$ (false) is below that of $i$ (true).
- (⇐) A strict inequality $\mathrm{lev}(b)<\mathrm{lev}(a)$ yields, by D1, $b\ne i$ and $a=i$. The hypothesis then gives $g_{ab}=0$.

## D5. `New.exists_eq_smul_single_iff`

This does not need $n$ to be finite. For $z:n\to F$: $(\exists c\in F,\ z=c\,e_i)\iff \forall j\ne i,\ z_j=0$.

Proof:
- (⇒) Substitute $z=c e_i$ and simplify at $j\neq i$.
- (⇐) Take $c=z_i$. Check equality coordinatewise, splitting into the cases $j=i$ and $j\neq i$.

## D6. `New.inv_mul_mem_parabolic_ne`

For $g,h\in GL_n(F)$: $g^{-1}h\in\mathrm{parabolic}(x\mapsto x\ne i)$ iff there is $c\in F$ with $\mathrm{col}_i(h)=c\cdot\mathrm{col}_i(g)$.

Proof:
1. The entry $(g^{-1}h)_{ji}$ is the $j$-th coordinate of $g^{-1}\cdot \mathrm{col}_i(h)$.
2. By D3 and D5, the left side becomes: there exists $c$ with $g^{-1}\mathrm{col}_i(h)=c\,e_i$.
3. Fix $c$. Since $\mathrm{col}_i(g)=g e_i$ (`mulVec_single_one`) and $g(c e_i)=c\,g e_i$ (`mulVec_smul`), the right side says $\mathrm{col}_i(h)=g(c e_i)$.
4. The two conditions "$g^{-1}\mathrm{col}_i(h)=c e_i$" and "$\mathrm{col}_i(h)=g(c e_i)$" are equivalent by applying $g$ or $g^{-1}$ and using `mulVec_mulVec` with $gg^{-1}=g^{-1}g=1$.

## D7. `New.mul_inv_mem_parabolic_eq`

For $g,h\in GL_n(F)$: $hg^{-1}\in\mathrm{parabolic}(x\mapsto x=i)$ iff there is $c\in F$ with $\mathrm{row}_i(h)=c\cdot\mathrm{row}_i(g)$.

Proof: the row version of D6.
- $(hg^{-1})_{ij}$ is the $j$-th coordinate of $\mathrm{row}_i(h)\,g^{-1}$.
- Apply D4 and D5.
- Rewrite $\mathrm{row}_i(g)=e_i^{\top}g$ (`single_one_vecMul`) and use `smul_vecMul`.
- Both implications follow by multiplying on the right by $g$ or $g^{-1}$ (`vecMul_vecMul`).

## D8. `New.diag_ne_zero_of_col`

Hypothesis: $g_{ji}=0$ for all $j\ne i$. Conclusion: $g_{ii}\ne0$.

Proof: if $g_{ii}=0$, the whole column $i$ vanishes. Then $\det g=0$ by `det_eq_zero_of_column_eq_zero`, contradicting `g.det_ne_zero`.

## D9. `New.diag_ne_zero_of_row`

Hypothesis: $g_{ij}=0$ for all $j\ne i$. Conclusion: $g_{ii}\ne0$.

Proof: the same, with row $i$ zero and `det_eq_zero_of_row_eq_zero`.

## D10. `New.det_updateCol_one`

For $j\in n$ and $z:n\to F$: the determinant of the identity matrix with column $j$ replaced by $z$ equals $z_j$.

Proof: this is `cramer_apply` read backwards. By `cramer_one`, Cramer's map of the identity is the identity map, so it returns $z_j$.

## D11. `New.det_updateRow_one`

For $j\in n$ and $z:n\to F$: the determinant of the identity with row $j$ replaced by $z$ equals $z_j$.

Proof: transpose. Use `det_transpose`, `updateCol_transpose` and `transpose_one` to reduce to D10.

## D12. `New.exists_col_eq`

The index $i\in n$ is explicit. For $z:n\to F$ (implicit) with $z\ne0$, there is $g\in GL_n(F)$ whose column $i$ equals $z$.

Proof:
1. Pick $j$ with $z_j\ne0$.
2. By D10, the identity with column $j$ replaced by $z$ has determinant $z_j\neq0$. It therefore defines an element of $GL_n(F)$ (`GeneralLinearGroup.mkOfDetNeZero`).
3. Multiply it on the right by the transposition element `GeneralLinearGroup.swap` of $j$ and $i$. Column $i$ of the product is column $j$ of the first factor, which is $z$.

## D13. `New.card_fiber_mul_card`

Let $A,B\in$ `Type` be additive groups, both finite, with $B$ having decidable equality. Let $\varphi:A\to B$ be a surjective additive homomorphism and $b\in B$. Then $\#\{a:\varphi(a)=b\}\cdot|B|=|A|$.

Proof:
1. All fibers have the same size, by `AddMonoidHom.card_fiber_eq_of_mem_range` and surjectivity.
2. $|A|=\sum_{b'\in B}\#\{a:\varphi(a)=b'\}$ by `card_eq_sum_card_fiberwise`.
3. The sum has $|B|$ equal terms, each the size of the fiber over $b$.

## D14. `New.card_forms_missing_line`

Here $F$ is finite. For $i\in n$: $\#\{\xi:n\to F\mid \xi_i=1\}\cdot|F|=|F|^{|n|}$.

Proof: rewrite $|F|^{|n|}$ as $|n\to F|$ using `Fintype.card_fun`. Apply D13 to the evaluation map $\xi\mapsto\xi_i$, which is a surjective additive homomorphism, with target value $1$.

## D15. `New.card_forms_taking_one_at_two_vectors_mul_sq`

Let $z:n\to F$ and $j\in n$ with $j\ne i$ and $z_j\ne0$. Then
$\#\{\xi \mid \xi_i=1,\ \langle\xi,z\rangle=1\}\cdot|F|^2=|F|^{|n|}$.

Proof:
1. Define $\varphi:(n\to F)\to F\times F$ by $\xi\mapsto(\xi_i,\langle\xi,z\rangle)$. It is additive by `add_dotProduct`.
2. It is surjective. Given $(a,b)$, take $\xi=a e_i+\frac{b-a z_i}{z_j}e_j$. Its $i$-th coordinate is $a$ because $j\ne i$. Its pairing with $z$ is $a z_i+(b-az_i)=b$ because $z_j\neq0$.
3. Apply D13 with target $(1,1)$. Use $|F\times F|=|F|\cdot|F|=|F|^2$ and $|n\to F|=|F|^{|n|}$.

## D16. `New.card_line`

For $i\in n$: $\#\{z:n\to F\mid z_j=0\ \forall j\ne i\}=|F|$.

Proof: by D5 this set is the image of $c\mapsto c\,e_i$ over all $c\in F$. That map is injective, because $e_i\neq0$ (`smul_left_injective`). So the image has cardinality $|F|$.

## D17. `New.sum_forms_sum_eq_sum_card_smul`

Let $W\in$ `Type` be an additive commutative monoid, $i\in n$, and $f:(n\to F)\to W$. Then
$$\sum_{\xi:\ \xi_i=1}\ \sum_{z:\ \langle\xi,z\rangle=1} f(z)=\sum_{z}\ \#\{\xi\mid \xi_i=1,\ \langle\xi,z\rangle=1\}\cdot f(z),$$
where the dot is the natural-number scalar action.

Proof: interchange the two sums (`sum_comm'`). The pairs are $(\xi,z)$ with $\xi_i=1$ and $\langle\xi,z\rangle=1$. Summing over $\xi$ first produces the count.

## D18. `New.card_forms_eq_zero_of_ne_single`

Let $z$ satisfy $z_j=0$ for all $j\ne i$ and $z\ne e_i$. Then $\#\{\xi\mid \xi_i=1,\ \langle\xi,z\rangle=1\}=0$.

Proof: by D5, $z=c\,e_i$. If $\xi_i=1$ and $\langle\xi,z\rangle=1$, then $1=\langle\xi,c e_i\rangle=c\,\xi_i=c$. So $z=e_i$, a contradiction. Hence the filter is empty.

## D19. `New.sum_ne_zero_eq_smul_add_sum_compl_line`

Let $W\in$ `Type` be an additive commutative group and a $\mathbb C$-module. Let $f:(n\to F)\to W$ and $y\in W$ satisfy: $f(z)=y$ whenever $z\neq0$ and $z_j=0$ for all $j\ne i$. Let $L=\{z\mid z_j=0\ \forall j\ne i\}$, as a finset. Then
$$\sum_{z\ne0}f(z)=(|F|-1)\cdot y+\sum_{z\notin L}f(z),$$
where $|F|-1$ is read in $\mathbb C$.

Proof:
1. $0\in L$.
2. On $L\setminus\{0\}$, $f$ is constantly $y$ by the hypothesis. That set has $|L|-1=|F|-1$ elements by D16. So $\sum_{z\in L\setminus\{0\}}f(z)=(|F|-1)\cdot y$, after converting the natural-number action to the $\mathbb C$-action and casting the predecessor.
3. Add $f(0)$ to both sides, which is justified by cancellation. The left side becomes $\sum_{z\neq0}f(z)+f(0)=\sum_{z\in L}f(z)+\sum_{z\notin L}f(z)$. This uses `filter_ne'`, `sum_erase_add` and `sum_add_sum_compl`.
4. Split $f(0)$ off $\sum_{z\in L}f$ and use step 2 to match the right side.

## D20. `New.sum_sum_dotProduct_eq_one_eq_smul`

With $W$, $f$, $y$ and the hypothesis exactly as in D19:
$$\sum_{\xi:\ \xi_i=1}\ \sum_{z:\ \langle\xi,z\rangle=1}f(z)=|F|^{\,|n|-2}\cdot\Big(y+\sum_{z\ne0}f(z)\Big).$$
Here $|F|$ is cast to $\mathbb C$ and the exponent $|n|-2$ is an integer power.

Proof. Put $q=|F|\in\mathbb C$, which is nonzero. Put $d=q^{|n|-2}$, so $dq^2=q^{|n|}$. Let $L$ be as in D19, $N(z)=\#\{\xi\mid\xi_i=1,\langle\xi,z\rangle=1\}$, and $e=e_i$.
1. Sum over $L$.
   - For $z\in L$ with $z\ne e$, $N(z)=0$ by D18.
   - $N(e)=\#\{\xi\mid\xi_i=1\}$. By D14, $N(e)\,q=q^{|n|}=dq^2$, so $N(e)=dq$.
   - Since $f(e)=y$ by the hypothesis, $\sum_{z\in L}N(z)f(z)=(dq)\cdot y$.
2. Sum off $L$. Each such $z$ has some $j\ne i$ with $z_j\ne0$. By D15, $N(z)q^2=q^{|n|}=dq^2$, so $N(z)=d$. Hence $\sum_{z\notin L}N(z)f(z)=d\cdot\sum_{z\notin L}f(z)$.
3. By D19, $\sum_{z\ne0}f(z)=(q-1)\cdot y+\sum_{z\notin L}f(z)$.
4. By D17 the left side equals $\sum_z N(z)f(z)$. Splitting over $L$ and its complement and using steps 1 and 2 gives $(dq)\cdot y+d\cdot\sum_{z\notin L}f(z)$. Substituting step 3 and doing linear arithmetic in the $\mathbb C$-module gives $d\cdot\big(y+\sum_{z\neq0}f(z)\big)$.

## D21. `New.KeepsLine`

A structure in `Prop`. The parameters, both explicit, are $i\in n$ and $M\in\mathrm{Mat}_{n\times n}(F)$. Fields, in order:
1. `col_eq_zero`: $M_{ji}=0$ for all $j\ne i$.
2. `block_det_ne_zero`: the determinant of the submatrix of $M$ on indices different from $i$ (toSquareBlockProp for the predicate $x\neq i$) is nonzero.

## D22. `New.KeepsLine.mul_apply_self`

Let $N$ satisfy `KeepsLine i N`, with $M$ an arbitrary matrix. Then $(MN)_{ii}=M_{ii}N_{ii}$.

Proof: expand $(MN)_{ii}=\sum_l M_{il}N_{li}$. For $l\ne i$, $N_{li}=0$ by `col_eq_zero`. So only the term $l=i$ survives (`Fintype.sum_eq_single`).

## D23. `New.KeepsLine.mul`

If `KeepsLine i M` and `KeepsLine i N`, then `KeepsLine i (M N)`.

Proof:
- `col_eq_zero`. For $j\ne i$, $(MN)_{ji}=\sum_l M_{jl}N_{li}$. Only $l=i$ survives, because $N_{li}=0$ for $l\neq i$. That term is $M_{ji}N_{ii}=0$ because $M_{ji}=0$.
- `block_det_ne_zero`.
  1. The block of $MN$ equals the product of the blocks of $M$ and $N$. The $(a,b)$ entry of $MN$ is $\sum_l M_{al}N_{lb}$ over all $l$. The $l=i$ term vanishes since $M_{ai}=0$. So the sum equals the sum over $l\ne i$, which is the block-product entry.
  2. Apply `det_mul`. Both block determinants are nonzero by hypothesis, so their product is nonzero.

## D24. `New.det_eq_mul_det_block`

Let $R\in$ `Type` be a commutative ring, $M\in\mathrm{Mat}_{n\times n}(R)$, and suppose $M_{ji}=0$ for all $j\ne i$. Then $\det M=M_{ii}\cdot\det\big(M\text{ restricted to indices}\ne i\big)$.

Proof:
1. The block on the predicate $x=i$ is $1\times1$, since the index type is a subsingleton. Its determinant is $M_{ii}$.
2. Apply `twoBlockTriangular_det` to $M$ with the predicate $x=i$. The vanishing needed is $M_{ab}=0$ when $a\ne i$ and $b=i$. This follows from the hypothesis.
3. The theorem expresses $\det M$ as the product of the two diagonal block determinants.

## D25. `New.keepsLine_of_mem_parabolic`

For $g\in GL_n(F)$ (implicit) with $g\in\mathrm{parabolic}(x\mapsto x\neq i)$: `KeepsLine i g` holds for the underlying matrix.

Proof:
- `col_eq_zero` is D3 applied to the membership.
- For `block_det_ne_zero`, D24, with the column condition from D3, gives $\det g=g_{ii}\cdot\det(\text{block})$. Since $\det g\ne0$ (`g.det_ne_zero`), the block determinant is nonzero (`right_ne_zero_of_mul`).

## D26. `New.KeepsLine.rootMultiplicity_charpoly`

If `KeepsLine i M` and $M_{ii}=0$, then the multiplicity of $0$ as a root of the characteristic polynomial of $M$ is $1$.

Proof. Let $M'$ be the block of $M$ on indices $\ne i$.
1. Factorisation $\chi_M=X\cdot\chi_{M'}$.
   - The characteristic matrix of $M$ has zero entries $(j,i)$ for $j\ne i$. Off the diagonal these equal $-M_{ji}=0$.
   - So D24, applied over the polynomial ring, gives $\det(\mathrm{charmatrix}\,M)=(\mathrm{charmatrix}\,M)_{ii}\cdot\det(\text{block})$.
   - The $(i,i)$ entry is $X-C(M_{ii})=X$ since $M_{ii}=0$.
   - The block of $\mathrm{charmatrix}\,M$ on indices $\ne i$ is $\mathrm{charmatrix}\,M'$, checked entrywise.
2. $0$ is not a root of $\chi_{M'}$. Otherwise the constant coefficient of $\chi_{M'}$ would vanish. Since $\det M'=\pm$ that coefficient (`det_eq_sign_charpoly_coeff`, `coeff_zero_eq_eval_zero`), $\det M'=0$, contradicting `block_det_ne_zero`.
3. Conclusion.
   - Both $X$ and the monic $\chi_{M'}$ are nonzero, so `rootMultiplicity_mul` splits the multiplicity of $0$ in the product as a sum.
   - The contribution of $\chi_{M'}$ is $0$ by step 2 (`rootMultiplicity_eq_zero`).
   - The contribution of $X=X-C(0)$ is $1$ by `rootMultiplicity_X_sub_C_self`.
