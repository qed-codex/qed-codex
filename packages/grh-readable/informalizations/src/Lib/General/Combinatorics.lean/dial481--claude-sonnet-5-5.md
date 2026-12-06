---
module: "src/Lib/General/Combinatorics.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c7b402aef1e0b2ca723269e79fd583efde0440cb506e413e1dfbbc127df8642c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 9, "verified": 1, "wrong": 5}
---

# Setting

All declarations are in the root namespace except those named `New.Variety.*`.

**Section QBinomial (D1–D6).**
- The namespaces `Finset`, `Module` and `Submodule` are open.
- A low-priority local instance makes any finite type a `Fintype` (via `Fintype.ofFinite`). In particular the type of submodules of `n → k` is a `Fintype` when `n` and `k` are finite.
- `qPochhammer` and `heckePolyCoeff` are noncomputable abbreviations.
- D5 and D6 use classical decidability for their filtered sums.
- All types are `Type*` (universe polymorphic). Nothing is required to lie in `Type`.
- $H \lessdot W$ is the covering relation: $H<W$ and no submodule lies strictly between. $k\,v$ denotes the span of $\{v\}$.

**Section SchurPolynomial (D8–D11).**
- The namespaces `Matrix`, `Polynomial`, `Finset`, `Fin` and `Lagrange` are open. Declarations are in `New.Variety`.
- Ambient variables: $a\in\mathbb N$ (implicit where used) and an explicit $l:\mathrm{Fin}\,a\to\mathbb N$.
- $R$ and $S$ are commutative rings. They must lie in `Type`, not in an arbitrary universe.
- There are also an explicit $r:\mathrm{Fin}\,a\to R$ and an explicit multiset $s$ of elements of $R$. A variable is included in a declaration only if the declaration uses it.
- $X$ and $C$ are the polynomial indeterminate and the constant-polynomial map.
- `freeMonic ℤ a` is Mathlib's generic monic polynomial of degree $a$ over $\mathbb Z$. It lies in $(\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z)[X]$ and its coefficients are the variables.
- `genericSchur` and `rootCoeffEval` are noncomputable.

**Section SchurExtraction (D12–D15).**
- The namespaces `NumberField`, `Matrix`, `Submodule`, `Polynomial`, `Finset`, `Lagrange`, `Multiset`, `Set`, `SetLike` and `Fintype` are open. Later `MvPolynomial`, `RingOfIntegers` and `Finsupp` are also opened. Declarations are in `New.Variety`.
- Variables: $a\in\mathbb N$ and $\iota, S, K, R$, which are in `Type _` (universe polymorphic, not forced into `Type`).
- Instances: $S$ is a `Fintype`, $K$ is a field, $R$ is a commutative ring, and $R$ is a $K$-algebra.
- Only the variables a statement mentions are included in it.
- $\mathcal O_E$ is the ring of integers of a number field $E$.

---

## D1. `New.SiegelWeil.qPochhammer`

This is a noncomputable abbreviation, tagged `simp`. The explicit arguments are $q,m\in\mathbb N$ and $X\in\mathbb C$. Its value in $\mathbb C$ is
$$\prod_{l=0}^{m-1}\bigl(1-q^{l}X\bigr).$$

## D2. `New.heckePolyCoeff`

This is a noncomputable abbreviation. The implicit arguments are types `n`, `k` with `k` a field. The explicit arguments are $X\in\mathbb C$ and a $k$-submodule $U$ of $n\to k$. With $d=\operatorname{finrank}_k U$, its value in $\mathbb C$ is
$$(-X)^{d}\cdot\bigl(\operatorname{Nat.card}k\bigr)^{\binom d2},$$
where the cardinality is cast to $\mathbb C$.

## D3. `New.inf_sup_span_singleton_of_covBy`

