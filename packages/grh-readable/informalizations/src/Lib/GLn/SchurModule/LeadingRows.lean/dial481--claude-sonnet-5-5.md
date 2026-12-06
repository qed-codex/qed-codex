---
module: "src/Lib/GLn/SchurModule/LeadingRows.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0ea21d27091dae5ae24a8375f323f88b9c44ca6516484065345dc81d0d8260d2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 22, "verified": 3, "wrong": 1}
---

# Setting

**Ambient conventions.**
- The module is one `noncomputable section` inside the namespace `New`. The namespaces `MvPolynomial`, `Matrix`, `New` and `GL` are open.
- The matrix–vector product is written $A\,v$, and the dot product $u\cdot v$.
- $\mathrm{aeval}\ y$ is the evaluation of a polynomial over ℤ at an array $y$ with values in a ring.

**Section variables for D4–D17.**
- $\Phi$ is a type in `Type`.
- $n,m:\Phi\to\mathrm{Type}$, with a `Fintype` structure on every $n_\tau$ and $m_\tau$.
- $q:\Phi\to\mathbb N$ and $\kappa:\Phi\to\mathbb N\to\mathbb N$.
- From D10 on, $S$ is a commutative ring in `Type`.

**Section variables for D18–D26.** After the section, $\Phi,n,m,q,\kappa$ are declared again with the same assumptions, plus `Fintype Φ`.
- From D22 on there is also `DecidableEq Φ`.
- From D23 on there are also `DecidableEq` instances for every $n_\tau$ and every $m_\tau$.

**Notation.**
- $\mathrm{rk}_n(\tau)=\mathrm{rankAt}\ n\ \tau=|n_\tau|$.
- $e_n(\tau):n_\tau\simeq\mathrm{Fin}(\mathrm{rk}_n(\tau))$ is `GL.rowEquivFin`.
- **(R)** denotes the standing hypothesis $q_\tau+\mathrm{rk}_m(\tau)=\mathrm{rk}_n(\tau)$ for all $\tau$. In the source this is the explicit argument `h_rank`.
- Write $\mathrm{CF}(n,\kappa)$ for `ColumnFilling n κ`, and $\mathrm{WI}(n,\kappa)$ for `WeylIndexFamily n κ`.
- Write $\kappa^{[q]}$ for `flatColumns q κ`.
- A "cast along (R)" means transport between `Fin (q τ + rk_m τ)` and `Fin (rk_n τ)`.

## D1. `New.strictMono_append_natAdd`

Let $p,M,k\in\mathbb N$ be implicit and let $f$ be a strictly increasing map $\mathrm{Fin}\,k\to\mathrm{Fin}\,M$ (an `IncreasingMap M k`), given explicitly. Then the map $\mathrm{Fin}(p+k)\to\mathrm{Fin}(p+M)$ is strictly increasing, where it sends $s<p$ to $s$ and $p+a$ to $p+f(a)$. It is the concatenation of `Fin.castAdd M` with $\mathrm{natAdd}\ p\circ f$.

*Proof.* Take $s<t$ and split both indices into the "left" block ($<p$) and the "right" block.
- Both left: values are unchanged, so this is the hypothesis.
- $s$ left, $t$ right: $s<p\le p+f(b)$.
- $s$ right, $t$ left: the hypothesis would give $p+a<b<p$, impossible by arithmetic.
- Both right: cancel $p$ and use strict monotonicity of $f$.

## D2. `New.le_val_of_increasingMap`

For $N,h\in\mathbb N$, $f$ a strictly increasing map $\mathrm{Fin}\,h\to\mathrm{Fin}\,N$, $a\in\mathbb N$ and $a<h$: $a\le f(a)$ as natural numbers.

*Proof.* Induction on $a$. The case $0$ is trivial. For the step, $a\le f(a)<f(a+1)$, so $a+1\le f(a+1)$.

## D3. `New.val_eq_of_forall_exists_val_eq`

