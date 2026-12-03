---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/ThetaUnifAV.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.lbPow", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.hermForm", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsFnPow", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsThetaFn"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "70e8564beb26143c8fc0382c4e395338c223790ea5dca819fe55a9a51219af78", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

This module is a `noncomputable section` in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `ReciprocityTheory.ChartRestriction.G.Semi`. All schemes occurring through `Sp` are schemes in universe $0$ (`Scheme.{0}`); in particular `Sp ℂ` is `Spec ℂ` in universe $0$. The definitions in D3 and D4 live in the nested namespace `HolUnif`, so their full names contain `.HolUnif.`.

For D3 and D4, the ambient variables are: an object `A` of `Over (Sp ℂ)` with a group-object instance, an `LB` $L$ on `A.left`, a natural number $g$, and a `HolUnif` structure $u : \text{HolUnif}(A,L,g)$. In the source these are implicit except for $u$, which is explicit. The structure $u$ has fields including $u.\Lambda$, a $\mathbb Z$-submodule of $\mathrm{Fin}\,g \to \mathbb C$, and $u.ex$, $u.fr$, used below.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.lbPow`

This is an abbreviation. It has implicit parameter $X : \mathrm{Scheme}_{\{0\}}$, and explicit parameters $L : \mathrm{LB}(X)$ and $n : \mathbb N$. It returns an element of $\mathrm{LB}(X)$.

It is defined as the line-bundle construction `LB.LinComb L` with index type `PUnit` (a singleton), with the single morphism $X \to X$ equal to the identity, and with the single integer coefficient equal to $n$. Thus it is the result of applying `LB.LinComb` to the constant singleton family consisting of the identity on $X$, with coefficient $n$.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.hermForm`

This is a definition. It has implicit parameter $g : \mathbb N$, and explicit parameters

$$
Hm : \mathrm{Matrix}(\mathrm{Fin}\,g,\mathrm{Fin}\,g,\mathbb C),\qquad
z,w : \mathrm{Fin}\,g \to \mathbb C.
$$

It returns a complex number.

The value is

$$
z \cdot \bigl(Hm \cdot \overline{w}\bigr),
$$

where $\overline{w}$ is the componentwise complex conjugate of $w$, $Hm \cdot \overline{w}$ is the matrix-vector product, and the dot product is the standard bilinear dot product on functions $\mathrm{Fin}\,g \to \mathbb C$. Explicitly,

$$
\operatorname{hermForm}(Hm,z,w)
=
\sum_{i \in \mathrm{Fin}\,g}
z_i \left(\sum_{j \in \mathrm{Fin}\,g} Hm_{ij}\,\overline{w_j}\right).
$$

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsFnPow`

This is a definition. Its implicit parameters are $A : \mathrm{Over}(\mathrm{Sp}\,\mathbb C)$, a group-object instance on $A$, $L : \mathrm{LB}(A.left)$, and $g : \mathbb N$. Its explicit parameters are

$$
u : \mathrm{HolUnif}(A,L,g),\qquad
n : \mathbb N,\qquad
s : (\operatorname{lbPow} L n).\mathrm{Sec},\qquad
\theta : (\mathrm{Fin}\,g \to \mathbb C) \to \mathbb C.
$$

It returns a proposition.

The proposition says: for every index $j$ of the line bundle $\operatorname{lbPow} L n$ and every $z : \mathrm{Fin}\,g \to \mathbb C$, if the top open subset of $\mathrm{Sp}\,\mathbb C$ is contained in the inverse image of the open set $(\operatorname{lbPow} L n).U_j$ under the morphism $(u.ex\,z).left$, then

$$
\operatorname{valAt'}\bigl((u.ex\,z).left,\; (\operatorname{lbPow} L n).U_j,\; s.f\,j\bigr)
=
\theta(z)\cdot \bigl(u.fr\,(j(\mathrm{unit}))\,z\bigr)^n .
$$

Here $j(\mathrm{unit})$ is the single index of $L$ determined by the index $j : \mathrm{PUnit} \to L.\iota$, and $s.f\,j$ is the corresponding component of the section $s$.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsThetaFn`

This is a definition. Its implicit parameters are the same as in D3: $A : \mathrm{Over}(\mathrm{Sp}\,\mathbb C)$, a group-object instance on $A$, $L : \mathrm{LB}(A.left)$, and $g : \mathbb N$. Its explicit parameters are

$$
u : \mathrm{HolUnif}(A,L,g),\qquad
Hm : \mathrm{Matrix}(\mathrm{Fin}\,g,\mathrm{Fin}\,g,\mathbb C),\qquad
\chi : u.\Lambda \to \mathbb C,\qquad
n : \mathbb N,\qquad
\theta : (\mathrm{Fin}\,g \to \mathbb C) \to \mathbb C.
$$

It returns a proposition.

The proposition has two parts:

1. $\theta$ is complex differentiable as a function on the complex vector space $\mathrm{Fin}\,g \to \mathbb C$.
2. For every $l \in u.\Lambda$ and every $z : \mathrm{Fin}\,g \to \mathbb C$,

