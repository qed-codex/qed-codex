---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameLinearAlgebraFirst.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central result is a frame linear-algebra estimate: under Hilbert–Schmidt closeness of certain positive operators to the identity, a trace-square bound for the frame operator, and a small subspace-deficiency hypothesis, one bounds the dimension of the orthogonal complement of the sum of the images of the subspaces. The proof reduces the geometry to a purely real scalar estimate, which is proved first.

<!-- lean: Formalism.HN.PframeLA1.final_real1 -->
**Lemma 1 (Scalar estimate).** Let \(D_0,R_0,w_0,e_0,\varepsilon_0,\eta_0,t_0,X_0,U_0\) be real numbers. Assume
\[
D_0>0,\qquad R_0>0,\qquad 0\le e_0\le \frac14,\qquad 0\le \varepsilon_0,
\]
\[
0\le w_0\le D_0,\qquad R_0(1-\sqrt{e_0})\le t_0,
\]
\[
0\le X_0,\qquad X_0\le \eta_0\frac{t_0^2}{D_0},
\]
and
\[
\frac{t_0w_0}{D_0}-\sqrt{w_0}\sqrt{X_0}\le U_0
\le \varepsilon_0R_0+R_0\sqrt{\varepsilon_0e_0}.
\]
Then
\[
w_0\le (\eta_0+4\varepsilon_0+4\sqrt{e_0})D_0.
\]

Proof. Since \(0\le e_0\le 1/4\), we have \(\sqrt{e_0}\le 1/2\). Hence \(1-\sqrt{e_0}\ge 1/2\), and from \(R_0>0\) and \(R_0(1-\sqrt{e_0})\le t_0\) we get \(t_0\ge R_0/2>0\). Since \(X_0\ge 0\) and \(X_0\le \eta_0 t_0^2/D_0\) with \(t_0^2/D_0>0\), it follows that \(\eta_0\ge 0\).

If \(\varepsilon_0\ge 1/4\), then \(\eta_0+4\varepsilon_0+4\sqrt{e_0}\ge 1\), so \(w_0\le D_0\le(\eta_0+4\varepsilon_0+4\sqrt{e_0})D_0\).

Now assume \(0\le \varepsilon_0<1/4\). Put \(q=\sqrt{\varepsilon_0e_0}\) and \(y=(D_0/t_0)\sqrt{X_0}\). Then \(q\le \sqrt{e_0}\) because \(\varepsilon_0\le 1\), and
\[
y^2=\frac{D_0^2X_0}{t_0^2}\le \eta_0D_0.
\]
Also \(R_0\le 2t_0\), so the two inequalities involving \(U_0\) give
\[
\frac{t_0w_0}{D_0}-\sqrt{w_0}\sqrt{X_0}
\le R_0(\varepsilon_0+q)\le 2t_0(\varepsilon_0+q).
\]
Since \(D_0\sqrt{X_0}=t_0y\), multiplying by \(D_0\) and dividing by \(t_0>0\) yields
\[
w_0-\sqrt{w_0}\,y\le 2D_0(\varepsilon_0+q).
\]
By AM–GM, \(\sqrt{w_0}\,y\le (w_0+y^2)/2\), hence
\[
w_0-y^2\le 4D_0(\varepsilon_0+q).
\]
Therefore
\[
w_0\le y^2+4D_0\varepsilon_0+4D_0q
\le \eta_0D_0+4D_0\varepsilon_0+4D_0\sqrt{e_0}.
\]
This proves the lemma. \(\square\)

<!-- lean: Formalism.HN.frame_linear_algebra_first -->
**Theorem 2 (Frame linear-algebra estimate).** Let \(I\) be a finite index set. For each \(i\in I\), let \(V_i\) be a finite-dimensional complex inner product space, let \(H\) be a finite-dimensional complex inner product space, let \(B_i:V_i\to H\) be a complex-linear map, let \(c_i>0\), and let \(N_i\subseteq V_i\) be a complex-linear subspace. Let \(B_i^*:H\to V_i\) be the adjoint of \(B_i\). Put
\[
K_i=c_i(B_i^*\circ B_i):V_i\to V_i,
\]
where first \(B_i\) is applied and then \(B_i^*\), and put
\[
Q=\sum_i c_i(B_i\circ B_i^*):H\to H,
\]
where first \(B_i^*\) is applied and then \(B_i\). For a linear endomorphism \(S\), let \(\lVert S\rVert_{\mathrm{HS}}^2=\sum_j\lVert S v_j\rVert^2\) for an orthonormal basis \((v_j)\) of its domain. Let \(e,\eta,\varepsilon\in\mathbb R\). Assume
\[
\sum_i\dim V_i>0,\qquad 0\le e\le \frac14,\qquad 0\le \eta,
\]
\[
\sum_i \lVert K_i-\mathrm{id}_{V_i}\rVert_{\mathrm{HS}}^2
\le e\sum_i\dim V_i,
\]
\[
\operatorname{Re}\operatorname{tr}(Q\circ Q)
\le (1+\eta)\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{\dim H},
\]
where the quotient is interpreted as \(0\) when \(\dim H=0\), and
\[
\sum_i(\dim V_i-\dim N_i)\le \varepsilon\sum_i\dim V_i.
\]
Then
\[
\dim\Big(\sum_i B_i(N_i)\Big)^\perp
\le (\eta+4\varepsilon+4\sqrt e)\dim H.
\]
All dimensions are complex dimensions.

