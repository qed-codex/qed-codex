---
module: "src/Formalism/CMTypeGalois/StatementGroup.lean"
declarations: ["Formalism.Q3.IsCMTypeG", "Formalism.Q3.instDecidablePredFinsetIsCMTypeGOfFintypeOfDecidableEq", "Formalism.Q3.dualTypeG", "Formalism.Q3.countsG", "Formalism.Q3.stabG", "Formalism.Q3.CMTypeCount", "Formalism.Q3.TwoTypesG", "Formalism.Q3.HalfTypesG", "Formalism.Q3.LinkCM", "Formalism.Q3.GeneralImpliesCM", "Formalism.Q3.Gal3", "Formalism.Q3.cc", "Formalism.Q3.chiS", "Formalism.Q3.kerChi", "Formalism.Q3.chiQ", "Formalism.Q3.Hyp3", "Formalism.Q3.HostPrimes", "Formalism.Q3.KroneckerMeaning", "Formalism.Q3.e3", "Formalism.Q3.sgn", "Formalism.Q3.frobVec", "Formalism.Q3.modelDecomp", "Formalism.Q3.CondChar"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "467af37147ec9ca47e9808ae2ec6d3156deb8741c7f4540b4dcd45357257af8b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 5, "verified": 23, "wrong": 1}
---

# Setting

All declarations are in the namespace `Formalism.Q3`. The module begins with `open Finset`, so all uses of `univ`, `filter`, `erase`, `image`, and `insert` are the corresponding operations on finite sets. There are no ambient section variables or standing hypotheses. Unless otherwise noted, a type parameter $G$ is an arbitrary-universe type, written $G:\mathrm{Type}^*$. In D6–D10, the quantified type $G$ is instead required to lie in $\mathrm{Type}$ (universe $0$). No declaration is marked noncomputable; D10 is stated under classical logic (`open Classical in`) so that the finite filter and sum over characters are available. The notation $\mathbb Z^\times$ denotes the units of $\mathbb Z$. The reference declarations `Formalism.IsCMType`, `Formalism.dualType`, `Formalism.counts`, `Formalism.TwoTypes`, and `Formalism.HalfTypes` are cited only by name.

---

## D1. `Formalism.Q3.IsCMTypeG`

Parameters: implicit type $G:\mathrm{Type}^*$, implicit multiplication structure on $G$, explicit element $c:G$, and explicit finite set $\Phi:\mathrm{Finset}\,G$. The result is a proposition.

It defines $\operatorname{IsCMTypeG}(c,\Phi)$ to mean

$$
\forall g:G,\qquad g\in\Phi \iff cg\notin\Phi .
$$

No finiteness, group law, or condition on $c$ is assumed.

---

## D2. `Formalism.Q3.instDecidablePredFinsetIsCMTypeGOfFintypeOfDecidableEq`

This is an instance. Parameters: implicit type $G:\mathrm{Type}^*$, implicit multiplication structure on $G$, implicit `Fintype G`, implicit `DecidableEq G`, and explicit element $c:G$. It provides a decision procedure for the predicate

$$
\Phi\mapsto \operatorname{IsCMTypeG}(c,\Phi)
$$

on finite subsets $\Phi:\mathrm{Finset}\,G$. Thus for every $\Phi$ the proposition $\operatorname{IsCMTypeG}(c,\Phi)$ is decidable.

The instance is exactly the standard finite universal decidability instance `Fintype.decidableForallFintype`: it decides the universal quantification over the finite type $G$ appearing in the definition of `IsCMTypeG`.

---

## D3. `Formalism.Q3.dualTypeG`

Parameters: implicit type $G:\mathrm{Type}^*$, implicit monoid structure on $G$, implicit `DecidableEq G`, explicit element $c:G$, and explicit finite set $\Phi:\mathrm{Finset}\,G$. The result is a finite subset of $G$.

It defines

$$
\operatorname{dualTypeG}(c,\Phi)
=
\{1\}\cup \{\, cg \mid g\in \Phi\setminus\{1\}\,\}.
$$

In other words, first remove the element $1$ from $\Phi$, then left-multiply every remaining element by $c$, then insert $1$ into the resulting finite set.

---

## D4. `Formalism.Q3.countsG`

Parameters: implicit type $G:\mathrm{Type}^*$, explicit element $c:G$, explicit finite set $\Phi:\mathrm{Finset}\,G$, and explicit element $\sigma:G$. The result is a proposition.

It defines

$$
\operatorname{countsG}(c,\Phi,\sigma)
\quad\text{to mean}\quad
\sigma\notin\Phi \land \sigma\neq c.
$$

No multiplication or group structure is assumed.

---

## D5. `Formalism.Q3.stabG`

Parameters: implicit type $G:\mathrm{Type}^*$, implicit multiplication structure on $G$, implicit `Fintype G`, implicit `DecidableEq G`, and explicit finite set $\Phi:\mathrm{Finset}\,G$. The result is a finite subset of $G$.

It defines

$$
\operatorname{stabG}(\Phi)
=
\{\, h\in G \mid \forall g\in\Phi,\ hg\in\Phi \,\}.
$$

Thus it is the finite set of all $h$ which left-multiply every element of $\Phi$ into $\Phi$. No inverse or group law is assumed.

---

## D6. `Formalism.Q3.CMTypeCount`

This is a proposition. It quantifies over every type $G:\mathrm{Type}$ (universe $0$) with a commutative group structure, `Fintype G`, and `DecidableEq G`, and over every $c:G$ such that

$$
c\neq 1,\qquad c\cdot c=1.
$$

It asserts the conjunction

$$
\#\{\Phi:\mathrm{Finset}\,G \mid \operatorname{IsCMTypeG}(c,\Phi)\}
=
2^{\operatorname{card}(G)/2},
$$

and

$$
\#\{\Phi:\mathrm{Finset}\,G \mid \operatorname{IsCMTypeG}(c,\Phi)\land 1\in\Phi\}
=
2^{\operatorname{card}(G)/2-1}.
$$

The divisions and subtraction in the exponents are natural-number operations, with truncated subtraction.

---

## D7. `Formalism.Q3.TwoTypesG`

This is a proposition. It quantifies over every type $G:\mathrm{Type}$ (universe $0$) with a commutative group structure and `DecidableEq G`, and over every $c:G$ such that

$$
c\neq 1,\qquad c\cdot c=1.
$$

For every finite set $\Phi:\mathrm{Finset}\,G$, if

$$
\operatorname{IsCMTypeG}(c,\Phi)
\quad\text{and}\quad
1\in\Phi,
$$

then all of the following hold:

1. $\operatorname{IsCMTypeG}(c,\operatorname{dualTypeG}(c,\Phi))$.
2. $1\in\operatorname{dualTypeG}(c,\Phi)$.
3. For every $\sigma:G$, if $\sigma\neq 1$ and $\sigma\neq c$, then
   

$$
\operatorname{countsG}(c,\Phi,\sigma)
   \iff
   \neg\,\operatorname{countsG}(c,\operatorname{dualTypeG}(c,\Phi),\sigma).
$$

4. For every $s:G$, in $\mathbb Z$,
   

$$
\mathbf 1_{s\notin\Phi}+\mathbf 1_{s\notin\operatorname{dualTypeG}(c,\Phi)}
   =
   1-\mathbf 1_{s=1}+\mathbf 1_{s=c},
$$

   where each $\mathbf 1$ is the integer $1$ if the displayed condition holds and $0$ otherwise.

No `Fintype G` assumption is present in this declaration.

---

## D8. `Formalism.Q3.HalfTypesG`

This is a proposition. It quantifies over every type $G:\mathrm{Type}$ (universe $0$) with a commutative group structure, `Fintype G`, and `DecidableEq G`, and over every $c:G$ such that

$$
c\neq 1,\qquad c\cdot c=1.
$$

For every $\sigma:G$ with $\sigma\neq 1$ and $\sigma\neq c$, it asserts

$$
2\cdot
\#\{\Phi:\mathrm{Finset}\,G \mid
\operatorname{IsCMTypeG}(c,\Phi)\land 1\in\Phi\land \sigma\notin\Phi\land \sigma\neq c\}
=
\#\{\Phi:\mathrm{Finset}\,G \mid
\operatorname{IsCMTypeG}(c,\Phi)\land 1\in\Phi\}.
$$

