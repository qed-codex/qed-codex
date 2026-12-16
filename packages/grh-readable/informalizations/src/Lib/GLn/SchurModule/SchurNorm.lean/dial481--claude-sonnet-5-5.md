---
module: "src/Lib/GLn/SchurModule/SchurNorm.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0533e8ff46fb578cfc41a6a1496c34f1e66ddf25807dda7fe65fb67b5de84461", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 9, "verified": 1, "wrong": 4}
---

# Setting

Everything is in the namespace `New`. The module has two parts.

**Part 1.**
- Open namespaces: `Finset`, `Matrix`, `ComplexOrder`, `MatrixOrder`, `GL`, `Complex`.
- Ambient variables:
  - `Φ`, a finite type with decidable equality.
  - `n` and `n'`, families of types indexed by `Φ`. Each `n τ` and each `n' τ` is finite with decidable equality.
  - `κ : Φ → ℕ → ℕ`, implicit.
- All of these types lie in `Type`.
- A declaration takes only the variables it uses. Some lemmas drop instance hypotheses they do not need, as noted below.

**Part 2** is a section `WeightRepBasic`, with `Matrix`, `ComplexConjugate` and `Units` open. Its ambient variables are:
- `E` and `n` in `Type`. `E` is a field with a `CMType` structure, and `n` is finite with decidable equality.
- `T`, `R`, `S` in `Type`. `R` and `S` are commutative rings, and `T` is finite with decidable equality.
- `κ` from infinite places of `E` to `ℕ → ℕ`, and `e` from infinite places of `E` to `ℤ`.
- `γ`, an element of the unitary group `U` of the matrix `J` of the standard space on `E^n`, and `v`, a complex vector indexed by `WeylIndex n κ`.

Notation in Part 2:
- $\Phi_w : E\to\mathbb C$ is the complex embedding chosen at the infinite place $w$ by the `PlaceEmbedding` part of `CMType`.
- $\mathrm{conj}$ is the ring endomorphism `starRingEnd`. On $E$ it is the CM involution $x\mapsto\bar x$. On $\mathbb C$ it is complex conjugation.
- $\mathrm{GL.map}\,f$ is the group homomorphism $GL_n(R)\to GL_n(S)$ induced by a ring homomorphism $f:R\to S$. It applies $f$ entrywise.

Nothing in the module is marked noncomputable.

---

## D1. `New.GL.schur_conjTranspose_weylGram_schur`

**Statement.** Assume `hF : FitsRanks n n' κ`. Let $w,z$ be two families with $w_\tau,z_\tau$ complex matrices of size $n'_\tau\times n_\tau$. Both are explicit. Let $G'$ be the integer Gram matrix `weylGram n' κ` with entries cast to $\mathbb C$. Then
$$(\mathrm{schur}\,\kappa\,w)^{H}\,\bigl(G'\cdot \mathrm{schur}\,\kappa\,z\bigr)=\Bigl(\prod_{\tau}\det\bigl(w_\tau^{H}z_\tau\bigr)^{d_\tau}\Bigr)\cdot\Bigl(\mathrm{weylGramOver}\cdot\mathrm{schur}\,\kappa\,(\tau\mapsto w_\tau^{H}z_\tau)\Bigr).$$
- $d_\tau=\mathrm{schurDetExp}\,n\,n'\,\kappa\,\tau$.
- The right-hand `weylGramOver` is the complex Gram matrix for the row family `n`.
- The matrices $w_\tau^Hz_\tau$ are square of size $n_\tau$.
- The two sides are matrices indexed by `WeylIndexFamily n κ`.

**Proof.** It is enough to show that both sides give the same result when applied to an arbitrary vector $\xi$. Let $w'$ be the entrywise complex conjugate of $w$, and let $D=\mathrm{detPow}_{\mathbb C}(n,d)$.

1. First prove a polynomial identity. Apply `rowSubst` for $w'$ to the polynomial obtained by applying `rowSubst` for $(z_\tau)^T$ to $\mathrm{toPoly}\,n\,\kappa\,\xi\cdot D$. The result equals $\prod_\tau\det\bigl((w'_\tau)^Tz_\tau\bigr)^{d_\tau}$ times $\mathrm{rowSubst}\,(z^Tw')(\mathrm{toPoly}\,\xi)\cdot D$.
   - This combines `rowSubst_rowSubst`, which composes the two substitutions, with the way `detPow` transforms under a substitution.
   - It also uses $\det(z_\tau^Tw'_\tau)=\det((w'_\tau)^Tz_\tau)$, which follows from transposing a determinant.
