---
module: "src/Lib/Adelic/TraceFormula/Convergence.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d03862e232f66838e19fe844e1c26ed160c606cdb418f9a43e2f4ca8225780bf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 14, "verified": 3, "wrong": 8}
---

# Setting

- The namespaces `NumberField`, `MeasureTheory`, `Matrix`, `Polynomial`, `Fintype` and `Norms.L2Operator` are open. The whole module sits in a `noncomputable section` inside the namespace `New`.
- Norms of complex $n\times n$ matrices are the $L^2$ operator norms. For $g\in G_\infty$ and an infinite place $w$, $\|g_w\|$ means the operator norm of the matrix $g_w\in U(\operatorname{diag}s)\subseteq GL_n(\mathbb C)$.
- Write $N(g)=\prod_{w}\|g_w\|$ for the product over infinite places of $E$. Also write $f=\texttt{Core.numInfPlaces}\,E$, $\operatorname{card} n=\texttt{Fintype.card}\,n$, and $d=4f\,(\operatorname{card}n)^2$.
- The first three declarations are stated before the namespace `Space`. They are about general index types, natural numbers and complex series, and use none of the ambient variables below.
- Inside `namespace Space` the following variables are in force:
  - $E,n$ are in `Type` (not an arbitrary universe).
  - $E$ is a field with `[CMType E]`.
  - `[Fintype n]`, `[DecidableEq n]`, `[Nonempty n]`.
  - $s:n\to\mathbb Z^\times$ is implicit.
  - $V:\texttt{Space}\,E\,n\,s$ is an explicit variable. It appears as an explicit argument of every declaration whose statement mentions it.
- A section with `[Nonempty n]` omitted contains D7–D15. Those declarations do not assume $n$ is nonempty. D4–D6 do not use it either. D16–D25 carry the `Nonempty n` assumption.
- $U\,V.J$ is the unitary group of the matrix $V.J$ over $E$, a subgroup of $GL_n(E)$.
- `V.ratEmbed` is the homomorphism $U(V.J)\to G$.
- For $y\in G=G_\infty\times G_f$, $y.1\in G_\infty$ and $y.2\in G_f$.
- `TestFunction (Gf E n)` is the submodule of locally constant compactly supported functions $G_f\to\mathbb C$. An element $\varphi$ is used both as an element of that submodule and as a function.

---

## D1. `New.norm_tsum_le_of_tsum_enorm_le`

**Statement.** Let $I$ be any type (any universe), $f:I\to\mathbb C$, $T\in\mathbb R$ with $0\le T$. Assume $\sum'_{i}\|f(i)\|_e\le \texttt{ENNReal.ofReal}(T)$ (extended-norm sum in $[0,\infty]$). Then $\|\sum'_i f(i)\|\le T$.

**Proof.** `enorm_tsum_le_tsum_enorm` gives $\|\sum' f\|_e\le\sum'\|f\|_e$. Chain this with the hypothesis, then apply `ENNReal.toReal_le_of_le_ofReal` using $0\le T$.

## D2. `New.add_le_of_thirteen_mul_cube_le`

**Statement.** For $n,B\in\mathbb N$ with $0<n$ and $13n^3\le B$: $8n^2+1+4n^3\le B$.

**Proof.** `nlinarith` (it uses $n\ge1$, so $8n^2+1\le 9n^3$).

## D3. `New.eight_mul_sq_lt_of_thirteen_mul_cube_le`

**Statement.** For $n,B\in\mathbb N$ with $0<n$ and $13n^3\le B$: $8n^2<B$.

**Proof.** From D2, $8n^2+1+4n^3\le B$. Apply `Nat.le_of_add_right_le` to get $8n^2+1\le B$, hence $8n^2<B$.

---

## D4. `New.Space.kernelTerm` (def)

