---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/Periodization.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Poisson periodization theorem for a finite-dimensional real inner product space \(V\). It states that a continuous complex-valued function on \(V\) whose size decays at infinity like \(\lVert v\rVert^{-b}\), with \(b>\dim_{\mathbb R}V\), can be averaged over any discrete full-rank integer lattice \(\Lambda\subset V\); the averaged series converges at every point, is continuous, the original function is integrable, and the averaged function is invariant under lattice translations. The central idea is to turn the asymptotic big-O estimate into a global weighted bound by \((1+\lVert v\rVert)^{-b}\), then use a shift inequality to compare \(f(\lambda+z)\) with \((1+\lVert\lambda\rVert)^{-b}\), and finally use convergence of the weighted lattice sum when the exponent exceeds the rank.

For a finite-dimensional real inner product space \(V\) with a Borel measurable structure, the periodization property is the following assertion. For every integer submodule \(\Lambda\le V\) that is discrete and is a full-rank lattice over \(\mathbb R\), every continuous \(f:V\to\mathbb C\), and every real \(b>\dim_{\mathbb R}V\), if \(f(v)=O(\lVert v\rVert^{-b})\) as \(v\) tends to infinity, then:

1. \(f\) is integrable;
2. for every \(z\in V\), the series \(\sum_{\lambda\in\Lambda} f(\lambda+z)\) is summable;
3. the function \(P(z)=\sum_{\lambda\in\Lambda} f(\lambda+z)\) is continuous on \(V\);
4. for every \(\lambda_0\in\Lambda\) and \(z\in V\),
$$
\sum_{\lambda\in\Lambda} f(\lambda+(\lambda_0+z))
=
\sum_{\lambda\in\Lambda} f(\lambda+z).
$$

The main theorem asserts that this property holds for every such \(V\).

<!-- lean: Formalism.H.PoissonPeriodization.exists_global_bound -->
**Lemma 1 (Global weighted bound).** Let \(V\) be a finite-dimensional real inner product space, let \(g:V\to\mathbb C\) be continuous, let \(b\ge0\), and suppose \(g(v)=O(\lVert v\rVert^{-b})\) as \(v\) tends to infinity. Then there is \(K\ge0\) such that for all \(v\in V\),
$$
\lvert g(v)\rvert \le K(1+\lVert v\rVert)^{-b}.
$$

