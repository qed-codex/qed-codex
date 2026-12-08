---
module: "src/Formalism/HalfLinks/Statement.lean"
declarations: ["Formalism.CMTypeGaloisData.Gal3", "Formalism.CMTypeGaloisData.cc", "Formalism.CMTypeGaloisData.IsCMType3", "Formalism.CMTypeGaloisData.oppType", "Formalism.CMTypeGaloisData.frob", "Formalism.CMTypeGaloisData.Unram", "Formalism.CMTypeGaloisData.AT", "Formalism.CMTypeGaloisData.Schi4", "Formalism.CMTypeGaloisData.Gch", "Formalism.CMTypeGaloisData.tp", "Formalism.CMTypeGaloisData.ATg", "Formalism.CMTypeGaloisData.Conflict1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3ee780b3afc44b61d7f385726a9cf70f40d1cc78603f34c3ab1c480784ac3d61", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 7, "verified": 12, "wrong": 7}
---

# Setting

The module lies in a noncomputable section and works in the namespace `Formalism.CMTypeGaloisData`; it uses the usual finite-set, arithmetic-function, and `Formalism` environments. All declarations below are noncomputable. There are no theorem or instance declarations in the module; every listed declaration is an abbreviation, definition, or structure, so no proof descriptions are needed.

Throughout, $\Lambda$ denotes the von Mangoldt function, $\gamma$ denotes the Euler–Mascheroni constant, $\operatorname{Re}$ denotes real part, and $\operatorname{minFac}(n)$ denotes the least prime factor of $n$. For real $y$, $\lfloor y\rfloor$ and $\lceil y\rceil$ denote the natural-number floor and ceiling. The symbol $\mathbb Z^\times$ denotes the unit group of $\mathbb Z$, and $\mathbb C^\times$ denotes the unit group of $\mathbb C$. Whenever a natural number occurs in a real expression, it is coerced to $\mathbb R$. Whenever a generic type $G$ occurs, it is required to lie in `Type`, not in an arbitrary universe.

---

## D1. `Formalism.CMTypeGaloisData.Gal3`

This is the abbreviation

$$
\mathrm{Gal3}:=\operatorname{Fin}(3)\to \mathbb Z^\times .
$$

Thus an element of `Gal3` is a function assigning a unit integer to each of the three indices $0,1,2$.

---

## D2. `Formalism.CMTypeGaloisData.cc`

This is the element of `Gal3` whose value at every index is the unit integer $-1$:

$$
\mathrm{cc}(i)=-1\qquad(i:\operatorname{Fin}(3)).
$$

---

## D3. `Formalism.CMTypeGaloisData.IsCMType3`

For a finite set $\Phi$ of elements of `Gal3`, the proposition `IsCMType3 Φ` says

$$
1\in \Phi
\quad\text{and}\quad
\forall s:\mathrm{Gal3},\quad
s\in\Phi \Longleftrightarrow \mathrm{cc}\cdot s\notin\Phi .
$$

Here $1$ is the identity element of the pointwise group `Gal3`, and $\mathrm{cc}\cdot s$ is the pointwise product.

---

## D4. `Formalism.CMTypeGaloisData.oppType`

For a finite set $\Phi$ of elements of `Gal3`, `oppType Φ` is the finite set

$$
\operatorname{oppType}(\Phi)
=
\{1\}\cup
\{\,\mathrm{cc}\cdot s\mid s\in \Phi\setminus\{1\}\,\}.
$$

Equivalently, remove $1$ from $\Phi$, multiply all remaining elements pointwise by `cc`, and then insert $1$.

---

## D5. `Formalism.CMTypeGaloisData.oddSet`

This is the function

$$
\mathrm{oddSet}:\operatorname{Fin}(4)\to \text{finite subsets of }\operatorname{Fin}(3)
$$

with values

$$
\mathrm{oddSet}(0)=\{0\},\qquad
\mathrm{oddSet}(1)=\{1\},\qquad
\mathrm{oddSet}(2)=\{2\},\qquad
\mathrm{oddSet}(3)=\{0,1,2\}.
$$

---

## D6. `Formalism.CMTypeGaloisData.oddChar`

For $i:\operatorname{Fin}(4)$ and $g:\mathrm{Gal3}$, the integer `oddChar i g` is

