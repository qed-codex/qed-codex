---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/SLeOfBlock.lean"
declarations: ["PI.PrimeLogOverPWork.u3", "PI.PrimeLogOverPWork.u5", "PI.PrimeLogOverPWork.u7", "PI.PrimeLogOverPWork.u11", "PI.PrimeLogOverPWork.u13", "PI.PrimeLogOverPWork.u17", "PI.PrimeLogOverPWork.u19", "PI.PrimeLogOverPWork.u23", "PI.PrimeLogOverPWork.u29", "PI.PrimeLogOverPWork.u31", "PI.PrimeLogOverPWork.u37", "PI.PrimeLogOverPWork.u41", "PI.PrimeLogOverPWork.u43", "PI.PrimeLogOverPWork.u47", "PI.PrimeLogOverPWork.u53", "PI.PrimeLogOverPWork.u59", "PI.PrimeLogOverPWork.u61", "PI.PrimeLogOverPWork.l3", "PI.PrimeLogOverPWork.l5", "PI.PrimeLogOverPWork.l11", "PI.PrimeLogOverPWork.l31", "PI.PrimeLogOverPWork.S_1", "PI.PrimeLogOverPWork.S_2", "PI.PrimeLogOverPWork.S_4", "PI.PrimeLogOverPWork.S_10", "PI.PrimeLogOverPWork.S_30", "PI.PrimeLogOverPWork.S_63", "PI.PrimeLogOverPWork.S_le_1_1", "PI.PrimeLogOverPWork.S_le_2_2", "PI.PrimeLogOverPWork.S_le_3_4", "PI.PrimeLogOverPWork.S_le_5_10", "PI.PrimeLogOverPWork.S_le_11_30", "PI.PrimeLogOverPWork.S_le_31_63", "PI.PrimeLogOverPWork.S_le_of_block", "PI.PrimeLogOverPWork.S_le_small"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "691707dea858acb8fe7a76b5ec047611f0fc0bd45940a7db18d8b94804064dd5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 35, "undecided": 0, "verified": 35, "wrong": 0}
---

**Setting**

This module is in namespace `PI.PrimeLogOverPWork` and uses finite-set notation from `Finset`. The listed declarations are all theorems; no new definitions, structures, classes, or instances are introduced. All natural-number parameters are elements of the ordinary type $\mathbb N$ in `Type`, and all displayed inequalities and logarithms are in the ordinary real type $\mathbb R$ in `Type`. There are no ambient variables or universe-polymorphic parameters. The symbol $S$ denotes the reference function `PI.PrimeLogOverPWork.S`, a noncomputable function $\mathbb N\to\mathbb R$. All other reference results are cited by their full names. The theorem `S_63` is elaborated with a larger heartbeat limit; this has no mathematical content.

**D1. `PI.PrimeLogOverPWork.u3`**

For real logarithms,

$$
\log 3 \le \frac{32}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=3$, $a=32$, $b=20$. Its hypotheses $0<3$, $0<20$, and $3^{20}\le 2^{32}$ are checked numerically. After coercing the natural numerals to reals and simplifying, the conclusion is exactly the displayed inequality; linear arithmetic finishes.

**D2. `PI.PrimeLogOverPWork.u5`**

$$
\log 5 \le \frac{47}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=5$, $a=47$, $b=20$, checking $0<5$, $0<20$, and $5^{20}\le 2^{47}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D3. `PI.PrimeLogOverPWork.u7`**

$$
\log 7 \le \frac{57}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=7$, $a=57$, $b=20$, checking $0<7$, $0<20$, and $7^{20}\le 2^{57}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D4. `PI.PrimeLogOverPWork.u11`**

$$
\log 11 \le \frac{70}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=11$, $a=70$, $b=20$, checking $0<11$, $0<20$, and $11^{20}\le 2^{70}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D5. `PI.PrimeLogOverPWork.u13`**

$$
\log 13 \le \frac{75}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=13$, $a=75$, $b=20$, checking $0<13$, $0<20$, and $13^{20}\le 2^{75}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D6. `PI.PrimeLogOverPWork.u17`**

$$
\log 17 \le \frac{82}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=17$, $a=82$, $b=20$, checking $0<17$, $0<20$, and $17^{20}\le 2^{82}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D7. `PI.PrimeLogOverPWork.u19`**

$$
\log 19 \le \frac{85}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=19$, $a=85$, $b=20$, checking $0<19$, $0<20$, and $19^{20}\le 2^{85}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D8. `PI.PrimeLogOverPWork.u23`**

$$
\log 23 \le \frac{91}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=23$, $a=91$, $b=20$, checking $0<23$, $0<20$, and $23^{20}\le 2^{91}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D9. `PI.PrimeLogOverPWork.u29`**

$$
\log 29 \le \frac{98}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=29$, $a=98$, $b=20$, checking $0<29$, $0<20$, and $29^{20}\le 2^{98}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D10. `PI.PrimeLogOverPWork.u31`**

$$
\log 31 \le \frac{100}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=31$, $a=100$, $b=20$, checking $0<31$, $0<20$, and $31^{20}\le 2^{100}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D11. `PI.PrimeLogOverPWork.u37`**

$$
\log 37 \le \frac{105}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=37$, $a=105$, $b=20$, checking $0<37$, $0<20$, and $37^{20}\le 2^{105}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D12. `PI.PrimeLogOverPWork.u41`**

$$
\log 41 \le \frac{108}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=41$, $a=108$, $b=20$, checking $0<41$, $0<20$, and $41^{20}\le 2^{108}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D13. `PI.PrimeLogOverPWork.u43`**

$$
\log 43 \le \frac{109}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=43$, $a=109$, $b=20$, checking $0<43$, $0<20$, and $43^{20}\le 2^{109}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D14. `PI.PrimeLogOverPWork.u47`**

$$
\log 47 \le \frac{112}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=47$, $a=112$, $b=20$, checking $0<47$, $0<20$, and $47^{20}\le 2^{112}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D15. `PI.PrimeLogOverPWork.u53`**

$$
\log 53 \le \frac{115}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=53$, $a=115$, $b=20$, checking $0<53$, $0<20$, and $53^{20}\le 2^{115}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D16. `PI.PrimeLogOverPWork.u59`**

$$
\log 59 \le \frac{118}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=59$, $a=118$, $b=20$, checking $0<59$, $0<20$, and $59^{20}\le 2^{118}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D17. `PI.PrimeLogOverPWork.u61`**

$$
\log 61 \le \frac{119}{20}\log 2.
$$

The proof applies `PI.PrimeLogOverPWork.log_le_of_pow_le` with $p=61$, $a=119$, $b=20$, checking $0<61$, $0<20$, and $61^{20}\le 2^{119}$ numerically. Coercion simplification and linear arithmetic give the stated inequality.

**D18. `PI.PrimeLogOverPWork.l3`**

$$
\frac{31}{20}\log 2 \le \log 3.
$$

The proof applies `PI.PrimeLogOverPWork.le_log_of_pow_le` with $p=3$, $a=31$, $b=20$. It checks $0<20$ and $2^{31}\le 3^{20}$ numerically. After coercing natural numerals to reals and simplifying, linear arithmetic gives the displayed inequality.

**D19. `PI.PrimeLogOverPWork.l5`**

$$
\frac{46}{20}\log 2 \le \log 5.
$$

The proof applies `PI.PrimeLogOverPWork.le_log_of_pow_le` with $p=5$, $a=46$, $b=20$, checking $0<20$ and $2^{46}\le 5^{20}$ numerically. Coercion simplification and linear arithmetic give the displayed inequality.

**D20. `PI.PrimeLogOverPWork.l11`**

$$
\frac{69}{20}\log 2 \le \log 11.
$$

The proof applies `PI.PrimeLogOverPWork.le_log_of_pow_le` with $p=11$, $a=69$, $b=20$, checking $0<20$ and $2^{69}\le 11^{20}$ numerically. Coercion simplification and linear arithmetic give the displayed inequality.

**D21. `PI.PrimeLogOverPWork.l31`**

$$
\frac{99}{20}\log 2 \le \log 31.
$$

The proof applies `PI.PrimeLogOverPWork.le_log_of_pow_le` with $p=31$, $a=99$, $b=20$, checking $0<20$ and $2^{99}\le 31^{20}$ numerically. Coercion simplification and linear arithmetic give the displayed inequality.

**D22. `PI.PrimeLogOverPWork.S_1`**

$$
S(1)=0.
$$

For the evaluations D22–D27 the module uses two auxiliary facts: $S(0)=0$, and for every natural $n$,

$$
S(n+1)=S(n)+
\begin{cases}
\dfrac{\log(n+1)}{n+1}, & n+1 \text{ prime},\\[1ex]
0, & n+1 \text{ not prime}.
\end{cases}
$$

These are obtained from the finite-sum definition of $S$ by filtering the prime condition and splitting the interval at the new endpoint. For $S(1)$, apply the recurrence with $n=0$, using that $1$ is not prime, and use $S(0)=0$.

**D23. `PI.PrimeLogOverPWork.S_2`**

$$
S(2)=\frac{\log 2}{2}.
$$

Using the recurrence with $n=1$ and the fact that $2$ is prime, $S(2)=S(1)+\log 2/2$. D22 gives $S(1)=0$, hence the stated equality.

**D24. `PI.PrimeLogOverPWork.S_4`**

$$
S(4)=\frac{\log 2}{2}+\frac{\log 3}{3}.
$$

Iterating the recurrence through $4$, the primes $2$ and $3$ contribute $\log 2/2$ and $\log 3/3$, while $4$ is not prime and contributes $0$.

**D25. `PI.PrimeLogOverPWork.S_10`**

$$
S(10)=
\frac{\log 2}{2}+\frac{\log 3}{3}+\frac{\log 5}{5}+\frac{\log 7}{7}.
$$

Iterating the recurrence through $10$, the primes at most $10$ are $2,3,5,7$; all other integers contribute $0$.

**D26. `PI.PrimeLogOverPWork.S_30`**

$$
S(30)=
\frac{\log 2}{2}+\frac{\log 3}{3}+\frac{\log 5}{5}+\frac{\log 7}{7}
+\frac{\log 11}{11}+\frac{\log 13}{13}+\frac{\log 17}{17}
+\frac{\log 19}{19}+\frac{\log 23}{23}+\frac{\log 29}{29}.
$$

Iterating the recurrence through $30$, the primes at most $30$ are $2,3,5,7,11,13,17,19,23,29$; all other integers contribute $0$.

**D27. `PI.PrimeLogOverPWork.S_63`**

$$
S(63)=
\frac{\log 2}{2}+\frac{\log 3}{3}+\frac{\log 5}{5}+\frac{\log 7}{7}
+\frac{\log 11}{11}+\frac{\log 13}{13}+\frac{\log 17}{17}
+\frac{\log 19}{19}+\frac{\log 23}{23}+\frac{\log 29}{29}
+\frac{\log 31}{31}+\frac{\log 37}{37}+\frac{\log 41}{41}
+\frac{\log 43}{43}+\frac{\log 47}{47}+\frac{\log 53}{53}
+\frac{\log 59}{59}+\frac{\log 61}{61}.
$$

Iterating the recurrence through $63$, the primes at most $63$ are $2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61$; all other integers contribute $0$. The proof uses the same recurrence and numerical primality checks, under a larger heartbeat limit.

**D28. `PI.PrimeLogOverPWork.S_le_1_1`**

$$
S(1)\le \log 1.
$$

The proof rewrites $S(1)=0$ using D22 and rewrites $\log 1=0$. The inequality is then $0\le0$.

**D29. `PI.PrimeLogOverPWork.S_le_2_2`**

$$
S(2)\le \log 2.
$$

The proof rewrites $S(2)=\log 2/2$ using D23. It also uses $\log 2>0$, since $2>1$. Linear arithmetic then gives $\log 2/2\le \log 2$.

**D30. `PI.PrimeLogOverPWork.S_le_3_4`**

$$
S(4)\le \log 3.
$$

The proof rewrites $S(4)=\log 2/2+\log 3/3$ using D24. It uses $\log 2>0$ and the lower bound D18, $\frac{31}{20}\log 2\le \log 3$. Linear arithmetic combines these to give $\log 2/2+\log 3/3\le \log 3$.

**D31. `PI.PrimeLogOverPWork.S_le_5_10`**

$$
S(10)\le \log 5.
$$

The proof rewrites $S(10)$ using D25. It uses $\log 2>0$, the lower bound D19 for $\log 5$, and the upper bounds D1 for $\log 3$ and D3 for $\log 7$. Linear arithmetic combines all terms to give the stated inequality.

**D32. `PI.PrimeLogOverPWork.S_le_11_30`**

$$
S(30)\le \log 11.
$$

The proof rewrites $S(30)$ using D26. It uses $\log 2>0$, the lower bound D20 for $\log 11$, and the upper bounds D1, D2, D3, D5, D6, D7, D8, D9 for $\log 3,\log 5,\log 7,\log 13,\log 17,\log 19,\log 23,\log 29$, respectively. Linear arithmetic combines them.

**D33. `PI.PrimeLogOverPWork.S_le_31_63`**

$$
S(63)\le \log 31.
$$

The proof rewrites $S(63)$ using D27. It uses $\log 2>0$, the lower bound D21 for $\log 31$, and the upper bounds D1, D2, D3, D4, D5, D6, D7, D8, D9, D11, D12, D13, D14, D15, D16, D17 for $\log 3,\log 5,\log 7,\log 11,\log 13,\log 17,\log 19,\log 23,\log 29,\log 37,\log 41,\log 43,\log 47,\log 53,\log 59,\log 61$, respectively. Linear arithmetic combines them.

**D34. `PI.PrimeLogOverPWork.S_le_of_block`**

For natural numbers $a,b,n$, assume $0<a$, $S(b)\le \log a$, $a\le n$, and $n\le b$. Then

$$
S(n)\le \log n.
$$

The parameters $a,b,n$ are implicit parameters of the theorem; the four hypotheses are explicit. The proof first converts $0<a$ and $a\le n$ to real inequalities. From $n\le b$, monotonicity of $S$, `PI.PrimeLogOverPWork.S_mono`, gives $S(n)\le S(b)$. The hypothesis $S(b)\le \log a$ then gives $S(n)\le \log a$. Finally, since $0<a$ and $a\le n$, monotonicity of the real logarithm gives $\log a\le \log n$. The proof chains these inequalities.

**D35. `PI.PrimeLogOverPWork.S_le_small`**

For every natural number $n$, if $1\le n$ and $n\le 63$, then

$$
S(n)\le \log n.
$$

The proof proceeds by cases on the size of $n$. If $n\le1$, it applies D34 with $(a,b)=(1,1)$, using D28. If $n\le2$ but not $n\le1$, it applies D34 with $(a,b)=(2,2)$, using D29. If $n\le4$ but not $n\le2$, it applies D34 with $(a,b)=(3,4)$, using D30. If $n\le10$ but not $n\le4$, it applies D34 with $(a,b)=(5,10)$, using D31. If $n\le30$ but not $n\le10$, it applies D34 with $(a,b)=(11,30)$, using D32. In the remaining case, $n\le63$ and $n>30$, so it applies D34 with $(a,b)=(31,63)$, using D33. The lower side conditions $a\le n$ are obtained from the negated previous cases and the current upper bound by elementary natural-number arithmetic.
