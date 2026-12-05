---
module: "src/Formalism/GradedWeylDivisibility/StatementA.lean"
declarations: ["Formalism.GradedWeylDivisibility.colW", "Formalism.GradedWeylDivisibility.rowW", "Formalism.GradedWeylDivisibility.rowDeg", "Formalism.GradedWeylDivisibility.shapeDeg", "Formalism.GradedWeylDivisibility.nuNext", "Formalism.GradedWeylDivisibility.rowNu", "Formalism.GradedWeylDivisibility.sub", "Formalism.GradedWeylDivisibility.RowNuSum", "Formalism.GradedWeylDivisibility.InterlaceRange", "Formalism.GradedWeylDivisibility.FockHerm", "Formalism.GradedWeylDivisibility.FockPos", "Formalism.GradedWeylDivisibility.FockMono", "Formalism.GradedWeylDivisibility.FockWeightOrth", "Formalism.GradedWeylDivisibility.FockSubAdj", "Formalism.GradedWeylDivisibility.FockUnitary", "Formalism.GradedWeylDivisibility.DomPow"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6bd49d60c3c892f2b1294b6a8dbc6cac1414e2ce45a66d54ad6411c194f0039c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 51, "undecided": 35, "verified": 16, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.GradedWeylDivisibility`. It is a `noncomputable` section and opens `MvPolynomial`. Before the Fock declarations it also opens `Formalism.REAL (fockF)`.

Throughout, $r,n,s,K,k$ are natural numbers, and $Fin\,m$ denotes the finite type $\{0,\dots,m-1\}$. For $a:Fin\,r$, $a.val$ is its underlying natural number. For a commutative ring $R$, write

$$
P_{r,n}(R)=R[x_{a,s}\mid a:Fin\,r,\ s:Fin\,n]
$$

for the multivariate polynomial ring indexed by $Fin\,r\times Fin\,n$, with variables $x_{a,s}$. Constant polynomials are denoted $C(c)$. The module uses weighted homogeneous submodules and components, algebra homomorphisms over $R$, matrix determinants, row and column gradings, and the Fock form `Formalism.REAL.fockF`.

The definitions D4–D17 take $R$ as a universe-polymorphic type with a commutative ring structure. The definition D19 takes $\sigma$ as a universe-polymorphic type. In the proposition definitions D20–D38, every quantified $R$ is a type in `Type` (universe $0$); in D39–D46 every quantified $\sigma$, and also $M$ in D42, is a type in `Type` (universe $0$). For $\nu:Fin\,n\to\mathbb N$, the hypothesis `Antitone ν` means $i\le j\Rightarrow \nu(j)\le \nu(i)$.

All listed declarations are definitions. D20–D51 define propositions.

---

## D1. `Formalism.GradedWeylDivisibility.colW`

Explicit parameters are $r,n:\mathbb N$. It defines a function

$$
Fin\,r\times Fin\,n\to (Fin\,n\to\mathbb N).
$$

For a pair $(a,s)$, the value is the standard basis vector on $Fin\,n$ with value $1$ at $s$ and $0$ elsewhere. Thus the first coordinate $a$ is ignored.

---

## D2. `Formalism.GradedWeylDivisibility.rowW`

Explicit parameters are $r,n:\mathbb N$. It defines a function

$$
Fin\,r\times Fin\,n\to (Fin\,r\to\mathbb N).
$$

For a pair $(a,s)$, the value is the standard basis vector on $Fin\,r$ with value $1$ at $a$ and $0$ elsewhere. Thus the second coordinate $s$ is ignored.

---

## D3. `Formalism.GradedWeylDivisibility.rowDeg`

Implicit parameters are $r,n:\mathbb N$. Explicit parameters are a finitely supported exponent vector

$$
m:Fin\,r\times Fin\,n\to_{\mathrm{finsupp}}\mathbb N
$$

and $a:Fin\,r$. The value is

$$
\operatorname{rowDeg}(m,a)=\sum_{s:Fin\,n} m(a,s).
$$

So it is the total exponent of $m$ in row $a$.

---

## D4. `Formalism.GradedWeylDivisibility.colAddGen`

Explicit parameters are a type $R$ with a commutative ring structure, and $l,j:Fin\,n$. The natural numbers $r,n$ are implicit. It defines an $R$-algebra homomorphism

$$
P_{r,n}(R)\longrightarrow P_{r,n}^{\mathrm{Option}}(R),
$$

where the target has variables indexed by $\mathrm{Option}(Fin\,r\times Fin\,n)$. On a variable $x_{a,s}$,

$$
x_{a,s}\longmapsto
\begin{cases}
x_{\mathrm{some}(a,s)}+x_{\mathrm{none}}x_{\mathrm{some}(a,l)}, & s=j,\\
x_{\mathrm{some}(a,s)}, & s\ne j.
\end{cases}
$$

---

## D5. `Formalism.GradedWeylDivisibility.colAdd`

Explicit parameters are a type $R$ with a commutative ring structure, $l,j:Fin\,n$, and $c:R$. The natural numbers $r,n$ are implicit. It defines an $R$-algebra homomorphism

$$
P_{r,n}(R)\longrightarrow P_{r,n}(R)
$$

on variables by

$$
x_{a,s}\longmapsto
\begin{cases}
x_{a,s}+c\,x_{a,l}, & s=j,\\
x_{a,s}, & s\ne j.
\end{cases}
$$

This is the elementary column operation adding $c$ times column $l$ to column $j$.

---

## D6. `Formalism.GradedWeylDivisibility.dualWeyl`

Explicit parameters are a type $R$ with a commutative ring structure, $r,n:\mathbb N$, and $\nu:Fin\,n\to\mathbb N$. It defines the submodule

$$
\operatorname{dualWeyl}(R,r,n,\nu)
$$

of $P_{r,n}(R)$. It is the intersection of two conditions:

1. the weighted homogeneous submodule for the column grading $colW(r,n)$ with weight $\nu$;
2. for every pair $l,j:Fin\,n$ with $l<j$, the kernel of the difference between the algebra homomorphism `colAddGen` with parameters $l,j$ and the variable renaming induced by $\mathrm{some}:Fin\,r\times Fin\,n\to \mathrm{Option}(Fin\,r\times Fin\,n)$.

Equivalently, $f$ lies in this submodule exactly when $f$ is column-weighted homogeneous of weight $\nu$, and for every $l<j$,

$$
\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}_{\mathrm{some}}(f).
$$

---

## D7. `Formalism.GradedWeylDivisibility.rowAct`

Explicit parameters are a type $R$ with a commutative ring structure and a matrix

$$
g:Matrix(Fin\,r)(Fin\,r)R.
$$

The natural numbers $r,n$ are implicit. It defines the $R$-algebra homomorphism

$$
P_{r,n}(R)\longrightarrow P_{r,n}(R)
$$

on variables by

$$
x_{a,s}\longmapsto \sum_{b:Fin\,r} g_{a,b}\,x_{b,s}.
$$

This is the row action of $g$.

---

## D8. `Formalism.GradedWeylDivisibility.rowGen`

Explicit parameters are a type $R$ with a commutative ring structure and $a,b:Fin\,r$. The natural numbers $r,n$ are implicit. It defines an $R$-algebra homomorphism

$$
P_{r,n}(R)\longrightarrow P_{r,n}(R)[T],
$$

where $T$ is a new polynomial variable. On variables,

$$
x_{u,s}\longmapsto x_{u,s}+\delta_{u,b}\,T\,x_{a,s}.
$$

Thus only row $b$ is changed, by adding $T$ times row $a$ to it.

---

## D9. `Formalism.GradedWeylDivisibility.rowDiv`

Explicit parameters are a type $R$ with a commutative ring structure, $a,b:Fin\,r$, $k:\mathbb N$, and $f:P_{r,n}(R)$. The natural numbers $r,n$ are implicit. It is the coefficient of $T^k$ in the polynomial `rowGen` with parameters $a,b$ applied to $f$. Thus

$$
\operatorname{rowDiv}(R,a,b,k,f)=[T^k]\,\operatorname{rowGen}_{a,b}(f).
$$

---

## D10. `Formalism.GradedWeylDivisibility.initMinor`

Explicit parameters are a type $R$ with a commutative ring structure, a function $I:Fin\,s\to Fin\,r$, and a proof $hs:s\le n$. The natural numbers $r,n,s$ are implicit. It defines the determinant of the $s\times s$ matrix whose $(p,q)$-entry is

$$
x_{I(p),\,\operatorname{castLE}(hs,q)}
$$

where $q:Fin\,s$ is included into $Fin\,n$. Thus it is the initial minor using the rows selected by $I$ and the first $s$ columns.

---

## D11. `Formalism.GradedWeylDivisibility.bideterminant`

Explicit parameters are a type $R$ with a commutative ring structure, a function $sz:Fin\,K\to\mathbb N$, a proof $hsz:\forall k,\ sz(k)\le n$, and row selections $I:\forall k,\ Fin(sz(k))\to Fin\,r$. The natural numbers $r,n,K$ are implicit. It is the product

$$
\prod_{k:Fin\,K}\operatorname{initMinor}(R,I_k,hsz_k).
$$

Thus it is a product of initial minors indexed by the parts of the shape $sz$.

---

## D12. `Formalism.GradedWeylDivisibility.shapeDeg`

Implicit parameters are $n,K:\mathbb N$. Explicit parameters are $sz:Fin\,K\to\mathbb N$ and $t:Fin\,n$. It is the cardinality

$$
\#\{k:Fin\,K\mid t.val<sz(k)\}.
$$

This is the degree of the shape $sz$ in column $t$.

---

## D13. `Formalism.GradedWeylDivisibility.lpMinor`

Explicit parameters are a type $R$ with a commutative ring structure, $s:\mathbb N$, and proofs $hr:s\le r$, $hn:s\le n$. The natural numbers $r,n$ are implicit. It is the determinant of the $s\times s$ matrix whose $(p,q)$-entry is

$$
x_{\operatorname{castLE}(hr,p),\,\operatorname{castLE}(hn,q)}.
$$

Thus it is the leading principal $s\times s$ minor using the first $s$ rows and first $s$ columns.

---

## D14. `Formalism.GradedWeylDivisibility.nuNext`

The natural number $n$ is implicit. Explicit parameters are $\nu:Fin\,n\to\mathbb N$ and $s:Fin\,n$. It is

$$
\operatorname{nuNext}(\nu,s)=
\begin{cases}
\nu(s+1), & s.val+1<n,\\
0, & s.val+1\ge n.
\end{cases}
$$

Here $s+1$ denotes the next index in $Fin\,n$ when it exists, and otherwise the value is $0$.

---

## D15. `Formalism.GradedWeylDivisibility.hw`

Explicit parameters are a type $R$ with a commutative ring structure, a proof $hn:n\le r$, and $\nu:Fin\,n\to\mathbb N$. The natural numbers $r,n$ are implicit. It defines

$$
\operatorname{hw}(R,hn,\nu)
=
\prod_{s:Fin\,n}
\bigl(\operatorname{lpMinor}(R,s.val+1,\ldots,\ldots)\bigr)^{\nu(s)-\operatorname{nuNext}(\nu,s)}.
$$

The two omitted proofs in `lpMinor` are the inequalities $s.val+1\le r$ and $s.val+1\le n$, which follow from $hn$ and the range of $s$. The exponent is natural-number subtraction.

---

## D16. `Formalism.GradedWeylDivisibility.applyWord`

Explicit parameters are a type $R$ with a commutative ring structure, a list

$$
w:List(Fin\,r\times Fin\,r\times\mathbb N),
$$

and $f:P_{r,n}(R)$. The natural numbers $r,n$ are implicit. It is the right fold of the `rowDiv` operations encoded by $w$, with initial value $f$. Thus an empty list returns $f$, and a list beginning with a triple $(a,b,k)$ followed by a tail applies `rowDiv` with parameters $a,b,k$ to the result of applying the tail.

---

## D17. `Formalism.GradedWeylDivisibility.weyl`

Explicit parameters are a type $R$ with a commutative ring structure, $r,n:\mathbb N$, a proof $hn:n\le r$, and $\nu:Fin\,n\to\mathbb N$. It is the $R$-linear span of the set

$$
\{\operatorname{applyWord}(R,w,\operatorname{hw}(R,hn,\nu))
\mid w:List(Fin\,r\times Fin\,r\times\mathbb N)\}.
$$

So it is the submodule generated by all `rowDiv`-words applied to the highest-weight polynomial `hw`.

---

## D18. `Formalism.GradedWeylDivisibility.rowNu`

Implicit parameters are $r,n:\mathbb N$. Explicit parameters are $\nu:Fin\,n\to\mathbb N$ and $a:Fin\,r$. It is

$$
\operatorname{rowNu}(\nu,a)=
\begin{cases}
\nu(a), & a.val<n,\\
0, & a.val\ge n.
\end{cases}
$$

Thus it extends $\nu$ by zeros to a function on $Fin\,r$.

---

## D19. `Formalism.GradedWeylDivisibility.sub`

The type $\sigma$ is universe-polymorphic and implicit, with an implicit `Fintype σ` instance. The explicit parameter is a complex matrix $U:Matrix\,\sigma\,\sigma\,\mathbb C$. It defines the $\mathbb C$-algebra homomorphism

$$
MvPolynomial\,\sigma\,\mathbb C\longrightarrow MvPolynomial\,\sigma\,\mathbb C
$$

on variables by

$$
x_i\longmapsto \sum_{j:\sigma} U_{i,j}x_j.
$$

---

## D20. `Formalism.GradedWeylDivisibility.BideterminantMem`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n,K:\mathbb N$, every $sz:Fin\,K\to\mathbb N$, every proof $hsz:\forall k,\ sz(k)\le n$, and every $I:\forall k,\ Fin(sz(k))\to Fin\,r$,

$$
\operatorname{bideterminant}(R,sz,hsz,I)
\in
\operatorname{dualWeyl}(R,r,n,\operatorname{shapeDeg}(sz)).
$$

---

## D21. `Formalism.GradedWeylDivisibility.HWMem`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $hn:n\le r$, and every $\nu:Fin\,n\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{hw}(R,hn,\nu)\in \operatorname{dualWeyl}(R,r,n,\nu).
$$

---

## D22. `Formalism.GradedWeylDivisibility.HWNe`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure and a `Nontrivial` instance, every $r,n:\mathbb N$, every $hn:n\le r$, and every $\nu:Fin\,n\to\mathbb N$,

$$
\operatorname{hw}(R,hn,\nu)\ne 0.
$$

---

## D23. `Formalism.GradedWeylDivisibility.HWRowWeight`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $hn:n\le r$, and every $\nu:Fin\,n\to\mathbb N$, if $\nu$ is antitone, then $\operatorname{hw}(R,hn,\nu)$ is weighted homogeneous for the row grading $rowW(r,n)$ with weight $\operatorname{rowNu}(\nu):Fin\,r\to\mathbb N$. That is,

$$
\operatorname{IsWeightedHomogeneous}\bigl(rowW(r,n),\operatorname{hw}(R,hn,\nu),\operatorname{rowNu}(\nu)\bigr).
$$

---

## D24. `Formalism.GradedWeylDivisibility.DualWeylSat`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure and an `IsDomain` instance, every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, every $c:R$, and every $f:P_{r,n}(R)$, if $c\ne0$ and $c\cdot f\in\operatorname{dualWeyl}(R,r,n,\nu)$, then $f\in\operatorname{dualWeyl}(R,r,n,\nu)$.

---

## D25. `Formalism.GradedWeylDivisibility.DualWeylPoint`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, an `IsDomain` instance, and an `Infinite` instance, every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, and every $f:P_{r,n}(R)$,

$$
f\in\operatorname{dualWeyl}(R,r,n,\nu)
$$

if and only if both of the following hold:

1. $f$ is weighted homogeneous for the column grading $colW(r,n)$ with weight $\nu$;
2. for every $l,j:Fin\,n$ with $l<j$ and every $c:R$,

$$
\operatorname{colAdd}(R,l,j,c)(f)=f.
$$

---

## D26. `Formalism.GradedWeylDivisibility.DualWeylRowStable`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, every matrix $g:Matrix(Fin\,r)(Fin\,r)R$, and every $f:P_{r,n}(R)$, if $f\in\operatorname{dualWeyl}(R,r,n,\nu)$, then

$$
\operatorname{rowAct}(R,g)(f)\in\operatorname{dualWeyl}(R,r,n,\nu).
$$

---

## D27. `Formalism.GradedWeylDivisibility.RowDivStable`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, every $a,b:Fin\,r$, every $k:\mathbb N$, and every $f:P_{r,n}(R)$, if $f\in\operatorname{dualWeyl}(R,r,n,\nu)$, then

$$
\operatorname{rowDiv}(R,a,b,k,f)\in\operatorname{dualWeyl}(R,r,n,\nu).
$$

---

## D28. `Formalism.GradedWeylDivisibility.DualWeylRowGraded`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, every $\mu:Fin\,r\to\mathbb N$, and every $f:P_{r,n}(R)$, if $f\in\operatorname{dualWeyl}(R,r,n,\nu)$, then the row-weighted homogeneous component of $f$ for $rowW(r,n)$ with weight $\mu$ also lies in $\operatorname{dualWeyl}(R,r,n,\nu)$:

$$
\operatorname{weightedHomogeneousComponent}(rowW(r,n),\mu,f)
\in
\operatorname{dualWeyl}(R,r,n,\nu).
$$

---

## D29. `Formalism.GradedWeylDivisibility.DualWeylMap`

This proposition has no explicit parameters. It states: for every two types $R,S$ in `Type` with commutative ring structures, every ring homomorphism $\varphi:R\to S$, every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, and every $f:P_{r,n}(R)$, if $f\in\operatorname{dualWeyl}(R,r,n,\nu)$, then the coefficientwise map induced by $\varphi$,

$$
\operatorname{map}(\varphi,f),
$$

lies in $\operatorname{dualWeyl}(S,r,n,\nu)$.

---

## D30. `Formalism.GradedWeylDivisibility.DualWeylIntRat`

This proposition has no explicit parameters. It states: for every $r,n:\mathbb N$, every $\nu:Fin\,n\to\mathbb N$, and every $f:P_{r,n}(\mathbb Z)$,

$$
f\in\operatorname{dualWeyl}(\mathbb Z,r,n,\nu)
$$

if and only if

$$
\operatorname{map}(\mathbb Z\to\mathbb Q,f)
\in
\operatorname{dualWeyl}(\mathbb Q,r,n,\nu),
$$

where the map is the integer-to-rational coefficient map.

---

## D31. `Formalism.GradedWeylDivisibility.WeylLeDual`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $hn:n\le r$, and every $\nu:Fin\,n\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{weyl}(R,r,n,hn,\nu)
\le
\operatorname{dualWeyl}(R,r,n,\nu)
$$

as submodules of $P_{r,n}(R)$.

---

## D32. `Formalism.GradedWeylDivisibility.DualWeylNonDom`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, an `IsDomain` instance, and a `CharZero` instance, every $r,n:\mathbb N$, and every $\nu:Fin\,n\to\mathbb N$, if there exist $l,j:Fin\,n$ with $l<j$ and $\nu(l)<\nu(j)$, then

$$
\operatorname{dualWeyl}(R,r,n,\nu)=\bot.
$$

---

## D33. `Formalism.GradedWeylDivisibility.BideterminantDominance`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n,K:\mathbb N$, every $sz:Fin\,K\to\mathbb N$, every $hsz:\forall k,\ sz(k)\le n$, every $I:\forall k,\ Fin(sz(k))\to Fin\,r$, and every finitely supported exponent vector

$$
m:Fin\,r\times Fin\,n\to_{\mathrm{finsupp}}\mathbb N,
$$

if $m$ lies in the support of $\operatorname{bideterminant}(R,sz,hsz,I)$, then both of the following hold:

1. for every $k:\mathbb N$,

$$
\sum_{\substack{a:Fin\,r\\ a.val<k}} \operatorname{rowDeg}(m,a)
\le
\sum_{\substack{t:Fin\,n\\ t.val<k}} \operatorname{shapeDeg}(sz,t);
$$

2. the total degrees agree:

$$
\sum_{a:Fin\,r}\operatorname{rowDeg}(m,a)
=
\sum_{t:Fin\,n}\operatorname{shapeDeg}(sz,t).
$$

---

## D34. `Formalism.GradedWeylDivisibility.DualWeylMul`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $\nu,\mu:Fin\,n\to\mathbb N$, and every $f,g:P_{r,n}(R)$,

1. if $f\in\operatorname{dualWeyl}(R,r,n,\nu)$ and $g\in\operatorname{dualWeyl}(R,r,n,\mu)$, then

$$
fg\in\operatorname{dualWeyl}(R,r,n,\nu+\mu),
$$

where $\nu+\mu$ is pointwise addition;
2. the constant polynomial $1$ lies in $\operatorname{dualWeyl}(R,r,n,0)$, where $0$ is the zero function $Fin\,n\to\mathbb N$.

---

## D35. `Formalism.GradedWeylDivisibility.HWRaise`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $hn:n\le r$, every $\nu:Fin\,n\to\mathbb N$, every $a,b:Fin\,r$, and every $k:\mathbb N$, if $a<b$ and $1\le k$, then

$$
\operatorname{rowDiv}(R,a,b,k,\operatorname{hw}(R,hn,\nu))=0.
$$

---

## D36. `Formalism.GradedWeylDivisibility.WeylRowDivStable`

This proposition has no explicit parameters. It states: for every type $R$ in `Type` with a commutative ring structure, every $r,n:\mathbb N$, every $hn:n\le r$, every $\nu:Fin\,n\to\mathbb N$, every $a,b:Fin\,r$, every $k:\mathbb N$, and every $f:P_{r,n}(R)$, if

$$
f\in\operatorname{weyl}(R,r,n,hn,\nu),
$$

then

$$
\operatorname{rowDiv}(R,a,b,k,f)\in\operatorname{weyl}(R,r,n,hn,\nu).
$$

---

## D37. `Formalism.GradedWeylDivisibility.RowNuSum`

This proposition has no explicit parameters. It states: for every $r,n:\mathbb N$ and every $\nu:Fin\,n\to\mathbb N$, if $n\le r$, then for every $k:\mathbb N$,

$$
\sum_{\substack{a:Fin\,r\\ a.val<k}}\operatorname{rowNu}(\nu,a)
=
\sum_{\substack{t:Fin\,n\\ t.val<k}}\nu(t).
$$

---

## D38. `Formalism.GradedWeylDivisibility.InterlaceRange`

This proposition has no explicit parameters. It states: for every $n:\mathbb N$, every $\lambda:Fin(n+1)\to\mathbb N$, and every $\nu:Fin\,n\to\mathbb N$, if for every $i:Fin\,n$,

$$
\lambda(i.succ)\le \nu(i)\le \lambda(i.castSucc),
$$

then for every $i:Fin\,n$,

$$
\nu(i)-\lambda(i.succ)
\le
\min\left(
\lambda(i.castSucc)-\lambda(i.succ),
\sum_{j:Fin\,n}\bigl(\nu(j)-\lambda(j.succ)\bigr)
\right).
$$

All subtractions are natural-number subtraction. Here $i.succ$ is the successor index in $Fin(n+1)$, and $i.castSucc$ is the inclusion of $i$ into $Fin(n+1)$.

---

## D39. `Formalism.GradedWeylDivisibility.FockHerm`

This proposition has no explicit parameters. It states: for every type $\sigma$ in `Type` and every $f,g:MvPolynomial\,\sigma\,\mathbb C$,

$$
\operatorname{fockF}(g,f)=\overline{\operatorname{fockF}(f,g)},
$$

where the star is complex conjugation.

---

## D40. `Formalism.GradedWeylDivisibility.FockPos`

This proposition has no explicit parameters. It states: for every type $\sigma$ in `Type` and every $f:MvPolynomial\,\sigma\,\mathbb C$, if $f\ne0$, then

$$
0<\operatorname{Re}\bigl(\operatorname{fockF}(f,f)\bigr)
\quad\text{and}\quad
\operatorname{Im}\bigl(\operatorname{fockF}(f,f)\bigr)=0.
$$

---

## D41. `Formalism.GradedWeylDivisibility.FockMono`

This proposition has no explicit parameters. It states: for every type $\sigma$ in `Type` with a `DecidableEq` instance, and every finitely supported exponent vectors $m,m':\sigma\to_{\mathrm{finsupp}}\mathbb N$,

$$
\operatorname{fockF}(\operatorname{monomial}(m,1),\operatorname{monomial}(m',1))
=
\begin{cases}
\left(\prod_{k\in \operatorname{supp}(m)} (m(k))!\right)_{\mathbb C}, & m=m',\\
0, & m\ne m'.
\end{cases}
$$

---

## D42. `Formalism.GradedWeylDivisibility.FockWeightOrth`

This proposition has no explicit parameters. It states: for every two types $\sigma,M$ in `Type`, every additive commutative monoid structure on $M$, every $w:\sigma\to M$, every $\mu,\mu':M$, and every $f,g:MvPolynomial\,\sigma\,\mathbb C$, if $\mu\ne\mu'$, $f$ is weighted homogeneous of weight $\mu$, and $g$ is weighted homogeneous of weight $\mu'$, then

$$
\operatorname{fockF}(f,g)=0.
$$

---

## D43. `Formalism.GradedWeylDivisibility.FockSubAdj`

This proposition has no explicit parameters. It states: for every type $\sigma$ in `Type` with `Fintype` and `DecidableEq` instances, every matrix $U:Matrix\,\sigma\,\sigma\,\mathbb C$, and every $f,g:MvPolynomial\,\sigma\,\mathbb C$,

$$
\operatorname{fockF}(\operatorname{sub}(U)(f),g)
=
\operatorname{fockF}(f,\operatorname{sub}(U^{\mathrm{conjTranspose}})(g)),
$$

where $U^{\mathrm{conjTranspose}}$ is the conjugate transpose of $U$.

---

## D44. `Formalism.GradedWeylDivisibility.FockUnitary`

This proposition has no explicit parameters. It states: for every type $\sigma$ in `Type` with `Fintype` and `DecidableEq` instances, every matrix $U:Matrix\,\sigma\,\sigma\,\mathbb C$, if $U$ belongs to the unitary group $\operatorname{Matrix.unitaryGroup}(\sigma,\mathbb C)$, then for every $f,g:MvPolynomial\,\sigma\,\mathbb C$,

$$
\operatorname{fockF}(\operatorname{sub}(U)(f),\operatorname{sub}(U)(g))
=
\operatorname{fockF}(f,g).
$$

---

## D45. `Formalism.GradedWeylDivisibility.FockDet`

This proposition has no explicit parameters. It states: for every $r:\mathbb N$, let $M_r$ be the $r\times r$ matrix over $MvPolynomial(Fin\,r\times Fin\,r,\mathbb C)$ whose $(a,b)$-entry is the variable $x_{a,b}$. Then

$$
\operatorname{fockF}(\det M_r,\det M_r)=(r!)_{\mathbb C},
$$

where $r!$ is regarded as a complex number.

---

## D46. `Formalism.GradedWeylDivisibility.FockRowAdj`

This proposition has no explicit parameters. It states: for every $r,n:\mathbb N$, every matrix $g:Matrix(Fin\,r)(Fin\,r)\mathbb C$, and every $f,h:MvPolynomial(Fin\,r\times Fin\,n,\mathbb C)$,

$$
\operatorname{fockF}(\operatorname{rowAct}(\mathbb C,g)(f),h)
=
\operatorname{fockF}(f,\operatorname{rowAct}(\mathbb C,g^{\mathrm{conjTranspose}})(h)).
$$

---

## D47. `Formalism.GradedWeylDivisibility.DomPow`

This proposition has no explicit parameters. It states: for every $r:\mathbb N$, every $t:Fin\,r\to\mathbb R$, and every $\mu,\lambda:Fin\,r\to\mathbb N$, if

1. $0\le t(a)$ for every $a:Fin\,r$;
2. $t$ is antitone;
3. for every $k:\mathbb N$,

$$
\sum_{\substack{a:Fin\,r\\ a.val<k}}\mu(a)
\le
\sum_{\substack{a:Fin\,r\\ a.val<k}}\lambda(a);
$$

4. $\sum_{a:Fin\,r}\mu(a)=\sum_{a:Fin\,r}\lambda(a)$;

then

$$
\prod_{a:Fin\,r} t(a)^{\mu(a)}
\le
\prod_{a:Fin\,r} t(a)^{\lambda(a)}.
$$

---

## D48. `Formalism.GradedWeylDivisibility.FockDiagBound`

This proposition has no explicit parameters. It states: for every $r,n:\mathbb N$, every $t:Fin\,r\to\mathbb R$, and every $\lambda:Fin\,r\to\mathbb N$, if $0\le t(a)$ for all $a$ and $t$ is antitone, then for every $f:MvPolynomial(Fin\,r\times Fin\,n,\mathbb C)$, if

1. for every $m$ in the support of $f$ and every $k:\mathbb N$,

$$
\sum_{\substack{a:Fin\,r\\ a.val<k}}\operatorname{rowDeg}(m,a)
\le
\sum_{\substack{a:Fin\,r\\ a.val<k}}\lambda(a);
$$

2. for every $m$ in the support of $f$,

$$
\sum_{a:Fin\,r}\operatorname{rowDeg}(m,a)
=
\sum_{a:Fin\,r}\lambda(a);
$$

then

$$
\operatorname{Re}\left(
\operatorname{fockF}\bigl(\operatorname{rowAct}(\mathbb C,D)(f),\operatorname{rowAct}(\mathbb C,D)(f)\bigr)
\right)
\le
\left(\prod_{a:Fin\,r} t(a)^{2\lambda(a)}\right)
\operatorname{Re}\bigl(\operatorname{fockF}(f,f)\bigr),
$$

where $D$ is the diagonal matrix with entries $(t(a))_{\mathbb C}$.

---

## D49. `Formalism.GradedWeylDivisibility.StandardMonomialSpan`

This proposition has no explicit parameters. It states: for every $r,n:\mathbb N$ and every $\nu:Fin\,n\to\mathbb N$, if $\nu$ is antitone, then

$$
\operatorname{dualWeyl}(\mathbb Z,r,n,\nu)
=
\operatorname{span}_{\mathbb Z}\left\{
f
\ \middle|\
\exists K:\mathbb N,\ \exists sz:Fin\,K\to\mathbb N,\ 
\exists hsz:\forall k,\ sz(k)\le n,\ 
\exists I:\forall k,\ Fin(sz(k))\to Fin\,r,\ 
\operatorname{shapeDeg}(sz)=\nu
\ \text{and}\ 
f=\operatorname{bideterminant}(\mathbb Z,sz,hsz,I)
\right\}.
$$

The span is a $\mathbb Z$-submodule of $P_{r,n}(\mathbb Z)$.

---

## D50. `Formalism.GradedWeylDivisibility.WeylRational`

This proposition has no explicit parameters. It states: for every $r,n:\mathbb N$, every $hn:n\le r$, and every $\nu:Fin\,n\to\mathbb N$, if $\nu$ is antitone, then for every $f\in\operatorname{dualWeyl}(\mathbb Z,r,n,\nu)$, there exists an integer $c:\mathbb Z$ such that $c\ne0$ and

$$
c\cdot f\in\operatorname{weyl}(\mathbb Z,r,n,hn,\nu).
$$

---

## D51. `Formalism.GradedWeylDivisibility.DualWeylDominanceOf`

This proposition has no explicit parameters. It is the implication

$$
\operatorname{StandardMonomialSpan}\Rightarrow \ldots
$$

with the following conclusion. For every $r,n:\mathbb N$ and every $\nu:Fin\,n\to\mathbb N$, if $n\le r$ and $\nu$ is antitone, then for every $f\in\operatorname{dualWeyl}(\mathbb Z,r,n,\nu)$ and every $m$ in the support of $f$, both of the following hold:

1. for every $k:\mathbb N$,

$$
\sum_{\substack{a:Fin\,r\\ a.val<k}}\operatorname{rowDeg}(m,a)
\le
\sum_{\substack{a:Fin\,r\\ a.val<k}}\operatorname{rowNu}(\nu,a);
$$

2. the total degrees agree:

$$
\sum_{a:Fin\,r}\operatorname{rowDeg}(m,a)
=
\sum_{a:Fin\,r}\operatorname{rowNu}(\nu,a).
$$
