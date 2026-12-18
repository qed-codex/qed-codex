---
module: "src/Formalism/GL3MeanSquares/GenusMassVolumeResults.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module packages forty-four previously established results from the Hermitian-lattice genus–mass–volume program into a single simultaneous conjunction theorem.

## Shared Notation and Helper Definitions

Throughout, we use the following explicit definitions:

- For \(M\in\mathbb N\), the real zeta value is \(\zeta_{\mathbb R}(M)=\sum_{n=0}^\infty \frac{1}{(n+1)^M}\).
- For a number field \(K\) with ring of integers \(\mathcal O_K\) and a star involution \(\star:K\to K\), let \(f_{\deg}(K)\) be the number of infinite places of \(K\). Say that \(K\) satisfies the *unramified CM condition* if \(K\) is totally complex, \(\varphi(\star a)=\overline{\varphi(a)}\) for every complex embedding \(\varphi:K\to\mathbb C\) and \(a\in K\), and for every maximal ideal \(P\subset\mathcal O_K\) there exist \(\theta,t\in\mathcal O_K\) such that \(t=\star\theta\) in \(K\) and \(\theta-t\notin P\). For a maximal ideal \(P\subset\mathcal O_K\) with conjugate ideal \(\overline P\) and absolute norm \(N(P)=|\mathcal O_K/P|\), define the local Euler factor
  \[
  E_{K,M}(P)=
  \begin{cases}
  \bigl(1-(-1)^M (\sqrt{N(P)})^{-M}\bigr)^{-1}, & \overline P=P,\\
  \bigl(1-N(P)^{-M}\bigr)^{-1/2}, & \overline P\neq P,
  \end{cases}
  \]
  and the global Euler product \(L_\eta(K,M)=\prod_{P} E_{K,M}(P)\) over all maximal ideals \(P\subset\mathcal O_K\).
- For \(k,i\in\mathbb N\), define the Boolean sign \(\operatorname{plusSign}(k,i)=\mathrm{true}\) if \(i<k-1\) or \((i-(k-1))\) is even, and \(\mathrm{false}\) otherwise. For \(v,b:\mathbb N\to\mathbb R\), define \(\operatorname{rowPar}(k,v,b)(i)=v(i)\) if \(i<k-1\) and \(-b(i-(k-1))\) otherwise.
- For \(x:\mathbb N\to\mathbb R\) and \(N\in\mathbb N\), define the Vandermonde product and normalized dimension
  \[
  \operatorname{vand}_N(x)=\prod_{0\le i<j<N}(x_i-x_j),\qquad
  \operatorname{dimV}_N(x)=\frac{\operatorname{vand}_N(x)}{\prod_{i=0}^{N-1} i!}.
  \]

<!-- lean: Formalism.HermitianLattices.Final.genus_mass_volume_results -->
**Theorem 1 (Simultaneous genus–mass–volume package).** The following forty-four assertions hold simultaneously.

1. *(Hecke spectral gap.)* For \(q\in\mathbb R\) and \(M\in\mathbb N\) with \(q\ge 2\) and \(M\ge 3\), one has \(q^2+q < q^M+q-1+q^{2-M}\); and for any \(S\ge 0\), if \((q^M+q-1+q^{2-M})S\le (q^2+q)S\), then \(S=0\).

2. *(Sharp Hecke gap at \(M=2\).)* For \(q>0\), \(q^2+q-1+q^{2-2}=q^2+q\).

3. *(Hecke operator terms.)* For every prime \(p\), \(|\mathbb Z/p^2\mathbb Z|+|(\mathbb Z/p\mathbb Z)^\times|+1=p^2+p\), and the set of pairs \((v_1,v_2)\in(\mathbb Z/p^2\mathbb Z)^2\) with \(v_1\) or \(v_2\) a unit has cardinality \((p^2+p)|(\mathbb Z/p^2\mathbb Z)^\times|\).