**Statement.** Let $k$ be a field and $V$ an additive commutative group that is a $k$-module. Let $H,W,U$ be implicit submodules and $v\in V$ implicit. Assume, in order:
- $H\lessdot W$,
- $U\le W$,
- $v\in U$,
- $v\notin H$.

Then $(U\sqcap H)\sqcup kv=U$.

**Proof.**
1. Since $v\in U$, $kv\le U$.
2. Since $v\notin H$, $H<H\sqcup kv$.
3. Also $H\sqcup kv\le W$, because $H\le W$ and $kv\le U\le W$. The covering property forces $H\sqcup kv=W$, since equality with $H$ is excluded.
4. By the modular law (valid as $kv\le U$), $(U\sqcap H)\sqcup kv=U\sqcap(H\sqcup kv)=U\sqcap W=U$.

## D4. `New.finrank_eq_finrank_inf_add_one_of_covBy`

**Statement.** Let $k$ be a field and $V$ a finite-dimensional $k$-vector space. Let $H,W,U$ be implicit submodules with $H\lessdot W$, $U\le W$ and $U\not\le H$. Then
$$\operatorname{finrank}U=\operatorname{finrank}(U\sqcap H)+1.$$

**Proof.**
1. Choose $v\in U$ with $v\notin H$. Then $v\notin U\sqcap H$.
2. By `finrank_sup_span_singleton`, $\operatorname{finrank}\bigl((U\sqcap H)\sqcup kv\bigr)=\operatorname{finrank}(U\sqcap H)+1$.
3. By D3 the submodule $(U\sqcap H)\sqcup kv$ equals $U$.

## D5. `New.sum_inf_eq_sum_of_covBy`

**Statement.** Let $k$ be a field and $V$ a $k$-module whose type of submodules is a `Fintype`. Let $H\lessdot W$ be submodules, $v\in W$ (`hvW`) and $v\notin H$ (`hvH`). Let $f$ be any function from submodules to $\mathbb C$. Then
$$\sum_{U:\ v\in U,\ U\le W} f(U\sqcap H)=\sum_{U\le H} f(U).$$

**Proof.** The proof is a bijection of index sets, via `sum_nbij'`.
- The forward map is $U\mapsto U\sqcap H$. The inverse is $U\mapsto U\sqcup kv$. The summands agree by reflexivity.
- Forward map lands in the target: $U\sqcap H\le H$.
- Inverse lands in the source: $v\in U\sqcup kv$, and $U\sqcup kv\le W$ because $U\le H\le W$ and $v\in W$.
- Inverse after forward is the identity by D3.
- Forward after inverse is the identity by the modular law for $U\le H$: $(U\sqcup kv)\sqcap H=U\sqcup(kv\sqcap H)$. Here $kv\sqcap H=\bot$ because $v\notin H$.

## D6. `New.q_binomial_submodule`

**Statement.** The explicit arguments are types `n`, `k` with `n` finite, `k` a finite field, then $W$ a submodule of $n\to k$ and $X\in\mathbb C$. Then
$$\sum_{U\le W}\texttt{heckePolyCoeff}\,X\,U=\texttt{qPochhammer}\bigl(\operatorname{Nat.card}k,\ \operatorname{finrank}_kW,\ X\bigr),$$
where the sum runs over all submodules $U$ of $n\to k$ with $U\le W$.

**Proof.** Put $q=|k|\in\mathbb C$. Then $q-1\neq0$ because $|k|>1$. Induct along a chain of covering relations from $\bot$ to $W$, supplied by `le_iff_reflTransGen_covBy`.

*Base case* ($W=\bot$). The only $U$ is $\bot$. Its coefficient is $1$, and the empty product is $1$.

