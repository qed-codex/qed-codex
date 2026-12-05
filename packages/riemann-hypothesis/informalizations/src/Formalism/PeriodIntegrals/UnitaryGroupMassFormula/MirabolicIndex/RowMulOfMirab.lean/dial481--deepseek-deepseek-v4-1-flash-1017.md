---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MirabolicIndex/RowMulOfMirab.lean"
declarations: ["PI.MirabolicIndex₂.eLast", "PI.MirabolicIndex₂.isMirab_iff", "PI.MirabolicIndex₂.one_last", "PI.MirabolicIndex₂.row_mul_eq", "PI.MirabolicIndex₂.row_ne_zero", "PI.MirabolicIndex₂.exists_row", "PI.MirabolicIndex₂.rowMap", "PI.MirabolicIndex₂.mirab_mul_inv", "PI.MirabolicIndex₂.row_mul_of_mirab", "PI.MirabolicIndex₂.card_nonzero", "PI.MirabolicIndex₂.card_GL_eq", "PI.MirabolicIndex₂.card_mirab", "PI.MirabolicIndex₂.Pairs", "PI.MirabolicIndex₂.uniMat", "PI.MirabolicIndex₂.uniMat_det", "PI.MirabolicIndex₂.uniGL", "PI.MirabolicIndex₂.uniGL_coe", "PI.MirabolicIndex₂.isUniU_uniGL", "PI.MirabolicIndex₂.uniEquiv", "PI.MirabolicIndex₂.card_pairs", "PI.MirabolicIndex₂.card_uni", "PI.MirabolicIndex₂.mirabIndex"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8097cf65cf882f59b3343793d6c69774af611642376a1d3b0e252ba9b9f2a484", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 2, "verified": 22, "wrong": 1}
---

# Setting

All declarations are in the namespace `PI.MirabolicIndex₂`. The module opens `Finset`, `Matrix`, and `PI.MirabIndex`; hence names such as `IsMirab`, `IsUniU`, and `MirabIndex` refer to the corresponding objects from `PI.MirabIndex`.

After the first theorem, a type $k$ in `Type` is fixed implicitly, together with a field structure and a finite type structure on $k$. Thus, for declarations involving matrices over $k$, the field $k$ is an implicit parameter with assumptions `[Field k]` and `[Fintype k]`. The declarations `PI.MirabolicIndex₂.prod_sub_pow`, `PI.MirabolicIndex₂.Pairs`, `PI.MirabolicIndex₂.card_pairs`, and `PI.MirabolicIndex₂.mirabIndex` do not depend on this ambient $k$.

For $n:\mathbb N$, the index type is $\operatorname{Fin}(n+1)$, and $\operatorname{last}_n$ denotes its last element. A row of a matrix is a function on $\operatorname{Fin}(n+1)$. The notation $\mathrm{GL}_{n+1}(k)$ means the group of invertible $(n+1)\times(n+1)$ matrices over $k$, coerced to matrices when needed. Also, $\operatorname{Ico}(1,n+1)=\{1,2,\dots,n\}$. Cardinalities written as `Nat.card` are ordinary finite cardinalities. The noncomputable definitions in the module are `PI.MirabolicIndex₂.fiberEquiv`, `PI.MirabolicIndex₂.uniGL`, and `PI.MirabolicIndex₂.uniEquiv`.

---

## D1. `PI.MirabolicIndex₂.prod_sub_pow`

For natural numbers $q$ and $n$,

$$
\prod_{i=0}^{n-1}\left(q^{n+1}-q^{i+1}\right)
=
q^{\frac{(n+1)n}{2}}
\prod_{i=1}^{n}\left(q^i-1\right).
$$

The parameters $q,n$ are explicit. The theorem uses no earlier declaration from this module.

Proof: for each $i<n$,

$$
q^{n+1}-q^{i+1}=q^{i+1}\left(q^{n-i}-1\right),
$$

because $i+1+(n-i)=n+1$. Multiplying these factorizations splits the left-hand product into a product of powers and the remaining product. The product of powers is

$$
q^{\sum_{i=0}^{n-1}(i+1)}=q^{(n+1)n/2},
$$

using the standard sum of $1,2,\dots,n$. The remaining product

$$
\prod_{i=0}^{n-1}\left(q^{n-i}-1\right)
$$

is reindexed by reversing the range to obtain $\prod_{i=1}^{n}(q^i-1)$. This proves the identity.

---

## D2. `PI.MirabolicIndex₂.eLast`

For $n:\mathbb N$, `eLast n` is the vector $e_n:\operatorname{Fin}(n+1)\to k$ defined by

$$
e_n(j)=
\begin{cases}
1,& j=\operatorname{last}_n,\\
0,& j\neq \operatorname{last}_n.
\end{cases}
$$

The parameter $n$ is explicit, and the ambient field $k$ is implicit. This is a computable definition.

---

## D3. `PI.MirabolicIndex₂.isMirab_iff`

For $n:\mathbb N$ and an $(n+1)\times(n+1)$ matrix $h$ over $k$,

$$
\operatorname{IsMirab}(h)
\iff
h(\operatorname{last}_n,-)=e_n.
$$

Both $n$ and $h$ are explicit parameters.

Proof: unfolding `PI.MirabIndex.IsMirab` gives that its condition is exactly the pointwise statement

$$
h(\operatorname{last}_n,j)=
\begin{cases}
1,&j=\operatorname{last}_n,\\
0,&j\neq\operatorname{last}_n,
\end{cases}
$$

for every $j$. This is precisely equality of the last row with `eLast n`. The forward implication uses function extensionality, and the reverse implication uses congruence at each coordinate.

---

## D4. `PI.MirabolicIndex₂.one_last`

For every $n:\mathbb N$, the last row of the identity matrix on $\operatorname{Fin}(n+1)$ is `eLast n`:

$$
(1_{n+1})(\operatorname{last}_n,-)=e_n.
$$

The parameter $n$ is explicit.

Proof: apply function extensionality in the column $j$. If $j=\operatorname{last}_n$, both sides are $1$. If $j\neq\operatorname{last}_n$, both sides are $0$. This uses the definition of `eLast`.

---

## D5. `PI.MirabolicIndex₂.row_mul_eq`

Let $a,b,c$ be $(n+1)\times(n+1)$ matrices over $k$. Suppose

$$
a(\operatorname{last}_n,-)=b(\operatorname{last}_n,-).
$$

Then

$$
(ac)(\operatorname{last}_n,-)=(bc)(\operatorname{last}_n,-).
$$

Here $n$ is explicit, $a$ and $b$ are implicit, and $c$ and the row-equality hypothesis are explicit.

Proof: from the hypothesis, for every column $x$,

$$
a(\operatorname{last}_n,x)=b(\operatorname{last}_n,x).
$$

For each column $j$, the matrix multiplication formula expresses $(ac)(\operatorname{last}_n,j)$ and $(bc)(\operatorname{last}_n,j)$ as sums over $x$. Replacing $a(\operatorname{last}_n,x)$ by $b(\operatorname{last}_n,x)$ in the sum gives equality. Function extensionality then gives equality of the whole last rows.

---

## D6. `PI.MirabolicIndex₂.row_ne_zero`

For $n:\mathbb N$ and $h\in \mathrm{GL}_{n+1}(k)$, the last row of the matrix of $h$ is not the zero vector:

$$
h(\operatorname{last}_n,-)\neq 0.
$$

Both $n$ and $h$ are explicit.

Proof: suppose the last row were zero. Then the determinant of the matrix of $h$ would be zero, by the criterion that a matrix with a zero row has determinant zero. But the determinant of an invertible matrix is a unit, hence nonzero. Contradiction.

---

## D7. `PI.MirabolicIndex₂.exists_row`

For $n:\mathbb N$ and a vector $v:\operatorname{Fin}(n+1)\to k$ with $v\neq 0$, there exists $g\in\mathrm{GL}_{n+1}(k)$ such that

$$
g(\operatorname{last}_n,-)=v.
$$

The parameters $n$, $v$, and the proof $v\neq0$ are explicit.

Proof: choose an index $p$ with $v(p)\neq0$. Let $\sigma$ be the transposition swapping $p$ and $\operatorname{last}_n$. Define an $(n+1)\times(n+1)$ matrix $M$ by taking its last row to be $v\circ\sigma$, and for every non-last row $i$, putting $1$ in column $i$ and $0$ elsewhere. This matrix is triangular with respect to the reversed order, so its determinant is the product of its diagonal entries. The diagonal entries are all $1$ except the last one, which is $v(p)\neq0$; hence $\det M\neq0$.

Now permute the columns of $M$ by $\sigma$, producing $N(i,j)=M(i,\sigma(j))$. The determinant of $N$ is $\det M$ multiplied by the sign of $\sigma$, so it is also nonzero. Therefore $N$ represents an element $g\in\mathrm{GL}_{n+1}(k)$. Since $\sigma$ is an involution, the last row of $N$ is

$$
N(\operatorname{last}_n,j)=M(\operatorname{last}_n,\sigma(j))
=v(\sigma(\sigma(j)))=v(j).
$$

Thus $g$ has last row $v$.

---

## D8. `PI.MirabolicIndex₂.rowMap`

For $n:\mathbb N$ and $h\in\mathrm{GL}_{n+1}(k)$, `rowMap n h` is the element of the subtype of nonzero vectors

$$
\{v:\operatorname{Fin}(n+1)\to k \mid v\neq0\}
$$

whose underlying vector is the last row of $h$, with the proof of nonzero supplied by `PI.MirabolicIndex₂.row_ne_zero`.

Both $n$ and $h$ are explicit. This is a computable definition.

---

## D9. `PI.MirabolicIndex₂.mirab_mul_inv`

For $n:\mathbb N$ and $h,g\in\mathrm{GL}_{n+1}(k)$, suppose the last rows of $h$ and $g$ agree:

$$
h(\operatorname{last}_n,-)=g(\operatorname{last}_n,-).
$$

Then

$$
\operatorname{IsMirab}\bigl((h g^{-1}):\text{matrix over }k\bigr).
$$

The parameters $n,h,g$ and the row-equality hypothesis are explicit.

Proof: by `PI.MirabolicIndex₂.isMirab_iff`, it suffices to prove that the last row of $h g^{-1}$ is `eLast n`. The matrix of $h g^{-1}$ is the product of the matrices of $h$ and $g^{-1}$. By `PI.MirabolicIndex₂.row_mul_eq`, the hypothesis on the last rows of $h$ and $g$ allows replacing $h$'s last row by $g$'s last row in the product. Thus the last row becomes that of $g g^{-1}$, which is the identity. By `PI.MirabolicIndex₂.one_last`, the last row of the identity is `eLast n`. Hence $h g^{-1}$ is Mirab.

---

## D10. `PI.MirabolicIndex₂.row_mul_of_mirab`

For $n:\mathbb N$, $p,g\in\mathrm{GL}_{n+1}(k)$, if

$$
\operatorname{IsMirab}(p:\text{matrix over }k),
$$

then

$$
((p g):\text{matrix over }k)(\operatorname{last}_n,-)
=
(g:\text{matrix over }k)(\operatorname{last}_n,-).
$$

The parameters $n,p,g$ and the Mirab hypothesis are explicit.

Proof: by `PI.MirabolicIndex₂.isMirab_iff`, the last row of $p$ is `eLast n`. By `PI.MirabolicIndex₂.one_last`, the last row of the identity matrix is also `eLast n`. Hence the last rows of $p$ and of the identity agree. Applying `PI.MirabolicIndex₂.row_mul_eq` to the product with $g$ gives that the last row of $p g$ equals the last row of $1\cdot g=g$.

---

## D11. `PI.MirabolicIndex₂.fiberEquiv`

For $n:\mathbb N$ and a nonzero vector $v:\operatorname{Fin}(n+1)\to k$, there is a noncomputable equivalence

$$
\{h\in\mathrm{GL}_{n+1}(k)\mid \operatorname{rowMap}_n(h)=v\}
\;\simeq\;
\{h\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsMirab}(h:\text{matrix over }k)\}.
$$