**Parameters (all explicit, in order).**
- $V:\texttt{Space}\,E\,n\,s$.
- $k:G_\infty\to\mathbb C$.
- $\varphi:G_f\to\mathbb C$.
- $a:U(V.J)\to\mathbb C$.
- $g\in G$.
- $\gamma\in U(V.J)$.
- $x\in G$.

**Value.** Put $y=g^{-1}\cdot V.\texttt{ratEmbed}(\gamma)\cdot x\in G$. Then
$$\texttt{kernelTerm}(k,\varphi,a,g,\gamma,x)=a(\gamma)\cdot\big(k(y.1)\cdot\varphi(y.2)\big).$$

## D5. `New.Space.polyTerm` (abbrev)

**Parameters (all explicit).** $V$, $k:G_\infty\to\mathbb C$, $\varphi:G_f\to\mathbb C$, $S$ a set of polynomials over $E$ (`Set E[X]`), $\gamma\in U(V.J)$, $x\in G$.

**Value.** $V.\texttt{kernelTerm}\;k\;\varphi\;a\;x\;\gamma\;x$, where $a(\gamma')$ is the indicator function of $S$ (with constant value 1) evaluated at the characteristic polynomial of the matrix underlying $\gamma'\in GL_n(E)$. That is, $a(\gamma')=1$ if $\operatorname{charpoly}(\gamma')\in S$, else $0$. The two group arguments $g$ and $x$ of `kernelTerm` are both set to $x$.

## D6. `New.Space.irreducibleTerm` (abbrev)

**Parameters (all explicit).** $V$, $k$, $\varphi$, $\gamma\in U(V.J)$, $x\in G$.

**Value.** $V.\texttt{polyTerm}\;k\;\varphi\;S\;\gamma\;x$ with $S=\{P\in E[X]\mid P\text{ irreducible}\}$.

## D7. `New.Space.polyTerm_eq_kernelTerm_indicator` (theorem; no `Nonempty n`)

**Statement.** For $V$, $k$, $\varphi$, $S:\texttt{Set }E[X]$, $\gamma$, $x$ (all explicit):
$$V.\texttt{polyTerm}\,k\,\varphi\,S\,\gamma\,x=V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_{\{\gamma'\mid\operatorname{charpoly}(\gamma')\in S\}}\,x\,\gamma\,x,$$
where $\mathbf 1_{A}$ is the indicator of $A$ with constant value 1.

**Proof.** Definitional equality (`rfl`).

## D8. `New.Space.partialKernel` (def; no `Nonempty n`)

**Parameters (explicit).** $V$, $k:G_\infty\to\mathbb C$, $\varphi:G_f\to\mathbb C$, $Z\subseteq U(V.J)$, $g,x\in G$.

**Value.** The unconditional sum
$$\sum'_{\gamma\in U(V.J)}V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_Z\,g\,\gamma\,x\in\mathbb C.$$
It is a `tsum`, so it is $0$ when the family is not summable.

## D9. `New.Space.measurable_kernelTerm` (theorem; tagged `fun_prop`; no `Nonempty n`)

**Statement.** For $V$ and $k:G_\infty\to\mathbb C$ (implicit), $\varphi\in\texttt{TestFunction}(G_f)$, $a:U(V.J)\to\mathbb C$, $\gamma\in U(V.J)$, and $hk$: $k$ measurable, the map $(g,x)\mapsto V.\texttt{kernelTerm}\,k\,\varphi\,a\,g\,\gamma\,x$ on $G\times G$ is measurable.

**Proof.** A test function is continuous (extracted from its membership proof). Then `fun_prop` is run after unfolding `kernelTerm`.

## D10. `New.Space.partialKernel_ratEmbed_mul` (theorem; no `Nonempty n`)

**Statement.** For $V$, $k$ (implicit), $\varphi:G_f\to\mathbb C$, $Z\subseteq U(V.J)$ and $\nu\in U(V.J)$ (implicit), assume $h\nu:\forall\gamma,\ \nu\gamma\in Z\iff\gamma\in Z$. Then for all $g,x\in G$:
$$V.\texttt{partialKernel}\,k\,\varphi\,Z\,(V.\texttt{ratEmbed}(\nu)\,g)\,x=V.\texttt{partialKernel}\,k\,\varphi\,Z\,g\,x.$$

