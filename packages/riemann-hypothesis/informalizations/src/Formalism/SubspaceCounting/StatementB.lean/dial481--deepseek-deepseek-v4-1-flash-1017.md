---
module: "src/Formalism/SubspaceCounting/StatementB.lean"
declarations: ["Formalism.G0.window", "Formalism.G0.CondA", "Formalism.G0.CondC", "Formalism.G0.fTail", "Formalism.G0.tailSum", "Formalism.G0.TailConcavity", "Formalism.G0.gaussBinom", "Formalism.G0.countAbove", "Formalism.G0.countBelow", "Formalism.G0.SubspaceCount"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6feb49519d3b838747472b696c2b18b3c878702167bbe58b20434b70df7b2e78", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 4, "verified": 10, "wrong": 5}
---

# Setting

The module is in the namespace `Formalism.G0` and in a noncomputable section, so its declarations are treated as noncomputable. The scoped `BigOperators` notation is open, enabling finite-sum notation. No ambient variables are declared once for all; each declaration introduces its own parameters or quantified variables.

In the descriptions below, $[m]$ denotes the finite set $\{0,1,\ldots,m-1\}$, corresponding to Lean’s `Finset.range m`. Natural-number subtraction and division are Lean’s natural operations: subtraction truncates at $0$, and division is integer division. `Nat.card` means cardinality as a natural number. For submodules, `finrank` means module dimension over the base field. In D14–D19, every type variable is declared in `Type` (universe $0$), not in an arbitrary universe.

---

## D1. `Formalism.G0.window`

For natural numbers $n,i,L$, all explicit, `window(n,i,L)` is the finite set of natural numbers

$$
\{\, (i+j)\bmod n \mid j\in [L] \,\}.
$$

It is the image of $[L]$ under $j\mapsto (i+j)\bmod n$, using Lean’s natural-number modulo operation. Repeated residues are identified because the result is a finite set. There is no positivity or other assumption on $n,i,L$. The return type is a finite set of natural numbers.

---

## D2. `Formalism.G0.CondA`

For natural numbers $n,T,L_2,K$, all explicit, with $T$ a finite set of natural numbers, `CondA(n,T,L_2,K)` is the proposition:

$$
\forall i\in\mathbb{N},\quad i<n \;\Longrightarrow\; |T\cap \mathrm{window}(n,i,L_2)|\le K.
$$

Thus every length-$L_2$ window beginning at an $i<n$ meets $T$ in at most $K$ elements. The return type is `Prop`.

---

## D3. `Formalism.G0.GoodRun`

For natural numbers $n,T,L_2,R,i,e$, all explicit, with $T$ a finite set of natural numbers, `GoodRun(n,T,L_2,R,i,e)` is the proposition that there exists a function

$$
u:[R]\to\mathbb{N}
$$

such that:

1. $u$ is strictly increasing: if $l<l'$ in $[R]$, then $u(l)<u(l')$.
2. For every $l\in [R]$, $u(l)\le e$.
3. For every $l\in [R]$, $(i+u(l))\bmod n\in T$.
4. For every $l\in [R]$, $(i+u(l))\bmod n$ is even.
5. For every $l\in [R]$ with $l+1<R$, letting $l+1$ denote the successor index, one has

$$
L_2 < 2\bigl(u(l+1)-u(l)\bigr),
$$

and for every natural $d$ with

$$
u(l)<d<u(l+1),
$$

one has $(i+d)\bmod n\notin T$.

The function $u$ is existentially quantified, not an explicit parameter. The return type is `Prop`.

---

## D4. `Formalism.G0.CondB`

For natural numbers $n,T,L_2,r,N_1$, all explicit, with $T$ a finite set of natural numbers, `CondB(n,T,L_2,r,N_1)` is the proposition:

$$
\forall i,e\in\mathbb{N},\quad
i<n \;\Longrightarrow\; e<n \;\Longrightarrow\;
N_1 \le \#\{d\in [e+1]\mid (i+d)\bmod n\in T\}
\;\Longrightarrow\;
\mathrm{GoodRun}(n,T,L_2,3r,i,e).
$$

Here $\{d\in [e+1]\}$ means $d=0,1,\ldots,e$. Thus if among the first $e+1$ consecutive residues starting at $i$ there are at least $N_1$ points of $T$, then a `GoodRun` of length $3r$ exists starting at $i$ and ending by $e$. The return type is `Prop`.