4. *(Height integral.)* For \(M,f\in\mathbb N\) and \(c,R\in\mathbb R\) with \(M\ge 3\), \(c>0\), \(R>0\),
   \[
   \int_0^{c R^{2f}} \frac{R^{2f}}{t}\cdot\frac{t^{M-1}}{t}\,dt = \frac{c^{M-2}}{M-2}\,R^{2f(M-1)}.
   \]

5. *(Real Gaussian integral.)* For \(M\in\mathbb N\), \(\tau\in\mathbb C\) with \(\operatorname{Im}(\tau)>0\), and \(b\in\mathbb R\),
   \[
   2^M \int_{\mathbb R^{2M}} \exp\bigl(\pi i\tau\|x\|^2 + 2\pi i b\|x\|^2\bigr)\,dx = \left(\frac{2i}{\tau+2b}\right)^M.
   \]

6. *(Real place decay.)* For \(M\in\mathbb N\) and \(b\in\mathbb R\), \(\left|\left(\frac{2i}{2i+2b}\right)^M\right|\le (\max(1,|b|))^{-M}\).

7. *(Euclidean ball volume.)* For \(n\in\mathbb N\) and \(t\ge 0\), \(\operatorname{vol}\{x\in\mathbb R^{2n}:\|x\|^2\le t\}=\pi^n t^n / n!\).

8. *(Self-dual measure.)* For \(M\in\mathbb N\) and any Schwartz function \(\varphi:\mathbb R^{2M}\to\mathbb C\), defining \((F g)(\xi)=2^M\int_{\mathbb R^{2M}} e^{-2\pi i (2\langle x,\xi\rangle)}g(x)\,dx\), one has \((F(F\varphi))(x)=\varphi(-x)\) for all \(x\in\mathbb R^{2M}\).

9. *(Sphere surface volume derivative.)* For \(M\ge 1\), the function \(t\mapsto 2^M \operatorname{vol}\{x\in\mathbb R^{2M}:\|x\|^2\le t\}\) has derivative \((2\pi)^M/(M-1)!\) at \(t=1\).

10. *(Split prime density.)* For a finite field \(F\), \(M\ge 1\), and \(\beta\in F\setminus\{0\}\),
    \[
    \frac{\bigl|\{(u,v)\in F^M\times F^M : \sum_{i=1}^M u_i v_i=\beta\}\bigr|}{|F|^{2M-1}} = 1 - |F|^{-M}.
    \]

11. *(Inert prime density.)* For a finite field \(L\) of cardinality \(q^2\), \(M\ge 1\), and \(\beta\in L\setminus\{0\}\) with \(\beta^q=\beta\),
    \[
    \frac{\bigl|\{x\in L^M : \sum_{i=1}^M x_i^{q+1}=\beta\}\bigr|}{q^{2M-1}} = 1 - (-1)^M q^{-M}.
    \]

12. *(Global arithmetic identity.)* For \(f,M\in\mathbb N\) with \(M\ge 1\) and \(v,L_v>0\), setting \(d_F=(2v)^f\) and \(c_M=(2\pi)^M/(M-1)!\),
    \[
    \left(\frac{c_M^f\, d_F^{\frac12 - M}}{L_v}\right)^{-1} = \frac{\bigl((M-1)!(v/\pi)^M\bigr)^f}{\sqrt{d_F}}\,L_v.
    \]

13. *(Finite-place \(L\)-value bound.)* For \(f,M\in\mathbb N\) with \(M\ge 2\), a finite set \(\iota\), maps \(\mathrm{pr}:\iota\to\mathbb N\), \(N_v:\iota\to\mathbb R\), \(s:\iota\to\{\pm 1\}\) such that each \(\mathrm{pr}(v)\) is prime, \(\mathrm{pr}(v)\le N_v(v)\), and at most \(f\) elements of \(\iota\) map to any prime \(p\),
    \[
    \left|\log\prod_{v\in\iota}\bigl(1-s(v)N_v(v)^{-M}\bigr)^{-1}\right|\le f\log\zeta_{\mathbb R}(M).
    \]

