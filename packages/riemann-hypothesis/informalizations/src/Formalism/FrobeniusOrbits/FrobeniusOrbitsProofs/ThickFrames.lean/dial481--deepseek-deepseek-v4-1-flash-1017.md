---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickFrames.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This note develops elementary summation identities for Bernoulli weights on subsets of a finite set and applies them, by a probabilistic-method argument, to prove a thick-top existence theorem. The central idea is to choose a random subset by independently including each point with probability \(\delta\), control two exceptional events—an excessively large weighted bad-incidence count and a subset size far from its mean—by Markov’s inequality and Chebyshev’s inequality, and then remove both events by a union bound.

For a finite set \(F\) with \(m=|F|\), a subset \(S\subseteq F\), and a real number \(\delta\), define the Bernoulli weight
\[
w_{\delta,F}(S)=\delta^{|S|}(1-\delta)^{m-|S|}.
\]
Also let
\[
P_{m,k}(\delta)=\binom{m}{k}\delta^k(1-\delta)^{m-k}
\]
be the Bernstein polynomial of degree \(m\) and index \(k\).

<!-- lean: Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_card -->
**Lemma 1 (Cardinality decomposition).** Let \(F\) be a finite set with \(m=|F|\), let \(\delta\in\mathbb R\), and let \(f:\mathbb N\to\mathbb R\). Then
\[
\sum_{S\subseteq F} w_{\delta,F}(S)f(|S|)
=
\sum_{k=0}^{m} P_{m,k}(\delta)f(k).
\]

**Proof.** Group the sum over all subsets \(S\subseteq F\) according to their cardinality \(k=|S|\). There are exactly \(\binom{m}{k}\) subsets of size \(k\), and each has weight \(\delta^k(1-\delta)^{m-k}\). Thus the contribution of the subsets of size \(k\) is \(\binom{m}{k}\delta^k(1-\delta)^{m-k}f(k)=P_{m,k}(\delta)f(k)\). Summing over \(k=0,\dots,m\) gives the claim.

<!-- lean: Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.bern_nonneg -->
**Lemma 2 (Nonnegativity).** Let \(F\) be a finite set. If \(0\le \delta\le 1\), then \(w_{\delta,F}(S)\ge 0\) for every \(S\subseteq F\).

**Proof.** The hypothesis \(0\le \delta\) makes \(\delta^{|S|}\ge 0\), and the hypothesis \(\delta\le 1\) gives \(1-\delta\ge 0\), hence \((1-\delta)^{m-|S|}\ge 0\). Their product is nonnegative.

<!-- lean: Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_bern -->
**Lemma 3 (Total mass one).** Let \(F\) be a finite set. For every \(\delta\in\mathbb R\),
\[
\sum_{S\subseteq F} w_{\delta,F}(S)=1.
\]

**Proof.** Apply Lemma 1 with \(f\equiv 1\). The right-hand side becomes \(\sum_{k=0}^{m}P_{m,k}(\delta)\), which equals \((\delta+(1-\delta))^m=1\) by the binomial theorem.

<!-- lean: Formalism.FrobeniusOrbits.BernoulliSumsFrobeniusOrbits.sum_bern_var -->
**Lemma 4 (Variance identity).** Let \(F\) be a finite set with \(m=|F|\). For every \(\delta\in\mathbb R\),
\[
\sum_{S\subseteq F} w_{\delta,F}(S)\bigl(|S|-\delta m\bigr)^2
=
m\delta(1-\delta).
\]

**Proof.** Apply Lemma 1 with \(f(k)=(k-\delta m)^2\). The right-hand side is the Bernstein-basis variance identity
\[
\sum_{k=0}^{m}P_{m,k}(\delta)(k-\delta m)^2=m\delta(1-\delta),
\]
which gives the stated formula.

<!-- lean: Formalism.FrobeniusOrbits.hostTops -->
**Theorem 5 (Thick-top existence).** Let \(A\) and \(I\) be finite sets, put \(n=|A|\), and let \(\delta,\beta\in\mathbb R\). Let \(\omega:I\to\mathbb R\) and let \(\mathcal R(i,t,T)\) be a predicate for \(i\in I\), \(t\in A\), and \(T\subseteq A\). Assume:
1. \(0<\delta\le 1\);
2. \(0\le \beta\);
3. \(\omega_i\ge 0\) for every \(i\in I\);
4. \(16\le \delta n\);
5. for every \(i\in I\) and \(t\in A\),
\[
\sum_{\substack{T\subseteq A\\ t\in T,\ \mathcal R(i,t,T)}} w_{\delta,A}(T)\le \beta\delta.
\]
Then there exists a subset \(T\subseteq A\) such that
\[
\frac{\delta n}{2}\le |T|,
\qquad
|T|\le 2\delta n,
\]
and
\[
\sum_{i\in I}\omega_i\,\bigl|\{t\in T:\mathcal R(i,t,T)\}\bigr|
\le
4\beta\delta n\sum_{i\in I}\omega_i.
\]

