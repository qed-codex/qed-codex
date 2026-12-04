---
module: "src/Formalism/HermitianLattices/StatementTheta.lean"
declarations: ["Formalism.HermitianLatticesTheory.weilT", "Formalism.HermitianLatticesTheory.weilS", "Formalism.HermitianLatticesTheory.thetaE", "Formalism.HermitianLatticesTheory.WeilFinite", "Formalism.HermitianLatticesTheory.ThetaSummable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b6a5da496128708479663ef51b80ac7c55299a28a397d1feebd2eb748e9e3ac9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 4, "verified": 5, "wrong": 0}
---

# Setting

The module is written in the namespace `Formalism.HermitianLatticesTheory` and opens the namespace `Formalism.K`, so the names `polar`, `IsUQuad`, `Nondeg`, and `gsum` used below refer to that namespace. It is a `noncomputable section`: all definitions are noncomputable. The notation $\exp$ means complex exponential `Complex.exp`, $i$ is `Complex.I`, and $\overline{\cdot}$ is complex conjugation. The trace $\operatorname{Tr}_{K/\mathbb Q}$ is `Algebra.trace ℚ K`, whose value lies in $\mathbb Q$, and it is then embedded into $\mathbb C$. We write $\mathcal O_K$ for `NumberField.RingOfIntegers K`. Infinite sums are denoted by $\sum'$.

In D1, D2, D3, D4, and D5 the type variables are universe-polymorphic (`Type*`). In D6, D7, D8, and D9 the quantified types $D,K,V,W$ are explicitly in `Type`, i.e. the lowest universe, not arbitrary universes.

## D1. `Formalism.HermitianLatticesTheory.weilT`

For an implicit type $D$ in an arbitrary universe and explicit parameters $Q:D\to\mathbb C$ and $f:D\to\mathbb C$, `weilT` is the function $D\to\mathbb C$ defined by

$$
(\texttt{weilT}\,Q\,f)(\gamma)=Q(\gamma)\,f(\gamma).
$$

There are no additive-group, finiteness, or other assumptions on $D$.

## D2. `Formalism.HermitianLatticesTheory.weilS`

For an implicit type $D$ in an arbitrary universe, with implicit assumptions that $D$ is an additive commutative group and finite, and for explicit parameters $Q:D\to\mathbb C$ and $f:D\to\mathbb C$, `weilS` is the function $D\to\mathbb C$ defined by

$$
(\texttt{weilS}\,Q\,f)(\gamma)
  =
  \left((\sqrt{|D|}:\mathbb R):\mathbb C\right)^{-1}
  \sum_{\delta\in D}
    \overline{\operatorname{polar}_Q(\gamma,\delta)}\, f(\delta),
$$

where $|D|$ is the cardinality of $D$, the square root is real and then embedded in $\mathbb C$, and $\operatorname{polar}_Q$ is the reference declaration `Formalism.K.polar`.

## D3. `Formalism.HermitianLatticesTheory.thetaL`

This definition has implicit section variables $K,V$ in arbitrary universes, with assumptions:
$K$ is a field, a number field, and a star ring;
$V$ is an additive commutative group, a $K$-module, an $\mathcal O_K$-module, and the $\mathcal O_K$-module structure is compatible with the $K$-module structure via `IsScalarTower (NumberField.RingOfIntegers K) K V`.

The explicit parameters are:

$$
h:V\to^\star_K (V\to_K K),\qquad
  L\le_{\mathcal O_K} V,\qquad
  \gamma\in V,\qquad
  \tau\in\mathbb C,
$$

where $h$ is a star-linear map from $V$ to the $K$-linear dual of $V$. The value `thetaL h L γ τ` is the infinite sum

$$
\sum_{x\in L}'
  \exp\!\left(
    \pi i\,\tau\,
    \left(\operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma+x,\gamma+x)\bigr)\right)_{\mathbb C}
  \right).
$$

Here $x\in L$ is coerced to $V$, and the rational trace is embedded in $\mathbb C$.

## D4. `Formalism.HermitianLatticesTheory.thetaN`

This definition uses the same implicit $K,V$ and the same typeclass assumptions as D3. The explicit parameters are:

$$
h:V\to^\star_K (V\to_K K),\qquad
  L\le_{\mathcal O_K} V,\qquad
  n:\mathbb N,\qquad
  \gamma:\operatorname{Fin} n\to V,\qquad
  \tau\in M_n(\mathbb C).
$$

Its value is

