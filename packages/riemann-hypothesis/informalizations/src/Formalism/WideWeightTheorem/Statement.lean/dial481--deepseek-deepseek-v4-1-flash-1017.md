---
module: "src/Formalism/WideWeightTheorem/Statement.lean"
declarations: ["Formalism.WeightedSieveThreeParameter.Par3", "Formalism.WeightedSieveThreeParameter.gavg", "Formalism.WeightedSieveThreeParameter.AvgCondition", "Formalism.WeightedSieveThreeParameter.WeightThm'", "Formalism.WeightedSieveThreeParameter.WeightThm3Wide", "Formalism.WeightedSieveThreeParameter.WeightCor'", "Formalism.WeightedSieveThreeParameter.WeightCorEx", "Formalism.WeightedSieveThreeParameter.ChebyshevWeightedAverageOverJacobiFamily", "Formalism.WeightedSieveThreeParameter.WeightedSieveImpliesRHThreeParameter"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f4a42413e8764b825e7105a262f7879cf252160e836af4b38b1b22e2237a0803", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.WeightedSieveThreeParameter`. It is a `noncomputable` section. It opens `Finset`, `ArithmeticFunction`, `Formalism`, `Formalism.CMTypeGaloisData`, and `Formalism.WT`. There are no ambient variables or global assumptions: each declaration below has its own parameters. All declarations are definitions of functions or propositions; there are no theorems, structures, classes, or instances defined here, so no proofs are involved. No new notation is introduced.

Throughout, `log` means the real logarithm, `exp` the real exponential, and `|·|` the real absolute value. For a natural $n$, sums over $j$ are over all $j\in \mathrm{Fin}(n)$. For a family of Dirichlet characters $\chi$, I write $\chi_d=\chi(d)$. I write `DD(D,z,M,r)` for the finite set of natural numbers `DD D z M r`; `L1(χ_d)`, `GJ(d,χ_d,y)`, `ell(χ_d)`, `WParams(D,M,r)`, `IsJacFamily(S,χ)`, `HalfSize(...)`, `HalfLinksCore(...)`, and `RiemannHypothesis` are as in the reference material. Also write

$$
\operatorname{gavg}_{w,y}(F)=\sum_j w_j F(y_j),
\qquad
\operatorname{chev}_{m,x}(F)=\text{chebyshevWeightedAverage}(m,x,F).
$$

All real exponents are real powers.

---

D1. `Formalism.WeightedSieveThreeParameter.Par3`

This defines a proposition `Par3(C0,x,z,D)` with four explicit real parameters $C0,x,z,D$. It holds exactly when all of the following hold:

$$
0<D,\qquad x^3\le z,\qquad C0\cdot \log z\cdot \log x\le \log D,
\qquad \log D\le x^{1/10}.
$$

The exponent $1/10$ is a real exponent. No other assumptions are imposed; in particular, the only displayed positivity condition is $0<D$.

---

D2. `Formalism.WeightedSieveThreeParameter.gavg`

For an implicit natural number $n$, explicit functions $w,y:\mathrm{Fin}(n)\to\mathbb R$, and an explicit function $f:\mathbb R\to\mathbb R$, this defines the real number

$$
\operatorname{gavg}_{w,y}(f)=\sum_{j\in \mathrm{Fin}(n)} w_j\, f(y_j).
$$

This is an unnormalized finite weighted sum; the weights $w_j$ are not required to be nonnegative or to sum to $1$.

---

D3. `Formalism.WeightedSieveThreeParameter.AvgCondition`

For an implicit natural number $n$, explicit functions $w,y:\mathrm{Fin}(n)\to\mathbb R$, and an explicit real number $z$, this defines the proposition `AvgCondition(w,y,z)` asserting:

$$
(\forall j,\ 0\le w_j)
\ \wedge\
\left(\sum_{j} w_j\le 1\right)
\ \wedge\
(\forall j,\ 1\le y_j\ \wedge\ y_j\le z).
$$

Thus all weights are nonnegative, the total weight is at most $1$, and every $y_j$ lies in the interval $[1,z]$.

---

D4. `Formalism.WeightedSieveThreeParameter.WeightThm'`

This is the proposition: there exists a real number $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real $C,x_0$ such that for every real $x$ with $x_0\le x$, for every real $D,z$ and natural $M,r$, if

$$
\operatorname{Par3}(C_0,x,z,D)
\quad\text{and}\quad
\operatorname{WParams}(D,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of Dirichlet characters over $\mathbb C$, if

$$
\operatorname{IsJacFamily}(\operatorname{DD}(D,z,M,r),\chi),
$$

then

$$
0<\sum_{d\in \operatorname{DD}(D,z,M,r)} L1(\chi_d)
$$

and for every real $y$ with $1\le y\le z$,

$$
\sum_{d\in \operatorname{DD}(D,z,M,r)} L1(\chi_d)\,GJ(d,\chi_d,y)
\le
C\left(\log(2y)+\frac{y}{x^2}\right)
\sum_{d\in \operatorname{DD}(D,z,M,r)} L1(\chi_d).
$$

No positivity of $C$ or $x_0$ is required beyond the displayed inequalities.

---

D5. `Formalism.WeightedSieveThreeParameter.WeightThm3Wide`

This is the proposition: there exists a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real $C,x_0$ such that for every real $x$ with $x_0\le x$, for every real $D,z$ and natural $M,r$, if

$$
\operatorname{Par3}(C_0,x,z,D)
\quad\text{and}\quad
\operatorname{WParams}(D,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of Dirichlet characters over $\mathbb C$, if

$$
\operatorname{IsJacFamily}(\operatorname{DD}(D,z,M,r),\chi),
$$

then

$$
0<\sum_{d\in \operatorname{DD}(D,z,M,r)} L1(\chi_d)
$$

and for every real $y$ with $1\le y\le D^{1/10}$,

$$
\sum_{d\in \operatorname{DD}(D,z,M,r)} L1(\chi_d)\,GJ(d,\chi_d,y)
\le
C\left(
\log(2y)
+
y(\log D)^2
\left(
\exp\left(-\frac{\log D}{10\log z}\right)
+
\frac{\log D}{z}
\right)
\right)
\sum_{d\in \operatorname{DD}(D,z,M,r)} L1(\chi_d).
$$

Here $D^{1/10}$ is a real power.

---

D6. `Formalism.WeightedSieveThreeParameter.WeightCor'`

This is the proposition: there exists a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real $C,x_0$ such that for every real $x$ with $x_0\le x$, for every real $D,z$ and natural $M,r$, if

$$
\operatorname{Par3}(C_0,x,z,D)
\quad\text{and}\quad
\operatorname{WParams}(D,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of Dirichlet characters over $\mathbb C$, if

$$
\operatorname{IsJacFamily}(\operatorname{DD}(D,z,M,r),\chi),
$$

then for every natural $n$, every $w,y:\mathrm{Fin}(n)\to\mathbb R$ satisfying `AvgCondition(w,y,z)`, and every real $E,B$ with $0\le B$, if for every $d\in \operatorname{DD}(D,z,M,r)$,

$$
\operatorname{gavg}_{w,y}(Gz)-\operatorname{gavg}_{w,y}(GJ_d)
\le
E+B\,|\ell(\chi_d)|,
$$

then

$$
\operatorname{gavg}_{w,y}(Gz)
\le
E
+
C\sum_j w_j\left(\log(2y_j)+\frac{y_j}{x^2}\right)
+
C\,B\,(\log D)^2.
$$

Here $GJ_d$ denotes the function $y\mapsto GJ(d,\chi_d,y)$. The only sign assumption in this declaration is $0\le B$; there is no assumption $0\le E$.

---

D7. `Formalism.WeightedSieveThreeParameter.WeightCorEx`

This is the proposition: there exists a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real $C,x_0$ such that for every real $x$ with $x_0\le x$, for every real $D,z$ and natural $M,r$, if

$$
\operatorname{Par3}(C_0,x,z,D)
\quad\text{and}\quad
\operatorname{WParams}(D,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of Dirichlet characters over $\mathbb C$, if

$$
\operatorname{IsJacFamily}(\operatorname{DD}(D,z,M,r),\chi),
$$

then for every natural $n$, every $w,y:\mathrm{Fin}(n)\to\mathbb R$ satisfying `AvgCondition(w,y,z)`, every finite set $Ex\subseteq\mathbb N$, and every real $E,B,\kappa$, if

$$
Ex\subseteq \operatorname{DD}(D,z,M,r),\qquad
|Ex|\le \kappa\,|\operatorname{DD}(D,z,M,r)|,
\qquad 0\le E,\qquad 0\le B,
$$

and if for every $d\in \operatorname{DD}(D,z,M,r)\setminus Ex$,

$$
\operatorname{gavg}_{w,y}(Gz)-\operatorname{gavg}_{w,y}(GJ_d)
\le
E+B\,|\ell(\chi_d)|,
$$

then

$$
\operatorname{gavg}_{w,y}(Gz)
\le
E
+
C\sum_j w_j\left(\log(2y_j)+\frac{y_j}{x^2}\right)
+
C\,B\,(\log D)^2
+
C\,\kappa\left(\sum_j w_j y_j\right)(\log D)^2.
$$

The cardinalities $|Ex|$ and $|\operatorname{DD}(D,z,M,r)|$ are regarded as real numbers in the displayed inequality. No separate nonnegativity condition on $\kappa$ is stated.

---

D8. `Formalism.WeightedSieveThreeParameter.ChebyshevWeightedAverageOverJacobiFamily`

This is the proposition: there exists a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$, there exist real $C,x_0$ such that for every real $x$ with $x_0\le x$, for every natural $m$ with $0<m$ and $m\le x$ (as a real inequality), for every real $D,z$ and natural $M,r$, if

$$
\operatorname{Par3}(C_0,x,z,D),\qquad
4xm^2\le z,\qquad
\operatorname{WParams}(D,M,r),
$$

then for every family $\chi=(\chi_d)_{d\in\mathbb N}$ of Dirichlet characters over $\mathbb C$, if

$$
\operatorname{IsJacFamily}(\operatorname{DD}(D,z,M,r),\chi),
$$

then for every finite set $Ex\subseteq\mathbb N$ and every real $E,B,\kappa$, if

$$
Ex\subseteq \operatorname{DD}(D,z,M,r),\qquad
|Ex|\le \kappa\,|\operatorname{DD}(D,z,M,r)|,
\qquad 0\le E,\qquad 0\le B,
$$

and if for every $d\in \operatorname{DD}(D,z,M,r)\setminus Ex$,

$$
\operatorname{chev}_{m,x}(Gz)-\operatorname{chev}_{m,x}(GJ_d)
\le
E+B\,|\ell(\chi_d)|,
$$

then

$$
\operatorname{chev}_{m,x}(Gz)
\le
E
+
C\log x
+
C\,B\,(\log D)^2
+
C\,\kappa\,x\,(\log D)^2.
$$

Here $GJ_d$ denotes the function $y\mapsto GJ(d,\chi_d,y)$, and the cardinalities are interpreted as real numbers.

---

D9. `Formalism.WeightedSieveThreeParameter.WeightedSieveImpliesRHThreeParameter`

This is the proposition: there exists a real $C_s$ such that for every real $C_0$ with $C_s\le C_0$, the following statement implies `RiemannHypothesis`:

For every real $\varepsilon>0$, there exist real $C,K,x_0$ with $1\le C$ such that for every real $x$ with $x_0\le x$, there exist natural numbers $m,k,f$, real numbers $B,D',D,z$, natural numbers $M,r$, a family $\chi=(\chi_d)_{d\in\mathbb N}$ of Dirichlet characters over $\mathbb C$, a finite set $Ex\subseteq\mathbb N$, and real numbers $Bw,\kappa$, satisfying all of the following:

1. $\operatorname{HalfSize}(1/2,\varepsilon,K,x,B,D',m,k,f)$.
2. $\operatorname{Par3}(C_0,x,z,D)$.
3. $4xm^2\le z$.
4. $\operatorname{WParams}(D,M,r)$.
5. $\operatorname{IsJacFamily}(\operatorname{DD}(D,z,M,r),\chi)$.
6. $Ex\subseteq \operatorname{DD}(D,z,M,r)$.
7. $|Ex|\le \kappa\,|\operatorname{DD}(D,z,M,r)|$, with cardinalities regarded as real numbers.
8. $0\le Bw$.
9. $Bw(\log D)^2\le K\,x^{1/2+\varepsilon}$.
10. $\kappa\,x(\log D)^2\le K\,x^{1/2+\varepsilon}$.
11. For every $d\in \operatorname{DD}(D,z,M,r)\setminus Ex$, there exist a type $G$ in `Type`, a commutative group structure on $G$, a finite type structure on $G$, and decidable equality on $G$, together with an element

$$
H:\operatorname{HalfLinksCore}(G,C,\varepsilon,1/2,x,B,D',m,k,f),
$$

such that

$$
2x\sum_{\substack{p\in H.host.Bad\\ p\ \mathrm{prime}}}\frac{\log p}{p}
\le
K\,x^{1/2+\varepsilon},
$$

and

$$
\sum_{\psi\in H.host.chars}
H.host.coef(\psi)\,
\operatorname{chev}_{m,x}\!\left(Gch(H.host.chi(\psi),H.ell(\psi))\right)
\le
\operatorname{chev}_{m,x}(GJ_d)
+
Bw\,|\ell(\chi_d)|.
$$

The sum over primes is over the finite set of prime natural numbers lying in $H.host.Bad$. The type $G$ is required to lie in `Type`, not in an arbitrary universe. The real variables $D'$ and $D$ are distinct: $D'$ occurs in `HalfSize` and in `HalfLinksCore`, while $D$ occurs in `Par3`, `WParams`, and `DD`. The inner statement above is a hypothesis; the proposition asserts that, for every $C_0\ge C_s$, if that hypothesis holds, then `RiemannHypothesis` follows.