The condition $\sigma\neq c$ appears explicitly in the filtered set, although it is also a hypothesis.

---

## D9. `Formalism.Q3.FlipParity`

This is a proposition. It quantifies over every type $G:\mathrm{Type}$ (universe $0$) with a commutative group structure, `Fintype G`, and `DecidableEq G`, and over every $c:G$ such that

$$
c\neq 1,\qquad c\cdot c=1.
$$

It asserts two things.

First, for every $\Phi:\mathrm{Finset}\,G$, if $\operatorname{IsCMTypeG}(c,\Phi)$ and $1\in\Phi$, then

$$
\Phi\setminus\operatorname{dualTypeG}(c,\Phi)
=
\Phi\setminus\{1\},
$$

and

$$
\#\bigl(\Phi\setminus\operatorname{dualTypeG}(c,\Phi)\bigr)
=
\operatorname{card}(G)/2-1.
$$

Here the subtraction is natural-number truncated subtraction.

Second, for every function

$$
\varepsilon:\mathrm{Finset}\,G\to\mathbb Z^\times,
$$

assume that for all $\Phi,\Psi:\mathrm{Finset}\,G$, if $\operatorname{IsCMTypeG}(c,\Phi)$, $\operatorname{IsCMTypeG}(c,\Psi)$, and