*Step.* Suppose $H\lessdot W$ and the claim holds for $H$ (call this `ih`).
- Let $\mathrm{out}(U)$ be the finite set of vectors in $U\setminus(U\sqcap H)$.
- A submodule $U$ has $q^{\operatorname{finrank}U}$ vectors.
- For $U\le W$ with $U\not\le H$, D4 gives $\#\mathrm{out}(U)=q^{\operatorname{finrank}(U\sqcap H)}(q-1)$.
- Put $w=-X/(q-1)$. Let $N$ be the set of submodules $U\le W$ with $U\not\le H$.
- *Coefficient identity.* For $U\in N$,
$$\texttt{heckePolyCoeff}\,X\,U=\sum_{v\in\mathrm{out}(U)}w\cdot\texttt{heckePolyCoeff}\,X\,(U\sqcap H).$$
  - D4 gives $\operatorname{finrank}U=d+1$ with $d=\operatorname{finrank}(U\sqcap H)$.
  - Pascal's rule gives $\binom{d+1}2=d+\binom d2$.
  - The rest is field arithmetic using $q-1\ne0$.
- *Fibre sums.* For $v\in\mathrm{out}(W)$ we have $v\in W$ and $v\notin H$. By D5,
$$\sum_{U\ni v,\,U\le W}w\,\texttt{heckePolyCoeff}(U\sqcap H)=w\sum_{U\le H}\texttt{heckePolyCoeff}\,U.$$
- *Double counting.* The pairs $(U,v)$ with $U\in N$ and $v\in\mathrm{out}(U)$ are exactly the pairs with $v\in U\le W$ and $v\in\mathrm{out}(W)$. This lets `sum_comm'` swap the order of summation.

The chain of equalities is as follows.
1. $\sum_{U\le W}=\sum_{U\in N}+\sum_{U\le H}$, since $\{U\le H\}\subseteq\{U\le W\}$.
2. Apply the coefficient identity and swap sums. This gives $\sum_{v\in\mathrm{out}(W)}\sum_{U\ni v,U\le W}w\,\texttt{heckePolyCoeff}(U\sqcap H)+\sum_{U\le H}\texttt{heckePolyCoeff}\,U$.
3. Apply the fibre sums. Also $\#\mathrm{out}(W)=q^{\operatorname{finrank}H}(q-1)$, because $W\sqcap H=H$ and $\operatorname{finrank}W=\operatorname{finrank}H+1$. This gives $(1-q^{\operatorname{finrank}H}X)\sum_{U\le H}\texttt{heckePolyCoeff}\,U$.
4. By D4 with $U=W$, $\operatorname{finrank}W=\operatorname{finrank}H+1$. By `ih` and the product-over-range recursion, step 3 equals $\texttt{qPochhammer}(|k|,\operatorname{finrank}W,X)$.

## D7. `New.Variety.finsum_image_eq_zero_of_fibers`

**Statement.** Let `T`, `C` be types, $S\subseteq T$ a set, and `hS` the hypothesis that $S$ is finite. Let $\psi:T\to C$ be explicit. Let $G:T\to\mathbb C$, $F:C\to\mathbb C$ and $D\in\mathbb C$ be implicit. Assume:
- `h_sum`: $\sum^{f}_{t\in S}G(t)=0$.
- `h_ratio`: for every $t\in S$, $F(\psi t)\big/\operatorname{Nat.card}\{s\in S:\psi s=\psi t\}=G(t)/D$.

Then $\sum^{f}_{c\in\psi(S)}F(c)=0$, where $\sum^f$ is the finsum.

**Proof.**
1. Replace $S$ by a `Finset` and the finsums by ordinary finite sums.
2. For $t\in S$, $F(\psi t)=\sum_{s\in S,\ \psi s=\psi t}G(s)/D$.
   - By `h_ratio`, each summand in the fibre equals $F(\psi t)/\#\text{fibre}$, a constant.
   - So the sum is $\#\text{fibre}$ times this constant.
   - The fibre is nonempty (it contains $t$), so its cardinality is nonzero and cancels.
