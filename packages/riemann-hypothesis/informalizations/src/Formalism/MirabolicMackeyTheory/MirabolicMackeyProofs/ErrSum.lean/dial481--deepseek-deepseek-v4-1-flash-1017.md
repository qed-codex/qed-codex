---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/ErrSum.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.error_sum_good_places"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "09c8cf2a76cad5968eacf088c1019911a1a4b05659250ec1b2ae6d5f1bd316f6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.EigenvalueLevelCeiling`. It introduces no ambient variables, typeclass assumptions, notation, or universe parameters. The only declaration in the module is a theorem, not a definition, structure, or instance. Its proof uses classical logic. No declaration in this module is marked noncomputable, and no type is required to lie in `Type` rather than in any universe.

## D1. `Formalism.EigenvalueLevelCeiling.error_sum_good_places`

This theorem has no explicit parameters. Its type is exactly the proposition `Formalism.EigenvalueLevelCeiling.ErrSumGood`.

Unfolding that proposition, the theorem asserts the following. For every finite set $PI$ of natural numbers all of whose elements are prime, for all real numbers $Y, X_2, A_1, A_2, k_w, T, C_{th}, C_{add}$, and for all functions $th, add : \mathbb N \to \mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le k_w,\quad 0\le T,
$$

if $th(p)\ge 0$ and $add(p)\ge 0$ for every natural number $p$, and if

$$
\text{PrimeSums}(Y,X_2,T,C_{th},C_{add},th,add)
$$

holds, then

$$
\sum_{p\in PI} \log(p)\,\operatorname{errGood}(Y,X_2,A_1,A_2,k_w,T,th,add,p)
\le
2\left(A_1\log Y + k_w C_{th} + C_{add} + \frac{2.04\,A_2}{X_2} + 1.02\,Y\right),
$$

where $\log$ denotes the real logarithm and $\operatorname{errGood}$ is the referenced function.

The proof begins by introducing all variables of `ErrSumGood` and destructuring the assumed `PrimeSums` into its five conjuncts. It then works with the finite set

$$
Q=\{p\in PI : p\le Y\}.
$$

Every element of $Q$ is prime and satisfies $p\le Y$. Since `errGood` is zero when $p>Y$, the sum over $PI$ is rewritten as a sum over $Q$. For $p\in Q$, the definition of `errGood` is expanded, using $p\le Y$, and the term involving the condition $X_2<p$ is split by cases. This gives

$$
\sum_{p\in PI}\log(p)\,\operatorname{errGood}(p)
=
\sum_{p\in Q}
2\left(
A_1\frac{\log p}{p}
+k_w\,th(p)\log p
+T\,add(p)\log p
+A_2\frac{\log p}{p^2}\mathbf 1_{X_2<p}
+\log p
\right).
$$

Distributing the sum and factoring out the leading $2$, the right-hand side becomes

$$
2\left(
A_1\sum_{p\in Q}\frac{\log p}{p}
+k_w\sum_{p\in Q}th(p)\log p
+T\sum_{p\in Q}add(p)\log p
+A_2\sum_{\substack{p\in Q\\ X_2<p}}\frac{\log p}{p^2}
+\sum_{p\in Q}\log p
\right).
$$

The proof then applies the five clauses of `PrimeSums`, in the order first, fourth, fifth, third, second. The first clause gives

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
$$

The fourth gives

$$
\sum_{p\in Q}th(p)\log p\le C_{th}.
$$

The fifth gives

$$
T\sum_{p\in Q}add(p)\log p\le C_{add}.
$$

The third, applied to the filtered set $\{p\in Q:X_2<p\}$, gives

$$
\sum_{\substack{p\in Q\\ X_2<p}}\frac{\log p}{p^2}\le \frac{2.04}{X_2}.
$$

The second gives

$$
\sum_{p\in Q}\log p\le 1.02\,Y.
$$

The inequalities involving $A_1$, $k_w$, and $A_2$ are multiplied by the respective nonnegative coefficients $A_1$, $k_w$, and $A_2$. Finally, a linear arithmetic combination of these bounds, together with the identity

$$
A_2\left(\frac{2.04}{X_2}\right)=\frac{2.04\,A_2}{X_2},
$$

yields the stated bound. The remaining hypotheses $1<Y$, $0<X_2$, $0\le T$, and nonnegativity of $th$ and $add$ are part of the statement but are not invoked in the calculation.