The parameters $n$ and $v$ are explicit. This definition is noncomputable.

Construction: choose $g\in\mathrm{GL}_{n+1}(k)$ with last row $v$, using `PI.MirabolicIndex₂.exists_row`. The forward map sends $h$ in the fiber to $h g^{-1}$. Since $h$ has last row $v$ and $g$ has last row $v$, `PI.MirabolicIndex₂.mirab_mul_inv` shows that $h g^{-1}$ is Mirab. The inverse map sends a Mirab element $p$ to $p g$. Since $p$ is Mirab, `PI.MirabolicIndex₂.row_mul_of_mirab` shows that the last row of $p g$ is the last row of $g$, namely $v$, so $p g$ lies in the fiber over $v$.

The left and right inverse laws follow from the group identities $(h g^{-1})g=h$ and $(p g)g^{-1}=p$, together with subtype extensionality.

---

## D12. `PI.MirabolicIndex₂.card_nonzero`

For $n:\mathbb N$,

$$
\operatorname{Nat.card}\{v:\operatorname{Fin}(n+1)\to k\mid v\neq0\}
=
\operatorname{Fintype.card}(k)^{n+1}-1.
$$

The parameter $n$ is explicit.

Proof: the nonzero vectors form the complement of the singleton zero vector inside the finite type of all functions $\operatorname{Fin}(n+1)\to k$. The cardinality of the complement of a singleton is the total cardinality minus $1$. The total number of functions is