14. *(Global Euler product bound.)* For every number field \(K\) with a star involution satisfying the unramified CM condition and every \(M\ge 3\), the product \(\prod_P E_{K,M}(P)\) over maximal ideals converges, \(L_\eta(K,M)>0\), and \(|\log L_\eta(K,M)|\le f_{\deg}(K)\log\zeta_{\mathbb R}(M)\).

15. *(Weighted sum equals quadratic form.)* For \(N\in\mathbb N\), \(\lambda:\{0,\dots,N-1\}\to\mathbb R\), \(\sigma:\{0,\dots,N-1\}\to\{\mathrm{true},\mathrm{false}\}\), and \(X\in M_N(\mathbb C)\) with \(X_{ab}=0\) whenever \(\sigma(a)=\sigma(b)\), letting \(P_i\) be the diagonal projection onto indices \(<i\) and \(V(i)=\sum_{a,b}|((I-P_i)XP_i)_{ab}|^2\),
    \[
    \sum_{i=0}^{N-2}(\lambda_i-\lambda_{i+1}+1)V(i+1) = \sum_{\substack{0\le b<a<N\\ \sigma(a)\neq\sigma(b)}}(\lambda_b-\lambda_a+a-b)|X_{ab}|^2.
    \]

16. *(Rank bound.)* Under the same off-block hypothesis on \(X\) and \(\sigma\), \(\operatorname{rank}(X)\le 2\min\bigl(|\{a:\sigma(a)=\mathrm{true}\}|,|\{a:\sigma(a)=\mathrm{false}\}|\bigr)\).

17. *(Opposite-sign \(\rho\)-difference.)* For \(N\in\mathbb N\) and \(\sigma:\{0,\dots,N-1\}\to\{\mathrm{true},\mathrm{false}\}\), defining \(\rho_N(a)=\frac12\bigl(|\{c>a:\sigma(c)\neq\sigma(a)\}|-|\{c<a:\sigma(c)\neq\sigma(a)\}|\bigr)\), whenever \(a<b\) and \(\sigma(a)=\sigma(b)\) one has \(\rho_N(a)-\rho_N(b)=|\{e:a<e<b,\ \sigma(e)\neq\sigma(a)\}|\).

18. *(Cumulant lower bound.)* For a finite probability distribution \(P_j\ge 0\) (\(\sum_j P_j=1\)), real \(y_j\) with \(\sum_j P_j y_j=0\) and \(|y_j|\le\varepsilon\in[0,1]\),
    \[
    \frac{1-\varepsilon}{2}\sum_j P_j y_j^2 \le \log\left(\sum_j P_j e^{y_j}\right).
    \]

19. *(Log-moment convexity.)* For \(P_j\ge 0\) with \(\sum_j P_j=1\) and \(y_j\in\mathbb R\), \(t\mapsto\log(\sum_j P_j e^{t y_j})\) is convex on \(\mathbb R\), and for \(0<t_0\le t\), \(\frac{t}{t_0}\log(\sum_j P_j e^{t_0 y_j})\le\log(\sum_j P_j e^{t y_j})\).

20. *(Complex Gaussian integral.)* For a finite set \(\iota\) and \(w:\iota\to(0,\infty)\), \(\int_{\mathbb C^\iota}\exp(-\sum_j w_j |z_j|^2)\,dz=\prod_j (\pi/w_j)\).

21. *(Gaussian ray integral.)* For \(n\ge 1\) and \(t_0,Q>0\), \(\int_0^\infty t^{n-1}e^{-(t/t_0)^2 Q}\,dt = t_0^n\Gamma(n/2)/(2Q^{n/2})\).

22. *(Exponential tail integral.)* For \(n\ge 1\) and \(\alpha\ge n\), \(\int_1^\infty s^{n-1}e^{-\alpha s}\,ds \le e^{-\alpha}\).