3. By `sum_image'`, $\sum_{c\in\psi(S)}F(c)=\sum_{s\in S}G(s)/D$.
4. This equals $(\sum_{s\in S}G(s))/D=0/D=0$.

## D8. `New.Variety.genericSchur`

This is a noncomputable definition. It has implicit $a\in\mathbb N$ and explicit $l:\mathrm{Fin}\,a\to\mathbb N$, and takes values in $\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z$. It is the determinant of the $a\times a$ matrix with entry in row $k$, column $j$ equal to
$$\operatorname{coeff}_{k}\bigl(X^{l_j}\bmod_{m}\texttt{freeMonic}\,\mathbb Z\,a\bigr)\in\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z.$$
Here $\bmod_m$ is the remainder on division by a monic polynomial.

## D9. `New.Variety.rootCoeffEval`

This is a noncomputable definition with implicit $a$ and commutative ring $R$, and explicit multiset $s$ over $R$. It is a $\mathbb Z$-algebra homomorphism $\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z\to R$. Concretely it is `MvPolynomial.aeval` sending the variable $i$ to $\operatorname{coeff}_i\prod_{t\in s}(X-C\,t)$, a coefficient in $R$.

## D10. `New.Variety.rootCoeffEval_map`

**Statement.** The explicit arguments are a multiset $s$ over $R$, a ring homomorphism $f:R\to S$, and $q\in\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z$. Then
$$\texttt{rootCoeffEval}(s.\mathrm{map}\,f)(q)=f\bigl(\texttt{rootCoeffEval}(s)(q)\bigr).$$

**Proof.**
1. Unfold both sides into `aeval`.
2. Use `MvPolynomial.map_aeval` and rewrite `aeval` as `eval₂Hom`.
3. The two ring homomorphisms $\mathbb Z\to S$ agree, by `RingHom.ext_int`.
4. The images of the generators agree. The coefficient of a mapped polynomial is the image of the coefficient (`coeff_map`), and mapping a multiset product gives the product of the mapped factors (`Polynomial.map_multiset_prod`).

## D11. `New.Variety.rootCoeffEval_genericSchur_mul_det`

**Statement.** Let $R$ be a commutative ring that is a domain, $a$ and $l$ as in the Setting, and $r:\mathrm{Fin}\,a\to R$. Take the multiset $\{r_i\}_{i}$ (the image of the universal finset under $r$). Then
$$\texttt{rootCoeffEval}(\{r_i\})(\texttt{genericSchur}\,l)\cdot\det\texttt{vandermonde}(r)=\det\bigl(r_i^{\,l_j}\bigr)_{i,j}.$$

**Proof.**
1. Let $p=\prod_i(X-r_i)$ (`nodal`). It is monic of degree $a$.
2. Let $\varphi:\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z\to R$ be the algebra homomorphism corresponding to $p$ under `MvPolynomial.mapEquivMonic`. Then mapping `freeMonic ℤ a` by $\varphi$ gives $p$.
3. `rootCoeffEval` of $\{r_i\}$ equals $\varphi$. Check on the variables (by `algHom_ext`) using the definition of `nodal` and the coefficients of the product.
4. For all $i,j$, evaluating $X^{l_j}\bmod_m\texttt{freeMonic}$ through $\varphi$ at $r_i$ gives $r_i^{l_j}$. Indeed $r_i$ is a root of $p$, so the remainder and $X^{l_j}$ take the same value there (`eval₂_modByMonic_eq_self_of_root`).
5. Hence $\texttt{vandermonde}(r)\cdot\varphi(\text{Schur matrix})=(r_i^{l_j})$.
   - Write the remainder as $\sum_k\operatorname{coeff}_k\,X^k$, using `sum_modByMonic_coeff` and the degree bound of `freeMonic`.
   - Then compare entries.
6. Take determinants using `AlgHom.map_det` and `det_mul`, and rearrange.

## D12. `New.Variety.sum_aeval_lagrange_basis_mul_C_pow`

