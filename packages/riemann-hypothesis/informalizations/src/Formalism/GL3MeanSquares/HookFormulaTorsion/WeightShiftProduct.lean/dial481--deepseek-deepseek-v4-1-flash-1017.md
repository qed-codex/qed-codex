---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/WeightShiftProduct.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves four quantitative facts: an opposite-sign difference identity for a discrete “rho” statistic, a cumulant lower bound for bounded centered real variables, a rank bound for complex matrices supported only across two sign classes, and a telescoping identity expressing a weighted sum of projection-tail energies as a quadratic form over opposite-sign entries. The central tools are elementary counting and telescoping, Taylor’s theorem with remainder, projection decomposition and rank subadditivity, and a double-sum interchange. No external sources are cited in the module.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.weight_shift_product -->
**Theorem 1 (Opposite-sign rho difference identity).** Let \(n\) be a natural number and let \(I=\{0,1,\dots,n-1\}\) with its usual order. Let \(\sigma:I\to\{+1,-1\}\). For \(x\in I\), put
\[
R_x=\#\{z\in I: x<z,\ \sigma(z)\ne\sigma(x)\},\qquad
L_x=\#\{z\in I: z<x,\ \sigma(z)\ne\sigma(x)\},
\]
and define
\[
\rho(x)=\frac{R_x-L_x}{2}.
\]
If \(x<y\) and \(\sigma(x)=\sigma(y)\), then
\[
\rho(x)-\rho(y)=\#\{z\in I: x<z<y,\ \sigma(z)\ne\sigma(x)\}.
\]

Proof. Let \(M\) be the cardinality of the opposite-sign elements strictly between \(x\) and \(y\). Since \(x<y\) and \(\sigma(x)=\sigma(y)\), the opposite-sign elements to the right of \(x\) are exactly the \(M\) middle elements together with the opposite-sign elements to the right of \(y\). Hence \(R_x=M+R_y\). Similarly, the opposite-sign elements to the left of \(y\) are exactly the \(M\) middle elements together with those to the left of \(x\), so \(L_y=L_x+M\). Therefore
\[
2(\rho(x)-\rho(y))=(R_x-L_x)-(R_y-L_y)=2M.
\]
The disjointness of the three regions and the same-sign condition at \(x\) and \(y\) justify the cardinality additions.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.cumulant_expansion -->
**Theorem 2 (Cumulant lower bound).** Let \(J\) be a finite set. Let \(p_j\ge 0\) for all \(j\in J\), with \(\sum_{j\in J}p_j=1\). Let \(u_j\in\mathbb R\) satisfy \(\sum_{j\in J}p_j u_j=0\). Let \(0\le\delta\le 1\), and suppose \(\lvert u_j\rvert\le\delta\) for every \(j\in J\). Then
\[
\frac12\left(\sum_{j\in J}p_j u_j^2\right)(1-\delta)
\le
\log\left(\sum_{j\in J}p_j e^{u_j}\right).
\]

