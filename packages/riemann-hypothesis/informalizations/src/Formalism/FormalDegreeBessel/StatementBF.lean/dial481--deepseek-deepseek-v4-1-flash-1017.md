---
module: "src/Formalism/FormalDegreeBessel/StatementBF.lean"
declarations: ["Formalism.QuantumDeterminants.dualAct", "Formalism.QuantumDeterminants.IsBesselFunctional", "Formalism.QuantumDeterminants.IsBesselMap", "Formalism.QuantumDeterminants.pairing", "Formalism.QuantumDeterminants.IsRepOn", "Formalism.QuantumDeterminants.IsCRepOn", "Formalism.QuantumDeterminants.Hb", "Formalism.QuantumDeterminants.Mdim", "Formalism.QuantumDeterminants.bcWeight", "Formalism.QuantumDeterminants.jNormSq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c30b0c6beff030b56e8afbad705886e4a33dc31200af1641b15a2dc4d57eb080", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 11, "verified": 10, "wrong": 2}
---

# Setting

The module is contained in a noncomputable section in the namespace `Formalism.QuantumDeterminants`. It opens the `Matrix`, `MeasureTheory`, and `TensorProduct` namespaces. All matrices are over the complex numbers $\mathbb C$. For natural numbers $k,r$, write

$$
N_{k,r}=2r+k+1.
$$

The type $\operatorname{Fin} n$ is the finite type with elements $0,\ldots,n-1$. Natural-number subtraction and subtraction in exponents are truncated subtraction, as in Lean. The star operation on complex numbers is complex conjugation. Matrix inverses appearing below are the square-matrix inverse operation; several definitions use it without assuming invertibility. Tensor products are over $\mathbb C$, and $\operatorname{Dual}_{\mathbb C}(W)$ denotes the complex-linear dual $W\to_{\mathbb C}\mathbb C$.

The declarations with a type variable written as `Type*` allow an arbitrary universe. The declarations `BesselSub` and `BesselMapEquiv` explicitly quantify their types over `Type` (universe $0$), not over arbitrary universes.

## D1. `Formalism.QuantumDeterminants.Mt`

This is an abbreviation with explicit parameters $k,r:\mathbb N$. It defines

$$
\operatorname{Mt}(k,r)=\operatorname{Fin}(N_{k,r})\to \operatorname{Fin}(N_{k,r})\to \mathbb C,
$$

i.e. the type of $N_{k,r}\times N_{k,r}$ complex matrices, represented as a curried function of row and column indices.

## D2. `Formalism.QuantumDeterminants.dualAct`

The implicit parameters are a type $W_p$ in an arbitrary universe, an additive commutative group structure on $W_p$, a complex module structure on $W_p$, and a natural number $m$. The explicit parameters are

$$
\pi:\operatorname{Matrix}(\operatorname{Fin} m,\operatorname{Fin} m,\mathbb C)\to \operatorname{End}_{\mathbb C}(W_p),
\quad h:\operatorname{Matrix}(\operatorname{Fin} m,\operatorname{Fin} m,\mathbb C),
\quad w:\operatorname{Dual}_{\mathbb C}(W_p).
$$

It defines the complex-linear functional

$$
\operatorname{dualAct}(\pi,h,w)=w\circ \pi(h^{-1}),
$$

so for $x\in W_p$,

$$
\bigl(\operatorname{dualAct}(\pi,h,w)\bigr)(x)=w\bigl(\pi(h^{-1})(x)\bigr).
$$

Thus it is the dual action obtained by composing with the endomorphism attached to the inverse matrix $h^{-1}$.

## D3. `Formalism.QuantumDeterminants.IsBesselFunctional`

The implicit parameters are types $V_s,W_p$ in arbitrary universes, each equipped with an additive commutative group structure and a complex module structure. The explicit parameters are

$$
k,r:\mathbb N,\quad
z:\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\sigma:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(V_s),
$$

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(W_p),
$$

and