**Statement.** Let $K$ be a field, $a\in\mathbb N$, $r:\mathrm{Fin}\,a\hookrightarrow K$ an embedding, $t\in K[X]$ and $j\in\mathrm{Fin}\,a$. Then
$$\sum_{k\in\mathrm{Fin}\,a}\texttt{aeval}\,t\bigl(\texttt{Lagrange.basis}\ \mathrm{univ}\ r\ k\bigr)\cdot C(r_k)^{\,j}=t^{\,j}.$$

**Proof.**
1. Lagrange interpolation (`eq_interpolate`) applies to $X^j$ on the injective nodes $r$, since $j<a$. It gives $X^j=\sum_k\mathrm{basis}_k\cdot C(r_k)^j$.
2. Apply the $K$-algebra homomorphism `aeval t`, which sends $X$ to $t$.

## D13. `New.Variety.sum_lagrange_smul_rootCoeffEval`

**Statement.** Let $l:\mathrm{Fin}\,a\to\mathbb N$ and $r:\mathrm{Fin}\,a\hookrightarrow K$. Let $\epsilon_{k,i}$ be $X$ if $k=i$ and $1$ otherwise. In $K[X]$,
$$\sum_{i}\texttt{aeval}(X\,C(r_i))\bigl(\mathrm{basis}_i\bigr)\cdot\texttt{rootCoeffEval}\bigl(\{\epsilon_{k,i}C(r_k)\}_k\bigr)(\texttt{genericSchur}\,l)=C\Bigl(\texttt{rootCoeffEval}(\{r_k\}_k)(\texttt{genericSchur}\,l)\Bigr)\cdot\sum_jX^{l_j}.$$
- Here $\mathrm{basis}_i=\texttt{Lagrange.basis}\ \mathrm{univ}\ r\ i$.
- The first multiset is over the ring $K[X]$, and the second is over $K$.
- The scalar action on the left is multiplication in $K[X]$.

**Proof.**
1. Cancel the factor $\det\texttt{vandermonde}(C\circ r)$. It is nonzero because $C\circ r$ is injective.
2. Claim `h_schur`: $C(\texttt{rootCoeffEval}(\{r_k\})(\texttt{genericSchur}\,l))\cdot\det\texttt{vandermonde}(C\circ r)=\det\bigl(C(r_k)^{l_j}\bigr)$. This follows from D11 over the domain $K[X]$ with nodes $C\circ r$, after rewriting with D10 for the map $C$.
3. Claim `replace_row`: $\texttt{aeval}(XC(r_i))(\mathrm{basis}_i)\cdot\det\texttt{vandermonde}(C\circ r)=\det\texttt{vandermonde}\bigl(k\mapsto\epsilon_{k,i}C(r_k)\bigr)$.
   - Use `det_updateRow_sum` to replace row $i$ by a combination of the rows with coefficients $\texttt{aeval}(XC(r_i))(\mathrm{basis}_k)$.
   - Check the resulting rows entrywise using D12 with $t=XC(r_i)$.
4. Claim `h_left`: by `replace_row` and D11 (with nodes $\epsilon_{k,i}C(r_k)$), the $i$-th summand times $\det\texttt{vandermonde}(C\circ r)$ equals $\det\bigl((\epsilon_{k,i}C(r_k))^{l_j}\bigr)$.
5. Multiply both sides of the goal by the determinant, distribute, and apply `h_schur` and `h_left`. It remains to show
$$\sum_i\det\bigl((\epsilon_{k,i}C(r_k))^{l_j}\bigr)=\Bigl(\sum_jX^{l_j}\Bigr)\det\bigl(C(r_k)^{l_j}\bigr).$$
6. Expand the determinants over permutations $\sigma$. For each $\sigma$ and $i$, $\prod_j(\epsilon_{\sigma j,i}C(r_{\sigma j}))^{l_j}=X^{l(\sigma^{-1}i)}\prod_jC(r_{\sigma j})^{l_j}$.
7. Swap the sums over $i$ and $\sigma$. Reindexing $i\mapsto\sigma^{-1}i$ turns $\sum_iX^{l(\sigma^{-1}i)}$ into $\sum_jX^{l_j}$ for each $\sigma$, which gives the claim.