$$
\sum_{x:\operatorname{Fin} n\to L}'
  \exp\!\left(
    \pi i
    \sum_{i\in \operatorname{Fin} n}
    \sum_{j\in \operatorname{Fin} n}
      \left(
        \operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma_i+x_i,\gamma_j+x_j)\bigr)
      \right)_{\mathbb C}
      \tau_{j,i}
  \right),
$$

where $\tau_{j,i}$ is the entry in row $j$ and column $i$ of the matrix $\tau$, and each $x_i\in L$ is coerced to $V$.

## D5. `Formalism.HermitianLatticesTheory.thetaE`

For an implicit type $W$ in an arbitrary universe, with implicit assumptions that $W$ is a normed additive commutative group and a real inner-product space, and for explicit parameters

$$
\Lambda\le_{\mathbb Z} W,\qquad \gamma\in W,\qquad \tau\in\mathbb C,
$$

`thetaE Λ γ τ` is

$$
\sum_{x\in \Lambda}'
  \exp\!\left(
    \pi i\,\tau\,
    \left(\|\gamma+x\|^2:\mathbb R\right)_{\mathbb C}
  \right).
$$

Here $x\in\Lambda$ is coerced to $W$, and the real squared norm is embedded in $\mathbb C$.

## D6. `Formalism.HermitianLatticesTheory.WeilFinite`

This is a proposition with no explicit parameters. It states:

For every type $D$ in `Type`, every additive commutative group and finite type structure on $D$, and every function $Q:D\to\mathbb C$, if $Q$ is a unitary quadratic form (`IsUQuad Q`) and is nondegenerate (`Nondeg Q`), then all three of the following hold:

1. For every $f:D\to\mathbb C$,
   

$$
\texttt{weilS}\,Q\,(\texttt{weilS}\,Q\,f)
     =
     (\gamma\mapsto f(-\gamma)).
$$

2. For every $f:D\to\mathbb C$,
   

$$
\sum_{\gamma\in D} \|(\texttt{weilS}\,Q\,f)(\gamma)\|^2
     =
     \sum_{\gamma\in D} \|f(\gamma)\|^2.
$$

3. For every $f:D\to\mathbb C$,
   

$$
\texttt{weilS}\,Q\,
     \bigl(\texttt{weilT}\,Q\,
       (\texttt{weilS}\,Q\,
         (\texttt{weilT}\,Q\,
           (\texttt{weilS}\,Q\,
             (\texttt{weilT}\,Q\,f))))\bigr)
     =
     \left(\gamma\mapsto
       \frac{\operatorname{gsum}(Q)}
            {((\sqrt{|D|}:\mathbb R):\mathbb C)}
       \, f(-\gamma)
     \right),
$$

   where $\operatorname{gsum}(Q)=\sum_{\gamma\in D}Q(\gamma)$ is the reference declaration `Formalism.K.gsum`.

## D7. `Formalism.HermitianLatticesTheory.ThetaBasic`

This is a proposition with no explicit parameters. It states:

For every $K,V$ in `Type` satisfying

$$
\text{Field }K,\quad \text{NumberField }K,\quad \text{StarRing }K,\quad
  \text{AddCommGroup }V,\quad \text{Module }K\,V,\quad
  \text{Module }\mathcal O_K\,V,\quad
  \text{IsScalarTower }\mathcal O_K\,K\,V,
$$

and for every star-linear form

$$
h:V\to^\star_K (V\to_K K),
$$

if $h$ is symmetric (`h.IsSymm`), then for every $\mathcal O_K$-submodule $L\le V$, every $\gamma\in V$, and every $\tau\in\mathbb C$, the following six statements hold:

1. For every $\ell\in L$,
   

$$
\texttt{thetaL}\,h\,L\,(\gamma+\ell)\,\tau
     =
     \texttt{thetaL}\,h\,L\,\gamma\,\tau.
$$

2. 

$$
\texttt{thetaL}\,h\,L\,(-\gamma)\,\tau
     =
     \texttt{thetaL}\,h\,L\,\gamma\,\tau.
$$

3. For every $g\in \operatorname{isom}(h)$,
   

$$
\texttt{thetaL}\,h\,(\texttt{gmap}\,g\,L)\,(g\gamma)\,\tau
     =
     \texttt{thetaL}\,h\,L\,\gamma\,\tau.
$$

   Here $\operatorname{isom}(h)$ is the subgroup of $K$-linear automorphisms preserving $h$, and $\texttt{gmap}\,g\,L$ is the image of $L$ under $g$.

4. If
   

$$
\forall x\in L,\ \exists n\in\mathbb Z,\quad
     \operatorname{Tr}_{K/\mathbb Q}(h(x,x))=2n,
