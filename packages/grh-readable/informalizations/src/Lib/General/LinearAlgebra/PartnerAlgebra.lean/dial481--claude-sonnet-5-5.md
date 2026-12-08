---
module: "src/Lib/General/LinearAlgebra/PartnerAlgebra.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a56c01332aefacf2138cfd92cde4306d32601efff8ac8907884b17319147226a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 13, "verified": 9, "wrong": 4}
---

# Setting

The module sits inside a `noncomputable section`. The first declaration, D1, is stated at top level under the full name `New.isUnit_of_mapMatrix`. Everything after it is in the namespace `New`, with the namespaces `Matrix` and `Function` opened.

Throughout, $\mathrm{GL}_n(R)$ is the group of units of the matrix ring $M_n(R)$. For $k\in \mathrm{GL}_n(R)$ I write $k$ also for its underlying matrix and $k^{-1}$ for the inverse matrix. Several notions from the reference material are used as given:

- $\mathrm{intGL}_n(O)$ is the subgroup of $\mathrm{GL}_n(R)$ of matrices whose entries and whose inverse's entries lie in the subring $O$.
- "Primitive over $O$" is `IsPrimitiveMatrix`: $X$ has entries in $O$ and has a left inverse with entries in $O$.
- `HasLeftInv`, `liftIntegralFn`, `invTransposeGL`, `reindexGL`, `blockGL`, `IsValuationPair` and the rest are likewise used as given.

**Section `Blocks`.** The variables are:

- Types $R, a, b, n$, each in `Type` (not an arbitrary universe).
- $R$ is a commutative ring, $n$ is a finite type with decidable equality.
- $O\subseteq R$ is a subring, explicit at first; it becomes implicit after D4.
- $y$ is an implicit matrix in $M_{n\times b}(R)$.
- $e : b\oplus a\simeq n$ is an explicit equivalence.
- $k\in \mathrm{GL}_n(R)$ is explicit.

From D15 onward $a$ and $b$ are also assumed finite. From D17 onward they also have decidable equality. Each declaration only includes the variables and assumptions it uses.

**Section `Lift`.** The variables are:

- Types $R,a,b,n,F,l,m$, all in `Type`.
- $R$ and $F$ are commutative rings.
- $n$ is finite with decidable equality.
- $O\subseteq F$ is an implicit subring.
- $l$ and $m$ are finite types.

**Namespace `AreMatched`.** The variables are types $R,a,b,n$ in `Type`, with $R$ a commutative ring and $a,b,n$ finite types. $n$ has decidable equality. Later, $a,b$ also get decidable equality, and the following implicit variables are introduced: a subring $O\subseteq R$, $e:b\oplus a\simeq n$, a multiplicative character $\chi:R\to\mathbb C$, $\Phi: M_{a\times n}(R)\to\mathbb C$ and $\Psi:M_{n\times b}(R)\to\mathbb C$.

---

## D1. `New.isUnit_of_mapMatrix`

**Statement.** Let $R,S$ be commutative rings, $n$ a finite type with decidable equality, and $f:R\to S$ a ring homomorphism that is a local homomorphism. Let $M\in M_n(R)$. If the entrywise image $f(M)$ is a unit of $M_n(S)$, then $M$ is a unit of $M_n(R)$.

**Proof.** A square matrix over a commutative ring is a unit iff its determinant is a unit. Rewrite hypothesis and goal this way. Since $f(\det M)=\det f(M)$ (`RingHom.map_det`), the element $f(\det M)$ is a unit. Because $f$ is local, `isUnit_of_map_unit` gives that $\det M$ is a unit.

## D2. `New.invLastRows` (abbrev)

For $e:b\oplus a\simeq n$ and $k\in\mathrm{GL}_n(R)$, both explicit, this is the matrix in $M_{a\times n}(R)$ with entries
$$\mathrm{invLastRows}(e,k)_{i,j}=(k^{-1})_{e(\mathrm{inr}\, i),\,j}.$$
It consists of the rows of $k^{-1}$ indexed by the "$a$-part" of $n$.

## D3. `New.firstCols` (abbrev)