$$
\mathrm{oddChar}(i,g)
=
\prod_{j\in \mathrm{oddSet}(i)} \iota(g(j)),
$$

where $\iota(g(j))$ is the underlying integer of the unit $g(j)$.

---

## D7. `Formalism.CMTypeGaloisData.frob`

For $\chi:\operatorname{Fin}(4)\to\mathbb N\to\mathbb R$ and $n:\mathbb N$, `frob χ n` is the element of `Gal3` whose $i$-th coordinate, for $i:\operatorname{Fin}(3)$, is

$$
(\mathrm{frob}(\chi,n))(i)
=
\begin{cases}
-1,&\text{if }\chi(\operatorname{castSucc}(i),n)=-1,\\
1,&\text{otherwise}.
\end{cases}
$$

Here $\operatorname{castSucc}(i)$ is the corresponding element of $\operatorname{Fin}(4)$, so only the first three coordinates $\chi(0,n),\chi(1,n),\chi(2,n)$ are used.

---

## D8. `Formalism.CMTypeGaloisData.Unram`

For $\chi:\operatorname{Fin}(4)\to\mathbb N\to\mathbb R$ and $X:\mathbb R$, the proposition `Unram χ X` states: for every $n:\mathbb N$ satisfying

$$
1\le n,\qquad n\le X,\qquad \Lambda(n)\ne 0,
$$

one has

$$
\forall i:\operatorname{Fin}(3),\quad
\chi(\operatorname{castSucc}(i),n)=1\ \text{or}\ \chi(\operatorname{castSucc}(i),n)=-1,
$$

and also

$$
\chi(3,n)=\chi(0,n)\cdot \chi(1,n)\cdot \chi(2,n).
$$

---

## D9. `Formalism.CMTypeGaloisData.AT`

For $\chi:\operatorname{Fin}(4)\to\mathbb N\to\mathbb R$, a finite set $\Psi\subseteq \mathrm{Gal3}$, and $y:\mathbb R$, the real number `AT χ Ψ y` is

$$
\sum_{n=1}^{\lfloor y\rfloor}
\begin{cases}
\Lambda(n)\left(\dfrac{y}{n}-1\right),&
\text{if }\mathrm{frob}(\chi,n)\notin \Psi,\\[1ex]
0,&\text{otherwise}.
\end{cases}
$$

---

## D10. `Formalism.CMTypeGaloisData.Schi4`

For $\chi:\mathbb N\to\mathbb R$ and $y:\mathbb R$, the real number `Schi4 χ y` is

$$
\sum_{n=1}^{\lfloor y\rfloor}
\Lambda(n)\,\chi(n)\left(\dfrac{y}{n}-1\right).
$$

---

## D11. `Formalism.CMTypeGaloisData.Gch`

For $\chi:\mathbb N\to\mathbb R$ and real $\ell,y$, the real number `Gch χ ℓ y` is

$$
\mathrm{Gch}(\chi,\ell,y)
=
\mathrm{Schi4}(\chi,y)+y\ell.
$$

---

## D12. `Formalism.CMTypeGaloisData.tp`

For real $x,\varepsilon,B$, natural $k$, a function $r:\mathbb N\to\mathbb N$, and natural $p$, the real number `tp x ε B k r p` is

$$
\mathrm{tp}(x,\varepsilon,B,k,r,p)
=
\frac{xB}{p^{\,2r(p)}}
+
x^\varepsilon
\left(
k+\frac{xB}{pk}
\right).
$$

---

## D13. `Formalism.CMTypeGaloisData.classC`

For real $x,\varepsilon,B$, natural $m,k$, a finite set $P_c$ of natural numbers, a function $\kappa:\mathbb N\to\mathbb R$, a function $r:\mathbb N\to\mathbb N$, and real $y_0$, the real number
`classC x ε B m k Pc κ r y0`
is

$$
\begin{aligned}
&\sum_{p\in P_c}
\log p
\left(
\frac{\mathrm{tp}(x,\varepsilon,B,k,r,p)}{B}
+
x^\varepsilon\,m\,\kappa(p)\,\frac{x}{p}
\right)
\\
&\qquad+
\sum_{\substack{p\in P_c\\ p\le y_0}}
(r(p):\mathbb R)\,\log p .
\end{aligned}
$$

The second sum is over those $p\in P_c$ with $(p:\mathbb R)\le y_0$.

---

