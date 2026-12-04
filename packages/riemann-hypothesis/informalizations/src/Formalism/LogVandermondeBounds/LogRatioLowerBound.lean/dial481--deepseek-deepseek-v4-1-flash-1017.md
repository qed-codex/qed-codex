---
module: "src/Formalism/LogVandermondeBounds/LogRatioLowerBound.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.zetaR", "Formalism.LogVandermondeBounds.StandardLattice.rowPar", "Formalism.LogVandermondeBounds.StandardLattice.PlaceData"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6edc400b12332c117ea4f785107508bff45921bf0829993a73b5d7b4cfa92ccc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 3, "wrong": 3}
---

# Setting

The module is contained in the namespace `Formalism.LogVandermondeBounds.StandardLattice`, and it opens `Finset`. Thus `range` means `Finset.range` and `Ico` means `Finset.Ico` on natural numbers. There are no ambient variables or global assumptions outside the declarations. All types occurring in the declarations are ordinary types in `Type`; there is no universe polymorphism. The notation `∑'` denotes an infinite sum, while `∑` and `∏` denote finite sums and products over finsets. The functions `Real.exp`, `Real.log`, `Real.sqrt`, and the constant `Real.pi` have their usual real meanings.

The declarations `dimVN`, `zetaR`, and `rowPar` are marked noncomputable. The declarations `vandN`, `PlaceData`, and `LogRatioLowerBound` are not marked noncomputable. All declarations in the module are definitions; there are no theorems or instances. In the definitions below, all displayed parameters are explicit declaration parameters.

---

## D1. `Formalism.LogVandermondeBounds.StandardLattice.vandN`

This defines a real-valued function `vandN` with explicit parameters:

- `x : ℕ → ℝ`, a sequence of real numbers;
- `N : ℕ`, a natural number.

The value is the real number

$$
\prod_{i=0}^{N-1}\ \prod_{j=i+1}^{N-1} (x_i-x_j).
$$

Equivalently, it is the nested finite product over `i ∈ range N` and `j ∈ Ico (i+1) N` of `x i - x j`. Here `range N` is $\{0,\dots,N-1\}$, and `Ico (i+1) N` is the set of natural numbers $j$ with $i+1\le j<N$. Empty products are $1$.

---

## D2. `Formalism.LogVandermondeBounds.StandardLattice.dimVN`

This is a noncomputable definition with explicit parameters:

- `x : ℕ → ℝ`;
- `N : ℕ`.

It defines the real number

$$
\operatorname{dimVN}(x,N)
=
\frac{\operatorname{vandN}(x,N)}
{\prod_{i=0}^{N-1} i!},
$$

where the factorial $i!$ is the natural-number factorial, coerced to a real number. The denominator is the product over `i ∈ range N` of the real cast of `i.factorial`.

---

## D3. `Formalism.LogVandermondeBounds.StandardLattice.zetaR`

This is a noncomputable definition with one explicit parameter:

- `M : ℕ`.

It defines the real number

$$
\operatorname{zetaR}(M)
=
\sum_{n=0}^{\infty} \frac{1}{(n+1)^M}.
$$

The sum is the infinite sum over all natural numbers $n$, of the real term $1/((n:\mathbb R)+1)^M$, with natural-number exponent $M$. No summability condition is included in the definition; it is the formal `tsum` in the real numbers.

---

## D4. `Formalism.LogVandermondeBounds.StandardLattice.rowPar`

This is a noncomputable definition with explicit parameters:

- `k : ℕ`;
- `v : ℕ → ℝ`;
- `b : ℕ → ℝ`.

It returns a function `ℕ → ℝ`, whose value at a natural number `i` is:
- `v i`, if `i < k - 1`;
- `- b (i - (k - 1))`, otherwise.

Here subtraction on natural numbers is truncated subtraction. In particular, when `k = 0` or `k = 1`, the condition `i < k - 1` is `i < 0`, which is impossible, so every value is `- b i`.

---

## D5. `Formalism.LogVandermondeBounds.StandardLattice.PlaceData`

This defines a proposition with explicit parameters:

- `x : ℝ`;
- `Δ : ℝ`;
- `a : ℝ`;
- `B : ℝ`;
- `k : ℕ`;
- `m : ℕ`;
- `u : ℕ → ℝ`;
- `v : ℕ → ℝ`;
- `b : ℕ → ℝ`;
- `w : ℕ → ℝ`.

The proposition `PlaceData x Δ a B k m u v b w` is the conjunction of the following statements, in this order:

1. For every natural `i`, if `i < k - 1`, then
   

$$
0 \le v_i \quad\text{and}\quad v_i \le k(4\Delta),
$$

   where the natural number `k` is coerced to a real number in the product.

2. For every natural `i`, if `i+1 < k - 1`, then
   

$$
v_i - v_{i+1} = 4\Delta.
$$

3. For every natural `i`, if `i < k - 1`, then
   

$$
v_i < u_i \quad\text{and}\quad u_{i+1} < v_i.
$$

4. 
   

$$
-b_0 < u_{k-1}.
$$

   The index `k - 1` uses truncated natural subtraction.

5. Either
   

$$
u_0 \le 2a \quad\text{and}\quad -a \le u_{k-1},
$$

   or
   

$$
k(4\Delta) \le u_0 - v_0,\qquad
   u_0 - v_0 \le 2k(4\Delta),\qquad
   u_{k-1} = v_{k-2} - \frac12.
$$

   Here `k - 1` and `k - 2` are natural-number truncated subtractions, and `k` is coerced to a real number where it multiplies `4Δ`.