Let $N,h,p\in\mathbb N$ and let $f:\mathrm{Fin}\,h\to\mathrm{Fin}\,N$ be strictly increasing. Hypotheses, in order:
1. (onto) for every $s<h$ with $s<p$ there is $t<h$ with $f(t)=s$;
2. $a\in\mathbb N$, with $a<h$ and $a<p$.

Conclusion: $f(a)=a$.

*Proof.* Strong induction on $a$.
1. Pick $t$ with $f(t)=a$.
2. By D2, $t\le f(t)=a$.
3. If $t=a$ we are done.
4. Otherwise $t<a<p$, so the induction hypothesis gives $f(t)=t$. Then $t=a$, a contradiction.

## D4. `New.flatColumns` (abbrev)

For explicit $q:\Phi\to\mathbb N$ and $\kappa:\Phi\to\mathbb N\to\mathbb N$, it is the function $(\tau,h)\mapsto\kappa(\tau,q_\tau+h)$.

## D5. `New.leadingWedge` (def)

Explicit parameters: the hypothesis (R) and $T\in\mathrm{CF}(m,\kappa^{[q]})$. The result is an element of $\mathrm{CF}(n,\kappa)$.

Recall that a column filling gives, for each $\tau$, each height $h<\mathrm{rk}_n(\tau)$ and each of $\kappa(\tau,h)$ columns, a strictly increasing sequence of $h$ row numbers in $\mathrm{Fin}\,\mathrm{rk}_n(\tau)$.

Fix $\tau$. Cast the height along (R) to $\mathrm{Fin}(q_\tau+\mathrm{rk}_m(\tau))$ and split it.
- **Height $a<q_\tau$.** Each of the $\kappa(\tau,a)$ columns is the initial segment $s\mapsto s$, that is, rows $0,\dots,a-1$.
- **Height $q_\tau+k$, with $k<\mathrm{rk}_m(\tau)$.** The columns are indexed by $j<\kappa(\tau,q_\tau+k)$, which is the index set of the columns of height $k$ in $T$. Column $j$ is the concatenation, cast along (R), of the rows $0,\dots,q_\tau-1$ with the rows of $T$'s column $(\tau,k,j)$ shifted up by $q_\tau$ (the map of D1).

Strict monotonicity comes from D1 and the monotone cast.

## D6. `New.leadingWedge_castAdd`

Hypotheses: (R), $T$, $\tau$, $h<q_\tau$, $j<\kappa(\tau,h)$, $s<h$. Conclusion: the $s$-th entry of column $j$ of height $h$ (the height regarded in $\mathrm{Fin}\,\mathrm{rk}_n(\tau)$ via the cast) in the filling of D5 equals $s$ as a natural number. *Proof:* unfold D5 and simplify.

## D7. `New.leadingWedge_natAdd`

Hypotheses: (R), $T$, $\tau$, $k<\mathrm{rk}_m(\tau)$, $j<\kappa(\tau,q_\tau+k)$. Conclusion: the column of D5's filling at height $q_\tau+k$ (cast) and index $j$ equals, as a function, the cast of the concatenation of the identity inclusion of the first $q_\tau$ rows with the shifted column of $T$ at $(\tau,k,j)$. *Proof:* unfold D5 and simplify.

## D8. `New.leadingWedge_injective`

For (R), the map $T\mapsto$ D5's filling is injective ($\kappa$ implicit).

*Proof.* Suppose two fillings $T,T'$ have equal images. By extensionality it suffices to show that for all $\tau,k,j,s$ the entries $T(\tau,k,j)_s$ and $T'(\tau,k,j)_s$ agree. Compare the two images at the column of height $q_\tau+k$, index $j$, and position $q_\tau+s$. By D7 this equates $q_\tau+T(\tau,k,j)_s$ with the corresponding primed value, hence the entries agree.

## D9. `New.mem_range_leadingWedge`

Hypotheses: (R); $U\in\mathrm{CF}(n,\kappa)$ implicit; and (fixed): for all $\tau$, $h<\mathrm{rk}_n(\tau)$, $j<\kappa(\tau,h)$ and $a<h$, if $a<q_\tau$ then the $a$-th entry of column $(\tau,h,j)$ of $U$ equals $a$.

