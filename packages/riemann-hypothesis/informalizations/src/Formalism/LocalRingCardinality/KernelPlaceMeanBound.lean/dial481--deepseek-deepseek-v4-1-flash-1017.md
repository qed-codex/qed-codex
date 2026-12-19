---
module: "src/Formalism/LocalRingCardinality/KernelPlaceMeanBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is definition-only: it introduces five real-valued quantities and proves no propositions or theorems. The central object is an “explicit residual” assembled from a logarithmic hook, a prime logarithmic scale, an aggregated log-hook expression, a kernel-place mean bound, and an average over complex embeddings. These definitions are designed to package estimates for kernel-place means.

Throughout, let \(D\) be an ambient arithmetic datum. Write \(R\) for its rank package, \(\mathcal H\) for its host package, and \(\mathcal W\) for its row package. The rank package supplies natural numbers \(k,m,t,n_R\), with \(n_R\) the order of the frame, and we write
\[
f_R=2n_R,\qquad r_R=k+m-1,\qquad n_V=r_R+t,\qquad N_R(j)=k+j(t+1).
\]
The host package supplies a number field \(E_{\mathcal H}\), a real number
\[
\operatorname{rd}_{\mathcal H}=|\operatorname{disc}(E_{\mathcal H})|^{1/[E_{\mathcal H}:\mathbb Q]},
\]
and primes \(g_0,g_1\). The row package supplies a number field \(\mathcal K\), a finite set \(\mathcal T\), and a finite set \(\mathcal U\) of words. For each \(\rho\in\mathcal T\), the ambient data give rational coordinates
\[
u_i^\rho\ (0\le i<k),\qquad v_i^\rho\ (0\le i<k-1),\qquad b_q^\rho,\ e_q^\rho\ (0\le q<m).
\]
Each word \(w\in\mathcal U\) also carries a prime number \(\mathfrak p_w\) and word-dependent rational coordinates \(u_i^{w,\rho}\) (\(0\le i<k\)) and \(e_q^{w,\rho}\) (\(0\le q<m\)).