$$
|\operatorname{Fin}(n+1)\to k|=|k|^{n+1}.
$$

Thus the cardinality is $|k|^{n+1}-1$.

---

## D13. `PI.MirabolicIndex₂.card_GL_eq`

For $n:\mathbb N$,

$$
\operatorname{Nat.card}(\mathrm{GL}_{n+1}(k))
=
\bigl(\operatorname{Fintype.card}(k)^{n+1}-1\bigr)
\cdot
\operatorname{Nat.card}
\{h\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsMirab}(h:\text{matrix over }k)\}.
$$

The parameter $n$ is explicit.

Proof: partition $\mathrm{GL}_{n+1}(k)$ according to the value of `rowMap n`. This gives an equivalence

$$
\mathrm{GL}_{n+1}(k)
\simeq
\sum_{v:\{v\mid v\neq0\}}
\{h\in\mathrm{GL}_{n+1}(k)\mid \operatorname{rowMap}_n(h)=v\}.
$$

Taking cardinalities and summing over $v$, each fiber has cardinality equal to the cardinality of the Mirab subtype by the equivalence `PI.MirabolicIndex₂.fiberEquiv`. Therefore the total cardinality of the general linear group is the number of nonzero vectors times the cardinality of the Mirab subtype. The number of nonzero vectors is computed by `PI.MirabolicIndex₂.card_nonzero`.