$$
\ell: V_s\otimes_{\mathbb C}\operatorname{Dual}_{\mathbb C}(W_p)
  \to_{\mathbb C}\mathbb C.
$$

The predicate $\operatorname{IsBesselFunctional}(k,r,z,c,\sigma,\pi,\ell)$ asserts that for every

$$
h\in \operatorname{UWset}(k,r,z),\quad
n\in \operatorname{Nset}(k,r),\quad
v\in V_s,\quad
w\in \operatorname{Dual}_{\mathbb C}(W_p),
$$

the equality

$$
\ell\bigl(\sigma(h n)(v)\otimes \operatorname{dualAct}(\pi,h,w)\bigr)
=
\psi(k,r,z,c,n)\cdot \ell(v\otimes w)
$$

holds in $\mathbb C$. Here the tensor is over $\mathbb C$, and $\psi$ is the reference function from the module’s environment.

## D4. `Formalism.QuantumDeterminants.IsBesselMap`

The implicit parameters are types $V_s,W_p$ in arbitrary universes, each with additive commutative group and complex module structures. The explicit parameters are

$$
k,r:\mathbb N,\quad
z:\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\sigma:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(V_s),
$$

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(W_p),
$$

and

$$
L:V_s\to_{\mathbb C} W_p.
$$

The predicate $\operatorname{IsBesselMap}(k,r,z,c,\sigma,\pi,L)$ asserts that for every

$$
h\in \operatorname{UWset}(k,r,z),\quad
n\in \operatorname{Nset}(k,r),\quad
v\in V_s,
$$

one has

$$
L\bigl(\sigma(h n)(v)\bigr)
=
\psi(k,r,z,c,n)\bullet \pi(h)(L(v)),
$$

where $\bullet$ denotes scalar multiplication in $W_p$.

## D5. `Formalism.QuantumDeterminants.pairing`

The implicit parameters are types $V_s,W_p$ in arbitrary universes, each with additive commutative group and complex module structures. The explicit parameter is a complex-linear map

$$
L:V_s\to_{\mathbb C} W_p.
$$

It defines a complex-linear functional

$$
\operatorname{pairing}(L):
V_s\otimes_{\mathbb C}\operatorname{Dual}_{\mathbb C}(W_p)
\to_{\mathbb C}\mathbb C
$$

which, on a pure tensor $v\otimes w$, is given by

$$
\operatorname{pairing}(L)(v\otimes w)=w(L(v)).
$$

It is then extended linearly to the whole tensor product.

## D6. `Formalism.QuantumDeterminants.IsRepOn`

The implicit parameters are a type $W_p$ in an arbitrary universe, an additive commutative group structure and a complex module structure on $W_p$, and a natural number $m$. The explicit parameters are

$$
U:\operatorname{Set}\bigl(\operatorname{Matrix}(\operatorname{Fin} m,\operatorname{Fin} m,\mathbb C)\bigr),
\quad
\pi:\operatorname{Matrix}(\operatorname{Fin} m,\operatorname{Fin} m,\mathbb C)
  \to \operatorname{End}_{\mathbb C}(W_p).
$$

The predicate $\operatorname{IsRepOn}(U,\pi)$ asserts

$$
\pi(1)=1
$$

and, for all $a,b\in U$,

$$
\pi(ab)=\pi(a)\pi(b).
$$

Thus $\pi$ is multiplicative on pairs from $U$, with no further inverse condition.

## D7. `Formalism.QuantumDeterminants.IsCRepOn`

The implicit parameters are a type $W_p$ in an arbitrary universe, a normed additive commutative group structure and a complex normed-space structure on $W_p$, and a natural number $m$. The explicit parameters are

$$
U:\operatorname{Set}\bigl(\operatorname{Matrix}(\operatorname{Fin} m,\operatorname{Fin} m,\mathbb C)\bigr),
\quad
\pi:\operatorname{Matrix}(\operatorname{Fin} m,\operatorname{Fin} m,\mathbb C)
  \to (W_p\to_{L[\mathbb C]} W_p).