23. *(Negligible tail.)* There exists \(C\in\mathbb R\) such that for all \(n\ge 2\) and \(Q\ge C n\log n\), \(e^{-Q/2}\le e^{-n}\Gamma(n/2)/(2Q^{n/2})\).

24. *(Threshold constant for rescaled \(\varepsilon\).)* For all \(C_1>0\) and \(C_2\ge 1\), there exists \(C\in\mathbb R\) such that for all \(p,q\ge 1\), \(\varepsilon_0\in(0,1/2)\), and \(h_0\ge C\min(p,q)(pq)^3(p+q)\log(p+q)/\varepsilon_0^2\), setting \(\varepsilon=\varepsilon_0/(C_2 pq)\), one has \(C_1(2pq)\log(2pq)\le h_0\varepsilon^2/(4\min(p,q))\) and \(C_1(p+q)\le \varepsilon h_0/2\).

25. *(Grassmannian volume.)* For all \(p,q\in\mathbb N\),
    \[
    \frac{\prod_{i=0}^{p+q-1} 2\pi^{i+1}/i!}{\bigl(\prod_{i=0}^{p-1} 2\pi^{i+1}/i!\bigr)\bigl(\prod_{i=0}^{q-1} 2\pi^{i+1}/i!\bigr)}
    = \frac{\pi^{pq}\bigl(\prod_{i=0}^{p-1} i!\bigr)\bigl(\prod_{i=0}^{q-1} i!\bigr)}{\prod_{i=0}^{p+q-1} i!}
    \le \pi^{pq}.
    \]

26. *(Joint lower bound.)* For \(N\in\mathbb N\), strictly decreasing \(\lambda:\{0,\dots,N-1\}\to\mathbb R\), \(\sigma:\{0,\dots,N-1\}\to\{\mathrm{true},\mathrm{false}\}\) with \(p=|\{a:\sigma(a)=\mathrm{true}\}|\), \(q=|\{a:\sigma(a)=\mathrm{false}\}|\), and \(n_{ab}=|\{e:a<e<b,\ \sigma(e)\neq\sigma(a)\}|\), and positive reals \(d,d_\tau,c,\varepsilon_0,Z\) with \(\varepsilon_0<1\), \(Z\le(1-\varepsilon_0)^{-1}\), \(1/c=\pi^{pq}(\prod_{i<p}i!\prod_{i<q}i!)/\prod_{i<N}i!\), \(d_\tau=(\prod_{a<b,\sigma(a)=\sigma(b)}(\lambda_a-\lambda_b+n_{ab}))/(\prod_{i<p}i!\prod_{i<q}i!)\), and \(1/d\le (c/d_\tau)\bigl(\prod_{a<b,\sigma(a)\neq\sigma(b)}\frac{\pi}{\lambda_a-\lambda_b+b-a}\bigr)Z\), one has
    \[
    (1-\varepsilon_0)\frac{\prod_{a<b}(\lambda_a-\lambda_b)}{\prod_{i=0}^{N-1} i!}\le d.
    \]

27. *(Degree upper bound from signature.)* For \(p,q,N\in\mathbb N\) with \(N\ge 1\) and positive reals \(d,d_\tau,c,c_0,\lambda_{\mathrm{abs}}\), if \(1/c\le\pi^{pq}\) and \(c\bigl(\pi^{pq}(c_0/(2N\lambda_{\mathrm{abs}}))^{pq}/(pq)!\bigr)(d_\tau/4)\le d_\tau^2/d\), then \(d\le 4 d_\tau (2 p q N\lambda_{\mathrm{abs}}/c_0)^{pq}\).

