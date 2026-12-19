---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/VandNSuccRight.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, all sequences are real-valued functions on the natural numbers, and empty products are equal to \(1\). For a sequence \(s\) and a natural number \(n\), define the Vandermonde-type product
$$
\mathcal V_n(s)=\prod_{i=0}^{n-1}\prod_{j=i+1}^{n-1}(s_i-s_j).
$$
For a natural number \(k\), real sequences \(v,b\), and \(i\in\mathbb N\), define the row-parity sequence
$$
\rho_{k,v,b}(i)=
\begin{cases}
v_i, & i<k-1,\\
-b_{i-(k-1)}, & i\ge k-1.
\end{cases}
$$

The main result of the module is the place inequality: under the combinatorial hypotheses collected in the predicate \(\operatorname{PlaceData}\), two Vandermonde-type products are positive and their logarithmic ratio satisfies an explicit lower bound. The central idea is to combine monotonicity of the interlacing sequences with two elementary Vandermonde estimates: one inserts the negative \(b\)-terms as new rows, and the other compares two interlaced decreasing sequences.

We shall use the following predicate. For real numbers \(x,\Delta,a,B\), natural numbers \(k,m\), and real sequences \(u,v,b,w\), the statement
$$
\operatorname{PlaceData}(x,\Delta,a,B,k,m,u,v,b,w)
$$
means that all of the following hold:

1. For every \(i<k-1\),
$$
0\le v_i\le 4k\Delta.
$$

2. For every \(i\) with \(i+1<k-1\),
$$
v_i-v_{i+1}=4\Delta.
$$

3. For every \(i<k-1\),
$$
v_i<u_i
\quad\text{and}\quad
u_{i+1}<v_i.
$$

4. One has
$$
-b_0<u_{k-1}.
$$

5. Either
$$
u_0\le 2a
\quad\text{and}\quad
-a\le u_{k-1},
$$
or
$$
4k\Delta\le u_0-v_0,\qquad
u_0-v_0\le 8k\Delta,\qquad
u_{k-1}=v_{k-2}-\frac12.
$$

6. For every \(j<m\),
$$
b_j<w_j
\quad\text{and}\quad
|w_j-b_j|\le \frac{b_j}{x}.
$$

7. For every \(j\) with \(j+1<m\),
$$
w_j<b_{j+1}
\quad\text{and}\quad
1\le b_{j+1}-b_j.
$$

8. One has
$$
4k\Delta\le \frac{b_0}{x}.
$$

9. One has
$$
w_{m-1}\le 2B.
$$

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.anti_of_step -->
**Lemma 1 (Strictly decreasing sequence has all earlier values larger).** Let \(g\) be a real sequence, let \(M\) be a natural number, and suppose that
$$
g_{i+1}<g_i
$$
whenever \(i+1<M\). Then for all natural numbers \(i<j<M\), one has \(g_j<g_i\).

*Proof.* Induct on \(j\). For \(j=0\) there is nothing to prove. For \(j+1\), if \(i<j\), then \(g_j<g_i\) by the induction hypothesis and \(g_{j+1}<g_j\) by the step hypothesis, so \(g_{j+1}<g_i\). If \(i=j\), the step hypothesis gives \(g_{j+1}<g_j=g_i\) directly. \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.gap_of_step -->
**Lemma 2 (Uniform positive gaps accumulate).** Let \(\phi\) be a real sequence, let \(Q\) be a natural number, and suppose that
$$
1\le \phi_{i+1}-\phi_i
$$
whenever \(i+1<Q\). Then for all natural numbers \(i<j<Q\), one has
$$
1\le \phi_j-\phi_i.
$$

*Proof.* Induct on \(j\). The case \(j=0\) is impossible. For \(j+1\), if \(i<j\), then the induction hypothesis gives \(1\le \phi_j-\phi_i\) and the step hypothesis gives \(1\le \phi_{j+1}-\phi_j\); adding these inequalities yields \(1\le \phi_{j+1}-\phi_i\). If \(i=j\), the step hypothesis gives the claim directly. \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandN_pos -->
**Lemma 3 (Positivity of the Vandermonde product for a strictly decreasing sequence).** Let \(s\) be a real sequence and let \(R\) be a natural number. If
$$
s_j<s_i
$$
whenever \(i<j<R\), then
$$
\mathcal V_R(s)>0.
$$

*Proof.* Every factor \(s_i-s_j\) occurring in the product with \(i<j<R\) is strictly positive by the hypothesis. Hence the product of all such factors is positive. \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandN_congr -->
**Lemma 4 (Congruence of the Vandermonde product on initial segments).** Let \(s,t\) be real sequences and let \(S\) be a natural number. If \(s_i=t_i\) for every \(i<S\), then
$$
\mathcal V_S(s)=\mathcal V_S(t).
$$

