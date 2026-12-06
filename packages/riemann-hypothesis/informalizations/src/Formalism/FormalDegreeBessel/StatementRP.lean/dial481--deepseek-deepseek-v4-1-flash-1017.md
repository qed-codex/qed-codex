---
module: "src/Formalism/FormalDegreeBessel/StatementRP.lean"
declarations: ["Formalism.QuantumDeterminants.levPos", "Formalism.QuantumDeterminants.ιLev", "Formalism.QuantumDeterminants.liftVec", "Formalism.QuantumDeterminants.LevHom", "Formalism.QuantumDeterminants.LevUH", "Formalism.QuantumDeterminants.LevN", "Formalism.QuantumDeterminants.LevUW", "Formalism.QuantumDeterminants.LevWb", "Formalism.QuantumDeterminants.LevEll", "Formalism.QuantumDeterminants.KKeps", "Formalism.QuantumDeterminants.KKGGeps", "Formalism.QuantumDeterminants.cOf", "Formalism.QuantumDeterminants.zOf", "Formalism.QuantumDeterminants.wbPart", "Formalism.QuantumDeterminants.IsSection", "Formalism.QuantumDeterminants.BDom", "Formalism.QuantumDeterminants.LocalOn", "Formalism.QuantumDeterminants.SectionExists", "Formalism.QuantumDeterminants.Op", "Formalism.QuantumDeterminants.opMatApply", "Formalism.QuantumDeterminants.opMatMul", "Formalism.QuantumDeterminants.liftOp", "Formalism.QuantumDeterminants.liftMat", "Formalism.QuantumDeterminants.qPoly", "Formalism.QuantumDeterminants.xPoly", "Formalism.QuantumDeterminants.IsCut"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6615c2ad598410a9a31cbb66713a578306527301ec887415d3c6692c788a6979", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 38, "undecided": 10, "verified": 26, "wrong": 2}
---

# Setting

The entire module lies in the namespace `Formalism.QuantumDeterminants`. It is a `noncomputable section`, with `open scoped ContDiff` and `open MeasureTheory Matrix`. I write $M_n$ for the ring of $n\times n$ complex matrices, and $\mathrm{Fin}(n)$ for the finite type of natural numbers less than $n$. For a natural $k,r$, set

$$
L(k,r)=2r+k+1.
$$

All names appearing below that are not defined in this module are reference declarations from the supplied reference material, used under their short names.

There are several ambient variable blocks. Before `EqF`, variables

$$
W_p,W_q:\mathrm{Type}^*
$$

with normed additive commutative group and complex normed-space structures are in force. Thus `EqF`, `KKeps`, `KKGGeps`, and `HasRadialPart` are universe-polymorphic in these two types. Later, variables

$$
E:\mathrm{Type}^*
$$

with normed additive commutative group and complex normed-space structures are in force for `Tmat`, `TmatStar`, and `TmatV`. Where a declaration internally writes $E:\mathrm{Type}$, $W_p:\mathrm{Type}$, or $W_q:\mathrm{Type}$, this means specifically Type $0$, not an arbitrary universe. All definitions in the module are noncomputable.

---

## D1. `Formalism.QuantumDeterminants.levPos`

Parameters: $k,i,r':\mathbb N$ are explicit, and $j\in \mathrm{Fin}(2r'+k+1)$ is explicit. The definition returns the element of $\mathrm{Fin}(2(i+r')+k+1)$ whose value is $j+i$. In other words, it is the shift embedding

$$
j\longmapsto j+i
$$

from $\mathrm{Fin}(2r'+k+1)$ into $\mathrm{Fin}(2(i+r')+k+1)$.

---

## D2. `Formalism.QuantumDeterminants.ιLev`

Parameters: $k,i,r':\mathbb N$ are explicit and $g\in M_{2r'+k+1}$ is explicit. Put $N=2r'+k+1$ and $M=2(i+r')+k+1$. The definition returns a matrix $\iota Lev(k,i,r')(g)\in M_M$. For $p,q\in \mathrm{Fin}(M)$, its entry is defined as follows.

If $i\le p<N+i$, then the entry is

$$
g_{p-i,q-i}
$$

when also $i\le q<N+i$, and is $0$ otherwise.

If $p\notin [i,i+N)$, then the entry is $1$ when $p=q$, and $0$ otherwise.

Equivalently, this is the block embedding of $g$ into the block of indices $[i,i+N)$, with identity on the complementary diagonal block.

---

## D3. `Formalism.QuantumDeterminants.liftVec`

Parameters: $k,i,r':\mathbb N$ are explicit and $v:\mathrm{Fin}(2r'+k+1)\to\mathbb C$ is explicit. Put $N=2r'+k+1$. The definition returns