Let \(L\) be a size datum for \(D\), with underlying scale package \(S\) having real parameters \(x_S>1\) and \(0<\varepsilon_S<1/52\). We set
\[
b_S=\exp(x_S^{\varepsilon_S}),\qquad \ell_S=x_S^{\varepsilon_S},\qquad a_S=x_Sb_S,
\]
\[
X'_S=\exp(x_S^{\varepsilon_S/3}),\qquad b'_S=\frac{a_S}{X'_S}.
\]
We also write
\[
\Lambda_L=\log(a_S\operatorname{rd}_{\mathcal H}),\qquad
\Omega_L=\gamma+\log\!\left(\frac{\pi}{v_{\mathcal H}}\right)-c_L,
\]
where \(v_{\mathcal H}=\operatorname{rd}_{\mathcal H}/2\), \(\gamma\) is the Euler–Mascheroni constant, and \(c_L\) is the real number recorded in \(L\) as the logarithmic derivative at one. Let \(\operatorname{TT}_{\mathcal H}\) be the finite set of indices in the host package, and let \(a_T\) be the integer-valued function on \(\operatorname{TT}_{\mathcal H}\) recorded in \(L\). Also let \(\eta_L\) and \(\Sigma_L\) denote the real parameters recorded in \(L\) as the thin-window width and the cloud separation scale.

For \(j\in\mathbb N\), define the shifted rational coordinate \(\tilde e_j^\rho\in\mathbb Q\) by
\[
\tilde e_j^\rho=
\begin{cases}
e_{j-1}^\rho,& 1\le j\le m,\\
0,& \text{otherwise}.
\end{cases}
\]
Define \(s_i^\rho\in\mathbb Q\) for \(i\in\mathbb N\) by
\[
s_i^\rho=
\begin{cases}
v_i^\rho,& 0\le i<k-1,\\
-b_{i-(k-1)}^\rho,& k-1\le i<k-1+m,\\
0,& \text{otherwise}.
\end{cases}
\]
Then set
\[
a^+_{D,j,\rho,i}
=
s_i^\rho+\tilde e_j^\rho
-\frac{(n_V-1)-2i}{2}
-\frac{(k+j-1)-(m-j)}{2}.
\]
All arithmetic in this formula is rational arithmetic, and the resulting rational number is then viewed as a real number.

For the kernel-place construction, define \(p_{D,w,\rho,i}\in\mathbb Q\) for \(i\in\mathbb N\) by
\[
p_{D,w,\rho,i}=
\begin{cases}
u_i^{w,\rho},& i<k,\\[2mm]
-e_q^{w,\rho}+\dfrac{t+2-2(r+1)}{2},&
i\ge k,\ q=\left\lfloor\dfrac{i-k}{t+1}\right\rfloor<m,\ r=(i-k)\bmod(t+1),\\[2mm]
0,& \text{otherwise}.
\end{cases}
\]
Define
\[
\nu_{D,w,j,\rho,i}
=
p_{D,w,\rho,i}+\tilde e_j^\rho
-\frac{N_R(j-1)+N_R(j)-1-2i}{2},
\]
and let \(\phi(y)=y\log y-y\). The kernel-place term is
\[
K_{D,L,w,j,\rho}
=
\sum_{i=0}^{N_R(j-1)-1}\phi(\nu_{D,w,j,\rho,i})
-\left(\sum_{i=0}^{N_R(j-1)-1}\nu_{D,w,j,\rho,i}\right)\Omega_L.
\]
This is the quantity used in the fourth definition below.

<!-- lean: Formalism.BasicNotions.DV.logHook -->
**Definition 1 (Logarithmic hook).** For \(n\in\mathbb N\) and a real sequence \(\xi=(\xi_i)_{i\ge0}\), define
\[
\operatorname{Hook}_n(\xi)
=
\sum_{i=0}^{n-1}\log\Gamma(\xi_i+n-i)
-
\sum_{i=0}^{n-1}\sum_{l=i+1}^{n-1}\log(\xi_i-\xi_l+l-i).
\]
Here \(\Gamma\) is the Gamma function and all logarithms are natural real logarithms.

<!-- lean: Formalism.BasicNotions.DV.Lprime -->
**Definition 2 (Prime logarithmic scale).** For the ambient datum \(D\) and size datum \(L\), define
\[
L'_{D,L}
=
\log\!\left(b_S\,\operatorname{rd}_{\mathcal H}\,(g_0g_1)\,n_V\right).
\]

<!-- lean: Formalism.BasicNotions.DV.L6lo -->
**Definition 3 (Aggregated logarithmic hook expression).** For a real number \(C\), a natural number \(j\), and the sequence \(i\mapsto a^+_{D,j,\rho,i}\), define
\[
L^{6\mathrm{lo}}_{D,L,C,j}
=
\sum_{\rho\in\mathcal T}
\operatorname{Hook}_{k+j-1}\!\left(a^+_{D,j,\rho,\bullet}\right)
-
C\,f_R\,n_V^2\,L'_{D,L}.
\]

<!-- lean: Formalism.BasicNotions.DV.kernelPlaceMeanBound -->
**Definition 4 (Kernel-place mean bound).** For a real number \(C\), a word \(w\in\mathcal U\), and a natural number \(j\), define
\[
M_{D,L,C,w,j}
=
\sum_{\rho\in\mathcal T}K_{D,L,w,j,\rho}
+
C\,f_R\,N_R(m)^2\,\Lambda_L
+
C\,f_R\,m^3\,N_R(m)^2\,\ell_S.
\]

<!-- lean: Formalism.BasicNotions.DV.hExpl6 -->
**Definition 5 (Explicit residual).** Let \(X\) be a divisor datum for \(D\), and let \(\kappa_X\) be its positive real-valued conjugation-invariant function on complex embeddings of \(\mathcal K\). For a real number \(C\) and a word \(w\in\mathcal U\), define
\[
\operatorname{SZ}_{D,L,C,w}
=
-\sum_{\alpha\in\operatorname{TT}_{\mathcal H}} a_T(\alpha)\log \mathfrak p_w
+
C\left(
(\#\operatorname{TT}_{\mathcal H})\,b'_S\,N_R(m)
+
f_R(m\eta_L+\Sigma_L)N_R(m)
+
f_RN_R(m)^2
\right)\Lambda_L.
\]
Then define
\[
\mathsf{Expl}_{D,L,X,C,w}
=
\operatorname{SZ}_{D,L,C,w}
+
\sum_{j=1}^{m}M_{D,L,C,w,j}
-
\sum_{j=1}^{m}L^{6\mathrm{lo}}_{D,L,C,j}
-
\frac{1}{[\mathcal K:\mathbb Q]}
\sum_{\sigma:\mathcal K\hookrightarrow\mathbb C}\log \kappa_X(\sigma),
\]
where the final sum runs over all complex embeddings \(\sigma\) of \(\mathcal K\).
