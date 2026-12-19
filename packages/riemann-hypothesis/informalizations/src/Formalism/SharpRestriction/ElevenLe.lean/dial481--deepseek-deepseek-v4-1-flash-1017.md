---
module: "src/Formalism/SharpRestriction/ElevenLe.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module fixes a large arithmetic-analytic context \(D\) and a size datum \(L\) for it. It introduces five auxiliary real quantities and then a sequence of named numerical size conditions. The only theorem is the split-bound extraction: if the bundled size hypothesis holds, then the split bound is at least \(11\). The proof is immediate projection from the last conjunct of the bundle. The module is otherwise a definitional vocabulary of inequalities; no other implications among these conditions are proved here.

**Context and notation.** All definitions below are made for a fixed context \(D\) and a size datum \(L\). All inequalities are in the real numbers, with natural numbers and rationals coerced to reals where necessary. All logarithms are natural logarithms.

The context supplies integers \(n,k,m,t\) with \(n>0\), and we write
\[
f=2n,\qquad r=k+m-1,\qquad r_S=\frac m2-1,\qquad N_j=k+j(t+1)\quad(j\ge0).
\]
The host part supplies natural numbers \(Q_S,q,d\), a finite set \(H_{\mathrm{TT}}\), a natural number \(L_w\), a natural number \(B_{\mathrm{split}}\), primes \(p_{\mathrm{de}},p'_{\mathrm{de}}\), and natural numbers \(g_0,g_1\). Let \(E_{\mathrm{host}}\) be the number field carried by the host, and set
\[
r_E=|\operatorname{disc}(E_{\mathrm{host}})|^{1/[E_{\mathrm{host}}:\mathbb Q]},\qquad v_E=\frac{r_E}{2}.
\]
There is a finite type \(\mathrm{Tau}\) of parameters \(\tau\). For each \(\tau\), let \(\beta_j(\tau)\) and \(\zeta_j(\tau)\) be the rational components \(b_j\) and \(e_j\) of the parameter \(\tau\). For \(0\le j\le m\) put \(w_j(\tau)=\zeta_{\max(j-1,0)}(\tau)\) (in particular, \(w_j(\tau)=\zeta_{j-1}(\tau)\) for \(1\le j\le m\), and \(w_0(\tau)=\zeta_0(\tau)\)), and for \(j>m\) put \(w_j(\tau)=0\). There is a finite type \(W\) of words \(u\). For each \(u\in W\), let \(T_u\) be the prime \(T\) attached to the column data of \(u\). There is a positive rational \(D_{\mathrm{del}}\).

The scale part of \(L\) consists of reals \(x>1\), \(0<\epsilon<1/52\), and \(J\ge1\). Set
\[
\mathcal L=x^\epsilon,\qquad b=e^{\mathcal L},\qquad X'=e^{x^{\epsilon/3}},\qquad a=xb,
\]
\[
b'=\frac{a}{X'},\qquad \delta_1=x^{-\epsilon/8},\qquad w''_n=\frac{b'}{xn},\qquad e_z=\frac{\epsilon}{J},\qquad X''_n=\frac{a}{w''_n}.
\]
The remaining size parameters carried by \(L\) are real numbers \(\Delta_2, \Lambda_G, \Sigma, \eta, \Gamma, C_t\), a real parameter \(\ell_1\), and an integer-valued function \(b_T : H_{\mathrm{TT}} \to \mathbb Z\). Here \(\ell_1\) is equal to the real part of the logarithmic derivative at \(s=1\) of the Dirichlet \(L\)-function attached to the quadratic Dirichlet character \(\chi_d\) modulo the host prime \(d\):
\[
\ell_1 = \operatorname{Re}\!\left(\frac{L'(1,\chi_d)}{L(1,\chi_d)}\right).
\]
We also write
\[
B_{\mathrm{rank}}=n x^{-\epsilon}.
\]

<!-- lean: Formalism.MainNotions.szTh -->
**Definition 1 (Threshold parameter).** The threshold is
\[
\vartheta=\frac{\epsilon}{100}.
\]

<!-- lean: Formalism.MainNotions.szNst -->
**Definition 2 (Stationary scale).** The stationary scale is
\[
\mathcal N_{\mathrm{st}}=2n\delta_1.
\]

<!-- lean: Formalism.MainNotions.szlA -->
**Definition 3 (A-height).** The A-height is
\[
l_A=\frac{k x^\epsilon}{m\Delta_2}.
\]

<!-- lean: Formalism.MainNotions.szlStar -->
**Definition 4 (Star height).** The star height is
\[
l_*=\frac{m b}{n t^2(N_m+t)\mathcal L^2+k n^2(\Sigma+t+\mathcal L)}.
\]

<!-- lean: Formalism.MainNotions.szCond -->
**Definition 5 (Conditioning quantity).** The conditioning quantity is
\[
C_{\mathrm{cond}}=Q_S q d.
\]

<!-- lean: Formalism.MainNotions.SizeN -->
**Definition 6 (N-size condition).** We say the N-size condition holds if
\[
x^{2+8\epsilon-\vartheta}\le n\le x^{2+8\epsilon+\vartheta}.
\]

<!-- lean: Formalism.MainNotions.SizeM -->
**Definition 7 (M-size condition).** We say the M-size condition holds if
\[
x^{-\vartheta}\sqrt{x\delta_1}\le m\le x^{\vartheta}\sqrt{x\delta_1}.
\]

<!-- lean: Formalism.MainNotions.SizeK -->
**Definition 8 (K-size condition).** We say the K-size condition holds if
\[
x^{9/2+10\epsilon-\vartheta}\le k\le x^{9/2+10\epsilon+\vartheta}.
\]

<!-- lean: Formalism.MainNotions.SizeKRel -->
**Definition 9 (K-relation condition).** We say the K-relation condition holds if all of the following inequalities hold:
\[
\begin{aligned}
& x^\vartheta m^5 f \mathcal L x^\epsilon \le k,\qquad 8\Gamma m^5 f \mathcal L\le k,\\
& k\le \sqrt{x}\,n\,B_{\mathrm{rank}},\qquad \sqrt{k/m}\le B_{\mathrm{rank}},\qquad m^2\mathcal L\le k,\\
& m\sqrt{x}\log x\le k,\qquad x^\vartheta m^6\mathcal L\le k\log k,\\
& x^\vartheta m^3\mathcal L\log r_E\le k(\log k)^2,\\
& \log f\le\sqrt{r_S},\qquad (\log f)^2\le m^2\mathcal L,\\
& x^\vartheta \log(\log b)\le r f\log r,\qquad x^\vartheta\mathcal L\le f\log k,\\
& f\le m^2 n,\qquad f\le r^2.
\end{aligned}
\]

<!-- lean: Formalism.MainNotions.SizeT -->
**Definition 10 (T-size condition).** We say the T-size condition holds if
\[
1\le t\le x^{C_t+\vartheta}.
\]

<!-- lean: Formalism.MainNotions.SizeCond -->
**Definition 11 (Conditioning-size condition).** We say the conditioning-size condition holds if
\[
C_{\mathrm{cond}}^{36}t^{150}\le \sqrt{b}.
\]

<!-- lean: Formalism.MainNotions.SizeQD -->
**Definition 12 (Q-D size condition).** We say the Q-D size condition holds if
\[
\begin{aligned}
& x^{e_z/6}\le \log q,\qquad x^{e_z/5-e_z/100}\le \log q,\qquad \log q\le x^{\epsilon/5+\vartheta},\\
& x^{e_z/5-e_z/100}\le \log d,\qquad \log d\le x^{\epsilon/5+\vartheta},\\
& |\ell_1|\le x^\epsilon,\qquad 1\le r_E\le \frac{Q_S}{2}\sqrt{q d}.
\end{aligned}
\]

<!-- lean: Formalism.MainNotions.SizeTT -->
**Definition 13 (TT-size condition).** We say the TT-size condition holds if
\[
x^{-\vartheta}n\delta_1\le |H_{\mathrm{TT}}|\le \mathcal N_{\mathrm{st}}.
\]

<!-- lean: Formalism.MainNotions.SizeLa -->
**Definition 14 (La-size condition).** We say the La-size condition holds if
\[
x^\epsilon\le \Lambda_G\le x^{\epsilon+\vartheta}.
\]

<!-- lean: Formalism.MainNotions.SizeRho -->
**Definition 15 (Rho-size condition).** We say the Rho-size condition holds if
\[
\frac{4\mathcal N_{\mathrm{st}}x^\epsilon\Lambda_G}{k}+
\frac{x^\vartheta\log x\,\Lambda_G}{k}\le x^{-2}.
\]

<!-- lean: Formalism.MainNotions.SizeBot -->
**Definition 16 (Bottom-size condition).** We say the bottom-size condition holds if for every \(\alpha\in H_{\mathrm{TT}}\),
\[
b_T(\alpha)\le b'+\frac{\mathcal N_{\mathrm{st}}x^\epsilon\Lambda_G b'}{k}.
\]

<!-- lean: Formalism.MainNotions.SizeDe2 -->
**Definition 17 (De2-size condition).** We say the De2-size condition holds if
\[
x^{-\epsilon}\le \Delta_2.
\]

<!-- lean: Formalism.MainNotions.SizeLw -->
**Definition 18 (Lw-size condition).** We say the Lw-size condition holds if
\[
L_w\le (\log x)^2.
\]

<!-- lean: Formalism.MainNotions.SizeEta -->
**Definition 19 (Eta-size condition).** We say the Eta-size condition holds if
\[
\begin{aligned}
& t\le \eta,\qquad \eta\le \frac{b}{t^3 f k^3},\qquad \log\eta\le x^{\epsilon/4},\\
& t\eta\le \frac{w''_n}{x},\qquad m(t+1)\eta\le w''_n,\qquad m(\Sigma+\eta)\le w''_n\mathcal L,\\
& N_m\eta\le \Delta_2 m w''_n,\qquad \eta^2 r\mathcal L\le \Delta_2 m (w''_n)^2,\\
& r(b'+\Sigma)\log x\,l_A\le \Delta_2 m b.
\end{aligned}
\]

<!-- lean: Formalism.MainNotions.SizeNodes -->
**Definition 20 (Nodes-size condition).** We say the Nodes-size condition holds if
\[
\begin{aligned}
& \frac{12b}{l_*}+2t+8\le \frac{\eta}{m},\qquad k t\mathcal L\le \frac{\eta}{m},\\
& x^\vartheta r^{19}f^5\mathcal L\le \frac{\eta}{m},\qquad 4N_m^3+2t+6\le \frac{\eta}{m},\\
& x^\vartheta k m^{9/2}\le \frac{\eta}{m},\qquad 2(r+mt)^3+t+3\le \frac{\eta}{m},\\
& N_m m^{10}\le \frac{\eta}{m}.
\end{aligned}
\]

<!-- lean: Formalism.MainNotions.SizeLstar -->
**Definition 21 (Lstar-size condition).** We say the Lstar-size condition holds if
\[
b'+\Sigma+\eta+\frac{b}{l_*}<l_*,\qquad
2\eta+t+\frac{8b}{l_*}+7<l_*.
\]

<!-- lean: Formalism.MainNotions.SizeDel -->
**Definition 22 (Del-size condition).** We say the Del-size condition holds if
\[
\begin{aligned}
& N_m m^{10}\le D_{\mathrm{del}},\qquad x^\vartheta m N_m\le D_{\mathrm{del}},\qquad \log D_{\mathrm{del}}\le \frac{x^{\epsilon/4}}2,\\
& k\Sigma\le w''_n,\qquad x^\vartheta m k D_{\mathrm{del}}\le w''_n,\\
& 4\Sigma\le \frac{\Lambda_G b'}{k},\qquad 4x^\vartheta k^2D_{\mathrm{del}}\le \Lambda_G b',\\
& x^\vartheta m\log v_E\le k.
\end{aligned}
\]

<!-- lean: Formalism.MainNotions.SizeW -->
**Definition 23 (W-size condition).** We say the W-size condition holds if
\[
\sqrt{b}\le w''_n.
\]

<!-- lean: Formalism.MainNotions.SizeBm -->
**Definition 24 (Bm-size condition).** We say the Bm-size condition holds if for every \(\tau\in\mathrm{Tau}\),
\[
\beta_{m-1}(\tau)\le 2\beta_0(\tau).
\]

<!-- lean: Formalism.MainNotions.SizeXpp -->
**Definition 25 (Xpp-size condition).** We say the Xpp-size condition holds if for all \(\tau,\tau'\in\mathrm{Tau}\) and all integers \(j,j'\) with \(1\le j,j'\le m\),
\[
w_j(\tau)\le X''_n\, w_{j'}(\tau').
\]

<!-- lean: Formalism.MainNotions.SizeG -->
**Definition 26 (G-size condition).** We say the G-size condition holds if for all \(i,j\in\{0,1\}\),
\[
(k b)^8\le g_i,\qquad g_i\le 2g_j,\qquad \log g_i\le x^\vartheta\mathcal L.
\]

<!-- lean: Formalism.MainNotions.SizeTu -->
**Definition 27 (Word-T condition).** We say the word-T condition holds if for every word \(u\in W\),
\[
\log T_u\le x^\vartheta m\mathcal L.
\]

<!-- lean: Formalism.MainNotions.SizePde -->
**Definition 28 (Pde-size condition).** We say the Pde-size condition holds if
\[
\log p_{\mathrm{de}}\le \mathcal L,\qquad \log p'_{\mathrm{de}}\le \mathcal L.
\]

<!-- lean: Formalism.MainNotions.SizeWords -->
**Definition 29 (Words-size condition).** We say the Words-size condition holds if
\[
|W|\le 2^{k-3}.
\]

<!-- lean: Formalism.MainNotions.SizesAt -->
**Definition 30 (Bundled size hypothesis).** The bundled size hypothesis is the conjunction of the N-size, M-size, K-size, K-relation, T-size, conditioning-size, Q-D, TT, La, Rho, bottom, De2, Lw, Eta, Nodes, Lstar, Del, W, Bm, Xpp, G, Pde, and Words conditions, together with the inequality
\[
11\le B_{\mathrm{split}}.
\]

<!-- lean: Formalism.MainNotions.SizesAt.eleven_le -->
**Theorem 1 (Split-bound extraction).** If the bundled size hypothesis holds, then
\[
11\le B_{\mathrm{split}}.
\]
Indeed, the bundled size hypothesis is by definition the conjunction whose last conjunct is exactly \(11\le B_{\mathrm{split}}\); the conclusion is obtained by projecting to that conjunct. No other conjunct is used.
