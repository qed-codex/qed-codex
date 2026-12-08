---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/FiltrationCocycleLiftCriterion.lean"
declarations: ["Formalism.MainNotions.GlobalTheoryTheory.abelian₂", "Formalism.MainNotions.GlobalTheoryTheory.logDerivativeAtOne", "Formalism.MainNotions.GlobalTheoryTheory.cn", "Formalism.MainNotions.GlobalTheoryTheory.zz", "Formalism.MainNotions.GlobalTheoryTheory.X1", "Formalism.MainNotions.GlobalTheoryTheory.X2", "Formalism.MainNotions.GlobalTheoryTheory.IsRealChar", "Formalism.MainNotions.GlobalTheoryTheory.Induces", "Formalism.MainNotions.GlobalTheoryTheory.kron2", "Formalism.MainNotions.GlobalTheoryTheory.kronSym", "Formalism.MainNotions.GlobalTheoryTheory.kron", "Formalism.MainNotions.GlobalTheoryTheory.chDir", "Formalism.MainNotions.GlobalTheoryTheory.psDir", "Formalism.MainNotions.GlobalTheoryTheory.chi8", "Formalism.MainNotions.GlobalTheoryTheory.IsCharED", "Formalism.MainNotions.GlobalTheoryTheory.oddQS", "Formalism.MainNotions.GlobalTheoryTheory.NE"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f33dcc8affc2e30e9708a4f4304dc74ba09b5221a466d1c93618733f90678455", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 27, "undecided": 6, "verified": 17, "wrong": 4}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.MainNotions.GlobalTheoryTheory`, with `Formalism.BasicNotions` opened. There are no ambient variables or typeclass assumptions fixed once for all declarations; each declaration introduces its own parameters. The whole module is marked noncomputable. The definitions D5 and D6 use classical choice to make case distinctions on whether a Dirichlet character is trivial.

The types $\mathbb N,\mathbb Z,\mathbb R,\mathbb C$, `ZMod N`, `Fin 4`, and `DirichletCharacter ℂ N` are ordinary types in `Type`. The parameter $D$ in D22–D25 has type `Formalism.BasicNotions.D7`, which is a structure in `Type 1`. Standard notation is used for finite intervals `Icc`, `Ioc`, the natural floor $\lfloor\cdot\rfloor_+$, maximum, absolute value, real and imaginary parts of complex numbers, the complex derivative `deriv`, and filter convergence. The symbol $\Lambda$ denotes the von Mangoldt function `ArithmeticFunction.vonMangoldt`, and $\gamma$ denotes `Real.eulerMascheroniConstant`.

### D1. `Formalism.MainNotions.GlobalTheoryTheory.abelian₂`

This is an abbreviation. For each explicit natural number $n$, it defines a real number

$$
\mathrm{abelian}_2(n)=(\Lambda(n):\mathbb R),
$$

the real cast of the von Mangoldt value at $n$. There are no hypotheses.

### D2. `Formalism.MainNotions.GlobalTheoryTheory.logDerivativeAtOne`

For an implicit natural number $N$ with a `NeZero N` assumption, and an explicit Dirichlet character $\chi$ modulo $N$ with values in $\mathbb C$, this defines a complex number

$$
\operatorname{logDerivativeAtOne}(\chi)
=
\frac{\operatorname{deriv}(\mathrm{LFunction}(\chi))(1)}
     {\mathrm{LFunction}(\chi)(1)}.
$$

Thus it is the derivative at $1$ of the complex $L$-function of $\chi$, divided by its value at $1$.

### D3. `Formalism.MainNotions.GlobalTheoryTheory.G`

For an explicit real number $y$, this defines a real number

$$
G(y)
=
\sum_{n=1}^{\lfloor y\rfloor_+}
\Lambda(n)\max\left(\frac yn-1,0\right)
-
y\left(\log y-1-\gamma\right).
$$

The sum is over the finite interval $1\le n\le \lfloor y\rfloor_+$. There are no hypotheses on $y$.

### D4. `Formalism.MainNotions.GlobalTheoryTheory.sumLamChi`

For an implicit natural number $N$, an explicit Dirichlet character $\chi$ modulo $N$ with complex values, and an explicit real number $y$, this defines a complex number

$$
\sum_{n=1}^{\lfloor y\rfloor_+}
(\Lambda(n):\mathbb C)\,
\chi(n \bmod N)\,
\left(\max\left(\frac yn-1,0\right):\mathbb C\right).
$$

No nonzero assumption on $N$ is made.

### D5. `Formalism.MainNotions.GlobalTheoryTheory.gChi`

For an implicit natural number $N$ with `NeZero N`, an explicit Dirichlet character $\chi$ modulo $N$, and an explicit real number $y$, this defines a complex number. If $\chi$ is the trivial character, the value is the complex cast of $G(y)$. Otherwise it is

$$
\operatorname{sumLamChi}(\chi,y)
+
(y:\mathbb C)\,
\operatorname{logDerivativeAtOne}(\chi).
$$

The definition uses classical logic to decide whether $\chi=1$.

### D6. `Formalism.MainNotions.GlobalTheoryTheory.psi0`

For an implicit natural number $N$, an explicit Dirichlet character $\chi$ modulo $N$, and an explicit real number $u$, this defines a complex number

$$
\sum_{n=1}^{\lfloor u\rfloor_+}
(\Lambda(n):\mathbb C)\,
\chi(n\bmod N)
-
\begin{cases}
(u:\mathbb C), & \chi=1,\\
0, & \chi\ne 1.
\end{cases}
$$

The definition uses classical logic to make the trivial-character case distinction. No nonzero assumption on $N$ is made.

### D7. `Formalism.MainNotions.GlobalTheoryTheory.cn`

For explicit real $x$ and explicit natural $n$, this defines a real number

$$
\mathrm{cn}(x,n)=\Lambda(n)\min\left(1,\frac xn\right).
$$

Here $n$ is coerced into $\mathbb R$ in the quotient.

### D8. `Formalism.MainNotions.GlobalTheoryTheory.zz`

For explicit real $x$, this defines

$$
\mathrm{zz}(x)=x^{400},
$$

with natural-number exponent $400$.

### D9. `Formalism.MainNotions.GlobalTheoryTheory.X1`

For explicit real numbers $x$ and $\varepsilon$, this defines

$$
X1(x,\varepsilon)=\exp\left(x^{\varepsilon/5}\right),
$$

where the exponent $\varepsilon/5$ is a real exponent.

### D10. `Formalism.MainNotions.GlobalTheoryTheory.X2`

For explicit real numbers $x$ and $\varepsilon$, this defines

$$
X2(x,\varepsilon)
=
\exp\left(x^{\varepsilon/5}\,(\log x)^2\right),
$$

where $\log$ is the real logarithm and the outer exponent $2$ is a natural-number power.

### D11. `Formalism.MainNotions.GlobalTheoryTheory.IsRealChar`

For an implicit natural number $N$ and an explicit Dirichlet character $\chi$ modulo $N$, this is the proposition that for every residue $a\in \mathbb Z/N\mathbb Z$,

$$
\operatorname{Im}(\chi(a))=0.
$$

Equivalently, $\chi$ takes real values inside $\mathbb C$. No nonzero assumption on $N$ is made.

### D12. `Formalism.MainNotions.GlobalTheoryTheory.GoodFor`

For an explicit real number $Q$, an implicit natural number $N$ with `NeZero N`, and an explicit Dirichlet character $\chi$ modulo $N$, the proposition $\mathrm{GoodFor}(Q,\chi)$ says all of the following hold:

1. $\chi$ is primitive.
2. $\chi$ is real-valued, i.e. `IsRealChar χ`.
3. $N\le Q$, with $N$ regarded as a real number.
4. For every complex number $s$, if

$$
\operatorname{Re}(s)>1-\frac1{400}=\frac{399}{400}
\quad\text{and}\quad
|\operatorname{Im}(s)|\le Q,
$$

then the complex $L$-function value $\mathrm{LFunction}(\chi)(s)$ is nonzero.

### D13. `Formalism.MainNotions.GlobalTheoryTheory.Induces`

For an implicit natural number $N$, an explicit Dirichlet character $\chi$ modulo $N$, an explicit function $f:\mathbb N\to\mathbb C$, and an explicit natural number $M$, the proposition $\mathrm{Induces}(\chi,f,M)$ says:

1. $\chi$ is primitive.
2. For every natural number $a$ coprime to $M$,

$$
\chi(a\bmod N)=f(a).
$$

### D14. `Formalism.MainNotions.GlobalTheoryTheory.kron2`

For an explicit integer $D$, this defines an integer:

$$
\mathrm{kron2}(D)=
\begin{cases}
0, & D\equiv 0 \pmod 2,\\
1, & D\not\equiv 0\pmod 2 \text{ and } (D\equiv 1 \pmod 8 \text{ or } D\equiv 7\pmod 8),\\
-1, & \text{otherwise}.
\end{cases}
$$

Here the congruences use Lean’s integer remainder, so residues modulo $8$ are taken in $\{0,\dots,7\}$.

### D15. `Formalism.MainNotions.GlobalTheoryTheory.kronSym`

For explicit integer $D$ and explicit natural number $n$, let $v=n.\mathrm{factorization}(2)$ be the exponent of $2$ in $n$. Then

$$
\mathrm{kronSym}(D,n)
=
\left(\frac{D}{n/2^v}\right)
\,
\mathrm{kron2}(D)^v,
$$

where the first factor is the Jacobi symbol of $D$ and the odd part $n/2^v$ of $n$, and the second factor is the integer power of `kron2 D` with exponent $v$.

### D16. `Formalism.MainNotions.GlobalTheoryTheory.kron`

For explicit integer $D$ and explicit natural number $a$, this defines a complex number

$$
\mathrm{kron}(D,a)=(\mathrm{kronSym}(D,a):\mathbb C),
$$

the complex cast of `kronSym D a`.

### D17. `Formalism.MainNotions.GlobalTheoryTheory.chDir`

For explicit natural number $d$, this defines the function

$$
\mathrm{chDir}(d):\mathbb N\to\mathbb C,
\qquad
a\mapsto \mathrm{kron}(-(d:\mathbb Z),a).
$$

Thus $d$ is cast to an integer, negated, and then fed into `kron`.

### D18. `Formalism.MainNotions.GlobalTheoryTheory.psDir`

For explicit natural number $q$, this defines the function

$$
\mathrm{psDir}(q):\mathbb N\to\mathbb C,
\qquad
a\mapsto \mathrm{kron}(-(q:\mathbb Z),a).
$$

### D19. `Formalism.MainNotions.GlobalTheoryTheory.chi8`

This defines the function

$$
\mathrm{chi8}:\mathbb N\to\mathbb C,
\qquad
a\mapsto \mathrm{kron}(2,a).
$$

It has no parameters.

### D20. `Formalism.MainNotions.GlobalTheoryTheory.chi0`

For explicit natural numbers $q$ and $d$, this defines a function

$$
\mathrm{chi0}(q,d):\mathrm{Fin}\,4\to(\mathbb N\to\mathbb C).
$$

On the four elements $0,1,2,3\in \mathrm{Fin}\,4$, it is given by

$$
\begin{aligned}
\mathrm{chi0}(q,d)(0)(a)&=1,\\
\mathrm{chi0}(q,d)(1)(a)&=\mathrm{chDir}(d)(a),\\
\mathrm{chi0}(q,d)(2)(a)&=\mathrm{psDir}(q)(a),\\
\mathrm{chi0}(q,d)(3)(a)&=\mathrm{chDir}(d)(a)\,\mathrm{psDir}(q)(a).
\end{aligned}
$$

All values are complex.

### D21. `Formalism.MainNotions.GlobalTheoryTheory.IsCharE`

For explicit natural numbers $n,q,d$, an implicit natural number $N$, and an explicit Dirichlet character $\chi$ modulo $N$, the proposition $\mathrm{IsCharE}(n,q,d,\chi)$ says:

1. $\chi$ is primitive.
2. There exist $i\in\mathrm{Fin}\,4$ and an even Dirichlet character $\xi$ modulo $4n$ such that for every natural number $a$ coprime to $4nqd$,

$$
\chi(a\bmod N)=\mathrm{chi0}(q,d,i,a)\cdot \xi(a\bmod 4n).
$$

Here $\xi$ is a complex-valued Dirichlet character and “even” is the usual evenness property for Dirichlet characters.

### D22. `Formalism.MainNotions.GlobalTheoryTheory.IsCharED`

For an explicit object $D$ of type `Formalism.BasicNotions.D7`, an implicit natural number $N$, and an explicit Dirichlet character $\chi$ modulo $N$, the proposition $\mathrm{IsCharED}(D,\chi)$ says:

1. $\chi$ is primitive.
2. There exists a monoid homomorphism

$$
\psi:D.R.GG\to \mathbb C^\times
$$

such that for every natural number $a$ and every proof $h$ that $a$ is coprime to $D.host.condN$,

$$
\chi(a\bmod N)
=
\bigl(\psi(D.host.art(\mathrm{unitOfCoprime}(a,h))):\mathbb C\bigr).
$$

Here `unitOfCoprime a h` is the unit of $\mathbb Z/D.host.condN\mathbb Z$ represented by $a$, and `D.host.art` is the Artin map from units modulo $D.host.condN$ to $D.R.GG$.

### D23. `Formalism.MainNotions.GlobalTheoryTheory.oddQS`

For explicit $D$ of type `Formalism.BasicNotions.D7`, this defines the natural number

$$
\mathrm{oddQS}(D)=\mathrm{ordCompl}[2](D.host.QS),
$$

the $2$-order complement of $D.host.QS$, i.e. the part obtained by removing the $2$-primary factor.

### D24. `Formalism.MainNotions.GlobalTheoryTheory.BoxE`

For explicit $D$ of type `Formalism.BasicNotions.D7` and explicit real numbers $x$ and $\varepsilon$, the proposition $\mathrm{BoxE}(D,x,\varepsilon)$ says:

For every natural number $N$ with `NeZero N`, and every Dirichlet character $\chi$ modulo $N$, if $\mathrm{IsCharED}(D,\chi)$ and `IsRealChar χ` hold, then both of the following implications hold:

1. If $D.host.d\mid N$, then

$$
\mathrm{GoodFor}\!\left(
8\cdot(\mathrm{oddQS}(D):\mathbb R)\cdot X1(x,\varepsilon)\cdot X2(x,\varepsilon),
\chi
\right).
$$

2. If $D.host.q\mid N$ and $D.host.d\nmid N$, then

$$
\mathrm{GoodFor}\!\left(
8\cdot(\mathrm{oddQS}(D):\mathbb R)\cdot X1(x,\varepsilon),
\chi
\right).
$$

All products in the first arguments are real products, with `oddQS D` cast to $\mathbb R$.

### D25. `Formalism.MainNotions.GlobalTheoryTheory.NE`

For explicit $D$ of type `Formalism.BasicNotions.D7`, this defines the natural number

$$
\mathrm{NE}(D)=D.host.QS\cdot D.host.q\cdot D.host.d.
$$

### D26. `Formalism.MainNotions.GlobalTheoryTheory.TailSum`

For an implicit natural number $N$, an explicit Dirichlet character $\chi$ modulo $N$, an explicit real number $z$, and an explicit complex number $S$, the proposition $\mathrm{TailSum}(\chi,z,S)$ says that the sequence of partial sums

$$
M\mapsto
\sum_{n=\lfloor z\rfloor_+ + 1}^{M}
(\Lambda(n):\mathbb C)\,
\chi(n\bmod N)
\,
\frac{1}{n}
$$

converges to $S$ as $M\to\infty$ in the complex topology. More exactly, the sum is over the finite set `Ioc ⌊z⌋₊ M`, i.e. natural $n$ with $\lfloor z\rfloor_+ < n \le M$, and the convergence is $\mathrm{Filter.Tendsto}$ along `atTop` on $\mathbb N$ to `nhds S` on $\mathbb C$. No nonzero assumption on $N$ is made.

### D27. `Formalism.MainNotions.GlobalTheoryTheory.G_eq_Gfun`

For every explicit real number $y$, this theorem states

$$
G(y)=\mathrm{Gfun}(y),
$$

where `Gfun` is the referenced declaration `Formalism.BasicNotions.Gfun`.

The proof unfolds the definitions of `G` and `Gfun`. It compares the two finite sums over $1\le n\le \lfloor y\rfloor_+$. For each such $n$, the membership conditions give $n\ge1$ and $n\le\lfloor y\rfloor_+$, hence $n>0$ and $n\le y$. Therefore

$$
\frac yn-1\ge0,
$$

so

$$
\max\left(\frac yn-1,0\right)=\frac yn-1.
$$

Since `abelian₂ n` is exactly the real cast of the von Mangoldt value at $n$, the summands in the two sums agree term by term. After replacing the maximum by its equal value, the remaining real expressions are rearranged algebraically:

$$
-y(\log y-1-\gamma)
=
-y\log y+(1+\gamma)y.
$$

Thus the two sides are equal. The proof uses the definition of `G`, the referenced definition `Formalism.BasicNotions.Gfun`, the abbreviation `abelian₂`, elementary facts about finite sums and floors, the nonnegativity of $y/n-1$ on the summation range, and a final algebraic rearrangement. It does not use any of D2–D26.