## D14. `Formalism.CMTypeGaloisData.HrData`

`HrData` is a structure with explicit parameters $\theta,\varepsilon,x,X:\mathbb R$ and $m:\mathbb N$. Its fields, in order, are:

1. `Pc`: a finite set of natural numbers.
2. `κ`: a function $\mathbb N\to\mathbb R$.
3. `r`: a function $\mathbb N\to\mathbb N$.
4. `Pc_prime`: every element of `Pc` is prime.
5. `Pc_le`: for every $p\in P_c$, one has $p\le X$.
6. `κ_nonneg`: for every $p\in P_c$, $0\le \kappa(p)$.
7. `κ_sum`:

$$
\sum_{p\in P_c}\frac{\kappa(p)\log p}{p}
\le
\frac{x^{\theta-1-\varepsilon}}{m}.
$$

8. `r_pos`: for every $p\in P_c$, $1\le r(p)$.
9. `r_le`: for every $p\in P_c$, $r(p)\le x^\varepsilon$.
10. `r_small`: for every $p\in P_c$, if $p\le x^{1-\theta}$, then

$$
x^{1-\theta}\,x^{1-\theta}\le p^{\,2r(p)}.
$$

11. `r_large`: for every $p\in P_c$, if $x^{1-\theta}<p$, then $r(p)=1$.

---

## D15. `Formalism.CMTypeGaloisData.ATg`

For a type $G$ in `Type` with an implicit decidable equality, a function $\mathrm{frob}:\mathbb N\to G$, a finite set `Bad` of natural numbers, a finite set $\Psi\subseteq G$, and $y:\mathbb R$, the real number `ATg frob Bad Ψ y` is

$$
\sum_{n=1}^{\lfloor y\rfloor}
\begin{cases}
\Lambda(n)\left(\dfrac{y}{n}-1\right),&
\text{if }\operatorname{minFac}(n)\notin \mathrm{Bad}
\text{ and }\mathrm{frob}(n)\notin \Psi,\\[1ex]
0,&\text{otherwise}.
\end{cases}
$$

---

## D16. `Formalism.CMTypeGaloisData.HostSizeData`

`HostSizeData` is a structure with explicit parameters $G$ in `Type` and $X:\mathbb R$, and with implicit assumptions that $G$ is a commutative group, finite, and has decidable equality. Its fields, in order, are:

1. `c`: an element of $G$.
2. `c_ne`: $c\ne 1$.
3. `c_sq`: $c\cdot c=1$.
4. `nT`: a natural number.
5. `types`: a function $\operatorname{Fin}(nT)\to$ finite subsets of $G$.
6. `cm`: for all $t:\operatorname{Fin}(nT)$ and $s:G$,

$$
s\in \mathrm{types}(t)\Longleftrightarrow c\cdot s\notin \mathrm{types}(t).
$$

7. `w`: a function $\operatorname{Fin}(nT)\to\mathbb R$.
8. `w_nonneg`: for all $t$, $0\le w(t)$.
9. `w_sum`: $\sum_t w(t)=2$.
10. `chars`: a finite set of monoid homomorphisms $G\to\mathbb C^\times$.
11. `odd`: for every $\psi\in \mathrm{chars}$, $\psi(c)=-1$.
12. `coef`: a function from monoid homomorphisms $G\to\mathbb C^\times$ to $\mathbb R$.
13. `decomp`: for every $s:G$,

$$
\sum_{t:\operatorname{Fin}(nT)}
w(t)\,
\begin{cases}
1,&s\notin \mathrm{types}(t),\\
0,&s\in \mathrm{types}(t),
\end{cases}
=
1-
\sum_{\psi\in \mathrm{chars}}
\mathrm{coef}(\psi)\,
\operatorname{Re}(\psi(s)).
$$

14. `Bad`: a finite set of natural numbers.
15. `frob`: a function $\mathbb N\to G$.
16. `chi`: a function from monoid homomorphisms $G\to\mathbb C^\times$ to $\mathbb N\to\mathbb R$.
17. `unram`: for all $n:\mathbb N$, if $1\le n$, $n\le X$, and $\Lambda(n)\ne 0$, then for every $\psi\in \mathrm{chars}$,