2. Turn this into the matrix identity by simplification, using:
   - `hF`;
   - `vecMul_schur_eq_iff`, which characterizes the row vector times `schur` by a substitution identity;
   - `nablaCombination_weylGramOver_mulVec`;
   - how conjugate transpose relates to transpose and entrywise conjugation;
   - the rules for iterated and scalar matrix–vector products.

---

## D2. `New.exists_enum_prod_le`

**Statement.** Let `ι` be a type in any universe with decidable equality, $d:\iota\to\mathbb R_{\ge0}$ (`NNReal`), and $S$ a finite subset of $\iota$. Then there is $\rho:\mathbb N\to\mathbb R_{\ge0}$ with:
1. $\sum_{i<|S|}\rho_i=\sum_{a\in S}d_a$;
2. for every $A\subseteq S$, $\prod_{a\in A}d_a\le\prod_{i<|A|}\rho_i$.

**Proof.** Induct on $S$ with the principle `induction_on_max_value` for $d$. In the inductive step $S$ becomes $S\cup\{a\}$, where $a\notin S$ and $d_b\le d_a$ for every $b\in S$.
- The empty case is trivial.
- In the insertion case, take $\rho$ from the hypothesis for $S$. Define $\rho'_0=d_a$ and $\rho'_{i+1}=\rho_i$.
  - The sum identity follows by peeling off the first term of the range sum and applying the hypothesis.
  - Let $A\subseteq S\cup\{a\}$. If $A$ is empty, the claim is trivial.
  - Otherwise choose $b\in A$ with $A\setminus\{b\}\subseteq S$. Take $b=a$ if $a\in A$, and any element otherwise.
  - Then $\prod_Ad=\prod_{A\setminus b}d\cdot d_b$ and $|A|=|A\setminus b|+1$.
  - Peeling the first factor of the range product gives $\prod_{i<|A|}\rho'_i=\bigl(\prod_{i<|A\setminus b|}\rho_i\bigr)d_a$.
  - Conclude by multiplying the hypothesis bound for $A\setminus b$ with $d_b\le d_a$.

---

## D3. `New.fillingRows_injective`

**Statement.** Let $T$ be a column filling (`ColumnFilling n κ`), $\tau\in\Phi$, $h\in\mathrm{Fin}(\mathrm{rankAt}\,n\,\tau)$ and $j\in\mathrm{Fin}(\kappa\,\tau\,h)$. Then the map $\mathrm{fillingRows}\,T\,\tau\,h\,j:\mathrm{Fin}\,h\to n_\tau$ is injective. Only finiteness of each $n_\tau$ is needed. The hypotheses `Fintype Φ`, `DecidableEq Φ` and decidable equality on the $n_\tau$ are omitted.

**Proof.** The map is the composite of $(T\,\tau\,h\,j)$, a strictly increasing and hence injective map into $\mathrm{Fin}(\mathrm{rankAt}\,n\,\tau)$, with the inverse of the fixed numbering `rowEquivFin n τ`. That inverse is an equivalence, so it is injective. A composite of injective maps is injective.

---

## D4. `New.minorsMatrix_diagonal`

**Statement.** Let `R : Type` be a commutative ring, let $x$ assign to each $\tau$ a function $n_\tau\to R$, and assume decidable equality on `ColumnFilling n κ`. Then
$$\mathrm{minorsMatrix}\,\kappa\,(\tau\mapsto\mathrm{diag}(x_\tau))=\mathrm{diag}\Bigl(T\mapsto\prod_\tau\prod_{h}\prod_{j}\prod_{s\in\mathrm{Fin}\,h}x_\tau\bigl(\mathrm{fillingRows}\,T\,\tau\,h\,j\,s\bigr)\Bigr),$$
where $h$ ranges over `Fin (rankAt n τ)` and $j$ over `Fin (κ τ h)`. `DecidableEq Φ` is not assumed.

