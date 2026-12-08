---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/IsAutFunDef.lean"
declarations: ["Formalism.L2.Theta.GA", "Formalism.L2.Theta.incA", "Formalism.L2.Theta.matHom", "Formalism.L2.Theta.infHom", "Formalism.L2.Theta.finHom", "Formalism.L2.Theta.GfC", "Formalism.L2.Theta.GinfC", "Formalism.L2.Theta.GQ", "Formalism.L2.Theta.IsInfFam", "Formalism.L2.Theta.IsAtTau", "Formalism.L2.Theta.rTr", "Formalism.L2.Theta.IsIsoFrame", "Formalism.L2.Theta.frameMat"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3639349f1cf7ca2644bdf0b53734224e71aac42e1ae5f25c2394d3d012c2f801", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 7, "verified": 13, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.L2.Theta`. It is a `noncomputable` section. It opens the namespaces `Formalism.BasicNotions`, `Formalism.BasicNotions.TH`, `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes`, `Formalism.MainNotions.StandardLattice`, `MeasureTheory`, `IsDedekindDomain`, and `NumberField`, and activates scoped tensor-product notation.

Throughout, let `D` be a datum of type `Formalism.BasicNotions.D7`. In D1–D2 this parameter is explicit; from D3 onward it is implicit. The local instance `Formalism.BasicNotions.Host.cmStar` is installed, giving the CM star structure on the number field `D.host.E`.

Write
- $F = D.host.F$, $E = D.host.E$;
- $\sigma = D.sp.cm.sig : E \to_{\mathrm{alg},F} E$, also regarded as a ring hom $E \to E$;
- $A_f = AF(F)$, $A_\infty = Ainf(F)$, $A_{\mathrm{fin}} = Af(F)$;
- $T_f = A_f \otimes_F E$, $T_\infty = A_\infty \otimes_F E$, $T_{\mathrm{fin}} = A_{\mathrm{fin}} \otimes_F E$;
- $\operatorname{incA} = inclR(F, A_f) : E \to T_f$, the right tensor inclusion $x \mapsto 1 \otimes x$.

For $V : HSp(D)$, where $HSp(D)$ abbreviates $HSpace(E)$, we use the fields $V.V$, $V.rank$, $V.frame$, $V.gram$, etc. The type `GA D V` defined below is the type underlying the subgroup `HA (AF F) σ V.gram`; equivalently it is the underlying type of `HR (AF F) σ V.gram`.

All declarations below are noncomputable. The abbreviation `GA` is explicitly a type in `Type`; the structures `IsAutFun` and `IsAutFunDef` are `Prop`-valued. The other declarations have the types indicated below.

---

## D1. `Formalism.L2.Theta.GA`

For an explicit parameter $D : D7$ and an explicit $V : HSp(D)$, this abbreviation defines a type

$$
\operatorname{GA}(D,V) : \mathrm{Type}
  = \operatorname{HA}\bigl(A_f,\sigma,V.gram\bigr).
$$

Here the omitted base field is $F=D.host.F$, the field is $E=D.host.E$, and $\sigma=D.sp.cm.sig$. Thus `GA D V` is definitionally the type of the subgroup `HA (AF F) σ V.gram`; it is an abbreviation, not a new structure.

---

## D2. `Formalism.L2.Theta.incA`

For an explicit parameter $D : D7$, this abbreviation defines a ring hom

$$
\operatorname{incA} : E \to A_f \otimes_F E
$$

by

$$
\operatorname{incA} = inclR(F,A_f).
$$

Thus $\operatorname{incA}(x)=1\otimes x$ in $A_f\otimes_F E$. It does not depend on any `V`.

---

## D3. `Formalism.L2.Theta.matHom`

Parameters: $D$ implicit, $V : HSp(D)$ explicit.

This defines a monoid homomorphism

$$
\operatorname{matHom}(V) :
    GA(D,V) \to \operatorname{GL}\bigl(\operatorname{Fin} V.rank,\; T_f\bigr),
$$

where $T_f=A_f\otimes_F E$. It is the subtype inclusion map from the subgroup `HR (AF F) σ V.gram` to the general linear group: an element of `GA D V` is sent to its underlying invertible matrix.

---

## D4. `Formalism.L2.Theta.infHom`

Parameters: $D$ implicit, $V : HSp(D)$ explicit.

This defines a monoid homomorphism

$$
\operatorname{infHom}(V) :
    GA(D,V) \to \operatorname{GL}\bigl(\operatorname{Fin} V.rank,\; T_\infty\bigr),
$$

where $T_\infty=A_\infty\otimes_F E$. It is obtained by composing `matHom V` with base change along

$$
A_f \xrightarrow{fstA(F)} A_\infty
$$

tensored with the identity on $E$. Thus it sends an adelic matrix to its infinite-component matrix.

---

## D5. `Formalism.L2.Theta.finHom`

Parameters: $D$ implicit, $V : HSp(D)$ explicit.

This defines a monoid homomorphism

$$
\operatorname{finHom}(V) :
    GA(D,V) \to \operatorname{GL}\bigl(\operatorname{Fin} V.rank,\; T_{\mathrm{fin}}\bigr),
$$

where $T_{\mathrm{fin}}=A_{\mathrm{fin}}\otimes_F E$. It is obtained by composing `matHom V` with base change along

$$
A_f \xrightarrow{sndA(F)} A_{\mathrm{fin}}
$$

tensored with the identity on $E$. Thus it sends an adelic matrix to its finite-component matrix.

---

## D6. `Formalism.L2.Theta.GfC`

Parameters: $D$ implicit, $V : HSp(D)$ explicit.

This defines the subgroup

$$
\operatorname{GfC}(V) \le GA(D,V)
$$

as the kernel of `infHom V`. Thus $g\in \operatorname{GfC}(V)$ exactly when the infinite component of $g$ is the identity.

---

## D7. `Formalism.L2.Theta.GinfC`

Parameters: $D$ implicit, $V : HSp(D)$ explicit.

This defines the subgroup

$$
\operatorname{GinfC}(V) \le GA(D,V)
$$

as the kernel of `finHom V`. Thus $g\in \operatorname{GinfC}(V)$ exactly when the finite component of $g$ is the identity.

---

## D8. `Formalism.L2.Theta.GQ`

Parameters: $D$ implicit, $V : HSp(D)$ explicit.

This defines the subgroup

$$
\operatorname{GQ}(V) \le GA(D,V)
$$

by

$$
\operatorname{GQ}(V) = \operatorname{HFinIn}(A_f,\sigma,V.gram).
$$

Here `HFinIn` is regarded as a subgroup of `HR (AF F) σ V.gram`, and hence, by definitional equality, as a subgroup of `GA D V`.

---

## D9. `Formalism.L2.Theta.IsInfFam`

Parameters: $D$ implicit; an explicit family

$$
\theta : D.what_2.Tau \to (T_\infty \to^+ \mathbb{C}),
$$

where each value is a ring hom $A_\infty\otimes_F E \to \mathbb{C}$.

This defines the proposition

$$
\operatorname{IsInfFam}(D,\theta)
  \quad:\Longleftrightarrow\quad
  \forall \rho : D.what_2.Tau,\;
  \operatorname{IsInfEmb}\bigl(\operatorname{tauE}(D,\rho),\theta(\rho)\bigr).
$$

Here `tauE D ρ` is the embedding $E\to\mathbb{C}$ determined by $\rho$, and `IsInfEmb` is the reference predicate requiring compatibility on $E$ and continuity on the infinite adelic factor.

---

## D10. `Formalism.L2.Theta.IsAtTau`

Parameters: $D$ implicit; explicit $\theta$, $V : HSp(D)$, $\tau : D.what_2.Tau$, $g : \operatorname{Matrix}(\operatorname{Fin} V.rank,\operatorname{Fin} V.rank,\mathbb{C})$, and $h : GA(D,V)$.

This defines the proposition

$$
\operatorname{IsAtTau}(D,\theta,V,\tau,g,h)
$$

as the conjunction of three conditions:
1. $h \in \operatorname{GinfC}(V)$;
2. $\operatorname{infMat}(\sigma,V.gram,\theta(\tau),h)=g$;
3. for every $\tau' : D.what_2.Tau$, if $\tau'\ne\tau$, then
   

$$
\operatorname{infMat}(\sigma,V.gram,\theta(\tau'),h)=1,
$$

   where $1$ is the identity matrix of size $\operatorname{Fin} V.rank$ over $\mathbb{C}$.

Here `infMat` is the reference function taking the infinite component matrix and applying the complex character $\theta(\tau')$.

---

## D11. `Formalism.L2.Theta.IsAutFun`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, and $\varphi : GA(D,V)\to\mathbb{C}$ explicit.

This is a `Prop`-valued structure with three fields, in order:

1. `left`: for every $\gamma\in \operatorname{GQ}(V)$ and every $g : GA(D,V)$,
   

$$
\varphi(\gamma g)=\varphi(g).
$$

2. `level`: there exists a subgroup $U\le GA(D,V)$ such that $U$ is open as a subset of $GA(D,V)$, and for every $k\in U$, if $k\in \operatorname{GfC}(V)$, then for every $g : GA(D,V)$,
   

$$
\varphi(gk)=\varphi(g).
$$

3. `cont`: $\varphi$ is continuous.

---

## D12. `Formalism.L2.Theta.rTr`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, $k : GA(D,V)$ explicit, and $\varphi : GA(D,V)\to\mathbb{C}$ explicit.

This defines the right translate

$$
\operatorname{rTr}(V,k,\varphi) : GA(D,V)\to\mathbb{C},
  \qquad
  g \mapsto \varphi(gk).
$$

---

## D13. `Formalism.L2.Theta.IsAutFunDef`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, and $\varphi : GA(D,V)\to\mathbb{C}$ explicit.

This is a `Prop`-valued structure extending `IsAutFun V φ`. It therefore has the three inherited fields `left`, `level`, and `cont`, and one additional field:

- `kfin`: the complex vector space
  

$$
\operatorname{span}_{\mathbb{C}}
    \left\{
      \psi : GA(D,V)\to\mathbb{C}
      \;\middle|\;
      \exists k\in \operatorname{GinfC}(V),\;
      \psi = \operatorname{rTr}(V,k,\varphi)
    \right\}
$$

  is finite-dimensional over $\mathbb{C}$.

Thus `IsAutFunDef V φ` asserts that $\varphi$ is an automorphic function in the previous sense and that the span of its right translates by elements of `GinfC V` is finite-dimensional.

---

## D14. `Formalism.L2.Theta.IsIsoFrame`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, $r : \mathbb{N}$ implicit, and

$$
C : \operatorname{Matrix}(\operatorname{Fin} V.rank,\operatorname{Fin} r,E)
$$

explicit.

This defines the proposition

$$
\operatorname{IsIsoFrame}(V,C)
$$

as the conjunction:
1. $0<r$;
2. the family of vectors given by the columns of $C$ (equivalently the rows of $C^{\mathsf T}$) is linearly independent over $E$, i.e.
   

$$
\operatorname{LinearIndependent}_E(C^{\mathsf T});
$$

3. the matrix identity
   

$$
\operatorname{cT}(\sigma,C)\cdot V.gram\cdot C = 0,
$$

   where $\operatorname{cT}(\sigma,C)$ is the transpose of $C$ after applying $\sigma$ entrywise. This is the zero matrix of size $\operatorname{Fin} r \times \operatorname{Fin} r$ over $E$.

---

## D15. `Formalism.L2.Theta.NI`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, $r : \mathbb{N}$ implicit, and

$$
C : \operatorname{Matrix}(\operatorname{Fin} V.rank,\operatorname{Fin} r,E)
$$

explicit.

This defines a subgroup

$$
\operatorname{NI}(V,C) \le GA(D,V)
$$

as the subgroup generated by all elements $g : GA(D,V)$ satisfying the following three conditions. Let

$$
m(g)=(\operatorname{matHom}(V,g))_{1}-1
$$

be the matrix over $T_f=A_f\otimes_F E$ obtained by subtracting the identity matrix from the underlying matrix of $g$. Let

$$
C_A = C.\mathrm{map}(\operatorname{incA}) :
    \operatorname{Matrix}(\operatorname{Fin} V.rank,\operatorname{Fin} r,T_f),
$$

and let

$$
B = \operatorname{cT}(\sigma,C)\cdot V.gram :
    \operatorname{Matrix}(\operatorname{Fin} r,\operatorname{Fin} V.rank,E),
$$

with

$$
B_A = B.\mathrm{map}(\operatorname{incA}) :
    \operatorname{Matrix}(\operatorname{Fin} r,\operatorname{Fin} V.rank,T_f).
$$

Then $g$ belongs to the generating set when:

1. $m(g)\, C_A = 0$;
2. $B_A\, m(g) = 0$;
3. for every $x : \operatorname{Fin} V.rank \to E$ satisfying
   

$$
B.\mathrm{mulVec}(x)=0,
$$

   there exists $a : \operatorname{Fin} r \to T_f$ such that
   

$$
m(g).\mathrm{mulVec}\bigl(i\mapsto \operatorname{incA}(x_i)\bigr)
     =
     C_A.\mathrm{mulVec}(a).
$$

Finally, `NI V C` is the subgroup closure of this set of elements in $GA(D,V)$.

---

## D16. `Formalism.L2.Theta.NIQ`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, $r : \mathbb{N}$ implicit, and

$$
C : \operatorname{Matrix}(\operatorname{Fin} V.rank,\operatorname{Fin} r,E)
$$

explicit.

This defines the subgroup

$$
\operatorname{NIQ}(V,C) \le \operatorname{NI}(V,C)
$$

as

$$
\operatorname{NIQ}(V,C)
  =
  \operatorname{GQ}(V).\mathrm{subgroupOf}(\operatorname{NI}(V,C)).
$$

Thus it is the subgroup of `NI V C` consisting of those elements that lie in `GQ V`.

---

## D17. `Formalism.L2.Theta.IsCuspFun`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, and $\varphi : GA(D,V)\to\mathbb{C}$ explicit.

This defines the proposition that $\varphi$ is cuspidal. It states: for every $r:\mathbb{N}$ and every matrix

$$
C : \operatorname{Matrix}(\operatorname{Fin} V.rank,\operatorname{Fin} r,E),
$$

if `IsIsoFrame V C` holds, then for every measure $\mu$ on $\operatorname{NI}(V,C)$ and every set

$$
\mathcal F \subseteq \operatorname{NI}(V,C),
$$

if $\mu$ is a Haar measure and $\mathcal F$ is a fundamental domain for `NIQ V C` with respect to $\mu$, then for every $g : GA(D,V)$,

$$
\int_{n\in\mathcal F} \varphi(n g)\,d\mu(n)=0,
$$

where $n\in \operatorname{NI}(V,C)$ is coerced to $GA(D,V)$.

---

## D18. `Formalism.L2.Theta.KsphC`

Parameters: $D$ implicit, $V : HSp(D)$ explicit, and

$$
S : \operatorname{Finset}(\operatorname{HeightOneSpectrum}(\mathcal O_F))
$$

explicit.

This defines a subset

$$
\operatorname{KsphC}(V,S) \subseteq GA(D,V)
$$

consisting of all $h$ such that:

1. $h\in \operatorname{GfC}(V)$;
2. for every vector $y$ in $(A_f\otimes_F E)^{V.rank}$,
   

$$
y\in \operatorname{latHat}(F,E,\operatorname{L0c}(D,V))
     \quad\Longleftrightarrow\quad
     (\operatorname{finMat}(\sigma,V.gram,h)).\mathrm{mulVec}(y)
       \in \operatorname{latHat}(F,E,\operatorname{L0c}(D,V));
$$

3. for every $v\in S$, the matrix obtained from the finite matrix of $h$ by applying
   

$$
\operatorname{evalV}(F,v)\otimes \mathrm{id}_E
     : A_{\mathrm{fin}}\otimes_F E \to F_v\otimes_F E
$$

   entrywise is the identity matrix of size $\operatorname{Fin} V.rank$ over $F_v\otimes_F E$. That is,
   

$$
(\operatorname{finMat}(\sigma,V.gram,h)).\mathrm{map}
       \bigl(\operatorname{evalV}(F,v)\otimes \mathrm{id}_E\bigr)=1.
$$

Here `L0c D V` is the coordinate set for the standard lattice $V.L_0$ from the reference material, and `latHat` is the corresponding finite-adelic lattice.

---

## D19. `Formalism.L2.Theta.frameMat`

Parameters: $D$ implicit, $A : HSp(D)$ explicit, $B : HSp(D)$ explicit, and

$$
\iota : B.V \to_{\mathrm{lin},E} A.V
$$

explicit.

This defines the matrix

$$
\operatorname{frameMat}(A,B,\iota)
  : \operatorname{Matrix}(\operatorname{Fin} A.rank,\operatorname{Fin} B.rank,E)
$$

of the linear map $\iota$ with respect to the basis `B.frame` of $B.V$ as the domain basis and the basis `A.frame` of $A.V$ as the codomain basis. Equivalently, it is

$$
\operatorname{LinearMap.toMatrix}(B.frame,A.frame,\iota).
$$

Rows are indexed by `Fin A.rank` and columns by `Fin B.rank`.

---

## D20. `Formalism.L2.Theta.EmbRel`

Parameters: $D$ implicit, $A : HSp(D)$ explicit, $B : HSp(D)$ explicit,

$$
\iota : B.V \to_{\mathrm{lin},E} A.V
$$

explicit, $g : GA(D,A)$ explicit, and $g' : GA(D,B)$ explicit.

This defines the proposition

$$
\operatorname{EmbRel}(A,B,\iota,g,g').
$$

Let

$$
C = \operatorname{frameMat}(A,B,\iota)
  : \operatorname{Matrix}(\operatorname{Fin} A.rank,\operatorname{Fin} B.rank,E),
$$

and let

$$
C_A = C.\mathrm{map}(\operatorname{incA})
  : \operatorname{Matrix}(\operatorname{Fin} A.rank,\operatorname{Fin} B.rank,T_f).
$$

Then `EmbRel A B ι g g'` is the conjunction of:

1. the matrix equation
   

$$
(\operatorname{matHom}(A,g))_1 \, C_A
     =
     C_A \, (\operatorname{matHom}(B,g'))_1,
$$

   where the subscript $1$ denotes the underlying matrix of the corresponding general linear group element;

2. for every $x : \operatorname{Fin} A.rank \to E$, if
   

$$
\bigl(\operatorname{cT}(\sigma,C)\cdot A.gram\bigr).\mathrm{mulVec}(x)=0,
$$

   then
   

$$
(\operatorname{matHom}(A,g))_1.\mathrm{mulVec}
       \bigl(i\mapsto \operatorname{incA}(x_i)\bigr)
     =
     \bigl(i\mapsto \operatorname{incA}(x_i)\bigr).
$$

   Here both sides are vectors of length $\operatorname{Fin} A.rank$ over $T_f=A_f\otimes_F E$.