Proof. Set
\[
U=\sum_{j\in J}p_j u_j^2.
\]
Because \(p_j\ge0\) and \(\lvert u_j\rvert\le\delta\), we have \(U\ge0\) and \(U\le\delta^2\). Taylor’s theorem with remainder for the exponential gives, for every real \(u\) with \(\lvert u\rvert\le1\),
\[
\left\lvert e^u-\left(1+u+\frac{u^2}{2}\right)\right\rvert\le\frac{2}{9}\lvert u\rvert^3.
\]
Since \(\lvert u_j\rvert\le\delta\le1\), this implies
\[
e^{u_j}\ge 1+u_j+\frac{u_j^2}{2}\left(1-\frac{4\delta}{9}\right),
\]
where we used \(\lvert u_j\rvert^3\le\delta u_j^2\). Multiplying by \(p_j\ge0\), summing over \(j\), and using \(\sum p_j=1\) and \(\sum p_j u_j=0\), we obtain
\[
\sum_{j\in J}p_j e^{u_j}\ge 1+\eta,
\qquad
\eta=\frac{U}{2}\left(1-\frac{4\delta}{9}\right).
\]
Here \(\eta\ge0\) because \(0\le\delta\le1\) and \(U\ge0\). Let \(S=\sum_{j\in J}p_j e^{u_j}\). Since \(S\ge1+\eta>0\),
\[
\log S\ge \log(1+\eta).
\]
The elementary inequality
\[
\log(1+\eta)\ge 1-\frac{1}{1+\eta}\ge \eta(1-\eta)
\]
holds for \(\eta\ge0\), so \(\log S\ge\eta(1-\eta)\). Also \(U\le\delta^2\) and \(0\le\delta\le1\) give \(\eta\le\delta/2\). Hence
\[
\eta(1-\eta)\ge \eta\left(1-\frac{\delta}{2}\right)
\ge \frac{U}{2}(1-\delta),
\]
where the last inequality is a direct expansion using \(\delta\ge0\) and \(U\ge0\). Combining the inequalities yields the stated bound.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.rank_formula -->
**Theorem 3 (Rank bound for sign-block matrices).** Let \(m\) be a natural number, let \(K=\{0,1,\dots,m-1\}\), and let \(\tau:K\to\{+1,-1\}\). Let \(A\) be a complex \(m\times m\) matrix. Suppose that
\[
A_{rs}=0\qquad\text{whenever }\tau(r)=\tau(s).
\]
Then
\[
\operatorname{rank} A\le 2\min\left(\#\tau^{-1}(+1),\#\tau^{-1}(-1)\right).
\]

Proof. Let \(E_+\) and \(E_-\) be the diagonal matrices whose diagonal entries are \(1\) on the \(+1\)-positions and \(-1\)-positions respectively, and \(0\) elsewhere. The support hypothesis gives
\[
A=E_+ A E_-+E_- A E_+.
\]
Indeed, if \(r\) and \(s\) have the same sign, both terms vanish; if \(r\) has sign \(+1\) and \(s\) has sign \(-1\), the first term contributes \(A_{rs}\); if \(r\) has sign \(-1\) and \(s\) has sign \(+1\), the second term contributes \(A_{rs}\). By subadditivity of rank,
\[
\operatorname{rank} A
\le
\operatorname{rank}(E_+ A E_-)
+
\operatorname{rank}(E_- A E_+).
\]
For any matrices \(C,D\), one has \(\operatorname{rank}(CD)\le\min(\operatorname{rank}C,\operatorname{rank}D)\). Therefore
\[
\operatorname{rank}(E_+ A E_-)\le\min(\operatorname{rank}E_+,\operatorname{rank}E_-),
\]
and likewise for \(E_- A E_+\). The ranks of \(E_+\) and \(E_-\) are exactly the cardinalities of the corresponding sign classes, so the desired bound follows.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.weighted_sum_eq_quadratic_form -->
**Theorem 4 (Weighted sum equals a quadratic form).** Let \(q\) be a natural number, let \(H=\{0,1,\dots,q-1\}\), let \(\mu_0,\dots,\mu_{q-1}\in\mathbb R\), and let \(\theta:H\to\{+1,-1\}\). Let \(B\) be a complex \(q\times q\) matrix satisfying
\[
B_{ab}=0\qquad\text{whenever }\theta(a)=\theta(b).
\]
For \(k=0,1,\dots,q\), let \(Q_k\) be the diagonal matrix with \((Q_k)_{aa}=1\) if \(a<k\) and \(0\) otherwise, and put
\[
W_k=\sum_{a,b\in H}\left\lvert ((\mathrm{Id}-Q_k)BQ_k)_{ab}\right\rvert^2,
\]
where \(\mathrm{Id}\) is the identity matrix. Then
\[
\sum_{i=0}^{q-1}
\begin{cases}
(\mu_i-\mu_{i+1}+1)W_{i+1}, & i+1<q,\\
0, & i+1\ge q,
\end{cases}
=
\sum_{a\in H}
\sum_{\substack{b\in H\\ b<a,\ \theta(b)\ne\theta(a)}}
\bigl(\mu_b-\mu_a+(a-b)\bigr)\lvert B_{ab}\rvert^2.
\]

Proof. For each \(k\), the entry formula is
\[
((\mathrm{Id}-Q_k)BQ_k)_{ab}
=
\begin{cases}
B_{ab}, & k\le a\ \text{and}\ b<k,\\
0, & \text{otherwise}.
\end{cases}
\]
Hence
\[
W_k=\sum_{a=k}^{q-1}\sum_{b=0}^{k-1}\lvert B_{ab}\rvert^2,
\]
with the convention that the sum is zero when \(k=0\) or \(k=q\). The condition \(i+1<q\) in the left-hand sum restricts \(k=i+1\) to \(1,\dots,q-1\). Writing
\[
d_k=\mu_{k-1}-\mu_k+1,
\]
we therefore have
\[
\text{left-hand side}
=
\sum_{k=1}^{q-1} d_k W_k
=
\sum_{a,b\in H}\lvert B_{ab}\rvert^2
\sum_{\substack{1\le k\le q-1\\ b<k\le a}} d_k.
\]
For \(b\ge a\) the inner sum is empty. For \(b<a\), it telescopes:
\[
\sum_{k=b+1}^{a} d_k
=
\sum_{k=b+1}^{a}(\mu_{k-1}-\mu_k+1)
=
\mu_b-\mu_a+(a-b).
\]
Thus the left-hand side equals
\[
\sum_{a,b\in H}\bigl(\mu_b-\mu_a+(a-b)\bigr)\lvert B_{ab}\rvert^2
\]
with the coefficient understood to be zero when \(b\ge a\). If \(b<a\) and \(\theta(a)=\theta(b)\), then \(B_{ab}=0\) by the support hypothesis, so those terms contribute nothing. Therefore only the pairs with \(b<a\) and \(\theta(b)\ne\theta(a)\) remain, giving exactly the stated right-hand side.
