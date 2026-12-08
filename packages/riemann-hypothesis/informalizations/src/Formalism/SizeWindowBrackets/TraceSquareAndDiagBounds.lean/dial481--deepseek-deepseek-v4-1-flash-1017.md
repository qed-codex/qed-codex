---
module: "src/Formalism/SizeWindowBrackets/TraceSquareAndDiagBounds.lean"
declarations: ["Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.hsSq", "Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.hsNorm", "Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Qm", "Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Rs", "Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceLower"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "85f85daa5ef95b8f19fbe6ec1a2357e1e48863856f0ef76e6dbcbc464818dc70", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 15, "verified": 5, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare`. It opens `Matrix` and the scoped notation `ComplexOrder`, and all declarations lie in a noncomputable section. All type variables explicitly written as types in the source are small types, i.e. they lie in Lean’s `Type` (Type 0), not in an arbitrary universe; in particular $m,n,\iota$ are small types. Finite sums are over types carrying a `Fintype` instance. For a complex matrix $M$, $M^\dagger$ denotes its conjugate transpose. The symbol $1$ in matrix expressions denotes the identity matrix of the appropriate square size. All declarations listed below are definitions; there are no theorems or instances.

---

## D1. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.hsSq`

Implicit parameters: small types $m,n$ with finite-type instances. Explicit parameter: a complex matrix $M$ indexed by $m\times n$. The definition is

$$
\operatorname{hsSq}(M)=\sum_{i\in m}\sum_{j\in n}\lVert M_{ij}\rVert^2,
$$

where $\lVert M_{ij}\rVert$ is the complex modulus, so the result is a real number.

---

## D2. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.hsNorm`

Implicit parameters: small types $m,n$ with finite-type instances. Explicit parameter: a complex matrix $M$ indexed by $m\times n$. The definition is

$$
\operatorname{hsNorm}(M)=\sqrt{\operatorname{hsSq}(M)},
$$

with real square root.

---

## D3. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Kp`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, a natural number $D$, and a function $d:\iota\to\mathbb N$. Explicit parameters: $B$, $ga$, $u$, $u'$. Here $B$ assigns to each $u\in\iota$ a complex matrix of size $D\times d(u)$, $ga:\iota\to\mathbb R$, and $u,u'\in\iota$. The definition gives the $d(u)\times d(u')$ complex matrix

$$
K_p(B,ga,u,u')
=
\sqrt{ga(u)\,ga(u')}\,\bigl(B(u)\bigr)^\dagger B(u'),
$$

where the real scalar $\sqrt{ga(u)ga(u')}$ is embedded into $\mathbb C$.

---

## D4. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Kd`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, $D:\mathbb N$, and $d:\iota\to\mathbb N$. Explicit parameters: $B$, $ga$, and $u\in\iota$, with $B$ and $ga$ as in D3. The definition is

$$
K_d(B,ga,u)=K_p(B,ga,u,u),
$$

so it is the $d(u)\times d(u)$ complex matrix obtained by taking $u'=u$ in $K_p$.

---

## D5. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Qm`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, $D:\mathbb N$, and $d:\iota\to\mathbb N$. Explicit parameters: $B$, assigning to each $u\in\iota$ a $D\times d(u)$ complex matrix, and $ga:\iota\to\mathbb R$. The definition gives the $D\times D$ complex matrix

$$
Q_m(B,ga)=\sum_{u\in\iota} ga(u)\,B(u)\bigl(B(u)\bigr)^\dagger,
$$

where $ga(u)$ is regarded as a complex scalar.

---

## D6. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Rs`

Implicit parameter: a small type $\iota$ with a finite-type instance. Explicit parameter: $d:\iota\to\mathbb N$. The definition is

$$
R_s(d)=\sum_{u\in\iota} (d(u):\mathbb R).
$$

The ambient parameter $D$ is not used in this definition.

---

## D7. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.F1`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, $D:\mathbb N$, and $d:\iota\to\mathbb N$. Explicit parameters: $B$, $ga$, and a real number $\eta$. The definition is the proposition

$$
\operatorname{Re}\operatorname{tr}\bigl(Q_m(B,ga)^2\bigr)
\le
(1+\eta)\,
\frac{\bigl(\operatorname{Re}\operatorname{tr}(Q_m(B,ga))\bigr)^2}{D},
$$

where $D$ is regarded as a real number. The matrix $Q_m(B,ga)^2$ means $Q_m(B,ga)\cdot Q_m(B,ga)$.

---

## D8. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.F2`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, $D:\mathbb N$, and $d:\iota\to\mathbb N$. Explicit parameters: $B$, $ga$, and a real number $e$. The definition is the proposition

$$
\sum_{u\in\iota}\operatorname{hsSq}\bigl(K_d(B,ga,u)-1\bigr)
\le
e\,R_s(d),
$$

where $1$ is the identity matrix of size $d(u)$ inside each summand.

---

## D9. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.InputS`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, $D:\mathbb N$, and $d:\iota\to\mathbb N$. Explicit parameters: $B$, $ga$, and real numbers $D_\ast,\eta_0,\eta_1,e_0$. The definition is the conjunction of the following three propositions:

1. For all $u,u'\in\iota$ with $u\ne u'$,

$$
\operatorname{hsSq}\bigl(K_p(B,ga,u,u')\bigr)
\le
(1+\eta_0)\frac{d(u)\,d(u')}{D_\ast},
$$

with $d(u),d(u')$ regarded as real numbers.

2. For all $u\in\iota$,

$$
\operatorname{hsSq}\bigl(K_d(B,ga,u)-1\bigr)
\le
e_0\,d(u).
$$

3. 

$$
D\le (1+\eta_1)D_\ast,
$$

where $D$ is regarded as a real number.

---

## D10. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Isom`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, a function $d:\iota\to\mathbb N$, and a function $r:\iota\to\mathbb N$. Explicit parameter: $V$, assigning to each $u\in\iota$ a complex matrix of size $d(u)\times r(u)$. The definition is the proposition

$$
\forall u\in\iota,\qquad V(u)^\dagger V(u)=1,
$$

where the identity matrix has size $r(u)\times r(u)$. Thus it asserts that the columns of each $V(u)$ are orthonormal; it does not assert $V(u)V(u)^\dagger=1$. The ambient parameter $D$ is not used here.

---

## D11. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Bram`

Implicit ambient parameters: a small type $\iota$ with a finite-type instance, $D:\mathbb N$, $d:\iota\to\mathbb N$, and $r:\iota\to\mathbb N$. Explicit parameters: $B$, assigning to each $u$ a $D\times d(u)$ complex matrix, and $V$, assigning to each $u$ a $d(u)\times r(u)$ complex matrix. The definition is the function

$$
\operatorname{Bram}(B,V):\iota\to \{\text{complex matrices of size }D\times r(u)\},
$$

given by

$$
\operatorname{Bram}(B,V)(u)=B(u)V(u).
$$

---

## D12. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceIdentities`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d:\iota\to\mathbb N$, every $B$ assigning a $D\times d(u)$ complex matrix to each $u$, and every $ga:\iota\to\mathbb R$, if $0\le ga(u)$ for all $u$, then the following three identities hold:

1. In complex numbers,

$$
\operatorname{tr}(Q_m(B,ga))
=
\sum_{u\in\iota}\operatorname{tr}(K_d(B,ga,u)).
$$

2. In complex numbers,

$$
\operatorname{tr}(Q_m(B,ga))
=
\left(\sum_{u\in\iota}\operatorname{Re}\operatorname{tr}(K_d(B,ga,u))\right),
$$

where the real sum on the right is embedded into $\mathbb C$.

3. In complex numbers,

$$
\operatorname{tr}\bigl(Q_m(B,ga)\cdot Q_m(B,ga)\bigr)
=
\left(\sum_{u\in\iota}\sum_{u'\in\iota}
\operatorname{hsSq}(K_p(B,ga,u,u'))\right),
$$

where again the real double sum on the right is embedded into $\mathbb C$.

---

## D13. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceLower`

This is a closed proposition with no parameters. It states that for every natural number $n$ and every $n\times n$ complex matrix $K$,

$$
n-\sqrt n\,\operatorname{hsNorm}(K-1)
\le
\operatorname{Re}\operatorname{tr}(K),
$$

where $n$ is regarded as a real number and $1$ is the $n\times n$ identity matrix.

---

## D14. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.CorBounds`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d:\iota\to\mathbb N$, every $B$, every $ga:\iota\to\mathbb R$, and every real numbers $D_\ast,\eta_0,\eta_1,e_0$, if

- $0\le ga(u)$ for all $u$,
- $0<D_\ast$,
- $-1\le \eta_0$,
- $0\le e_0$,
- $\operatorname{InputS}(B,ga,D_\ast,\eta_0,\eta_1,e_0)$,

then both inequalities hold:

$$
\operatorname{Re}\operatorname{tr}\bigl(Q_m(B,ga)^2\bigr)
\le
(1+\eta_0)\frac{(R_s(d))^2}{D_\ast}
+
(1+\sqrt{e_0})^2R_s(d),
$$

and

$$
(1-\sqrt{e_0})\,R_s(d)
\le
\operatorname{Re}\operatorname{tr}(Q_m(B,ga)).
$$

---

## D15. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceSquareAndDiagBounds`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d:\iota\to\mathbb N$, every $B$, every $ga:\iota\to\mathbb R$, and every real numbers $D_\ast,sg,\eta_0,\eta_1,e_0$, if

- $0\le ga(u)$ for all $u$,
- $0<D_\ast$,
- $0<sg$,
- $sg\le 1/4$,
- $D_\ast/sg\le R_s(d)$,
- $-1\le\eta_0$,
- $\eta_0\le sg/2$,
- $\eta_1\le sg/2$,
- $0\le e_0$,
- $\sqrt{e_0}\le sg/2$,
- $\operatorname{InputS}(B,ga,D_\ast,\eta_0,\eta_1,e_0)$,

then

$$
F1(B,ga,5sg)\ \land\ F2(B,ga,e_0)\ \land\ e_0\le 1/4.
$$

---

## D16. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.RamCompress`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d,r:\iota\to\mathbb N$, every $B$, every $V$ assigning to each $u$ a $d(u)\times r(u)$ complex matrix, and every $ga:\iota\to\mathbb R$, if $\operatorname{Isom}(V)$, then for every $u\in\iota$,

$$
K_d(\operatorname{Bram}(B,V),ga,u)
=
V(u)^\dagger K_d(B,ga,u)V(u),
$$

where the left side is taken with dimension function $r$, and

$$
\operatorname{hsNorm}\bigl(K_d(\operatorname{Bram}(B,V),ga,u)-1\bigr)
\le
\operatorname{hsNorm}\bigl(K_d(B,ga,u)-1\bigr).
$$

---

## D17. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.RamLoewner`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d,r:\iota\to\mathbb N$, every $B$, every $V$ assigning to each $u$ a $d(u)\times r(u)$ complex matrix, and every $ga:\iota\to\mathbb R$, if $\operatorname{Isom}(V)$ and $0\le ga(u)$ for all $u$, then both

$$
Q_m(\operatorname{Bram}(B,V),ga)
$$

and

$$
Q_m(B,ga)-Q_m(\operatorname{Bram}(B,V),ga)
$$

are positive semidefinite $D\times D$ complex matrices.

---

## D18. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.RamTrace`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d,r:\iota\to\mathbb N$, every $B$, every $V$ assigning to each $u$ a $d(u)\times r(u)$ complex matrix, every $ga:\iota\to\mathbb R$, and every real numbers $de,e_0$, if

- $\operatorname{Isom}(V)$,
- $0\le ga(u)$ for all $u$,
- $0\le de$,
- $0\le e_0$,
- for all $u$,
  

$$
\operatorname{hsSq}(K_d(B,ga,u)-1)\le e_0\,d(u),
$$

- 

$$
\sum_{u\in\iota}(d(u)-r(u))\le de\,R_s(d),
$$

then

$$
\operatorname{Re}\operatorname{tr}(Q_m(B,ga))
-
(de+\sqrt{de\,e_0})\,R_s(d)
\le
\operatorname{Re}\operatorname{tr}(Q_m(\operatorname{Bram}(B,V),ga)).
$$

---

## D19. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.CompressDiagDefectBound`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d,r:\iota\to\mathbb N$, every $B$, every $V$ assigning to each $u$ a $d(u)\times r(u)$ complex matrix, every $ga:\iota\to\mathbb R$, and every real numbers $de,e_0$, if

- $\operatorname{Isom}(V)$,
- $de\le 1/2$,
- $0\le e_0$,
- for all $u$,
  

$$
\operatorname{hsSq}(K_d(B,ga,u)-1)\le e_0\,d(u),
$$

- 

$$
\sum_{u\in\iota}(d(u)-r(u))\le de\,R_s(d),
$$

then

$$
(1-de)\,R_s(d)\le R_s(r)
$$

and

$$
F2(\operatorname{Bram}(B,V),ga,2e_0).
$$

Here $R_s(r)=\sum_{u\in\iota}(r(u):\mathbb R)$.

---

## D20. `Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.CompressTraceSquareBound`

This is a closed proposition with no parameters. It states that for every small type $\iota$ with a finite-type instance, every $D:\mathbb N$, every $d,r:\iota\to\mathbb N$, every $B$, every $V$ assigning to each $u$ a $d(u)\times r(u)$ complex matrix, every $ga:\iota\to\mathbb R$, and every real numbers $D_\ast,sg,\eta_0,\eta_1,e_0,de$, if

- $\operatorname{Isom}(V)$,
- $0\le ga(u)$ for all $u$,
- $0<D_\ast$,
- $0<sg$,
- $sg\le 1/20$,
- $D_\ast/sg\le R_s(d)$,
- $-1\le\eta_0$,
- $\eta_0\le sg/2$,
- $\eta_1\le sg/2$,
- $0\le e_0$,
- $\sqrt{e_0}\le sg/2$,
- $0\le de$,
- $de\le 1/4$,
- 

$$
\sum_{u\in\iota}(d(u)-r(u))\le de\,R_s(d),
$$

- $\operatorname{InputS}(B,ga,D_\ast,\eta_0,\eta_1,e_0)$,

then

$$
F1\bigl(\operatorname{Bram}(B,V),ga,5sg+3\sqrt{de}\bigr).
$$

Here $F1$ is taken for the compressed family $\operatorname{Bram}(B,V)$, using the dimension function $r$.