$$
\#(\Phi\setminus\Psi)=1,
$$

then

$$
\varepsilon(\Psi)=-\varepsilon(\Phi).
$$

Under this assumption, for every $\Phi:\mathrm{Finset}\,G$ with $\operatorname{IsCMTypeG}(c,\Phi)$ and $1\in\Phi$,

$$
\varepsilon(\operatorname{dualTypeG}(c,\Phi))
=
(-1)^{\operatorname{card}(G)/2-1}\cdot \varepsilon(\Phi),
$$

with the power taken in $\mathbb Z^\times$.

---

## D10. `Formalism.Q3.OddCharSum`

This is a proposition, stated under classical logic. It quantifies over every type $G:\mathrm{Type}$ (universe $0$) with a commutative group structure, `Fintype G`, and `DecidableEq G`, and over every $c:G$ such that

$$
c\neq 1,\qquad c\cdot c=1.
$$

For every $s:G$, it asserts

$$
\sum_{\substack{\psi:\operatorname{AddChar}(\operatorname{Additive}G,\mathbb C)\\
\psi(\operatorname{Additive.ofMul}(c))=-1}}
\psi(\operatorname{Additive.ofMul}(s))
=
\frac{|G|_{\mathbb C}}{2}
\left(
\mathbf 1_{s=1}-\mathbf 1_{s=c}
\right),
$$

where the right-hand indicators are complex numbers, and $|G|_{\mathbb C}$ is the cardinality of $G$ coerced to $\mathbb C$. The sum is over additive characters of the additive group underlying $G$, taking values in $\mathbb C$, satisfying the displayed condition at $c$.

---

## D11. `Formalism.Q3.LinkCM`

This is a proposition. For every natural number $l$ with `Fact l.Prime`, and every finite set $\Phi:\mathrm{Finset}\,(\mathbb Z/l\mathbb Z)^\times$, it asserts the conjunction of three statements:

1. $\operatorname{IsCMTypeG}(-1,\Phi)$ if and only if `Formalism.IsCMType` $\Phi$.
2. $\operatorname{dualTypeG}(-1,\Phi)=\texttt{Formalism.dualType}(\Phi)$.
3. For every $\sigma:(\mathbb Z/l\mathbb Z)^\times$,
   

$$
\operatorname{countsG}(-1,\Phi,\sigma)
   \iff
   \texttt{Formalism.counts}(\Phi,\sigma).
