---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/TiedSmooth.lean"
declarations: ["Formalism.L2.Theta.lieAt", "Formalism.L2.Theta.conjAt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "80f25baf4efa3b21032688db58eacc82f2763521c139d88193cfa2f9306725e4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 7, "verified": 2, "wrong": 1}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.L2.Theta`. It opens the namespaces `Formalism.BasicNotions`, `Formalism.BasicNotions.TH`, `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes`, `Formalism.MainNotions.StandardLattice`, `MeasureTheory`, and `Matrix`, and opens the scoped notations `TensorProduct` and `ContDiff`. A local instance `Formalism.BasicNotions.Host.cmStar` is in force, giving the CM star-ring structure on the host number field.

Throughout, $D$ is a `D7` object, taken implicitly. Its host field is written $F=D.\mathrm{host}.F$, its number field is $E=D.\mathrm{host}.E$, and its finite tuple type is $\mathcal T=D.\mathrm{what}_2.\mathrm{Tau}$. Also $\theta$ is an explicit family indexed by $\mathcal T$, each member being a ring homomorphism

$$
\theta_\tau : A_{\inf}(F)\otimes_F E \to \mathbb C,
$$

where $A_{\inf}(F)$ is the infinite adele ring of $F$. Finally $V$ is an explicit object of `HSp D`, the abbreviation for the Hermitian space `HSpace D.host.E`. We write $r=V.\mathrm{rank}$, $G_V=GA(D,V)$, and $M_r(\mathbb C)$ for complex $r\times r$ matrices. The group $G_V$ is the group `HA (AF D.host.F) D.sp.cm.sig V.gram`. The subgroups $GinfC(V)$, $GfC(V)$, and $GQ(V)$ are those from the reference material. The matrix $\Gamma_\tau=gramAt(D,V,\tau)$ is the complex matrix obtained by applying the embedding corresponding to $\tau$ to the Gram matrix of $V$. The notation $X^H$ denotes conjugate transpose. The symbol $1$ denotes the identity of $G_V$. Classical choice is used in D1.

The object `D7` and the space `HSp D` both live in `Type 1`; matrix spaces, $G_V$, sets of matrices, and function spaces such as $G_V\to\mathbb C$ are `Type`-valued.

---

## D1. `Formalism.L2.Theta.atTau`

For implicit $D$, explicit $\theta$, explicit $V$, explicit $\tau:\mathcal T$, and explicit $g:M_r(\mathbb C)$, this defines an element

$$
\mathrm{atTau}(\theta,V,\tau,g)\in G_V.
$$

If there exists $x\in G_V$ satisfying the predicate `IsAtTau θ V τ g x`, then the definition returns such a chosen $x$. Otherwise it returns the identity element $1\in G_V$. Here `IsAtTau` is the reference predicate saying that $x\in GinfC(V)$, that the infinite matrix attached to $x$ at $\tau$ equals $g$, and that the infinite matrices attached to $x$ at all other $\tau'\ne\tau$ equal $1$.

---

## D2. `Formalism.L2.Theta.lieAt`

This definition does not depend on $\theta$. For implicit $D$, explicit $V$, and explicit $\tau:\mathcal T$, it defines a subset

$$
\mathrm{lieAt}(V,\tau)\subseteq M_r(\mathbb C).
$$

It consists exactly of those complex matrices $X$ such that

$$
X^H\Gamma_\tau+\Gamma_\tau X=0,
$$

where $\Gamma_\tau=gramAt(D,V,\tau)$. All operations are matrix addition, multiplication, conjugate transpose, and the zero matrix over $\mathbb C$.

---

## D3. `Formalism.L2.Theta.oneP`

For implicit $D$, explicit $\theta$, explicit $V$, explicit $\tau:\mathcal T$, explicit $X:M_r(\mathbb C)$, and explicit real $t$, this defines an element

$$
\mathrm{oneP}(\theta,V,\tau,X,t)\in G_V.
$$

It is

$$
\mathrm{atTau}\bigl(\theta,V,\tau,\exp(t\cdot X)\bigr),
$$

where $\exp$ is the normed-space exponential on complex matrices and $t\cdot X$ is real scalar multiplication. No hypothesis that $X\in\mathrm{lieAt}(V,\tau)$ is required in the definition.

---

## D4. `Formalism.L2.Theta.Rder`

For implicit $D$, explicit $\theta$, explicit $V$, explicit $\tau:\mathcal T$, explicit $X:M_r(\mathbb C)$, and explicit $\varphi:G_V\to\mathbb C$, this defines a function

$$
\mathrm{Rder}(\theta,V,\tau,X,\varphi):G_V\to\mathbb C.
$$

For $g\in G_V$, its value is the derivative at $0$ of the real-one-variable complex-valued function

$$
t\mapsto \varphi\bigl(g\cdot \mathrm{oneP}(\theta,V,\tau,X,t)\bigr).
$$

Thus it is the directional derivative of $\varphi$ in the direction obtained by multiplying on the right by the one-parameter family $\mathrm{oneP}$.

---

## D5. `Formalism.L2.Theta.conjAt`

This definition does not depend on $\theta$. For implicit $D$, explicit $V$, explicit $\tau:\mathcal T$, and explicit $Z:M_r(\mathbb C)$, it defines a complex matrix

$$
\mathrm{conjAt}(V,\tau,Z)\in M_r(\mathbb C)
$$

by

$$
\mathrm{conjAt}(V,\tau,Z)
=
-\Bigl((\Gamma_\tau)^{-1}\,Z^H\,\Gamma_\tau\Bigr),
$$

where $\Gamma_\tau=gramAt(D,V,\tau)$, $Z^H$ is the conjugate transpose, and $(\Gamma_\tau)^{-1}$ is the matrix inverse. No invertibility hypothesis is included in the definition.

---

## D6. `Formalism.L2.Theta.RderC`

For implicit $D$, explicit $\theta$, explicit $V$, explicit $\tau:\mathcal T$, explicit $Z:M_r(\mathbb C)$, and explicit $\varphi:G_V\to\mathbb C$, this defines a function

$$
\mathrm{RderC}(\theta,V,\tau,Z,\varphi):G_V\to\mathbb C.
$$

For each $g\in G_V$, its value is

$$
\begin{aligned}
&\mathrm{Rder}\Bigl(\theta,V,\tau,\frac12\bigl(Z+\mathrm{conjAt}(V,\tau,Z)\bigr),\varphi\Bigr)(g)\\
&\quad
+
i\cdot
\mathrm{Rder}\Bigl(\theta,V,\tau,\frac{1}{2i}\bigl(Z-\mathrm{conjAt}(V,\tau,Z)\bigr),\varphi\Bigr)(g),
\end{aligned}
$$

where $i=\sqrt{-1}$. The scalar $\frac12$ and $\frac{1}{2i}$ are complex scalars acting on matrices, and the factor $i$ in the second term multiplies the resulting complex-valued function pointwise.

---

## D7. `Formalism.L2.Theta.gelf`

For implicit $D$, explicit $\theta$, explicit $V$, explicit $\tau:\mathcal T$, explicit $k:\mathbb N$, and explicit $\varphi:G_V\to\mathbb C$, this defines a function

$$
\mathrm{gelf}(\theta,V,\tau,k,\varphi):G_V\to\mathbb C.
$$

Let $D_\tau(M)$ denote the operator on functions $f:G_V\to\mathbb C$ given by $f\mapsto \mathrm{Rder}(\theta,V,\tau,M,f)$. For each function

$$
i:\operatorname{Fin}(k+1)\to \operatorname{Fin}(r),
$$

form the list of length $k+1$ whose $a$-th entry, for $a\in\operatorname{Fin}(k+1)$, is

$$
D_\tau\bigl(M_{i(a),\,i(a+1)}\bigr),
$$

where $M_{p,q}$ is the matrix with entry $1$ at $(p,q)$ and $0$ elsewhere, and $a+1$ is computed in $\operatorname{Fin}(k+1)$. Fold this list over function application, starting from $\varphi$; explicitly, for the list $f_0,\dots,f_k$, the fold gives

$$
f_0(f_1(\cdots(f_k(\varphi))\cdots)).
$$

Then $\mathrm{gelf}(\theta,V,\tau,k,\varphi)$ is the pointwise sum, over all such $i$, of these folded functions.

---

## D8. `Formalism.L2.Theta.normInf`

For implicit $D$, explicit $\theta$, explicit $V$, and explicit $g\in G_V$, this defines a real number

$$
\mathrm{normInf}(\theta,V,g)\in\mathbb R.
$$

Let

$$
M_\tau(g)=\operatorname{infMat}\bigl(D.sp.cm.sig,V.gram,\theta_\tau,g\bigr)
$$

be the complex matrix obtained by applying $\theta_\tau$ to the infinite matrix of $g$. Then

$$
\mathrm{normInf}(\theta,V,g)
=
\sum_{\tau\in\mathcal T}
\sum_{i,j\in\operatorname{Fin}(r)}
\left(
\left|M_\tau(g)_{i,j}\right|
+
\left|M_\tau(g^{-1})_{i,j}\right|
\right),
$$

where $g^{-1}$ is the group inverse in $G_V$ and the absolute value is the complex modulus.

---

## D9. `Formalism.L2.Theta.IsAutFunSm`

For implicit $D$, explicit $\theta$, explicit $V$, and explicit $\varphi:G_V\to\mathbb C$, this is a proposition-valued structure extending

$$
\mathrm{IsAutFun}(V,\varphi).
$$

Thus its first field is the parent field `toIsAutFun`, a proof of `IsAutFun V φ`. In the reference, `IsAutFun V φ` means: left-invariance under $GQ(V)$, the existence of an open subgroup $U\le G_V$ such that elements of $U\cap GfC(V)$ act trivially on the right, and continuity of $\varphi$. The additional fields, in order, are:

1. `smooth`. For every natural $k$, every choice
   

$$
\tau_s:\operatorname{Fin}(k)\to\mathcal T,
   \qquad
   X_s:\operatorname{Fin}(k)\to M_r(\mathbb C)
$$

   with $X_s(i)\in\mathrm{lieAt}(V,\tau_s(i))$ for all $i$, and every $g\in G_V$, the function
   

$$
t:\operatorname{Fin}(k)\to\mathbb R
   \longmapsto
   \varphi\left(
     g\cdot \prod_{i\in\operatorname{Fin}(k)}
       \mathrm{oneP}\bigl(\theta,V,\tau_s(i),X_s(i),t_i\bigr)
   \right)
$$

   is infinitely differentiable over $\mathbb R$ (with values in $\mathbb C$). The product is in the group $G_V$.

2. `zfin`. There exists a complex submodule
   

$$
W\subseteq (G_V\to\mathbb C)
$$

   such that $W$ is finite-dimensional over $\mathbb C$, $\varphi\in W$, and for every $\tau\in\mathcal T$, every $k:\mathbb N$, and every $f\in W$, the function
   

$$
\mathrm{gelf}(\theta,V,\tau,k,f)
$$

   again belongs to $W$.

3. `growth`. There exists $N:\mathbb N$ such that for every finite list $l$ of pairs
   

$$
(\tau,X)\in \mathcal T\times M_r(\mathbb C)
$$

   whose second component lies in $\mathrm{lieAt}(V,\tau)$ for every pair in the list, and for every $x\in G_V$, there exists a real constant $C$ such that for every $g\in GinfC(V)$,
   

$$
\left\|
   \left(\text{the iterated Rder along }l\text{ applied to }\varphi\right)(x\cdot g)
   \right\|
   \le
   C\cdot \mathrm{normInf}(\theta,V,g)^N.
$$

   The iterated Rder is obtained by folding the list from the right, applying $\mathrm{Rder}(\theta,V,\tau,X,\cdot)$ for each pair $(\tau,X)$ to the accumulator. The norm is the complex modulus.

---

## D10. `Formalism.L2.Theta.ThetaSmoothnessCondition`

For implicit $D$, implicit $X:\mathrm{ThetaX}(D)$, and explicit $T:\mathrm{ThetaTied}(D,X)$, this defines a proposition. It has no explicit outer $\theta$ or $V$ parameter; both are bound inside the definition.

Using the reference operation `AllSome`, which for predicates $P,Q$ means

$$
(\exists a,\ P(a))\land \forall a,\ P(a)\to Q(a),
$$

the proposition says the following. There exists a family

$$
\theta:\mathcal T\to
\bigl(A_{\inf}(F)\otimes_F E\to\mathbb C\bigr)
$$

satisfying `IsInfFam` (i.e. each $\theta_\tau$ is an infinite-place embedding compatible with $\tau$), and for every such family $\theta$ satisfying `IsInfFam`, for every $V:\mathrm{HSp}(D)$ satisfying `V.SigOK`, one has

$$
\operatorname{range}(T.ev_V)
=
\{\varphi:G_V\to\mathbb C \mid \mathrm{IsAutFunSm}(\theta,V,\varphi)\}.
$$

Here $T.ev_V$ is the evaluation linear map from $X.AF(V)$ to functions on $G_V$, as specified in the structure `ThetaTied`. Thus the range of evaluation is exactly the set of smooth automorphic functions for the infinite-place family $\theta$.