$$
\theta(z+l)
=
\left(
\chi(l)\,
\exp\left(
\pi\,\operatorname{hermForm}(Hm,z,l)
+
\frac{\pi}{2}\,\operatorname{hermForm}(Hm,l,l)
\right)
\right)^n
\theta(z).
$$

Here $z+l$ uses the coercion of $l$ from the submodule $u.\Lambda$ to $\mathrm{Fin}\,g \to \mathbb C$, and the exponential is the complex exponential.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ThetaUnifAV`

This is a definition of a proposition with no parameters.

It asserts that for every $P : \mathrm{Out.PolAV}(\mathrm{Sp}\,\mathbb C)$ and every

$$
rig : \mathrm{LB.Gen}\bigl(P.L.\mathrm{pull}(eSec\,P.A)\bigr)
$$

with $rig.\mathrm{IsGen}$, there exist

$$
u : \mathrm{HolUnif}(P.A,P.L,P.g),
$$

$$
Hm : \mathrm{Matrix}(\mathrm{Fin}\,P.g,\mathrm{Fin}\,P.g,\mathbb C),
$$

$$
\chi : u.\Lambda \to \mathbb C,
$$

and a $\mathbb Z$-bilinear form

$$
Ef : \mathrm{LinearMap.BilinForm}_{\mathbb Z}(u.\Lambda),
$$

such that all of the following hold:

1. $u.\mathrm{IsAH}\,Hm\,\chi$.
2. $u.\mathrm{IsRig}\,rig$.
3. For every $v : \varepsilon_R(\mathbb C) \to P.A$, if $\mathrm{IsTangent}\,v$, then there exists a unique $w : \mathrm{Fin}\,P.g \to \mathbb C$ such that $u.\mathrm{IsDiff}\,w\,v$.
4. For every $w : \mathrm{Fin}\,P.g \to \mathbb C$, there exists a unique $v : \varepsilon_R(\mathbb C) \to P.A$ such that $\mathrm{IsTangent}\,v$ and $u.\mathrm{IsDiff}\,w\,v$.
5. For every endomorphism $f : P.A \to P.A$ in $\mathrm{Over}(\mathrm{Sp}\,\mathbb C)$, if $f$ is a monoid homomorphism, then there exists a $\mathbb C$-linear map

$$
F : (\mathrm{Fin}\,P.g \to \mathbb C) \to_{\mathbb C} (\mathrm{Fin}\,P.g \to \mathbb C)
$$

such that for every $z : \mathrm{Fin}\,P.g \to \mathbb C$,

$$
u.ex(F z) = (u.ex\,z) \gg f
$$

as morphisms in $\mathrm{Over}(\mathrm{Sp}\,\mathbb C)$ from the tensor unit to $P.A$.
6. For every $n : \mathbb N$, both of the following hold:
   - For every section $s : (\operatorname{lbPow} P.L n).\mathrm{Sec}$, there exists a unique $\theta : (\mathrm{Fin}\,P.g \to \mathbb C) \to \mathbb C$ such that

$$
u.\mathrm{IsThetaFn}\,Hm\,\chi\,n\,\theta
\quad\text{and}\quad
u.\mathrm{IsFnPow}\,n\,s\,\theta.
$$

   - For every $\theta : (\mathrm{Fin}\,P.g \to \mathbb C) \to \mathbb C$, if $u.\mathrm{IsThetaFn}\,Hm\,\chi\,n\,\theta$, then there exists a unique section $s : (\operatorname{lbPow} P.L n).\mathrm{Sec}$ such that $u.\mathrm{IsFnPow}\,n\,s\,\theta$.
7. For every $a,b \in u.\Lambda$,

$$
(Ef(a,b) : \mathbb R) = \operatorname{Im}\bigl(\operatorname{hermForm}(Hm,a,b)\bigr),
$$

where $a,b$ are coerced from $u.\Lambda$ to $\mathrm{Fin}\,P.g \to \mathbb C$.
8. The curried linear map $u.\Lambda \to \operatorname{Hom}_{\mathbb Z}(u.\Lambda,\mathbb Z)$ induced by $Ef$ is bijective.
9. For every $k : \mathbb N$, $a,b \in u.\Lambda$, and $c : \mathbb C^\times$, if $0<k$ and

$$
c
=
\exp\left(
-\frac{2\pi i\,(Ef(a,b))}{k}
\right),
$$

where $k$ in the denominator is regarded as a complex number and $Ef(a,b)$ is cast to $\mathbb C$, then

$$
\mathrm{Out.WeilIs}\bigl(
P.A,\; P.L,\; k,\;
u.ex((k_{\mathbb C})^{-1}\cdot a),\;
u.ex((k_{\mathbb C})^{-1}\cdot b),\;
\mathrm{unitOn}(c)
\bigr)
$$

holds, with $k$ regarded as an integer in the Weil pairing parameter and with $a,b$ coerced to vectors in $\mathrm{Fin}\,P.g \to \mathbb C$.