$$

The predicate $\operatorname{IsCRepOn}(U,\pi)$ asserts

$$
\pi(1)=1
$$

and, for all $a,b\in U$,

$$
\pi(ab)=\pi(a)\circ \pi(b),
$$

where composition is composition of continuous complex-linear endomorphisms.

## D8. `Formalism.QuantumDeterminants.lmulM`

The implicit parameters are $k,r:\mathbb N$. The explicit parameters are

$$
a:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C),
\quad
x:\operatorname{Mt}(k,r).
$$

It defines

$$
\operatorname{lmulM}(a,x)=a\cdot x,
$$

i.e. left multiplication of the matrix $x$ by the matrix $a$. The result is again an element of $\operatorname{Mt}(k,r)$.

## D9. `Formalism.QuantumDeterminants.conjM`

The implicit parameters are $k,r:\mathbb N$. The explicit parameters are

$$
a:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C),
\quad
x:\operatorname{Mt}(k,r).
$$

It defines

$$
\operatorname{conjM}(a,x)=a\cdot x\cdot a^{-1},
$$

i.e. conjugation of the matrix $x$ by the matrix $a$, using the square-matrix inverse operation.

## D10. `Formalism.QuantumDeterminants.besselJ`

The implicit parameters are types $W_p,W_q$ in arbitrary universes, each equipped with a normed additive commutative group structure and a complex normed-space structure. The explicit parameters are

$$
k,r:\mathbb N,\quad
z,z':\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_p\to_{L[\mathbb C]} W_p),
$$

$$
\pi':\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_q\to_{L[\mathbb C]} W_q),
$$

$$
\mu_W,\mu_N,\mu'_W:\operatorname{Measure}(\operatorname{Mt}(k,r)),
$$

$$
F:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_q\to_{L[\mathbb C]} W_p),
$$

and

$$
g:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C).
$$

It defines a continuous complex-linear map

