---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/GlobalBoundRefinements.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects quantitative refinements used in global bounds for Hermitian lattices and mean-square problems. The central analytic output is a short-interval lower bound for a weighted prime-counting approximation, together with an absorption estimate that removes an auxiliary prime-divisor count and doubles an error parameter. Around these are assembled independent finite-group, character, tableau, lattice, valuation, Lipschitz, and Euler-product estimates that feed into the same global argument.

We define the logarithmic integral, main term, and relative error factor by
\[
\operatorname{Li}(Y)=\int_2^Y\frac{dt}{\log t},
\qquad
\mathcal E_{\theta}^{\beta}(Y)=\operatorname{Li}(Y)-\theta\,\operatorname{Li}(Y^{\beta}),
\]
and
\[
\varrho_{\alpha,\gamma}(B,Y)
=\alpha\exp\!\left(-\gamma\frac{\log Y}{\log B}\right)
+\alpha\exp\!\left(-\gamma\sqrt{\log Y}\right).
\]

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalLowerBound -->
**Theorem 1 (Short-interval lower bound).** For every quadruple of positive real constants \(C_0,C_r,c_r,c_b\), there exist a real number \(C_0'\ge C_0\) and a positive real number \(c\) such that the following holds. Let \(B\ge4\), \(1\le G\le B\), \(\beta\in\mathbb R\), \(\theta\in\{-1,0,1\}\), let \(\pi_1,\pi_2:\mathbb R\to\mathbb N\), and let \(\eta:\mathbb R\to\mathbb R\). Assume:

- if \(\theta\ne0\), then \(1/2\le\beta<1\) and
  \[
  \frac{c_b}{B^2\log B}\le 1-\beta;
  \]
- for every \(Y\ge1\), one has \(\pi_2(Y)\le 2\sqrt{Y}\);
- for every \(Y\), one has \(0\le\eta(Y)\le 3\log B\);
- for every \(Y\) with \(B^{C_0}\le Y\),
  \[
  \left|G\bigl(\pi_1(Y)+\pi_2(Y)+\eta(Y)\bigr)-\mathcal E_{\theta}^{\beta}(Y)\right|
  \le \varrho_{C_r,c_r}(B,Y)\mathcal E_{\theta}^{\beta}(Y).
  \]

Then for every \(X\) with \(B^{C_0'}\le X\),
\[
cB^{-5}\frac{X}{\log X}\le \mathcal E_{\theta}^{\beta}(X),
\]
and for every \(h\le1\) satisfying
\[
\varrho_{C_r,c_r}(B,X)\le \frac{h}{100}
\quad\text{and}\quad
B^7\le hX^{1/3},
\]
one has
\[
chB^{-6}\frac{X}{\log X}
\le \pi_1\bigl(X(1+h)\bigr)-\pi_1(X).
\]

*Proof.* Take \(C_0'=\max(C_0,60,2/c_b)\) and \(c=1/100\). The condition \(B^{C_0'}\le X\) and \(B\ge4\) imply both \(B^{60}\le X\) and
\[
\frac{2}{c_b}\log B\le\log X.
\]
If \(\theta=0\), replace \(\beta\) by \(1/2\); the main term is unchanged because the exceptional term vanishes. If \(\theta\ne0\), the stated lower bound on \(1-\beta\) and the displayed logarithmic inequality give
\[
\frac{2}{B^2}\le(1-\beta)\log X
\]
when \(\theta=1\). The ambient lower bound for the main term then gives the first conclusion. For the short interval, the proof decomposes the error contributions on \([X,X(1+h)]\), uses the root \(u\) with \(u^{12}=X\), bounds the \(\pi_2\)-term by \(2\sqrt{Y}\), the \(\eta\)-term by \(3\log B\), and absorbs all remaining terms by algebraic inequalities in \(B\), \(u\), \(h\), and \(\log X\) using \(B^7\le h u^4\), \(u\ge 1024\), and \(\log X\le 12u\). The hypotheses \(h\le1\), \(\varrho\le h/100\), and \(B^7\le hX^{1/3}\) are used exactly to make that absorption valid. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.prime_divisor_count_absorption -->
**Theorem 2 (Absorption of the prime-divisor count).** For every quadruple of positive real constants \(C_0,C_r,c_r,c_b\), there exists \(C_0'\ge C_0\) such that the following holds. Let \(B\ge4\), \(1\le G\le B\), \(\beta\in\mathbb R\), \(\theta\in\{-1,0,1\}\), \(P:\mathbb R\to\mathbb R\), and \(\eta:\mathbb R\to\mathbb R\). Assume:

- if \(\theta\ne0\), then \(1/2\le\beta<1\) and
  \[
  \frac{c_b}{B^2\log B}\le 1-\beta;
  \]
- \(0\le\eta(Y)\le3\log B\) for every \(Y\);
- for every \(Y\) with \(B^{C_0}\le Y\),
  \[
  \left|G\bigl(P(Y)+\eta(Y)\bigr)-\mathcal E_{\theta}^{\beta}(Y)\right|
  \le \varrho_{C_r,c_r}(B,Y)\mathcal E_{\theta}^{\beta}(Y).
  \]

Then for every \(Y\) with \(B^{C_0'}\le Y\),
\[
\left|GP(Y)-\mathcal E_{\theta}^{\beta}(Y)\right|
\le \varrho_{2C_r,c_r}(B,Y)\mathcal E_{\theta}^{\beta}(Y).
\]

*Proof.* Choose \(C_0'\) larger than \(C_0\), \(60\), \(2/c_b\), \(16c_r^2\), and \(4800/C_r\). Then \(B^{60}\le Y\) and the logarithmic lower bounds needed for the numerical exponential inequality hold. Adjusting \(\beta\) as in Theorem 1 preserves the main term and gives the required exceptional-exponent inequality. The ambient lower bound yields
\[
\mathcal E_{\theta}^{\beta}(Y)\ge \frac1{100}B^{-5}\frac{Y}{\log Y}.
\]
The numerical inequality
\[
3e^{l}l\le C_re^{-c_r\sqrt L}
\left(\frac1{100}e^{-5l}\frac{e^L}{L}\right),
\qquad L=\log Y,\ l=\log B,
\]
together with \(G\le B\) and \(0\le\eta\le3\log B\), shows that the contribution of \(\eta\) is at most \(\varrho_{C_r,c_r}(B,Y)\mathcal E_{\theta}^{\beta}(Y)\). The original approximation and the triangle inequality give the result with error factor \(\varrho_{2C_r,c_r}=2\varrho_{C_r,c_r}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalImpliesProgressions_statement -->
**Theorem 3 (Short intervals imply progressions).** Assume the short-interval lower-bound property of Theorem 1. Let \(C_0,C_r,c_r,c_b>0\), and assume the following progression asymptotic estimate for these constants: for every modulus \(m\ge3\) and every residue \(a\in\mathbb N\) coprime to \(m\), there exist \(\theta\in\{-1,0,1\}\), \(\beta\in\mathbb R\), and \(\eta:\mathbb R\to\mathbb R\) such that (i) if \(\theta\ne0\), then \(1/2\le\beta<1\) and \(c_b/((4m)^2\log(4m))\le 1-\beta\), (ii) \(0\le\eta(Y)\le 3\log(4m)\) for every \(Y\in\mathbb R\), and (iii) for every \(Y\ge(4m)^{C_0}\),
\[
\left|\varphi(m)\bigl(\pi(Y)+\eta(Y)\bigr)-\mathcal E_{\theta}^{\beta}(Y)\right|
\le \varrho_{C_r,c_r}(4m,Y)\,\mathcal E_{\theta}^{\beta}(Y),
\]
where \(\pi(Z)=\#\{p\in\{1,\dots,\lfloor Z\rfloor\}:p\text{ prime and }p\equiv a\pmod{m}\}\). Then there exist \(C_0'>0\) and \(c>0\) such that the following prime-interval lower bound in arithmetic progressions holds. For every modulus \(m\ge3\), every residue \(a\) coprime to \(m\), every \(Y\ge(4m)^{C_0'}\), and every \(h\le1\) satisfying
\[
\varrho_{C_r,c_r}(4m,Y)\le \frac{h}{100}
\quad\text{and}\quad
(4m)^7\le hY^{1/3},
\]
one has
\[
ch(4m)^{-6}\frac{Y}{\log Y}
\le \pi\bigl(Y(1+h)\bigr)-\pi(Y),
\]
where \(\pi(Z)\) is the number of primes \(p\le Z\) with \(p\equiv a\pmod{m}\).

*Proof.* Apply the short-interval property with \(B=4m\), \(G=\varphi(m)\), \(\pi_1=\pi\), \(\pi_2=0\), and the auxiliary function \(\eta\) supplied by the progression asymptotic estimate. Since \(m\ge3\), one has \(1\le\varphi(m)\le m\le4m=B\), so the hypotheses of Theorem 1 are met. The resulting interval estimate is exactly the displayed difference of prime counts; the proof writes the count up to \(Y(1+h)\) as the disjoint union of the counts up to \(Y\) and on the remaining interval. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.parallelogram_maximum -->
**Theorem 4 (Parallelogram maximum principle).** Let \(T\) be a finite additive commutative group, and let \(M,m:T\to\mathbb R\). Assume that for all \(P,Q\in T\) with \(Q\ne0\),
\[
M(P+Q)+M(P-Q)-2M(P)=2m(Q),
\]
and assume \(M(0)=0\). Then \(m(Q)=0\) for every nonzero \(Q\), and \(M(P)=0\) for every \(P\).

*Proof.* Summing the parallelogram identity over all \(P\) and using translation invariance of summation over the finite group gives
\[
2|T|\,m(Q)=0.
\]
Since \(|T|>0\), this forces \(m(Q)=0\). Now choose \(P\) at which \(M\) is maximal. For any \(R\), if \(R-P\ne0\), the parallelogram identity with \(Q=R-P\) and \(m(Q)=0\) gives
\[
M(R)+M(2P-R)=2M(P).
\]
Both terms on the left are at most \(M(P)\), so both equal \(M(P)\). Thus \(M\) is constant, and \(M(0)=0\) gives \(M\equiv0\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.prime_sums_short_interval_lower_bound_of_general -->
**Theorem 5 (Specialization to GL2 prime sums).** If the general short-interval lower-bound property of Theorem 1 holds, then the same property holds for the GL2 prime-sum formulation without the auxiliary additive term \(\eta\). Explicitly, for every positive \(C_0,C_r,c_r,c_b\), there exist \(C_0'\ge C_0\) and \(c>0\) such that for all \(B\ge4\), \(1\le G\le B\), \(\beta\), \(\theta\in\{-1,0,1\}\), and all \(\pi_1,\pi_2:\mathbb R\to\mathbb N\) satisfying the same conditions as in Theorem 1 except that the approximation is
\[
\left|G\bigl(\pi_1(Y)+\pi_2(Y)\bigr)-\mathcal E_{\theta}^{\beta}(Y)\right|
\le \varrho_{C_r,c_r}(B,Y)\mathcal E_{\theta}^{\beta}(Y),
\]
the two conclusions of Theorem 1 hold without the \(\eta\)-term.

*Proof.* Set \(\eta\equiv0\). Since \(B\ge4\), we have \(0\le0\le3\log B\). The hypotheses and conclusion of Theorem 1 therefore apply verbatim. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.characters_cancel -->
**Theorem 6 (Cancellation of characters).** Let \(A,H\) be commutative groups, let \(\chi,m:A\to H\) be homomorphisms, let \(M,M',g\in\mathbb Z\), and let \(\varpi\in A\). If \(M'-M=g\), then
\[
\left((m\chi^{-M'})(\varpi)\,(m^{-1}\chi^{M})(\varpi)\right)^{-1}
=\chi(\varpi)^{g},
\]
and
\[
\chi(\varpi)^{-g}
\left((m\chi^{-M'})(\varpi)\,(m^{-1}\chi^{M})(\varpi)\right)^{-1}=1.
\]

*Proof.* Evaluating the product pointwise gives
\[
(m\chi^{-M'})(\varpi)(m^{-1}\chi^{M})(\varpi)
=m(\varpi)\chi(\varpi)^{-M'}m(\varpi)^{-1}\chi(\varpi)^{M}.
\]
Commutativity of \(H\) lets the \(m\)-factors cancel, and the exponents combine to
\[
\chi(\varpi)^{-M'+M}=\chi(\varpi)^{-g}.
\]
Inverting gives the first identity; multiplying by \(\chi(\varpi)^{-g}\) gives the second. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.triangular_sum_exponent_bound -->
**Theorem 7 (Triangular sum exponent bound).** For \(m,n\in\mathbb N\) and real \(t,f,N,W,e\), if
\[
e\le 2W+fN,
\]
then
\[
me+n\frac{t+1}{2}\frac{m(m+1)}{2}
\le
\sum_{j=0}^{m-1}
\left(
2W+fN+n\frac{(t+1)(m+1)}4
\right).
\]

*Proof.* The summand is independent of \(j\), so the right-hand side equals
\[
m(2W+fN)+n\frac{(t+1)m(m+1)}4.
\]
The inequality \(e\le2W+fN\) and \(m\ge0\) give the claim after expanding the second term. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.dimension_mass_joint_bound -->
**Theorem 8 (Dimension-mass joint bound).** Let \(f\in\mathbb N\), let \(D,M,I\in\mathbb R\), and let \(d,\Delta:\mathbb N\to\mathbb R\). Assume \(M>0\), \(I>0\), \(\Delta(\sigma)\ge0\) for every \(\sigma<f\),
\[
\frac23\Delta(\sigma)\le d(\sigma)
\qquad(\sigma<f),
\]
and
\[
D=MI\prod_{\sigma<f}d(\sigma).
\]
Then
\[
\left(\frac23\right)^{f}MI\prod_{\sigma<f}\Delta(\sigma)\le D.
\]

*Proof.* For each \(\sigma<f\), the nonnegative factors satisfy \(\frac23\Delta(\sigma)\le d(\sigma)\). Multiplying over \(\sigma<f\) gives
\[
\left(\frac23\right)^{f}\prod_{\sigma<f}\Delta(\sigma)
\le \prod_{\sigma<f}d(\sigma).
\]
Multiplying by the positive number \(MI\) and using the definition of \(D\) gives the result. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.exponent_bounds -->
**Theorem 9 (Tableau exponent range).** Let \(\mu\) be a Young diagram, \(T\) a semistandard Young tableau of shape \(\mu\), \(j\in\mathbb N\), and \(\mathrm{last},\mathrm{first},s,\nu\in\mathbb Z\). If
\[
\mathrm{first}=\mathrm{last}+\mu.\mathrm{rowLen}(0),\qquad
\nu=\mathrm{first}+s,\qquad
0\le s,\qquad
0\le\nu,
\]
then
\[
\mathrm{last}\le \mathrm{last}+\#\{c\in\mu:T(c)=j\}\le \mathrm{first},
\]
and
\[
\max(\mathrm{first},0)\le\nu.
\]

*Proof.* The cells of \(\mu\) carrying the entry \(j\) inject into the columns of the first row: two such cells in the same column would have equal entries, contradicting the strict increase of entries down columns in a semistandard tableau. Hence their number is at most \(\mu.\mathrm{rowLen}(0)=\mathrm{first}-\mathrm{last}\). This gives the second displayed inequality, while the first is immediate from nonnegativity of the cardinality. Finally \(s\ge0\) gives \(\mathrm{first}\le\nu\), and \(\nu\ge0\) was assumed, so \(\max(\mathrm{first},0)\le\nu\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.error_term_bound -->
**Theorem 10 (Exponent budget and logarithmic bound).** Let \(\iota\) be a finite index set with cardinality \(K=|\iota|\), let \(W:\iota\to\mathbb R\), let \(n,m,t\in\mathbb N\), and let \(N,b,L,\ell,C\in\mathbb R\). Assume
\[
0\le W(\tau)\le2b
\quad(\tau\in\iota),
\]
\[
n\le K,\qquad
1\le m,\qquad
1\le t,\qquad
0\le N\le b,\qquad
tm\le b,
\]
and
\[
0\le\ell\le CmL.
\]
Then
\[
0\le
\left(
2\sum_{\tau\in\iota}W(\tau)
+KN
+n\frac{(t+1)(m+1)}4
\right)\ell,
\]
and
\[
\left(
2\sum_{\tau\in\iota}W(\tau)
+KN
+n\frac{(t+1)(m+1)}4
\right)\ell
\le
6CKbmL.
\]

*Proof.* From \(W\le2b\) we get \(\sum W\le2Kb\), hence \(2\sum W\le4Kb\). Also \(KN\le Kb\), and
\[
n\frac{(t+1)(m+1)}4
\le K\frac{(2t)(2m)}4
=Ktm
\le Kb.
\]
Thus the whole bracket is at most \(6Kb\). Multiplying by \(0\le\ell\le CmL\) gives the upper bound, and nonnegativity of the bracket and of \(\ell\) gives the lower bound. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.discriminant_term_bound -->
**Theorem 11 (Discriminant term bound).** Let \(k,m\in\mathbb N\), let \(L,v\in\mathbb R\), and let \(\pi\) denote the usual constant \(3.14159\ldots\). If
\[
1\le m\le k,\qquad
\pi\le v,\qquad
\log v\le L,
\]
then
\[
-\frac{L+\log2}{2}
\le
-\frac{m-1}{2k}\log(2v)
\le0.
\]

*Proof.* Put
\[
a=\frac{m-1}{2k}.
\]
The inequalities \(1\le m\le k\) imply \(0\le a\le1/2\). Also \(v\ge\pi>1\), so \(\log(2v)=\log2+\log v\) is nonnegative and
\[
\log(2v)\le \log2+L.
\]
Hence \(a\log(2v)\le\frac12(L+\log2)\), and negating gives the first inequality. The second inequality follows from \(a\ge0\) and \(\log(2v)\ge0\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.hypotheses_of_third_theorem -->
**Theorem 12 (Rank threshold inequality).** Let \(C,L\in\mathbb R\) and \(f,m,k\in\mathbb N\). Assume
\[
0\le C,\qquad
1\le L,\qquad
1\le f,\qquad
2\le m,\qquad
m\text{ even},\qquad
m\le k.
\]
Set
\[
r=k+m-1,\qquad
p=k+\left\lfloor\frac{m}2\right\rfloor-1,\qquad
q=\left\lfloor\frac{m}2\right\rfloor.
\]
Then
\[
\exp(-r)\le\frac13,\qquad
p+q=r,\qquad
\min(p,q)=q,
\]
and
\[
\frac{Cq(pq)^3r\log r}{(1/3)^2}
\le
9Cr^{19}f^5L.
\]

*Proof.* The inequalities \(k\ge m\ge2\) give \(r\ge3\). Since \(\exp(r)\ge r+1\), we get \(\exp(-r)\le1/3\). The identities for \(p,q\) are immediate from \(m\) being even. For the last inequality, \(q\le r\) and \(p\le r\), so \(pq\le r^2\), hence \((pq)^3\le r^6\). Also \(\log r\le r\). Therefore the numerator is at most \(Cr^{9}\). Dividing by \((1/3)^2=1/9\) gives \(9Cr^{9}\). Since \(r\ge1\), \(r^{9}\le r^{19}\), and since \(f\ge1\) and \(L\ge1\), \(f^5L\ge1\). This gives the claim. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.valuation_formula -->
**Theorem 13 (Valuation formula on a signed cycle).** Let \(E\) be a finite set, let \(\varphi\) and \(\varsigma\) be permutations of \(E\), let \(\kappa:E\to\mathbb Z/2\mathbb Z\), and let \(\tau_0\in E\). Put
\[
S=\{\tau\in E:\tau\text{ lies in the }\varphi\text{-cycle of }\tau_0\}.
\]
Assume \(S\cap\varsigma(S)=\varnothing\). Let \(i\in\mathbb Z\), and let \(v,s:E\to\mathbb Z\). Assume
\[
v(\tau)=i\quad(\tau\in S),\qquad
v(\tau)=-i\quad(\tau\in\varsigma(S)),
\]
and \(v(\tau)=0\) for \(\tau\notin S\cup\varsigma(S)\). Then
\[
\sum_{\substack{\tau\in E\\\kappa(\tau)=0}}
-s(\tau)v(\tau)
=
-i
\left(
\sum_{\substack{\tau\in S\\\kappa(\tau)=0}}s(\tau)
-
\sum_{\substack{\tau\in\varsigma(S)\\\kappa(\tau)=0}}s(\tau)
\right).
\]

*Proof.* The disjointness of \(S\) and \(\varsigma(S)\) lets us write
\[
v=i\mathbf1_{S}-i\mathbf1_{\varsigma(S)}.
\]
Multiplying by \(-s\), summing over the subset \(\kappa=0\), and using linearity of finite sums gives the displayed identity. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.character_sum_lipschitz -->
**Theorem 14 (Lipschitz bounds for weighted character sums).** Let \(a:\mathbb N\to\mathbb C\) and \(S\in\mathbb C\). Assume that for every \(y\ge0\),
\[
\sum_{n=1}^{\lfloor y\rfloor}\lVert a(n)\rVert\le 2y.
\]
For \(Z\in\mathbb R\), define
\[
G_{\mathrm{ch}}(a,S)(Z)
=
\sum_{n=1}^{\lfloor Z\rfloor}
a(n)\left(\frac{Z}n-1\right)
-ZS.
\]
Then for all \(A>0\) and \(0<w_0\le w_1\le w_2\le A\),
\[
\left\lVert
w_2G_{\mathrm{ch}}(a,S)\left(\frac{A}{w_2}\right)
-
w_1G_{\mathrm{ch}}(a,S)\left(\frac{A}{w_1}\right)
\right\rVert
\le
\frac{3A}{w_0}(w_2-w_1).
\]
Second, let \(a':\mathbb N\to\mathbb R\) satisfy \(a'(n)\ge0\) for all \(n\) and the same partial-sum bound
\[
\sum_{n=1}^{\lfloor y\rfloor}a'(n)\le2y
\qquad(y\ge0).
\]
Define
\[
G_{\mathrm{one}}(a')(Z)
=
\sum_{n=1}^{\lfloor Z\rfloor}
a'(n)\left(\frac{Z}n-1\right)
-Z\bigl(\log Z-1-\gamma_{\mathrm{Eu}}\bigr),
\]
where \(\gamma_{\mathrm{Eu}}\) is Euler's constant. Then for all \(A>0\) and \(0<w_0\le w_1\le w_2\le A\),
\[
\left|
w_2G_{\mathrm{one}}(a')\left(\frac{A}{w_2}\right)
-
w_1G_{\mathrm{one}}(a')\left(\frac{A}{w_1}\right)
\right|
\le
\frac{3A}{w_0}(w_2-w_1).
\]

*Proof.* For the first part, rewrite \(wG_{\mathrm{ch}}(A/w)\) as
\[
\sum_{n=1}^{\lfloor A/w\rfloor}a(n)\left(\frac An-w\right)-AS.
\]
The \(S\)-terms cancel in the difference. Since \(A/w_2\le A/w_1\), split the sum at \(\lfloor A/w_2\rfloor\). On the common range the difference contributes \(a(n)(w_1-w_2)\), and on the added range \(\lfloor A/w_2\rfloor<n\le\lfloor A/w_1\rfloor\) one has \(w_1\le A/n\le w_2\), so the contribution is bounded by \(\lVert a(n)\rVert(w_2-w_1)\). The triangle inequality and the partial-sum hypothesis give the bound \(3Aw_0^{-1}(w_2-w_1)\). The second part is the same argument for real nonnegative \(a'\), with the additional logarithmic term \(A(\log w_2-\log w_1)\), bounded by \(A(w_2-w_1)/w_0\) using \(\log t\le t-1\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.rank_mul_pow_three_halves_le_fourth_power -->
**Theorem 15 (Rank-power inequality).** Let \(f,m,k\in\mathbb N\) and \(L\in\mathbb R\). If
\[
2\le m,\qquad
1\le f,\qquad
1\le k,\qquad
1\le L,
\]
then
\[
120(k+m-1)\left\lfloor\frac{m}2\right\rfloor^{3/2}
\le
120(k+m-1)^{19}f^5L.
\]

*Proof.* Put \(r=k+m-1\). Since \(m\ge2\), we have \(\lfloor m/2\rfloor\le r\), and \(r\ge1\). Hence
\[
\left\lfloor\frac{m}2\right\rfloor^{3/2}\le r^{3/2}\le r^2.
\]
Thus the left-hand side is at most \(120r^3\). Since \(r\ge1\), \(r^3\le r^{19}\), and since \(f\ge1\) and \(L\ge1\), \(f^5L\ge1\). This gives the claim. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.kernel_description -->
**Theorem 16 (Description of an indicator kernel).** Let \(q\) be prime, let \(n,n'\in\mathbb N\), let \(f^W:\{1,\dots,n'\}\to\mathbb Z\), \(x^0:\{1,\dots,n\}\to\mathbb Z\), and let \(X\) be an \(n'\times n\) matrix over \(\mathbb Q\). Assume that the reduction of \(x^0\) modulo \(q\) is not zero. Put \(e_j=x^0_j/q\) for \(j=1,\dots,n\). Let \(\operatorname{int}(X)\) mean that every entry of \(X\) is an integer. Define \(R\) to be the assertion that \(\operatorname{int}(X)\) holds and there exists \(z\in\mathbb Z\) such that
\[
\sum_{i=1}^{n'}f^W_i(Xx^0)_i=z,
\qquad
z\equiv1\pmod{q}.
\]
For a vector \(x^W\in(\mathbb Z/q\mathbb Z)^{n'}\), let \(U(x^W)\) be the conjunction of
\[
\sum_{i=1}^{n'}f^W_ix^W_i=1,
\qquad
\operatorname{int}(X),
\]
and, for every \(i\),
\[
(Xe)_i-\frac{\operatorname{rep}(x^W_i)}{q}\in\mathbb Z,
\]
where \(\operatorname{rep}\) denotes the representative in \(\{0,\dots,q-1\}\). For a vector \(f\in(\mathbb Z/q\mathbb Z)^{n}\), let \(K(f)\) be the conjunction of
\[
\sum_{j=1}^{n}f_jx^0_j=1\pmod{q},
\qquad
\operatorname{int}(X),
\]
and, for every \(j\), the existence of \(z_j\in\mathbb Z\) such that
\[
\sum_{i=1}^{n'}f^W_iX_{ij}=z_j,
\qquad
z_j\equiv f_j\pmod{q}.
\]
Then:

- if \(R\) holds, the set of \(x^W\) satisfying \(U\) has exactly one element, and the set of \(f\) satisfying \(K\) has exactly one element;
- if \(R\) fails, both of these sets are empty.

*Proof.* If \(\operatorname{int}(X)\) fails, both \(U\) and \(K\) fail for every vector, so both sets are empty. If \(\operatorname{int}(X)\) holds, choose an integer matrix \(Y\) representing \(X\). The condition \(U(x^W)\) is then equivalent to
\[
x^W_i\equiv\sum_{j=1}^{n}Y_{ij}x^0_j\pmod{q}
\quad(i=1,\dots,n'),
\]
together with the scalar condition \(z\equiv1\pmod{q}\). Hence there is a unique solution exactly when the scalar condition holds, and no solution otherwise. Similarly, \(K(f)\) is equivalent to
\[
f_j\equiv\sum_{i=1}^{n'}f^W_iY_{ij}\pmod{q}
\quad(j=1,\dots,n),
\]
together with the same scalar condition. This proves both alternatives. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.inv_norm_sq_conj_ratio_pow_identities -->
**Theorem 17 (Inverse norm-square and conjugate-ratio identities).** Let \(z\in\mathbb C\setminus\{0\}\) and \(g\in\mathbb N\). Put \(N(z)=|z|^2\), regarded as a complex number when raised to powers. Then
\[
\left\lVert
\bigl(N(z)^{g}\bigr)^{-1}
\left(\frac{z}{\overline{z}}\right)^{g}
\right\rVert
=
\bigl(N(z)^{g}\bigr)^{-1},
\]
\[
\bigl(N(z)^{g}\bigr)^{-1}
\left(\frac{z}{\overline{z}}\right)^{g}
=
\bigl(\overline{z}^{2g}\bigr)^{-1},
\]
and
\[
\bigl(N(z)^{g}\bigr)^{-1}
\left(\frac{\overline{z}}{z}\right)^{g}
=
\bigl(z^{2g}\bigr)^{-1}.
\]

*Proof.* Since \(z\ne0\), the number \(z/\overline{z}\) has modulus \(1\), so its \(g\)-th power also has modulus \(1\). Also \(N(z)=z\overline{z}\). The first identity follows by taking norms. For the second and third, rewrite \(N(z)^{g}=(z\overline{z})^{g}\) and simplify the powers of \(z\) and \(\overline{z}\). \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.moduli_minimum_bound -->
**Theorem 18 (Minimum of the moduli).** Let \(K\) be a totally complex number field, and let \(x\in\mathcal O_{K}\setminus\{0\}\). Then
\[
|\operatorname{InfPl}(K)|
\le
\sum_{w\in\operatorname{InfPl}(K)}w(x)^2,
\]
where \(\operatorname{InfPl}(K)\) is the set of infinite places of \(K\), and \(w(x)\) is the positive real absolute value of \(x\) at the place \(w\).

*Proof.* For every infinite place \(w\), the value \(w(x)\) is positive because \(x\ne0\). Since \(K\) is totally complex, every infinite place has multiplicity \(2\), so the product formula gives
\[
\prod_{w}w(x)^2
=
|N_{\mathbb Q}(x)|.
\]
The right-hand side is at least \(1\) because \(x\) is a nonzero algebraic integer. Hence
\[
\sum_{w}\log\bigl(w(x)^2\bigr)\ge0.
\]
Using \(1+\log t\le t\) for \(t>0\) with \(t=w(x)^2\), and summing over all infinite places, yields
\[
|\operatorname{InfPl}(K)|
\le
|\operatorname{InfPl}(K)|
+
\sum_{w}\log\bigl(w(x)^2\bigr)
\le
\sum_{w}w(x)^2.
\]
This is the desired bound. \(\square\)

<!-- lean: Formalism.HermitianLattices.GlobalBoundRefinements.log_l_value_field_bound -->
**Theorem 19 (Logarithmic bound for an \(L\)-value Euler product).** Let \(K\) be a number field equipped with a star involution \(a\mapsto a^*\) that is CM-unramified, meaning that \(K\) is totally complex, every embedding \(\varphi:K\to\mathbb C\) satisfies \(\varphi(a^*)=\overline{\varphi(a)}\) for all \(a\in K\), and for every maximal ideal \(\mathfrak P\subset\mathcal O_{K}\) there exist \(\theta,t\in\mathcal O_{K}\) with \(t=\theta^*\) in \(K\) and \(\theta-t\notin\mathfrak P\). For an integer \(M\ge2\) and a maximal ideal \(\mathfrak P\subset\mathcal O_{K}\), define the local Euler factor
\[
E_{K,M}(\mathfrak P)
=
\begin{cases}
\bigl(1-(-1)^{M}\bigl(\sqrt{\mathrm{N}(\mathfrak P)}\bigr)^{-M}\bigr)^{-1}, & \text{if }\mathfrak P^*=\mathfrak P,\\
\bigl(1-\mathrm{N}(\mathfrak P)^{-M}\bigr)^{-1/2}, & \text{if }\mathfrak P^*\ne\mathfrak P,
\end{cases}
\]
where \(\mathrm{N}(\mathfrak P)\) is the absolute norm of \(\mathfrak P\) and \(\mathfrak P^*\) is its conjugate ideal under the star involution. Then for every integer \(M\ge2\), the Euler product over maximal ideals of \(E_{K,M}(\mathfrak P)\) is multipliable. Let \(L(K,M)=\prod_{\mathfrak P}E_{K,M}(\mathfrak P)\) denote its value. Then
\[
0<L(K,M),
\]
and
\[
\left|\log L(K,M)\right|
\le
|\operatorname{InfPl}(K)|\log\zeta_R(M),
\]
where \(|\operatorname{InfPl}(K)|\) is the number of infinite places of \(K\) (equal to \([K:\mathbb Q]/2\) since \(K\) is totally complex), and
\[
\zeta_R(M)=\sum_{n=0}^{\infty}\frac{1}{(n+1)^{M}}.
\]

*Proof.* Each local Euler factor is positive. The imported partial-sum estimate for the logarithms of the local factors gives absolute summability of those logarithms. Hence the sum of the logarithms converges absolutely, the product is multipliable, and exponentiating the sum of logarithms gives the positive value \(L(K,M)\). The triangle inequality for the sum of the logarithms, together with the same partial-sum estimate, yields the stated bound by \(|\operatorname{InfPl}(K)|\log\zeta_R(M)\). \(\square\)
