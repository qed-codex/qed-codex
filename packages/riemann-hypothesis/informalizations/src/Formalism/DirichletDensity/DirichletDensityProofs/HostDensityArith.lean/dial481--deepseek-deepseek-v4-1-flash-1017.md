---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/HostDensityArith.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that a host-density statement for triples of primes congruent to $3$ modulo $4$ follows from an arithmetic-progression log-density hypothesis together with the general implication from log density to Dirichlet density. The central idea is to encode three Legendre-symbol conditions as one congruence condition modulo the product of the three primes. The Chinese remainder theorem identifies the admissible residue classes with a product of three quadratic-character classes, and each prime contributes exactly two possible sign choices; the count gives total mass $1/8$.

Throughout, for a set $T\subseteq\mathbb N$ and a real number $\delta$, write $\operatorname{LogDens}(T,\delta)$ for the logarithmic-density assertion

$$
\lim_{t\to1^+}(t-1)\sum_{\substack{k\in\mathbb N\\ k\ \mathrm{prime}\\ k\in T}}\frac{\log k}{k^t}=\delta ,
$$

and write $\operatorname{DirDens}(T,\delta)$ for the Dirichlet-density assertion

$$
\lim_{t\to1^+}\frac{\sum_{\substack{k\in\mathbb N\\ k\ \mathrm{prime}\\ k\in T}} k^{-t}}{\log\bigl(1/(t-1)\bigr)}=\delta .
$$

For a prime $\ell$, let $\left(\frac{m}{\ell}\right)$ denote the Legendre symbol of a natural number $m$ modulo $\ell$, and let $\eta_\ell$ be the quadratic character on $\mathbb Z/\ell\mathbb Z$, with values $0$ at $0$, $1$ on nonzero squares, and $-1$ on nonsquares. Let $\varphi$ be Euler’s totient function. The arithmetic-progression log-density hypothesis says that for every positive integer $M$ and every unit class $a\in(\mathbb Z/M\mathbb Z)^\times$,

$$
\operatorname{LogDens}\bigl(\{n\in\mathbb N:n\equiv a\pmod M\},\,1/\varphi(M)\bigr)
$$

holds. The transfer hypothesis says that whenever a set has log density $\delta$, it has Dirichlet density $\delta$.

<!-- lean: Formalism.HF.P.hda_jac_zero_iff -->
**Lemma 1.** Let $\ell$ be a prime and let $m$ be a natural number. Then

$$
\left(\frac{m}{\ell}\right)=0
$$

if and only if $\ell\mid m$.

**Proof.** Since $\ell$ is prime, the Jacobi symbol with denominator $\ell$ is the Legendre symbol. The Legendre symbol vanishes exactly when the argument is $0$ modulo $\ell$. The residue of $m$ modulo $\ell$ is $0$ exactly when $\ell$ divides $m$. $\square$

<!-- lean: Formalism.HF.P.hda_jac_qc -->
**Lemma 2.** Let $\ell$ be a prime and let $m$ be a natural number. Then

$$
\left(\frac{m}{\ell}\right)=\eta_\ell(m\bmod \ell).
$$

**Proof.** Again the prime hypothesis identifies the Jacobi symbol with the Legendre symbol. The Legendre symbol of $m$ modulo $\ell$ is by definition the quadratic character of the residue class of $m$ in $\mathbb Z/\ell\mathbb Z$. $\square$

<!-- lean: Formalism.HF.P.hda_card_qc -->
**Lemma 3.** Let $\ell$ be an odd prime and let $\varepsilon\in\{1,-1\}$. Then

$$
2\cdot \#\{y\in\mathbb Z/\ell\mathbb Z:\eta_\ell(y)=\varepsilon\}=\ell-1.
$$

**Proof.** The quadratic character takes only the values $0,1,-1$. Since $\ell\neq 2$, the characteristic of $\mathbb Z/\ell\mathbb Z$ is not $2$, and the sum of the quadratic character over all elements of the field is zero: equivalently, multiplication by a nonsquare interchanges the nonzero squares and nonsquares, so the two classes have equal size. The value $0$ occurs only at $0$. Hence the remaining $\ell-1$ nonzero elements split equally between the values $1$ and $-1$. Therefore each of the two classes has size $(\ell-1)/2$, which is the stated identity. The hypothesis $\ell\neq 2$ is used precisely to exclude characteristic $2$, where the two nonzero classes need not have equal size. $\square$

<!-- lean: Formalism.HF.P.hda_log -->
**Theorem 4.** Assume the arithmetic-progression log-density hypothesis. Let $r_0,r_1,r_2$ be distinct primes, each congruent to $3$ modulo $4$, and let $\sigma_i\in\{1,-1\}$ for $i=0,1,2$. Define

$$
S_{\sigma,r}=\left\{n\in\mathbb N:\ n\neq r_i\text{ for all }i,\ \text{and }\left(\frac{n}{r_i}\right)=\sigma_i\text{ for all }i\right\}.
$$

Then

$$
\operatorname{LogDens}(S_{\sigma,r},1/8)
$$