28. *(Local column index.)* For a finite field \(F\) with \(g=|F|\ge 3\) and \(k,m\in\mathbb N\) with \(m\ge 2\) even, setting \(r=k+m-1\), \(r_S=m/2-1\), and \(d_N=(r^2-(k+1)^2-2r_S)/2\), there exist \(\theta_1,\theta_2\in[1/2,1]\) such that \(|\mathrm{GL}_k(F)|/g^{k(k-1)/2}=g^{k(k+1)/2}\theta_1\) and \(|\mathrm{GL}_r(F)|/(g^{d_N}g^{k(k-1)/2})=g^{(r^2+3k+1+2r_S)/2}\theta_2\).

29. *(Index ratio comparison.)* For \(f,k,m\in\mathbb N\) with \(m\ge 2\) even, \(g_1,g_2\ge 1\), \(\theta,\theta':\{0,1\}\times\mathbb N\to[1/2,1]\), \(r=k+m-1\), \(r_S=m/2-1\), \(I_\pi=\prod_{i\in\{0,1\}}\prod_{\rho<f} g_i^{k(k+1)/2}\theta(i,\rho)\), and \(I_\sigma=\prod_{i\in\{0,1\}}\prod_{\rho<f} g_i^{(r^2+3k+1+2r_S)/2}\theta'(i,\rho)\), one has
    \[
    2^{-2f}(g_1 g_2)^{f m(2k+m-1)/2}\le \frac{I_\sigma}{I_\pi}\le 2^{2f}(g_1 g_2)^{f m(2k+m-1)/2}.
    \]

30. *(Exact orbit-rank count.)* For a finite index set \(\iota\), finite groups \(\Gamma_i\) acting freely on a finite set \(Y\) (trivial stabilizers), \(\sum_{i\in\iota} |Y/\Gamma_i| = \bigl(\sum_{i\in\iota} |\Gamma_i|^{-1}\bigr)|Y|\).

31. *(Least noncompact gap.)* For \(k\ge 1\), \(m\in\mathbb N\), \(h_0\ge 0\), and \(v,b:\mathbb N\to\mathbb R\) with \(v(i)\ge 0\) for \(i<k-1\), \(b(0)>0\), and \(b(j+1)-b(j)\ge h_0\) for \(j+1<m\), whenever \(i<j<k-1+m\) and \(\operatorname{plusSign}(k,i)\neq\operatorname{plusSign}(k,j)\), one has \(\operatorname{rowPar}(k,v,b)(i)-\operatorname{rowPar}(k,v,b)(j)\ge h_0\).

32. *(Eventual rank-threshold inequality.)* For \(\varepsilon>0\) and \(C,C_0\ge 0\), there exists \(x_0\in\mathbb R\) such that for all \(x\ge x_0\) and \(f,m,k\in\mathbb N\) with \(m\ge 2\) even, \(m\le f\), \(m\le k\le x^{C_0}\), setting \(L=x^\varepsilon\), \(r=k+m-1\), \(p=k+m/2-1\), \(q=m/2\), one has \(e^{-r}\le 1/3\), \(p+q=r\), \(\min(p,q)=q\), and \(C q(pq)^3 r\log r / (1/3)^2\le (rfL)^4\).

33. *(Rank-power fourth-power bound.)* For \(f,m,k\in\mathbb N\) and \(L\ge 1\) with \(2\le m\le f\) and \(k\ge 2\), \(120(k+m-1)(m/2)^{3/2}\le ((k+m-1)fL)^4\).

34. *(Dimension–mass joint bound.)* For \(f\in\mathbb N\), \(m_r,I_\sigma>0\), \(d_\sigma,\operatorname{dim}_V:\mathbb N\to\mathbb R\) with \(\operatorname{dim}_V(\rho)\ge 0\) and \((2/3)\operatorname{dim}_V(\rho)\le d_\sigma(\rho)\) for \(\rho<f\), and \(D^*=\operatorname{vol}_Y I_\sigma\prod_{\rho<f}d_\sigma(\rho)\) with \(\operatorname{vol}_Y=m_r\), one has \((2/3)^f m_r I_\sigma\prod_{\rho<f}\operatorname{dim}_V(\rho)\le D^*\).

