---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/CardStabilizerVector.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.cardGeneralLinear", "Formalism.LogVandermondeBounds.StandardLattice.upperEquiv", "Formalism.LogVandermondeBounds.StandardLattice.card_lt_pairs", "Formalism.LogVandermondeBounds.StandardLattice.cardUnitriangular", "Formalism.LogVandermondeBounds.StandardLattice.RowVec", "Formalism.LogVandermondeBounds.StandardLattice.rowVecFinite", "Formalism.LogVandermondeBounds.StandardLattice.rowAction", "Formalism.LogVandermondeBounds.StandardLattice.vecMul_inv_eq_iff", "Formalism.LogVandermondeBounds.StandardLattice.cardStabilizerVector"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6f2bf59c7e21678e03a5e812a9679c570e6bf6ee75d7a2d95287b41a9e1c052b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 3, "verified": 9, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.LogVandermondeBounds.StandardLattice` and opens `Finset`. There are no ambient section variables or standing assumptions; each declaration introduces its own parameters. Whenever a type parameter $F$ appears, it is required to be a type in `Type`, not a type in an arbitrary universe. The notation $\operatorname{GL}(\operatorname{Fin} n,F)$ denotes the general linear group of invertible $n\times n$ matrices over $F$. For a row vector $v$ and a matrix $A$, $vA$ denotes row-vector-times-matrix multiplication, corresponding to `Matrix.vecMul`. No declaration in the module is marked noncomputable.

## D1. `Formalism.LogVandermondeBounds.StandardLattice.half_add_half`

For every natural number $n$,

$$
n(n-1)/2+n(n+1)/2=n^2,
$$

where division is natural-number division.

The proof splits on $n$. The case $n=0$ is immediate by simplification. If $n=k+1$, it uses that $(k+1)k$ is even and writes $(k+1)k=m+m$. From this it derives

$$
(k+1)k=m+m,\qquad
(k+1)(k+2)=m+m+2(k+1),\qquad
(k+1)^2=m+m+(k+1).
$$

After rewriting $n-1$ and $n+1$ in terms of $k+1$, the natural-number arithmetic is finished by an omega-style linear arithmetic step.

## D2. `Formalism.LogVandermondeBounds.StandardLattice.factor_eq`

Let $q$ be a real number with $q\neq 0$, and let $n,i$ be natural numbers with $i\le n$. Then

$$
q^n-q^i=q^n\bigl(1-q^{-(n-i)}\bigr).
$$

The proof first uses $q\neq 0$ and $i\le n$ to show

$$
q^n q^{-(n-i)}=q^i,
$$

by rewriting the inverse power and using the power addition rule with $n-(n-i)=i$. Then it expands

$$
q^n(1-q^{-(n-i)})=q^n-q^n q^{-(n-i)}
$$

and replaces the second term by $q^i$.

## D3. `Formalism.LogVandermondeBounds.StandardLattice.cardGeneralLinear`

The theorem is exactly the proposition `Formalism.LogVandermondeBounds.StandardLattice.CardGeneralLinear` from the reference material.

In the proof, one takes a finite field $F$ and a natural number $n$, and sets $q=|F|$ viewed as a real number. Since $F$ is finite, $q>0$, hence $q\neq 0$. The proof uses the standard formula for the cardinality of the general linear group,

$$
| \operatorname{GL}(\operatorname{Fin} n,F)|
=
\prod_{i=0}^{n-1}\bigl(|F|^n-|F|^i\bigr),
$$

which is `Matrix.card_GL_field`. Casting this natural-number product to the real numbers gives

$$
|\operatorname{GL}(\operatorname{Fin} n,F)|
=
\prod_{i=0}^{n-1}\bigl(q^n-q^i\bigr).
$$

The right-hand side of the target formula begins with

$$
q^{n(n-1)/2}q^{n(n+1)/2}.
$$

The proof combines these powers using `half_add_half`, obtaining $q^{n^2}$, and rewrites $q^{n^2}$ as the product of $n$ copies of $q^n$. It then reflects the product index over the range $\{0,\dots,n-1\}$, and applies `factor_eq` to each factor to convert

$$
q^n-q^i
$$

into

$$
q^n\bigl(1-q^{-(i+1)}\bigr).
$$

After multiplying the constant factors $q^n$ together, the stated product formula is obtained.

## D4. `Formalism.LogVandermondeBounds.StandardLattice.upperEquiv`

For an explicit type $F$ in `Type`, an implicit field structure on $F$, and an explicit natural number $n$, `upperEquiv F n` is an equivalence

$$
\left\{
A\in M_n(F)
\;\middle|\;
(\forall i,j,\; j<i\Rightarrow A_{ij}=0)
\ \text{and}\
(\forall i,\; A_{ii}=1)
\right\}
\simeq
\left(
\left\{(i,j)\in \operatorname{Fin} n\times \operatorname{Fin} n \mid i<j\right\}
\to F
\right).
$$

