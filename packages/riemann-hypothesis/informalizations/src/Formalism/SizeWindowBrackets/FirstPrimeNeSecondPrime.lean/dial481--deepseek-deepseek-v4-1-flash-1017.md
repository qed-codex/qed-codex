---
module: "src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean"
declarations: ["Formalism.LFunctionChainParameters.characterSumData.sg", "Formalism.LFunctionChainParameters.characterSumData.sgc0", "Formalism.LFunctionChainParameters.characterSumData.partner", "Formalism.LFunctionChainParameters.characterSumData.ArithData", "Formalism.LFunctionChainParameters.characterSumData.HostFacts", "Formalism.LFunctionChainParameters.characterSumData.IsInert", "Formalism.LFunctionChainParameters.characterSumData.PartnerBij", "Formalism.LFunctionChainParameters.characterSumData.DCosetSingle"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2ab40795853dd2cb1cc6bae3c6f9893f57b935d8df64daf682759c9536d00b17", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 9, "verified": 8, "wrong": 7}
---

# Setting

All declarations are in the namespace `Formalism.LFunctionChainParameters.characterSumData`, inside a noncomputable section. The ambient object is a type $H$ in Lean’s `Type` (not an arbitrary universe), equipped with an additive commutative group structure, a `Fintype` instance, and decidable equality. All sums below are finite sums over the relevant finite types.

Let

$$
E_0=\mathbb Z/2\mathbb Z\times \mathbb Z/2\mathbb Z.
$$

An element of $E_0\times H$ is written as $((a,b),h)$ with $a,b\in\mathbb Z/2\mathbb Z$ and $h\in H$. The group structure on $E_0\times H$ is coordinatewise. The referenced definitions from `Formalism.D5` are used with their given meanings: `InPhi(g)` means that the first coordinate of the $E_0$-component is $0$, `cconj` is $((1,1),0)$, `topPl(t)` is $((0,0),t)$, and `thickPl(t)` is $((0,1),t)$. Also `PhiSet` is the finite set of all elements of $E_0\times H$ satisfying `InPhi`. The symbol `Λ` denotes the von Mangoldt function, `Gz` is the referenced real function, and `starRingEnd ℂ` denotes complex conjugation.

The module uses additive characters $\operatorname{AddChar}(E_0\times H,\mathbb C)$, and the zero character is denoted $0$.

---

## D1. `Formalism.LFunctionChainParameters.characterSumData.sg`

Using the ambient $H$, this defines the element

$$
\mathrm{sg}=((0,1),0_H)\in E_0\times H.
$$

There are no explicit parameters besides the ambient $H$.

---

## D2. `Formalism.LFunctionChainParameters.characterSumData.sgc0`

Using the ambient $H$, this defines the element

$$
\mathrm{sgc0}=((1,0),0_H)\in E_0\times H.
$$

There are no explicit parameters besides the ambient $H$.

---

## D3. `Formalism.LFunctionChainParameters.characterSumData.partner`

Parameters: $t:H$ and $g:E_0\times H$, both explicit. The ambient $H$ is implicit with its additive commutative group, finiteness, and decidable equality assumptions. It defines

$$
\operatorname{partner}(t,g)=\mathrm{cconj}+g+\operatorname{topPl}(t).
$$

Explicitly, if $g=((a,b),h)$, then

$$
\operatorname{partner}(t,g)=((a+1,b+1),h+t)\in E_0\times H.
$$

---

## D4. `Formalism.LFunctionChainParameters.characterSumData.chC`

Using the ambient $H$, this defines an additive character

$$
\mathrm{chC}:E_0\times H\to \mathbb C
$$

by

$$
\mathrm{chC}(((a,b),h))=
\begin{cases}
1,& a=0,\\
-1,& a\neq 0.
\end{cases}
$$

The character laws are verified by reducing to the first coordinate in $\mathbb Z/2\mathbb Z$ and checking the four possible pairs of values, using $1+1=0$ and $1\neq 0$ in $\mathbb Z/2\mathbb Z$.

---

## D5. `Formalism.LFunctionChainParameters.characterSumData.ArithData`

This is a structure with explicit parameter $H:\text{Type}$, where $H$ carries implicit instances of additive commutative group, finiteness, and decidable equality. Its fields, in order, are:

1. `q1 : ℕ`;
2. `d : ℕ`;
3. `inertia : ℕ → AddSubgroup (E0 × H)`, a map sending each natural number to an additive subgroup of $E_0\times H$;
4. `frob : ℕ → E0 × H`, a map sending each natural number to an element of $E_0\times H$.

There are no additional assumptions on these fields.

---

## D6. `Formalism.LFunctionChainParameters.characterSumData.HostFacts`

This is a structure in `Prop` with explicit parameter $D:\mathrm{ArithData}(H)$; the ambient $H$ is implicit. Its fields, in order, assert:

1. `first_prime_prime`: $D.q1$ is prime.
2. `d_prime`: $D.d$ is prime.
3. `first_prime_ne_two`: $D.q1\neq 2$.
4. `d_ne_two`: $D.d\neq 2$.
5. `firstPrime_ne_secondPrime`: $D.q1\neq D.d$.
6. `unram`: for every natural $p$, if $p$ is prime, $p\neq 2$, $p\neq D.q1$, and $p\neq D.d$, then
   

$$
D.inertia(p)=\bot,
$$

   the bottom additive subgroup.
7. `split_inertia`: for every natural $p$, if $p=2$ or $p=D.q1$, then every $x\in D.inertia(p)$ satisfies `InPhi(x)`.
8. `split_frob`: for every natural $p$, if $p=2$ or $p=D.q1$, then `InPhi(D.frob(p))`.
9. `inertia_d`: for every $x:E_0\times H$,
   

$$
x\in D.inertia(D.d)\iff x=0\ \text{or}\ x=\mathrm{sgc0}.
$$

---

## D7. `Formalism.LFunctionChainParameters.characterSumData.cosetMean`

Parameters: an additive subgroup $I\le E_0\times H$, an element $h:E_0\times H$, and an additive character $\psi:E_0\times H\to\mathbb C$, all explicit. The ambient $H$ is implicit. It defines the complex number

$$
\operatorname{cosetMean}(I,h,\psi)
=
\frac{\sum_{x\in I}\psi(h+x)}{|I|},
$$

where the sum is over the finite underlying set of $I$ and the denominator is the cardinality of $I$, regarded as a complex number.

---

## D8. `Formalism.LFunctionChainParameters.characterSumData.primVal`

Parameters: $D:\mathrm{ArithData}(H)$, an additive character $\psi:E_0\times H\to\mathbb C$, and $n:\mathbb N$, all explicit. It defines

$$
\operatorname{primVal}(D,\psi,n)
=
\prod_{p\in \operatorname{primeFactors}(n)}
\operatorname{cosetMean}\bigl(D.inertia(p),\ n.\operatorname{factorization}(p)\bullet D.frob(p),\ \psi\bigr),
$$

where the product is over the distinct prime divisors of $n$, $n.\operatorname{factorization}(p)$ is the exponent of $p$ in $n$, and the scalar multiple is taken in the additive group $E_0\times H$. The result is a complex number.

---

## D9. `Formalism.LFunctionChainParameters.characterSumData.GPsi`

Parameters: $D:\mathrm{ArithData}(H)$, a function $\ell:\operatorname{AddChar}(E_0\times H,\mathbb C)\to\mathbb C$, an additive character $\psi$, and $y:\mathbb R$, all explicit. It defines

$$
\operatorname{GPsi}(D,\ell,\psi,y)
=
\begin{cases}
(Gz(y):\mathbb C), & \psi=0,\\[2mm]
\displaystyle
\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\,\operatorname{primVal}(D,\psi,n)\,
\left(\frac{y}{n}-1\right)
+
y\,\ell(\psi), & \psi\neq 0.
\end{cases}
$$

The sum is over natural $n$ in $Icc(1,\lfloor y\rfloor)$, and all real factors are regarded as complex numbers.

---

## D10. `Formalism.LFunctionChainParameters.characterSumData.IsInert`

Parameters: $D:\mathrm{ArithData}(H)$ and $p:\mathbb N$, both explicit. It defines the proposition

$$
\operatorname{IsInert}(D,p)
\iff
p\text{ is prime}
\ \wedge\ p\neq 2
\ \wedge\ p\neq D.q1
\ \wedge\ p\neq D.d
\ \wedge\ \neg \mathrm{InPhi}(D.frob(p)).
$$

---

## D11. `Formalism.LFunctionChainParameters.characterSumData.askP`

Parameters: $D:\mathrm{ArithData}(H)$, $N:\mathbb N$, $a:\mathbb R$, $t:H$, $w:E_0\times H\to\mathbb R$, and $p:\mathbb N$, all explicit. It defines the real number

$$
\operatorname{askP}(D,N,a,t,w,p)
=
\sum_{\substack{i\in Icc(1,N)\\
\neg \mathrm{InPhi}(i\bullet D.frob(p))}}
\max\left(
\frac{a}{p^i}
-
w\bigl(\operatorname{partner}(t,\ i\bullet D.frob(p))\bigr),
0
\right).
$$

Here $p^i$ is regarded as a real number in the denominator.

---

## D12. `Formalism.LFunctionChainParameters.characterSumData.askD`

Parameters: $D:\mathrm{ArithData}(H)$, $N:\mathbb N$, $a:\mathbb R$, $t:H$, and $w:E_0\times H\to\mathbb R$, all explicit. It defines the real number

$$
\operatorname{askD}(D,N,a,t,w)
=
\sum_{i=1}^{N}
\sum_{\substack{g\in E_0\times H\\
g-i\bullet D.frob(D.d)\in D.inertia(D.d)\\
\neg \mathrm{InPhi}(g)}}
\max\left(
\frac{a}{D.d^{\,i}}
-
w\bigl(\operatorname{partner}(t,g)\bigr),
0
\right).
$$

The outer sum is over $i\in Icc(1,N)$, and the inner sum is over all $g$ satisfying the two displayed conditions.

---

## D13. `Formalism.LFunctionChainParameters.characterSumData.ASK`

Parameters: $D:\mathrm{ArithData}(H)$, $N:\mathbb N$, $a:\mathbb R$, $t:H$, and $w:E_0\times H\to\mathbb R$, all explicit. It defines the real number

$$
\operatorname{ASK}(D,N,a,t,w)
=
\sum_{\substack{p\in \{0,1,\dots,N\}\\
\operatorname{IsInert}(D,p)}}
2\log(p)\,\operatorname{askP}(D,N,a,t,w,p)
+
\log(D.d)\,\operatorname{askD}(D,N,a,t,w).
$$

The logarithm is the real logarithm, with natural numbers regarded as real numbers.

---

## D14. `Formalism.LFunctionChainParameters.characterSumData.MAIN`

Parameters: a function $\ell:\operatorname{AddChar}(E_0\times H,\mathbb C)\to\mathbb C$, $a:\mathbb R$, and $w:E_0\times H\to\mathbb R$, all explicit. It defines the complex number

$$
\operatorname{MAIN}(\ell,a,w)
=
a\left[
(\log a-1-\gamma)
+
\ell(\mathrm{chC})
-
\frac{1}{|\mathrm{PhiSet}|}
\sum_{\rho\in \mathrm{PhiSet}}
\log(w(\rho))
\right],
$$

where $\gamma$ is the Euler–Mascheroni constant, the term $\log a-1-\gamma$ and the average of logarithms are regarded as real numbers and then embedded into $\mathbb C$, and $a$ is also regarded as a complex number. The cardinality $|\mathrm{PhiSet}|$ is used as a real denominator.

---

## D15. `Formalism.LFunctionChainParameters.characterSumData.De`

Parameters: $D:\mathrm{ArithData}(H)$, a function $\ell:\operatorname{AddChar}(E_0\times H,\mathbb C)\to\mathbb C$, $a:\mathbb R$, $t:H$, and $w:E_0\times H\to\mathbb R$, all explicit. It defines the complex number

$$
\operatorname{De}(D,\ell,a,t,w)
=
\frac{1}{|\mathrm{PhiSet}|}
\sum_{\substack{g\in E_0\times H\\
\neg\mathrm{InPhi}(g)}}
\sum_{\psi:\operatorname{AddChar}(E_0\times H,\mathbb C)}
\overline{\psi(g)}\,
\bigl(w(\operatorname{partner}(t,g)):\mathbb C\bigr)\,
\operatorname{GPsi}\!\left(D,\ell,\psi,
\frac{a}{w(\operatorname{partner}(t,g))}\right).
$$

The coefficient $1/|\mathrm{PhiSet}|$ is complex, and the outer sum is over all $g$ not satisfying `InPhi`.

---

## D16. `Formalism.LFunctionChainParameters.characterSumData.AskMainBalance`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$, if $D$ satisfies `HostFacts`, then for every function $\ell:\operatorname{AddChar}(E_0\times H,\mathbb C)\to\mathbb C$, every $a:\mathbb R$, every $t:H$, and every $w:E_0\times H\to\mathbb R$, if

$$
0<a
$$

and

$$
\forall \rho:E_0\times H,\quad \mathrm{InPhi}(\rho)\implies 0<w(\rho),
$$

then for every $N:\mathbb N$, if

$$
\forall \rho:E_0\times H,\quad \mathrm{InPhi}(\rho)\implies \frac{a}{w(\rho)}\le N,
$$

then

$$
(\operatorname{ASK}(D,N,a,t,w):\mathbb C)
-
\operatorname{MAIN}(\ell,a,w)
=
\operatorname{De}(D,\ell,a,t,w).
$$

The real-valued `ASK` is embedded into $\mathbb C$ in the displayed equality.

---

## D17. `Formalism.LFunctionChainParameters.characterSumData.PrimValPow`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$, every additive character $\psi:E_0\times H\to\mathbb C$, and all $p,i:\mathbb N$, if $p$ is prime and $1\le i$, then

$$
\operatorname{primVal}(D,\psi,p^i)
=
\operatorname{cosetMean}\bigl(D.inertia(p),\ i\bullet D.frob(p),\ \psi\bigr).
$$

Here $p^i$ is the natural power.

---

## D18. `Formalism.LFunctionChainParameters.characterSumData.PrimValTriv`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$ and every $n:\mathbb N$,

$$
\operatorname{primVal}(D,0,n)=1,
$$

where $0$ denotes the zero additive character and $1$ is the complex number one.

---

## D19. `Formalism.LFunctionChainParameters.characterSumData.OrthoUnram`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$, if $D$ satisfies `HostFacts`, then for all $p,i:\mathbb N$, if

$$
p\text{ is prime},\quad p\neq 2,\quad p\neq D.q1,\quad p\neq D.d,\quad 1\le i,
$$

then for every $g:E_0\times H$,

$$
\frac{1}{|\mathrm{PhiSet}|}
\sum_{\psi:\operatorname{AddChar}(E_0\times H,\mathbb C)}
\overline{\psi(g)}\,
\operatorname{primVal}(D,\psi,p^i)
=
\begin{cases}
2,& i\bullet D.frob(p)=g,\\
0,& \text{otherwise}.
\end{cases}
$$

The equality is in $\mathbb C$, and the coefficient $1/|\mathrm{PhiSet}|$ is complex.

---

## D20. `Formalism.LFunctionChainParameters.characterSumData.OrthoRam`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$, all $p,i:\mathbb N$, and all $g:E_0\times H$, if $p$ is prime and $1\le i$, then

$$
\frac{1}{|\mathrm{PhiSet}|}
\sum_{\psi:\operatorname{AddChar}(E_0\times H,\mathbb C)}
\overline{\psi(g)}\,
\operatorname{primVal}(D,\psi,p^i)
=
\begin{cases}
\displaystyle \frac{2}{|D.inertia(p)|},&
g-i\bullet D.frob(p)\in D.inertia(p),\\[2mm]
0,& \text{otherwise},
\end{cases}
$$

where $|D.inertia(p)|$ is the cardinality of the underlying finite type of the additive subgroup $D.inertia(p)$, regarded as a complex number. No `HostFacts` assumption is included in this proposition.

---

## D21. `Formalism.LFunctionChainParameters.characterSumData.ColourSum`

This defines a proposition depending on the ambient $H$. It asserts: for every additive character $\psi:E_0\times H\to\mathbb C$,

$$
\sum_{\substack{g\in E_0\times H\\
\neg\mathrm{InPhi}(g)}}
\overline{\psi(g)}
=
\begin{cases}
|\mathrm{PhiSet}|,& \psi=0,\\
-|\mathrm{PhiSet}|,& \psi=\mathrm{chC},\\
0,& \text{otherwise},
\end{cases}
$$

where all displayed integers are regarded as complex numbers. The character `chC` is the one from D4.

---

## D22. `Formalism.LFunctionChainParameters.characterSumData.PartnerBij`

This defines a proposition depending on the ambient $H$. It asserts: for every $t:H$, the function

$$
g\mapsto \operatorname{partner}(t,g)
$$

is a bijection from the set

$$
\{g:E_0\times H\mid \neg\mathrm{InPhi}(g)\}
$$

onto the set

$$
\{\rho:E_0\times H\mid \mathrm{InPhi}(\rho)\}.
$$

In other words, `Set.BijOn (partner t)` holds between these two subsets.

---

## D23. `Formalism.LFunctionChainParameters.characterSumData.DCosetSingle`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$, if $D$ satisfies `HostFacts`, then for every $i:\mathbb N$, there exists a unique $g:E_0\times H$ such that

$$
g-i\bullet D.frob(D.d)\in D.inertia(D.d)
\quad\text{and}\quad
\neg\mathrm{InPhi}(g).
$$

---

## D24. `Formalism.LFunctionChainParameters.characterSumData.AskExpansion`

This defines a proposition depending on the ambient $H$. It asserts: for every $D:\mathrm{ArithData}(H)$, if $D$ satisfies `HostFacts`, then for every $a:\mathbb R$, $t:H$, and $w:E_0\times H\to\mathbb R$, if

$$
0<a
$$

and

$$
\forall \rho:E_0\times H,\quad \mathrm{InPhi}(\rho)\implies 0<w(\rho),
$$

then for every $N:\mathbb N$, if

$$
\forall \rho:E_0\times H,\quad \mathrm{InPhi}(\rho)\implies \frac{a}{w(\rho)}\le N,
$$

then

$$
(\operatorname{ASK}(D,N,a,t,w):\mathbb C)
=
\frac{1}{|\mathrm{PhiSet}|}
\sum_{\substack{g\in E_0\times H\\
\neg\mathrm{InPhi}(g)}}
\sum_{\psi:\operatorname{AddChar}(E_0\times H,\mathbb C)}
\overline{\psi(g)}
\sum_{n=1}^{N}
\Lambda(n)\,
\operatorname{primVal}(D,\psi,n)\,
\max\left(
\frac{a}{n}
-
w(\operatorname{partner}(t,g)),
0
\right),
$$

where the inner sum is over $n\in Icc(1,N)$, the von Mangoldt and primVal factors are complex, and the final maximum is a real number embedded into $\mathbb C$. The coefficient $1/|\mathrm{PhiSet}|$ is complex.