Proof. Let
\[
d=\dim H,\qquad r=\sum_i\dim V_i,\qquad W=\Big(\sum_i B_i(N_i)\Big)^\perp,\qquad m=\dim W.
\]
If \(d=0\), then \(H=0\), hence \(W=0\), and the desired inequality is immediate. Assume \(d>0\).

Write \(a_i=\dim V_i\), \(b_i=\dim N_i\), and \(n_i=a_i-b_i=\dim N_i^\perp\). Since each \(n_i\ge 0\), the deficiency inequality gives
\[
0\le \sum_i n_i\le \varepsilon r.
\]
Because \(r>0\) by hypothesis, this implies \(\varepsilon\ge 0\).

Let \(t=\operatorname{Re}\operatorname{tr}Q\). For each \(i\), choose an orthonormal basis \(v_{i,1},\dots,v_{i,a_i}\) of \(V_i\). The elementary Hilbert–Schmidt trace estimate
\[
\left|\operatorname{tr}S-\dim V\right|
\le \sqrt{\dim V}\,\lVert S-\mathrm{id}_V\rVert_{\mathrm{HS}}
\]
for an endomorphism \(S\) of a finite-dimensional inner product space \(V\), applied to \(K_i\), gives
\[
a_i-\sqrt{a_i}\,\lVert K_i-\mathrm{id}_{V_i}\rVert_{\mathrm{HS}}
\le \operatorname{tr}K_i
= c_i\sum_{j=1}^{a_i}\lVert B_i v_{i,j}\rVert^2.
\]
Summing over \(i\), using \(\operatorname{tr}Q=\sum_i c_i\sum_j\lVert B_i v_{i,j}\rVert^2\), and applying Cauchy–Schwarz to the finite sum yields
\[
\sum_i\sqrt{a_i}\,\lVert K_i-\mathrm{id}_{V_i}\rVert_{\mathrm{HS}}
\le \sqrt r\sqrt{\sum_i\lVert K_i-\mathrm{id}_{V_i}\rVert_{\mathrm{HS}}^2}
\le r\sqrt e.
\]
Hence
\[
r(1-\sqrt e)\le t. \tag{1}
\]

Choose an orthonormal basis \(g_1,\dots,g_m\) of \(W\), and define
\[
u=\sum_{\ell=1}^m \operatorname{Re}\langle g_\ell,Q g_\ell\rangle.
\]
Since \(Q=\sum_i c_i(B_i\circ B_i^*)\),
\[
u=\sum_i c_i\sum_{\ell=1}^m \lVert B_i^*g_\ell\rVert^2.
\]
For each \(i\), the vector \(g_\ell\) is orthogonal to \(B_i(N_i)\), so \(B_i^*g_\ell\in N_i^\perp\). If \(P_i\) denotes the orthogonal projection of \(V_i\) onto \(N_i^\perp\), then the compression inequality
\[
\sum_{\ell=1}^m \lVert B_i^*g_\ell\rVert^2
\le \sum_{j=1}^{n_i}\lVert B_i w_{i,j}\rVert^2
\]
holds for an orthonormal basis \(w_{i,1},\dots,w_{i,n_i}\) of \(N_i^\perp\). Applying the same Hilbert–Schmidt trace estimate to \(K_i\) on this orthonormal family, and multiplying by the positive weight \(c_i\), gives
\[
c_i\sum_{\ell=1}^m \lVert B_i^*g_\ell\rVert^2
\le n_i+\sqrt{n_i}\,\lVert K_i-\mathrm{id}_{V_i}\rVert_{\mathrm{HS}}.
\]
Summing over \(i\) and applying Cauchy–Schwarz to the second term, together with \(\sum_i n_i\le \varepsilon r\), gives
\[
u\le \varepsilon r+r\sqrt{\varepsilon e}. \tag{2}
\]

Now put \(s=t/d\) and \(A=Q-s\,\mathrm{id}_H\). Let \(X=\lVert A\rVert_{\mathrm{HS}}^2\). Since the compression of \(A\) to \(W\) has trace \(\sum_\ell\operatorname{Re}\langle g_\ell,A g_\ell\rangle=u-sm\), the Cauchy–Schwarz and Hilbert–Schmidt estimate for this compression give
\[
\frac{t}{d}m-\sqrt m\sqrt X\le u. \tag{3}
\]
Because \(Q\) is self-adjoint,
\[
X=\lVert Q\rVert_{\mathrm{HS}}^2-2s\,t+d s^2
=\operatorname{Re}\operatorname{tr}(Q\circ Q)-\frac{t^2}{d}.
\]
The trace-square hypothesis therefore yields
\[
0\le X\le \eta\frac{t^2}{d}. \tag{4}
\]
Finally \(0\le m\le d\), because \(W\) is a subspace of \(H\). The hypotheses of Lemma 1 are now satisfied with
\[
D_0=d,\quad R_0=r,\quad w_0=m,\quad e_0=e,\quad
\varepsilon_0=\varepsilon,\quad \eta_0=\eta,\quad t_0=t,\quad X_0=X,\quad U_0=u,
\]
where (1), (2), (3), and (4) supply the required inequalities. Lemma 1 gives
\[
m\le(\eta+4\varepsilon+4\sqrt e)d,
\]
which is precisely
\[
\dim\Big(\sum_i B_i(N_i)\Big)^\perp
\le(\eta+4\varepsilon+4\sqrt e)\dim H.
\]
This completes the proof. \(\square\)