**Proof.**
1. Reindex the sum by the bijection $\gamma\mapsto\nu\gamma$ (`Equiv.mulLeft`). The left side becomes $\sum'_\gamma$ of the term with group element $V.\texttt{ratEmbed}(\nu)g$ and $\nu\gamma$.
2. The group point is unchanged: $(\texttt{ratEmbed}(\nu)g)^{-1}\texttt{ratEmbed}(\nu\gamma)\,x=g^{-1}\texttt{ratEmbed}(\gamma)\,x$.
3. The indicator values agree by $h\nu$. The two sums are therefore termwise equal.

## D11. `New.Space.hasLevel_partialKernel` (theorem; no `Nonempty n`)

**Statement.** Let $k$, $\varphi$ be implicit and $J\subseteq G_f$ an implicit subgroup. Assume $h$: for all $u\in J$ and $y\in G_f$, $\varphi(u^{-1}y)=\varphi(y)$. For $Z\subseteq U(V.J)$ and $x\in G$, the function $g\mapsto V.\texttt{partialKernel}\,k\,\varphi\,Z\,g\,x$ has level $J$. That is, $F(g\cdot(1,u))=F(g)$ for all $u\in J$ and $g\in G$.

**Proof.** The sum is compared termwise. One has $(g(1,u))^{-1}\texttt{ratEmbed}(\gamma)\,x=(1,u^{-1})\cdot(g^{-1}\texttt{ratEmbed}(\gamma)\,x)$. The infinite component is unchanged and the finite component becomes $u^{-1}y.2$. The hypothesis $h$ removes $u^{-1}$.

## D12. `New.Space.integral_mul_kernelTerm` (theorem; no `Nonempty n`)

**Statement.** Let $k$ be implicit, $\varphi:G_f\to\mathbb C$, and $he$: `IsIdempotentKernel k`. For $a:U(V.J)\to\mathbb C$, $g\in G$, $\gamma$, $x$:
$$\int_{G_\infty}k(h)\,V.\texttt{kernelTerm}\,k\,\varphi\,a\,(g\cdot(h,1))\,\gamma\,x\,dh=V.\texttt{kernelTerm}\,k\,\varphi\,a\,g\,\gamma\,x.$$

**Proof.**
1. Put $y=g^{-1}\texttt{ratEmbed}(\gamma)x$. Then $(g(h,1))^{-1}\texttt{ratEmbed}(\gamma)x=(h^{-1},1)\,y$.
2. The integrand equals $a(\gamma)\varphi(y.2)\cdot k(h)\,k(h^{-1}y.1)$.
3. Pull out the constant with `integral_const_mul`.
4. Use `IsIdempotentKernel.convolution_self`, $\int k(z)k(z^{-1}y)\,dz=k(y)$, applied at $y.1$.
5. The result is $a(\gamma)\varphi(y.2)k(y.1)$, which is the right side.

## D13. `New.Space.realConv_partialKernel` (theorem; no `Nonempty n`)

**Statement.** Let $k$ be implicit, $\varphi\in\texttt{TestFunction}(G_f)$, $he$: `IsIdempotentKernel k`, $Z\subseteq U(V.J)$, $x\in G$, $T\in\mathbb R$ (the last three implicit). Assume $hT$: for every $g\in G$,
$$\sum'_\gamma\|V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_Z\,g\,\gamma\,x\|_e\le\texttt{ofReal}(T).$$
Then
$$\texttt{realConv}\,k\,(g\mapsto V.\texttt{partialKernel}\,k\,\varphi\,Z\,g\,x)=(g\mapsto V.\texttt{partialKernel}\,k\,\varphi\,Z\,g\,x).$$

