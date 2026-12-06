---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Stabfin.lean"
declarations: ["Formalism.UG.P.sf_expand", "Formalism.UG.P.sf_conj", "Formalism.UG.P.sf_cs", "Formalism.UG.P.sf_map", "Formalism.UG.P.sf_gram", "Formalism.UG.P.sf_single", "Formalism.UG.P.UG_stabilizer_finite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a33f5289a4e8a995777602eda4e67d24e1f5c10b5285b996e9e68535924d6c28", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 3, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.UG.P`. It opens `Matrix`, `NumberField`, and `ComplexConjugate`. All declarations are theorems; there are no new definitions, structures, classes, or instances. No declaration is marked noncomputable, although several proofs use classical reasoning.

All type parameters appearing in the declarations below lie in `Type` (that is, `Type 0`), not in an arbitrary universe.

The ambient variables are organized in sections:

- In section `Den`, $E$ is a type in `Type` with `Field E` and `NumberField E`.
- In sections `CS` and `B`, $n$ is a type in `Type` with `Fintype n` and `DecidableEq n`.
- Section `CS` also introduces $A$ or $E$ as commutative rings when needed.
- Section `B` introduces fields $F,E$ with `Algebra F E`.

I use the following notation. For a ring homomorphism $\sigma$ and a matrix $J$, write

$$
\mathcal H_\sigma(J;x,y)
$$

for `Formalism.UG.hform σ J x y`. When $\sigma$ is complex conjugation `starRingEnd ℂ`, write

$$
H(A;x,y)=\mathcal H_{\overline{\cdot}}(A;x,y).
$$

Write $\mathcal T_\sigma(M)$ for `Formalism.UG.cT σ M`, the transpose of the matrix obtained by applying $\sigma$ entrywise. Write $\overline z$ for complex conjugation, $M^{(\tau)}$ for the matrix obtained by applying $\tau$ entrywise to the entries of $M$, $e_i$ for the vector `Pi.single i 1`, and $J *_{\mathrm v} y$ for matrix-vector multiplication. Complex norm is written $\|z\|$.

The reference predicates `Formalism.UG.IsHerm`, `Formalism.UG.IsDefiniteAt`, `Formalism.UG.IsTotDef`, `Formalism.UG.StabFinite`, and `Formalism.UG.level` are used with the meanings given in the reference material.

---

## D1. `Formalism.UG.P.sf_den`

Let $E$ be a field and a number field. Let $\iota$ be a finite type and let $f:\iota\to E$. Then there exists $d:E$ such that

1. $d\neq 0$;
2. $d$ is integral over $\mathbb Z$;
3. for every $i:\iota$, the element $d f_i$ is integral over $\mathbb Z$.

The proof is classical. First, every integer embedded in $E$ is integral over $\mathbb Z$, using `isIntegral_algebraMap`. For each $i$, since $f_i$ is integral over $\mathbb Q$ in a number field, `IsIntegral.exists_multiple_integral_of_isLocalization` applied to the nonzero divisors of $\mathbb Z$ produces a nonzero integer $m_i$ such that $(m_i:E)f_i$ is integral over $\mathbb Z$. One then takes $d$ to be the product of all $m_i$, regarded as an element of $E$. The product is nonzero because the $m_i$ are nonzero integers; it is integral over $\mathbb Z$; and for each $i$, $d f_i$ is the product of the already integral element $m_i f_i$ and the remaining integer factors, hence is integral over $\mathbb Z$. The proof uses `Fintype.ofFinite` to form the finite product.

---

## D2. `Formalism.UG.P.sf_expand`

Let $n$ be a finite type with decidable equality. Let $A$ be an $n\times n$ complex matrix, let $a,b\in\mathbb C$, and let $u,v:n\to\mathbb C$. Then

$$
\begin{aligned}
H(A;a v+b u,\;a v+b u)
={}&\overline a\,a\,H(A;v,v)
+\overline a\,b\,H(A;v,u)\\
&+\overline b\,a\,H(A;u,v)
+\overline b\,b\,H(A;u,u).
\end{aligned}
$$

The proof unfolds the definition of $\mathcal H$, distributes sums over addition and scalar multiplication, applies additivity and multiplicativity of complex conjugation, and reduces to a pointwise ring identity in each summand.

---

## D3. `Formalism.UG.P.sf_conj`

Let $A$ be an $n\times n$ complex matrix. Assume

$$
\forall i,j,\qquad \overline{A_{j i}}=A_{i j}.
$$

Then for all $u,v:n\to\mathbb C$,

$$
\overline{H(A;u,v)}=H(A;v,u).
$$

The proof unfolds $\mathcal H$, applies conjugation to the double sum, interchanges the two finite sums, uses multiplicativity of conjugation and the identity $\overline{\overline z}=z$, and then uses the hypothesis $\overline{A_{j i}}=A_{i j}$ termwise.

---

## D4. `Formalism.UG.P.sf_cs`

Let $A$ be an $n\times n$ complex matrix, and assume

$$
\forall i,j,\qquad \overline{A_{j i}}=A_{i j}.
$$

For $u,v:n\to\mathbb C$, put

$$
w=H(A;u,u)\,v+\bigl(-H(A;u,v)\bigr)\,u.
$$

Then

$$
H(A;w,w)
=
H(A;u,u)\Bigl(
H(A;u,u)H(A;v,v)
-\overline{H(A;u,v)}\,H(A;u,v)
\Bigr).
$$

The proof first applies D2 (`sf_expand`) to expand $H(A;w,w)$. It then uses D3 (`sf_conj`) twice: once for the pair $(u,u)$, giving $\overline{H(A;u,u)}=H(A;u,u)$, and once for the pair $(u,v)$, giving $H(A;v,u)=\overline{H(A;u,v)}$. After rewriting the negative scalar and the real-valued $H(A;u,u)$, the identity is a ring calculation.

---

## D5. `Formalism.UG.P.sf_map`

Let $E$ be a commutative ring. Let $\sigma:E\to E$ and $\tau:E\to\mathbb C$ be ring homomorphisms. Assume

$$
\tau\circ\sigma=\overline{\cdot}\circ\tau,
$$

i.e. for every $e:E$, $\tau(\sigma(e))=\overline{\tau(e)}$. Let $J$ be an $n\times n$ matrix over $E$, and let $x,y:n\to E$. Then

$$
\tau\bigl(\mathcal H_\sigma(J;x,y)\bigr)
=
H\bigl(J^{(\tau)};\;\tau\circ x,\;\tau\circ y\bigr).
$$

Here $J^{(\tau)}$ is the matrix with entries $\tau(J_{ij})$.

The proof unfolds $\mathcal H$, applies additivity of $\tau$ to the sums, uses multiplicativity of $\tau$, uses `Matrix.map_apply`, and in each summand applies the hypothesis $\tau\circ\sigma=\overline{\cdot}\circ\tau$ to the entry $x_i$. The remaining factor is $\tau(J_{ij})\tau(y_j)$.

---

## D6. `Formalism.UG.P.sf_gram`

Let $A$ be a commutative ring, let $\sigma:A\to A$ be a ring homomorphism, let $J,M$ be $n\times n$ matrices over $A$, and let $a,b:n$. Then

$$
\bigl(\mathcal T_\sigma(M)\,J\,M\bigr)_{a b}
=
\mathcal H_\sigma\bigl(J;\;(M_{k a})_{k:n},\;(M_{k b})_{k:n}\bigr).
$$

The proof unfolds $\mathcal H$ and $\mathcal T_\sigma$, writes the matrix product entry as a finite sum, uses the transpose and entrywise-map formulas, distributes multiplication over sums, and interchanges the two finite sums.

---

## D7. `Formalism.UG.P.sf_single`

Let $A$ be a commutative ring, let $\sigma:A\to A$ be a ring homomorphism, let $J$ be an $n\times n$ matrix over $A$, let $i:n$, and let $y:n\to A$. Then

$$
\mathcal H_\sigma(J;e_i,y)=(J *_{\mathrm v} y)_i.
$$

The proof unfolds $\mathcal H$ and uses `Finset.sum_eq_single` at index $i$: all summands with first index different from $i$ vanish because $e_i$ is zero there. The remaining expression is identified with the $i$-th entry of the matrix-vector product.

---

## D8. `Formalism.UG.P.sf_sign`

Let $F$ and $E$ be fields with `Algebra F E`. Let $n$ be a finite type with decidable equality. Let $\sigma:E\to E$ be an $F$-algebra endomorphism, let $J$ be an $n\times n$ matrix over $E$, and let $\tau:E\to\mathbb C$ be a ring homomorphism. Assume

$$
\tau\circ(\sigma:E\to E)=\overline{\cdot}\circ\tau.
$$

Assume also that for every ring homomorphism $\iota:F\to\mathbb R$, the reference predicate

$$
\text{Formalism.UG.IsDefiniteAt σ J ι}
$$

holds. Then there exists a real number $s$ such that

1. $0<s\cdot s$;
2. for every $x:n\to E$, there exists $t:\mathbb R$ such that

$$
\tau\bigl(\mathcal H_\sigma(J;x,x)\bigr)=(t:\mathbb C),
$$

and

$$
x\neq 0 \implies 0<s t,
$$

and

$$
0\le s t.
$$

The proof first uses the commutation hypothesis and the fact that $\sigma$ commutes with the algebra map $F\to E$ to show that $\tau(a)$ is real for every $a$ in the image of $F$ in $E$. Hence its imaginary part is zero. One then defines a ring homomorphism $\iota:F\to\mathbb R$ by taking the real part of $\tau$ on the image of $F$, and verifies

$$
\tau(\operatorname{algebraMap}_F^E(a))=(\iota(a):\mathbb C)
$$

for all $a:F$.

The hypothesis `IsDefiniteAt` is then applied to this particular $\iota$, giving two possible cases: a positive-definite case or a negative-definite case.

- In the positive case, take $s=1$. For $x=0$, take $t=0$, using that $\mathcal H_\sigma(J;0,0)=0$ and hence its $\tau$-image is $0$. For $x\neq 0$, the definiteness hypothesis gives $a:F$ with $\operatorname{algebraMap}(a)=\mathcal H_\sigma(J;x,x)$ and $0<\iota(a)$; take $t=\iota(a)$.
- In the negative case, take $s=-1$. Again $x=0$ gives $t=0$. For $x\neq 0$, the negative-definiteness hypothesis gives $a:F$ with $\operatorname{algebraMap}(a)=\mathcal H_\sigma(J;x,x)$ and $\iota(a)<0$; taking $t=\iota(a)$ gives $0<(-1)t$.

---

## D9. `Formalism.UG.P.sf_bound`

Let $F,E$ be fields with `Algebra F E`, and let $n$ be a finite type with decidable equality. Let $\sigma:E\to E$ be an $F$-algebra endomorphism, let $J$ be an $n\times n$ matrix over $E$, and let $\tau:E\to\mathbb C$ be a ring homomorphism. Assume

$$
\tau\circ(\sigma:E\to E)=\overline{\cdot}\circ\tau.
$$

Assume

$$
\text{Formalism.UG.IsHerm (σ:E→E) J},
$$

and assume

$$
\forall \iota:F\to\mathbb R,\quad
\text{Formalism.UG.IsDefiniteAt σ J ι}.
$$

Let $g$ be an $n\times n$ matrix over $E$, and assume

$$
\mathcal T_\sigma(g)\,J\,g=J.
$$

Then for all $i,j:n$,

$$
\bigl\|\tau\bigl((J g)_{i j}\bigr)\bigr\|
\le
\bigl\|\tau(J_{i i})\bigr\|+\bigl\|\tau(J_{j j})\bigr\|.
$$

The proof uses D8 (`sf_sign`) to obtain a real sign $s$ with $0<s^2$ and the sign properties for all vectors. From the Hermitian hypothesis and the commutation hypothesis, it derives that the complex matrix $J^{(\tau)}$ satisfies

$$
\overline{(J^{(\tau)})_{b a}}=(J^{(\tau)})_{a b}.
$$

It then uses D7 (`sf_single`) to identify

$$
(J g)_{i j}=\mathcal H_\sigma(J;e_i,\,(g_{k j})_k),
$$

and D6 (`sf_gram`) together with the equation $\mathcal T_\sigma(g)Jg=J$ to identify

$$
\mathcal H_\sigma(J;(g_{k j})_k,(g_{k j})_k)=J_{j j},
$$

and also

$$
\mathcal H_\sigma(J;e_i,e_i)=J_{i i}.
$$

Using D5 (`sf_map`), these identities are transported through $\tau$ to the complex Hermitian form $H(J^{(\tau)};\cdot,\cdot)$.

The sign property from D8 is applied to three vectors: $e_i$, the column $(g_{k j})_k$, and the combination

$$
J_{i i}\cdot (g_{k j})_k-\bigl((J g)_{i j}\bigr)\cdot e_i.
$$

The resulting real numbers are called $t_a,t_b,t_w$. The proof then rewrites the value of $H$ on this combination using D4 (`sf_cs`). This yields the identity

$$
t_a\bigl(t_a t_b-\operatorname{normSq}(\tau((J g)_{i j}))\bigr)=t_w.
$$

Since $0<s^2$, $0<s t_a$, and $0\le s t_w$, it follows that

$$
\|\tau((J g)_{i j})\|^2\le t_a t_b.
$$

Finally $t_a t_b\le |t_a||t_b|$, and the equalities $\tau(J_{i i})=t_a$, $\tau(J_{j j})=t_b$ give the stated bound.

---

## D10. `Formalism.UG.P.UG_stabilizer_finite`

The theorem has no explicit parameters. Its conclusion is exactly the proposition

$$
\text{Formalism.UG.StabFinite}.
$$

Unfolding that reference proposition, the theorem proves the following statement.

Let $F,E$ be fields with `NumberField F`, `NumberField E`, and `Algebra F E`. Let $n$ be a finite type with decidable equality. Let $\sigma:E\to E$ be an $F$-algebra endomorphism, and let $J$ be an $n\times n$ matrix over $E$. Assume:

1. for every $\tau:E\to\mathbb C$,
   

$$
\tau\circ(\sigma:E\to E)=\overline{\cdot}\circ\tau;
$$

2. `Formalism.UG.IsHerm (σ:E→E) J`;
3. $J_{\det}$ is a unit;
4. `Formalism.UG.IsTotDef σ J`.

Then for every submodule $\Lambda$ of $n\to E$ over the ring of integers $\mathcal O_E$, if $\Lambda$ is finite as a module over $\mathcal O_E$ and its $E$-linear span is the whole space, then the subgroup

$$
\text{Formalism.UG.level (σ:E→E) J Λ}
$$

is finite.

The proof proceeds as follows.

First, D1 (`sf_den`) is applied to the finite family of entries of $J$, giving a nonzero element $d_J:E$, integral over $\mathbb Z$, such that every $d_J J_{i j}$ is integral over $\mathbb Z$.

Since $\Lambda$ is a finite module over $\mathcal O_E$, the proof uses `Module.Finite.iff_fg.mp` to obtain a finite generating set $S\subseteq \Lambda$. Applying D1 again to the finite family of coordinates of the elements of $S$, one obtains a nonzero element $d_L:E$, integral over $\mathbb Z$, such that $d_L v_k$ is integral over $\mathbb Z$ for every $v\in S$ and every coordinate $k:n$. By induction over the $\mathcal O_E$-span of $S$, this integrality property extends to all $v\in\Lambda$: for every $v\in\Lambda$ and every $k:n$, the element $d_L v_k$ is integral over $\mathbb Z$. This uses that elements of $\mathcal O_E$ are integral over $\mathbb Z$ and that $\Lambda$ is closed under $\mathcal O_E$-scalar multiplication.

Next, using that the $E$-span of $\Lambda$ is the whole space, the proof shows that for each coordinate $j:n$, there exists a nonzero $c_j:E$ such that

$$
c_j e_j\in \Lambda.
$$

Indeed, $e_j$ is an $E$-linear combination of elements of $\Lambda$; clearing denominators for the finitely many coefficients via D1 and using integral closedness of $\mathcal O_E$ in $E$, one obtains such a $c_j$.

The proof then defines a real-valued function

$$
\beta(\phi,i,j)
=
\|\phi(d_J d_L c_j)\|
\Bigl(
\|\phi(J_{i i})\|+\|\phi(J_{j j})\|
\Bigr),
$$

where $\phi:E\to\mathbb C$ ranges over ring homomorphisms and $i,j:n$. The range of $\beta$ is finite, so it has a real upper bound $B$. Define

$$
T=\{x\in E:\ x\text{ is integral over }\mathbb Z
\text{ and for all }\phi:E\to\mathbb C,\ \|\phi(x)\|\le B\}.
$$

The set $T$ is finite by `NumberField.Embeddings.finite_of_norm_le`.

For $g$ in the level subgroup and for all $i,j:n$, the proof shows

$$
d_J d_L c_j (J g)_{i j}\in T.
$$

The integrality part is obtained by expanding

$$
(J g)_{i j}=\sum_k J_{i k} g_{k j}
$$

and using the previously established integrality of $d_J J_{i k}$ and of $d_L c_j g_{k j}$. The latter follows because $c_j e_j\in\Lambda$ and the stabilizer condition for $g$ gives $g(c_j e_j)\in\Lambda$, whose $k$-th coordinate is $c_j g_{k j}$. The norm bound follows from D9 (`sf_bound`) applied to the matrix $g$, the embedding $\phi$, the Hermitian hypothesis, and the definiteness part of `IsTotDef`.

Finally, the proof defines a map from the level subgroup to the finite type of functions $n\to n\to T$ by sending $g$ to the family of elements

$$
d_J d_L c_j (J g)_{i j}\in T.
$$

This map is injective. Indeed, if two elements $g,g'$ have the same image, then the nonzero factors $d_J,d_L,c_j$ can be cancelled, giving $J g=J g'$. Since $J_{\det}$ is a unit, `Matrix.isUnit_iff_isUnit_det` makes $J$ a unit matrix, and left cancellation gives $g=g'$. Therefore the level subgroup embeds into a finite type, so it is finite by `Finite.of_injective`. This proves `Formalism.UG.StabFinite`.
