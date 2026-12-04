---
module: "src/Formalism/LogVandermondeBounds/LogRatioUpperBound.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.plusSign", "Formalism.LogVandermondeBounds.StandardLattice.nBetween", "Formalism.LogVandermondeBounds.StandardLattice.dTau"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "09701649fe0b8459c76ed23b85ba3ec6406a56683a2e7aaa01ddff0fe3f56401", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 1, "verified": 3, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.LogVandermondeBounds.StandardLattice` and uses finite-set notation. There are no ambient section variables. All quantified objects are of the concrete types $\mathbb N$, $\mathbb R$, or $\mathrm{Bool}$; there are no universe-polymorphic parameters.

Throughout, `range n` denotes $\{0,1,\dots,n-1\}$, `Ico a b` denotes the natural numbers $c$ with $a\le c<b$, and `Ioo a b` denotes the natural numbers $c$ with $a<c<b$. Natural subtraction is truncated at $0$, and natural division is floor division. Products over finite sets are $1$ when the index set is empty. The symbols $\log,\exp,\pi,\sqrt{\cdot}$ denote the real logarithm, exponential, pi, and square root. A natural-number exponent denotes an ordinary natural power; a real-number exponent denotes a real power.

The first two definitions are computable, the third is noncomputable, and the fourth is a proposition.

---

## D1. `Formalism.LogVandermondeBounds.StandardLattice.plusSign`

For explicit natural numbers $k,i$, this defines a Boolean-valued function

$$
plusSign(k,i):\mathrm{Bool}.
$$

It is the truth value of the proposition

$$
i<k-1
  \quad\text{or}\quad
  (i-(k-1))\bmod 2=0,
$$

where $k-1$ and $i-(k-1)$ are truncated natural subtractions, and the remainder is taken modulo $2$. Thus $plusSign(k,i)$ is true exactly when this proposition holds, and false otherwise.

---

## D2. `Formalism.LogVandermondeBounds.StandardLattice.nBetween`

For explicit natural numbers $k,a,b$, this defines a natural number

$$
nBetween(k,a,b):\mathbb N.
$$

It is the cardinality of the finite set of natural numbers $c$ such that

$$
a<c<b
  \quad\text{and}\quad
  plusSign(k,c)\ne plusSign(k,a).
$$

In words, it counts the natural numbers strictly between $a$ and $b$ whose `plusSign` value at $k$ differs from the `plusSign` value of $a$.

---

## D3. `Formalism.LogVandermondeBounds.StandardLattice.dTau`

This is a noncomputable definition. For explicit natural numbers $k,m$ and an explicit function $\lambda:\mathbb N\to\mathbb R$, it defines a real number

$$
dTau(k,m,\lambda):\mathbb R.
$$

The definition is the quotient

$$
\frac{
  \displaystyle
  \prod_{a=0}^{k-1+m-1}
  \prod_{\substack{b=a+1\\ b<k-1+m\\ plusSign(k,b)=plusSign(k,a)}}
  \bigl(\lambda(a)-\lambda(b)+nBetween(k,a,b)\bigr)
}{
  \displaystyle
  \left(\prod_{i=0}^{k-1+\lfloor m/2\rfloor-1} i!\right)
  \left(\prod_{i=0}^{\lfloor m/2\rfloor-1} i!\right)
}.
$$

Here $k-1$ is truncated natural subtraction, $\lfloor m/2\rfloor$ is natural division of $m$ by $2$, and the factorial $i!$ is the natural factorial cast to a real number. The inner product is restricted to those natural $b$ satisfying

$$
a+1\le b<k-1+m
  \quad\text{and}\quad
  plusSign(k,b)=plusSign(k,a).
$$

The value $nBetween(k,a,b)$ is regarded as a real number in the numerator. The denominator is the product of two factorial products, over the initial ranges of lengths $k-1+\lfloor m/2\rfloor$ and $\lfloor m/2\rfloor$.

---

## D4. `Formalism.LogVandermondeBounds.StandardLattice.LogRatioUpperBound`

This defines a proposition with no explicit parameters. It asserts the following.

For all real numbers $\varepsilon,C_0,C_3$, if

$$
0<\varepsilon,\qquad
  \varepsilon<\frac1{52},\qquad
  0\le C_0,\qquad
  1\le C_3,
$$

then there exists a real number $C$ such that for every real number $x$ with $1\le x$, setting

$$
L=x^\varepsilon,\qquad
  B=\exp(L),\qquad
  a=xB,
$$

the following statement holds.

For all natural numbers $f,m,k$, all real numbers $vE,\Delta,g_1,g_2$, all functions

$$
u,v,b,w:\mathbb N\to\mathbb N\to\mathbb R,
$$

all real numbers $Dstar,dstar,massk,massr,Isig,Ipi$, and all functions

$$
Lval,dsig:\mathbb N\to\mathbb R,
$$

if the following assumptions hold, in this order:

1. $1\le f$.
2. $2\le m$.
3. $m$ is even.
4. $2\le k$.
5. $(m:\mathbb R)^2L\le (k:\mathbb R)$.
6. $(k:\mathbb R)\le x^{C_0}$.
7. $\pi\le vE$.
8. $\log(vE)\le L$.
9. $1\le\Delta$.
10. $1\le g_1$.
11. $1\le g_2$.
12. $\log(g_1)\le C_0L$.
13. $\log(g_2)\le C_0L$.
14. For every natural number $\rho$, if $\rho<f$, then
    

$$
PlaceData(x,\Delta,a,B,k,m,u_\rho,v_\rho,b_\rho,w_\rho)
$$

    holds, and for all natural numbers $i,j$, if $i<j$ and $j<k$, then
    

$$
1\le u_\rho(i)-u_\rho(j).
$$

    Here $u_\rho(n)=u(\rho)(n)$, and similarly $v_\rho,b_\rho,w_\rho$ are the functions obtained by applying $v,b,w$ to $\rho$.
15. $0<massk$.
16. $0<massr$.
17. $0<Isig$.
18. $0<Ipi$.
19. For every natural number $M$ with
    

$$
k+1\le M<k-1+m+1,
$$

    one has
    

$$
0<Lval(M)
      \quad\text{and}\quad
      |\log(Lval(M))|\le f\log(\zeta_R(M)).
$$

20. The equality
    

$$
massr
      =
      massk\cdot
      \prod_{M=k+1}^{k-1+m}
      \left(
        \frac{
          \left(((M-1)!\cdot (vE/\pi)^M\right)^f
        }{
          \sqrt{(2vE)^f}
        }\cdot Lval(M)
      \right)
$$

    holds. Here $(M-1)!$ is the factorial of the truncated natural number $M-1$, cast to a real number; the exponent $M$ is a natural power; the exponent $f$ is a natural power; and the product is over natural $M$ with $k+1\le M<k-1+m+1$.
21. The inequality
    

$$
\frac{Isig}{Ipi}
      \le
      2^{2f}\cdot (g_1g_2)^{\frac{f\,m\,(2k+m-1)}{2}}
$$

    holds. In the exponent, $f$ and $m$ are cast to real numbers, the expression $2k+m-1$ is a truncated natural subtraction, and the outer exponent is a real exponent. The power $2^{2f}$ is a natural power.
22. The equality
    

$$
Dstar
      =
      massr\cdot Isig\cdot
      \prod_{\rho=0}^{f-1} dsig(\rho)
$$

    holds.
23. For every natural number $\rho$, if $\rho<f$, then
    

$$
0<dsig(\rho)
$$

    and
    

$$
dsig(\rho)
      \le
      4\cdot dTau(k,m,rowPar(k,v_\rho,b_\rho))
      \cdot
      \left(
        C_3
        \cdot (k-1+\lfloor m/2\rfloor)
        \cdot \lfloor m/2\rfloor
        \cdot (k-1+m)
        \cdot (v_\rho(0)+b_\rho(m-1))
      \right)^{(k-1+\lfloor m/2\rfloor)\lfloor m/2\rfloor}.
$$

    Here the factors involving $k,m$ are cast to real numbers, the exponent is a natural number, $m-1$ is truncated natural subtraction, and $rowPar$ is the earlier reference function.
24. The equality
    

$$
dstar
      =
      massk\cdot Ipi\cdot
      \prod_{\rho=0}^{f-1} dimVN(u_\rho,k)
$$

    holds.

Under all these assumptions, the conclusion is

$$
\frac{1}{f\,k}\log\!\left(\frac{Dstar}{dstar}\right)
  \le
  C\,m\,L,
$$

where $f,k,m$ are cast to real numbers in the displayed fraction and product. This completes the definition of the proposition `LogRatioUpperBound`.