35. *(Volume parameter bounds.)* For \(e,q,d\in\mathbb N\) with \(e\ge 2\), \(q\ge 3\), \(d\ge 7\), setting \(n=2^e\), \(r_d=2^{e+1-2^{-e}}\sqrt{qd}\), and \(v=r_d/2\), one has \(\pi\le v\) and \(\log v\le \log(2n)+\frac12\log(qd)\).

36. *(Logarithmic volume bound.)* For \(\varepsilon>0\) and \(C_0,A\ge 0\), there exists \(x_0\in\mathbb R\) such that for all \(x\ge x_0\) and \(n,q,d\ge 1\) with \(n\le x^{C_0}\), \(\log q\le A x^{\varepsilon/5}\), and \(\log d\le A x^{\varepsilon/5}(\log x)^2\), one has \(\log(2n)+\frac12\log(qd)\le x^\varepsilon\).

37. *(Bracket coefficients.)* For \(k,m\ge 1\), \(\frac1k\sum_{M=k+1}^{k+m-1} M = (m-1)+\frac{m(m-1)}{2k}\) and \(\frac{m(2k+m-1)}{2k}=m+\frac{m(m-1)}{2k}\).

38. *(Logarithmic mass formula.)* For \(f,m,k\ge 1\), \(v_E,m_k>0\), \(L_{\mathrm{val}}:\mathbb N\to\mathbb R\) positive on \([k+1,k+m-1]\), if \(m_r=m_k\prod_{M=k+1}^{k+m-1}\frac{((M-1)!(v_E/\pi)^M)^f}{\sqrt{(2v_E)^f}}L_{\mathrm{val}}(M)\), then
    \[
    \frac{1}{fk}\log\frac{m_r}{m_k}
    = \left(m-1+\frac{m(m-1)}{2k}\right)\log\frac{v_E}{\pi}
    + \frac1k\sum_{M=k+1}^{k+m-1}\log((M-1)!)
    - \frac{m-1}{2k}\log(2v_E)
    + \frac{1}{fk}\sum_{M=k+1}^{k+m-1}\log L_{\mathrm{val}}(M).
    \]

39. *(Bracket-sum bound.)* For \(k,m\ge 1\), \(v_E\ge\pi\), \(\log v_E\le L\), \(G\ge 1\), and \(b,w:\mathbb N\to\mathbb R\) with \(1\le b_0\), \(b_j<w_j\) for \(j<m\), \(w_j<b_{j+1}\) for \(j+1<m\), and \(w_{m-1}\le 2e^L\), one has \(m\log(v_E/\pi)-L\le (m-1+\frac{m(m-1)}{2k})\log(v_E/\pi)\), \(m\log G\le (m+\frac{m(m-1)}{2k})\log G\), and \(\sum_{j<m}\log w_j - (L+\log 2) - \frac{m}{k}(L+\log 2)\le \frac{k-1}{k}\sum_{j<m}\log b_j\).

40. *(Initial-sum identity.)* For \(f,m,k\in\mathbb N\) with \(m,k\ge 1\), positive reals \(v_E,g_1,g_2,m_k,I_\pi\), \(u:\mathbb N\times\mathbb N\to\mathbb R\) with \(\operatorname{vand}_k(u(\rho))>0\) for \(\rho<f\), \(m_r=m_k\prod_{M=k+1}^{k+m-1}\frac{((M-1)!(v_E/\pi)^M)^f}{\sqrt{(2v_E)^f}}L_{\mathrm{val}}(M)\), \(D^*=m_r I_\sigma\prod_{\rho<f} d_\sigma(\rho)\), and \(d^*=m_k I_\pi\prod_{\rho<f}\operatorname{dimV}_k(u(\rho))\),
    \[
    \frac{D^*}{d^*}
    = \left(\prod_{M=k+1}^{k+m-1}L_{\mathrm{val}}(M)\right)
    \frac{I_\sigma/I_\pi}{(g_1 g_2)^{f(km+m(m-1)/2)}}
    \prod_{\rho=0}^{f-1}\frac{(v_E/\pi)^{(m-1)k+m(m-1)/2}(2v_E)^{-(m-1)/2}(g_1 g_2)^{km+m(m-1)/2} d_\sigma(\rho)\prod_{i=0}^{k+m-2} i!}{\operatorname{vand}_k(u(\rho))}.
    \]

