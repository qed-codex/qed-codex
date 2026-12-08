---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/Lemmas.lean"
declarations: ["Formalism.L2.Theta.Rder_const", "Formalism.L2.Theta.RderC_const", "Formalism.L2.Theta.foldr_const", "Formalism.L2.Theta.gelf_const", "Formalism.L2.Theta.foldrRder_const", "Formalism.L2.Theta.isAutFunSm_const", "Formalism.L2.Theta.ThetaTied.exists_const", "Formalism.L2.Theta.ThetaTied.nontrivial", "Formalism.L2.Theta.VolTieG.volTie"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "56bdfaf3446bd44d53d3f3b334e7688edf0e65960a501481c4a3abe93697fa21", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.L2.Theta`. It opens the namespaces `Formalism.BasicNotions`, `Formalism.BasicNotions.TH`, `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes`, `Formalism.MainNotions.StandardLattice`, and `MeasureTheory`, and it opens scoped tensor-product notation. The tensor product below is over `D.host.F`.

Throughout, there is an implicit parameter `D : Formalism.BasicNotions.D7`. The type `D7` lies in `Type 1`. The module uses the local star-ring instance on `D.host.E` given by `D.host.cmStar`, so that spaces over `D.host.E` make sense. The abbreviation `HSp D` denotes the `HSpace` over `D.host.E`; it lies in `Type 1`. The group `GA D V` is the adelic matrix group associated to `V` and is a `Type`. For a `ThetaX D`, the type `X.AF V` is also a `Type`.

For the first block of declarations, fix an explicit parameter

$$
\theta : D.\mathrm{what}_2.\mathrm{Tau} \to
\bigl(A_\infty(D.\mathrm{host}.F)\otimes_{D.\mathrm{host}.F}D.\mathrm{host}.E \to^+ \mathbb C\bigr),
$$

a family of ring homomorphisms to $\mathbb C$, and an explicit $V : HSp D$. Here $A_\infty(F)$ is the infinite adele ring. When the domain is clear, write $\mathrm{const}_c$ for the constant complex-valued function $x\mapsto c$.

All nine declarations below are theorems. No new definitions, structures, or instances are introduced in this module.

---

## D1. `Formalism.L2.Theta.Rder_const`

Let $D$, $\theta$, $V$, $\tau : D.\mathrm{what}_2.\mathrm{Tau}$, a complex matrix $Z$ of size $\operatorname{Fin}(V.\mathrm{rank})\times \operatorname{Fin}(V.\mathrm{rank})$, and $c:\mathbb C$ be given. Then

$$
\mathrm{Rder}\,\theta\,V\,\tau\,Z\,(\mathrm{const}_c)
=
\mathrm{const}_0 .
$$

The parameters are, in order: the implicit $D$; the explicit $\theta$; the explicit $V$; the explicit $\tau$; the explicit $Z$; the explicit $c$.

Proof: apply function extensionality. For each $g : GA D V$, the defining formula for `Rder` reduces the left side to the derivative at $0$ of a constant real function of $t$. Hence it is zero.

---

## D2. `Formalism.L2.Theta.RderC_const`

With the same $D,\theta,V,\tau,Z,c$, one has

$$
\mathrm{RderC}\,\theta\,V\,\tau\,Z\,(\mathrm{const}_c)
=
\mathrm{const}_0 .
$$

The parameters are again the implicit $D$, then explicit $\theta,V,\tau,Z,c$.

Proof: apply function extensionality and unfold `RderC`. Its definition is a sum of two terms, each of the form $\mathrm{Rder}\,\theta\,V\,\tau\,A$ applied to the constant function, with suitable matrices $A$ and scalar coefficients. By D1, each such derivative is the zero function. Simplifying gives the zero constant function.

---

## D3. `Formalism.L2.Theta.foldr_const`

Let $V : HSp D$ be explicit. Although this theorem is stated in the same section as $\theta$, its type does not mention $\theta$, so $\theta$ is not an argument of the elaborated declaration.

Let

$$
l : \mathrm{List}\bigl((GA D V \to \mathbb C)\to (GA D V \to \mathbb C)\bigr)
$$

be a list of endomorphisms of the complex-valued function space on $GA D V$. Assume

$$
\forall f\in l,\ \forall c:\mathbb C,\ \exists c':\mathbb C,\quad
f(\mathrm{const}_c)=\mathrm{const}_{c'}.
$$

Then for every $c:\mathbb C$ there exists $c':\mathbb C$ such that

$$
l.\mathrm{foldr}\,(\lambda f\,a.\, f(a))\,(\mathrm{const}_c)
=
\mathrm{const}_{c'}.
$$

The parameters are: implicit $D$; explicit $V$; explicit $l$; explicit hypothesis $hl$; explicit $c$.

Proof: induct on the list $l$. For the empty list, take $c'=c$. For a cons with head $f$ and tail $l$, apply the induction hypothesis to the tail to obtain $c_1$ with the tail fold equal to $\mathrm{const}_{c_1}$. Then apply the hypothesis to $f$ and $c_1$ to obtain $c_2$ with $f(\mathrm{const}_{c_1})=\mathrm{const}_{c_2}$. The fold-cons computation gives the desired constant.

---

## D4. `Formalism.L2.Theta.gelf_const`

Let $D,\theta,V$, $\tau : D.\mathrm{what}_2.\mathrm{Tau}$, $k:\mathbb N$, and $c:\mathbb C$. Then there exists $c':\mathbb C$ such that

$$
\mathrm{gelf}\,\theta\,V\,\tau\,k\,(\mathrm{const}_c)
=
\mathrm{const}_{c'}.
$$

The parameters are: implicit $D$; explicit $\theta$; explicit $V$; explicit $\tau$; explicit $k$; explicit $c$.

Proof: unfold `gelf`. It is a finite sum over all functions

$$
\operatorname{Fin}(k+1)\to \operatorname{Fin}(V.\mathrm{rank})
$$

of iterated applications of `RderC`, with matrix units determined by the chosen function. Use finite-sum induction to show that the summands remain constant functions. The zero summand is constant. If two summands are constant, their sum is constant. For a fixed index function, the corresponding list of `RderC` operators satisfies the hypothesis of D3: every `RderC` operator sends a constant function to a constant function, indeed by D2 it sends it to the zero constant function. Thus D3 shows that the iterated application is a constant function. Summing gives a constant function.

---

## D5. `Formalism.L2.Theta.foldrRder_const`

Let $D,\theta,V$. Let

$$
l : \mathrm{List}\bigl(D.\mathrm{what}_2.\mathrm{Tau}\times
  \mathrm{Matrix}(\operatorname{Fin}(V.\mathrm{rank}),\operatorname{Fin}(V.\mathrm{rank}),\mathbb C)\bigr)
$$

and $c:\mathbb C$. Then there exists $c':\mathbb C$ such that

$$
l.\mathrm{foldr}\,\bigl(\lambda p\,f.\ \mathrm{Rder}\,\theta\,V\,p.1\,p.2\,f\bigr)\,(\mathrm{const}_c)
=
\mathrm{const}_{c'}.
$$

The parameters are: implicit $D$; explicit $\theta$; explicit $V$; explicit $l$; explicit $c$.

Proof: induct on the list $l$. For the empty list, take $c'=c$. For a cons with head $p$ and tail $l$, the induction hypothesis gives $c_1$ such that the tail fold applied to $\mathrm{const}_c$ is $\mathrm{const}_{c_1}$. Then D1 shows that applying $\mathrm{Rder}\,\theta\,V\,p.1\,p.2$ to $\mathrm{const}_{c_1}$ gives $\mathrm{const}_0$. Hence take $c'=0$.

---

## D6. `Formalism.L2.Theta.isAutFunSm_const`

Let $D,\theta,V,c:\mathbb C$. Then the constant function $\mathrm{const}_c$ on $GA D V$ satisfies the proposition

$$
\mathrm{IsAutFunSm}\,\theta\,V\,(\mathrm{const}_c).
$$

The parameters are: implicit $D$; explicit $\theta$; explicit $V$; explicit $c$.

Recall that `IsAutFunSm θ V φ` extends `IsAutFun V φ`. Its fields mean:

- `left`: for every $\gamma\in GQ\,V$ and every $g$, $\varphi(\gamma g)=\varphi(g)$.
- `level`: there exists an open subgroup $U\le GA D V$ such that for every $k\in U$ with $k\in GfC\,V$, and every $g$, $\varphi(gk)=\varphi(g)$.
- `cont`: $\varphi$ is continuous.
- `smooth`: for every $k:\mathbb N$, every $k$-tuple of elements $\tau_i\in D.\mathrm{what}_2.\mathrm{Tau}$, and every $k$-tuple of complex matrices $X_i$ such that $X_i\in \mathrm{lieAt}\,V\,\tau_i$, for every $g$ the function
  

$$
t\mapsto \varphi\Bigl(g\prod_i \mathrm{oneP}\,\theta\,V\,\tau_i\,X_i\,t_i\Bigr)
$$

  is $C^\infty$.
- `zfin`: there exists a finite-dimensional complex submodule $W$ of the function space $GA D V\to\mathbb C$ such that $\varphi\in W$ and $W$ is stable under every `gelf θ V τ k`.
- `growth`: there exists $N:\mathbb N$ such that for every list $l$ of pairs $(\tau,X)$ with $X\in \mathrm{lieAt}\,V\,\tau$, for every $x:GA D V$, there exists $C:\mathbb R$ such that for every $g\in GinfC\,V$,
  

$$
\bigl\|(l.\mathrm{foldr}\,(\lambda p\,f.\,\mathrm{Rder}\,\theta\,V\,p.1\,p.2\,f)\,\varphi)(xg)\bigr\|
  \le C\cdot \|\mathrm{normInf}\,\theta\,V\,g\|^N.
$$

Proof: for the constant function, the `left`, `level`, and `cont` fields are immediate; take the top open subgroup for `level`, and continuity is that of a constant function. The `smooth` field holds because the composed function is constant and therefore $C^\infty$.

For `zfin`, take $W$ to be the complex span of the constant function $1$. This is finite-dimensional. The constant function $c$ is $c$ times the constant function $1$, so it lies in $W$. If $f\in W$, then $f=\mathrm{const}_a$ for some $a$. By D4, $\mathrm{gelf}\,\theta\,V\,\tau\,k\,f$ is again a constant function, hence lies in $W$.

For `growth`, take $N=0$. Given any list $l$ and any $x$, D5 gives $c'$ such that the iterated derivative of $\mathrm{const}_c$ along $l$ is $\mathrm{const}_{c'}$. Take $C=\|c'\|$. For every $g\in GinfC\,V$, the left side has norm $\|c'\|$, while the right side is $C\cdot \|\mathrm{normInf}\,\theta\,V\,g\|^0=C$. Thus the inequality holds.

---

## D7. `Formalism.L2.Theta.ThetaTied.exists_const`

Let $D$ be implicit and let $X:\mathrm{ThetaX}\,D$ be implicit. Let

$$
T:\mathrm{ThetaTied}\,D\,X,
\quad
sm:\mathrm{ThetaSmoothnessCondition}\,T,
\quad
V:HSp D,
\quad
h_1:V.\mathrm{SigOK},
\quad
c:\mathbb C.
$$

Then there exists $F:X.AF\,V$ such that

$$
T.\mathrm{ev}\,V\,F = \mathrm{const}_c.
$$

The explicit parameters are, in order: $T$, $sm$, $V$, $h_1$, $c$. The parameters $D$ and $X$ are implicit.

Proof: unfold the hypothesis $sm$. It provides an infinite family $\theta$ satisfying `IsInfFam`, and for every $V$ with $V.\mathrm{SigOK}$ it gives

$$
\operatorname{range}(T.\mathrm{ev}\,V)
=
\{\varphi \mid \mathrm{IsAutFunSm}\,\theta\,V\,\varphi\}.
$$

By D6, the constant function $\mathrm{const}_c$ is in the right-hand set. Hence it lies in the range of $T.\mathrm{ev}\,V$, so there exists $F:X.AF\,V$ with the required equality.

---

## D8. `Formalism.L2.Theta.ThetaTied.nontrivial`

Let $D$ be implicit, $X:\mathrm{ThetaX}\,D$ implicit, and let

$$
T:\mathrm{ThetaTied}\,D\,X,
\quad
sm:\mathrm{ThetaSmoothnessCondition}\,T,
\quad
V:HSp D,
\quad
h_1:V.\mathrm{SigOK}.
$$

Then

$$
\mathrm{Nontrivial}\,(X.AF\,V).
$$

The explicit parameters are $T,sm,V,h_1$.

Proof: apply D7 twice, once with $c=1$ and once with $c=0$. Obtain $F_1$ with $T.\mathrm{ev}\,V\,F_1=\mathrm{const}_1$ and $F_0$ with $T.\mathrm{ev}\,V\,F_0=\mathrm{const}_0$. If $F_1=F_0$, then applying $T.\mathrm{ev}\,V$ to both sides and evaluating at the identity element of $GA D V$ gives $1=0$, a contradiction. Thus $F_1\ne F_0$, so $X.AF\,V$ has at least two elements.

---

## D9. `Formalism.L2.Theta.VolTieG.volTie`

Let $D$ be implicit and let $h:\mathrm{VolTieG}\,D$. Then

$$
\mathrm{Formalism.MainNotions.StandardLattice.VolTie}\,D.
$$

The only explicit parameter is $h$.

Here `VolTieG D` is the statement that for every $W:HSp D$ with $W.\mathrm{SigOK}$, there exists a Haar measure $\mu$ on $GA D W$ satisfying `IsVolMeasG` for the signature functions

$$
\rho\mapsto (W.\mathrm{sig}\,(\mathrm{tauE}\,D\,\rho)).1,
\qquad
\rho\mapsto (W.\mathrm{sig}\,(\mathrm{tauE}\,D\,\rho)).2,
$$

and for every fundamental domain $\mathcal F$ for $GQ\,W$, the measure of $\mathcal F$ is $\mathrm{ENNReal.ofReal}(D.\mathrm{vol}\,W)$, with the nested `AllSome` quantifiers exactly as in the definition of `VolTieG`.

The standard `VolTie D` is the analogous statement for every $W:HSpace(D.\mathrm{host}.E)$ and every pair $P,Q:\mathbb N$: if $W.\mathrm{SigOK}$ and $W.\mathrm{sig}\,\tau=(P,Q)$ for all $\tau$, then there exists a measure satisfying `IsVolMeas D W P Q`, and every fundamental domain for

$$
HFinIn(AF(D.\mathrm{host}.F),\,D.sp.cm.sig,\,W.gram)
$$

has measure $\mathrm{ENNReal.ofReal}(D.\mathrm{vol}\,W)$.

Proof: unfold `VolTieG` and `VolTie`. Let $W$, $P$, $Q$, $h_W:W.\mathrm{SigOK}$, and $h_{sig}:\forall \tau,\ W.\mathrm{sig}\,\tau=(P,Q)$ be given. Apply the hypothesis $h$ to $W$ and $h_W$. The two signature functions appearing in `VolTieG` are then pointwise equal to the constant functions $P$ and $Q$, respectively, by $h_{sig}$. Rewriting with these two equalities turns the conclusion of `VolTieG` into the required `AllSome` statement for the constant signature $(P,Q)$. The remaining objects match definitionally: `IsVolMeasG` specialized to constant $P,Q$ is `IsVolMeas D W P Q`, and `GQ W` is by definition the subgroup `HFinIn(AF(D.\mathrm{host}.F), D.sp.cm.sig, W.gram)`. Hence the result follows exactly.