**Proof.**
1. Fix $g$. $k$ is measurable, being continuous.
2. Let $\texttt{term}(\gamma,h)=k(h)\,\texttt{kernelTerm}(\ldots,g(h,1),\gamma,x)$. By $hT$, $\int^-\sum'_\gamma\|\texttt{term}(\gamma,h)\|_e\,dh\le\int^-\|k(h)\|_e\cdot\texttt{ofReal}(T)\,dh$. This is finite because $k$ is integrable.
3. Unfold `realConv` and `partialKernel` and move constants inside the sums.
4. Apply `hasSum_integral_of_lintegral_tsum_lt_top` to exchange the integral and the sum.
5. Finish termwise with D12.

## D14. `New.Space.CuspFrame.isIsotropicFrame` (theorem; no `Nonempty n`)

**Statement.** For $V$, $x\in G$, $\delta\in\mathbb R$ (implicit) and $A:(V.\texttt{move}\,x).\texttt{CuspFrame}\,\delta$ (explicit), the statement `IsIsotropicFrame V.J A.isotropicCols A.perpCols` holds.

**Proof.** Build the structure from its five fields in order: `V.isHermitian_J`, `V.isUnit_J`, `A.isotropic`, `A.orthogonal`, `A.spans`. The matrix of the moved space is the same $J$.

## D15. `New.Space.height_le_pow_mul_height` (theorem; no `Nonempty n`)

**Statement.** For $V$, $\delta\in\mathbb R$ with $1\le\delta$ (implicit $\delta$, hypothesis explicit), and $x\in G$: $V.\texttt{height}\,x\le\delta^{\operatorname{card}n}\cdot V.\texttt{height}\,x$.

**Proof.** The height is positive (`V.height_pos`) and $1\le\delta^{\operatorname{card}n}$ (`one_le_pow₀`). Apply `le_mul_of_one_le_left`.

## D16. `New.Space.norm_mul_le_majorant` (theorem)

**Statement.** Let $B\in\mathbb N$, $k:G_\infty\to\mathbb C$, $C\in\mathbb R$ (implicit), and $hC$: for all $g\in G_\infty$, $\|k(g)\|\cdot N(g)^B\le C$. Let $\varphi:G_f\to\mathbb C$ and $y\in G$. Then
$$\|k(y.1)\,\varphi(y.2)\|\le C\cdot\texttt{majorant}\,\varphi\,B\,y,$$
where $\texttt{majorant}\,\varphi\,B\,y=\|\varphi(y.2)\|\cdot(N(y.1)^B)^{-1}$.

**Proof.**
1. Let $N=N(y.1)$. Then $1\le N$ by `le_prod_opNorm`.
2. From $hC$, $\|k(y.1)\|\le C\,(N^B)^{-1}$ (`le_mul_inv_iff₀`).
3. Multiply by $\|\varphi(y.2)\|$ via `norm_mul`. The result equals $C\cdot\texttt{majorant}$ by definition.

## D17. `New.Space.majorant_le_pow_mul` (theorem)

**Statement.** Let $B\in\mathbb N$, $\varphi:G_f\to\mathbb C$, $A,j\in\mathbb N$ with $A+j\le B$, $r\in\mathbb R$, $y\in G$. Assume $hr$: if $\varphi(y.2)\ne0$ then $1\le r\cdot N(y.1)$. Then
$$\texttt{majorant}\,\varphi\,B\,y\le r^j\cdot\texttt{majorant}\,\varphi\,A\,y.$$

**Proof.**
1. If $\varphi(y.2)=0$ both sides are $0$.
2. Otherwise put $N=N(y.1)\ge1$. Then
$$(N^B)^{-1}\le (N^{A+j})^{-1}\le (rN)^j(N^{A+j})^{-1}=r^j(N^A)^{-1}.$$
The first step uses $N^{A+j}\le N^B$. The second uses $1\le(rN)^j$ from $hr$.
3. Multiply by $\|\varphi(y.2)\|\ge0$.