$$

Here $-1$ is the unit $-1$ in $(\mathbb Z/l\mathbb Z)^\times$. There is no hypothesis $3\le l$.

---

## D12. `Formalism.Q3.GeneralImpliesCM`

This is the proposition

$$
(\operatorname{TwoTypesG}\Rightarrow \texttt{Formalism.TwoTypes})
\land
(\operatorname{HalfTypesG}\Rightarrow \texttt{Formalism.HalfTypes}).
$$

The referenced `Formalism.TwoTypes` and `Formalism.HalfTypes` are used as black-box propositions.

---

## D13. `Formalism.Q3.Gal3`

This is a transparent abbreviation for the type

$$
\mathrm{Gal}_3 := \mathrm{Fin}\,3\to \mathbb Z^\times,
$$

i.e. the type of functions from the three-element index set $\{0,1,2\}$ to the units of $\mathbb Z$. No new structure is introduced.

---

## D14. `Formalism.Q3.cc`

This defines the element

$$
cc:\mathrm{Gal}_3
$$

to be the constant function with value $-1$:

$$
cc(i)=-1\qquad\text{for all }i:\mathrm{Fin}\,3.
$$

---

## D15. `Formalism.Q3.chiS`

Parameters: explicit $S:\mathrm{Finset}\,(\mathrm{Fin}\,3)$ and explicit $g:\mathrm{Gal}_3$. The result is an element of $\mathbb Z^\times$. It defines

$$
\chi_S(S,g)=\prod_{i\in S} g(i),
$$

the product in $\mathbb Z^\times$ over the finite set $S$. For $S=\varnothing$, this is the empty product $1$.

---

## D16. `Formalism.Q3.kerChi`

Parameter: explicit $S:\mathrm{Finset}\,(\mathrm{Fin}\,3)$. It defines the finite subset

$$
\ker\chi_S
=
\{\, g:\mathrm{Gal}_3 \mid \chi_S(S,g)=1 \,\}
$$

of $\mathrm{Gal}_3$, obtained by filtering the universal finite set of all functions $\mathrm{Fin}\,3\to\mathbb Z^\times$ by the equation $\prod_{i\in S}g(i)=1$.

---

## D17. `Formalism.Q3.TriEnumeration`

This is a proposition, a conjunction of the following twelve statements. All finite sets below are `Finset`s, and all filters are over the indicated universal finite sets.

1. For every $S:\mathrm{Finset}\,(\mathrm{Fin}\,3)$,
   

$$
\chi_S(S,cc)=(-1)^{\#S}.
$$

2. The number of finite subsets $S\subseteq \mathrm{Fin}\,3$ with odd cardinality is $4$:
   

$$
\#\{S:\mathrm{Finset}\,(\mathrm{Fin}\,3)\mid \operatorname{Odd}(\#S)\}=4.
$$

3. The number of nonempty finite subsets $S\subseteq \mathrm{Fin}\,3$ with even cardinality is $3$:
   

$$
\#\{S:\mathrm{Finset}\,(\mathrm{Fin}\,3)\mid S\neq\varnothing\land \operatorname{Even}(\#S)\}=3.
$$

4. For every $g:\mathrm{Gal}_3$ and every natural number $D$,
   

$$
g^D=cc
   \iff
   g=cc\land \operatorname{Odd}(D),
$$

   where the power is taken in the group $\mathrm{Gal}_3$.

5. For every $g:\mathrm{Gal}_3$, if $g\neq 1$, then
   

$$
\operatorname{orderOf}(g)=2.
$$

6. The number of $\Phi:\mathrm{Finset}\,\mathrm{Gal}_3$ satisfying $\operatorname{IsCMTypeG}(cc,\Phi)$ is $16$:
   

$$
\#\{\Phi:\mathrm{Finset}\,\mathrm{Gal}_3\mid \operatorname{IsCMTypeG}(cc,\Phi)\}=16.
$$

7. For every $\Phi:\mathrm{Finset}\,\mathrm{Gal}_3$, if $\operatorname{IsCMTypeG}(cc,\Phi)$, then
   

$$
\#\operatorname{stabG}(\Phi)=1 \quad\text{or}\quad \#\operatorname{stabG}(\Phi)=4.
$$

8. The number of $\Phi:\mathrm{Finset}\,\mathrm{Gal}_3$ satisfying $\operatorname{IsCMTypeG}(cc,\Phi)$ and $\#\operatorname{stabG}(\Phi)=4$ is $8$.

9. The number of $\Phi:\mathrm{Finset}\,\mathrm{Gal}_3$ satisfying $\operatorname{IsCMTypeG}(cc,\Phi)$ and $\#\operatorname{stabG}(\Phi)=1$ is $8$.

10. For every $S:\mathrm{Finset}\,(\mathrm{Fin}\,3)$ with odd cardinality,
    

$$
\#\{\Phi:\mathrm{Finset}\,\mathrm{Gal}_3\mid
    \operatorname{IsCMTypeG}(cc,\Phi)\land \operatorname{stabG}(\Phi)=\ker\chi_S\}
    =2.