*Proof.* The two products have exactly the same factors after substituting the equalities \(s_i=t_i\) and \(s_j=t_j\) for all indices \(i,j<S\) appearing in the product. \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandN_succ_right -->
**Lemma 5 (Appending a final index).** For every real sequence \(s\) and every natural number \(N\),
$$
\mathcal V_{N+1}(s)
=
\mathcal V_N(s)\prod_{i=0}^{N-1}(s_i-s_N).
$$

*Proof.* The pairs \(i<j<N+1\) split into those with \(j<N\), which contribute exactly \(\mathcal V_N(s)\), and those with \(j=N\), whose product is \(\prod_{i=0}^{N-1}(s_i-s_N)\). \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandN_succ_left -->
**Lemma 6 (Removing the first row).** For every real sequence \(s\) and every natural number \(N\),
$$
\mathcal V_{N+1}(s)
=
\left(\prod_{j=1}^{N}(s_0-s_j)\right)\mathcal V_N(s_{\bullet+1}),
$$
where \(s_{\bullet+1}\) is the shifted sequence \(i\mapsto s_{i+1}\).

*Proof.* The factors in \(\mathcal V_{N+1}(s)\) split into those with \(i=0\), namely \(\prod_{j=1}^{N}(s_0-s_j)\), and those with \(1\le i<j\le N\). After subtracting \(1\) from all indices in the second group, the latter product becomes exactly \(\mathcal V_N(s_{\bullet+1})\). \(\square\)

The proof of the main theorem uses two elementary estimates. For the first, let \(K,M\in\mathbb N\), let \(\alpha,\beta\) be real sequences, and assume that \(\alpha_i\ge0\) for \(i<K-1\), that \(\beta_j>0\) for \(j<M\), that \(\beta_j-\beta_i\ge1\) whenever \(i<j<M\), and that \(\mathcal V_{K-1}(\alpha)>0\). Then for every \(r\le M\),
$$
\mathcal V_{K-1}(\alpha)\prod_{j=0}^{r-1}\beta_j^{K-1}
\le
\mathcal V_{K-1+r}(\rho_{K,\alpha,\beta}).
$$
This follows by induction on \(r\), using Lemma 5 to append the next negative \(\beta\)-term; the new factors with the earlier rows are at least \(\beta_r\), and the new factors among the appended block are at least \(1\) by the gap hypothesis.

