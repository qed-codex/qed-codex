---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/SLeOfBlock.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, \(\log\) denotes the natural logarithm. For each natural number \(n\), let
\[
S(n)=\sum_{\substack{p\le n\\ p\ \text{prime}}}\frac{\log p}{p},
\]
where \(p\) ranges over natural numbers. The main result of this module is that \(S(n)\le \log n\) for every natural \(n\) with \(1\le n\le 63\). The proof proceeds by recording the exact values of \(S\) at the block endpoints \(1,2,4,10,30,63\), proving endpoint inequalities \(S(b)\le \log a\) against the logarithm of the lower endpoint \(a\) of each block \([a,b]\), and then propagating these inequalities across each block using monotonicity of \(S\) and of the logarithm.

The first group of results consists of elementary numerical bounds for logarithms of primes, obtained by comparing suitable integer powers.

<!-- lean: PI.PrimeLogOverPWork.u3 -->
**Theorem (Upper bound for the logarithm of \(3\)).** \(\displaystyle \log 3\le \frac{32}{20}\log 2\). This is equivalent to \(3^{20}\le 2^{32}\).

<!-- lean: PI.PrimeLogOverPWork.u5 -->
**Theorem (Upper bound for the logarithm of \(5\)).** \(\displaystyle \log 5\le \frac{47}{20}\log 2\). This is equivalent to \(5^{20}\le 2^{47}\).

<!-- lean: PI.PrimeLogOverPWork.u7 -->
**Theorem (Upper bound for the logarithm of \(7\)).** \(\displaystyle \log 7\le \frac{57}{20}\log 2\). This is equivalent to \(7^{20}\le 2^{57}\).

<!-- lean: PI.PrimeLogOverPWork.u11 -->
**Theorem (Upper bound for the logarithm of \(11\)).** \(\displaystyle \log 11\le \frac{70}{20}\log 2\). This is equivalent to \(11^{20}\le 2^{70}\).

<!-- lean: PI.PrimeLogOverPWork.u13 -->
**Theorem (Upper bound for the logarithm of \(13\)).** \(\displaystyle \log 13\le \frac{75}{20}\log 2\). This is equivalent to \(13^{20}\le 2^{75}\).

<!-- lean: PI.PrimeLogOverPWork.u17 -->
**Theorem (Upper bound for the logarithm of \(17\)).** \(\displaystyle \log 17\le \frac{82}{20}\log 2\). This is equivalent to \(17^{20}\le 2^{82}\).

<!-- lean: PI.PrimeLogOverPWork.u19 -->
**Theorem (Upper bound for the logarithm of \(19\)).** \(\displaystyle \log 19\le \frac{85}{20}\log 2\). This is equivalent to \(19^{20}\le 2^{85}\).

<!-- lean: PI.PrimeLogOverPWork.u23 -->
**Theorem (Upper bound for the logarithm of \(23\)).** \(\displaystyle \log 23\le \frac{91}{20}\log 2\). This is equivalent to \(23^{20}\le 2^{91}\).

<!-- lean: PI.PrimeLogOverPWork.u29 -->
**Theorem (Upper bound for the logarithm of \(29\)).** \(\displaystyle \log 29\le \frac{98}{20}\log 2\). This is equivalent to \(29^{20}\le 2^{98}\).

<!-- lean: PI.PrimeLogOverPWork.u31 -->
**Theorem (Upper bound for the logarithm of \(31\)).** \(\displaystyle \log 31\le \frac{100}{20}\log 2\). This is equivalent to \(31^{20}\le 2^{100}\).

<!-- lean: PI.PrimeLogOverPWork.u37 -->
**Theorem (Upper bound for the logarithm of \(37\)).** \(\displaystyle \log 37\le \frac{105}{20}\log 2\). This is equivalent to \(37^{20}\le 2^{105}\).

<!-- lean: PI.PrimeLogOverPWork.u41 -->
**Theorem (Upper bound for the logarithm of \(41\)).** \(\displaystyle \log 41\le \frac{108}{20}\log 2\). This is equivalent to \(41^{20}\le 2^{108}\).

<!-- lean: PI.PrimeLogOverPWork.u43 -->
**Theorem (Upper bound for the logarithm of \(43\)).** \(\displaystyle \log 43\le \frac{109}{20}\log 2\). This is equivalent to \(43^{20}\le 2^{109}\).