**Proof.** Compare entries at $(T,T')$ and split on whether $T=T'$.
- **$T=T'$.** Each factor of the entry is a determinant of a submatrix of a diagonal matrix, taken along one injective row map for both rows and columns (D3). By the submatrix–diagonal lemma, that submatrix is diagonal. Its determinant is the product of its diagonal entries, and these multiply to the stated value.
- **$T\ne T'$.** Some $\tau,h,j$ have $T\,\tau\,h\,j\ne T'\,\tau\,h\,j$.
  - Two strictly increasing maps from $\mathrm{Fin}\,h$ with equal ranges coincide (`range_inj_of_wellFoundedLT`), so these two ranges differ.
  - Hence either some value in the first range is not in the second, or some value in the second range is not in the first.
  - In the first case the corresponding row of the submatrix has only zero entries. In the second case a column has only zero entries. The reason is that off-diagonal entries of a diagonal matrix vanish.
  - So that factor's determinant is $0$. The whole product is therefore $0$, which matches the off-diagonal entry.

---

## D5. `New.dotProduct_weylGram_schur_diagonal_le`

**Statement.** Let $d_\tau:n_\tau\to\mathbb R_{\ge0}$ for each $\tau$, and $\rho:\Phi\to\mathbb N\to\mathbb R_{\ge0}$. Assume that for every $\tau$ and every finite $A\subseteq n_\tau$,
$$\prod_{a\in A}d_\tau a\le\prod_{i<|A|}\rho_\tau i .$$
Let $\eta:\mathrm{WeylIndexFamily}\,n\,\kappa\to\mathbb C$. Then, in $\mathbb C$ with its order (`ComplexOrder`),
$$\mathrm{star}\,\eta\cdot\Bigl(\bigl(\mathrm{weylGramOver}\cdot\mathrm{schur}\,\kappa\,(\tau\mapsto \mathrm{diag}(a\mapsto d_\tau a))\bigr)\eta\Bigr)\ \le\ \Bigl(\prod_\tau\prod_{h:\mathrm{Fin}(\mathrm{rankAt}\,n\,\tau)}\bigl(\prod_{i<h}\rho_\tau i\bigr)^{\kappa\,\tau\,h}\Bigr)\,\mathrm{weylNormSq}\,\eta.$$
The product is computed in $\mathbb R_{\ge0}$ and then cast.

**Proof.** Let $F=\mathrm{fillingMatrixOver}\,\mathbb C\,n\,\kappa$. Let $\mathrm{entry}(T)=\prod_\tau\prod_h\prod_j\prod_{s}d_\tau\bigl(\mathrm{fillingRows}\,T\,\tau\,h\,j\,s\bigr)$.
1. By `weylGramOver_eq_transpose_mul`, the complex Gram matrix equals $F^HF$.
2. The left side equals $\sum_T\mathrm{entry}(T)\,\|(F\eta)_T\|^2$:
   - reassociate the products;
   - use `fillingMatrixOver_mul_schur`, which says $F\cdot\mathrm{schur}=\mathrm{minorsMatrix}\cdot F$;
   - use D4 to make the minors matrix diagonal with diagonal entries $\mathrm{entry}(T)$;
   - rewrite the resulting dot products using the adjoint of matrix–vector multiplication.
3. Similarly, by `coe_weylNormSq` and $G=F^HF$, we get $\mathrm{weylNormSq}\,\eta=\sum_T\|(F\eta)_T\|^2$.
4. For each $T$, bound $\mathrm{entry}(T)$ by $N=\prod_\tau\prod_h(\prod_{i<h}\rho_\tau i)^{\kappa\,\tau\,h}$. For each column $(\tau,h,j)$:
   - the row map is injective (D3);
   - so $\prod_{s}d_\tau(\cdot)$ is the product of $d_\tau$ over the image set $A$, and $|A|=h$;
   - the hypothesis bounds this by $\prod_{i<h}\rho_\tau i$;
   - there are $\kappa\,\tau\,h$ columns of height $h$, which gives the exponent.
5. Multiply each bound by the nonnegative number $\|(F\eta)_T\|^2$ and sum over $T$.

---

## D6. `New.prod_pow_diagramWeight_eq`

**Statement.** Let `hF : FitsRanks n n' κ` and $\rho:\Phi\to\mathbb N\to\mathbb R_{\ge0}$. Then
$$\prod_\tau\prod_{i<\mathrm{rankAt}\,n\,\tau}\rho_\tau i^{\,\mathrm{diagramWeight}(\mathrm{rankAt}\,n')\,\kappa\,(\tau,i)}=\Bigl(\prod_\tau\bigl(\prod_{i<\mathrm{rankAt}\,n\,\tau}\rho_\tau i\bigr)^{\mathrm{schurDetExp}\,n\,n'\,\kappa\,\tau}\Bigr)\cdot\prod_\tau\prod_{h:\mathrm{Fin}(\mathrm{rankAt}\,n\,\tau)}\bigl(\prod_{i<h}\rho_\tau i\bigr)^{\kappa\,\tau\,h}.$$
Decidable equality on the $n_\tau$ and $n'_\tau$ is not assumed.

**Proof.**
1. Rewrite the last double product, indexed by `Fin`, as a product over $h<\mathrm{rankAt}\,n\,\tau$ of $\bigl(\prod_{a<\min(\mathrm{rankAt}\,n\,\tau,\,h)}\rho_\tau a\bigr)^{\kappa\,\tau\,h}$.
2. Rewrite $\mathrm{diagramWeight}(\mathrm{rankAt}\,n')\,\kappa$ with `diagramWeight_eq_of_fitsRanks`. It becomes $\mathrm{diagramWeight}(\mathrm{rankAt}\,n)\,\kappa$ plus $\sum_\tau \mathrm{schurDetExp}\,n\,n'\,\kappa\,\tau\cdot\sum_{i<\mathrm{rankAt}\,n\,\tau}\mathbf 1_{(\tau,i)}$.
3. Unfold `diagramWeight`, which is a sum of single-point weights. Simplify by:
   - splitting powers of sums and products;
   - using the values of single-point finitely supported functions;
   - exchanging the order of finite products.

---

## D7. `New.weylNormSq_schur_le`

**Statement.** Let `hF : FitsRanks n n' κ` and $z$ a family of complex matrices $z_\tau$ of size $n'_\tau\times n_\tau$. Then there is $\rho:\Phi\to\mathbb N\to\mathbb R_{\ge0}$ with:
1. for every $\tau$, $\sum_{i<\mathrm{rankAt}\,n\,\tau}\rho_\tau i\le\sum_{a\in n'_\tau}\sum_{b\in n_\tau}\|z_\tau(a,b)\|^2$;
2. for every $\xi:\mathrm{WeylIndexFamily}\,n\,\kappa\to\mathbb C$,
$$\mathrm{weylNormSq}(\mathrm{schur}\,\kappa\,z\cdot\xi)\le\Bigl(\prod_\tau\prod_{i<\mathrm{rankAt}\,n\,\tau}\rho_\tau i^{\,\mathrm{diagramWeight}(\mathrm{rankAt}\,n')\,\kappa\,(\tau,i)}\Bigr)\,\mathrm{weylNormSq}\,\xi .$$

**Proof.**
1. Each $z_\tau^Hz_\tau$ is Hermitian. Let $d_\tau a\in\mathbb R_{\ge0}$ be its eigenvalues, which are nonnegative.
2. Apply D2 for each $\tau$ to $d_\tau$ and $S=n_\tau$ (all of it, of cardinality $\mathrm{rankAt}\,n\,\tau$). This gives $\rho_\tau$ with $\sum_{i<\mathrm{rankAt}}\rho_\tau i=\sum_ad_\tau a$, together with the product bounds `h_prod`.
3. Part 1 follows. The sum of eigenvalues is the trace of $z_\tau^Hz_\tau$, which equals $\sum_{a,b}|z_\tau(a,b)|^2$.
4. For part 2, use the spectral theorem: $z_\tau^Hz_\tau=U_\tau\,\mathrm{diag}(d_\tau)\,U_\tau^*$ with $U_\tau$ the unitary of eigenvectors. Write $D_\tau=\mathrm{diag}(d_\tau)$.
5. Let $c=\prod_\tau(\prod_ad_\tau a)^{\mathrm{schurDetExp}\,\cdots}$. It equals $\prod_\tau\det(z_\tau^Hz_\tau)^{\mathrm{schurDetExp}}$, since the determinant is the product of the eigenvalues.
6. Let $\eta=\mathrm{schur}\,\kappa\,(U^*)\,\xi$ and $G=\mathrm{weylGramOver}$.
7. Using multiplicativity of `schur` and D1 (for `FitsRanks.refl`, with matrix families $u=U^*$ and $v=\tau\mapsto g_\tau U_\tau^*$), we obtain for every family $g$ of square matrices
$$\mathrm{star}\,\eta\cdot\bigl(G\,\mathrm{schur}\,g\bigr)\eta=\mathrm{star}\,\xi\cdot\bigl(G\,\mathrm{schur}(U g U^*)\bigr)\xi.$$
   With $g=1$ (using $U U^*=1$) this gives $\mathrm{weylNormSq}\,\eta=\mathrm{weylNormSq}\,\xi$.
8. D1 with both families equal to $z$, together with the spectral decomposition, gives $\mathrm{weylNormSq}(\mathrm{schur}\,z\,\xi)=c\cdot\mathrm{star}\,\eta\cdot(G\,\mathrm{schur}\,D)\eta$.
9. D5, applied to $d$, $\rho$, `h_prod` and $\eta$, bounds this by $c\,N\,\mathrm{weylNormSq}\,\eta=c\,N\,\mathrm{weylNormSq}\,\xi$. Here $N=\prod_\tau\prod_h(\prod_{i<h}\rho_\tau i)^{\kappa\,\tau\,h}$.
10. By D6, $\prod\rho^{\mathrm{diagramWeight}}$ equals $\prod_\tau(\prod_{i}\rho_\tau i)^{\mathrm{schurDetExp}}\cdot N$. Since $\prod_ad_\tau a\le\prod_{i<\mathrm{rankAt}}\rho_\tau i$ (`h_prod` for $A=n_\tau$), we get $cN\le\prod\rho^{\mathrm{diagramWeight}}$.
11. Combine steps 9 and 10, using $\mathrm{weylNormSq}\,\xi\ge0$ (`weylNormSq_nonneg`).

---

## D8. `New.weylRep_map`

**Statement.** Here $\Phi$ is replaced by `T`, with `κ : T → ℕ → ℕ`, `e : T → ℤ`, and the row family constant equal to `n`. Let $f:R\to S$ be a ring homomorphism and $g:T\to GL_n(R)$. Then
$$\mathrm{weylRep}\,\kappa\,e\,\bigl(\tau\mapsto\mathrm{GL.map}\,f\,(g_\tau)\bigr)=\bigl(\mathrm{weylRep}\,\kappa\,e\,g\bigr)\text{ with $f$ applied entrywise}.$$

**Proof.** Compare entries. Unfold `weylRep`, which is a scalar $\prod_\tau\det(g_\tau)^{e_\tau}$ times `schur`. Then use:
- `schur_map`, which says `schur` commutes with applying $f$ entrywise;
- that $f$ commutes with integer powers of units and with determinants.

---

## D9. `New.weylRep_entry_mem`

**Statement.** Let `κ : T → ℕ → ℕ`, `e : T → ℤ`, let $A$ be a subring of $R$ (explicit), and let $g:T\to GL_n(R)$ (implicit) satisfy $g_\tau\in\mathrm{intGL}\,n\,A$ for all $\tau$. Then for all indices $i,j$ of `WeylIndexFamily` (constant family `n`, multiplicities $\kappa$), the entry $\mathrm{weylRep}\,\kappa\,e\,g\,i\,j$ lies in $A$.

**Proof.**
1. By definition, membership in $\mathrm{intGL}\,n\,A$ means being in the range of $\mathrm{GL.map}$ along the inclusion $A\hookrightarrow R$. Choose $g^0_\tau\in GL_n(A)$ mapping to $g_\tau$.
2. Replace $g$ by these images and apply D8. The entry then is the image under the inclusion of an entry of `weylRep` over $A$, so it lies in $A$.

---

## D10. `New.stdSpace_ratEmbed_apply`

**Statement.** Let $\gamma\in U\bigl((\mathrm{stdSpace}\,E\,n).J\bigr)$ and let $w$ be an infinite place of $E$ (explicit). Take the element $(\mathrm{stdSpace}\,E\,n).\mathrm{ratEmbed}\,\gamma$ of the group $G$, and look at the matrix underlying its component at $w$. It equals the matrix obtained by applying the embedding $\Phi_w$ to each entry of $\gamma$ (written `(Φ w).mapMatrix`).

**Proof.** Unfold `ratEmbed` for the standard space, whose point is the identity so the conjugation is trivial. Simplify. One coercion of a subtype constructor needs to be handled by a rewriting step that works up to unfolding. The remaining goal is closed by automated case analysis (`aesop`).

---

## D11. `New.stdSpace_weightRep_apply`

**Statement.** Write $\rho$ for `(stdSpace E n).weightRep κ e`. For $\gamma$ and $v$ as in the Setting,
$$\rho(\gamma)\,v=\mathrm{weylRep}\,\kappa\,e\,\bigl(\tau\mapsto\mathrm{GL.map}(\Phi_\tau\circ\mathrm{conj})\,\gamma\bigr)\ \cdot\ v,$$
with matrix–vector multiplication on the right. The ring map $\Phi_\tau\circ\mathrm{conj}$ sends $x\mapsto\Phi_\tau(\bar x)$.

**Proof.**
1. By the definitions of `weightRep` (through the first projection of `ratEmbed`), `conjWeylRep` and `conjWeylMatrix`, the left side equals $\mathrm{weylRep}\,\kappa\,e\,g'\cdot v$. Here $g'_\tau$ is the entrywise complex conjugate of the matrix of the $\tau$-component of $\mathrm{ratEmbed}\,\gamma$. So it suffices to show $g'$ equals the displayed family.
2. Compare entries. By D10, the $\tau$-component entry is $\Phi_\tau(\gamma_{ab})$. Complex conjugation of $\Phi_\tau(a)$ equals $\Phi_\tau(\bar a)$, since $\Phi_\tau$ commutes with star.

---

## D12. `New.gramForm_conjWeylRep`

**Statement.** Let `κ : T → ℕ → ℕ`, `e : T → ℤ`, a family $x:T\to\mathrm{USign}\,1$ (the unitary group for the all-ones sign vector), and $\xi,\eta:\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$. Then
$$\mathrm{gramForm}\bigl(\mathrm{conjWeylRep}\,\kappa\,e\,x\,\xi\bigr)\bigl(\mathrm{conjWeylRep}\,\kappa\,e\,x\,\eta\bigr)=\mathrm{gramForm}\,\xi\,\eta .$$
The row type `n` of `gramForm` is passed implicitly.

**Proof.**
1. Let $g_\tau$ be the entrywise complex conjugate of the matrix of $x_\tau$.
2. $g_\tau^Hg_\tau=1$. Indeed, the image of $x_\tau$ under the conjugation map on unitary groups lies in $U(1)$, and this is the defining relation (`mem_U`).
3. Taking determinants gives $\det g_\tau\cdot\overline{\det g_\tau}=1$.
4. Unfolding `conjWeylRep` and `weylRep` gives $\mathrm{conjWeylRep}\,\zeta=\bigl(\prod_\tau(\det g_\tau)^{e_\tau}\bigr)\,\mathrm{schur}\,\kappa\,g\cdot\zeta$.
5. Hence $\prod_\tau(\det g_\tau)^{e_\tau}\cdot\prod_\tau\overline{\det g_\tau}^{\,e_\tau}=1$. This follows by combining the products, using the power rule for products, and step 3.
6. D1, applied with `FitsRanks.refl` and both families equal to $g$, gives $(\mathrm{schur}\,\kappa\,g)^H\bigl(G_{\mathbb C}\,\mathrm{schur}\,\kappa\,g\bigr)=G_{\mathbb C}\cdot\prod_\tau\det(g_\tau^Hg_\tau)^{0}\,\mathrm{schur}\,\kappa\,(1)$.
   - The exponent is $0$ by `schurDetExp_self`.
   - So, by `schur_one` and $g_\tau^Hg_\tau=1$, we get $(\mathrm{schur}\,\kappa\,g)^H\bigl(G_{\mathbb C}\,\mathrm{schur}\,\kappa\,g\bigr)=G_{\mathbb C}$.
7. Unfold `gramForm` through `gramForm_apply` and move the adjoint across the products. The scalars cancel by step 5, and the Gram matrix is recovered by step 6.

---

## D13. `New.map_weightRep`

**Statement.** Let $\sigma:\mathbb C\to R$ be a ring homomorphism, with $\gamma$ and $v$ as in the Setting. Write $\rho$ for `(stdSpace E n).weightRep κ e`. Then
$$\sigma\circ\bigl(\rho(\gamma)\,v\bigr)=\mathrm{weylRep}\,\kappa\,e\,\bigl(\tau\mapsto\mathrm{GL.map}(\sigma\circ\Phi_\tau\circ\mathrm{conj})\,\gamma\bigr)\ \cdot\ (\sigma\circ v).$$

**Proof.** Compare coordinates.
1. Rewrite the left side by D11.
2. A ring homomorphism commutes with matrix–vector multiplication, so $\sigma$ passes inside the product.
3. By D8 with $f=\sigma$, $\sigma$ applied entrywise to $\mathrm{weylRep}$ equals $\mathrm{weylRep}$ of the entrywise image of the argument. The resulting composite of ring maps is $\sigma\circ\Phi_\tau\circ\mathrm{conj}$.

---

## D14. `New.gramForm_map_weightRep`

**Statement.** Let $\sigma:\mathbb C\to\mathbb C$ be a ring homomorphism, $\gamma\in U\bigl((\mathrm{stdSpace}\,E\,n).J\bigr)$, and $u,v:\mathrm{WeylIndex}\,n\,\kappa\to\mathbb C$. With $\rho=(\mathrm{stdSpace}\,E\,n).\mathrm{weightRep}\,\kappa\,e$,
$$\mathrm{gramForm}\bigl(\sigma\circ\rho(\gamma)u\bigr)\bigl(\sigma\circ\rho(\gamma)v\bigr)=\mathrm{gramForm}(\sigma\circ u)(\sigma\circ v).$$

**Proof.**
1. For each infinite place $\tau$, let $x_\tau$ be the image of $\gamma$ under `U.map` along $\sigma\circ\Phi_\tau$. It lies in `USign 1`, because the form of the standard space is the identity and the sign matrix of the all-ones vector is $1$.
2. Claim: for every $w$, $\sigma\circ\rho(\gamma)w=\mathrm{conjWeylRep}\,\kappa\,e\,x\,(\sigma\circ w)$.
   - Rewrite the left side by D13.
   - Then show the family of $GL$ elements inside `weylRep` equals the family of entrywise conjugates of the matrices $x_\tau$, by comparing entries.
   - This reduces to $\sigma\Phi_\tau(\bar a)=\overline{\sigma\Phi_\tau(a)}$, which is `map_star_complex` for the ring map $\sigma\circ\Phi_\tau$.
3. Rewrite both arguments of `gramForm` by the claim. Finish with D12 applied to $x$, $\sigma\circ u$ and $\sigma\circ v$.