$$

11. For every $\Phi:\mathrm{Finset}\,\mathrm{Gal}_3$, if $\operatorname{IsCMTypeG}(cc,\Phi)$ and $\#\operatorname{stabG}(\Phi)=4$, then there exists $S:\mathrm{Finset}\,(\mathrm{Fin}\,3)$ such that $\#S$ is odd,
    

$$
\operatorname{stabG}(\Phi)=\ker\chi_S,
$$

    and either
    

$$
\Phi=\ker\chi_S
    \quad\text{or}\quad
    \Phi=\{\, cc\cdot g\mid g\in\ker\chi_S\,\}.
$$

12. For every $\Phi:\mathrm{Finset}\,\mathrm{Gal}_3$, if $\operatorname{IsCMTypeG}(cc,\Phi)$ and $1\in\Phi$, then for every $s:\mathrm{Gal}_3$, in $\mathbb Q$,
    

$$
\mathbf 1_{s\notin\Phi}
    +
    \mathbf 1_{s\notin\operatorname{dualTypeG}(cc,\Phi)}
    =
    1-\frac14
    \sum_{\substack{S:\mathrm{Finset}\,(\mathrm{Fin}\,3)\\
    \operatorname{Odd}(\#S)}}
    \bigl(\operatorname{val}(\chi_S(S,s)):\mathbb Q\bigr),
$$

    where $\operatorname{val}(\chi_S(S,s))$ means the underlying integer of the unit $\chi_S(S,s)$, coerced to $\mathbb Q$, and the left-hand indicators are interpreted in $\mathbb Q$.

---

## D18. `Formalism.Q3.chiQ`

Parameters: explicit $q:\mathbb N$ and explicit $n:\mathbb Z$. The result is an integer. It defines

$$
\chi_Q(q,n)=\operatorname{jacobiSym}(n,q),
$$

the Jacobi symbol of the integer $n$ modulo the natural number $q$. No primality hypothesis is included.

---

## D19. `Formalism.Q3.Hyp3`

Parameter: explicit $q:\mathrm{Fin}\,3\to\mathbb N$. It defines the proposition

$$
\operatorname{Hyp3}(q)
=
\Bigl(\forall i:\mathrm{Fin}\,3,\ \operatorname{Prime}(q(i))\land q(i)\bmod 4=3\Bigr)
\land
\operatorname{Injective}(q).
$$

Thus all three entries $q(0),q(1),q(2)$ are primes congruent to $3$ modulo $4$, and they are pairwise distinct.

---

## D20. `Formalism.Q3.HostPrimes`

Parameter: explicit $q:\mathrm{Fin}\,3\to\mathbb N$. It defines

$$
\operatorname{HostPrimes}(q)
=
\operatorname{Hyp3}(q)
\land
\operatorname{jacobiSym}(q(0),q(1))=1
\land
\operatorname{jacobiSym}(q(1),q(2))=1
\land
\operatorname{jacobiSym}(q(2),q(0))=1,
$$

where in each Jacobi symbol the first entry is the natural number coerced to an integer and the second entry is the natural modulus.

---

## D21. `Formalism.Q3.KroneckerMeaning`

This is a proposition. For every natural number $q$, if $q$ is prime and $q\bmod 4=3$, then all of the following hold:

1. For every natural number $p$, if $p$ is prime, $p\neq 2$, and $p\neq q$, then
   

$$
\chi_Q(q,p)=\operatorname{jacobiSym}(-(q:\mathbb Z),p).
$$

2. 

$$
\chi_Q(q,2)=1 \iff q\bmod 8=7.
$$

3. 

$$
\chi_Q(q,-1)=-1.
$$

All equalities are in $\mathbb Z$.

---

## D22. `Formalism.Q3.e3`

Parameter: explicit $i:\mathrm{Fin}\,3$. It defines the element

$$
e_3(i):\mathrm{Gal}_3
$$

by

$$
e_3(i)= \operatorname{Pi.mulSingle}(i,-1),
$$

i.e. the function $\mathrm{Fin}\,3\to\mathbb Z^\times$ which equals $-1$ at coordinate $i$ and equals $1$ at every other coordinate.

---

## D23. `Formalism.Q3.sgn`

Parameter: explicit $z:\mathbb Z$. It defines an element of $\mathbb Z^\times$ by

$$
\operatorname{sgn}(z)=
\begin{cases}
1,& z=1,\\
-1,& z\neq 1.
\end{cases}
$$

Thus this is not the usual sign function on integers: it returns $-1$ for every integer other than $1$, including $0$ and $-1$.

---

## D24. `Formalism.Q3.frobVec`

Parameters: explicit $q:\mathrm{Fin}\,3\to\mathbb N$ and explicit $i:\mathrm{Fin}\,3$. It defines an element

$$
\operatorname{frobVec}(q,i):\mathrm{Gal}_3.
$$

For each $j:\mathrm{Fin}\,3$, its $j$-th coordinate is

$$
\operatorname{frobVec}(q,i)(j)
=
\begin{cases}
1,& j=i,\\
\operatorname{sgn}\bigl(\chi_Q(q(j),q(i))\bigr),& j\neq i.
\end{cases}
$$

In the second line, $q(i)$ is used as an integer argument to $\chi_Q$.

---

## D25. `Formalism.Q3.modelDecomp`

Parameters: explicit $q:\mathrm{Fin}\,3\to\mathbb N$ and explicit $i:\mathrm{Fin}\,3$. It defines a subgroup

$$
\operatorname{modelDecomp}(q,i)\le \mathrm{Gal}_3
$$

to be the subgroup generated by the two-element set

$$
\{\, e_3(i),\ \operatorname{frobVec}(q,i) \,\}.
$$

The subgroup is taken inside the group $\mathrm{Gal}_3$ with pointwise multiplication.

---

## D26. `Formalism.Q3.HostTable`

This is a proposition. For every $q:\mathrm{Fin}\,3\to\mathbb N$, if $\operatorname{HostPrimes}(q)$, then all of the following hold:

1. For all $i,j:\mathrm{Fin}\,3$ with $i\neq j$,
   

$$
\operatorname{jacobiSym}(-(q(j):\mathbb Z),q(i))
   =
   \chi_Q(q(j),q(i)).
$$

2. 

$$
\chi_Q(q(1),q(0))=1
   \quad\text{and}\quad
   \chi_Q(q(2),q(0))=-1.
$$

3. 

$$
\chi_Q(q(0),q(1))=-1
   \quad\text{and}\quad
   \chi_Q(q(2),q(1))=1.
$$

4. 

$$
\chi_Q(q(0),q(2))=1
   \quad\text{and}\quad
   \chi_Q(q(1),q(2))=-1.
$$

5. 

$$
\operatorname{modelDecomp}(q,0)
   =
   \operatorname{Subgroup.closure}\{(-1,1,1),(1,1,-1)\},
$$

   where these vectors are elements of $\mathrm{Gal}_3$ with coordinates indexed by $0,1,2$.

6. 

$$
\operatorname{modelDecomp}(q,1)
   =
   \operatorname{Subgroup.closure}\{(1,-1,1),(-1,1,1)\}.
$$

7. 

$$
\operatorname{modelDecomp}(q,2)
   =
   \operatorname{Subgroup.closure}\{(1,1,-1),(1,-1,1)\}.
$$

8. For every $i:\mathrm{Fin}\,3$,
   

$$
cc\notin \operatorname{modelDecomp}(q,i).
$$

9. If $q(0)\bmod 8=7$, then
   

$$
\chi_Q(q(0),2)=1
   \quad\text{and}\quad
   \bigl(j\mapsto \operatorname{sgn}(\chi_Q(q(j),2))\bigr)\neq cc.
$$

   Here the function on the left is an element of $\mathrm{Gal}_3$, and the second argument $2$ to $\chi_Q$ is the integer $2$.

---

## D27. `Formalism.Q3.BiquadFails`

This is a proposition. For all natural numbers $q,q'$, if $q$ and $q'$ are prime, $q\bmod 4=3$, $q'\bmod 4=3$, and $q\neq q'$, then at least one of the following two membership statements holds in the group $\mathrm{Fin}\,2\to\mathbb Z^\times$ under pointwise multiplication:

1. The constant function $(-1,-1)$ lies in the subgroup generated by
   

$$
(-1,1)
   \quad\text{and}\quad
   (1,\operatorname{sgn}(\chi_Q(q',q))).
$$

   Here $(-1,1)$ is the function with coordinate $0$ equal to $-1$ and coordinate $1$ equal to $1$.

2. The constant function $(-1,-1)$ lies in the subgroup generated by
   

$$
(1,-1)
   \quad\text{and}\quad
   (\operatorname{sgn}(\chi_Q(q,q')),1).
$$

   Here $(1,-1)$ is the function with coordinate $0$ equal to $1$ and coordinate $1$ equal to $-1$.

The expressions $\chi_Q(q',q)$ and $\chi_Q(q,q')$ use the second displayed natural number as an integer argument.

---

## D28. `Formalism.Q3.CondChar`

This is a proposition. For every $q:\mathrm{Fin}\,3\to\mathbb N$, if $\operatorname{Hyp3}(q)$, then both of the following hold.

1. For every $S:\mathrm{Finset}\,(\mathrm{Fin}\,3)$, there exists a Dirichlet character
   

$$
\chi:\operatorname{DirichletCharacter}\Bigl(\mathbb C,\prod_{i\in S}q(i)\Bigr)
$$

   such that:
   - for every integer $n$,
     

$$
\chi(n)=\prod_{i\in S}\bigl(\chi_Q(q(i),n):\mathbb C\bigr),
$$

     where the right-hand product is in $\mathbb C$;
   - $\chi$ is primitive;
   - 

$$
\chi(-1)=(-1)^{\#S}
$$

     in $\mathbb C$.

2. The product over all finite subsets $S\subseteq \mathrm{Fin}\,3$ of the moduli $\prod_{i\in S}q(i)$ satisfies
   

$$
\prod_{S:\mathrm{Finset}\,(\mathrm{Fin}\,3)}
   \prod_{i\in S}q(i)
   =
   (q(0)q(1)q(2))^4.
$$

   This is an equality in $\mathbb N$.

---

## D29. `Formalism.Q3.NonVac`

This is a proposition. Let

$$
v=(7,31,11):\mathrm{Fin}\,3\to\mathbb N,
$$

i.e. $v(0)=7$, $v(1)=31$, and $v(2)=11$. Then `NonVac` is the conjunction

$$
\operatorname{HostPrimes}(v)
\land
v(0)\bmod 8=7
\land
\forall i:\mathrm{Fin}\,3,\ 3<v(i).
$$

Thus it records that the vector $(7,31,11)$ satisfies `HostPrimes`, that its first entry is $7$ modulo $8$, and that all three entries are greater than $3$.