## D18. `New.Space.exists_tsum_enorm_kernelTerm_le` (theorem)

**Statement.** Let $V$, $B,j\in\mathbb N$, $k:G_\infty\to\mathbb C$, $hB$: $8(\operatorname{card}n)^2+1+j\le B$, $\varphi\in\texttt{TestFunction}(G_f)$, and $hk$: $\exists C,\ \forall g\in G_\infty,\ \|k(g)\|N(g)^B\le C$. Then there is $C\ge0$ such that for all $Z\subseteq U(V.J)$, $g,x\in G$ and $r\ge0$ the following holds. Suppose that for every $\gamma\in Z$ with $\varphi\big((g^{-1}\texttt{ratEmbed}(\gamma)x).2\big)\ne0$ we have $1\le r\cdot N\big((g^{-1}\texttt{ratEmbed}(\gamma)x).1\big)$. Then
$$\sum'_\gamma\|V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_Z\,g\,\gamma\,x\|_e\le\texttt{ofReal}\big(C\,r^j\,(V.\texttt{height}\,x)^{d}\big).$$

**Proof.**
1. Obtain $C$ from $hk$ ($C\ge0$ by evaluating $hC$ at $1$). Obtain $D\ge0$ from `V.exists_tsum_majorant_le φ`. This gives a bound on $\sum'_\gamma\texttt{ofReal}(\texttt{majorant}\,\varphi\,(8n^2+1)\,(g^{-1}\texttt{ratEmbed}(\gamma)x))$ by $\texttt{ofReal}(D\,\text{height}^d)$.
2. Take the constant $CD$.
3. Termwise bound: each term has norm $\le C r^j\,\texttt{majorant}\,\varphi\,(8n^2+1)\,(\ldots)$.
   - For $\gamma\in Z$: D16 gives $\le C\cdot\texttt{majorant}\,\varphi\,B\,(\ldots)$, then D17 with $A=8n^2+1$ gives $\le C r^j\texttt{majorant}\,\varphi\,A\,(\ldots)$.
   - For $\gamma\notin Z$: the term is $0$.
4. Sum the bound, pull out $\texttt{ofReal}(Cr^j)$, and apply the majorant estimate from step 1 to get $\texttt{ofReal}(CDr^j\text{height}^d)$.

## D19. `New.Space.exists_tsum_enorm_kernelTerm_le_height` (theorem)

**Statement.** Let $V$, $B\in\mathbb N$, $k$, $hB$: $8(\operatorname{card}n)^2<B$, $\varphi\in\texttt{TestFunction}(G_f)$, and $hk$ as in D18. Then there is $C\ge0$ such that for all $Z\subseteq U(V.J)$ and $g,x\in G$:
$$\sum'_\gamma\|V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_Z\,g\,\gamma\,x\|_e\le\texttt{ofReal}\big(C\,(V.\texttt{height}\,x)^{d}\big).$$

**Proof.** Apply D18 with $j=0$ and $r=1$. The hypothesis on $r$ holds because $1\le N(\cdot)$ (`le_prod_opNorm`). The factors $r^0$ and the multiplication by $1$ are simplified away.

## D20. `New.Space.summable_kernelTerm` (theorem)

**Statement.** Let $B\in\mathbb N$, $k$, $hB$: $13(\operatorname{card}n)^3\le B$, $\varphi\in\texttt{TestFunction}(G_f)$, $hk$ as in D18, $Z\subseteq U(V.J)$, $g,x\in G$. Then $\gamma\mapsto V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_Z\,g\,\gamma\,x$ is summable.

**Proof.**
1. D3 (with `card_pos`, using `Nonempty n`) gives $8n^2<B$.
2. D19 then bounds the sum of enorms by $\texttt{ofReal}(\cdots)<\infty$.
3. Conclude with `Summable.of_enorm`.

## D21. `New.Space.summable_polyTerm` (theorem)