$$
\mathrm{chi}(\psi,n)
=
\begin{cases}
0,&\text{if }\operatorname{minFac}(n)\in \mathrm{Bad},\\
\operatorname{Re}(\psi(\mathrm{frob}(n))),&\text{otherwise}.
\end{cases}
$$

---

## D17. `Formalism.CMTypeGaloisData.HalfLinksCore`

`HalfLinksCore` is a structure with explicit parameters $G$ in `Type`, real $C,\varepsilon,\theta,x,B,D$, and natural $m,k,f$, together with implicit assumptions that $G$ is a commutative group, finite, and has decidable equality. Its fields, in order, are:

1. `host`: a `HostSizeData G (4x m^2)`.
2. `ell`: a function from monoid homomorphisms $G\to\mathbb C^\times$ to $\mathbb R$.
3. `ramP`: a finite set of natural numbers.
4. `ram_ge`: for every $q\in \mathrm{ramP}$, $D\le q$.
5. `ram_card`: the cardinality of `ramP`, as a real number, is at most $\log D$.
6. `L0`: a real number.
7. `initialLengthNonneg`: $0\le L0$.
8. `initialLengthLe`: $L0\le 2(k+2m)fB$.
9. `top`: a function $\operatorname{Fin}(m)\to\mathbb R$.
10. `low`: a function $\operatorname{Fin}(m)\to\mathbb R$.
11. `cls`: a function $\operatorname{Fin}(m)\to\mathbb R$.
12. `ram`: a function $\operatorname{Fin}(m)\to\mathbb R$.
13. `lift`: for every $j:\operatorname{Fin}(m)$,

$$
\begin{aligned}
&B\,\mathrm{chebNode}(m,j)\,
\sum_{t:\operatorname{Fin}(\mathrm{host}.nT)}
\mathrm{host}.w(t)\,
\mathrm{ATg}\bigl(\mathrm{host}.\mathrm{frob},\mathrm{host}.\mathrm{Bad},
\mathrm{host}.\mathrm{types}(t),x/\mathrm{chebNode}(m,j)\bigr)
\\
&\qquad\le
xB\left(
\log\left(\frac{x}{\mathrm{chebNode}(m,j)}\right)
-1-\gamma
+
\sum_{\psi\in \mathrm{host}.\mathrm{chars}}
\mathrm{host}.\mathrm{coef}(\psi)\,\ell(\psi)
\right)
\\
&\qquad\qquad+
\bigl(\mathrm{top}(j)+\mathrm{low}(j)+\mathrm{cls}(j)+\mathrm{ram}(j)\bigr).
\end{aligned}
$$

14. `top_le`:

$$
\sum_{j:\operatorname{Fin}(m)}\mathrm{top}(j)
\le
C\,x^\varepsilon\,(mB)\left(\frac{x}{m}+\frac{xm}{k}\right).
$$

15. `div`: for every $j:\operatorname{Fin}(m)$,

$$
\mathrm{low}(j)\le C\,x^\varepsilon\, f\,m\,B.
$$

16. `hr`: an `HrData θ ε x (4x m^2) m`.
17. `cls_le`:

$$
\sum_{j:\operatorname{Fin}(m)}\mathrm{cls}(j)
\le
C\,x^\varepsilon\,(mB)\,
\mathrm{classC}\bigl(x,\varepsilon,B,m,k,\mathrm{hr}.Pc,\mathrm{hr}.\kappa,\mathrm{hr}.r,x^{1-\theta}\bigr).
$$

18. `ram_le`: for every $j:\operatorname{Fin}(m)$,

$$
\mathrm{ram}(j)
\le
\sum_{q\in \mathrm{ramP}}
\frac{C(xB+L0)\log q}{q-1}.
$$

---

## D18. `Formalism.CMTypeGaloisData.HalfLinks`

`HalfLinks` is a structure with the same explicit parameters as `HalfLinksCore`: a type $G$ in `Type`, implicit assumptions that $G$ is a finite commutative group with decidable equality, real $C,\varepsilon,\theta,x,B,D$, and natural $m,k,f$. It extends `HalfLinksCore` with the same parameters, so it has all fields of `HalfLinksCore` in the same order. It has one additional field:

1. `landau`:

$$
\sum_{\psi\in \mathrm{host}.\mathrm{chars}}
\mathrm{host}.\mathrm{coef}(\psi)\,
\mathrm{chebyshevWeightedAverage}
\bigl(m,x,\mathrm{Gch}(\mathrm{host}.\mathrm{chi}(\psi),\ell(\psi))\bigr)
\le
C\,\sqrt{x\log x}\,(\log D)^2.
$$