## D14. `New.Variety.algebraicIndependent_embedding_two_mul`

**Statement.** Let $E$ be a number field and $\iota$ the ambient type (no further assumption). The family indexed by $p\in\iota\times(E\to+*\mathbb C)$, whose $p$-th member is the function
$$\alpha\longmapsto p_2\bigl(2\,\alpha(p_1)\bigr),\qquad \alpha:\iota\to\mathcal O_E,$$
is algebraically independent over $\mathbb C$. Each member is a function $(\iota\to\mathcal O_E)\to\mathbb C$. The element $2\alpha(p_1)$ is formed in $\mathcal O_E$ and then the embedding $p_2$ is applied.

**Proof.** Use `algebraicIndependent_iff`. Let $P$ be a polynomial over $\mathbb C$ in the variables indexed by $\iota\times\mathrm{Emb}$ that vanishes on the family as a function of $\alpha$. We show $P=0$.
1. Let $I$ be the index type of a $\mathbb Z$-basis of $\mathcal O_E$. Let $b$ be the $\mathbb C$-basis `canonicalEmbedding.latticeBasis E` of $\mathrm{Emb}\to\mathbb C$. Then $b_k(\sigma)=\sigma(\mathrm{basis}_k)$.
2. Define $\mathrm{coord}(i,\sigma)=2\sum_{k\in I}X_{(i,k)}\,C(b_k\sigma)$, a polynomial in variables indexed by $\iota\times I$.
3. For every $z:\iota\times I\to\mathbb N$, evaluating $P.\mathrm{bind}_1(\mathrm{coord})$ at $z$ gives $0$.
   - Take $\alpha_i=\sum_kz_{(i,k)}\mathrm{basis}_k$.
   - Evaluate the hypothesis at this $\alpha$.
   - Unfold using the evaluation rule for `bind₁`.
4. $\mathbb N\subset\mathbb C$ is infinite, so a polynomial vanishing on all of $\mathbb N^{\iota\times I}$ is zero (`funext_set`). Hence $P.\mathrm{bind}_1(\mathrm{coord})=0$.
5. To show $P=0$ use `MvPolynomial.funext`. Take $v:\iota\times\mathrm{Emb}\to\mathbb C$.
   - Define $y_{(i,k)}$ as the $k$-th coordinate in basis $b$ of the function $\sigma\mapsto v(i,\sigma)/2$.
   - By `b.sum_repr`, $\mathrm{aeval}\,y(\mathrm{coord}\,p)=v(p)$ for every $p$.
   - Hence $P(v)=\mathrm{aeval}\,y(P.\mathrm{bind}_1\mathrm{coord})=0$.

## D15. `New.Variety.map_prod_rootCoeffEval_eq_zero`

**Statement.** The ambient data: $K$ a field, $R$ a commutative $K$-algebra, $S$ a finite type, $a\in\mathbb N$. The hypotheses and conclusion, in order, are:
- $\iota$ a finite type, and a type $A$.
- Implicit $q:S\to\mathrm{MvPolynomial}(\mathrm{Fin}\,a)\,\mathbb Z$.
- `h_deg`: $\operatorname{totalDegree}(q_\sigma)\le|\iota|$ for every $\sigma$.
- Implicit $c:\iota\times S\to A\to K$.
- `hc`: $c$ is algebraically independent over $K$, as a family of functions $A\to K$.
- A type $J$, and implicit $x:J\to S\to\text{Multiset }R$.
- `hx`: $x_{j\sigma}$ has cardinality $a$ for all $j,\sigma$.
- Explicit $L:(J\to R)\to_K K$, a $K$-linear map.
- `hL`: for every $\alpha\in A$,
$$L\Bigl(j\mapsto\prod_{i\in\iota}\prod_{\sigma\in S}\prod_{t\in x_{j\sigma}}\bigl(1-c_{(i,\sigma)}(\alpha)\cdot t\bigr)\Bigr)=0,$$
where $K$ acts on $R$ via its algebra structure.