Conclusion: $U$ lies in the range of the map of D5.

*Proof.* For $\tau$, $k<\mathrm{rk}_m(\tau)$ and $j$, let $c$ be the column of $U$ at height $q_\tau+k$ (cast) and index $j$. For $s<k$ let $\ell_s=c(q_\tau+s)$.
1. By D2, $q_\tau\le q_\tau+s\le\ell_s$. Also $\ell_s<\mathrm{rk}_n(\tau)=q_\tau+\mathrm{rk}_m(\tau)$. So $\ell_s-q_\tau<\mathrm{rk}_m(\tau)$.
2. The map $s\mapsto\ell_s-q_\tau$ is strictly increasing, because $c$ is.
3. Let $T(\tau,k,j)$ be this map. It is an element of $\mathrm{CF}(m,\kappa^{[q]})$.
4. Show that D5 applied to $T$ gives $U$, by extensionality. Write the height as the cast of an element of $\mathrm{Fin}(q_\tau+\mathrm{rk}_m(\tau))$ and split.
   - Height $<q_\tau$: D6 and (fixed).
   - Height $q_\tau+k$: rewrite by D7 and split the position $s$. The first $q_\tau$ positions are handled by (fixed). For the position $q_\tau+s$ we use $q_\tau+(\ell_s-q_\tau)=\ell_s$.

## D10. `New.positionEntry` (abbrev)

Explicit parameters: (R), an array $y:(\Sigma_\tau n_\tau)\times\mathbb N\to S$, $\tau\in\Phi$, $p\in\mathrm{Fin}(q_\tau+\mathrm{rk}_m(\tau))$, $t\in\mathbb N$. The value is
$$y\big((\tau,\ e_n(\tau)^{-1}(\text{cast of }p)),\ t\big)\in S.$$
That is, it is the entry of block $\tau$ of $y$ in row $p$ (rows numbered via the cast) and column $t$.

## D11. `New.topBlock` (def)

Parameters: (R), $y$ as in D10, and $\tau$. It is the $q_\tau\times q_\tau$ matrix over $S$ whose $(a,b)$ entry is the D10 entry at row $a$ (included in the first $q_\tau$ rows) and column $b$.

## D12. `New.eq_of_aeval_eq_of_isUnit_topBlock`

Hypotheses: (R); polynomials $P,P'$ in $\mathrm{MatrixPoly}(\Sigma_\tau n_\tau)\,\mathbb Z$ (implicit); and (agree): for every commutative ring $S$ in `Type` and every array $y:(\Sigma_\tau n_\tau)\times\mathbb N\to S$, if $\det(\text{topBlock of }y\text{ at }\tau)$ is a unit for all $\tau$, then $\mathrm{aeval}\,y\,P=\mathrm{aeval}\,y\,P'$.

Conclusion: $P=P'$.