Proof. The big-O condition gives a real \(c\) and a radius \(r\) such that \(\lvert g(v)\rvert\le c\lVert v\rVert^{-b}\) whenever \(\lVert v\rVert>r\); replacing \(c\) by \(\lvert c\rvert\) if necessary, we may use a nonnegative constant. Put \(r'=\max\{r,1\}\). Since \(V\) is finite-dimensional, closed balls are compact, so continuity of \(g\) on the closed ball \(\overline B(0,r')\) gives a bound \(M\) there. If \(\lVert v\rVert\le r'\), then \(1\le (1+r')^b(1+\lVert v\rVert)^{-b}\), so
$$
\lvert g(v)\rvert\le M(1+r')^b(1+\lVert v\rVert)^{-b}.
$$
If \(\lVert v\rVert>r'\), then \(\lVert v\rVert\ge1\) and \(\lVert v\rVert^{-b}\le 2^b(1+\lVert v\rVert)^{-b}\), so
$$
\lvert g(v)\rvert\le \lvert c\rvert 2^b(1+\lVert v\rVert)^{-b}.
$$
Taking \(K=\max\{M(1+r')^b,\lvert c\rvert 2^b\}\) gives the claim. The hypothesis \(b\ge0\) is used in the monotonicity of \(t\mapsto t^b\) in both estimates.

<!-- lean: Formalism.H.PoissonPeriodization.shift_bound -->
**Lemma 2 (Shift inequality).** Let \(b\ge0\), \(R\ge0\), and \(y,x\in V\) with \(\lVert x\rVert\le R\). Then
$$
(1+\lVert y+x\rVert)^{-b}
\le
(1+R)^b(1+\lVert y\rVert)^{-b}.
$$

Proof. The triangle inequality gives
$$
\lVert y\rVert\le \lVert y+x\rVert+\lVert x\rVert\le \lVert y+x\rVert+R,
$$
hence \(1+\lVert y\rVert\le(1+\lVert y+x\rVert)(1+R)\). Raising to the nonnegative power \(b\) and rearranging positive factors yields the desired inequality. The assumptions \(R\ge0\) and \(b\ge0\) are used in this step; the bound on \(\lVert x\rVert\) is used in the triangle estimate.

<!-- lean: Formalism.H.PoissonPeriodization.summable_one_add_norm -->
**Lemma 3 (Lattice summability).** Let \(V\) be a finite-dimensional real inner product space, let \(\Lambda\) be a discrete full-rank integer lattice in \(V\), and let \(b>\dim_{\mathbb R}V\). Then
$$
\sum_{\lambda\in\Lambda} (1+\lVert\lambda\rVert)^{-b}
$$
converges.

Proof. Since \(\Lambda\) has full rank, \(\operatorname{rank}_{\mathbb Z}\Lambda=\dim_{\mathbb R}V\), so \(-b<-\operatorname{rank}_{\mathbb Z}\Lambda\). The standard summability theorem for a discrete full-rank integer lattice in a finite-dimensional real vector space says that \(\sum_{\lambda\in\Lambda\setminus\{0\}}\lVert\lambda\rVert^s\) converges whenever \(s<-\operatorname{rank}_{\mathbb Z}\Lambda\). Applying this with \(s=-b\) gives convergence of \(\sum_{\lambda\ne0}\lVert\lambda\rVert^{-b}\). The exponent \(b\) is positive because \(b>\dim_{\mathbb R}V\ge0\). For \(\lambda\ne0\), \(1+\lVert\lambda\rVert\ge\lVert\lambda\rVert\), hence \((1+\lVert\lambda\rVert)^{-b}\le\lVert\lambda\rVert^{-b}\). The remaining term at \(\lambda=0\) equals \(1\), so adding it preserves convergence. The discreteness and full-rank hypotheses are exactly what the standard lattice summability theorem requires.

<!-- lean: Formalism.H.poisson_periodization -->
**Theorem 4 (Poisson periodization).** Let \(V\) be a finite-dimensional real inner product space equipped with a Borel measurable structure. Then \(V\) has the periodization property: for every discrete full-rank integer lattice \(\Lambda\subset V\), every continuous \(f:V\to\mathbb C\), and every real \(b>\dim_{\mathbb R}V\), if \(f(v)=O(\lVert v\rVert^{-b})\) as \(v\) tends to infinity, then:

1. \(f\) is integrable;
2. for every \(z\in V\), the series \(\sum_{\lambda\in\Lambda} f(\lambda+z)\) is summable;
3. the function \(P(z)=\sum_{\lambda\in\Lambda} f(\lambda+z)\) is continuous on \(V\);
4. for every \(\lambda_0\in\Lambda\) and \(z\in V\),
$$
\sum_{\lambda\in\Lambda} f(\lambda+(\lambda_0+z))
=
\sum_{\lambda\in\Lambda} f(\lambda+z).
$$

Proof. Fix \(\Lambda\), \(f\), and \(b\). Since \(b>\dim_{\mathbb R}V\ge0\), we have \(b\ge0\). By Lemma 1, choose \(K\ge0\) such that \(\lvert f(v)\rvert\le K(1+\lVert v\rVert)^{-b}\) for all \(v\). By Lemma 3, the series \(\sum_{\lambda\in\Lambda}(1+\lVert\lambda\rVert)^{-b}\) converges.

For \(R\ge0\), \(\lambda\in\Lambda\), and \(z\in V\) with \(\lVert z\rVert\le R\), Lemma 2 gives
$$
\lvert f(\lambda+z)\rvert
\le K(1+\lVert\lambda+z\rVert)^{-b}
\le K(1+R)^b(1+\lVert\lambda\rVert)^{-b}.
\tag{1}
$$
This uniform estimate is the main tool.

For integrability, the standard finite-dimensional integral test says that on a finite-dimensional real inner product space \(V\), the function \(v\mapsto(1+\lVert v\rVert)^{-b}\) is integrable whenever \(b>\dim_{\mathbb R}V\). Thus \((1+\lVert v\rVert)^{-b}\) is integrable. The function \(f\) is continuous, hence measurable for the Borel structure, and the global bound gives \(\lvert f(v)\rvert\le K(1+\lVert v\rVert)^{-b}\). Therefore \(f\) is integrable.

For pointwise summability, fix \(z\in V\). Taking \(R=\lVert z\rVert\) in (1) gives
$$
\lvert f(\lambda+z)\rvert
\le K(1+\lVert z\rVert)^b(1+\lVert\lambda\rVert)^{-b}
$$
for every \(\lambda\in\Lambda\). The right-hand side is summable over \(\Lambda\) by Lemma 3, so \(\sum_{\lambda} f(\lambda+z)\) converges absolutely, hence is summable.

For continuity, let \(P(z)=\sum_{\lambda\in\Lambda} f(\lambda+z)\). Fix \(z_0\in V\) and put \(R_0=\lVert z_0\rVert+1\). For every \(z\) in the open ball \(B(0,R_0)\) and every \(\lambda\in\Lambda\), (1) gives
$$
\lvert f(\lambda+z)\rvert
\le K(1+R_0)^b(1+\lVert\lambda\rVert)^{-b}.
$$
The right-hand side is summable over \(\Lambda\) by Lemma 3, independently of \(z\). Each term \(z\mapsto f(\lambda+z)\) is continuous because \(f\) is continuous. By the Weierstrass \(M\)-test for continuous series—if continuous functions \(h_\lambda\) satisfy \(\lvert h_\lambda(z)\rvert\le M_\lambda\) on a set and \(\sum M_\lambda<\infty\), then \(\sum h_\lambda\) is continuous on that set—\(P\) is continuous on \(B(0,R_0)\). Since \(B(0,R_0)\) is a neighborhood of \(z_0\), \(P\) is continuous at \(z_0\). As \(z_0\) was arbitrary, \(P\) is continuous on \(V\).

Finally, let \(\lambda_0\in\Lambda\) and \(z\in V\). The translation \(T_{\lambda_0}:\Lambda\to\Lambda\), \(T_{\lambda_0}(\lambda)=\lambda+\lambda_0\), is a bijection of \(\Lambda\). Using the absolute convergence from the pointwise summability to reindex, and associativity of addition, we get
$$
\sum_{\lambda\in\Lambda} f(\lambda+(\lambda_0+z))
=
\sum_{\lambda\in\Lambda} f((\lambda+\lambda_0)+z)
=
\sum_{\mu\in\Lambda} f(\mu+z).
$$
This is the required invariance. The full-rank and discreteness hypotheses were used in Lemma 3; the continuity of \(f\) was used in the global bound, in measurability, and in the continuity of the summands; the Borel structure was used for measurability and integrability.