For the second estimate, let \(p\in\mathbb N\), let \(\alpha,\beta\) be real sequences, and let \(D\in\mathbb R\). Suppose that \(\alpha_j<\alpha_i\) whenever \(i<j<p+2\), that \(\beta_i<\alpha_i\) and \(\alpha_{i+1}<\beta_i\) for every \(i<p+1\), that \(\beta_i-\beta_{i+1}\ge1\) whenever \(i+1<p+1\), and that \(\alpha_i-\alpha_j\le D\) whenever \(i<j\le p+1\). Then
$$
\mathcal V_{p+2}(\alpha)
\le
D^{p+1}D^p\mathcal V_{p+1}(\beta).
$$
This is proved by expanding both Vandermonde products: the first-row and last-column factors for \(\alpha\) are bounded by \(D\), while the remaining \(\alpha\)-factors are bounded term-by-term by the corresponding \(\beta\)-factors because of the interlacing inequalities; the adjacent \(\beta\)-gaps are at least \(1\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.VandPlace_holds -->
**Theorem 7 (The place inequality).** Let \(\epsilon>0\) and \(x\ge1\) be real numbers, let \(k,m\) be natural numbers with \(k\ge2\) and \(m\ge1\), let \(\Delta\ge1\) be real, and let \(u,v,b,w\) be real sequences. Put
$$
a=x\exp(x^\epsilon),\qquad B=\exp(x^\epsilon).
$$
If
$$
\operatorname{PlaceData}(x,\Delta,a,B,k,m,u,v,b,w)
$$
holds, then
$$
\mathcal V_k(u)>0,\qquad
\mathcal V_{k-1+m}(\rho_{k,v,b})>0,
$$
and
$$
\begin{aligned}
&(k-1)\sum_{j=0}^{m-1}\log b_j
-2k\log\!\bigl(8x\exp(x^\epsilon)\bigr)
-2k\bigl(1+\log k\bigr)\\
&\qquad\le
\log \mathcal V_{k-1+m}(\rho_{k,v,b})
-\log \mathcal V_k(u).
\end{aligned}
$$

*Proof.* Write
$$
p=k-2,\qquad q=m-1,
$$
so that \(k=p+2\), \(m=q+1\), and \(k-1=p+1\). Let
$$
B=\exp(x^\epsilon),\qquad a=xB,\qquad D=8xB=8x\exp(x^\epsilon).
$$
Since \(x\ge1\), we have \(x>0\), \(B\ge1\), and \(a=xB\ge1\).

From the first two PlaceData conditions, \(v_i\ge0\) for \(i<p+1\) and \(v_i-v_{i+1}=4\Delta\) for \(i+1<p+1\). Because \(\Delta\ge1\), the sequence \(v\) is strictly decreasing on the indices \(0,\dots,p\). Lemma 1 gives \(v_j<v_i\) whenever \(i<j<p+1\), and Lemma 3 gives
$$
\mathcal V_{p+1}(v)>0.
$$
The interlacing inequalities \(v_i<u_i\) and \(u_{i+1}<v_i\) for \(i<p+1\) imply \(u_{i+1}<u_i\). Hence Lemma 1 shows that \(u\) is strictly decreasing on the indices \(0,\dots,p+1\), and Lemma 3 gives
$$
\mathcal V_{p+2}(u)>0.
$$

The gap condition \(1\le b_{j+1}-b_j\) for \(j+1<q+1\), together with Lemma 2, yields
$$
1\le b_j-b_i
$$
whenever \(i<j<q+1\). Also \(4k\Delta\le b_0/x\) and \(4k\Delta>0\), so \(b_0>0\). The preceding gap inequality then gives \(b_j>0\) for every \(j<q+1\).

We next bound \(u_0-u_{p+1}\). In the first alternative of PlaceData, \(u_0\le2a=2xB\) and \(-a=-xB\le u_{p+1}\), so
$$
u_0-u_{p+1}\le 3xB\le 8xB=D.
$$
In the second alternative, \(4k\Delta\le u_0-v_0\le8k\Delta\), \(u_{p+1}=v_p-\frac12\), \(v_0\le4k\Delta\), and \(v_p\ge0\). Moreover
$$
4k\Delta\le \frac{b_0}{x}\le b_0\le b_q<w_q\le2B,
$$
where the inequality \(b_0\le b_q\) comes from the gap property and \(w_q\le2B\) is the final PlaceData condition. Thus \(4k\Delta\le2B\), and
$$
u_0-u_{p+1}
=
(u_0-v_0)+v_0-v_p+\frac12
\le
8k\Delta+4k\Delta+\frac12
\le
4B+2B+\frac12
\le
8xB=D.
$$
Since \(u\) is decreasing, for all \(i<j\le p+1\) we have
$$
u_i-u_j\le u_0-u_{p+1}\le D.
$$

We may therefore apply the second auxiliary estimate with \(\alpha=u\), \(\beta=v\), and this \(D\). It gives
$$
\mathcal V_{p+2}(u)
\le
D^{p+1}D^p\mathcal V_{p+1}(v).
$$
We may also apply the first auxiliary estimate with \(K=p+2\), \(\alpha=v\), \(\beta=b\), and \(r=q+1\). It gives
$$
\mathcal V_{p+1}(v)\prod_{j=0}^{q}b_j^{p+1}
\le
\mathcal V_{p+1+q+1}(\rho_{p+2,v,b}).
$$
The left-hand side is positive, so the row-parity Vandermonde product is positive. Together with \(\mathcal V_{p+2}(u)>0\), this proves the two positivity assertions.

It remains to take logarithms. All quantities under logarithms are positive. From the first auxiliary estimate,
$$
\log\mathcal V_{p+1+q+1}(\rho_{p+2,v,b})
\ge
\log\mathcal V_{p+1}(v)
+(p+1)\sum_{j=0}^{q}\log b_j.
$$
From the second auxiliary estimate,
$$
\log\mathcal V_{p+2}(u)
\le
(2p+1)\log D+\log\mathcal V_{p+1}(v).
$$
Subtracting gives
$$
\log\mathcal V_{p+1+q+1}(\rho_{p+2,v,b})
-\log\mathcal V_{p+2}(u)
\ge
(p+1)\sum_{j=0}^{q}\log b_j
-(2p+1)\log D.
$$
Since \(D\ge1\) and \(p+2=k\ge2\), both \(\log D\) and \(\log(p+2)\) are nonnegative. Hence the right-hand side is at least
$$
(p+1)\sum_{j=0}^{q}\log b_j
-(2p+4)\log D
-(2p+4)\bigl(1+\log(p+2)\bigr).
$$
Substituting \(p+1=k-1\), \(2p+4=2k\), \(p+2=k\), \(q=m-1\), and \(D=8x\exp(x^\epsilon)\) yields exactly the claimed logarithmic lower bound. \(\square\)