$$

   and
   

$$
\forall x\in L,\ \exists n\in\mathbb Z,\quad
     \operatorname{Tr}_{K/\mathbb Q}(h(\gamma,x))=n,
$$

   then
   

$$
\texttt{thetaL}\,h\,L\,\gamma\,(\tau+1)
     =
     \exp\!\left(
       \pi i\,
       \left(\operatorname{Tr}_{K/\mathbb Q}(h(\gamma,\gamma))\right)_{\mathbb C}
     \right)
     \cdot
     \texttt{thetaL}\,h\,L\,\gamma\,\tau.
$$

5. For every $n:\mathbb N$, every $\gamma_s:\operatorname{Fin} n\to V$, every $n\times n$ complex matrix $T$, and every $g\in\operatorname{isom}(h)$,
   

$$
\texttt{thetaN}\,h\,(\texttt{gmap}\,g\,L)\,n\,
       (i\mapsto g(\gamma_{s,i}))\,T
     =
     \texttt{thetaN}\,h\,L\,n\,\gamma_s\,T.
$$

6. For every $1\times 1$ complex matrix $T$,
   

$$
\texttt{thetaN}\,h\,L\,1\,(i\mapsto \gamma)\,T
     =
     \texttt{thetaL}\,h\,L\,\gamma\,(T_{0,0}).
$$

## D8. `Formalism.HermitianLatticesTheory.ThetaSummable`

This is a proposition with no explicit parameters. It states:

For every $K,V$ in `Type` satisfying

$$
\text{Field }K,\quad \text{NumberField }K,\quad \text{StarRing }K,\quad
  \text{AddCommGroup }V,\quad \text{Module }K\,V,\quad
  \text{FiniteDimensional }K\,V,\quad
  \text{Module }\mathcal O_K\,V,\quad
  \text{IsScalarTower }\mathcal O_K\,K\,V,
$$

and for every star-linear form

$$
h:V\to^\star_K (V\to_K K),
$$

if $h$ is symmetric (`h.IsSymm`) and positive definite in the sense

$$
\forall x\in V,\quad x\ne 0 \implies
  0<\operatorname{Tr}_{K/\mathbb Q}(h(x,x)),
$$

then for every $\mathcal O_K$-submodule $L\le V$ satisfying `Submodule.IsLattice K L`, for every $\gamma\in V$ and every $\tau\in\mathbb C$ with $0<\operatorname{Im}\tau$, the family

$$
x\in L
  \longmapsto
  \exp\!\left(
    \pi i\,\tau\,
    \left(\operatorname{Tr}_{K/\mathbb Q}
      (h(\gamma+x,\gamma+x))\right)_{\mathbb C}
  \right)
$$

is summable.

## D9. `Formalism.HermitianLatticesTheory.ThetaSEuclid`

This is a proposition with no explicit parameters. It states:

For every type $W$ in `Type` satisfying

$$
\text{NormedAddCommGroup }W,\quad
  \text{InnerProductSpace }\mathbb R\,W,\quad
  \text{MeasurableSpace }W,\quad
  \text{BorelSpace }W,\quad
  \text{FiniteDimensional }\mathbb R\,W,
$$

for every $\mathbb Z$-submodule $\Lambda\le W$ with `DiscreteTopology Λ` and `IsZLattice ℝ Λ`, for every $\gamma\in W$ and every $\tau\in\mathbb C$ with $0<\operatorname{Im}\tau$, one has

$$
\texttt{thetaE}\,\Lambda\,\gamma\,(-\tau^{-1})
  =
  \frac{(-i\tau)^{(\operatorname{finrank}_{\mathbb R}W:\mathbb C)/2}}
       {\left(\operatorname{covolume}(\Lambda):\mathbb C\right)}
  \sum_{\mu\in \Lambda^*}' 
    \exp\!\left(
      2\pi i\,
      \left(\langle \gamma,\mu\rangle_{\mathbb R}\right)_{\mathbb C}
    \right)
    \exp\!\left(
      \pi i\,\tau\,
      \left(\|\mu\|^2:\mathbb R\right)_{\mathbb C}
    \right),
$$

where

$$
\Lambda^* = \texttt{Formalism.H.dual}\,\Lambda,
$$

each $\mu\in\Lambda^*$ is coerced to $W$, $\langle\cdot,\cdot\rangle_{\mathbb R}$ is the real inner product, $\operatorname{finrank}_{\mathbb R}W$ is cast to $\mathbb C$, and $\operatorname{covolume}(\Lambda)$ is the real covolume of $\Lambda$, cast to $\mathbb C$.