<!-- lean: PI.PrimeLogOverPWork.u47 -->
**Theorem (Upper bound for the logarithm of \(47\)).** \(\displaystyle \log 47\le \frac{112}{20}\log 2\). This is equivalent to \(47^{20}\le 2^{112}\).

<!-- lean: PI.PrimeLogOverPWork.u53 -->
**Theorem (Upper bound for the logarithm of \(53\)).** \(\displaystyle \log 53\le \frac{115}{20}\log 2\). This is equivalent to \(53^{20}\le 2^{115}\).

<!-- lean: PI.PrimeLogOverPWork.u59 -->
**Theorem (Upper bound for the logarithm of \(59\)).** \(\displaystyle \log 59\le \frac{118}{20}\log 2\). This is equivalent to \(59^{20}\le 2^{118}\).

<!-- lean: PI.PrimeLogOverPWork.u61 -->
**Theorem (Upper bound for the logarithm of \(61\)).** \(\displaystyle \log 61\le \frac{119}{20}\log 2\). This is equivalent to \(61^{20}\le 2^{119}\).

The next group gives lower bounds for selected logarithms, again by finite power comparisons.

<!-- lean: PI.PrimeLogOverPWork.l3 -->
**Theorem (Lower bound for the logarithm of \(3\)).** \(\displaystyle \frac{31}{20}\log 2\le \log 3\). This is equivalent to \(2^{31}\le 3^{20}\).

<!-- lean: PI.PrimeLogOverPWork.l5 -->
**Theorem (Lower bound for the logarithm of \(5\)).** \(\displaystyle \frac{46}{20}\log 2\le \log 5\). This is equivalent to \(2^{46}\le 5^{20}\).

<!-- lean: PI.PrimeLogOverPWork.l11 -->
**Theorem (Lower bound for the logarithm of \(11\)).** \(\displaystyle \frac{69}{20}\log 2\le \log 11\). This is equivalent to \(2^{69}\le 11^{20}\).

<!-- lean: PI.PrimeLogOverPWork.l31 -->
**Theorem (Lower bound for the logarithm of \(31\)).** \(\displaystyle \frac{99}{20}\log 2\le \log 31\). This is equivalent to \(2^{99}\le 31^{20}\).

The following exact evaluations follow directly from the definition of \(S\).

<!-- lean: PI.PrimeLogOverPWork.S_1 -->
**Theorem (Value at \(1\)).** \(\displaystyle S(1)=0\).

<!-- lean: PI.PrimeLogOverPWork.S_2 -->
**Theorem (Value at \(2\)).** \(\displaystyle S(2)=\frac{\log 2}{2}\).

<!-- lean: PI.PrimeLogOverPWork.S_4 -->
**Theorem (Value at \(4\)).** \(\displaystyle S(4)=\frac{\log 2}{2}+\frac{\log 3}{3}\).

<!-- lean: PI.PrimeLogOverPWork.S_10 -->
**Theorem (Value at \(10\)).** \(\displaystyle S(10)=\frac{\log 2}{2}+\frac{\log 3}{3}+\frac{\log 5}{5}+\frac{\log 7}{7}\).

<!-- lean: PI.PrimeLogOverPWork.S_30 -->
**Theorem (Value at \(30\)).**
\[
S(30)=\frac{\log 2}{2}+\frac{\log 3}{3}+\frac{\log 5}{5}+\frac{\log 7}{7}
+\frac{\log 11}{11}+\frac{\log 13}{13}+\frac{\log 17}{17}
+\frac{\log 19}{19}+\frac{\log 23}{23}+\frac{\log 29}{29}.
\]

<!-- lean: PI.PrimeLogOverPWork.S_63 -->
**Theorem (Value at \(63\)).**
\[
\begin{aligned}
S(63)={}&\frac{\log 2}{2}+\frac{\log 3}{3}+\frac{\log 5}{5}+\frac{\log 7}{7}
+\frac{\log 11}{11}+\frac{\log 13}{13}+\frac{\log 17}{17}\\
&+\frac{\log 19}{19}+\frac{\log 23}{23}+\frac{\log 29}{29}
+\frac{\log 31}{31}+\frac{\log 37}{37}+\frac{\log 41}{41}\\
&+\frac{\log 43}{43}+\frac{\log 47}{47}+\frac{\log 53}{53}
+\frac{\log 59}{59}+\frac{\log 61}{61}.
\end{aligned}
\]