41. *(Interlaced product comparison.)* For \(m\ge 1\), \(v_E\ge\pi\), \(\log v_E\le L\), \(b,w:\mathbb N\to\mathbb R\) with \(1\le b_0\), \(b_j<w_j\) for \(j<m\), \(w_j<b_{j+1}\) for \(j+1<m\), \(w_{m-1}\le 2e^L\), \(a_{\mathrm{eff}}>0\), \(|\log a_{\mathrm{eff}}|\le A\), and \(\kappa=\pi/v_E\),
    \[
    \prod_{j=0}^{m-1}\frac{w_j v_E}{\pi}
    = \left(\frac{\kappa^{-(m-1)}\prod_{j<m} b_j}{a_{\mathrm{eff}}}\right)\left(\kappa^{-1}a_{\mathrm{eff}}\prod_{j<m}\frac{w_j}{b_j}\right),
    \]
    and \(\left|\log\bigl(\prod_{j<m} w_j v_E/\pi\bigr)-\log\bigl(\kappa^{-(m-1)}(\prod_{j<m} b_j)/a_{\mathrm{eff}}\bigr)\right|\le 2L+\log 2+A\).

42. *(Power-product two-sided bounds.)* For \(f,k\ge 1\) with \(2f\le 2^k\), \(T\ge 2\), \(X,D^*,d^*>0\), \(\Gamma\ge 1\), \(X^{fk}=D^*/d^*\), \(X\Gamma^{-2/(fk)}\le T\le X\Gamma^{-2/(fk)}(1+1/(fk))\), \(d_M=d^*(T^k-1)^f\), and \(\mathrm{lo}\le\log X\le\mathrm{hi}\), one has \(\frac12 D^*\Gamma^{-2}\le d_M\le e D^*\Gamma^{-2}\), \(\log T\le \mathrm{hi}+\log 2\), and \(\mathrm{lo}-2\log\Gamma/(fk)\le\log T\).

43. *(Mean-square requires degree bound.)* For every \(c>0\), there exist \(f,k\ge 1\), \(T\ge 2\), \(X,D^*,d^*>0\), and \(\Gamma\ge 1\) satisfying \(X^{fk}=D^*/d^*\) and \(X\Gamma^{-2/(fk)}\le T\le X\Gamma^{-2/(fk)}(1+1/(fk))\) such that \(d^*(T^k-1)^f < c\,D^*\Gamma^{-2}\).

44. *(Normalized log-ratio Vandermonde variation.)* For \(f,k\ge 1\), \(D^*,m_k,I_\pi>0\), \(V\in\mathbb R\), and \(u,u':\mathbb N\times\mathbb N\to\mathbb R\) such that for every \(\rho<f\), \(\operatorname{vand}_k(u(\rho))>0\), \(\operatorname{vand}_k(u'(\rho))>0\), and \(|\log\operatorname{vand}_k(u(\rho))-\log\operatorname{vand}_k(u'(\rho))|\le V\),
    \[
    \left|\frac{1}{fk}\log\frac{D^*}{m_k I_\pi\prod_{\rho<f}\operatorname{dimV}_k(u(\rho))}
    -\frac{1}{fk}\log\frac{D^*}{m_k I_\pi\prod_{\rho<f}\operatorname{dimV}_k(u'(\rho))}\right|\le \frac{V}{k}.
    \]

**Proof.** Each of the forty-four assertions is proved separately in the imported modules of the Hermitian-lattice genus–mass–volume development; the theorem combines them by conjunction introduction. \(\square\)
