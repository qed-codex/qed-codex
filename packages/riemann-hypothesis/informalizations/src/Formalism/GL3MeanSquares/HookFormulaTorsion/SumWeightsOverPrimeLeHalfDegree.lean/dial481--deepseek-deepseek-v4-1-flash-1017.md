---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/SumWeightsOverPrimeLeHalfDegree.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(K\) be a number field equipped with a conjugation (a star-ring structure), and let \(\mathcal O_K\) be its ring of integers. For a maximal ideal \(P\) of \(\mathcal O_K\), write \(\ell(P)\) for its residue characteristic, let
\[
N(P)=|\mathcal O_K/P|,
\]
and let \(\bar P\) denote the conjugate ideal. Define the Euler factor \(E_P(M)\) for an integer \(M\ge 1\) by
\[
E_P(M)=
\begin{cases}
\left(1-(-1)^M N(P)^{-M/2}\right)^{-1}, & \bar P=P,\\[4pt]
\left(1-N(P)^{-M}\right)^{-1/2}, & \bar P\ne P.
\end{cases}
\]
Let
\[
L(M)=\prod_{P} E_P(M)
\]
be the corresponding Euler product over all maximal ideals \(P\), and let \(d_K=|\operatorname{InfPl}(K)|\) be the number of infinite places of \(K\) (which equals \([K:\mathbb Q]/2\) when \(K\) is totally complex). Finally, let
\[
\zeta(M)=\sum_{n=1}^{\infty}\frac1{n^M}
\]
be the real zeta value.

We say that \(K\) is CM-unramified if \(K\) is totally complex, every ring homomorphism \(\varphi:K\to\mathbb C\) satisfies \(\varphi(\bar a)=\overline{\varphi(a)}\) for all \(a\in K\), and for every maximal ideal \(P\subset\mathcal O_K\) there exist \(\theta,t\in\mathcal O_K\) with \(t=\bar\theta\) in \(K\) and \(\theta-t\notin P\).

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.log_l_value_field_bound -->
**Theorem 1 (Euler-product field bound).** Let \(K\) be a CM-unramified number field with conjugation. For every integer \(M\ge 3\), the Euler product \(L(M)=\prod_P E_P(M)\) converges, one has \(L(M)>0\), and
\[
\bigl|\log L(M)\bigr|
\le d_K\,\log \zeta(M)
= \frac{[K:\mathbb Q]}2\,\log \zeta(M).
\]

**Proof.** For a maximal ideal \(P\), the residue field \(\mathcal O_K/P\) is a finite extension of \(\mathbb F_{\ell(P)}\), so
\[
N(P)=\ell(P)^{k_P}
\]
for some integer \(k_P\ge 1\). Define the weight
\[
w(P)=\frac{\log N(P)}{2\log \ell(P)}=\frac{k_P}{2}.
\]
We first bound each local factor.

If \(\bar P=P\), then the CM-unramified condition gives \(\theta,t\in\mathcal O_K\) with \(t=\bar\theta\) and \(\theta-t\notin P\). If \(k_P=1\), then \(\mathcal O_K/P\cong\mathbb F_{\ell(P)}\), so conjugation acts trivially on the residue field, contradicting \(\theta-t\notin P\). Hence \(k_P\ge 2\), and therefore
\[
\sqrt{N(P)}=\ell(P)^{k_P/2}\ge \ell(P).
\]
In this case
\[
E_P(M)=\left(1-(-1)^M N(P)^{-M/2}\right)^{-1}.
\]
For \(0\le y\le x<1\) and \(\varepsilon=\pm1\), one has
\[
\left|\log(1-\varepsilon y)^{-1}\right|\le -\log(1-x).
\]
Taking \(y=N(P)^{-M/2}\) and \(x=\ell(P)^{-M}\), we get
\[
|\log E_P(M)|\le -\log\bigl(1-\ell(P)^{-M}\bigr).
\]
Since \(w(P)=k_P/2\ge 1\), this gives
\[
|\log E_P(M)|\le w(P)\left(-\log(1-\ell(P)^{-M})\right).
\]

If \(\bar P\ne P\), then
\[
E_P(M)=\left(1-N(P)^{-M}\right)^{-1/2}.
\]
Since \(N(P)\ge \ell(P)\), we have \(N(P)^{-M}\le \ell(P)^{-M}<1\), and hence
\[
|\log E_P(M)|
=\frac12\left(-\log(1-N(P)^{-M})\right)
\le \frac12\left(-\log(1-\ell(P)^{-M})\right).
\]
Since \(w(P)=k_P/2\ge 1/2\), again
\[
|\log E_P(M)|\le w(P)\left(-\log(1-\ell(P)^{-M})\right).
\]
Thus in all cases
\[
0<E_P(M)
\]
and
\[
|\log E_P(M)|\le w(P)\,A_{\ell(P)}(M),
\]
where
\[
A_p(M)=-\log(1-p^{-M}).
\]

Now fix a rational prime \(p\) and a finite set \(T\) of maximal ideals with \(\ell(P)=p\). For \(P\in T\), write \(N(P)=p^{k_P}\). Since each \(P\) contains \(p\), and distinct maximal ideals are coprime, the product \(\prod_{P\in T}P\) divides the principal ideal \((p)\). Taking norms gives
\[
\prod_{P\in T}N(P)=p^{\sum_{P\in T}k_P}
\mid p^{[K:\mathbb Q]}.
\]
Therefore
\[
\sum_{P\in T}w(P)=\frac12\sum_{P\in T}k_P
\le \frac{[K:\mathbb Q]}2=d_K.
\]

Let \(U\) be any finite set of maximal ideals, and let \(S\) be the finite set of rational primes \(\ell(P)\) with \(P\in U\). Grouping \(U\) by residue characteristic and applying the preceding weight estimate yields
\[
\sum_{P\in U}|\log E_P(M)|
\le \sum_{p\in S} A_p(M)\sum_{\substack{P\in U\\ \ell(P)=p}} w(P)
\le d_K\sum_{p\in S}A_p(M).
\]
For \(M\ge 2\), the finite Euler product satisfies
\[
\prod_{p\in S}(1-p^{-M})^{-1}
=\sum_{\substack{n\ge 1\\ \text{all prime factors of }n\in S}} n^{-M}
\le \sum_{n=1}^{\infty}n^{-M}
=\zeta(M).
\]
Taking logarithms gives
\[
\sum_{p\in S}A_p(M)\le \log\zeta(M).
\]
Hence every finite partial sum satisfies
\[
\sum_{P\in U}|\log E_P(M)|\le d_K\log\zeta(M).
\]
Here \(M\ge 3\), so in particular \(M\ge 2\) for the zeta comparison and \(M\ge 1\) for the local inequalities.

The family \(|\log E_P(M)|\) is nonnegative and has uniformly bounded finite partial sums. By completeness of \(\mathbb R\), it is summable. Therefore the family \(\log E_P(M)\) is summable as well. Since every \(E_P(M)\) is positive, the product \(L(M)=\prod_P E_P(M)\) converges, and
\[
\log L(M)=\sum_P \log E_P(M).
\]
Moreover,
\[
|\log L(M)|
\le \sum_P|\log E_P(M)|
\le d_K\log\zeta(M).
\]
Finally, \(L(M)>0\), because it is the exponential of the real number \(\sum_P\log E_P(M)\). This proves all three assertions. \(\square\)