---

## D14. `PI.MirabolicIndex₂.card_mirab`

For $n:\mathbb N$,

$$
\operatorname{Nat.card}
\{h\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsMirab}(h:\text{matrix over }k)\}
=
\operatorname{Fintype.card}(k)^{\frac{(n+1)n}{2}}
\prod_{i=1}^{n}\left(\operatorname{Fintype.card}(k)^i-1\right).
$$

The parameter $n$ is explicit.

Proof: begin with `PI.MirabolicIndex₂.card_GL_eq`. Rewrite the cardinality of $\mathrm{GL}_{n+1}(k)$ over a finite field using the standard formula

$$
|\mathrm{GL}_{n+1}(k)|
=
\prod_{i=0}^{n}\left(|k|^{n+1}-|k|^i\right).
$$

Separate the $i=0$ factor, which is $|k|^{n+1}-1$, from the remaining product over $i=0,\dots,n-1$:

$$
|\mathrm{GL}_{n+1}(k)|
=
(|k|^{n+1}-1)
\prod_{i=0}^{n-1}\left(|k|^{n+1}-|k|^{i+1}\right).
$$

Apply `PI.MirabolicIndex₂.prod_sub_pow` with $q=|k|$ to the second factor. The equality from `PI.MirabolicIndex₂.card_GL_eq` becomes

$$
(|k|^{n+1}-1)\,
|k|^{\frac{(n+1)n}{2}}
\prod_{i=1}^{n}(|k|^i-1)
=
(|k|^{n+1}-1)\,
\operatorname{Nat.card}\{\text{Mirab elements}\}.
$$

Since $k$ is a finite field, $|k|>1$, so $|k|^{n+1}-1$ is nonzero. Cancelling this positive factor yields the claimed formula for the number of Mirab elements.

---

## D15. `PI.MirabolicIndex₂.Pairs`