For the same $e,k$, this is the matrix in $M_{n\times b}(R)$ with entries
$$\mathrm{firstCols}(e,k)_{i,j}=k_{i,\,e(\mathrm{inl}\, j)}.$$
It consists of the columns of $k$ indexed by the "$b$-part" of $n$.

## D4. `New.AreMatched` (structure)

**Parameters** (all explicit, after the implicit types $R,a,b,n$ and instances making $R$ a commutative ring and $n$ finite with decidable equality):

- $O : \mathrm{Subring}\ R$
- $e : b\oplus a\simeq n$
- $\chi:\mathrm{MulChar}\ R\ \mathbb C$
- $\Phi : M_{a\times n}(R)\to\mathbb C$
- $\Psi : M_{n\times b}(R)\to\mathbb C$

**Fields**, in order:

1. `supp_left`: for every $x\in M_{a\times n}(R)$, if $\Phi(x)\neq0$ then there is $k\in\mathrm{intGL}_n(O)$ with $x=\mathrm{invLastRows}(e,k)$.
2. `supp_right`: for every $y\in M_{n\times b}(R)$, if $\Psi(y)\ne0$ then there is $k\in\mathrm{intGL}_n(O)$ with $y=\mathrm{firstCols}(e,k)$.
3. `apply_eq`: for every $k\in\mathrm{intGL}_n(O)$,
$$\Phi(\mathrm{invLastRows}(e,k))=\chi(\det k)\cdot\Psi(\mathrm{firstCols}(e,k)).$$

## D5. `New.invFirstRows` (abbrev)

With $O$ now implicit, for $e,k$ as before this is the matrix in $M_{b\times n}(R)$ with entries $(k^{-1})_{e(\mathrm{inl}\,i),\,j}$. These are the rows of $k^{-1}$ indexed by the "$b$-part".

## D6. `New.invFirstRows_mul_firstCols`

**Statement.** Assume $b$ has decidable equality. Then $\mathrm{invFirstRows}(e,k)\cdot\mathrm{firstCols}(e,k)=1_b$.

**Proof.** The product is the submatrix of $k^{-1}k=1_n$ at rows and columns $e\circ\mathrm{inl}$ (via `submatrix_mul`). Check entrywise using the entry formula for the identity matrix. Since $e\circ\mathrm{inl}$ is injective, this submatrix is the identity of size $b$.

## D7. `New.invLastRows_invTransposeGL`