We now record the endpoint inequalities needed for the block argument.

<!-- lean: PI.PrimeLogOverPWork.S_le_1_1 -->
**Theorem (Endpoint inequality for the first block).** \(\displaystyle S(1)\le \log 1\). Indeed, \(S(1)=0=\log 1\).

<!-- lean: PI.PrimeLogOverPWork.S_le_2_2 -->
**Theorem (Endpoint inequality for the block up to \(2\)).** \(\displaystyle S(2)\le \log 2\). Using \(S(2)=\log 2/2\) and \(\log 2>0\), this is immediate.

<!-- lean: PI.PrimeLogOverPWork.S_le_3_4 -->
**Theorem (Endpoint inequality for the block from \(3\) to \(4\)).** \(\displaystyle S(4)\le \log 3\). Substituting \(S(4)=\log2/2+\log3/3\), the desired inequality is equivalent to \((3/4)\log2\le \log3\). Since \(\log2>0\), the lower bound \((31/20)\log2\le \log3\) proved above is stronger.

<!-- lean: PI.PrimeLogOverPWork.S_le_5_10 -->
**Theorem (Endpoint inequality for the block from \(5\) to \(10\)).** \(\displaystyle S(10)\le \log 5\). Substituting the exact value of \(S(10)\), using the lower bound for \(\log5\) and the upper bounds for \(\log3\) and \(\log7\) proved above together with the positivity of \(\log2\), linear arithmetic gives the claim.

<!-- lean: PI.PrimeLogOverPWork.S_le_11_30 -->
**Theorem (Endpoint inequality for the block from \(11\) to \(30\)).** \(\displaystyle S(30)\le \log 11\). Substituting the exact value of \(S(30)\), using the lower bound for \(\log11\) and the upper bounds for \(\log3,\log5,\log7,\log13,\log17,\log19,\log23,\log29\) proved above together with the positivity of \(\log2\), linear arithmetic gives the claim.

<!-- lean: PI.PrimeLogOverPWork.S_le_31_63 -->
**Theorem (Endpoint inequality for the block from \(31\) to \(63\)).** \(\displaystyle S(63)\le \log 31\). Substituting the exact value of \(S(63)\), using the lower bound for \(\log31\) and the upper bounds for \(\log3,\log5,\log7,\log11,\log13,\log17,\log19,\log23,\log29,\log37,\log41,\log43,\log47,\log53,\log59,\log61\) proved above together with the positivity of \(\log2\), linear arithmetic gives the claim.

<!-- lean: PI.PrimeLogOverPWork.S_le_of_block -->
**Lemma (Propagation across a block).** Let \(a,b,n\) be natural numbers. If \(0<a\), \(S(b)\le \log a\), \(a\le n\), and \(n\le b\), then
\[
S(n)\le \log n.
\]
Indeed, each summand \(\log p/p\) in the definition of \(S\) is nonnegative, so \(S\) is nondecreasing; hence \(n\le b\) gives \(S(n)\le S(b)\). The hypothesis \(0<a\) and the inequality \(a\le n\) allow monotonicity of the logarithm on positive reals, giving \(\log a\le \log n\). Combining these inequalities yields \(S(n)\le S(b)\le \log a\le \log n\).

<!-- lean: PI.PrimeLogOverPWork.S_le_small -->
**Theorem (Small values of \(S\) are bounded by the logarithm).** For every natural number \(n\), if \(1\le n\le 63\), then
\[
S(n)\le \log n.
\]
The proof uses the block lemma together with the endpoint inequalities. If \(n\le1\), then \(1\le n\) forces \(n=1\), and the endpoints \(1,1\) with \(S(1)\le\log1\) give the result. If \(n>1\) and \(n\le2\), then \(n=2\), and the endpoints \(2,2\) with \(S(2)\le\log2\) give the result. If \(n>2\) and \(n\le4\), then \(3\le n\le4\), and the endpoints \(3,4\) with \(S(4)\le\log3\) give the result. If \(n>4\) and \(n\le10\), then \(5\le n\le10\), and the endpoints \(5,10\) with \(S(10)\le\log5\) give the result. If \(n>10\) and \(n\le30\), then \(11\le n\le30\), and the endpoints \(11,30\) with \(S(30)\le\log11\) give the result. Finally, if \(n>30\) and \(n\le63\), then \(31\le n\le63\), and the endpoints \(31,63\) with \(S(63)\le\log31\) give the result.