*Proof.* Let $A$ be the polynomial ring, $\varphi:A\to\mathrm{Frac}(A)$ the canonical embedding, and $X$ the generic array.
1. For each $\tau$, $\det(\text{topBlock of }X)\ne0$. Evaluate at the 0/1 array $\mathrm{permArray}$ built from the enumerations $e_n(\sigma)$. This turns the top block into the identity, so its determinant maps to $1$.
2. Hence $\det(\text{topBlock of }\varphi\circ X)$ is a nonzero element of a field, so a unit.
3. The ring map $\mathbb Z[X]\to\mathrm{Frac}(A)$ sending $X$ to $\varphi\circ X$ equals $\varphi$ (check on $\mathbb Z$ and on variables).
4. Apply (agree) with $S=\mathrm{Frac}(A)$ and $y=\varphi\circ X$. This gives $\varphi(P)=\varphi(P')$, so $P=P'$ by injectivity.

## D13. `New.schurComplementArray` (def)

Parameters: (R) and an array $y:(\Sigma_\tau n_\tau)\times\mathbb N\to S$. The result is an array $(\Sigma_\tau m_\tau)\times\mathbb N\to S$.

At position $((\tau,i),t)$ let $r=q_\tau+e_m(\tau)(i)\in\mathrm{Fin}(q_\tau+\mathrm{rk}_m(\tau))$, and write $\mathrm{pe}(p,c)$ for the D10 entry of $y$ at $\tau$. The value is
$$\mathrm{pe}(r,\,q_\tau+t)\;-\;u\cdot\big(B_\tau^{-1}v\big),$$
where $B_\tau$ is the top block (D11), $u=(\mathrm{pe}(r,a))_{a<q_\tau}$, and $v=(\mathrm{pe}(b,\,q_\tau+t))_{b<q_\tau}$. Here $B_\tau^{-1}$ is the matrix inverse. This is the Schur complement of the top block, entry by entry.

## D14. `New.det_positionEntry_append`

Hypotheses: (R); $y$; $\tau$ (implicit); $\mathrm{hy}$: $\det B_\tau$ is a unit (with $B_\tau$ the top block of D11); $k$ (implicit); and $I:\mathrm{Fin}\,k\to\mathrm{Fin}\,\mathrm{rk}_m(\tau)$.

Conclusion: the $(q_\tau+k)\times(q_\tau+k)$ matrix $M$ has $(s,t)$ entry $\mathrm{pe}(\rho(s),t)$, where $\rho$ lists rows $0,\dots,q_\tau-1$ followed by $q_\tau+I(s)$ (the map of D1 with $f=I$). Then
$$\det M=\det B_\tau\cdot\det\big(\text{the }k\times k\text{ matrix with }(s,t)\text{ entry }\Sigma_y((\tau,e_m(\tau)^{-1}I(s)),t)\big),$$
where $\Sigma_y$ is the array of D13.

*Proof.*
1. Define $B$ ($q\times k$) by $B_{a,t}=\mathrm{pe}(a,q+t)$. Define $C$ ($k\times q$) by $C_{s,b}=\mathrm{pe}(q+I(s),b)$. Define $D$ ($k\times k$) by $D_{s,t}=\mathrm{pe}(q+I(s),q+t)$.
2. Reindexed by the equivalence $\mathrm{Fin}\,q\oplus\mathrm{Fin}\,k\simeq\mathrm{Fin}(q+k)$, $M$ is the block matrix with blocks $B_\tau,B,C,D$.
3. $D-C\,B_\tau^{-1}B$ is the Schur-complement matrix of D13, checked entrywise.
4. Use `hy` to make $B_\tau$ invertible. Then use invariance of the determinant under reindexing and the Schur determinant formula for block matrices.

## D15. `New.blockArray` (def)

Parameters: (R) and an array $y:(\Sigma_\tau m_\tau)\times\mathbb N\to S$. The result is an array $(\Sigma_\tau n_\tau)\times\mathbb N\to S$.

At $((\tau,x),t)$, cast $e_n(\tau)(x)$ to $\mathrm{Fin}(q_\tau+\mathrm{rk}_m(\tau))$ and split.
- If it is $a<q_\tau$ (left): the value is $1$ if $t=a$, else $0$.
- If it is the $i$-th of the right part: the value is $y((\tau,e_m(\tau)^{-1}i),\,t-q_\tau)$ if $q_\tau\le t$, else $0$.

So each block is an identity block on top of a copy of $y$ shifted right by $q_\tau$ columns.

## D16. `New.leadingFactor` (def)

Parameters: `Fintype Φ`, (R), an array $y:(\Sigma_\tau n_\tau)\times\mathbb N\to S$, and $\kappa$ (explicit). The value in $S$ is
$$\prod_{\tau}\Big(\prod_{h<q_\tau}\Delta_{\tau,h}(y)^{\kappa(\tau,h)}\cdot\prod_{k<\mathrm{rk}_m(\tau)}\big(\det B_\tau\big)^{\kappa(\tau,q_\tau+k)}\Big).$$
Here $\Delta_{\tau,h}(y)$ is the determinant of the leading principal $h\times h$ submatrix of the top block $B_\tau$ (the matrix with $(s,t)$ entry the D10 entry at row $s$ and column $t$, for $s,t<h$).

## D17. `New.aeval_fillingPoly_leadingWedge`

Hypotheses: `Fintype Φ`, (R), $y:(\Sigma_\tau n_\tau)\times\mathbb N\to S$, $\mathrm{hy}$: $\det B_\tau$ is a unit for every $\tau$, and $T\in\mathrm{CF}(m,\kappa^{[q]})$.

Let $\lambda(T)$ denote the filling of D5. Conclusion:
$$\mathrm{aeval}\,y\,\big(\mathrm{fillingPoly}\ \mathbb Z\ \lambda(T)\big)=\mathrm{leadingFactor}(y)\cdot\mathrm{aeval}\,(\Sigma_y)\,\big(\mathrm{fillingPoly}\ \mathbb Z\ T\big),$$
where $\Sigma_y$ is the array of D13.

*Proof.* Two facts about single columns.
- **Short column** (height $h<q_\tau$). By D6 its rows are $0,\dots,h-1$. So $\mathrm{aeval}\,y$ of its minor is $\Delta_{\tau,h}(y)$.
- **Tall column** (height $q_\tau+k$). By D7 its rows are those of D14 with $I=$ the column of $T$. So $\mathrm{aeval}\,y$ of its minor is $\det B_\tau$ times $\mathrm{aeval}\,\Sigma_y$ of the corresponding minor of $T$.

Then unfold `fillingPoly` and `tableauPoly` into products over $\tau$, heights and columns, and compare factor by factor in $\tau$. Reindex the heights along (R), split the product over $\mathrm{Fin}(q_\tau+\mathrm{rk}_m(\tau))$ into the two ranges, and apply the two facts.

## D18. `New.aeval_fillingPoly_blockArray`

Hypotheses: (R) (with `Fintype Φ` in force); $y:(\Sigma_\tau m_\tau)\times\mathbb N\to\mathbb Z$; $T\in\mathrm{CF}(m,\kappa^{[q]})$.

Conclusion: $\mathrm{aeval}\,(\mathrm{blockArray}\,y)\,(\mathrm{fillingPoly}\ \mathbb Z\ \lambda(T))=\mathrm{aeval}\,y\,(\mathrm{fillingPoly}\ \mathbb Z\ T)$.

*Proof.* Compute three things for the array `blockArray y`.
- Its top blocks are identity matrices.
- Its leading corners of the top blocks are identity matrices.
- Its Schur-complement array (D13) is $y$.

Since the top blocks are identities, their determinants are units. Rewrite with D17 and the complement computation. The factor `leadingFactor` then equals $1$.

## D19. `New.exists_row_eq_of_aeval_blockArray_ne_zero`

Hypotheses: (R); $y:(\Sigma_\tau m_\tau)\times\mathbb N\to\mathbb Z$ and $U\in\mathrm{CF}(n,\kappa)$ (implicit); $\mathrm{h\_ne}$: $\mathrm{aeval}\,(\mathrm{blockArray}\,y)\,(\mathrm{fillingPoly}\ \mathbb Z\ U)\ne0$; $\tau$; $h<\mathrm{rk}_n(\tau)$; $j<\kappa(\tau,h)$; $s<h$ with $s<q_\tau$.

Conclusion: some entry of column $(\tau,h,j)$ of $U$ equals $s$ as a natural number.

*Proof.* Suppose no entry equals $s$.
1. In `blockArray y`, column $s$ (with $s<q_\tau$) has entry $0$ at every row $p\ne s$. In the identity part this is clear. In the shifted part it vanishes because that part is zero in columns $<q_\tau$.
2. So the matrix of the minor of this column of $U$ has a zero column, namely column $s$. Its determinant is $0$.
3. The product defining `fillingPoly` then has a zero factor, so $\mathrm{aeval}$ of it is $0$. This contradicts $\mathrm{h\_ne}$.

## D20. `New.mem_range_leadingWedge_of_aeval_blockArray_ne_zero`

Hypotheses: (R); $y:(\Sigma_\tau m_\tau)\times\mathbb N\to\mathbb Z$; $U\in\mathrm{CF}(n,\kappa)$; $\mathrm{h\_ne}$ as in D19.

Conclusion: $U$ lies in the range of the map of D5.

*Proof.* Apply D9. For each column of $U$, its (fixed) hypothesis is obtained from D3 with $p=q_\tau$. The onto hypothesis of D3 is D19.

## D21. `New.leadingWedgeMatrix` (def)

Explicit parameters: $\kappa$, then (R). It is an integer matrix with rows indexed by $\mathrm{CF}(n,\kappa)$ and columns indexed by $\mathrm{CF}(m,\kappa^{[q]})$. The entry at $(U,T)$ is $1$ if $\lambda(T)=U$ (D5) and $0$ otherwise.

## D22. `New.sum_leadingWedgeMatrix_mulVec_smul`

Hypotheses: `DecidableEq Φ`, (R), and $x:\mathrm{CF}(m,\kappa^{[q]})\to\mathbb Z$. Writing $L$ for the matrix of D21, the conclusion is, in polynomials over ℤ:
$$\sum_{U}(Lx)_U\cdot\mathrm{fillingPoly}\ \mathbb Z\ U=\sum_T x_T\cdot\mathrm{fillingPoly}\ \mathbb Z\ \lambda(T).$$

*Proof.* Expand the matrix–vector product and distribute the scalar. Swap the two sums. The indicator in the entries of $L$ collapses the sum over $U$ to the single term $U=\lambda(T)$.

## D23. `New.fillingMatrix_mulVec_weylEval_int`

For $y:(\Sigma_\tau n_\tau)\times\mathbb N\to\mathbb Z$:
$$\mathrm{fillingMatrix}\ n\ \kappa\ \cdot\ \mathrm{weylEval}\ n\ \kappa\ y=\big(T\mapsto\mathrm{aeval}\,y\,(\mathrm{fillingPoly}\ \mathbb Z\ T)\big).$$

*Proof.* It is pointwise in $T$. Replace `fillingMatrix` by `fillingMatrixOver ℤ n κ` (`New.fillingMatrixOver_int`). Apply `New.fillingMatrixOver_mulVec_weylEval`. Convert $\mathrm{eval}$ to $\mathrm{aeval}$.

## D24. `New.leadingWedgeMatrix_mulVec_weylEval`

For (R) and $y:(\Sigma_\tau m_\tau)\times\mathbb N\to\mathbb Z$, with $F_m=\mathrm{fillingMatrix}\ m\ \kappa^{[q]}$ and $w=\mathrm{weylEval}\ m\ \kappa^{[q]}\ y$:
$$L\,(F_m\,w)=\mathrm{fillingMatrix}\ n\ \kappa\ \cdot\ \mathrm{weylEval}\ n\ \kappa\ (\mathrm{blockArray}\,y).$$

*Proof.* Rewrite both sides using D23. Compare at a fixed $U$ with the sum written out.
- If $U=\lambda(T)$ for some $T$: by injectivity (D8) the sum collapses to the term at $T$. That term equals the right-hand side by D18.
- If $U$ is not in the range of $\lambda$: $\mathrm{aeval}\,(\mathrm{blockArray}\,y)(\mathrm{fillingPoly}\ U)=0$. Otherwise D20 would put $U$ in the range. The left sum is also $0$, since every indicator vanishes.

## D25. `New.exists_fillingMatrix_mulVec_eq_leadingWedgeMatrix_mulVec`

Hypotheses: (R); $\zeta:\mathrm{WI}(m,\kappa^{[q]})\to\mathbb Z$.

Conclusion: there is $\eta:\mathrm{WI}(n,\kappa)\to\mathbb Z$ with
$$\mathrm{fillingMatrix}\ n\ \kappa\ \eta=L\,\big(F_m\,\zeta\big).$$

*Proof.*
1. Take $Q$ with $Q\cdot\mathrm{fillingMatrix}\ n\ \kappa=1$ (`New.exists_fillingMatrix_leftInverse`).
2. Let $W=L\,F_m$.
3. For every integer array $y$, $\big(\mathrm{fillingMatrix}\ n\ \kappa\,(QW)\big)\,\mathrm{weylEval}\ m\ \kappa^{[q]}\ y=W\,\mathrm{weylEval}\ m\ \kappa^{[q]}\ y$. This uses D24, associativity of matrix–vector products, and $Q\cdot\mathrm{fillingMatrix}=1$.
4. Apply `New.GL.ext_weylEval` over ℤ, with $d=0$ and $s=$ all of ℤ (infinite). It shows that the linear maps of the two matrices agree. By injectivity of the matrix-to-linear-map correspondence, $\mathrm{fillingMatrix}\ n\ \kappa\cdot(QW)=W$.
5. Take $\eta=(QW)\,\zeta$.

## D26. `New.exists_toPoly_eq_hookNumber_smul_leadingWedge`

Hypotheses: (R); $T_0\in\mathrm{CF}(m,\kappa^{[q]})$.

Conclusion: there is $\eta:\mathrm{WI}(n,\kappa)\to\mathbb Z$ such that
$$\mathrm{toPoly}\ n\ \kappa\ \eta=\mathrm{hookNumber}\ \kappa^{[q]}\ (\mathrm{rankAt}\ m)\ \cdot\ \mathrm{fillingPoly}\ \mathbb Z\ \lambda(T_0).$$
The scalar is an integer acting by ℤ-scalar multiplication. Write $H$ for this hook number.

*Proof.*
1. `fillingPoly ℤ T₀` is a product of tableau polynomials of the rows of $T_0$. It lies in the Borel semi-invariant module by `New.prod_tableauPoly_mem_nabla`. So `New.GL.exists_toPoly_eq_hookNumber_smul` gives $\zeta$ with $\mathrm{toPoly}\ m\ \kappa^{[q]}\ \zeta=H\cdot\mathrm{fillingPoly}\ T_0$.
2. Take $\eta$ from D25 for this $\zeta$. Put $x=F_m\zeta$. Rewrite `toPoly` by `New.toPoly_eq_sum_fillingPoly` and `New.fillingMatrixOver_int`.
   - The hypothesis on $\zeta$ becomes $\sum_T x_T\,\mathrm{fillingPoly}\ T=H\cdot\mathrm{fillingPoly}\ T_0$.
   - The goal becomes $\sum_U(Lx)_U\,\mathrm{fillingPoly}\ U=H\cdot\mathrm{fillingPoly}\ \lambda(T_0)$, using the defining property of $\eta$. By D22 the left side equals $\sum_T x_T\,\mathrm{fillingPoly}\ \lambda(T)$.
3. Prove this polynomial identity with D12. Take any commutative ring $S$ in `Type` and an array $y$ whose top blocks have unit determinants. Put $y'=\Sigma_y$ (D13). Then:
   - $\mathrm{aeval}\,y\big(\sum_T x_T\,\mathrm{fillingPoly}\ \lambda(T)\big)=\mathrm{leadingFactor}(y)\cdot\mathrm{aeval}\,y'\big(\sum_T x_T\,\mathrm{fillingPoly}\ T\big)$, by D17 termwise;
   - this equals $\mathrm{leadingFactor}(y)\cdot\mathrm{aeval}\,y'\big(H\cdot\mathrm{fillingPoly}\ T_0\big)$, by the relation of step 2;
   - this equals $\mathrm{aeval}\,y\big(H\cdot\mathrm{fillingPoly}\ \lambda(T_0)\big)$, by D17 applied to $T_0$ and commuting the scalar.
4. D12 then yields equality of the two polynomials.
