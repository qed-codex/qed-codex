---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWRaise.lean"
declarations: ["Formalism.GradedWeylDivisibility.rowGen_X", "Formalism.GradedWeylDivisibility.rowGen_lpMinor", "Formalism.GradedWeylDivisibility.rowGen_hw", "Formalism.GradedWeylDivisibility.highestWeightVectorRaising"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0176f9c08d538df4a14804444042b7118605ac7bfd2250d4f8f447425360ece5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility` and is enclosed in a noncomputable section. It opens the multivariate-polynomial namespace, and we write $X_v$ for the multivariate variable indexed by $v$. The listed declarations are all theorems, not data definitions.

Throughout, $R$ is a commutative ring. In the Lean signatures, $R$ is a universe-polymorphic type parameter with a commutative-ring structure; it is not restricted to the lowest universe `Type`. The natural numbers $r,n,m,k$ and the finite types $\operatorname{Fin} r$, $\operatorname{Fin} n$, etc., are the usual finite index types. No global variables or assumptions are declared outside the individual theorems.

For a polynomial ring over $R$, $C$ denotes the constant-polynomial map, and when the target is a polynomial ring in one variable over a coefficient ring, $T$ denotes the outer polynomial indeterminate.

---

## D1. `Formalism.GradedWeylDivisibility.rowGen_X`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $a,b\in \operatorname{Fin} r$, and let $v\in \operatorname{Fin} r\times \operatorname{Fin} n$. In the target ring

$$
\operatorname{Polynomial}\bigl(\operatorname{MvPolynomial}(\operatorname{Fin} r\times \operatorname{Fin} n,R)\bigr),
$$

the theorem states

$$
\operatorname{rowGen}_{R,a,b}(X_v)
=
C(X_v)
+
\begin{cases}
T\cdot C(X_{(a,v_2)}), & \text{if } v_1=b,\\
0, & \text{if } v_1\neq b.
\end{cases}
$$

Here $v_1$ and $v_2$ are the first and second coordinates of $v$.

The proof unfolds the definition of `rowGen` and applies the standard variable rule for the evaluation homomorphism, `aeval_X`; the displayed formula is exactly the defining image of the variable $X_v$ under `rowGen`.

---

## D2. `Formalism.GradedWeylDivisibility.rowGen_lpMinor`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $a,b\in \operatorname{Fin} r$, assume $a<b$, let $m$ be a natural number, and assume $m\le r$ and $m\le n$. Let

$$
\operatorname{lpMinor}_{R,m,h_r,h_n}
$$

be the determinant of the $m\times m$ matrix whose $(p,q)$-entry is

$$
X_{(\iota_r(p),\iota_n(q))},
$$

where $\iota_r:\operatorname{Fin} m\to\operatorname{Fin} r$ and $\iota_n:\operatorname{Fin} m\to\operatorname{Fin} n$ are the inclusions supplied by the assumptions $m\le r$ and $m\le n$. Then

$$
\operatorname{rowGen}_{R,a,b}\bigl(\operatorname{lpMinor}_{R,m,h_r,h_n}\bigr)
=
C\bigl(\operatorname{lpMinor}_{R,m,h_r,h_n}\bigr).
$$

Thus, when $a<b$, `rowGen` sends this leading minor to the corresponding constant polynomial.

The proof is classical. It unfolds `lpMinor` and applies the map to the determinant, rewriting with the determinant-compatibility lemmas `AlgHom.map_det` and `RingHom.map_det`. Let $N$ be the matrix of variables appearing in the minor. If $b<m$, then because $a<b$, both indices $a$ and $b$ lie among the first $m$ indices. Using D1, the mapped matrix is obtained from the constant matrix $C(N)$ by replacing the row indexed by $b$ with the sum of that row and $T$ times the row indexed by $a$. Since $a\neq b$, this row operation does not change the determinant, by `Matrix.det_updateRow_add_smul_self`. If instead $b\ge m$, then no row of the minor is indexed by $b$, so every variable entry is fixed by `rowGen`; the mapped matrix is exactly the constant matrix $C(N)$, and its determinant is $C(\det N)$.

---

## D3. `Formalism.GradedWeylDivisibility.rowGen_hw`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, assume $n\le r$, let $\nu:\operatorname{Fin} n\to\mathbb N$, let $a,b\in\operatorname{Fin} r$, and assume $a<b$. Then

$$
\operatorname{rowGen}_{R,a,b}\bigl(\operatorname{hw}_{R,r,n,h_n,\nu}\bigr)
=
C\bigl(\operatorname{hw}_{R,r,n,h_n,\nu}\bigr).
$$

Here `hw` is the highest-weight vector defined in the reference material as the product over $s\in\operatorname{Fin} n$ of powers of the leading principal minors $\operatorname{lpMinor}_{R,s+1}$, with exponents determined by $\nu$ and `nuNext`.

The proof uses that `rowGen` is an algebra homomorphism, so it preserves products and powers. The definition of `hw` is unfolded, and the map is pushed through the product and the powers using the standard product and power compatibility lemmas. For each factor $\operatorname{lpMinor}_{R,s+1}$, the hypotheses $s\in\operatorname{Fin} n$ and $n\le r$ give the needed inequalities $(s+1)\le n$ and $(s+1)\le r$. D2 then shows that each such minor is fixed by `rowGen`. Hence the entire product is fixed, giving the stated equality with the constant polynomial.

---

## D4. `Formalism.GradedWeylDivisibility.highestWeightVectorRaising`

This theorem has no explicit parameters; it asserts the proposition `Formalism.GradedWeylDivisibility.HWRaise`. Expanded, it states the following.

For every commutative ring $R$, every pair of natural numbers $r,n$, every assumption $n\le r$, every $\nu:\operatorname{Fin} n\to\mathbb N$, every $a,b\in\operatorname{Fin} r$, and every natural number $k$, if

$$
a<b
\quad\text{and}\quad
1\le k,
$$

then

$$
\operatorname{rowDiv}_{R,a,b,k}\bigl(\operatorname{hw}_{R,r,n,h_n,\nu}\bigr)=0.
$$

Here `rowDiv R a b k f` is the coefficient of $T^k$ in the polynomial $\operatorname{rowGen}_{R,a,b}(f)$. Thus every positive row-divided coefficient of the highest-weight vector in the direction from row $b$ to row $a$, with $a<b$, vanishes.

The proof unfolds `rowDiv` to view it as the $k$-th coefficient of $\operatorname{rowGen}_{R,a,b}(\operatorname{hw})$. By D3, and the hypothesis $a<b$, the polynomial $\operatorname{rowGen}_{R,a,b}(\operatorname{hw})$ is the constant polynomial $C(\operatorname{hw})$. The coefficient rule for constant polynomials, `Polynomial.coeff_C`, says that the $k$-th coefficient is $\operatorname{hw}$ when $k=0$, and is $0$ otherwise. Since the hypothesis $1\le k$ gives $k\neq0$, the coefficient is $0$.
