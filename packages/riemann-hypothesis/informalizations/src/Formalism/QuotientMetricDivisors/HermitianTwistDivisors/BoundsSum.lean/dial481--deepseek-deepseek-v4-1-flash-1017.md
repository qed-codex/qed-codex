---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/BoundsSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a weighted finite-sum estimate, the divisor bounds sum theorem. It converts an upper bound for a real quantity $r$ in terms of a positive integer $D$, a parameter $\lambda$, and several finite sums into an upper bound for $r/D$ by estimating each summand separately and then dividing by $D$. The argument is purely finite-sum algebra.

**Lemma (weighted finite-sum interchange).** Let $X$ be a set, let $K$ be a finite set, let $T\subseteq X$ be finite, let $\omega:X\to\mathbb R$, and let $u:X\times K\to\mathbb R$. Then
\[
\sum_{w\in T}\omega(w)\sum_{j\in K}u(w,j)
=
\sum_{j\in K}\sum_{w\in T}\omega(w)u(w,j).
\]
This is finite distributivity together with commutativity of finite sums.

**Theorem (divisor bounds sum).** Let $P$ be a set, let $J$ be a finite set, let $S\subseteq P$ be finite, and let $D$ be a positive integer. Let
\[
r,\lambda,G,\varepsilon_3\in\mathbb R,
\qquad
m,L,E_1,E_2:J\to\mathbb R,
\]
and
\[
l,\ell,v,g:P\to\mathbb R,
\qquad
I,I^c,t,F,e,\xi,\eta:P\times J\to\mathbb R.
\]
We use the totalized real division convention, so $2/\ell_w^2 = 0$ when $\ell_w = 0$. Assume:

1. $l_w\ge 0$ for all $w\in P$;
2. 
\[
r\le D\lambda+\sum_{j\in J}m_j
+\sum_{w\in S}l_w\Bigl(v_w+\sum_{j\in J}\bigl(I_{wj}+I^c_{wj}+t_{wj}\bigr)\Bigr);
\]
3. $v_w\le Dg_w$ for all $w\in S$;
4. $\displaystyle \sum_{w\in S}l_wg_w\le G$;
5. $m_j/D\le L_j$ for all $j\in J$;
6. for all $w\in S$,
\[
\sum_{j\in J}\bigl(I_{wj}+I^c_{wj}\bigr)
\le
D\Bigl(\sum_{j\in J}\bigl(2F_{wj}+e_{wj}\bigr)+\frac{2}{\ell_w^2}\Bigr);
\]
7. $t_{wj}\le D\xi_{wj}+\eta_{wj}$ for all $w\in S$ and $j\in J$;
8. $\displaystyle \sum_{w\in S}l_w(e_{wj}+\xi_{wj})\le E_{1,j}$ for all $j\in J$;
9. $\displaystyle \sum_{w\in S}\frac{l_w\eta_{wj}}{D}\le E_{2,j}$ for all $j\in J$;
10. $\displaystyle \sum_{w\in S}l_w\frac{2}{\ell_w^2}\le \varepsilon_3$.

Then
\[
\frac{r}{D}
\le
\lambda+\sum_{j\in J}L_j
+2\sum_{j\in J}\sum_{w\in S}l_wF_{wj}
+G
+\sum_{j\in J}\bigl(E_{1,j}+E_{2,j}\bigr)
+\varepsilon_3.
\]

**Proof.** Since $D>0$, multiplication by $D$ preserves inequalities and division by $D$ is legitimate. Define
\[
A_1=\sum_{j\in J}m_j,\quad
A_2=\sum_{w\in S}l_wv_w,\quad
A_3=\sum_{w\in S}l_w\sum_{j\in J}\bigl(I_{wj}+I^c_{wj}\bigr),\quad
A_4=\sum_{w\in S}l_w\sum_{j\in J}t_{wj}.
\]
Hypothesis 2, after splitting the weighted sum, gives
\[
r\le D\lambda+A_1+A_2+A_3+A_4.
\]

From hypothesis 5 and $D>0$, we get $m_j\le DL_j$ for each $j$, hence
\[
A_1\le D\sum_{j\in J}L_j.
\]
Using hypothesis 1 to multiply hypothesis 3 by $l_w\ge0$ and summing over $w\in S$, hypothesis 4 yields
\[
A_2\le D\sum_{w\in S}l_wg_w\le DG.
\]
Using hypothesis 1 to multiply hypothesis 6 by $l_w\ge0$, summing over $w\in S$, and applying the finite-sum interchange lemma to $F$ and to $e$, we obtain
\[
A_3
\le
2D\sum_{j\in J}\sum_{w\in S}l_wF_{wj}
+D\sum_{j\in J}\sum_{w\in S}l_we_{wj}
+D\sum_{w\in S}l_w\frac{2}{\ell_w^2}.
\]
Similarly, hypothesis 1 applied to hypothesis 7 gives $l_wt_{wj}\le Dl_w\xi_{wj}+l_w\eta_{wj}$; summing over $j$ and $w$, then applying the interchange lemma, gives
\[
A_4
\le
D\sum_{j\in J}\sum_{w\in S}l_w\xi_{wj}
+\sum_{j\in J}\sum_{w\in S}l_w\eta_{wj}.
\]

Next, summing hypothesis 8 over $j\in J$ and multiplying by $D>0$ gives
\[
D\sum_{j\in J}\sum_{w\in S}l_w(e_{wj}+\xi_{wj})
\le
D\sum_{j\in J}E_{1,j},
\]
so
\[
D\sum_{j\in J}\sum_{w\in S}l_we_{wj}
+
D\sum_{j\in J}\sum_{w\in S}l_w\xi_{wj}
\le
D\sum_{j\in J}E_{1,j}.
\]
From hypothesis 9 and $D>0$, we get $\sum_{w\in S}l_w\eta_{wj}\le DE_{2,j}$ for each $j$; summing over $j$ gives
\[
\sum_{j\in J}\sum_{w\in S}l_w\eta_{wj}
\le
D\sum_{j\in J}E_{2,j}.
\]
Finally, hypothesis 10 and $D>0$ give
\[
D\sum_{w\in S}l_w\frac{2}{\ell_w^2}\le D\varepsilon_3.
\]

Combining these estimates with $r\le D\lambda+A_1+A_2+A_3+A_4$ yields
\[
r
\le
D\lambda
+D\sum_{j\in J}L_j
+DG
+2D\sum_{j\in J}\sum_{w\in S}l_wF_{wj}
+D\sum_{j\in J}E_{1,j}
+D\sum_{j\in J}E_{2,j}
+D\varepsilon_3.
\]
Dividing by $D>0$ and rewriting $\sum_jE_{1,j}+\sum_jE_{2,j}$ as $\sum_j(E_{1,j}+E_{2,j})$ gives the claimed inequality.
