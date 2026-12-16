---
module: "src/Lib/General/Groups/BesselGroups.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a6dd320489ef8d74e29d2c4b8db9d3c6e0420b4b99e7b9d436297f661329ded2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 41, "undecided": 19, "verified": 18, "wrong": 4}
---

# Account of the module (namespace `New`)

## Setting

- The whole module is a `noncomputable section` inside the namespace `New`. The namespaces `Matrix`, `Fin`, `Finset` and `IsLocalRing` are open.
- Section variables:
  - $R$ is a commutative ring in an arbitrary universe.
  - $\mathfrak s$ is an explicit variable of type `Shape`.
  - $S$ is a finite type in an arbitrary universe, with a `Fintype` instance.
  - $a,b,c : S\to \mathrm{Type}$ are implicit. They are families of types in `Type`, not in a general universe.
  - $A$ is an explicit family $A_s : \mathrm{Matrix}(a_s)(b_s)\,R$.
  - $R'$ is a commutative ring, and $\varphi : R\to+*R'$ is a ring homomorphism.
- Later variables, introduced as they appear:
  - A type $n$ in an arbitrary universe, with `Fintype` and `DecidableEq`.
  - A linearly ordered type $\alpha$ and an explicit function $\mathrm{lev}:n\to\alpha$.
  - `StarRing` on $R$, and an explicit matrix $\gamma$ indexed by the Bessel index of $\mathfrak s$.
  - After `Shape.Form.splitGram`, $\mathfrak s$ becomes implicit and $T:\mathfrak s.\mathrm{Form}\,R$ becomes explicit. Just before `frameMatrix`, $T$ becomes implicit.
  - At the end, $k:\mathbb N$ is implicit, $W:\mathrm{Type}$ is an explicit commutative ring (with `IsLocalRing W` added to the section variables, used only by D41 and omitted from D40's signature), and $\tau:\mathrm{Fin}\,k\to\mathbb N$ is explicit.
- `Shape` lives in `Type 1` (since its field `κ` lives in `Type`), whereas `κ`, `MiddleIndex`, `BesselIndex`, and `SplitIndex ϱ μ` (with `μ : Type`) all live in `Type`.
- At the end the module exports `Shape.besselFrame` and `Shape.middleGram`, and `Shape.Form.splitGram`, `frameGram`, `besselU`, `besselFixer`, `besselU0`.

---

## D1. `New.Shape` (structure, in `Type 1`)

The fields, in order, are:
1. `ϱ : ℕ`.
2. `κ : Type`, a type in `Type`.
3. `fintypeIndex : Fintype κ`, an instance field.
4. `decEqIndex : DecidableEq κ`, an instance field.
5. `k₀ : κ`, a distinguished element.

Both instance fields are registered as global instances.

## D2. `New.kroneckerPi` (def)

Parameters: $S$ (finite), $a,b:S\to\mathrm{Type}$ (implicit), and the explicit family $A$ of matrices over $R$.

It is the matrix with row index set $\prod_{s}a_s$ and column index set $\prod_s b_s$ (dependent functions). Its entry at $(\beta,\alpha)$ is $\prod_{s\in S}A_s(\beta_s,\alpha_s)$.

## D3. `New.kroneckerPi_mul` (theorem)

Hypotheses: `DecidableEq S`, `Fintype (b s)` for each $s$, and a family $B_s:\mathrm{Matrix}(b_s)(c_s)R$.

Conclusion: $\mathrm{kroneckerPi}(s\mapsto A_s B_s)=\mathrm{kroneckerPi}(A)\cdot \mathrm{kroneckerPi}(B)$.

Proof: extensionality on entries, then unfold the definition and the matrix product. Rewrite a product over $s$ of sums over $b_s$ as a sum over dependent functions (`prod_univ_sum`). Then split the product of products with `prod_mul_distrib`.

## D4. `New.kroneckerPi_one` (theorem, simp)

Hypothesis: `DecidableEq (a s)` for each $s$.

Conclusion: $\mathrm{kroneckerPi}(s\mapsto 1)=1$ on the product index type.

Proof: entrywise. The product of Kronecker deltas is 1 iff all coordinates agree. This uses `prod_boole`, function extensionality and `one_apply`.

## D5. `New.kroneckerPi_map` (theorem)

Conclusion: $\mathrm{kroneckerPi}(s\mapsto (A_s).\mathrm{map}\,\varphi)=(\mathrm{kroneckerPi}\,A).\mathrm{map}\,\varphi$.

Proof: unfold and use entrywise simplification. $\varphi$ commutes with the finite product.

## D6. `New.wave` (def)

For $c:\mathbb C$, $\mathrm{wave}(c)=\exp(c-\overline{c})$. Here the conjugate is `starRingEnd ℂ c`.

## D7. `New.norm_wave` (theorem, simp)

For $c:\mathbb C$, $\|\mathrm{wave}(c)\|=1$.

Proof: unfold `wave` and apply `Complex.norm_exp`, which gives $\|\exp z\|=e^{\mathrm{Re}\,z}$. Since $\mathrm{Re}(c-\bar c)=0$, the norm is $e^0=1$.

## D8. `New.SplitIndex` (abbrev)

For $\varrho:\mathbb N$ and $\mu:\mathrm{Type}$, $\mathrm{SplitIndex}\,\varrho\,\mu := \mathrm{Fin}\,\varrho\oplus(\mu\oplus\mathrm{Fin}\,\varrho)$, a type in `Type`.

## D9. `New.Shape.MiddleIndex` (abbrev)

$\mathfrak s.\mathrm{MiddleIndex}:=\mathfrak s.\kappa\oplus\mathrm{Unit}$, in `Type`.

## D10. `New.Shape.BesselIndex` (abbrev)

$\mathfrak s.\mathrm{BesselIndex}:=\mathrm{SplitIndex}\ \mathfrak s.\varrho\ \mathfrak s.\mathrm{MiddleIndex}$, in `Type`.

## D11. `New.Shape.n` (abbrev)

$\mathfrak s.n:=\mathfrak s.\varrho+1\in\mathbb N$.

## D12. `New.Shape.indexX₀` (abbrev)

For $j:\mathfrak s.\kappa$, the Bessel index obtained by injecting $j$ into the middle part. Concretely it is `inr (inl (inl j))`: the right summand of the outer sum, then the left summand (the middle) of the inner sum, then the $\kappa$ summand of the middle index.

## D13. `New.Shape.z` (abbrev)

The Bessel index `inr (inl (inr ()))`, which is the Unit element of the middle index.

## D14. `New.Shape.top` (abbrev)

$\mathfrak s.\mathrm{top}:=\mathrm{Fin.last}\ \mathfrak s.\varrho:\mathrm{Fin}(\mathfrak s.\varrho+1)$.

## D15. `New.Shape.Form` (abbrev)

For a type $R$ (explicit argument), $\mathfrak s.\mathrm{Form}\,R:=\mathrm{Matrix}\ \mathfrak s.\mathrm{MiddleIndex}\ \mathfrak s.\mathrm{MiddleIndex}\ R$.

## D16. `New.Shape.k` (abbrev)

$\mathfrak s.k:=|\mathfrak s.\kappa|$, the cardinality (`Fintype.card`), a natural number.

## D17. `New.Shape.r` (abbrev)

$\mathfrak s.r:=|\mathfrak s.\mathrm{BesselIndex}|$, the cardinality, a natural number.

## D18. `New.BesselIndex.level` (def)

Parameters: implicit $\varrho:\mathbb N$ and $\mu:\mathrm{Type}$. It is a function $\mathrm{SplitIndex}\,\varrho\,\mu\to\mathbb N$ defined by cases:
- $\mathrm{inl}(a)\mapsto a$, with $a\in\mathrm{Fin}\,\varrho$ viewed as a natural number.
- $\mathrm{inr}(\mathrm{inl}\,m)\mapsto\varrho$.
- $\mathrm{inr}(\mathrm{inr}\,a)\mapsto 2\varrho-a$, with natural-number (truncated) subtraction.

## D19. `New.eStar` (abbrev, usable as a match pattern)

For implicit $\mu:\mathrm{Type}$, $\varrho:\mathbb N$ and explicit $a:\mathrm{Fin}\,\varrho$, $\mathrm{eStar}(a):=\mathrm{inr}(\mathrm{inr}\,a):\mathrm{SplitIndex}\,\varrho\,\mu$.

## D20. `New.Floors.hyperbolicGram` (abbrev)

Parameters: implicit $\mu$ (arbitrary universe), explicit $\sigma$ with `DecidableEq σ`, and explicit $T:\mathrm{Matrix}\ \mu\ \mu\ R$.

It is a matrix over $R$ indexed by $\sigma\oplus(\mu\oplus\sigma)$ on both sides. It is `fromBlocks` with respect to the splitting $\sigma\,|\,(\mu\oplus\sigma)$:
- Top-left block: $0$.
- Top-right block: the $\sigma\times(\mu\oplus\sigma)$ matrix with zero $\mu$-columns and identity on the $\sigma$-columns.
- Bottom-left block: the $(\mu\oplus\sigma)\times\sigma$ matrix with zero $\mu$-rows and identity on the $\sigma$-rows.
- Bottom-right block: the $(\mu\oplus\sigma)$-square matrix with $T$ in the $\mu\times\mu$ corner and zeros elsewhere.

So the nonzero entries are $\delta_{st}$ between the left $\sigma$ and the right $\sigma$ (in both orders), and $T$ on the middle block.

## D21. `New.Shape.besselFrame` (def)

$\mathfrak s.\mathrm{besselFrame}:\mathrm{Fin}(\varrho+1)\to\mathfrak s.\mathrm{BesselIndex}$ is `Fin.snoc` of the injection $\mathrm{Sum.inl}:\mathrm{Fin}\,\varrho\to\mathrm{BesselIndex}$ with the value $\mathfrak s.z$. Thus $i<\varrho\mapsto\mathrm{inl}(i)$, and the last index maps to $z$.

## D22. `New.Shape.middleGram` (def)

Parameters: $\mathfrak s$ explicit and $N:R$ explicit. The result is in $\mathfrak s.\mathrm{Form}\,R$. It is `fromBlocks` with respect to $\kappa\oplus\mathrm{Unit}$:
- The $\kappa\times\kappa$ block is the identity.
- Both off-diagonal blocks are $0$.
- The $\mathrm{Unit}\times\mathrm{Unit}$ block is the $1\times1$ matrix with entry $-N$.

## D23. `New.Shape.Form.splitGram` (def)

Parameters: $\mathfrak s$ implicit and $T:\mathfrak s.\mathrm{Form}\,R$ explicit. The result is `Floors.hyperbolicGram (Fin 𝔰.ϱ) T`, a matrix indexed by $\mathfrak s.\mathrm{BesselIndex}$ on both sides.

## D24. `New.parabolic` (def)

Parameters: $n$ finite with decidable equality, $\alpha$ linearly ordered, $R$ a commutative ring (implicit), and $\mathrm{lev}:n\to\alpha$ explicit. It is a subgroup of $\mathrm{GL}_n(R)$.

Its carrier is the set of $g$ whose underlying matrix is block triangular with respect to lev. That is, $g_{ij}=0$ whenever $\mathrm{lev}(j)<\mathrm{lev}(i)$.

Closure: multiplication uses `BlockTriangular.mul`, the identity uses `blockTriangular_one`, and inverses use `blockTriangular_inv_of_blockTriangular`.

## D25. `New.blockHom` (def)

Parameters: lev explicit and $a:\alpha$ explicit. It is a monoid homomorphism $\mathrm{parabolic}(\mathrm{lev})\to\mathrm{GL}_{\{i:\,\mathrm{lev}\,i=a\}}(R)$.

It is built with `MonoidHom.toHomUnits` from the monoid map sending $g$ to its square block $g|_{\{\mathrm{lev}=a\}\times\{\mathrm{lev}=a\}}$ (`toSquareBlock`).
- Preserving 1 follows from `toBlock_one_self`.
- Multiplicativity: in the product of $g$ and $h$, the sum over $x$ for entry $(i,j)$ in the block reduces to $x$ in the block. This is because $g_{ix}=0$ unless $\mathrm{lev}\,x\ge\mathrm{lev}\,i=a$, and $h_{xj}=0$ unless $\mathrm{lev}\,x\le\mathrm{lev}\,j=a$.

## D26. `New.agreeWithOneOn` (def, classical decidability open)

Parameters, all explicit: a relation $r:n\to n\to\mathrm{Prop}$, a commutative ring $R$ (this binder shadows the section $R$), and a hypothesis $h_{\mathrm{split}}:\forall i,k,j,\ r(i,j)\to r(i,k)\lor r(k,j)$.

It is a subgroup of $\mathrm{GL}_n(R)$ with carrier $\{u\mid\forall i,j,\ r(i,j)\to u_{ij}=\delta_{ij}\}$. It is built with `Subgroup.ofDiv`, which requires 1 in the set (immediate) and closure under $x,y\mapsto xy^{-1}$.

Proof of the closure:
1. For $x,y$ in the set and $r(i,j)$, show $y^{-1}$ is in `parabolic` for the level function $k\mapsto(\text{if } r(i,k)\text{ then }0\text{ else }1)$. This uses that $y$ itself lies in that parabolic. Suppose $r(i,b)$ and $\neg r(i,a)$. Then $h_{\mathrm{split}}$ gives $r(a,b)$, so $y_{ab}=\delta_{ab}=0$, as $a\ne b$.
2. Hence $(y^{-1})_{kj}=0$ whenever $\neg r(i,k)$ and $r(i,j)$.
3. For every $k$, $x_{ik}(y^{-1})_{kj}=y_{ik}(y^{-1})_{kj}$. When $r(i,k)$ this holds because $x_{ik}=\delta_{ik}=y_{ik}$. Otherwise both sides vanish by step 2.
4. So $(xy^{-1})_{ij}=(yy^{-1})_{ij}=\delta_{ij}$.

## D27. `New.unitriangular` (abbrev)

Parameters: lev explicit and a commutative ring $R$ explicit. It is a subgroup of $\mathrm{GL}_n(R)$, equal to `agreeWithOneOn` with $r(i,j):=\mathrm{lev}(i)\ge\mathrm{lev}(j)$.

The splitting hypothesis is discharged by totality of the order: given $\mathrm{lev}\,j\le\mathrm{lev}\,i$, either $\mathrm{lev}\,k\le\mathrm{lev}\,i$, or $\mathrm{lev}\,i\le\mathrm{lev}\,k$ and then $\mathrm{lev}\,j\le\mathrm{lev}\,k$ by transitivity.

So the members are the $u$ with $u_{ij}=\delta_{ij}$ whenever $\mathrm{lev}(j)\le\mathrm{lev}(i)$.

## D28. `New.mem_agreeWithOneOn` (theorem, simp)

Implicit: $r$, $h_{\mathrm{split}}$, $x:\mathrm{GL}_n(R)$. The statement is $x\in\mathrm{agreeWithOneOn}\,r\,R\,h_{\mathrm{split}}\iff\forall a,b,\ r(a,b)\to x_{ab}=\delta_{ab}$. The proof is `rfl`.

## D29. `New.conj_mem_unitriangular` (theorem)

Hypotheses:
- Implicit $\mathrm{lev}:n\to\alpha$ and $u,d\in\mathrm{GL}_n(R)$.
- $hd$: the matrix of $d$ is block triangular with respect to lev.
- $hu$: $u\in\mathrm{unitriangular}\,\mathrm{lev}\,R$.

Conclusion: $d^{-1}ud\in\mathrm{unitriangular}\,\mathrm{lev}\,R$.

Proof: take $i,j$ with $\mathrm{lev}\,j\le\mathrm{lev}\,i$. The inverse $d^{-1}$ is block triangular, by `parabolic`'s inverse closure. For all $k,l$, $(d^{-1})_{ik}u_{kl}d_{lj}=(d^{-1})_{ik}\delta_{kl}d_{lj}$. If the left side is nonzero then $\mathrm{lev}\,i\le\mathrm{lev}\,k$ and $\mathrm{lev}\,l\le\mathrm{lev}\,j$. Together with $\mathrm{lev}\,j\le\mathrm{lev}\,i$ this gives $\mathrm{lev}\,l\le\mathrm{lev}\,k$, so $hu$ applies. Therefore the $(i,j)$ entry equals that of $d^{-1}\cdot 1\cdot d=1$, which is $\delta_{ij}$.

## D30. `New.det_eq_one_of_unitriangular` (theorem)

Hypotheses: implicit lev and $Z:\mathrm{Matrix}\,n\,n\,R$, and $hZ:\forall a,b,\ \mathrm{lev}\,b\le\mathrm{lev}\,a\to Z_{ab}=\delta_{ab}$.

Conclusion: $\det Z=1$.

Proof:
1. $Z$ is block triangular, since for $\mathrm{lev}\,b<\mathrm{lev}\,a$ we have $a\ne b$ and so $Z_{ab}=0$.
2. Every diagonal block $Z|_{\{\mathrm{lev}=a\}}$ equals the identity, since all its entries agree with the identity by $hZ$.
3. The determinant of a block-triangular matrix is the product of the determinants of its diagonal blocks, so $\det Z=1$.

## D31. `New.leadingMinor` (def)

Parameters: implicit $i:\mathbb N$, explicit $Z:\mathrm{Matrix}(\mathrm{Fin}\,i)(\mathrm{Fin}\,i)R$, and explicit $l:\mathrm{Fin}(i+1)$.

The value is the determinant of the submatrix of $Z$ whose rows and columns are both reindexed by `castLE` of $l\le i$. This is the $l\times l$ upper-left minor, using the first $l$ rows and columns.

## D32. `New.Filling.scaleAt` (abbrev)

Parameters: implicit $\mu$ in an arbitrary universe with `DecidableEq`, explicit $p:R$, explicit $k_0:\mu$ (no `StarRing R` assumption is required here or in D33–D34; `StarRing R` enters in D35–D39). The result is the diagonal matrix $\mathrm{Matrix}\,\mu\,\mu\,R$ with entry $p$ at $k_0$ and $1$ elsewhere.

## D33. `New.frameImage` (abbrev)

Parameters: an arbitrary implicit type $R$ (no `CommRing R` or `StarRing R` instance is required), $\mathfrak s$ implicit, and $\gamma$ explicit, a matrix indexed by $\mathrm{BesselIndex}$ on both sides. The result is the matrix $\mathrm{BesselIndex}\times\mathrm{Fin}(\varrho+1)\to R$ obtained by taking all rows and the columns $\mathrm{besselFrame}(j)$. That is, its $(i,j)$ entry is $\gamma_{i,\mathrm{besselFrame}(j)}$.

## D34. `New.Shape.Form.frameGram` (def)

Parameters: $T:\mathfrak s.\mathrm{Form}\,R$ explicit and $\gamma$ explicit. It is the matrix $\mathrm{Matrix}(\mathrm{Fin}(\varrho+1))(\mathrm{Fin}(\varrho+1))R$ given by the $\mathrm{besselFrame}$ rows and columns of the product $T.\mathrm{splitGram}\cdot\gamma$.

## D35. `New.Shape.Form.G` (abbrev)

For $T$ explicit, $T.G:=U(T.\mathrm{splitGram})$. It is a subgroup of $\mathrm{GL}_{\mathfrak s.\mathrm{BesselIndex}}(R)$. By the definition of `New.U`, it consists of the $g$ with $g^{H}\cdot T.\mathrm{splitGram}\cdot g=T.\mathrm{splitGram}$, where $g^H$ is the conjugate transpose.

## D36. `New.frameMatrix` (def)

Here $T$ is implicit and $\gamma:T.G$ is explicit. The result is the square matrix of size $\varrho+1$ obtained from the underlying matrix of $\gamma$ by taking the rows and columns $\mathrm{besselFrame}(i)$ and $\mathrm{besselFrame}(j)$.

## D37. `New.Shape.Form.besselU` (def)

With $T$ implicit, this is a subgroup of $T.G$. It is the preimage in $T.G$ (`Subgroup.subgroupOf`) of $\mathrm{unitriangular}\ \mathrm{BesselIndex.level}\ R\le\mathrm{GL}_{\mathrm{BesselIndex}}(R)$. The level function is `BesselIndex.level` on the Bessel index type, with $\mathbb N$ as the ordered type.

## D38. `New.Shape.Form.besselFixer` (def)

With $T$ implicit, this is a subgroup of $T.G$. It is the preimage in $T.G$ of the subgroup `agreeWithOneOn` for the relation $r(i,j):\iff j\in\mathrm{range}(\mathfrak s.\mathrm{besselFrame})$.

The splitting hypothesis holds because $r(k,j)$ follows from $r(i,j)$. So the elements are those $\gamma\in T.G$ with $\gamma_{ij}=\delta_{ij}$ for all $i$ and every column $j$ in the range of the frame. In other words, $\gamma$ fixes the frame columns.

## D39. `New.Shape.Form.besselU0` (def)

The subgroup of $T.G$ given by the intersection (infimum) $T.\mathrm{besselU}\sqcap T.\mathrm{besselFixer}$.

## D40. `New.levi` (def)

Parameters: $k$ implicit, $W:\mathrm{Type}$ explicit with `CommRing` (no `IsLocalRing` assumption is required), and $\tau:\mathrm{Fin}\,k\to\mathbb N$ explicit. It is a subgroup of $\mathrm{GL}_{\mathrm{Fin}\,k}(W)$.

It is `agreeWithOneOn` for $r(i,j):\iff\tau(i)\ne\tau(j)$, with the splitting hypothesis proved from: if $\tau i\ne\tau j$ then $\tau i\ne\tau l$ or $\tau l\ne\tau j$. This subgroup is then re-presented via `Subgroup.copy` with the carrier $\{g\mid\forall i,j,\ \tau i\ne\tau j\to g_{ij}=0\}$.

The copy is valid because, when $\tau i\ne\tau j$, we have $i\ne j$, so the identity entry is $0$. The two carriers therefore coincide, and the proof is by extensionality and simplification.

So $\mathrm{levi}$ is the group of invertible matrices that vanish between positions with different $\tau$-values.

## D41. `New.parahoric` (def)

Parameters: $k$ implicit, $W:\mathrm{Type}$ explicit with `CommRing` and `IsLocalRing`, and $\tau:\mathrm{Fin}\,k\to\mathbb N$ explicit. It is a subgroup of $\mathrm{GL}_{\mathrm{Fin}\,k}(W)$. It is the preimage (`comap`) under the map $\mathrm{GL}_k(W)\to\mathrm{GL}_k(\text{residue field of }W)$ induced by `residue W` (`GeneralLinearGroup.map`) of the subgroup $\mathrm{parabolic}(\mathrm{toDual}\circ\tau)$. The level function takes values in the order dual $\mathbb N^{\mathrm{op}}$.

So $g$ lies in $\mathrm{parahoric}$ iff its reduction modulo the maximal ideal has entry $(i,j)$ equal to $0$ whenever $\tau(i)<\tau(j)$. This is block triangularity for the reversed order.