**Proof.** Define the weighted bad-incidence count
\[
X(T)=\sum_{i\in I}\omega_i\,\bigl|\{t\in T:\mathcal R(i,t,T)\}\bigr|
\]
and the bound
\[
M=\beta\delta n\sum_{i\in I}\omega_i.
\]
By Lemma 2 and the assumptions \(0<\delta\le 1\), every weight \(w_{\delta,A}(T)\) is nonnegative. Since every \(\omega_i\ge 0\), also \(X(T)\ge 0\). Since \(\beta\ge 0\), \(\delta>0\), and \(n\ge 0\), we have \(M\ge 0\).

First compute the weighted average of \(X\). Expanding the definition of \(X\) and exchanging the finite sums gives
\[
\sum_{T\subseteq A} w_{\delta,A}(T)X(T)
=
\sum_{i\in I}\sum_{t\in A}\omega_i
\sum_{\substack{T\subseteq A\\ t\in T,\ \mathcal R(i,t,T)}} w_{\delta,A}(T).
\]
Using hypothesis 5 and \(\omega_i\ge 0\), this is at most
\[
\sum_{i\in I}\sum_{t\in A}\omega_i\beta\delta
=
\beta\delta n\sum_{i\in I}\omega_i
=
M.
\]
Thus the weighted average of \(X\) is at most \(M\).

Let
\[
Q_1=\sum_{\substack{T\subseteq A\\ X(T)>4M}} w_{\delta,A}(T).
\]
If \(M>0\), Markov’s inequality for the nonnegative random variable \(X\) and threshold \(4M\) gives \(4M Q_1\le M\), hence \(Q_1\le 1/4\). If \(M=0\), then the weighted average of \(X\) is at most \(0\); since every summand \(w_{\delta,A}(T)X(T)\) is nonnegative, every such summand is zero. Hence any \(T\) with \(X(T)>0\) has weight \(w_{\delta,A}(T)=0\), so again \(Q_1=0\). In all cases,
\[
Q_1\le \frac14.
\]

Next let
\[
Q_2=\sum_{\substack{T\subseteq A\\ \bigl||T|-\delta n\bigr|>\delta n/2}} w_{\delta,A}(T).
\]
By Lemma 4,
\[
V:=\sum_{T\subseteq A} w_{\delta,A}(T)\bigl(|T|-\delta n\bigr)^2
=
n\delta(1-\delta).
\]
Since \(\delta>0\) and \(n\ge 0\), we have \(1-\delta<1\) and \(n\delta\ge 0\), so \(V=n\delta(1-\delta)\le n\delta\). On the event defining \(Q_2\), the inequality \(\bigl||T|-\delta n\bigr|>\delta n/2\) gives
\[
\left(\frac{\delta n}{2}\right)^2 Q_2\le V\le n\delta.
\]
If \(Q_2>1/4\), then
\[
\left(\frac{\delta n}{2}\right)^2 Q_2
>
\left(\frac{\delta n}{2}\right)^2\frac14
=
\frac{(\delta n)^2}{16}.
\]
But hypothesis 4 says \(\delta n\ge 16\), so \((\delta n)^2/16\ge \delta n\), contradicting the preceding upper bound \(n\delta\). Therefore
\[
Q_2\le \frac14.
\]

Now \(Q_1+Q_2\le 1/2\). By Lemma 3 the total weight is \(1\), so there exists a subset \(T\subseteq A\) lying in neither exceptional set. For this \(T\), we have \(X(T)\le 4M\), and also
\[
\bigl||T|-\delta n\bigr|\le \frac{\delta n}{2}.
\]
The latter gives
\[
|T|\ge \frac{\delta n}{2},
\qquad
|T|\le \delta n+\frac{\delta n}{2}
=\frac{3\delta n}{2}
\le 2\delta n,
\]
because \(\delta n\ge 16>0\). Finally,
\[
X(T)\le 4M=4\beta\delta n\sum_{i\in I}\omega_i.
\]
Thus \(T\) satisfies all the required conclusions.