---

## D5. `Formalism.G0.CondC`

For natural numbers $n,T,G$, all explicit, with $T$ a finite set of natural numbers, `CondC(n,T,G)` is the proposition:

$$
\forall i\in T,\quad \exists d\in\mathbb{N},\quad
1\le d\le G \;\wedge\; (i+d)\bmod n\in T.
$$

Thus every element of $T$ has another element of $T$ reachable by adding some positive $d\le G$ modulo $n$. The return type is `Prop`.

---

## D6. `Formalism.G0.GoodOrbit`

For natural numbers $n,T,L_2,K,r,N_1,G$, all explicit, with $T$ a finite set of natural numbers, `GoodOrbit(n,T,L_2,K,r,N_1,G)` is the conjunction

$$
\mathrm{CondA}(n,T,L_2,K)
\;\wedge\;
\mathrm{CondB}(n,T,L_2,r,N_1)
\;\wedge\;
\mathrm{CondC}(n,T,G)
\;\wedge\;
N_1\le |T|.
$$

The return type is `Prop`.

---

## D7. `Formalism.G0.probNotGood`

For $n\in\mathbb{N}$, $\delta\in\mathbb{R}$, and $L_2,K,r,N_1,G\in\mathbb{N}$, all explicit, `probNotGood(n,\delta,L_2,K,r,N_1,G)` is the real number

$$
\sum_{T\subseteq [n]} f(T),
$$

where $T$ ranges over all finite subsets of $[n]$, and

$$
f(T)=
\begin{cases}
\delta^{|T|-1}(1-\delta)^{n-|T|},
& \text{if }0\in T\text{ and }\neg\,\mathrm{GoodOrbit}(n,T,L_2,K,r,N_1,G),\\
0,&\text{otherwise}.
\end{cases}
$$

The exponents use natural-number subtraction. The definition uses classical logic, as it is in a noncomputable section. The return type is $\mathbb{R}$.

---

## D8. `Formalism.G0.binLower`

For $n\in\mathbb{N}$, $\delta\in\mathbb{R}$, and $N\in\mathbb{N}$, all explicit, `binLower(n,\delta,N)` is the real number

$$
\sum_{j=0}^{N-1} \binom{n}{j}\,\delta^j(1-\delta)^{n-j},
$$

where $\binom{n}{j}$ is the natural binomial coefficient viewed as a real number, and $n-j$ is natural subtraction. The sum is over $j\in [N]$. The return type is $\mathbb{R}$.

---

## D9. `Formalism.G0.ChoiceOfTops`

`ChoiceOfTops` is a proposition with no parameters. It asserts: for all

$$
n\in\mathbb{N},\quad \delta\in\mathbb{R},\quad L_2,K,r,N_1,G\in\mathbb{N},
$$

if

$$
2\le n,\quad n\text{ is even},\quad 0\le\delta,\quad 1\le L_2,\quad L_2\delta\le 1,\quad 1\le r,\quad 3r\le N_1,
$$

then

$$
\begin{aligned}
&\mathrm{probNotGood}(n,\delta,L_2,K,r,N_1,G)\\
&\le n\binom{L_2}{K}\delta^K
+ n\left(1-\left(\frac12\right)^{3r}(1-L_2\delta)^{3r}\right)^{N_1/(3r)-1}
+ n(1-\delta)^G
+ \mathrm{binLower}(n,\delta,N_1).
\end{aligned}
$$

In this inequality $n,L_2,K,r,N_1,G$ are coerced to real numbers where needed, $\binom{L_2}{K}$ is the natural binomial coefficient viewed as real, and all powers have natural exponents. The exponent $N_1/(3r)-1$ uses natural division and natural subtraction. The quantifiers are explicit binders in the definition. The return type is `Prop`.

---

## D10. `Formalism.G0.fTail`