The left-hand side is the subtype of $n\times n$ matrices that are lower-triangular with all entries below the diagonal equal to $0$, and whose diagonal entries are all equal to $1$. The right-hand side is the type of arbitrary functions assigning an element of $F$ to each strict upper-triangular position $(i,j)$ with $i<j$.

The forward map sends such a matrix $A$ to the function on strict upper-triangular pairs defined by

$$
(i,j)\mapsto A_{ij}.
$$

The inverse map sends a function $f$ on strict upper-triangular pairs to the matrix $B$ defined by

$$
B_{ij}=
\begin{cases}
f(i,j), & i<j,\\
1, & i=j,\\
0, & j<i.
\end{cases}
$$

The left-inverse proof checks the three cases $i<j$, $i=j$, and $j<i$. In the first case it is definitional; in the second case it uses the diagonal condition $A_{ii}=1$; in the third case it uses the lower-zero condition $A_{ij}=0$. The right-inverse proof evaluates the composite on a strict upper-triangular pair $(i,j)$, where $i<j$, and gets back $f(i,j)$.

## D5. `Formalism.LogVandermondeBounds.StandardLattice.card_lt_pairs`

For every natural number $n$,

$$
\operatorname{Nat.card}
\left\{
p:\operatorname{Fin} n\times \operatorname{Fin} n
\;\middle|\;
p_1<p_2
\right\}
=
n(n-1)/2.
$$

The proof rewrites `Nat.card` as `Fintype.card`, rewrites the cardinality of a subtype as a filtered sum, and sums the indicator of the condition $i<j$ over all pairs $(i,j)\in \operatorname{Fin} n\times \operatorname{Fin} n$. After interchanging the two sums, for each fixed $j$ the inner sum is the number of $i$ with $i<j$, namely $j$ viewed as a natural number. The remaining sum is

$$
\sum_{j=0}^{n-1} j,
$$

which equals $n(n-1)/2$.

## D6. `Formalism.LogVandermondeBounds.StandardLattice.cardUnitriangular`

The theorem is exactly the proposition `Formalism.LogVandermondeBounds.StandardLattice.CardUnitriangular` from the reference material.

The proof takes a finite field $F$ and a natural number $n$. It first applies `upperEquiv F n`, identifying the subtype of lower-zero, diagonal-one matrices with the function type on strict upper-triangular pairs. Therefore the cardinality of that matrix subtype equals the cardinality of

$$
\left\{(i,j)\in \operatorname{Fin} n\times \operatorname{Fin} n \mid i<j\right\}\to F.
$$

By the cardinality formula for function types, this is

$$
|F|^{\operatorname{Nat.card}\{(i,j)\mid i<j\}}.
$$

Then `card_lt_pairs` gives

$$
\operatorname{Nat.card}\{(i,j)\mid i<j\}=n(n-1)/2,
$$

and `Nat.card_eq_fintype_card` converts $|F|$ to `Fintype.card F`. This yields

$$
|F|^{n(n-1)/2}.
$$

## D7. `Formalism.LogVandermondeBounds.StandardLattice.RowVec`

For an explicit type $F$ in `Type` and an explicit natural number $n$, `RowVec F n` is defined to be the type

$$
\operatorname{Fin} n\to F.
$$

Thus a row vector is just a function from the index set $\operatorname{Fin} n$ to $F$. This is a type synonym definition, not a structure.

## D8. `Formalism.LogVandermondeBounds.StandardLattice.rowVecFinite`

For an explicit type $F$ in `Type`, an implicit finiteness assumption on $F$, and an explicit natural number $n$, there is an instance

$$
\operatorname{Finite}(\operatorname{RowVec} F n).
$$

The proof is by transporting the canonical finiteness instance for the function type $\operatorname{Fin} n\to F$, using that $\operatorname{Fin} n$ and $F$ are finite. Since `RowVec F n` is definitionally $\operatorname{Fin} n\to F$, the instance is obtained by an `inferInstanceAs`-style identification.

## D9. `Formalism.LogVandermondeBounds.StandardLattice.rowAction`

For an explicit type $F$ in `Type`, an implicit field structure on $F$, and an explicit natural number $n$, there is an instance of a multiplicative action

$$
\operatorname{GL}(\operatorname{Fin} n,F)\ \curvearrowright\ \operatorname{RowVec} F n.
$$

The action is defined as follows: for $g\in \operatorname{GL}(\operatorname{Fin} n,F)$ and a row vector $v:\operatorname{Fin} n\to F$,

$$
g\bullet v = v\cdot g^{-1},
$$