$$
\operatorname{besselJ}(k,r,z,z',c,\pi,\pi',\mu_W,\mu_N,\mu'_W,F,g):
W_q\to_{L[\mathbb C]} W_p
$$

by the Bochner integral

$$
\int p\,
\bigl(\psi(k,r,z,c)(p_{1,2})\,\overline{\psi(k,r,z',c)(p_{2,2})}\bigr)
\,
\Bigl(
\pi(p_{1,1})\circ
F\bigl(p_{1,1}^{-1}p_{1,2}^{-1}\,g\,p_{2,2}p_{2,1}\bigr)
\circ \pi'(p_{2,1})^{-1}
\Bigr)
$$

over the product measure

$$
(\mu_W\otimes \mu_N)\otimes(\mu'_W\otimes \mu_N)
$$

on

$$
\bigl(\operatorname{Mt}(k,r)\times\operatorname{Mt}(k,r)\bigr)
\times
\bigl(\operatorname{Mt}(k,r)\times\operatorname{Mt}(k,r)\bigr).
$$

Here $p=((p_{1,1},p_{1,2}),(p_{2,1},p_{2,2}))$, the matrices are obtained by viewing the corresponding $\operatorname{Mt}(k,r)$-elements as matrices, and the inverse notation is matrix inverse. The scalar factor is the product of $\psi$ in the first variable with the complex conjugate of $\psi$ in the second variable.

## D11. `Formalism.QuantumDeterminants.Hb`

This definition has one explicit parameter $k:\mathbb N$. It defines the $(k+1)\times(k+1)$ complex diagonal matrix

$$
H_b(k)=\operatorname{diag}(1,\ldots,1,-1),
$$

where the last diagonal entry, at index $\operatorname{Fin.last} k$, is $-1$, and every other diagonal entry is $1$. All off-diagonal entries are $0$.

## D12. `Formalism.QuantumDeterminants.bigCell`

The explicit parameters are

$$
k,r:\mathbb N,\quad
c:\operatorname{Fin} r\to\mathbb C,\quad
\mu:\operatorname{Matrix}(\operatorname{Fin}(k+1),\operatorname{Fin}(k+1),\mathbb C).
$$

It defines a matrix

$$
\operatorname{bigCell}(k,r,c,\mu)
\in
\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C).
$$

For row index $i$ and column index $j$, the entry is defined piecewise as follows.

1. If $j<r$, then the entry is

$$
\begin{cases}
c_j, & \text{if } i=\operatorname{esI}(k,r,j)=2r+k-j,\\
0, & \text{otherwise}.
\end{cases}
$$

2. If $j\ge r$ and $j\le r+k$, then the entry is

$$
\begin{cases}
\mu_{i-r,j-r}, & \text{if } r\le i\le r+k,\\
0, & \text{otherwise}.
\end{cases}
$$

3. If $j>r+k$, then the entry is

$$
\begin{cases}
\bigl(\overline{c_{2r+k-j}}\bigr)^{-1},
& \text{if } i=2r+k-j,\\
0, & \text{otherwise}.
\end{cases}
$$

Here $\overline{c}$ denotes complex conjugation of $c$.

## D13. `Formalism.QuantumDeterminants.BesselSub`

This declaration has no explicit parameters. It defines the proposition that, for every type $V_s$ in `Type` (universe $0$) with additive commutative group and complex module structures, every type $W_p$ in `Type` (universe $0$) with additive commutative group and complex module structures, every

$$
k,r:\mathbb N,\quad
z:\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\sigma:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(V_s),
$$

and

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(W_p),
$$

the following three assertions hold:

1. The zero linear functional is a Bessel functional:

$$
\operatorname{IsBesselFunctional}(k,r,z,c,\sigma,\pi,0).
$$

2. If $\ell_1,\ell_2$ are Bessel functionals, then $\ell_1+\ell_2$ is a Bessel functional.

3. If $a\in\mathbb C$ and $\ell$ is a Bessel functional, then $a\ell$ is a Bessel functional.

Thus the proposition states that the set of Bessel functionals is closed under zero, addition, and complex scalar multiplication.

## D14. `Formalism.QuantumDeterminants.BesselMapEquiv`

This declaration has no explicit parameters. It defines the proposition that, for every type $V_s$ in `Type` (universe $0$) with additive commutative group and complex module structures, every type $W_p$ in `Type` (universe $0$) with additive commutative group and complex module structures, every

$$
k,r:\mathbb N,\quad
z:\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\sigma:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(V_s),
$$

and

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to \operatorname{End}_{\mathbb C}(W_p),
$$

if $z\in \operatorname{inWb}(k,r)$ and $\pi$ is a representation on $\operatorname{UWset}(k,r,z)$, then the following two assertions hold:

1. For every complex-linear map $L:V_s\to_{\mathbb C}W_p$,

$$
\operatorname{IsBesselMap}(k,r,z,c,\sigma,\pi,L)
\iff
\operatorname{IsBesselFunctional}(k,r,z,c,\sigma,\pi,\operatorname{pairing}(L)).
$$

2. If $W_p$ is finite-dimensional over $\mathbb C$, then the pairing map

$$
L\mapsto \operatorname{pairing}(L)
$$

from $\operatorname{Hom}_{\mathbb C}(V_s,W_p)$ to the complex-linear dual of
$V_s\otimes_{\mathbb C}\operatorname{Dual}_{\mathbb C}(W_p)$ is bijective.

## D15. `Formalism.QuantumDeterminants.BesselNEquiv`

This declaration has no explicit parameters. It defines the proposition that, for every type $W_p$ in an arbitrary universe with a complete normed complex vector space structure, every type $W_q$ in an arbitrary universe with a complete normed complex vector space structure, every

$$
k,r:\mathbb N,\quad
z,z':\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_p\to_{L[\mathbb C]} W_p),
$$

$$
\pi':\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_q\to_{L[\mathbb C]} W_q),
$$

sigma-finite measures

$$
\mu_W,\mu_N,\mu'_W:\operatorname{Measure}(\operatorname{Mt}(k,r)),
$$

and

$$
F:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_q\to_{L[\mathbb C]} W_p),
$$

the following holds. Assume in order:

1. $z\in \operatorname{inWb}(k,r)$;
2. $z'\in \operatorname{inWb}(k,r)$;
3. $\mu_N\bigl(\operatorname{Nset}(k,r)^{\mathsf c}\bigr)=0$;
4. for every $n_0\in \operatorname{Nset}(k,r)$, the pushforward of $\mu_N$ by left multiplication by $n_0$ equals $\mu_N$, i.e.

$$
(\operatorname{lmulM}(n_0))_*\mu_N=\mu_N.
$$

Then for every

$$
g:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C),
$$

every $n_0\in \operatorname{Nset}(k,r)$, and every $n'_0\in \operatorname{Nset}(k,r)$, one has

$$
\operatorname{besselJ}(k,r,z,z',c,\pi,\pi',\mu_W,\mu_N,\mu'_W,F)(n_0 g n'_0)
=
\bigl(\psi(k,r,z,c,n_0)\,\psi(k,r,z',c,n'_0)\bigr)
\bullet
\operatorname{besselJ}(k,r,z,z',c,\pi,\pi',\mu_W,\mu_N,\mu'_W,F)(g),
$$

where the scalar multiplication is on continuous linear maps $W_q\to_{L[\mathbb C]}W_p$.

## D16. `Formalism.QuantumDeterminants.BesselUEquiv`

This declaration has no explicit parameters. It defines the proposition that, for every type $W_p$ in an arbitrary universe with a complete normed complex vector space structure, every type $W_q$ in an arbitrary universe with a complete normed complex vector space structure, every

$$
k,r:\mathbb N,\quad
z,z':\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\pi:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_p\to_{L[\mathbb C]} W_p),
$$

$$
\pi':\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_q\to_{L[\mathbb C]} W_q),
$$

sigma-finite measures

$$
\mu_W,\mu_N,\mu'_W:\operatorname{Measure}(\operatorname{Mt}(k,r)),
$$

and

$$
F:\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
  \to (W_q\to_{L[\mathbb C]} W_p),
$$

the following holds. Assume in order:

1. $z\in \operatorname{inWb}(k,r)$;
2. $z'\in \operatorname{inWb}(k,r)$;
3. $\mu_N\bigl(\operatorname{Nset}(k,r)^{\mathsf c}\bigr)=0$;
4. $\mu_W\bigl(\operatorname{UWset}(k,r,z)^{\mathsf c}\bigr)=0$;
5. $\mu'_W\bigl(\operatorname{UWset}(k,r,z')^{\mathsf c}\bigr)=0$;
6. for every $h_0\in \operatorname{UWset}(k,r,z)$,

$$
(\operatorname{lmulM}(h_0))_*\mu_W=\mu_W;
$$

7. for every $h_0\in \operatorname{UWset}(k,r,z')$,

$$
(\operatorname{lmulM}(h_0))_*\mu'_W=\mu'_W;
$$

8. for every $h_0\in \operatorname{UWset}(k,r,z)\cup \operatorname{UWset}(k,r,z')$,

$$
(\operatorname{conjM}(h_0))_*\mu_N=\mu_N;
$$

9. $\operatorname{IsCRepOn}(\operatorname{UWset}(k,r,z),\pi)$;
10. $\operatorname{IsCRepOn}(\operatorname{UWset}(k,r,z'),\pi')$.

Then for every matrix $g$, every $h_0\in \operatorname{UWset}(k,r,z)$, and every $h'_0\in \operatorname{UWset}(k,r,z')$,

$$
\operatorname{besselJ}(k,r,z,z',c,\pi,\pi',\mu_W,\mu_N,\mu'_W,F)(h_0 g h'_0)
=
\pi(h_0)\circ
\operatorname{besselJ}(k,r,z,z',c,\pi,\pi',\mu_W,\mu_N,\mu'_W,F)(g)
\circ
\pi'(h'_0).
$$

## D17. `Formalism.QuantumDeterminants.BigCellMem`

This declaration has no explicit parameters. It defines the proposition that, for every

$$
k,r:\mathbb N,\quad
c:\operatorname{Fin} r\to\mathbb C,\quad
\mu:\operatorname{Matrix}(\operatorname{Fin}(k+1),\operatorname{Fin}(k+1),\mathbb C),
$$

if

1. $c_a\neq 0$ for every $a\in \operatorname{Fin} r$, and
2. $\mu^\mathsf{H} H_b(k) \mu = H_b(k)$,

then

$$
\operatorname{bigCell}(k,r,c,\mu)\in \operatorname{UH}(H_{pk}(k,r)).
$$

Here $\mu^\mathsf{H}$ is the conjugate transpose.

## D18. `Formalism.QuantumDeterminants.BigCellZhat`

This declaration has no explicit parameters. It defines the proposition that, for every

$$
k,r:\mathbb N,\quad
z,z':\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\operatorname{Fin} r\to\mathbb C,\quad
\mu:\operatorname{Matrix}(\operatorname{Fin}(k+1),\operatorname{Fin}(k+1),\mathbb C),
$$

if $z\in \operatorname{inWb}(k,r)$ and $z'\in \operatorname{inWb}(k,r)$, then

$$
\operatorname{Zhat}(k,r,z,z',\operatorname{bigCell}(k,r,c,\mu))
=
\operatorname{diag}\bigl(d_a\bigr)_{a\in \operatorname{Fin}(r+1)},
$$

where the diagonal entries are

$$
d_a=
\begin{cases}
c_a, & \text{if } a<r,\\
\operatorname{herm}\bigl(H_{pk}(k,r),\,
  \operatorname{bigCell}(k,r,c,\mu)\cdot z',\, z\bigr),
& \text{if } a=r.
\end{cases}
$$

Here $a$ is viewed as an element of $\operatorname{Fin}(r+1)$, and the matrix-vector product $\operatorname{bigCell}(k,r,c,\mu)\cdot z'$ is used in the second case. All off-diagonal entries of the displayed matrix are zero.

## D19. `Formalism.QuantumDeterminants.BigCellMinors`

This declaration has no explicit parameters. It defines the proposition that, for every

$$
k,r:\mathbb N,\quad
z,z':\operatorname{Fin}(N_{k,r})\to\mathbb C,\quad
c:\operatorname{Fin} r\to\mathbb C,\quad
\mu:\operatorname{Matrix}(\operatorname{Fin}(k+1),\operatorname{Fin}(k+1),\mathbb C),
$$

if $z\in \operatorname{inWb}(k,r)$ and $z'\in \operatorname{inWb}(k,r)$, then the following three assertions hold:

1. For every $l\in \operatorname{Fin}(r+1)$,

$$
\operatorname{Dmin}\bigl(k,r,z,z',\operatorname{bigCell}(k,r,c,\mu),
  \langle l, \cdot\rangle\bigr)
=
\prod_{\substack{a\in \operatorname{Fin} r\\ a<l}} c_a,
$$

where the index $\langle l,\cdot\rangle$ is the element of $\operatorname{Fin}(r+2)$ with value $l$.

2. If $c_a\neq 0$ for every $a\in \operatorname{Fin} r$, then for every $a\in \operatorname{Fin} r$,

$$
\operatorname{cmin}\bigl(k,r,z,z',\operatorname{bigCell}(k,r,c,\mu),a\bigr)=c_a.
$$

3. If $c_a\neq 0$ for every $a\in \operatorname{Fin} r$, then

$$
\operatorname{zeta}\bigl(k,r,z,z',\operatorname{bigCell}(k,r,c,\mu)\bigr)
=
\operatorname{herm}\bigl(H_{pk}(k,r),\,
  \operatorname{bigCell}(k,r,c,\mu)\cdot z',\, z\bigr).
$$

## D20. `Formalism.QuantumDeterminants.Mdim`

This definition has explicit parameters $k,r:\mathbb N$ and $a\in \operatorname{Fin} r$. It defines the natural number

$$
\operatorname{Mdim}(k,r,a)=2(r-a)+k+1.
$$

## D21. `Formalism.QuantumDeterminants.bcWeight`

The explicit parameters are

$$
k,r:\mathbb N,\quad
T,T':\mathbb R,\quad
p:(\operatorname{Fin} r\to\mathbb C)\times\mathbb C.
$$

Write $p=(p_1,p_2)$, where $p_1:\operatorname{Fin} r\to\mathbb C$ and $p_2\in\mathbb C$. It defines the real number

$$
\operatorname{bcWeight}(k,r,T,T',p)=
\begin{cases}
\displaystyle
\left(\prod_{a\in \operatorname{Fin} r}\|p_1(a)\|^{2(\operatorname{Mdim}(k,r,a)-2)}\right)
\bigl(\operatorname{normSq}(p_2)-TT'\bigr)^{k-1},
& \text{if } TT'\le \operatorname{normSq}(p_2),\\[1.5em]
0, & \text{otherwise}.
\end{cases}
$$

Here $\operatorname{normSq}(p_2)=|p_2|^2$, and the subtractions $\operatorname{Mdim}(k,r,a)-2$ and $k-1$ are truncated natural-number subtractions. The powers are natural-number powers.

## D22. `Formalism.QuantumDeterminants.jNormSq`

The implicit parameters are a type $E$ in an arbitrary universe and a normed additive commutative group structure on $E$. The explicit parameters are

$$
k,r:\mathbb N,\quad
T,T':\mathbb R,\quad
j:(\operatorname{Fin} r\to\mathbb C)\times\mathbb C\to E.
$$

It defines an extended nonnegative real number

$$
\operatorname{jNormSq}(k,r,T,T',j)
=
\int^- p\,
\operatorname{ENNReal.ofReal}
\bigl(
\operatorname{bcWeight}(k,r,T,T',p)\cdot \|j(p)\|^2
\bigr),
$$

where the integral is the nonnegative Lebesgue integral over $p\in(\operatorname{Fin} r\to\mathbb C)\times\mathbb C$ with respect to the default volume measure, and $\operatorname{ENNReal.ofReal}$ converts a real number to an extended nonnegative real.

## D23. `Formalism.QuantumDeterminants.betaBig`

The implicit parameters are a type $E$ in an arbitrary universe, a normed additive commutative group structure on $E$, and a complex inner-product-space structure on $E$. The explicit parameters are

$$
k,r:\mathbb N,\quad
T,T':\mathbb R,
$$

$$
\mu_{\mathrm{sec}}:\mathbb C\to
\operatorname{Matrix}(\operatorname{Fin}(k+1),\operatorname{Fin}(k+1),\mathbb C),
$$

and

$$
J,J':\operatorname{Matrix}(\operatorname{Fin}(N_{k,r}),\operatorname{Fin}(N_{k,r}),\mathbb C)
\to E.
$$

It defines the complex number

$$
\operatorname{betaBig}(k,r,T,T',\mu_{\mathrm{sec}},J,J')
=
\int p\,
\bigl(\operatorname{bcWeight}(k,r,T,T',p):\mathbb C\bigr)
\cdot
\left\langle
J'\bigl(\operatorname{bigCell}(k,r,p_1,\mu_{\mathrm{sec}}(p_2))\bigr),
J\bigl(\operatorname{bigCell}(k,r,p_1,\mu_{\mathrm{sec}}(p_2))\bigr)
\right\rangle_E,
$$

where $p=(p_1,p_2)\in(\operatorname{Fin} r\to\mathbb C)\times\mathbb C$, the integral is the Bochner integral with respect to the default volume measure, the real weight is cast to $\mathbb C$, and $\langle\cdot,\cdot\rangle_E$ is the complex inner product on $E$.