For $n:\mathbb N$, `Pairs n` is the type of ordered pairs of indices $i<j$ in $\operatorname{Fin}(n+1)$:

$$
\operatorname{Pairs}_n
=
\{p:\operatorname{Fin}(n+1)\times\operatorname{Fin}(n+1)
\mid p_1<p_2\}.
$$

The parameter $n$ is explicit. This is an abbreviation; it does not depend on the ambient field $k$.

---

## D16. `PI.MirabolicIndex₂.uniMat`

For $n:\mathbb N$ and a function $f:\operatorname{Pairs}_n\to k$, `uniMat f` is the $(n+1)\times(n+1)$ matrix $U_f$ defined by

$$
(U_f)_{ij}=
\begin{cases}
1,& i=j,\\
f(i,j),& i<j,\\
0,& \text{otherwise (i.e. }j<i\text{)}.
\end{cases}
$$

The parameter $n$ is implicit, and $f$ is explicit. This is a computable definition. It encodes an upper unitriangular matrix: diagonal entries are $1$, entries above the diagonal are prescribed by $f$, and entries below the diagonal are $0$.

---

## D17. `PI.MirabolicIndex₂.uniMat_upper`

For $n:\mathbb N$ and $f:\operatorname{Pairs}_n\to k$, the matrix `uniMat f` is upper triangular: whenever $j<i$,

$$
(U_f)_{ij}=0.
$$

The parameter $n$ is implicit, and $f$ is explicit.

Proof: if $j<i$, then $i\neq j$ and $i<j$ is false. Therefore the piecewise definition of `uniMat` immediately gives entry $0$.

---

## D18. `PI.MirabolicIndex₂.uniMat_det`

For $n:\mathbb N$ and $f:\operatorname{Pairs}_n\to k$,

$$
\det(\operatorname{uniMat} f)=1.
$$

The parameter $n$ is implicit, and $f$ is explicit.

Proof: by `PI.MirabolicIndex₂.uniMat_upper`, the matrix is upper triangular. The determinant of an upper triangular matrix is the product of its diagonal entries. By definition, every diagonal entry of `uniMat f` is $1$. Hence the determinant is the product of $n+1$ copies of $1$, namely $1$.

---

## D19. `PI.MirabolicIndex₂.uniGL`

For $n:\mathbb N$ and $f:\operatorname{Pairs}_n\to k$, `uniGL f` is the noncomputable element of $\mathrm{GL}_{n+1}(k)$ whose underlying matrix is `uniMat f`.

The parameter $n$ is implicit, and $f$ is explicit. This definition is noncomputable. It is constructed using the general construction of an invertible matrix from a matrix with nonzero determinant; the required nonzero determinant is supplied by `PI.MirabolicIndex₂.uniMat_det`, which gives determinant $1$, and $1\neq0$ in a field.

---

## D20. `PI.MirabolicIndex₂.uniGL_coe`

For $n:\mathbb N$ and $f:\operatorname{Pairs}_n\to k$, the matrix underlying `uniGL f` is exactly `uniMat f`:

$$
(\operatorname{uniGL} f:\text{matrix over }k)=\operatorname{uniMat} f.
$$

The parameter $n$ is implicit, and $f$ is explicit.

Proof: this holds by definition of `uniGL`.

---

## D21. `PI.MirabolicIndex₂.isUniU_uniGL`

For $n:\mathbb N$ and $f:\operatorname{Pairs}_n\to k$,

$$
\operatorname{IsUniU}((\operatorname{uniGL} f:\text{matrix over }k)).
$$

The parameter $n$ is implicit, and $f$ is explicit.

Proof: by `PI.MirabolicIndex₂.uniGL_coe`, it suffices to prove that `uniMat f` is `IsUniU`. The definition of `IsUniU` requires diagonal entries to be $1$ and entries below the diagonal to be $0$. The diagonal condition is immediate from the definition of `uniMat`. The below-diagonal condition is exactly `PI.MirabolicIndex₂.uniMat_upper`.

---

## D22. `PI.MirabolicIndex₂.uniEquiv`

For $n:\mathbb N$, there is a noncomputable equivalence

$$
\{u\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsUniU}(u:\text{matrix over }k)\}
\;\simeq\;
(\operatorname{Pairs}_n\to k).
$$