Here `host` and `ell` are the inherited fields.

---

## D19. `Formalism.CMTypeGaloisData.HalfSize`

For real $\theta,\varepsilon,K,x,B,D$ and natural $m,k,f$, the proposition `HalfSize θ ε K x B D m k f` is the conjunction

$$
\begin{aligned}
&0<m,\quad 0<k,\quad 0<B,\quad x^{1-\theta}\le m,\quad m\le x,\quad xm\le K x^\theta k,\\
&k\le x^2,\quad fm\le K x^{\theta+\varepsilon},\quad f\le x,\quad x^4k\le B,\quad x^4\le D,\quad \log D\le x^\varepsilon .
\end{aligned}
$$

Natural numbers are coerced to $\mathbb R$ in these inequalities.

---

## D20. `Formalism.CMTypeGaloisData.HalfCore`

`HalfCore` is a proposition. It states:

For all real $\theta,\varepsilon,C,K$ such that

$$
\frac12\le \theta,\qquad \theta<1,\qquad 0<\varepsilon,\qquad 1\le C,
$$

there exist real $K'$ and $x_1$ such that for every real $x$ with $x_1\le x$, for every type $G$ in `Type` with implicit assumptions that $G$ is a finite commutative group with decidable equality, for all natural $m,k,f$ and real $B,D$, if

$$
\mathrm{HalfSize}(\theta,\varepsilon,K,x,B,D,m,k,f)
$$

holds and $H$ is a `HalfLinksCore G C ε θ x B D m k f`, and

$$
2x
\sum_{\substack{p\in H.\mathrm{host}.\mathrm{Bad}\\ p\text{ prime}}}
\frac{\log p}{p}
\le
K x^{\theta+\varepsilon},
$$

then

$$
\begin{aligned}
&\mathrm{chebyshevWeightedAverage}(m,x,\mathrm{Gz})
\\
&\quad-
\sum_{\psi\in H.\mathrm{host}.\mathrm{chars}}
H.\mathrm{host}.\mathrm{coef}(\psi)\,
\mathrm{chebyshevWeightedAverage}
\bigl(m,x,\mathrm{Gch}(H.\mathrm{host}.\mathrm{chi}(\psi),H.\ell(\psi))\bigr)
\\
&\le K' x^{\theta+3\varepsilon}.
\end{aligned}
$$

There is no absolute value in this conclusion.

---

## D21. `Formalism.CMTypeGaloisData.HalfToZeta`

`HalfToZeta` is a proposition. It states:

For every real $\theta$ with

$$
\frac12\le \theta,\qquad \theta<1,
$$

if the following hypothesis holds: for every real $\varepsilon>0$, there exist real $C,K,x_0$ with $1\le C$ such that for every real $x\ge x_0$, there exist a type $G$ in `Type`, witnesses that $G$ is a finite commutative group with decidable equality, natural $m,k,f$, and real $B,D$, such that

$$
\mathrm{HalfSize}(\theta,\varepsilon,K,x,B,D,m,k,f)
$$

and there exists

$$
H:\mathrm{HalfLinks}(G,C,\varepsilon,\theta,x,B,D,m,k,f)
$$

with

$$
2x
\sum_{\substack{p\in H.\mathrm{host}.\mathrm{Bad}\\ p\text{ prime}}}
\frac{\log p}{p}
\le
K x^{\theta+\varepsilon},
$$

then for every complex $s$ with $\theta<\operatorname{Re}(s)$,

$$
\mathrm{riemannZeta}(s)\ne 0.
$$

---

## D22. `Formalism.CMTypeGaloisData.RiemannHypothesisOfHalfLinks`

`RiemannHypothesisOfHalfLinks` is a proposition. It states:

If, for every real $\varepsilon>0$, there exist real $C,K,x_0$ with $1\le C$ such that for every real $x\ge x_0$, there exist a type $G$ in `Type`, witnesses that $G$ is a finite commutative group with decidable equality, natural $m,k,f$, and real $B,D$, such that

$$
\mathrm{HalfSize}\left(\frac12,\varepsilon,K,x,B,D,m,k,f\right)
$$

and there exists

