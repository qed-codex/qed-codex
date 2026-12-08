---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/LabelDatum.lean"
declarations: ["GlobalTheory.GLq.Mt", "GlobalTheory.GLq.IsClass", "GlobalTheory.GLq.ip", "GlobalTheory.GLq.tr", "GlobalTheory.GLq.zOf", "GlobalTheory.GLq.LabelDatum", "GlobalTheory.GLq.IsPrimeLab"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5b5668e81cd23c8eab3a60a518ae9a8e587530b6db566f8d3e9b570394ac3afc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 34, "undecided": 27, "verified": 7, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.GLq`. It opens `Polynomial` and `Formalism.MainNotions.ArithmeticCylinders`, and uses classical logic. All declarations below have full names under `GlobalTheory.GLq`. Every occurrence of `Type` in the declarations is ordinary `Type` (Lean’s `Type 0`), not a universe-polymorphic type.

For a natural number $g$ and a natural number $n$, I write $GL_n(\mathbb Z/g)$ for the group `Gn g n`, i.e. the group of invertible $n\times n$ matrices over $\mathbb Z/g\mathbb Z$ with row and column index set $\{0,\ldots,n-1\}$. I write $M_n(\mathbb Z/g)$ for the matrix type `Mt g n`. I write $\mathbb C[G]$ for the group algebra `MonoidAlgebra ℂ G`. I write $\overline{\mathbb F}_g$ for the reference type `Fbar g`.

A section variable $g:\mathbb N$ with an implicit assumption that $g$ is prime is active from D9 through D15, and again from D17 through D24 and D27 through D32, except where a declaration introduces its own explicit binder also named $g$. D16 has its own explicit parameter $g$ and no primality assumption. D25 has its own explicit parameters $g,N$ and assumes only that $g$ is nonzero, not that it is prime. D26 has its own explicit parameter $g$ assumed prime. D33 quantifies its own prime $g$. D34 has only the explicit parameter $D$.

---

# D1. `GlobalTheory.GLq.Gn`

Explicit parameters: $g:\mathbb N$ and $n:\mathbb N$. No assumptions. The result is a type.

It is the general linear group $GL_n(\mathbb Z/g)$, i.e. the group of invertible $n\times n$ matrices over $\mathbb Z/g\mathbb Z$ with row and column index set $\{0,\ldots,n-1\}$.

---

# D2. `GlobalTheory.GLq.Mt`

Explicit parameters: $g:\mathbb N$ and $n:\mathbb N$. No assumptions. The result is a type.

It is the type $M_n(\mathbb Z/g)$ of all $n\times n$ matrices over $\mathbb Z/g\mathbb Z$, with row and column index set $\{0,\ldots,n-1\}$.

---

# D3. `GlobalTheory.GLq.IsClass`

Implicit parameters: a type $G$ with a group structure. Explicit parameter: a function $\chi:G\to\mathbb C$.

The proposition says that for all $x,y\in G$,

$$
\chi(yxy^{-1})=\chi(x).
$$

Thus $\chi$ is a class function on $G$.

---

# D4. `GlobalTheory.GLq.IsChar`

Implicit parameters: a type $G$ with a group structure. Explicit parameter: a function $\chi:G\to\mathbb C$.

The proposition says that there exists a finite-dimensional complex representation $V$ of $G$ such that for every $x\in G$, the character of $V$ at $x$ is $\chi(x)$.

---

# D5. `GlobalTheory.GLq.IsIrr`

Implicit parameters: a type $G$ with a group structure. Explicit parameter: a function $\chi:G\to\mathbb C$.

The proposition says that there exists a finite-dimensional complex representation $V$ of $G$ which is simple in the category of finite-dimensional complex representations, and whose character at every $x\in G$ is $\chi(x)$. Thus $\chi$ is an irreducible character.

---

# D6. `GlobalTheory.GLq.ip`

Implicit parameters: a type $G$ with a group structure and a finite-type structure. Explicit parameters: functions $\alpha,\beta:G\to\mathbb C$.

The value is

$$
\frac{1}{|G|}\sum_{x\in G}\alpha(x)\beta(x^{-1}),
$$

where the sum is over all elements of $G$.

---

# D7. `GlobalTheory.GLq.tr`

Implicit parameters: a type $G$ with a group structure and a finite-type structure. Explicit parameters: an element $a\in\mathbb C[G]$ and a function $\chi:G\to\mathbb C$.

The value is

$$
\sum_{x\in G} \operatorname{coeff}_a(x)\,\chi(x),
$$

where $\operatorname{coeff}_a(x)$ is the coefficient of $x$ in $a$.

---

# D8. `GlobalTheory.GLq.zOf`

Implicit parameters: a type $G$ with a group structure and a finite-type structure. Explicit parameter: a function $\chi:G\to\mathbb C$.

The value is the element of $\mathbb C[G]$ given by

$$
\sum_{x\in G} \operatorname{single}(x)\left(\frac{\chi(1)}{|G|}\,\chi(x^{-1})\right),
$$

where $\operatorname{single}(x)$ is the basis element corresponding to $x$, and $1$ is the identity of $G$.

---

# D9. `GlobalTheory.GLq.tl`

Implicit parameters: a prime $g$ and a natural number $n$. Explicit parameters: $a:\mathbb N$ and a matrix $M\in M_n(\mathbb Z/g)$.

The result is a matrix in $M_a(\mathbb Z/g)$. Its entry in row $i$ and column $j$, for $i,j\in\{0,\ldots,a-1\}$, is the value of the reference function `entN` at $M$, $i$, and $j$. Thus it is the top-left $a\times a$ truncation of $M$, with out-of-range entries interpreted as zero by `entN`.

---

# D10. `GlobalTheory.GLq.br`

Implicit parameters: a prime $g$ and a natural number $n$. Explicit parameters: $a,b:\mathbb N$ and a matrix $M\in M_n(\mathbb Z/g)$.

The result is a matrix in $M_b(\mathbb Z/g)$. Its entry in row $i$ and column $j$, for $i,j\in\{0,\ldots,b-1\}$, is the value of `entN` at $M$, $a+i$, and $a+j$. Thus it is the $b\times b$ block of $M$ starting at row and column $a$, again with out-of-range entries interpreted as zero by `entN`.

---

# D11. `GlobalTheory.GLq.InPar`

Implicit parameters: a prime $g$ and a natural number $n$. Explicit parameters: $a:\mathbb N$ and a matrix $M\in M_n(\mathbb Z/g)$.

The proposition says that for every row index $i$ and column index $j$ in $\{0,\ldots,n-1\}$, if $j<a$ and $i\ge a$, then the entry $M_{ij}$ is zero. Equivalently, the lower-left block consisting of rows with index at least $a$ and columns with index less than $a$ vanishes.

---

# D12. `GlobalTheory.GLq.toG`

Implicit parameters: a prime $g$ and a natural number $n$. Explicit parameter: a matrix $M\in M_n(\mathbb Z/g)$.

The result is an element of $GL_n(\mathbb Z/g)$. If $M$ is invertible, the result is the corresponding unit; otherwise the result is the identity element.

---

# D13. `GlobalTheory.GLq.hcT`

Implicit parameter: a prime $g$. Explicit parameters: $a,b:\mathbb N$, a function

$$
\Phi: GL_a(\mathbb Z/g)\to GL_b(\mathbb Z/g)\to\mathbb C,
$$

and $n:\mathbb N$.

The result is a function $GL_n(\mathbb Z/g)\to\mathbb C$. At $x\in GL_n(\mathbb Z/g)$, its value is

$$
\frac{1}{\#\{p\in GL_n(\mathbb Z/g): \operatorname{InPar}(a,\operatorname{mat}(p))\}}
\sum_{y\in GL_n(\mathbb Z/g)}
\begin{cases}
\Phi\bigl(\operatorname{toG}(\operatorname{tl}_a(\operatorname{mat}(y^{-1}xy))),\,
\operatorname{toG}(\operatorname{br}_{a,b}(\operatorname{mat}(y^{-1}xy)))\bigr), & \text{if }\operatorname{InPar}(a,\operatorname{mat}(y^{-1}xy)),\\
0, & \text{otherwise}.
\end{cases}
$$

Here $\operatorname{mat}(p)$ denotes the underlying matrix of a group element $p$, and $\operatorname{tl}_a$, $\operatorname{br}_{a,b}$, $\operatorname{toG}$ are D9, D10, D12.

---

# D14. `GlobalTheory.GLq.hc`

Implicit parameter: a prime $g$. Explicit parameters: $a,b:\mathbb N$, functions $\alpha:GL_a(\mathbb Z/g)\to\mathbb C$ and $\beta:GL_b(\mathbb Z/g)\to\mathbb C$, and $n:\mathbb N$.

It is the specialization of D13 to the kernel

$$
\Phi(x,y)=\alpha(x)\beta(y).
$$

Thus it is the function on $GL_n(\mathbb Z/g)$ obtained from D13 with this product kernel.

---

# D15. `GlobalTheory.GLq.res`

Implicit parameters: a prime $g$ and a natural number $n$. Explicit parameters: $a,b:\mathbb N$ and a function $\chi:GL_n(\mathbb Z/g)\to\mathbb C$.

The result is a function

$$
GL_a(\mathbb Z/g)\to GL_b(\mathbb Z/g)\to\mathbb C.
$$

For $h_1\in GL_a(\mathbb Z/g)$ and $h_2\in GL_b(\mathbb Z/g)$, its value is

$$
g^{-ab}\sum_{x\in GL_n(\mathbb Z/g)}
\begin{cases}
\chi(x), & \text{if }\operatorname{InPar}(a,\operatorname{mat}(x)),\\
& \operatorname{tl}_a(\operatorname{mat}(x))=\operatorname{mat}(h_1),\\
& \operatorname{br}_{a,b}(\operatorname{mat}(x))=\operatorname{mat}(h_2),\\
0, & \text{otherwise}.
\end{cases}
$$

The scalar $g^{-ab}$ is taken in $\mathbb C$.

---

# D16. `GlobalTheory.GLq.Pc`

Explicit parameter: $g:\mathbb N$. No primality assumption. The result is a type.

It is the sigma type of pairs $(d,\chi)$ where $d:\mathbb N$ and $\chi:GL_d(\mathbb Z/g)\to\mathbb C$. Thus an element consists of a natural number together with a complex-valued function on the general linear group of that size.

---

# D17. `GlobalTheory.GLq.degL`

Implicit parameter: a prime $g$. Explicit parameter: a list $L$ of elements of `Pc g`.

The value is the sum of the first components of the pairs in $L$. If $L=[(d_1,\chi_1),\ldots,(d_m,\chi_m)]$, then

$$
\operatorname{degL}(L)=d_1+\cdots+d_m.
$$

---

# D18. `GlobalTheory.GLq.hcL`

Implicit parameter: a prime $g$. Explicit parameter: a list $L$ of elements of `Pc g`.

The result is a dependent function which, for each $n:\mathbb N$, gives a function $GL_n(\mathbb Z/g)\to\mathbb C$. It is defined recursively on $L$:

- For the empty list, $\operatorname{hcL}([])(n)$ is the constant function with value $1$ on $GL_n(\mathbb Z/g)$.
- For a list beginning with $p=(d,\psi)$ and tail $L$, the value at size $n$ is
  

$$
\operatorname{hc}\bigl(d,\operatorname{degL}(L),\psi,\operatorname{hcL}(L)(\operatorname{degL}(L)),n\bigr),
$$

  using D14. Here $\operatorname{hcL}(L)(\operatorname{degL}(L))$ is the function on $GL_{\operatorname{degL}(L)}(\mathbb Z/g)$ obtained from the tail.

---

# D19. `GlobalTheory.GLq.hcL_nil`

Implicit parameter: a prime $g$. Explicit parameter: $n:\mathbb N$.

Statement: for the empty list $[]$ of elements of `Pc g`,

$$
\operatorname{hcL}([])(n)
$$

is the constant function $GL_n(\mathbb Z/g)\to\mathbb C$, $x\mapsto 1$.

Proof: this is definitional equality. The proof is by reflexivity. No earlier results are used.

---

# D20. `GlobalTheory.GLq.hcL_cons`

Implicit parameter: a prime $g$. Explicit parameters: $p\in\texttt{Pc g}$, a list $L$ of elements of `Pc g`, and $n:\mathbb N$.

Statement:

$$
\operatorname{hcL}(p::L)(n)
=
\operatorname{hc}\bigl(p.1,\operatorname{degL}(L),p.2,\operatorname{hcL}(L)(\operatorname{degL}(L)),n\bigr).
$$

Here $p.1$ is the degree component of $p$ and $p.2$ is the complex-valued function component of $p$.

Proof: this is definitional equality. The proof is by reflexivity. No earlier results are used.

---

# D21. `GlobalTheory.GLq.IsCusp`

Implicit parameters: a prime $g$ and $d:\mathbb N$. Explicit parameter: a function $\chi:GL_d(\mathbb Z/g)\to\mathbb C$.

The proposition says all of the following:
1. $0<d$;
2. $\operatorname{IsIrr}(\chi)$;
3. for every natural $a$ with $0<a<d$,
   

$$
\operatorname{res}(a,d-a,\chi)(1_{GL_a},1_{GL_{d-a}})=0,
$$

   where the two $1$’s are the identity elements of the respective general linear groups.

---

# D22. `GlobalTheory.GLq.wh`

Implicit parameters: a prime $g$ and $n:\mathbb N$. Explicit parameters: an additive character $\psi_0:\mathbb Z/g\mathbb Z\to\mathbb C$ and a function $\chi:GL_n(\mathbb Z/g)\to\mathbb C$.

The value is

$$
\operatorname{tr}\bigl(\operatorname{eU}(g,n,\psi_0),\chi\bigr),
$$

using D7 and the reference element `eU g n ψ₀` of $\mathbb C[GL_n(\mathbb Z/g)]$.

---

# D23. `GlobalTheory.GLq.der`

Implicit parameters: a prime $g$ and $n:\mathbb N$. Explicit parameters: an additive character $\psi_0:\mathbb Z/g\mathbb Z\to\mathbb C$, $m:\mathbb N$, and a function $\chi:GL_n(\mathbb Z/g)\to\mathbb C$.

The result is a function $GL_m(\mathbb Z/g)\to\mathbb C$. For $h\in GL_m(\mathbb Z/g)$, its value is

$$
\operatorname{wh}\bigl(\psi_0,\operatorname{res}(m,n-m,\chi)(h)\bigr),
$$

where $\operatorname{res}(m,n-m,\chi)(h)$ is the function on $GL_{n-m}(\mathbb Z/g)$ obtained from D15, and `wh` is D22 applied at size $n-m$.

---

# D24. `GlobalTheory.GLq.gg`

Implicit parameter: a prime $g$. Explicit parameters: an additive character $\psi_0:\mathbb Z/g\mathbb Z\to\mathbb C$ and $n:\mathbb N$.

The result is a function $GL_n(\mathbb Z/g)\to\mathbb C$. At $x\in GL_n(\mathbb Z/g)$, its value is

$$
\frac{1}{\#\{u\in GL_n(\mathbb Z/g): \operatorname{IsUniUp}(\operatorname{mat}(u))\}}
\sum_{y\in GL_n(\mathbb Z/g)}
\begin{cases}
\psi_0\!\left(\sum_{i=0}^{n-2}\operatorname{entN}(\operatorname{mat}(y^{-1}xy),i,i+1)\right), & \text{if }\operatorname{IsUniUp}(\operatorname{mat}(y^{-1}xy)),\\
0, & \text{otherwise}.
\end{cases}
$$

Here `IsUniUp` is the reference predicate saying that the matrix is upper unitriangular: zero below the diagonal and $1$ on the diagonal.

---

# D25. `GlobalTheory.GLq.eJ'`

Explicit parameters: $g,N:\mathbb N$, $k:\mathbb N$, and an additive character $\psi_0:\mathbb Z/g\mathbb Z\to\mathbb C$. Implicit assumption: $g\neq 0$. There is no primality assumption on $g$.

The result is an element of $\mathbb C[GL_N(\mathbb Z/g)]$. It is

$$
\operatorname{eDat}(g,N,P,\varphi,\psi_0),
$$

where:
- $P(M)$ holds exactly when $M$ is upper unitriangular and for every natural $a<k$, the entry $\operatorname{entN}(M,a,k)$ is zero;
- $\varphi(M)=\sum_{i=0}^{N-2}\operatorname{entN}(M,i,i+1)$.

The reference operation `eDat` builds the corresponding normalized group-algebra element from the predicate $P$, the additive function $\varphi$, and the character $\psi_0$.

---

# D26. `GlobalTheory.GLq.LabelDatum`

Explicit parameter: $g:\mathbb N$. Implicit assumption: $g$ is prime. The structure is a type.

It has the following fields, in order:

1. `teich`: a multiplicative monoid homomorphism $\overline{\mathbb F}_g\to\mathbb C$.
2. `teich_inj`: for all $x,y\in\overline{\mathbb F}_g$, if $x\neq 0$, $y\neq 0$, and $\operatorname{teich}(x)=\operatorname{teich}(y)$, then $x=y$.
3. `gen`: a sequence $\mathbb N\to\overline{\mathbb F}_g$.
4. `gen_order`: for every $d:\mathbb N$, if $0<d$, then
   

$$
\operatorname{orderOf}(\operatorname{gen}(d))=g^d-1.
$$

5. `gen_norm`: for all $d,e:\mathbb N$, if $0<d$ and $0<e$, then
   

$$
\operatorname{gen}(de)^{\frac{g^{de}-1}{g^d-1}}=\operatorname{gen}(d),
$$

   where the exponent is the natural quotient.

---

# D27. `GlobalTheory.GLq.thetaOf`

Implicit parameter: a prime $g$. Explicit parameters: a label datum $L$, $d:\mathbb N$, and $x,z\in\overline{\mathbb F}_g$.

The value is defined by cases. If there exists $n:\mathbb N$ such that

$$
z=(\operatorname{gen}_L(d))^n,
$$

then the value is

$$
(\operatorname{teich}_L(x))^n
$$

for a chosen such $n$ (chosen classically from the existential). If no such $n$ exists, the value is $0$.

---

# D28. `GlobalTheory.GLq.IsPrimeLab`

Implicit parameter: a prime $g$. Explicit parameters: $d:\mathbb N$ and a polynomial $P\in(\mathbb Z/g\mathbb Z)[X]$.

The proposition says all of the following:
1. $P$ is monic;
2. $P$ is irreducible;
3. the constant coefficient of $P$ is nonzero;
4. the natural degree of $P$ is $d$.

---

# D29. `GlobalTheory.GLq.IsCuspOf`

Implicit parameters: a prime $g$ and $d:\mathbb N$. Explicit parameters: a label datum $L$, a polynomial $P\in(\mathbb Z/g\mathbb Z)[X]$, and a function $\chi:GL_d(\mathbb Z/g)\to\mathbb C$.

The proposition says:
1. $\operatorname{IsPrimeLab}(d,P)$;
2. $\operatorname{IsCusp}(\chi)$;
3. for every root $x$ of $P$ in $\overline{\mathbb F}_g$, for every $y\in GL_d(\mathbb Z/g)$ whose underlying matrix has irreducible characteristic polynomial, and for every root $z$ of that characteristic polynomial, one has

$$
\chi(y)
=
(-1)^{d-1}
\sum_{i=0}^{d-1}
\operatorname{thetaOf}(L,d,x,z^{g^i}).
$$

Roots are taken in the sense of the reference `rootsBar`.

---

# D30. `GlobalTheory.GLq.HasLabel`

Implicit parameters: a prime $g$ and $n:\mathbb N$. Explicit parameters: a label datum $L$, a function $\chi:GL_n(\mathbb Z/g)\to\mathbb C$, and a polynomial $f\in(\mathbb Z/g\mathbb Z)[X]$.

The proposition says that there exists a list $Q$ of pairs

$$
(P,(e,\psi))\in(\mathbb Z/g\mathbb Z)[X]\times \texttt{Pc g}
$$

such that:
1. for every pair $(P,(e,\psi))$ in $Q$, $\operatorname{IsCuspOf}(L,P,\psi)$;
2. the sum of the degree components $e$ of the second components of the pairs in $Q$ is $n$;
3. the polynomial $f$ is the product of the first components $P$ of the pairs in $Q$, in the order of the list;
4. the inner product
   

$$
\operatorname{ip}\bigl(\chi,\operatorname{hcL}(Q_{\mathrm{second}},n)\bigr)
$$

   is nonzero, where $Q_{\mathrm{second}}$ is the list of second components of the pairs in $Q$.

---

# D31. `GlobalTheory.GLq.eSerC`

Implicit parameter: a prime $g$. Explicit parameters: a label datum $L$, $n:\mathbb N$, and a polynomial $f\in(\mathbb Z/g\mathbb Z)[X]$.

The value is the finite sum

$$
\sum_{\chi} \operatorname{zOf}(\chi)
$$

over all functions $\chi:GL_n(\mathbb Z/g)\to\mathbb C$ satisfying $\operatorname{IsIrr}(\chi)$ and $\operatorname{HasLabel}(L,\chi,f)$. The sum is taken in the group algebra $\mathbb C[GL_n(\mathbb Z/g)]$.

---

# D32. `GlobalTheory.GLq.wtC`

Implicit parameters: a prime $g$ and $n:\mathbb N$. Explicit parameters: a label datum $L$, an element $a\in\mathbb C[GL_n(\mathbb Z/g)]$, and a polynomial $f\in(\mathbb Z/g\mathbb Z)[X]$.

The value is the real number

$$
\frac{\operatorname{Re}\bigl((a*\operatorname{eSerC}(L,n,f))_{\operatorname{coeff}1}\bigr)}
{\operatorname{Re}\bigl(a_{\operatorname{coeff}1}\bigr)},
$$

where the subscript $\operatorname{coeff}1$ denotes the coefficient of the identity element of $GL_n(\mathbb Z/g)$ in the group algebra.

---

# D33. `GlobalTheory.GLq.Green`

No parameters. It is a proposition.

It says: for every prime $g$, every label datum $L$ for $g$, and every natural number $d$ with $0<d$, there exists a function

$$
\tau:(\mathbb Z/g\mathbb Z)[X]\to\bigl(GL_d(\mathbb Z/g)\to\mathbb C\bigr)
$$

such that:

1. For every polynomial $P$ satisfying $\operatorname{IsPrimeLab}(d,P)$, one has
   

$$
\operatorname{IsCuspOf}(L,P,\tau(P))
$$

   and
   

$$
\tau(P)(1)=\prod_{i=1}^{d-1}\bigl(g^i-1\bigr),
$$

   where the product is over integers $i$ with $1\le i<d$, and the value is taken in $\mathbb C$.

2. For prime labels $P,P'$ of degree $d$, if $\tau(P)=\tau(P')$, then $P=P'$.

3. For every cusp $\chi:GL_d(\mathbb Z/g)\to\mathbb C$, there exists a prime label $P$ of degree $d$ such that $\chi=\tau(P)$.

---

# D34. `GlobalTheory.GLq.ESerTie`

Explicit parameter: $D:\texttt{Formalism.BasicNotions.D7}$.

The proposition says: for every $k\in\{0,1\}$, using the primality of $D.\mathrm{host}.g(k)$, there exists a label datum

$$
L:\texttt{LabelDatum}(D.\mathrm{host}.g(k))
$$

such that
1. $\operatorname{teich}_L=D.\mathrm{ntypes}.\mathrm{teichC}(k)$;
2. for every polynomial $f\in(\mathbb Z/D.\mathrm{host}.g(k)\mathbb Z)[X]$,
   

$$
D.\mathrm{ntypes}.\mathrm{eSer}(k)(f)
   =
   \operatorname{eSerC}\bigl(L,D.R.r,f\bigr).
$$

Here $D.R.r$ is the rank $r$ associated to $D$.