$$
\mathrm{Fin}(2(i+r')+k+1)\to\mathbb C,
$$

given at $p$ by $v_{p-i}$ if $i\le p<N+i$, and by $0$ otherwise.

---

## D4. `Formalism.QuantumDeterminants.LevHom`

This defines the proposition: for every $k,i,r':\mathbb N$,

$$
\iota Lev(k,i,r')(1)=1,
$$

where $1$ denotes the identity matrix in the appropriate size, and for every $g,h\in M_{2r'+k+1}$,

$$
\iota Lev(k,i,r')(gh)
=
\iota Lev(k,i,r')(g)\,
\iota Lev(k,i,r')(h).
$$

---

## D5. `Formalism.QuantumDeterminants.LevUH`

This defines the proposition: for every $k,i,r':\mathbb N$ and every $g\in M_{2r'+k+1}$, if

$$
g\in UH(Hpk(k,r')),
$$

then

$$
\iota Lev(k,i,r')(g)\in UH(Hpk(k,i+r')).
$$

---

## D6. `Formalism.QuantumDeterminants.LevN`

This defines the proposition: for every $k,i,r':\mathbb N$ and every $g\in M_{2r'+k+1}$, if

$$
g\in Nset(k,r'),
$$

then

$$
\iota Lev(k,i,r')(g)\in Nset(k,i+r').
$$

---

## D7. `Formalism.QuantumDeterminants.LevUW`

This defines the proposition: for every $k,i,r':\mathbb N$, every $z:\mathrm{Fin}(2r'+k+1)\to\mathbb C$, and every $g\in M_{2r'+k+1}$, if

$$
g\in UWset(k,r',z),
$$

then

$$
\iota Lev(k,i,r')(g)
\in
UWset\bigl(k,i+r',\mathrm{liftVec}(k,i,r')(z)\bigr).
$$

---

## D8. `Formalism.QuantumDeterminants.LevWb`

This defines the proposition: for every $k,i,r':\mathbb N$ and every $z:\mathrm{Fin}(2r'+k+1)\to\mathbb C$, if

$$
z\in inWb(k,r'),
$$

then

$$
\mathrm{liftVec}(k,i,r')(z)\in inWb(k,i+r')
$$

and

$$
Tz\bigl(k,i+r',\mathrm{liftVec}(k,i,r')(z)\bigr)
=
Tz(k,r',z).
$$

---

## D9. `Formalism.QuantumDeterminants.LevEll`

This defines the proposition: for every $k,i,r':\mathbb N$, every $z:\mathrm{Fin}(2r'+k+1)\to\mathbb C$, and every $g\in M_{2r'+k+1}$,

$$
\ell\bigl(k,i+r',\mathrm{liftVec}(k,i,r')(z),\iota Lev(k,i,r')(g)\bigr)
=
\ell(k,r',z,g).
$$

---

## D10. `Formalism.QuantumDeterminants.EqF`

Implicit parameters: universe-polymorphic types $W_p,W_q$, with normed additive commutative group and complex normed-space structures. Explicit parameters: $k,r:\mathbb N$, $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, $c:\mathbb C$, and

$$
\pi:M_{2r+k+1}\to (W_p\to_L W_p),
\qquad
\pi':M_{2r+k+1}\to (W_q\to_L W_q).
$$

The definition returns the set of all functions

$$
J:M_{2r+k+1}\to (W_q\to_L W_p)
$$

such that the following three conditions hold.

1. $J$ is smooth on $Hpk(k,r)$, i.e. `SmoothOnH(Hpk(k,r), J)`.

2. For every $g\in UH(Hpk(k,r))$, every $n\in Nset(k,r)$, and every $n'\in Nset(k,r)$,

$$
J(n g n')
=
\bigl(\psi(k,r,z,c,n)\psi(k,r,z',c,n')\bigr)\, J(g).
$$

3. For every $g\in UH(Hpk(k,r))$, every $h\in UWset(k,r,z)$, and every $h'\in UWset(k,r,z')$,

$$
J(h g h')
=
\pi(h)\circ J(g)\circ \pi'(h'),
$$

where the composition is composition of continuous linear maps.

---

## D11. `Formalism.QuantumDeterminants.KKeps`

Implicit parameters: universe-polymorphic $W_p,W_q$ with normed complex structures. Explicit parameters: $k,r:\mathbb N$, $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, and $\varepsilon:\mathbb R$. The definition returns the set of functions

$$
J:M_{2r+k+1}\to (W_q\to_L W_p)
$$

such that for every $g\in M_{2r+k+1}$,

$$
J(g)\ne 0 \implies \varepsilon\le Gf(k,r,z,z',g).
$$

---

## D12. `Formalism.QuantumDeterminants.KKGGeps`

This is identical to `KKeps` but with `GGf` in place of `Gf`: it is the set of all functions

$$
J:M_{2r+k+1}\to (W_q\to_L W_p)
$$

such that for every $g$,

$$
J(g)\ne 0 \implies \varepsilon\le GGf(k,r,z,z',g).
$$

The implicit and explicit parameters are the same as in D11.

---

## D13. `Formalism.QuantumDeterminants.cOf`

The parameter $r:\mathbb N$ is implicit, and $x:\mathrm{Fin}(r+1)\to\mathbb C$ is explicit. The definition returns

$$
cOf(x):\mathrm{Fin}(r)\to\mathbb C,
\qquad
cOf(x)(a)=x(\operatorname{castSucc} a),
$$

where $\operatorname{castSucc}:\mathrm{Fin}(r)\to\mathrm{Fin}(r+1)$ is the inclusion with the same numerical value.

---

## D14. `Formalism.QuantumDeterminants.zOf`

The parameter $r:\mathbb N$ is implicit, and $x:\mathrm{Fin}(r+1)\to\mathbb C$ is explicit. The definition returns the last coordinate:

$$
zOf(x)=x(\operatorname{last} r)\in\mathbb C.
$$

---

## D15. `Formalism.QuantumDeterminants.wbPart`

Parameters: $k,r:\mathbb N$ are explicit and $v:\mathrm{Fin}(2r+k+1)\to\mathbb C$ is explicit. The definition returns

$$
wbPart(k,r,v):\mathrm{Fin}(k+1)\to\mathbb C,
\qquad
wbPart(k,r,v)(j)=v(wI(k,r,j)).
$$

---

## D16. `Formalism.QuantumDeterminants.IsSection`

Parameters: $k,r:\mathbb N$ are explicit, $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$ are explicit, and

$$
\mu sec:\mathbb C\to M_{k+1}
$$

is explicit. The definition is the proposition that:

1. For every $i,j:\mathrm{Fin}(k+1)$, the function

$$
\zeta\longmapsto \mu sec(\zeta)_{i,j}
$$

is real $C^\infty$ on the open set

$$
\{\zeta:\mathbb C\mid Tz(k,r,z)Tz(k,r,z')<\operatorname{normSq}(\zeta)\}.
$$

2. For every $\zeta:\mathbb C$ satisfying

$$
Tz(k,r,z)Tz(k,r,z')<\operatorname{normSq}(\zeta),
$$

one has

$$
\mu sec(\zeta)^\ast\, Hb(k)\, \mu sec(\zeta)=Hb(k),
$$

and

$$
\operatorname{herm}\bigl(Hb(k),\,
\mu sec(\zeta)\, wbPart(k,r,z'),\,
wbPart(k,r,z)\bigr)=\zeta.
$$

---

## D17. `Formalism.QuantumDeterminants.BDom`

Parameters: $k,r:\mathbb N$ and $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, all explicit. The definition is the set of vectors $x:\mathrm{Fin}(r+1)\to\mathbb C$ such that

$$
x\in OmX(r+1)
$$

and

$$
Tz(k,r,z)Tz(k,r,z')<\operatorname{normSq}(zOf(x)).
$$

---

## D18. `Formalism.QuantumDeterminants.Btr`

Implicit parameter: $E:\mathrm{Type}^*$, with normed additive commutative group and complex normed-space structures. Explicit parameters: $k,r:\mathbb N$, $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$,

$$
\mu sec:\mathbb C\to M_{k+1},
$$

and

$$
J:M_{2r+k+1}\to E.
$$

The definition returns a function

$$
Btr(k,r,z,z',\mu sec,J):\mathrm{Fin}(r+1)\to\mathbb C\to E.
$$

For $x:\mathrm{Fin}(r+1)\to\mathbb C$, if $x\notin BDom(k,r,z,z')$, its value is $0$. If $x\in BDom(k,r,z,z')$, its value is the complex scalar

$$
\left(
\prod_{a:\mathrm{Fin}(r)}
\|cOf(x)(a)\|^{\,Mdim(k,r,a)-1}
\right)
\left(
\operatorname{normSq}(zOf(x))-Tz(k,r,z)Tz(k,r,z')
\right)^{((k:\mathbb R)-1)/2}
$$

viewed as a complex number, multiplied by

$$
J\bigl(bigCell(k,r,cOf(x),\mu sec(zOf(x)))\bigr).
$$

Here the first exponent is natural-number subtraction, and the second exponent is a real power.

---

## D19. `Formalism.QuantumDeterminants.LocalOn`

Implicit parameters: $m:\mathbb N$ and $E:\mathrm{Type}^*$. Explicit parameters: a set

$$
D\subseteq (\mathrm{Fin}(m)\to\mathbb C)
$$

and an operator

$$
R:((\mathrm{Fin}(m)\to\mathbb C)\to E)\to(\mathrm{Fin}(m)\to\mathbb C)\to E.
$$

The definition is the proposition that for all functions $\varphi,\psi:(\mathrm{Fin}(m)\to\mathbb C)\to E$, if $\varphi(x)=\psi(x)$ for every $x\in D$, then

$$
R(\varphi)(x)=R(\psi)(x)
$$

for every $x\in D$.

---

## D20. `Formalism.QuantumDeterminants.HasRadialPart`

Implicit parameters: universe-polymorphic $W_p,W_q$ with normed complex structures. Explicit parameters, in order:

$$
k,r:\mathbb N,\quad
z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C,\quad
c:\mathbb C,
$$

$$
\pi:M_{2r+k+1}\to(W_p\to_L W_p),
\qquad
\pi':M_{2r+k+1}\to(W_q\to_L W_q),
$$

$$
\mu sec:\mathbb C\to M_{k+1},
$$

$$
K\subseteq \{J:M_{2r+k+1}\to(W_q\to_L W_p)\},
$$

an operator

$$
\Theta:\bigl(M_{2r+k+1}\to(W_q\to_L W_p)\bigr)
\to M_{2r+k+1}\to(W_q\to_L W_p),
$$

and an operator

$$
R:\bigl((\mathrm{Fin}(r+1)\to\mathbb C)\to(W_q\to_L W_p)\bigr)
\to(\mathrm{Fin}(r+1)\to\mathbb C)\to(W_q\to_L W_p).
$$

The definition is the proposition: for every

$$
J\in EqF(k,r,z,z',c,\pi,\pi')\cap K
$$

and every $x\in BDom(k,r,z,z')$,

$$
Btr(k,r,z,z',\mu sec,\Theta(J))(x)
=
R\bigl(Btr(k,r,z,z',\mu sec,J)\bigr)(x).
$$

---

## D21. `Formalism.QuantumDeterminants.BtrLin`

This defines the proposition: for every Type-$0$ type $E$ with normed additive commutative group and complex normed-space structures, every $k,r:\mathbb N$, every $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, every $\mu sec:\mathbb C\to M_{k+1}$, every $J_1,J_2:M_{2r+k+1}\to E$, and every $a:\mathbb C$,

$$
Btr(k,r,z,z',\mu sec,J_1+J_2)
=
Btr(k,r,z,z',\mu sec,J_1)+Btr(k,r,z,z',\mu sec,J_2),
$$

and

$$
Btr(k,r,z,z',\mu sec,a\cdot J_1)
=
a\cdot Btr(k,r,z,z',\mu sec,J_1).
$$

Here addition and scalar multiplication are pointwise.

---

## D22. `Formalism.QuantumDeterminants.EqFSub`

This defines the proposition: for every pair of Type-$0$ types $W_p,W_q$ with normed complex structures, every $k,r:\mathbb N$, every $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, every $c:\mathbb C$, every

$$
\pi:M_{2r+k+1}\to(W_p\to_L W_p),
\qquad
\pi':M_{2r+k+1}\to(W_q\to_L W_q),
$$

and every $\varepsilon:\mathbb R$, the following conjunction holds.

First,

$$
0\in EqF(k,r,z,z',c,\pi,\pi'),
$$

where $0$ is the zero function; $EqF(k,r,z,z',c,\pi,\pi')$ is closed under pointwise addition; and it is closed under complex scalar multiplication.

Second,

$$
0\in KKeps(k,r,z,z',\varepsilon),
$$

with $0$ the zero function; $KKeps(k,r,z,z',\varepsilon)$ is closed under pointwise addition; and it is closed under complex scalar multiplication.

---

## D23. `Formalism.QuantumDeterminants.RadAdd`

This defines the proposition: for every pair of Type-$0$ types $W_p,W_q$ with normed complex structures, and for all parameters

$$
k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta_1,\Theta_2,R_1,R_2
$$

of the same types as in `HasRadialPart`, if

$$
HasRadialPart(k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta_1,R_1)
$$

and

$$
HasRadialPart(k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta_2,R_2),
$$

then

$$
HasRadialPart\bigl(k,r,z,z',c,\pi,\pi',\mu sec,K,
\Theta_1+\Theta_2,\,
R_1+R_2\bigr),
$$

where $(\Theta_1+\Theta_2)(J)=\Theta_1(J)+\Theta_2(J)$ and $(R_1+R_2)(\varphi)=R_1(\varphi)+R_2(\varphi)$, both pointwise.

---

## D24. `Formalism.QuantumDeterminants.RadSmul`

This defines the proposition: for every pair of Type-$0$ types $W_p,W_q$ with normed complex structures, and for all parameters

$$
k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta,R,a
$$

with $a:\mathbb C$ and the other parameters of the same types as in `HasRadialPart`, if

$$
HasRadialPart(k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta,R),
$$

then

$$
HasRadialPart\bigl(k,r,z,z',c,\pi,\pi',\mu sec,K,
a\cdot\Theta,\,
a\cdot R\bigr),
$$

where $(a\cdot\Theta)(J)=a\cdot\Theta(J)$ and $(a\cdot R)(\varphi)=a\cdot R(\varphi)$, pointwise.

---

## D25. `Formalism.QuantumDeterminants.RadComp`

This defines the proposition: for every pair of Type-$0$ types $W_p,W_q$ with normed complex structures, and for all parameters

$$
k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta_1,\Theta_2,R_1,R_2
$$

of the same types as in `HasRadialPart`, if

$$
HasRadialPart(k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta_1,R_1),
$$

$$
HasRadialPart(k,r,z,z',c,\pi,\pi',\mu sec,K,\Theta_2,R_2),
$$

$$
\forall J\in EqF(k,r,z,z',c,\pi,\pi')\cap K,\quad
\Theta_2(J)\in EqF(k,r,z,z',c,\pi,\pi')\cap K,
$$

and

$$
LocalOn(BDom(k,r,z,z'),R_1),
$$

then

$$
HasRadialPart\bigl(k,r,z,z',c,\pi,\pi',\mu sec,K,
\Theta_1\circ\Theta_2,\,
R_1\circ R_2\bigr).
$$

---

## D26. `Formalism.QuantumDeterminants.BtrIsom`

This defines the proposition: for every Type-$0$ type $E$ with normed additive commutative group and complex normed-space structures, every $k,r:\mathbb N$, every $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, every $\mu sec:\mathbb C\to M_{k+1}$, and every $J:M_{2r+k+1}\to E$, if $1\le k$, then

$$
\int^-_{x:\mathrm{Fin}(r+1)\to\mathbb C}
\operatorname{ENNReal.ofReal}\left(
\|Btr(k,r,z,z',\mu sec,J)(x)\|^2
\left(\prod_{a:\mathrm{Fin}(r)}
\operatorname{normSq}(cOf(x)(a))\right)^{-1}
\right)
$$

equals

$$
jNormSq\bigl(k,r,Tz(k,r,z),Tz(k,r,z'),\,
p\mapsto J(bigCell(k,r,p.1,\mu sec(p.2)))\bigr),
$$

where $p:(\mathrm{Fin}(r)\to\mathbb C)\times\mathbb C$. The integral is the Lebesgue integral over $\mathrm{Fin}(r+1)\to\mathbb C$ with respect to the default volume measure.

---

## D27. `Formalism.QuantumDeterminants.SectionExists`

This defines the proposition: for every $k,r:\mathbb N$ and every $z,z':\mathrm{Fin}(2r+k+1)\to\mathbb C$, if

$$
1\le k,\qquad
z\in inWb(k,r),\qquad
z'\in inWb(k,r),\qquad
0<Tz(k,r,z),\qquad
0<Tz(k,r,z'),
$$

then there exists

$$
\mu sec:\mathbb C\to M_{k+1}
$$

such that

$$
IsSection(k,r,z,z',\mu sec).
$$

---

## D28. `Formalism.QuantumDeterminants.Op`

This is an abbreviation with explicit parameters $m:\mathbb N$ and $E:\mathrm{Type}^*$. It defines

$$
Op(m,E)=((\mathrm{Fin}(m)\to\mathbb C)\to E)\to(\mathrm{Fin}(m)\to\mathbb C)\to E.
$$

Thus an element of $Op(m,E)$ is an operator acting on $E$-valued functions on $\mathrm{Fin}(m)\to\mathbb C$, returning an $E$-valued function.

---

## D29. `Formalism.QuantumDeterminants.opMatApply`

Implicit parameters: $m:\mathbb N$, $E:\mathrm{Type}^*$, with $E$ an additive commutative group. Explicit parameters: a $2\times2$ matrix $M$ of operators in $Op(m,E)$, and a pair of functions

$$
\varphi:\mathrm{Fin}(2)\to ((\mathrm{Fin}(m)\to\mathbb C)\to E).
$$

The definition returns

$$
\mathrm{Fin}(2)\to(\mathrm{Fin}(m)\to\mathbb C)\to E,
$$

given at $a\in\mathrm{Fin}(2)$ by

$$
\sum_{b:\mathrm{Fin}(2)} M_{a,b}(\varphi_b),
$$

where the sum is in the additive group of $E$-valued functions.

---

## D30. `Formalism.QuantumDeterminants.opMatMul`

Implicit parameters: $m:\mathbb N$, $E:\mathrm{Type}^*$, with $E$ an additive commutative group. Explicit parameters: two $2\times2$ matrices $M,N$ of operators in $Op(m,E)$. The definition returns the $2\times2$ matrix of operators whose $(a,b)$-entry is the operator

$$
f\longmapsto \sum_{c:\mathrm{Fin}(2)} M_{a,c}\bigl(N_{c,b}(f)\bigr).
$$

The sum is again pointwise in the function space.

---

## D31. `Formalism.QuantumDeterminants.liftOp`

Implicit parameters: $m:\mathbb N$ and $E:\mathrm{Type}^*$. Explicit parameter: an operator $R\in Op(m,E)$. The definition returns an operator in $Op(m+1,E)$. For

$$
\varphi:(\mathrm{Fin}(m+1)\to\mathbb C)\to E,
\qquad
x:\mathrm{Fin}(m+1)\to\mathbb C,
$$

its value is

$$
R\bigl(y\mapsto \varphi(\operatorname{cons}(x(0),y))\bigr)(\operatorname{tail}(x)),
$$

where $\operatorname{cons}(x(0),y)$ prepends the first coordinate $x(0)$ to $y:\mathrm{Fin}(m)\to\mathbb C$, and $\operatorname{tail}(x)$ drops the first coordinate.

---

## D32. `Formalism.QuantumDeterminants.liftMat`

Implicit parameters: $m:\mathbb N$ and $E:\mathrm{Type}^*$. Explicit parameter: a $2\times2$ matrix $M$ of operators in $Op(m,E)$. The definition returns the $2\times2$ matrix of operators in $Op(m+1,E)$ obtained by applying `liftOp` to each entry:

$$
(\mathrm{liftMat}(M))_{a,b}=\mathrm{liftOp}(M_{a,b}).
$$

---

## D33. `Formalism.QuantumDeterminants.Tmat`

Implicit parameters: $m:\mathbb N$ and universe-polymorphic $E:\mathrm{Type}^*$, with normed additive commutative group and complex normed-space structures. Explicit parameters: $l:\mathrm{Fin}(m)$ and $Y:\mathbb C$. The definition returns the $2\times2$ matrix of operators in $Op(m,E)$ with entries:

$$
\begin{pmatrix}
f\mapsto Y f + pOp(l)(f) & f\mapsto -cOp(l)(f)\\[2mm]
ciOp(l) & f\mapsto 0
\end{pmatrix}.
$$

Here $0$ in the lower-right entry is the zero function on $\mathrm{Fin}(m)\to\mathbb C$.

---

## D34. `Formalism.QuantumDeterminants.TmatStar`

Parameters are the same as for `Tmat`: implicit $m:\mathbb N$, implicit universe-polymorphic normed complex $E$, explicit $l:\mathrm{Fin}(m)$, $Y:\mathbb C$. The definition returns the $2\times2$ matrix of operators

$$
\begin{pmatrix}
f\mapsto Y f - pbOp(l)(f) & cbiOp(l)\\[2mm]
f\mapsto -cbOp(l)(f) & f\mapsto 0
\end{pmatrix}.
$$

---

## D35. `Formalism.QuantumDeterminants.TmatV`

Parameters are the same as for `Tmat`: implicit $m:\mathbb N$, implicit universe-polymorphic normed complex $E$, explicit $l:\mathrm{Fin}(m)$, $Y:\mathbb C$. The definition returns the $2\times2$ matrix of operators

$$
\begin{pmatrix}
f\mapsto Y f - pbOp(l)(f) & f\mapsto -cbOp(l)(f)\\[2mm]
cbiOp(l) & f\mapsto 0
\end{pmatrix}.
$$

---

## D36. `Formalism.QuantumDeterminants.qPoly`

The parameter $k:\mathbb N$ is implicit. Explicit parameters: $T,T':\mathbb R$, functions $u,u':\mathrm{Fin}(k)\to\mathbb R$, and $Y:\mathbb C$. The definition returns the complex number

$$
-(T T')\prod_{i:\mathrm{Fin}(k)}
\left(Y+\frac12+u_i\right)
\left(Y+\frac12+u'_i\right),
$$

where $T T'\in\mathbb R$ is regarded as a complex number, $u_i,u'_i$ are regarded as complex numbers, and $1/2$ is the complex number.

---

## D37. `Formalism.QuantumDeterminants.xPoly`

The parameter $j:\mathbb N$ is implicit. Explicit parameters: $\rho:\mathrm{Fin}(j)\to\mathbb R$ and $Y:\mathbb C$. The definition returns

$$
\prod_{l:\mathrm{Fin}(j)}(Y+\rho_l),
$$

with $\rho_l$ regarded as a complex number.

---

## D38. `Formalism.QuantumDeterminants.IsCut`

The parameter $k:\mathbb N$ is implicit. Explicit parameters: $u,u':\mathrm{Fin}(k)\to\mathbb R$ and a set $I\subseteq\mathbb R$. The definition is the proposition that there exist $l:\mathrm{Fin}(k)$ and real numbers $a,b$ such that:

$$
u_l\ne u'_l,
$$

$$
a\le b,
$$

$$
I=[a,b],
$$

$$
\min(-u_l,-u'_l)<a,
$$

$$
b<\max(-u_l,-u'_l),
$$

and for every $i:\mathrm{Fin}(k)$ and every $y\in I$,

$$
2\le |y+u_i|
\quad\text{and}\quad
2\le |y+u'_i|.
$$