where $g^{-1}$ is the inverse in the general linear group, coerced to an $n\times n$ matrix, and the multiplication is row-vector-times-matrix multiplication.

The identity law is proved by rewriting $1^{-1}=1$ and using that multiplying a row vector by the identity matrix leaves it unchanged. The multiplication law is proved by rewriting $(gh)^{-1}=h^{-1}g^{-1}$, using associativity of row-vector-times-matrix multiplication, and comparing both sides. This makes the action a left action.

## D10. `Formalism.LogVandermondeBounds.StandardLattice.vecMul_inv_eq_iff`

Let $F$ be a field, $n$ a natural number, $v:\operatorname{Fin} n\to F$ a row vector, and $A\in \operatorname{GL}(\operatorname{Fin} n,F)$. Then

$$
vA^{-1}=v
\iff
vA=v,
$$

where $A$ and $A^{-1}$ are regarded as matrices and juxtaposition denotes row-vector-times-matrix multiplication.

For the forward implication, assume $vA^{-1}=v$. Then

$$
vA=(vA^{-1})A=v(A^{-1}A)=vI=v.
$$

For the reverse implication, assume $vA=v$. Then

$$
vA^{-1}=(vA)A^{-1}=v(AA^{-1})=vI=v.
$$

The proof uses associativity of row-vector-times-matrix multiplication, the inverse laws $A^{-1}A=I$ and $AA^{-1}=I$, and the identity matrix law.

## D11. `Formalism.LogVandermondeBounds.StandardLattice.exists_row`

Let $F$ be a finite field, $n$ a natural number, and $v,w:\operatorname{Fin} n\to F$. If $v\neq 0$ and $w\neq 0$, then there exists $A\in \operatorname{GL}(\operatorname{Fin} n,F)$ such that

$$
vA=w.
$$

The proof first chooses a coordinate $k$ with $v_k\neq 0$ and a coordinate $l$ with $w_l\neq 0$. It uses the auxiliary fact that if $x_k\neq 0$ and $y_k\neq 0$ for some coordinate $k$, then there is an invertible matrix mapping $x$ to $y$. That auxiliary fact constructs the elementary matrix

$$
I+e_k\bigl(x_k^{-1}(y-x)\bigr)
$$

with inverse

$$
I+e_k\bigl(y_k^{-1}(x-y)\bigr),
$$

and verifies invertibility by a matrix computation. Applying this fact with $x=v$ and $y$ the constant-one vector gives an invertible matrix $A$ with $vA=\mathbf 1$. Applying it again with $x=\mathbf 1$ and $y=w$ gives an invertible matrix $B$ with $\mathbf 1B=w$. Then the product $AB$ satisfies

$$
v(AB)=(vA)B=\mathbf 1B=w,
$$

so $AB$ is the required general linear element.

## D12. `Formalism.LogVandermondeBounds.StandardLattice.cardStabilizerVector`

The theorem is exactly the proposition `Formalism.LogVandermondeBounds.StandardLattice.CardStabilizerVector` from the reference material.

The proof takes a finite field $F$, a natural number $n$, and a nonzero vector $v:\operatorname{Fin} n\to F$. It compares the stabilizer of $v$ under the action `rowAction` with the subtype appearing in the statement.

First, the number of nonzero vectors is shown to be

$$
|F|^n-1.
$$

This uses the equivalence between nonzero vectors and an optional vector obtained by adjoining the zero vector, together with the cardinality formula for function types.

Second, the orbit of $v$ under the action of $\operatorname{GL}(\operatorname{Fin} n,F)$ is shown to be exactly the set of all nonzero vectors. If a vector in the orbit were zero, applying the inverse action would force $v=0$, contradicting $v\neq 0$. Conversely, if $w\neq 0$, `exists_row` gives $A\in \operatorname{GL}(\operatorname{Fin} n,F)$ with $vA=w$, and since the action sends $v$ by $A^{-1}$ to $vA$, the vector $w$ lies in the orbit. Hence the orbit also has cardinality $|F|^n-1$.

Third, the stabilizer under the action consists of those $A$ for which $vA^{-1}=v$. By `vecMul_inv_eq_iff`, this condition is equivalent to $vA=v$. Therefore the cardinality of the stabilizer equals the cardinality of the subtype

$$
\{A\in \operatorname{GL}(\operatorname{Fin} n,F)\mid vA=v\}.
$$

Finally, the orbit-stabilizer theorem gives

$$
|\text{stabilizer of }v|\cdot|\text{orbit of }v|
=
|\operatorname{GL}(\operatorname{Fin} n,F)|.
$$

Substituting the orbit cardinality $|F|^n-1$ and converting `Nat.card` for the general linear group to `Fintype.card` yields the claimed product equality.