**Statement.** Let $e' = (\mathrm{sumComm}_{a,b}).\mathrm{trans}\ e : a\oplus b\simeq n$. Then
$$\mathrm{invLastRows}(e,\ \mathrm{invTransposeGL}(k))=\big(\mathrm{firstCols}(e',k)\big)^{T}.$$

**Proof.** Definitional. The inverse of $\mathrm{invTransposeGL}(k)=(k^{-1})^T$ has underlying matrix $k^T$, and the index maps agree after swapping the summands.

## D8. `New.transpose_invLastRows`

**Statement.** With $e'$ as in D7,
$$\big(\mathrm{invLastRows}(e,k)\big)^T=\mathrm{firstCols}(e',\ \mathrm{invTransposeGL}(k)).$$

**Proof.** Definitional, as for D7.

## D9. `New.hasLeftInv_invLastRows_transpose`

**Statement.** Assume $a$ has decidable equality. Then $\mathrm{invLastRows}(e,k)^T$ has a left inverse over $R$.

**Proof.** Rewrite with D8, so the matrix is $\mathrm{firstCols}(e',\mathrm{invTransposeGL}(k))$. By D6 for $e'$ and $\mathrm{invTransposeGL}(k)$, the matrix $\mathrm{invFirstRows}(e',\mathrm{invTransposeGL}(k))$ is a left inverse.

## D10. `New.IsPrimitiveMatrix.mul_iff`

**Statement.** Assume $a$ and $b$ have decidable equality and $b$ is finite. Decidable equality of $n$ is not needed. Let $y\in M_{n\times b}(R)$ be primitive over $O$, and let $x\in M_{b\times a}(R)$. Then $yx$ is primitive over $O$ iff $x$ is primitive over $O$.

**Proof.** From primitivity of $y$ obtain integral entries of $y$ and an $O$-integral left inverse $L$ with $Ly=1$. Integrality of products comes from `IsIntMatrix.mul`.

- ($\Rightarrow$) Suppose $yx$ is integral with $O$-integral left inverse $M$.
  - Since $L(yx)=(Ly)x=x$, $x$ is integral, being a product of integral matrices.
  - The matrix $My$ is integral and $(My)x=M(yx)=1$, so $x$ is primitive.
- ($\Leftarrow$) Suppose $x$ is integral with $O$-integral left inverse $M$.
  - $yx$ is integral.
  - The matrix $ML$ is integral and $(ML)(yx)=M(Ly)x=Mx=1$.

## D11. `New.isPrimitiveMatrix_iff_mem_intGL`

**Statement.** For $k\in\mathrm{GL}_n(R)$, the matrix $k$ is primitive over $O$ iff $k\in\mathrm{intGL}_n(O)$.

**Proof.** Use `isPrimitiveMatrix_iff` (a square matrix is primitive iff it is the underlying matrix of an element of $\mathrm{intGL}_n(O)$) together with injectivity of the coercion from units to matrices.

## D12. `New.isPrimitiveMatrix_firstCols`

**Statement.** Assume $b$ has decidable equality. If $k\in\mathrm{intGL}_n(O)$, then $\mathrm{firstCols}(e,k)$ is primitive over $O$.

**Proof.** By `mem_intGL` all entries of $k$ and of $k^{-1}$ lie in $O$. So $\mathrm{firstCols}(e,k)$ is integral. The matrix $\mathrm{invFirstRows}(e,k)$ is integral, consisting of entries of $k^{-1}$. It is a left inverse by D6.

## D13. `New.exists_invLastRows_iff_transpose`

**Statement.** For $x\in M_{a\times n}(R)$, with $e'$ as in D7:
$$\big(\exists k\in\mathrm{intGL}_n(O):\ x=\mathrm{invLastRows}(e,k)\big)\iff\big(\exists k\in\mathrm{intGL}_n(O):\ x^T=\mathrm{firstCols}(e',k)\big).$$

**Proof.** Reindex the existential on the left through the group automorphism $\mathrm{invTransposeGL}$ of $\mathrm{GL}_n(R)$. For each $k$, the left side becomes: $\mathrm{invTransposeGL}(k)\in\mathrm{intGL}_n(O)$ and $x=\mathrm{invLastRows}(e,\mathrm{invTransposeGL}(k))$. Rewrite with D7 and with `invTransposeGL_mem_intGL` (which says $\mathrm{invTransposeGL}(k)\in\mathrm{intGL}_n(O)\iff k\in\mathrm{intGL}_n(O)$). Then use injectivity of transposition and $(x^T)^T=x$ to match the right side.

## D14. `New.invLastRows_mul_firstCols`

**Statement.** $\mathrm{invLastRows}(e,k)\cdot\mathrm{firstCols}(e,k)=0$ in $M_{a\times b}(R)$.

**Proof.** The product is the submatrix of $k^{-1}k=1$ at rows $e\circ\mathrm{inr}$ and columns $e\circ\mathrm{inl}$. Those index pairs are never equal, so all entries are $0$. The proof uses `submatrix_mul` and entrywise extensionality.

## D15. `New.det_fromRows_invLastRows`

**Statement.** Assume $a,b$ are finite with decidable equality. For $s\in M_{b\times n}(R)$, let $A=\mathrm{fromRows}(s,\mathrm{invLastRows}(e,k))\in M_{(b\oplus a)\times n}(R)$, the matrix with $s$ stacked on $\mathrm{invLastRows}(e,k)$. Then
$$\det\big(A\text{ with rows relabelled along }e^{-1}\big)\cdot\det k=\det\big(s\cdot\mathrm{firstCols}(e,k)\big).$$

**Proof.**

1. Let $\mathrm{lastCols}$ be the columns of $k$ indexed by $e\circ\mathrm{inr}$. As in D6, $\mathrm{invLastRows}(e,k)\cdot\mathrm{lastCols}=1_a$.
2. The column-relabelled $k$ is $\mathrm{fromCols}(\mathrm{firstCols}(e,k),\mathrm{lastCols})$.
3. Using D14 and step 1, the product of the relabelled $A$ with $k$, reindexed by $e$ on both sides, equals the block matrix with blocks $s\,\mathrm{firstCols}(e,k)$, $s\,\mathrm{lastCols}$ on top and $0$, $1$ below.
4. Apply multiplicativity of $\det$, invariance of $\det$ under reindexing by an equivalence (`det_submatrix_equiv_self`), and the formula for the determinant of a block triangular matrix with zero lower-left block (`det_fromBlocks_zero₂₁`). The lower-right block has determinant $1$, so the result is $\det(s\,\mathrm{firstCols}(e,k))$.

## D16. `New.firstCols_mul_invFirstRows_mul`

**Statement.** Let $y\in M_{n\times b}(R)$ with $\mathrm{invLastRows}(e,k)\,y=0$. Then
$$\mathrm{firstCols}(e,k)\cdot\big(\mathrm{invFirstRows}(e,k)\cdot y\big)=y.$$

**Proof.** With $\mathrm{lastCols}$ as in D15, first show
$$\mathrm{firstCols}(e,k)\,\mathrm{invFirstRows}(e,k)+\mathrm{lastCols}\cdot\mathrm{invLastRows}(e,k)=1.$$
To do so, write $1=kk^{-1}$, expand matrix entries, and split the sum over $n$ through the bijection $e$ into the sums over the two summands $b$ and $a$. Multiply the identity on the right by $y$. The hypothesis kills the second term, and associativity gives the claim.

## D17. `New.exists_firstCols_eq_mul`

**Statement.** Assume $a,b$ have decidable equality. The explicit arguments are $e$, $k$, a subring $O\subseteq R$ (explicit in this lemma), $g\in\mathrm{GL}_b(R)$ with $g\in\mathrm{intGL}_b(O)$, $f\in\mathrm{GL}_a(R)$ with $f\in\mathrm{intGL}_a(O)$, and $k\in\mathrm{intGL}_n(O)$. Then there is $j\in\mathrm{intGL}_n(O)$ with:

- $\mathrm{firstCols}(e,j)=\mathrm{firstCols}(e,k)\cdot g$,
- $\mathrm{invLastRows}(e,j)=f\cdot\mathrm{invLastRows}(e,k)$,
- $\det j\cdot\det f=\det k\cdot\det g$.

**Proof.** Let $d=\mathrm{reindexGL}_e(\mathrm{blockGL}(g,f^{-1}))\in\mathrm{GL}_n(R)$, the block diagonal matrix $\mathrm{diag}(g,f^{-1})$ relabelled by $e$.

- $d\in\mathrm{intGL}_n(O)$, by `mem_intGL`, the reindexing lemmas and `map_inv`.
- Take $j=kd$, which lies in $\mathrm{intGL}_n(O)$ by closure under products.
- The first two identities come from computing entries of $kd$ and of $d^{-1}k^{-1}$ in block form.
- The determinant identity follows from $\det d=\det g\cdot\det(f^{-1})$.

## D18. `New.exists_mul_eq_invLastRows_iff`

**Statement.** Assume $a,b$ have decidable equality, and $a,b$ finite. Let $f\in\mathrm{GL}_a(R)$ with $f\in\mathrm{intGL}_a(O)$, and $x\in M_{a\times n}(R)$. Then
$$\big(\exists k\in\mathrm{intGL}_n(O):\ f x=\mathrm{invLastRows}(e,k)\big)\iff\big(\exists k\in\mathrm{intGL}_n(O):\ x=\mathrm{invLastRows}(e,k)\big).$$

**Proof.**

- ($\Rightarrow$) Given $k$ with $fx=\mathrm{invLastRows}(e,k)$, apply D17 to $k$, with $g=1$ and $f^{-1}$ in the role of $f$. The resulting $j$ has $\mathrm{invLastRows}(e,j)=f^{-1}fx=x$.
- ($\Leftarrow$) If $x=\mathrm{invLastRows}(e,k)$, apply D17 with $g=1$ and $f$. The resulting $j$ has $\mathrm{invLastRows}(e,j)=f x$.

## D19. `New.exists_mul_eq_firstCols_iff`

**Statement.** Let $g\in\mathrm{GL}_b(R)$ with $g\in\mathrm{intGL}_b(O)$, and $y\in M_{n\times b}(R)$. Then
$$\big(\exists k\in\mathrm{intGL}_n(O):\ y g=\mathrm{firstCols}(e,k)\big)\iff\big(\exists k\in\mathrm{intGL}_n(O):\ y=\mathrm{firstCols}(e,k)\big).$$

**Proof.**

- ($\Rightarrow$) Given $k$, apply D17 to $k$ with $g^{-1}$ and $f=1$. The resulting $j$ has $\mathrm{firstCols}(e,j)=\mathrm{firstCols}(e,k)g^{-1}=y$.
- ($\Leftarrow$) If $y=\mathrm{firstCols}(e,k)$, apply D17 with $g$ and $f=1$.

## D20. `New.IsValuationPair.exists_firstCols_iff`

**Statement.** Assume $a,b$ finite with decidable equality. Let $O\subseteq R$ be a subring such that `IsValuationPair O` holds, and $y\in M_{n\times b}(R)$. Then
$$\big(\exists k\in\mathrm{intGL}_n(O):\ y=\mathrm{firstCols}(e,k)\big)\iff y\text{ is primitive over }O.$$

**Proof.**

- ($\Rightarrow$) Use D12.
- ($\Leftarrow$)
  1. Apply the Hermite-form theorem `IsValuationPair.hermite` to the embedding $b\hookrightarrow n$ given by $e\circ\mathrm{inl}$ and to $y$. It produces $k\in\mathrm{intGL}_n(O)$ and a matrix $D$ with $y=\mathrm{firstCols}(e,k)\,D$. The block-triangularity information is discarded.
  2. By D12, $\mathrm{firstCols}(e,k)$ is primitive. Since $y$ is primitive, D10 shows that $D$ is primitive.
  3. A primitive square matrix is the underlying matrix of some $g\in\mathrm{intGL}_b(O)$ (`isPrimitiveMatrix_iff`).
  4. So $y=\mathrm{firstCols}(e,k)\,g$. Apply D19 with $g^{-1}$ in place of $g$, to the matrix $\mathrm{firstCols}(e,k)g$. The hypothesis is witnessed by $k$, because $(\mathrm{firstCols}(e,k)g)g^{-1}=\mathrm{firstCols}(e,k)$. The conclusion is that $\mathrm{firstCols}(e,k)g=\mathrm{firstCols}(e,k')$ for some $k'\in\mathrm{intGL}_n(O)$, which is the claim.

## D21. `New.liftIntegralFn_map_coe`

**Statement.** In section `Lift`, let $\pi:O\to R$ be a ring homomorphism, $f:M_{l\times m}(R)\to\mathbb C$ and $M\in M_{l\times m}(O)$. Let $\iota:O\to F$ be the inclusion. Then
$$\mathrm{liftIntegralFn}(\pi)(f)\big(\iota(M)\big)=f(\pi(M)),$$
with $\iota$ and $\pi$ applied entrywise.

**Proof.** `liftIntegralFn` is defined by cases: it is $f$ of the $\pi$-image if all entries lie in $O$, and $0$ otherwise. All entries of $\iota(M)$ lie in $O$, so the first case applies.

## D22. `New.exists_map_coe_eq_of_liftIntegralFn_ne_zero`

**Statement.** Let $\pi:O\to R$ be a ring homomorphism, $f:M_{l\times m}(R)\to\mathbb C$ and $S\in M_{l\times m}(F)$ with $\mathrm{liftIntegralFn}(\pi)(f)(S)\ne0$. Then there is $M\in M_{l\times m}(O)$ with $\iota(M)=S$ and $f(\pi(M))\neq0$.

**Proof.** If some entry of $S$ were outside $O$, the lifted function would be $0$ at $S$, contradicting the hypothesis. So all entries of $S$ lie in $O$. Let $M$ be $S$ regarded over $O$; then $\iota(M)=S$ by construction. The non-vanishing of $f(\pi(M))$ follows from D21 and the hypothesis.

## D23. `New.exists_map_coe_eq_firstCols`

**Statement.** Let $\pi:O\to R$ be a ring homomorphism which is local and surjective. Let $e:b\oplus a\simeq n$, $y\in M_{n\times b}(O)$ and $k\in\mathrm{GL}_n(R)$ with $\pi(y)=\mathrm{firstCols}(e,k)$. Then there is $j\in\mathrm{intGL}_n(O)$ with $\iota(y)=\mathrm{firstCols}(e,j)$.

**Proof.**

1. Define $M\in M_n(O)$ row by row. In the columns $e(\mathrm{inl}\,j)$ its entries are those of $y$. In the other columns they are obtained by applying a chosen set-theoretic section of $\pi$ (`surjInv`) to the entries of $k$. This is a function extension along the injective map $e\circ\mathrm{inl}$. By construction $M_{i,e(\mathrm{inl}\,j)}=y_{ij}$.
2. Then $\pi(M)=k$ entrywise. On the columns $e\circ\mathrm{inl}$ this is the hypothesis. On the other columns it holds because $\pi$ composed with its section is the identity.
3. Hence $\pi(M)$ is a unit, so by D1 $M$ is a unit.
4. Let $j$ be the image of this unit in $\mathrm{GL}_n(F)$. It lies in $\mathrm{intGL}_n(O)$, being in the range of $\mathrm{GL}_n(O)\to\mathrm{GL}_n(F)$. The equation $\iota(y)=\mathrm{firstCols}(e,j)$ follows from step 1 and entrywise extensionality.

## D24. `New.AreMatched.lift_of_reduction`

**Statement.** Let $e:b\oplus a\simeq n$, $\chi:\mathrm{MulChar}\ R\ \mathbb C$, $\Phi:M_{a\times n}(R)\to\mathbb C$, $\Psi:M_{n\times b}(R)\to\mathbb C$. Let $F$ be a commutative ring in `Type`, $O\subseteq F$ a subring, and $\pi:O\to R$ a ring homomorphism. Assume:

- $\pi$ is a local homomorphism,
- $\pi$ is surjective,
- $\chi':\mathrm{MulChar}\ F\ \mathbb C$ satisfies $\chi'(u)=\chi(\pi(u))$ for every unit $u$ of $O$,
- `AreMatched` holds for the full subring $\top\subseteq R$ and $(e,\chi,\Phi,\Psi)$.

Then `AreMatched` holds for $O$, $e$, $\chi'$, $\mathrm{liftIntegralFn}(\pi)(\Phi)$, $\mathrm{liftIntegralFn}(\pi)(\Psi)$.

**Proof.** Verify the three fields.

- **`supp_left`.** Let $x$ be such that the lifted $\Phi$ is nonzero at $x$.
  1. By D22, $x=\iota(X)$ for some $X$ over $O$ with $\Phi(\pi X)\ne0$.
  2. The `supp_left` hypothesis for $\top$ gives $\pi X=\mathrm{invLastRows}(e,k)$ for some $k$.
  3. D13 converts this into $(\pi X)^T=\mathrm{firstCols}(e',k')$ for some $k'$, where $e'$ is as in D7.
  4. By D13 the goal for $x$ is equivalent to an analogous statement about $x^T=\iota(X^T)$. Since $\pi(X^T)=(\pi X)^T$, this follows from D23 applied to $X^T$ and $e'$.
- **`supp_right`.** By D22, $y=\iota(Y)$ with $\Psi(\pi Y)\ne0$. By `supp_right` for $\top$, $\pi Y=\mathrm{firstCols}(e,k)$. Then D23 finishes.
- **`apply_eq`.** An element of $\mathrm{intGL}_n(O)$ is the image of some $k\in\mathrm{GL}_n(O)$. Let $j$ be its image in $\mathrm{GL}_n(F)$ and $m$ its image in $\mathrm{GL}_n(R)$ under $\pi$.
  - Since $\det k$ is a unit of $O$, the hypothesis on $\chi'$ together with compatibility of $\det$ with ring homomorphisms gives $\chi'(\det j)=\chi(\det m)$.
  - By D21, $\mathrm{liftIntegralFn}(\pi)(\Phi)(\mathrm{invLastRows}(e,j))=\Phi(\mathrm{invLastRows}(e,m))$.
  - By `apply_eq` for $\top$ at $m$, this equals $\chi(\det m)\,\Psi(\mathrm{firstCols}(e,m))$.
  - By the determinant equality and D21 for $\Psi$, this equals $\chi'(\det j)\cdot\mathrm{liftIntegralFn}(\pi)(\Psi)(\mathrm{firstCols}(e,j))$.

## D25. `New.AreMatched.left_mul`

**Statement.** Assume $a,b$ have decidable equality, and let $h$ be a proof of `AreMatched` for $(O,e,\chi,\Phi,\Psi)$. Let $g\in\mathrm{GL}_a(R)$ with $g\in\mathrm{intGL}_a(O)$, and $x\in M_{a\times n}(R)$. Then
$$\chi(\det g)\cdot\Phi(gx)=\Phi(x).$$

**Proof.** Split on whether $x=\mathrm{invLastRows}(e,k)$ for some $k\in\mathrm{intGL}_n(O)$.

- **Yes.** Apply D17 to $k$ with the $b$-part $1$ and the $a$-part $g$, giving $j\in\mathrm{intGL}_n(O)$. After simplification:
  - $\mathrm{firstCols}(e,j)=\mathrm{firstCols}(e,k)$,
  - $\mathrm{invLastRows}(e,j)=g\,\mathrm{invLastRows}(e,k)$,
  - $\det j\cdot\det g=\det k$.

  Then
  $$\chi(\det g)\Phi(g\,\mathrm{invLastRows}(e,k))=\chi(\det g)\chi(\det j)\Psi(\mathrm{firstCols}(e,j))=\chi(\det k)\Psi(\mathrm{firstCols}(e,k))=\Phi(\mathrm{invLastRows}(e,k)).$$
  The steps use `apply_eq` at $j$, multiplicativity of $\chi$ together with the determinant relation, and `apply_eq` at $k$.
- **No.** Then $\Phi(gx)=0$: otherwise `supp_left` would give $gx=\mathrm{invLastRows}(e,k)$ for some $k$, and D18 would give the same for $x$. Also $\Phi(x)=0$ by `supp_left`. So both sides are $0$.

## D26. `New.AreMatched.right_mul`

**Statement.** Let $h$ be a proof of `AreMatched` for $(O,e,\chi,\Phi,\Psi)$. Let $g\in\mathrm{GL}_b(R)$ with $g\in\mathrm{intGL}_b(O)$, and $y\in M_{n\times b}(R)$. Then
$$\Psi(yg)\cdot\chi(\det g)=\Psi(y).$$

**Proof.** Split on whether $y=\mathrm{firstCols}(e,k)$ for some $k\in\mathrm{intGL}_n(O)$.

- **Yes.** Apply D17 to $k$ with the $b$-part $g$ and the $a$-part $1$, giving $j\in\mathrm{intGL}_n(O)$. After simplification:
  - $\mathrm{firstCols}(e,j)=\mathrm{firstCols}(e,k)\,g$,
  - $\mathrm{invLastRows}(e,j)=\mathrm{invLastRows}(e,k)$,
  - $\det j=\det k\cdot\det g$.

  Since $\det k$ is a unit, $\chi(\det k)\ne0$, so it suffices to prove the identity after multiplying by $\chi(\det k)$. Then
  $$\chi(\det k)\big(\Psi(\mathrm{firstCols}(e,k)g)\chi(\det g)\big)=\chi(\det j)\Psi(\mathrm{firstCols}(e,j))=\Phi(\mathrm{invLastRows}(e,j))=\Phi(\mathrm{invLastRows}(e,k))=\chi(\det k)\Psi(\mathrm{firstCols}(e,k)).$$
  The steps use the determinant relation with multiplicativity of $\chi$, `apply_eq` at $j$, the equality of the `invLastRows` matrices, and `apply_eq` at $k$.
- **No.** Then $\Psi(yg)=0$: otherwise `supp_right` would give $yg=\mathrm{firstCols}(e,k)$ for some $k$, and D19 would give the same for $y$. Also $\Psi(y)=0$ by `supp_right`. So both sides are $0$.
