---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/PrimesInProgressionCountLowerBound.lean"
declarations: ["Formalism.HermitianLattices.GL2PrimeSums.shortIntervalLowerBound", "Formalism.HermitianLattices.GL2PrimeSums.primesInProgressionCountLowerBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ec1633c44d648faadd838b750d150013e17d5850eb5d866456a1a32d0fc4f5dd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.HermitianLattices.GL2PrimeSums`. It opens the standard namespaces for finite sets, filters, and topology, but introduces no new local notation and no ambient variables or global hypotheses. All quantifiers occurring in the two public theorems are local. The numbers involved are the usual real, complex, natural, and integer types; no universe-polymorphic type variables occur. The two public declarations are propositions, and their logical content is unaffected by the noncomputable marking of the surrounding section.

The module also contains several private auxiliary lemmas, but the public declarations listed below are the two theorems.

## D1. `Formalism.HermitianLattices.GL2PrimeSums.shortIntervalLowerBound`

This theorem has no explicit arguments. It asserts the proposition `ShortIntervalLowerBound`. Unfolded, the statement is as follows.

For every positive real $C_0,C_r,c_r,c_b>0$, there exist real numbers $C_0'$ and $c$ such that

$$
C_0\le C_0',\qquad c>0,
$$

and such that for every real $B,G,\beta$, every integer $\theta$, and every pair of functions

$$
\pi_1,\pi_2:\mathbb R\to\mathbb N,
$$

the following hypotheses imply the stated conclusions:

1. $4\le B$;
2. $1\le G$;
3. $G\le B$;
4. $\theta\in\{-1,0,1\}$;
5. if $\theta\ne0$, then
   

$$
\frac12\le \beta,\qquad \beta<1,\qquad
   \frac{c_b}{B^2\log B}\le 1-\beta;
$$

6. for every $Y\ge1$,
   

$$
\pi_2(Y)\le 2\sqrt Y
$$

   (with $\pi_2(Y)$ viewed as a real number);
7. for every real $Y$ with $B^{C_0}\le Y$,
   

$$
\left|G\bigl(\pi_1(Y)+\pi_2(Y)\bigr)-\operatorname{Emain}(\theta,\beta,Y)\right|
   \le
   \operatorname{rhoErr}(C_r,c_r,B,Y)\operatorname{Emain}(\theta,\beta,Y),
$$

   again viewing $\pi_1(Y),\pi_2(Y)$ as real numbers.

Under these hypotheses, for every real $X$ with

$$
B^{C_0'}\le X,
$$

the theorem concludes two facts:

$$
c\,B^{-5}\frac{X}{\log X}\le \operatorname{Emain}(\theta,\beta,X),
$$

and for every real $h$ satisfying

$$
h\le1,\qquad
\operatorname{rhoErr}(C_r,c_r,B,X)\le \frac h{100},\qquad
B^7\le hX^{1/3},
$$

one has

$$
c\,h\,B^{-6}\frac{X}{\log X}
\le
\pi_1\bigl(X(1+h)\bigr)-\pi_1(X).
$$

All powers such as $B^{-5},B^{-6},B^{C_0'},X^{1/3}$ are real powers, and the values of $\pi_1,\pi_2$ in arithmetic expressions are coerced to real numbers. The functions $\operatorname{Emain}$ and $\operatorname{rhoErr}$ are the reference-defined functions.

For the proof, the module chooses

$$
C_0'=\max\left(C_0,\;60+\frac2{c_b}\right),
\qquad
c=\frac1{100}.
$$

Then $C_0\le C_0'$ and $c>0$. Given the data above, since $B\ge4$ one has $B>0$ and $B\ge1$. From $X\ge B^{C_0'}$, the choice of $C_0'$ gives both $X\ge B^{60}$ and $X\ge B^{C_0}$. Hence the approximation hypothesis, originally stated for $Y\ge B^{C_0}$, applies in particular for every $Y\ge X$.

The proof splits according to whether $\theta=0$.

If $\theta=0$, the definition of $\operatorname{Emain}$ shows that $\operatorname{Emain}(0,\beta,Y)$ is independent of $\beta$. The proof replaces $\beta$ by $3/4$, which satisfies $1/2\le3/4<1$, and for which the special condition for $\theta=1$ is vacuous. It then applies two earlier private estimates:

- A lower-bound estimate for $\operatorname{Emain}$: under the hypotheses $\theta\in\{-1,0,1\}$, $B\ge4$, $1/2\le\beta<1$, the condition
  

$$
\theta=1\implies \frac2{B^2}\le(1-\beta)\log X,
$$

  and $X\ge B^{60}$, one has
  

$$
\frac1{100}B^{-5}\frac X{\log X}\le \operatorname{Emain}(\theta,\beta,X).
$$

- An interval-count estimate: under the same structural hypotheses, together with $C_r,c_r>0$, $1\le G\le B$, the bound on $\pi_2$, the approximation hypothesis for all $Y\ge X$, and the three hypotheses on $h$, one has
  

$$
\frac1{100}hB^{-6}\frac X{\log X}
  \le
  \pi_1\bigl(X(1+h)\bigr)-\pi_1(X).
$$

These give exactly the two required conclusions with $c=1/100$.

If $\theta\ne0$, the hypothesis on $\beta$ gives

$$
\frac12\le\beta,\qquad \beta<1,\qquad
\frac{c_b}{B^2\log B}\le1-\beta.
$$

Using $C_0'\ge60+2/c_b$, $X\ge B^{C_0'}$, and $B\ge1$, the proof derives the needed special condition

$$
\theta=1\implies \frac2{B^2}\le(1-\beta)\log X.
$$

Then the same two private estimates apply and give the two conclusions.

The private lower-bound estimate is obtained from the derivative of $\operatorname{Emain}$, monotonicity of $\operatorname{Li}$, and a choice of a weight $W$ between $1/(2B^2)$ and $1$ controlling $1-\theta t^{\beta-1}$. The interval-count estimate compares $\operatorname{Emain}$ at $X$ and at $X(1+h)$, uses monotonicity of $\operatorname{rhoErr}$, and uses the bound $\operatorname{Li}(Y)\le3Y/\log Y$ for large $Y$.

## D2. `Formalism.HermitianLattices.GL2PrimeSums.primesInProgressionCountLowerBound`

This theorem also has no explicit arguments. It asserts the proposition `PrimesInProgressionCountLowerBound`. Unfolded, the statement is as follows.

For every real $C_0,C_r,c_r,c>0$, if the reference-defined proposition

$$
\operatorname{PrimesAPInterval}(C_0,C_r,c_r,c)
$$

holds, then for every real $\varepsilon$ with $0<\varepsilon<1$, there exists a real $x_0$ such that for every real $x$ with $x_0\le x$, every pair of natural numbers $m_0,a_0$ with

$$
3\le m_0,\qquad \gcd(a_0,m_0)=1,
$$

and every real $X>0$, if

$$
\frac14(\log x)^2\log m_0\le\log X
$$

and

$$
x^{\varepsilon/6}\le\log X,
$$

then

$$
X^{9/10}\le \bigl|\operatorname{PP}(m_0,a_0,X)\bigr|.
$$

Here $\operatorname{PP}(m_0,a_0,X)$ is the reference-defined finite set of primes $q$ with

$$
\lfloor\sqrt X\rfloor<q\le\lfloor X\rfloor
$$

and $q\equiv a_0\pmod{m_0}$. The cardinality is viewed as a real number, and the exponents $9/10$ and $\varepsilon/6$ are real powers.

For the proof, the module first invokes a private counting lemma. That lemma says: given positive $C_0,C_r,c_r,c$ and $\operatorname{PrimesAPInterval}(C_0,C_r,c_r,c)$, there exist real $K_0,L_0$ with $K_0\ge0$ such that for all natural $m,a$ with $3\le m$ and $\gcd(a,m)=1$, and for all real $X>0$, if

$$
L_0\le\log X
$$

and

$$
K_0\log(4m)\le\log X,
$$

then

$$
X^{9/10}\le \bigl|\operatorname{PP}(m,a,X)\bigr|.
$$

The private counting lemma is proved by taking

$$
K=\max\left(\max(2C_0,400C_r/c_r),120\right),
\qquad
L=\max\left(\max\left(3,2(200C_r/c_r)^2\right),1600/c\right),
$$

and then for a given $m,a,X$ applying $\operatorname{PrimesAPInterval}$ with $Y=X/2$ and $h=1$. The auxiliary choices ensure that the hypotheses of the interval estimate hold, that the error term $\operatorname{rhoErr}$ is at most $1/100$, and that the resulting lower bound on the number of primes in $(X/2,X]$ dominates $X^{9/10}$. Since $\sqrt X\le X/2$ for large $X$, the finite set $\operatorname{PP}(m,a,X)$ contains that prime interval, giving the stated count.

Using this private counting lemma, the proof of the theorem chooses

$$
x_0=\exp\left(\max\left(12K_0+1,\frac{6L_0}{\varepsilon}\right)\right).
$$

For $x\ge x_0$, put $L=\log x$. Then

$$
L\ge12K_0+1,\qquad L\ge\frac{6L_0}{\varepsilon}.
$$

The second inequality and $x^{\varepsilon/6}\le\log X$ imply

$$
L_0\le \frac{\varepsilon L}{6}\le x^{\varepsilon/6}\le\log X,
$$

so the first hypothesis of the private counting lemma holds.

For the second hypothesis, $m_0\ge3$ gives $\log m_0\ge0$ and

$$
\log(4m_0)\le3\log m_0.
$$

Also $L\ge12K_0+1$ and $K_0\ge0$ imply $12K_0\le L^2$. Combining this with

$$
\frac14L^2\log m_0\le\log X
$$

gives

$$
K_0\log(4m_0)
\le K_0\cdot3\log m_0
\le \frac{L^2}{4}\log m_0
\le\log X.
$$

Thus the private counting lemma applies to $m_0,a_0,X$, yielding

$$
X^{9/10}\le \bigl|\operatorname{PP}(m_0,a_0,X)\bigr|.
$$

This proves the theorem.