**Statement.** With $B$, $k$, $hB$ ($13n^3\le B$), $\varphi\in\texttt{TestFunction}(G_f)$, $hk$ as in D18, $S:\texttt{Set }E[X]$, $x\in G$: $\gamma\mapsto V.\texttt{polyTerm}\,k\,\varphi\,S\,\gamma\,x$ is summable.

**Proof.** Rewrite with D7. Then apply D20 with $Z=\{\gamma\mid\operatorname{charpoly}(\gamma)\in S\}$ and $g=x$.

## D22. `New.Space.exists_tsum_enorm_kernelTerm_le_of_notMem` (theorem)

**Statement.** Let $V$, $B\in\mathbb N$, $k$, $hB$: $13(\operatorname{card}n)^3\le B$, $\varphi\in\texttt{TestFunction}(G_f)$, $hk$ as in D18. Then there is $C\ge0$ such that for all $x\in G$, $\delta\ge0$, every cusp frame $A:(V.\texttt{move}\,x).\texttt{CuspFrame}\,\delta$, and every $Z\subseteq U(V.J)$ with $\forall\gamma\in Z,\ \gamma\notin\texttt{spanStabilizer}\,V.J\,A.\texttt{isotropicCols}$, we have
$$\sum'_\gamma\|V.\texttt{kernelTerm}\,k\,\varphi\,\mathbf 1_Z\,x\,\gamma\,x\|_e\le\texttt{ofReal}\Big(C\,\big(\delta^{\operatorname{card}n}\,V.\texttt{height}\,x\big)^{d}\Big).$$