6. For every natural `j`, if `j < m`, then
   

$$
b_j < w_j \quad\text{and}\quad |w_j - b_j| \le \frac{b_j}{x}.
$$

7. For every natural `j`, if `j+1 < m`, then
   

$$
w_j < b_{j+1} \quad\text{and}\quad 1 \le b_{j+1} - b_j.
$$

8. 
   

$$
k(4\Delta) \le \frac{b_0}{x}.
$$

9. 
   

$$
w_{m-1} \le 2B.
$$

   The index `m - 1` uses truncated natural subtraction.

All inequalities and arithmetic operations on the function values are in the real numbers; natural-number expressions such as `k - 1`, `k - 2`, and `m - 1` are truncated subtraction before being used as indices.

---

## D6. `Formalism.LogVandermondeBounds.StandardLattice.LogRatioLowerBound`

This defines a proposition with no explicit parameters. The proposition states:

For every real `ε` and every real `C₀`, if

$$
0<\varepsilon,\qquad \varepsilon<\frac{1}{52},\qquad 0\le C_0,
$$

then there exists a real number `C` such that for every real `x` with

$$
1\le x,
$$

the following holds. Define

$$
L=x^\varepsilon,\qquad B=\exp(L),\qquad a=xB,
$$

where the exponent $\varepsilon$ is real exponentiation.

Then for all natural numbers `f`, `m`, `k`, all real numbers `vE`, `Δ`, `g₁`, `g₂`, all functions

$$
u,v,b,w:\mathbb N\to\mathbb N\to\mathbb R,
$$

all real numbers `Dstar`, `dstar`, `massk`, `massr`, `Isig`, `Ipi`, and all functions `Lval : ℕ → ℝ`, if the following hypotheses hold in order:

1. $1\le f$;
2. $1\le m$;
3. $2\le k$;
4. $k \le x^{C_0}$, with `k` coerced to a real number;
5. $\pi\le vE$;
6. $\log(vE)\le L$;
7. $1\le \Delta$;
8. $1\le g_1$;
9. $1\le g_2$;
10. for every natural $\rho$ with $\rho<f$,
    

$$
\operatorname{PlaceData}(x,\Delta,a,B,k,m,u_\rho,v_\rho,b_\rho,w_\rho),
$$

    where $u_\rho$ denotes the function $u(\rho):\mathbb N\to\mathbb R$, and similarly for $v_\rho,b_\rho,w_\rho$;
11. $0<\operatorname{massk}$;
12. $0<\operatorname{massr}$;
13. $0<\operatorname{Isig}$;
14. $0<\operatorname{Ipi}$;
15. for every natural $M$ in the interval
    

$$
M\in \operatorname{Ico}(k+1,\; k-1+m+1),
$$

    one has
    

$$
0<\operatorname{Lval}(M)
    \quad\text{and}\quad
    |\log(\operatorname{Lval}(M))|
    \le f\,\log(\operatorname{zetaR}(M)),
$$

    where `f` is coerced to a real number in the product;
16. the mass relation
    

$$
\operatorname{massr}
    =
    \operatorname{massk}
    \cdot
    \prod_{M\in \operatorname{Ico}(k+1,\;k-1+m+1)}
    \frac{
      \left(
        ((M-1)!)\left(\frac{vE}{\pi}\right)^M
      \right)^f
    }{
      \sqrt{(2vE)^f}
    }\,
    \operatorname{Lval}(M),
$$

    where `(M-1)!` uses natural-number truncated subtraction followed by factorial, and the exponent `f` is a natural-number exponent;
17. the index inequality
    

$$
\left(2^{2f}\right)^{-1}
    \cdot
    (g_1g_2)^{\frac{f\,m\,(2k+m-1)}{2}}
    \le
    \frac{\operatorname{Isig}}{\operatorname{Ipi}},
$$

    where the exponent of $g_1g_2$ is real-valued, with `f` and the natural expression `2k+m-1` coerced to real numbers, and `2k+m-1` uses natural truncated subtraction before coercion;
18. the `Dstar` bound
    

$$
\left(\frac23\right)^f
    \operatorname{massr}
    \operatorname{Isig}
    \prod_{\rho=0}^{f-1}
    \operatorname{dimVN}\bigl(\operatorname{rowPar}(k,v_\rho,b_\rho),\,k-1+m\bigr)
    \le
    \operatorname{Dstar},
$$

    where the exponent `f` is natural and the last argument `k-1+m` is a natural number using truncated subtraction;
19. the `dstar` relation
    

$$
\operatorname{dstar}
    =
    \operatorname{massk}
    \operatorname{Ipi}
    \prod_{\rho=0}^{f-1}
    \operatorname{dimVN}(u_\rho,k);
$$

then the conclusion is

$$
\begin{aligned}
&\sum_{j=0}^{m-1}
\left(
\frac1f
\sum_{\rho=0}^{f-1}
\log\!\left(\frac{w_\rho(j)\,vE}{\pi}\right)
\right)
+
m\bigl(\log g_1+\log g_2\bigr)
-
C\left(L+\frac{m^2L}{k}\right) \\
&\qquad\le
\frac{1}{f k}
\log\!\left(\frac{\operatorname{Dstar}}{\operatorname{dstar}}\right).
\end{aligned}
$$

Here in the algebraic expressions `f`, `m`, and `k` are coerced to real numbers as needed, while the summation indices run over natural-number intervals `range m` and `range f`. This declaration introduces the named proposition; no proof is supplied in the module.