$$
H:\mathrm{HalfLinks}\left(G,C,\varepsilon,\frac12,x,B,D,m,k,f\right)
$$

with

$$
2x
\sum_{\substack{p\in H.\mathrm{host}.\mathrm{Bad}\\ p\text{ prime}}}
\frac{\log p}{p}
\le
K x^{1/2+\varepsilon},
$$

then `RiemannHypothesis` holds.

---

## D23. `Formalism.CMTypeGaloisData.HalfWindowAt`

For real $C,\varepsilon,x,b,t,\mathrm{NA},\eta,D$ and natural $m,k,f,k_0$, the proposition
`HalfWindowAt C ε x m k f k0 b t NA η D`
is the conjunction of the following statements, in this order:

1. $C\,m^2\le k$.
2. $\log b\le x^\varepsilon$.
3. $k\,(4xm^2)/m\le b$.
4. $x^C\le b$.
5. $k\,(k_0\,\mathrm{NA})\le mb$.
6. $0<\mathrm{NA}$.
7. $t=b/\mathrm{NA}$.
8. $k\le t$.
9. $t^2f\log t\le mb\,x^\varepsilon$.
10. $C\,m\,k\,t\le \eta$.
11. $2mt\le \eta$.
12. $t\eta\le b$.
13. $k\,k_0\,\mathrm{NA}/m\le b$.
14. $b\le \mathrm{NA}^2/(mk)$.
15. $k^2k_0\le \mathrm{NA}$.
16. $\eta\,t\,k^C\le b$.
17. $k^C\sqrt b\le \eta$.
18. $x^{40}\le D$.
19. $\log D\le x^\varepsilon$.
20. $4xm^2<D$.
21. $(8D^3)^C\le b$.
22. $D^C\le b$.

Natural parameters are coerced to $\mathbb R$ in these inequalities.

---

## D24. `Formalism.CMTypeGaloisData.HalfWindow`

`HalfWindow` is a proposition. It states:

For all real $C,\varepsilon$ with

$$
1\le C,\qquad 0<\varepsilon,\qquad \varepsilon<1,
$$

there exists real $x_0$ such that for every real $x\ge x_0$, for every natural $f$, if

$$
f=4\quad\text{or}\quad f=\left\lceil x^\varepsilon\right\rceil,
$$

then there exist a natural $k_0$ and real $b,t,\mathrm{NA},\eta$ such that

$$
1\le k_0,\qquad \log b=(\log x)^3,
$$

and

$$
\mathrm{HalfWindowAt}\left(
C,\varepsilon,x,
\left\lceil x^{1/2}\right\rceil,
\left\lceil x^{1+\varepsilon}\right\rceil,
f,k_0,b,t,\mathrm{NA},\eta,x^{40}
\right)
$$

and

$$
\mathrm{HalfSize}\left(
\frac12,\varepsilon,8,x,b,x^{40},
\left\lceil x^{1/2}\right\rceil,
\left\lceil x^{1+\varepsilon}\right\rceil,f
\right).
$$

The ceilings are natural-number ceilings.

---

## D25. `Formalism.CMTypeGaloisData.Conflict1`

`Conflict1` is a proposition. It states:

For every natural $m$ and real $B,t,\eta$, if

$$
2\le m,\qquad 0<B,\qquad 2\le t,\qquad t\eta\le B,
$$

then there exist $i,j:\operatorname{Fin}(m)$ such that

$$
\eta < B\,\mathrm{chebNode}(m,i)-B\,\mathrm{chebNode}(m,j).
$$

---

## D26. `Formalism.CMTypeGaloisData.Conflict2`

`Conflict2` is a proposition. It states:

For every real $\varepsilon,c_0$ with

$$
0<\varepsilon,\qquad 0<c_0,
$$

there exists real $x_0$ such that for every real $x\ge x_0$, for every natural $m,k,b$ and real $t$, if

$$
m\le 2x^{1/2},\qquad x^{1+\varepsilon}\le k,\qquad k\le t,\qquad 1\le b,
$$

then there exists a natural prime $l$ such that

$$
b<l,\qquad l\le 2b,\qquad \frac{bm}{t}<l,
$$

and

$$
c_0\,m\,x^\varepsilon\left(1+\frac{b}{l}\right)<t.
$$

Natural numbers are coerced to $\mathbb R$ in the real inequalities.
