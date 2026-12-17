---
module: "src/Formalism/LogFactorialIndices/SignedSubspaceIndex/SumInterlacedBoundFails.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies the real function
$$
\phi(u)=u\log u-u
$$
on the positive real line, together with the convention $\phi(0)=0$ that matches the value used at the origin. The central idea is to control differences of sums of $\phi$ at interlaced arguments by the endpoint values of an alternating sum, and then to estimate those endpoints using elementary logarithm inequalities. The main result is an interlacing bound for such sums. The module also introduces a shifted monotone regularization of $\phi$ and an auxiliary integer-indexed function.

## 1. Elementary estimates for $\phi$

We use the natural logarithm.

**Lemma 1.** $\phi(0)=0$.

**Lemma 2.** If $x\ge 0$, then $-1\le \phi(x)$.

*Proof.* For $x=0$ this is Lemma 1. For $x>0$, apply the standard inequality
$$
\log z\le z-1 \qquad (z>0)
$$
to $z=1/x$. Multiplying by $x>0$ gives
$$
-x\log x\le 1-x,
$$
hence $x\log x-x\ge -1$, i.e. $\phi(x)\ge -1$. Here the hypothesis $x>0$ is used both to apply the logarithm inequality and to multiply the inequality by $x$. $\square$

**Lemma 3.** If $0<a\le b$, then
$$
(b-a)\log a\le \phi(b)-\phi(a).
$$

*Proof.* Since $a>0$ and $a\le b$, also $b>0$. Apply $\log z\le z-1$ to $z=a/b>0$:
$$
\log(a/b)\le \frac{a}{b}-1.
$$
Multiplying by $b>0$ and using $\log(a/b)=\log a-\log b$ gives
$$
b\log a-b\log b\le a-b.
$$
Rearranging yields
$$
(b-a)\log a\le (b\log b-b)-(a\log a-a)=\phi(b)-\phi(a).
$$
The positivity $a>0$ and the inequality $a\le b$ are used to ensure $b>0$ and that $a/b$ is positive. $\square$

**Lemma 4.** If $1\le a\le b$, then $\phi(a)\le \phi(b)$.

*Proof.* By Lemma 3, $(b-a)\log a\le \phi(b)-\phi(a)$. Since $a\ge 1$, we have $\log a\ge 0$, and since $a\le b$, we have $b-a\ge 0$. Hence $(b-a)\log a\ge 0$, so $\phi(a)\le \phi(b)$. The hypothesis $1\le a$ supplies both $a>0$ and $\log a\ge 0$. $\square$

**Lemma 5.** If $t\ge 3$, then $1\le \log t$.

*Proof.* Since $e<3\le t$, we have $0<e<t$. The logarithm is increasing on positive reals: if $0<p\le q$, then $\log p\le \log q$. Therefore
$$
1=\log e\le \log t.
$$
The numerical bound $e<3$ is the only external numerical input. $\square$

## 2. An alternating-sum bound

**Theorem 6.** Let $\alpha$ be a preorder and let $f:\alpha\to\mathbb R$ be monotone. Let $k\in\mathbb N$, let $a_0,\dots,a_k\in\alpha$, and let $b_0,\dots,b_{k-1}\in\alpha$. Suppose that for every $0\le i<k$,
$$
b_i\le a_i \quad\text{and}\quad a_{i+1}\le b_i.
$$
Then
$$
f(a_k)\le \sum_{i=0}^{k} f(a_i)-\sum_{i=0}^{k-1} f(b_i)\le f(a_0).
$$

*Proof.* Proceed by induction on $k$. For $k=0$, the sum over $b$ is empty, and the inequalities reduce to $f(a_0)\le f(a_0)\le f(a_0)$.

Assume the result for $k$, and consider data $a_0,\dots,a_{k+1}$ and $b_0,\dots,b_k$ satisfying the comparison hypotheses. Apply the induction hypothesis to the first $k+1$ elements $a_0,\dots,a_k$ and the first $k$ elements $b_0,\dots,b_{k-1}$. Let
$$
E=\sum_{i=0}^{k} f(a_i)-\sum_{i=0}^{k-1} f(b_i).
$$
The induction hypothesis gives
$$
f(a_k)\le E\le f(a_0).
$$
The last comparison hypothesis says $b_k\le a_k$ and $a_{k+1}\le b_k$. By monotonicity of $f$,
$$
f(b_k)\le f(a_k)\quad\text{and}\quad f(a_{k+1})\le f(b_k).
$$
The new difference is
$$
E+f(a_{k+1})-f(b_k).
$$
For the lower bound, since $f(b_k)\le f(a_k)\le E$, we have
$$
f(a_{k+1})\le E+f(a_{k+1})-f(b_k).
$$
For the upper bound, since $f(a_{k+1})\le f(b_k)$,
$$
E+f(a_{k+1})-f(b_k)\le E\le f(a_0).
$$
Thus the induction step is complete. $\square$

## 3. The shifted monotone function