The parameter $n$ is explicit. This definition is noncomputable.

The forward map sends a unitriangular invertible matrix $u$ to the function on pairs $(i,j)$ with $i<j$ given by the matrix entry $u_{ij}$. The inverse map sends a function $f:\operatorname{Pairs}_n\to k$ to `uniGL f`, together with the proof that it is `IsUniU` supplied by `PI.MirabolicIndex₂.isUniU_uniGL`.

To prove the left inverse, take $u$ satisfying `IsUniU`. The matrix `uniGL` built from its above-diagonal entries has the same entries as $u$: diagonal entries are $1$ on both sides, above-diagonal entries are prescribed identically, and below-diagonal entries are $0$ on both sides by the `IsUniU` condition and by `uniMat_upper`. Matrix extensionality and `GeneralLinearGroup.ext` show equality of the group elements. To prove the right inverse, take $f$ and a pair $(i,j)$ with $i<j$. Evaluating `uniMat f` at $(i,j)$ gives $f(i,j)$, because $i\neq j$ and $i<j$. Hence the round trip on functions is the identity.

---

## D23. `PI.MirabolicIndex₂.card_pairs`

For $n:\mathbb N$,

$$
\operatorname{Fintype.card}(\operatorname{Pairs}_n)
=
\frac{(n+1)n}{2}.
$$

The parameter $n$ is explicit. This theorem does not depend on the ambient field $k$.

Proof: there is an equivalence

$$
\operatorname{Pairs}_n
\simeq
\sum_{j:\operatorname{Fin}(n+1)}
\{i:\operatorname{Fin}(n+1)\mid i<j\},
$$

sending a pair $(i,j)$ with $i<j$ to the second coordinate $j$ together with $i$. For a fixed $j$, the type of $i<j$ is equivalent to $\operatorname{Fin}(j)$, whose cardinality is $j$. Therefore

$$
|\operatorname{Pairs}_n|
=
\sum_{j=0}^{n} j
=
\frac{(n+1)n}{2},
$$

using the standard formula for the sum of the first $n$ positive integers.

---

## D24. `PI.MirabolicIndex₂.card_uni`

For $n:\mathbb N$,

$$
\operatorname{Nat.card}
\{u\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsUniU}(u:\text{matrix over }k)\}
=
\operatorname{Fintype.card}(k)^{\frac{(n+1)n}{2}}.
$$

The parameter $n$ is explicit.

Proof: by the equivalence `PI.MirabolicIndex₂.uniEquiv`, the set of unitriangular invertible matrices has the same cardinality as the function type $\operatorname{Pairs}_n\to k$. The cardinality of this function type is

$$
|k|^{|\operatorname{Pairs}_n|}.
$$

By `PI.MirabolicIndex₂.card_pairs`, $|\operatorname{Pairs}_n|=(n+1)n/2$. Hence the cardinality is $|k|^{(n+1)n/2}$.

---

## D25. `PI.MirabolicIndex₂.mirabIndex`

The proposition `PI.MirabIndex.MirabIndex` holds. Equivalently, for every type $k$ with `Field k` and `Fintype k`, and for every $n:\mathbb N$,

$$
\operatorname{Nat.card}
\{h\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsMirab}(h:\text{matrix over }k)\}
=
\operatorname{Nat.card}
\{u\in\mathrm{GL}_{n+1}(k)\mid \operatorname{IsUniU}(u:\text{matrix over }k)\}
\cdot
\prod_{i=1}^{n}\left(\operatorname{Fintype.card}(k)^i-1\right).
$$

The theorem has no explicit parameters; the quantification over $k$ and $n$ is part of the proposition `PI.MirabIndex.MirabIndex`.

Proof: unfold the definition of `PI.MirabIndex.MirabIndex` and introduce an arbitrary finite field $k$ and natural number $n$. Use `PI.MirabolicIndex₂.card_mirab` to compute the number of Mirab elements, and `PI.MirabolicIndex₂.card_uni` to compute the number of unitriangular elements. Both sides become

$$
\operatorname{Fintype.card}(k)^{\frac{(n+1)n}{2}}
\prod_{i=1}^{n}\left(\operatorname{Fintype.card}(k)^i-1\right),
$$

so the desired equality follows.