Conclusion:
$$L\Bigl(j\mapsto\prod_{\sigma\in S}\texttt{rootCoeffEval}(x_{j\sigma})(q_\sigma)\Bigr)=0.$$

**Proof.** The proof is classical.
1. For $\sigma\in S$, $k\in\mathrm{Fin}(a+1)$ and $j\in J$ put $e_\sigma(k)(j)=(-1)^k\,\mathrm{esymm}_k(x_{j\sigma})\in R$. Let $M_\sigma$ be the $K$-span in $J\to R$ of $\{e_\sigma(k)\}_k$.
2. *Vieta.* For $b\in K$, $\prod_{t\in x_{j\sigma}}(1-bt)=\sum_kb^k\,e_\sigma(k)(j)$. This follows from the expansion of $\prod(X-bt)$ in elementary symmetric functions, evaluated at $1$, using `hx`.
3. *Expansion.* For every $\alpha$,
$$L\Bigl(\sum_{y:\iota\times S\to\mathrm{Fin}(a+1)}\Bigl(\prod_pc_p(\alpha)^{y_p}\Bigr)\cdot\prod_pe_{p_2}(y_p)\Bigr)=0.$$
   - Rewrite the product in `hL` as a product of sums using Vieta.
   - Expand it with `prod_univ_sum` and collect the scalars.
4. *Coefficients vanish.* For each $y$, $L\bigl(\prod_pe_{p_2}(y_p)\bigr)=0$.
   - The functions $\alpha\mapsto\prod_pc_p(\alpha)^{y_p}$ are $K$-linearly independent. This uses `hc`, injectivity of `aeval c` on polynomials, and the monomial basis.
   - By the expansion, the combination with coefficients $L(\prod_pe_{p_2}(y_p))$ vanishes as a function of $\alpha$. So every coefficient is $0$.
5. *Kernel.* The product submodule $\prod_{\sigma}\prod_{i\in\iota}M_\sigma$ lies in $\ker L$. Products of spans are spanned by products of generators, and step 4 handles each generator product.
6. *Membership.* For each $\sigma$, the function $j\mapsto\texttt{rootCoeffEval}(x_{j\sigma})(q_\sigma)$ lies in $\prod_{i\in\iota}M_\sigma$, i.e. the $|\iota|$-th power of $M_\sigma$.
   - Unfolding the definitions, it equals $\sum_{d\in\operatorname{supp}q_\sigma}\operatorname{coeff}_d(q_\sigma)\cdot\prod_{k\in\mathrm{Fin}\,a}e_\sigma(\mathrm{rev}(k.\mathrm{castSucc}))^{d_k}$.
   - Each monomial lies in $M_\sigma^{\sum_kd_k}$, by `prod_pow_mem_graded`.
   - $1\in M_\sigma$, since $e_\sigma(0)=1$. So $M_\sigma^m\le M_\sigma^{m'}$ for $m\le m'$.
   - $\sum_kd_k\le\operatorname{totalDegree}(q_\sigma)\le|\iota|$ by `h_deg`.
   - Integer multiples stay in the submodule, and so do finite sums.
7. The pointwise product over $\sigma$ of elements $f_\sigma\in\prod_{i\in\iota}M_\sigma$ lies in $\prod_\sigma\prod_{i\in\iota}M_\sigma$, by `Finset.prod_hom_rel` and `mul_mem_mul`. By step 5 it lies in $\ker L$, which is the conclusion.