**Proof.**
1. Use D2 to get $8n^2+1+4n^3\le B$. Apply D18 with $j=4n^3$ to obtain $C$ and its bound.
2. The support of $\varphi$ is compact (from $\varphi$'s membership proof). Apply `V.exists_one_le_pow_mul_prod_norm` to this compact set, getting $c\ge0$. The final constant is $C\,(c^{\operatorname{card}n})^d$.
3. Fix $x,\delta,A,Z$. For $\gamma\in Z$ with $\varphi\big((x^{-1}\texttt{ratEmbed}(\gamma)x).2\big)\ne0$, show
$$1\le(c\delta)^f\cdot N\big((x^{-1}\texttt{ratEmbed}(\gamma)x).1\big).$$
   - Since $\gamma\notin$ stabilizer, `A.isIsotropicFrame.mem_spanStabilizer_iff` fails. So some entry of $\text{perpCols}^{\mathsf H}\,V.J\,(\gamma\cdot\text{isotropicCols})$ is nonzero: there are $i,j$ with $\operatorname{star}(\text{perpCols}.\text{col}\,i)\cdot V.J\,(\gamma\,\text{isotropicCols.col}\,j)\ne0$.
   - The columns are lattice vectors of the moved lattice with $\|\text{archCoords}\|\le$ `lengthX`, `lengthY`. By `length_mul_le`, the product of the two norms is $\le\delta$.
   - Apply the property of $c$ with $y=\text{isotropicCols.col}\,j$, $y'=\text{perpCols.col}\,i$, the compact-support membership (`subset_tsupport`), and the nonvanishing pairing.
4. Apply D18 with $r=(c\delta)^f$ and $j=4n^3$. This gives a bound $\texttt{ofReal}(C\,((c\delta)^f)^{4n^3}\,\text{height}^d)$. Since $d=4fn^2$, `ring_nf` identifies it with $C(c^n)^d(\delta^n\,\text{height}\,x)^d$.

## D23. `New.Space.exists_tsum_enorm_irreducibleTerm_le` (theorem)

**Statement.** Let $V$, $B\in\mathbb N$, $k$, $hB$: $13(\operatorname{card}n)^3\le B$, $\varphi\in\texttt{TestFunction}(G_f)$, $hk$ as in D18. Then there is $C\in\mathbb R$ with, for every $x\in G$,
$$\sum'_\gamma\|V.\texttt{irreducibleTerm}\,k\,\varphi\,\gamma\,x\|_e\le\texttt{ofReal}(C).$$

**Proof.**
1. Take $\kappa>0$ from `exists_cuspFrame_of_height` with the open subgroup $J=\top$ of $G_f$. Take $C_0$ from D19 (using D3) and $C_1$ from D22. The constant is $\max(C_0\kappa^d,\,C_1\kappa^d)$.
2. Fix $x$. Get $\delta>0$ with $\delta^{\operatorname{card}n}\,\text{height}\,x=\kappa$, and (if $\delta\le1$) a cusp frame. Rewrite $\texttt{irreducibleTerm}$ via D7 as `kernelTerm` with $Z=\{\gamma\mid\operatorname{charpoly}\text{ irreducible}\}$.
3. If $1\le\delta$: D19 with $Z$, $g=x$ bounds the sum by $C_0\,\text{height}^d$. By D15, $\text{height}^d\le(\delta^n\,\text{height})^d=\kappa^d$, so the sum is $\le C_0\kappa^d\le$ the maximum.
4. If $\delta\le1$: take the frame $A$. Each $\gamma\in Z$ lies outside $\texttt{spanStabilizer}\,V.J\,A.\texttt{isotropicCols}$, by `IsIsotropicFrame.not_irreducible_charpoly` (applied with `A.ne_zero` and `A.isIsotropicFrame`). D22 then bounds the sum by $C_1(\delta^n\,\text{height}\,x)^d=C_1\kappa^d$.

## D24. `New.Space.exists_norm_partialKernel_spanStabilizer_le` (theorem)

**Statement.** Let $V$, $B\in\mathbb N$, $k:G_\infty\to\mathbb C$, $hB$: $13(\operatorname{card}n)^3\le B$, $\varphi\in\texttt{TestFunction}(G_f)$, $he$: `IsCuspKernel B k`, and $J$ an implicit subgroup of $G_f$ with `[IsLevel J]`. Assume $h_{\text{level}}$: for all $u\in J$ and $y\in G_f$, $\varphi(u^{-1}y)=\varphi(y)$. Then there is $C\in\mathbb R$ such that for all $x\in G$, $\delta\ge0$, $A:(V.\texttt{move}\,x).\texttt{CuspFrame}\,\delta$ with $(V.\texttt{move}\,x).\texttt{RadicalCovered}\,A.\texttt{isotropicCols}\,\delta\,J$, and all $S:\texttt{Set }E[X]$:
$$\big\|V.\texttt{partialKernel}\,k\,\varphi\,Z\,x\,x\big\|\le C\,\big(\delta^{\operatorname{card}n}\,V.\texttt{height}\,x\big)^{d},$$
where $Z=\{\gamma\in U(V.J)\mid\gamma\in\texttt{spanStabilizer}\,V.J\,A.\texttt{isotropicCols}\ \wedge\ \operatorname{charpoly}(\gamma)\in S\}$.

**Proof.**
1. D19 (using D3 and `he.decay`) gives $C_{19}$ and the bound on enorm-sums. Apply `exists_norm_le_of_radicalCovered` to `he` with $j=\operatorname{card}n\cdot d$, getting $\delta_0>0$. The final constant is $C_{19}/\delta_0^{\operatorname{card}n\cdot d}$.
2. Invariance of $Z$: if $(\nu,1)\in\texttt{dilationGroup}\,A.\texttt{isotropicCols}$, then $\nu\gamma\in Z\iff\gamma\in Z$.
   - $\nu$ is in the span stabilizer (`mem_spanStabilizer_of_mem_dilationGroup`), so $\nu\gamma$ is in the stabilizer iff $\gamma$ is.
   - For $\gamma$ in the stabilizer, $\operatorname{charpoly}(\nu\gamma)=\operatorname{charpoly}(\gamma)$ by `IsIsotropicFrame.charpoly_radical_mul`.
3. Let $F(g)=V.\texttt{partialKernel}\,k\,\varphi\,Z\,g\,x$.
   - $\|F(g)\|\le C_{19}\,\text{height}^d$ for all $g$, by D1.
   - $F$ has level $J$ by D11.
   - $\texttt{realConv}\,k\,F=F$ by D13, using `he.toIsIdempotentKernel` and the enorm-sum bound.
   - $F$ is measurable (`fun_prop`).
   - $F$ is continuous: rewrite $F=\texttt{realConv}\,k\,F$ and apply `continuous_realConv` with the open subgroup $J$, using the bounded-measurable bundle, the level property and integrability of $k$.
4. Apply the `exists_norm_le_of_radicalCovered` conclusion with $W=V$, $g=x$, $X=\text{isotropicCols}$, the cover hypothesis, and the invariance $F(\texttt{ratEmbed}(\nu)g)=F(g)$ from D10 and step 2. This gives
$$\|F(x)\|\le(\delta/\delta_0)^{\operatorname{card}n\cdot d}\,C_{19}\,\text{height}^d.$$
5. `ring` rewrites this as $\dfrac{C_{19}}{\delta_0^{\operatorname{card}n\,d}}(\delta^{\operatorname{card}n}\text{height}\,x)^d$.

## D25. `New.Space.exists_norm_tsum_polyTerm_le` (theorem)

**Statement.** Let $V$, $B\in\mathbb N$, $k:G_\infty\to\mathbb C$, $hB$: $13(\operatorname{card}n)^3\le B$, $\varphi\in\texttt{TestFunction}(G_f)$, $he$: `IsCuspKernel B k`. Then there is $D\in\mathbb R$ such that for all $x\in G$ and $S:\texttt{Set }E[X]$:
$$\Big\|\sum'_\gamma V.\texttt{polyTerm}\,k\,\varphi\,S\,\gamma\,x\Big\|\le D.$$

**Proof.**
1. Use `TestFunction.exists_isLevel_invariant φ` to get a level $J$ with $\varphi(u^{-1}y)=\varphi(y)$ for $u\in J$. Take $\kappa$ from `exists_cuspFrame_of_height` with the open subgroup $J$. Take $C_0$ from D19, $C_1$ from D22, and $C_2$ from D24. All three use `he.decay` and D3. Set $D=\max(C_0\kappa^d,\ C_2\kappa^d+C_1\kappa^d)$.
2. Fix $x$, $S$. Get $\delta$ with $\delta^{\operatorname{card}n}\,\text{height}\,x=\kappa$, and (if $\delta\le1$) a cusp frame $A$ with `RadicalCovered`. Let $\text{inS}=\{\gamma\mid\operatorname{charpoly}(\gamma)\in S\}$. By D7 the sum equals $V.\texttt{partialKernel}\,k\,\varphi\,\text{inS}\,x\,x$.
3. If $1\le\delta$: by D1 and D19, the norm is $\le C_0\,\text{height}^d$. By D15, this is $\le C_0(\delta^n\text{height})^d=C_0\kappa^d$.
4. If $\delta\le1$: let $\text{stab}=\texttt{spanStabilizer}\,V.J\,A.\texttt{isotropicCols}$. Split $\text{inS}$ into $\text{stab}\cap\text{inS}$ and $\text{inS}\setminus\text{stab}$.
   - The partial kernel for $\text{inS}$ is the sum of the partial kernels for these two pieces. This uses summability from D20 to add the two series, together with a case split on $\gamma\in\text{stab}$.
   - The $\text{stab}\cap\text{inS}$ piece has norm $\le C_2(\delta^n\,\text{height})^d=C_2\kappa^d$ by D24.
   - The $\text{inS}\setminus\text{stab}$ piece has norm $\le C_1(\delta^n\,\text{height})^d=C_1\kappa^d$ by D1 and D22.
   - The triangle inequality combines the two.