For natural numbers $k',y$, both explicit, `fTail(k',y)` is the real number

$$
\log\!\left(\binom{y+k'}{k'}\right),
$$

where $\log$ is the real logarithm and the binomial coefficient is viewed as a real number. The return type is $\mathbb{R}$. There are no additional assumptions.

---

## D11. `Formalism.G0.tailSum`

There is an implicit natural number $N$. For an explicit function $x:[N]\to\mathbb{N}$ and an explicit $u\in\mathbb{N}$, `tailSum(x,u)` is the natural number

$$
\sum_{l=0}^{N-1}
\begin{cases}
x(l),& u\le l,\\
0,& l<u.
\end{cases}
$$

Equivalently, it is the sum of $x(l)$ over all indices $l\in [N]$ with $l\ge u$. The parameter $N$ is implicit; $x$ and $u$ are explicit. The return type is $\mathbb{N}$.

---

## D12. `Formalism.G0.TailConcavity`

`TailConcavity` is a proposition with no parameters. It asserts: for all

$$
N,k',X,u_0\in\mathbb{N},\quad \alpha,B:[N]\to\mathbb{N},\quad h_u:u_0<N,
$$

if

1. $k'\le B(l)$ for every $l\in [N]$;
2. for every $l\in [N]$ with $l+1<N$,
   

$$
4B(l+1)\le B(l),
$$

   where $B(l+1)$ uses the successor index;
3. for every $u\in\mathbb{N}$,
   

$$
\mathrm{tailSum}(\alpha,u)\le \mathrm{tailSum}(B,u);
$$

4. 

$$
\mathrm{tailSum}(\alpha,u_0)+X\le \mathrm{tailSum}(B,u_0);
$$

then

$$
\sum_{l\in [N]} \mathrm{fTail}(k',\alpha(l))
\le
\sum_{l\in [N]} \mathrm{fTail}(k',B(l))
-
\frac{X\cdot k'}{4B(u_0)}.
$$

The subtraction and division on the right are in $\mathbb{R}$, with $X,k',B(u_0)$ coerced to real numbers. The proof $h_u:u_0<N$ is an explicit binder. The return type is `Prop`.

---

## D13. `Formalism.G0.gaussBinom`

For an explicit natural number $q$, `gaussBinom(q)` is the binary function $G(q;n,k)$ on natural numbers $n,k$, defined recursively by

$$
G(q;n,0)=1,
$$

$$
G(q;0,k+1)=0,
$$

$$
G(q;n+1,k+1)=G(q;n,k)+q^{k+1}G(q;n,k+1).
$$

The parameter $q$ is explicit, and the two natural arguments $n,k$ are explicit arguments of the resulting function. The return type is $\mathbb{N}$.

---

## D14. `Formalism.G0.countAbove`

Let $F$ and $W$ be types in `Type` (universe $0$). Assume, as implicit typeclass parameters, that $F$ is a field, $W$ is an additive commutative group, $W$ is an $F$-module, and $W$ is finite. The type variables $F,W$ and the typeclass assumptions are implicit.

For an explicit submodule $A$ of $W$ and an explicit natural number $j$, `countAbove(A,j)` is the natural cardinality of the type of all submodules $U$ of $W$ such that

$$
A\le U \quad\text{and}\quad \dim_F U = j.
$$

Thus it counts the $j$-dimensional $F$-submodules of $W$ that contain $A$. The return type is $\mathbb{N}$.

---

## D15. `Formalism.G0.countBelow`

Let $F$ and $W$ be types in `Type` (universe $0$). Assume, as implicit typeclass parameters, that $F$ is a field, $W$ is an additive commutative group, $W$ is an $F$-module, and $W$ is finite. The type variables $F,W$ and the typeclass assumptions are implicit.

For an explicit submodule $A$ of $W$ and an explicit natural number $j$, `countBelow(A,j)` is the natural cardinality of the type of all submodules $U$ of $W$ such that

$$
U\le A \quad\text{and}\quad \dim_F U = j.
$$

Thus it counts the $j$-dimensional $F$-submodules of $A$. The return type is $\mathbb{N}$.

---

## D16. `Formalism.G0.SubspaceCount`

`SubspaceCount` is a proposition with no parameters. It asserts: for all types $F,W$ in `Type` (universe $0$), with implicit typeclass assumptions that $F$ is a field, $F$ is a finite type, $W$ is an additive commutative group, $W$ is an $F$-module, and $W$ is finite, and for every explicit $k\in\mathbb{N}$,

$$
\mathrm{countBelow}(\top,k)
=
G\bigl(|F|;\dim_F W,k\bigr),
$$

where $\top$ is the top submodule $W$ of $W$, $|F|$ is the cardinality of $F$, and $G$ is `gaussBinom`. The equality is in $\mathbb{N}$. The type variables $F,W$, the typeclass assumptions, and the field finiteness assumption are implicit; $k$ is explicit. The return type is `Prop`.

---

## D17. `Formalism.G0.QVandermonde`

`QVandermonde` is a proposition with no parameters. It asserts: for all $q,m,g,n\in\mathbb{N}$, both of the following identities hold, where $G=\mathrm{gaussBinom}$:

$$
G(q;m+g,n)
=
\sum_{l=0}^{n}
q^{\,l(m+l-n)}\,
G(q;m,n-l)\,
G(q;g,l),
$$

and

$$
G(q;m+g,n)
=
\sum_{l=0}^{n}
q^{\,(n-l)(g-l)}\,
G(q;m,n-l)\,
G(q;g,l).
$$

All arithmetic is in $\mathbb{N}$; the exponents use natural subtraction. The quantified variables $q,m,g,n$ are explicit. The return type is `Prop`.

---

## D18. `Formalism.G0.TypeIIUp`

`TypeIIUp` is a proposition with no parameters. It asserts: for all types $F,P,Q$ in `Type` (universe $0$), with implicit typeclass assumptions

$$
\text{Field }F,\quad \text{Fintype }F,\quad
\text{AddCommGroup }P,\quad \text{Module }F\,P,\quad \text{Finite }P,\quad
\text{AddCommGroup }Q,\quad \text{Module }F\,Q,\quad \text{Finite }Q,
$$

for every explicit $F$-linear map $f:P\to Q$ and explicit $N,g,j\in\mathbb{N}$, if

$$
\dim_F P=N
\quad\text{and}\quad
\dim_F Q=N+g,
$$

then

$$
\bigl(\mathrm{countAbove}(\operatorname{range} f,j)\bigr)
=
\sum_{l=0}^{j}
(|F|)^{l(N+l-j)}\,
G(|F|;g,l)\,
\#\left\{
U\le P \;\middle|\;
U\le \ker f,\ \dim_F U+(j-l)=N
\right\},
$$

where the left side and all factors on the right are interpreted in $\mathbb{Z}$. More precisely, `countAbove` is cast to $\mathbb{Z}$, $G(|F|;g,l)$ is the natural Gaussian binomial coefficient viewed in $\mathbb{Z}$, and the cardinality of the displayed subtype is also viewed in $\mathbb{Z}$. The exponent uses natural arithmetic with truncated subtraction. The type variables and typeclass assumptions are implicit; $f,N,g,j$ are explicit. The return type is `Prop`.

---

## D19. `Formalism.G0.TypeIIDown`

`TypeIIDown` is a proposition with no parameters. It asserts: for all types $F,P,Q$ in `Type` (universe $0$), with implicit typeclass assumptions

$$
\text{Field }F,\quad \text{Fintype }F,\quad
\text{AddCommGroup }P,\quad \text{Module }F\,P,\quad \text{Finite }P,\quad
\text{AddCommGroup }Q,\quad \text{Module }F\,Q,\quad \text{Finite }Q,
$$

for every explicit $F$-linear map $f:P\to Q$ and explicit $N,g,j\in\mathbb{N}$, if

$$
\dim_F P=N
\quad\text{and}\quad
\dim_F Q=N+g,
$$

then

$$
\#\left\{
U\le Q \;\middle|\;
\operatorname{range} f\le U,\ \dim_F U+j=N+g
\right\}
=
\sum_{l=0}^{j}
(|F|)^{(j-l)(g-l)}\,
G(|F|;g,l)\,
\mathrm{countBelow}(\ker f,j-l),
$$

where the left cardinality and the factors on the right are interpreted in $\mathbb{Z}$. More precisely, the left cardinality is cast to $\mathbb{Z}$, $G(|F|;g,l)$ is viewed in $\mathbb{Z}$, and `countBelow(ker f,j-l)` is the natural count of submodules of $\ker f$ of dimension $j-l$, viewed in $\mathbb{Z}$. The exponent uses natural subtraction. The type variables and typeclass assumptions are implicit; $f,N,g,j$ are explicit. The return type is `Prop`.
