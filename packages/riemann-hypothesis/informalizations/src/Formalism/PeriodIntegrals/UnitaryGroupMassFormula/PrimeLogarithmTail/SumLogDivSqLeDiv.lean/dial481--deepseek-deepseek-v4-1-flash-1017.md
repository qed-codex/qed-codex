---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/PrimeLogarithmTail/SumLogDivSqLeDiv.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a uniform tail bound for the sum of $\log p/p^2$ over primes exceeding a positive real parameter $X$: the sum is at most $2.04/X$. The central idea is to treat the primes $2,3,5$ separately, bound their contribution explicitly using estimates for $\log 3$ and $\log 5$, and handle all remaining primes by a previously established odd-cutoff tail bound: for every natural number $\ell\ge 3$ and every finite set $R$ of primes satisfying $p\ge 2\ell+1$ for all $p\in R$,
$$ \sum_{p\in R}\frac{\log p}{p^2}\le \frac{2.04}{2\ell+1}. $$
The general real bound is then reduced by taking the integer part of $X$ and splitting into the cases $X<5$ and $X\ge5$.

All logarithms below are natural logarithms.

<!-- lean: PI.TailWork.log_three_le -->
**Lemma 1 (The logarithm of three is at most 1.11).** One has
$$ \log 3 \le 1.11. $$

Proof. Since the logarithm is inverse to the exponential and the exponential is strictly increasing, it suffices to show $3\le e^{1.11}$. We use the standard estimates $e^1>2.718$ and $e^t\ge1+t$ for real $t$. Thus
$$ e^{1.11}=e^1e^{0.11}>2.718\cdot 1.11>3. $$
Hence $\log3\le1.11$. ∎

<!-- lean: PI.TailWork.log_five_le -->
**Lemma 2 (The logarithm of five is at most 1.62).** One has
$$ \log 5 \le 1.62. $$

Proof. Apply the standard inequality $\log x\le x-1$ for $x>0$ to $x=25/24$. Since $25/24>0$, this gives
$$ \log 25-\log 24=\log\frac{25}{24}\le \frac{25}{24}-1=\frac1{24}. $$
Now $\log25=2\log5$ and $\log24=3\log2+\log3$. Therefore
$$ 2\log5-\bigl(3\log2+\log3\bigr)\le \frac1{24}. $$
Using the standard estimate $\log2<0.6932$ and Lemma 1, we obtain
$$ 2\log5\le \frac1{24}+3\cdot0.6932+1.11<3.24, $$
so $\log5<1.62$. ∎

<!-- lean: PI.TailWork.small_split -->
**Theorem 3 (Splitting off the small primes).** Let $a$ be a natural number and let $S$ be a finite set of natural numbers such that every $p\in S$ is prime and $a<p$. Then
$$ \sum_{p\in S}\frac{\log p}{p^2}
\le
\sum_{\substack{p\in\{2,3,5\}\\ p>a}}\frac{\log p}{p^2}
+\frac{2.04}{7}. $$

Proof. Split $S$ into the part lying in $\{2,3,5\}$ and the part lying outside it. For the first part, every element is a prime in $\{2,3,5\}$ which is greater than $a$, and the summands are nonnegative, so the sum over this part is at most the displayed sum over $\{2,3,5\}$ with $p>a$.

For the second part, every prime $p\in S$ outside $\{2,3,5\}$ satisfies $p\ge7=2\cdot3+1$. Applying the odd-cutoff tail bound stated above with $\ell=3$ and with $R=\{p\in S : p\notin\{2,3,5\}\}$, the sum over this set is at most $2.04/7$. Adding the two parts proves the claim. ∎

<!-- lean: PI.TailWork.sum_log_div_sq_le_div -->
**Theorem 4 (Logarithmic prime reciprocal-square tail bound).** Let $X$ be a positive real number and let $T$ be a finite set of natural numbers such that every $p\in T$ is prime and $X<p$. Then
$$ \sum_{p\in T}\frac{\log p}{p^2}\le \frac{2.04}{X}. $$

Proof. Let $m=\lfloor X\rfloor$ be the integer part of $X$. Then
$$ m\le X<m+1. $$
For every $p\in T$, the hypothesis $X<p$ implies $m<p$, because $m\le X<p$.

First suppose $X<5$. Then $m<5$. Applying Theorem 3 with $a=m$ and with the finite set $T$ gives
$$ \sum_{p\in T}\frac{\log p}{p^2}
\le
\sum_{\substack{p\in\{2,3,5\}\\ p>m}}\frac{\log p}{p^2}
+\frac{2.04}{7}. $$
For $m=0,1,2,3,4$, a direct check using $\log2<0.6932$, Lemma 1, and Lemma 2 gives
$$ \sum_{\substack{p\in\{2,3,5\}\\ p>m}}\frac{\log p}{p^2}
+\frac{2.04}{7}
\le \frac{2.04}{m+1}. $$
Since $X<m+1$ and $X>0$, reciprocals reverse the inequality: $1/(m+1)\le1/X$. Hence
$$ \sum_{p\in T}\frac{\log p}{p^2}\le \frac{2.04}{m+1}\le \frac{2.04}{X}. $$

Now suppose $X\ge5$. Then $m\ge5$. Set
$$ k=\left\lfloor\frac{m+1}{2}\right\rfloor. $$
Then $k\ge3$. For $p\in T$, we have $p>m\ge5$, so $p$ is odd. We claim that $2k+1\le p$. Indeed, if $m+1$ is odd, then $k=(m+1-1)/2$ and $2k+1=m+1\le p$ because $p>m$. If $m+1$ is even, then $k=(m+1)/2$ and $2k+1=m+2$; since $p>m$ and $p$ is odd while $m+1$ is even, $p\neq m+1$, so $p\ge m+2=2k+1$. Also
$$ X<m+1\le 2k+1. $$
Applying the odd-cutoff tail bound stated above with $\ell=k$ (noting $k\ge 3$) and with $R=T$, all primes in $T$ being at least $2k+1$, we get
$$ \sum_{p\in T}\frac{\log p}{p^2}\le \frac{2.04}{2k+1}. $$
Since $X>0$ and $X\le2k+1$, we have $1/(2k+1)\le1/X$, and therefore
$$ \sum_{p\in T}\frac{\log p}{p^2}\le \frac{2.04}{2k+1}\le \frac{2.04}{X}. $$
This completes both cases. ∎