Define
$$
\psi(x)=\phi(\max\{x,1\}) \qquad (x\in\mathbb R).
$$

**Lemma 7.** The function $\psi$ is monotone.

*Proof.* If $x\le y$, then $\max\{x,1\}\le \max\{y,1\}$. Both numbers $\max\{x,1\}$ and $\max\{y,1\}$ are at least $1$, so Lemma 4 applies and gives
$$
\psi(x)=\phi(\max\{x,1\})\le \phi(\max\{y,1\})=\psi(y).
$$
The hypothesis of Lemma 4 is met because both arguments are at least $1$. $\square$

**Lemma 8.** For every real $x$, $-1\le \psi(x)$.

*Proof.* Since $\max\{x,1\}\ge 1\ge 0$, Lemma 2 applied to $\max\{x,1\}$ gives
$$
-1\le \phi(\max\{x,1\})=\psi(x).
$$
$\square$

## 4. The interlacing bound

For $k\in\mathbb N$, real numbers $c_0,\dots,c_k$, real numbers $d_0,\dots,d_{k-1}$, and $S\in\mathbb R$, say that the data satisfy the **interlacing condition** (`Interlaced`) if
$$
0\le c_i\le S \quad (0\le i\le k)
\qquad\text{and}\qquad
c_{i+1}\le d_i\le c_i \quad (0\le i<k).
$$
The theorem establishes the following assertion.

For every $k\in\mathbb N$, every real numbers $c_0,\dots,c_k$, every real numbers $d_0,\dots,d_{k-1}$, and every $S,w\in\mathbb R$, if the interlacing condition holds and $1\le w$, then
$$
\left\lvert
\sum_{i=0}^{k}\phi(w+c_i)
-
\sum_{i=0}^{k-1}\phi(w+d_i)
\right\rvert
\le
(w+2S)\log(w+S+2).
$$

*Proof.* Assume the hypotheses. From $0\le c_0\le S$ we get $0\le S$. Since $w\ge 1$, every $w+c_i\ge 1$ and every $w+d_i\ge w+c_{i+1}\ge 1$. Moreover, $c_{i+1}\le d_i\le c_i$ gives the comparisons needed to apply Theorem 6 to the monotone function $\psi$ and the sequences
$$
a_i=w+c_i\quad (0\le i\le k),
\qquad
b_i=w+d_i\quad (0\le i<k).
$$
Applying Theorem 6 gives
$$
\psi(w+c_k)
\le
\sum_{i=0}^{k}\psi(w+c_i)
-
\sum_{i=0}^{k-1}\psi(w+d_i)
\le
\psi(w+c_0).
$$
Since all arguments are at least $1$, $\psi$ agrees with $\phi$ on them. Therefore, writing
$$
D=\sum_{i=0}^{k}\phi(w+c_i)-\sum_{i=0}^{k-1}\phi(w+d_i),
$$
we obtain
$$
\phi(w+c_k)\le D\le \phi(w+c_0).
$$

For the lower bound on $D$, Lemma 2 gives
$$
-1\le \phi(w+c_k)\le D.
$$
For the upper bound, $c_0\le S$ gives $w+c_0\le w+S$, and we already have $1\le w+c_0$. Hence Lemma 4 yields
$$
\phi(w+c_0)\le \phi(w+S).
$$
Let
$$
L=\log(w+S+2).
$$
Since $w\ge 1$ and $S\ge 0$, we have $w+S+2\ge 3$, so Lemma 5 gives $L\ge 1$. Also $w+S>0$ and $w+S\le w+S+2$, so the monotonicity of the logarithm gives
$$
\log(w+S)\le L.
$$
Therefore
$$
\phi(w+S)
=(w+S)\log(w+S)-(w+S)
\le (w+S)L-(w+S)
=(w+S)(L-1).
$$
Moreover,
$$
(w+2S)L-(w+S)(L-1)=SL+w+S\ge 0,
$$
because $S\ge 0$, $L\ge 1$, and $w\ge 1$. Thus
$$
\phi(w+S)\le (w+2S)L.
$$
Consequently
$$
D\le \phi(w+c_0)\le \phi(w+S)\le (w+2S)L.
$$
On the other hand, $w+2S\ge 1$ and $L\ge 1$, so $(w+2S)L\ge 1$. From $D\ge -1$ we get
$$
-(w+2S)L\le -1\le D.
$$
Combining the two inequalities yields
$$
\lvert D\rvert\le (w+2S)\log(w+S+2),
$$
which is the desired interlacing bound. The hypotheses $1\le w$ and $0\le S$ are used to ensure the logarithm arguments are positive and at least $3$, and to guarantee the final bound is at least $1$. $\square$

## 5. An auxiliary function

Finally, define $\chi:\mathbb N\to\mathbb R$ by
$$
\chi(n)=
\begin{cases}
-1, & n=0,\\
0, & n\ge 1.
\end{cases}
$$
No further properties of $\chi$ are proved in the module.