holds.

**Proof.** Put $N=r_0r_1r_2$. Since the $r_i$ are primes, $N>0$. Let

$$
A=\left\{a\in\mathbb Z/N\mathbb Z:\left(\frac{a_{\mathrm{rep}}}{r_i}\right)=\sigma_i\text{ for }i=0,1,2\right\},
$$

where $a_{\mathrm{rep}}$ is the least nonnegative representative of $a$.

For a natural number $n$, the conditions

$$
n\neq r_i\text{ for all }i,\qquad \left(\frac{n}{r_i}\right)=\sigma_i\text{ for all }i
$$

are equivalent to $n\bmod N\in A$. Indeed, each $r_i$ divides $N$, so reducing $n$ modulo $N$ does not change its residue modulo $r_i$, hence does not change the Legendre symbol $\left(\frac{n}{r_i}\right)$. Conversely, if $n=r_i$, then Lemma 1 gives $\left(\frac{n}{r_i}\right)=0$, contradicting $\sigma_i=\pm1$. This uses the hypothesis that the signs are nonzero.

Every element $a\in A$ is a unit modulo $N$. If some $r_i$ divided the representative $a_{\mathrm{rep}}$, then Lemma 1 would give $\left(\frac{a_{\mathrm{rep}}}{r_i}\right)=0$, contradicting $\sigma_i=\pm1$. Thus $a_{\mathrm{rep}}$ is coprime to each $r_i$, and since the $r_i$ are distinct primes, it is coprime to $N$.

The reduction map

$$
F:\mathbb Z/N\mathbb Z\longrightarrow \mathbb Z/r_0\mathbb Z\times \mathbb Z/r_1\mathbb Z\times \mathbb Z/r_2\mathbb Z
$$

is bijective by the Chinese remainder theorem, because the moduli $r_0,r_1,r_2$ are pairwise coprime. For each $i$, let

$$
B_i=\{y\in\mathbb Z/r_i\mathbb Z:\eta_{r_i}(y)=\sigma_i\}.
$$

By Lemma 2, $F$ sends $A$ onto $B_0\times B_1\times B_2$. Hence

$$
|A|=|B_0|\,|B_1|\,|B_2|.
$$

Each $r_i$ is congruent to $3$ modulo $4$, so in particular $r_i\neq 2$. Lemma 3 gives

$$
2|B_i|=r_i-1.
$$

Therefore

$$
8|A|=(r_0-1)(r_1-1)(r_2-1).
$$

Since the $r_i$ are distinct primes,

$$
\varphi(N)=(r_0-1)(r_1-1)(r_2-1).
$$

Thus

$$
\frac{|A|}{\varphi(N)}=\frac18.
$$

For each $a\in A$, the arithmetic-progression log-density hypothesis applies to the unit class $a$ modulo $N$, giving

$$
\operatorname{LogDens}\bigl(\{n\in\mathbb N:n\equiv a\pmod N\},\,1/\varphi(N)\bigr).
$$

Among primes, the set $S_{\sigma,r}$ is the disjoint union of these residue classes indexed by $A$: for a prime $n$, membership in $S_{\sigma,r}$ is equivalent to $n\bmod N\in A$. For every $t>1$, each of the finitely many series is absolutely summable by comparison with a convergent $p$-series (since $0\le \frac{\log k}{k^t}\le C_t k^{-(t+1)/2}$ with $(t+1)/2>1$). (In the Lean formalization, summability for $t>1$ sufficiently close to $1$ is instead deduced from Mathlib's convention that a non-summable infinite sum evaluates to $0$, which contradicts the positive limit $1/\varphi(N)$.) Hence the prime sum defining the log density of $S_{\sigma,r}$ is the finite sum of the corresponding sums over the classes $a\in A$. Taking the limit as $t\to1^+$ yields

$$
|A|\cdot\frac{1}{\varphi(N)}=\frac18.
$$

Therefore $\operatorname{LogDens}(S_{\sigma,r},1/8)$. $\square$

<!-- lean: Formalism.HF.hostDensityArith_of -->
**Theorem 5.** Assume the arithmetic-progression log-density hypothesis and the implication from log density to Dirichlet density. Then for every choice of distinct primes $r_0,r_1,r_2$ congruent to $3$ modulo $4$, and every choice of signs $\sigma_i\in\{1,-1\}$, the set

$$
S_{\sigma,r}=\left\{n\in\mathbb N:\ n\neq r_i\text{ for all }i,\ \text{and }\left(\frac{n}{r_i}\right)=\sigma_i\text{ for all }i\right\}
$$

has both log density $1/8$ and Dirichlet density $1/8$.

**Proof.** Apply Theorem 4 to obtain $\operatorname{LogDens}(S_{\sigma,r},1/8)$. Then apply the transfer hypothesis with $S=S_{\sigma,r}$ and $\delta=1/8$ to obtain $\operatorname{DirDens}(S_{\sigma,r},1/8)$. Since the triple and the signs were arbitrary, this proves the stated host-density arithmetic conclusion. $\square$
