---
module: "src/Formalism/QuotientMetricDivisors/StatementACE.lean"
declarations: ["Formalism.DivisionValues.StepA", "Formalism.DivisionValues.StepC", "Formalism.DivisionValues.StepCMean"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f775c3c11f36952a66ada86e0177b32433d4001b7294d0e16122160d82141ccd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 3, "wrong": 1}
---

# Setting

The module is contained in the namespace `Formalism.DivisionValues` and lies inside a `noncomputable section`. It opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`, and opens scoped notation for `Matrix`, `ComplexOrder`, and `InnerProductSpace`. There are no ambient section variables: all variables are quantified inside the four declarations. All four declarations are definitions of propositions, not theorems or instances.

Every quantified type in these four declarations lies in `Type` (i.e. `Type 0`), not in an arbitrary universe. Specifically: in D1, $K$ is in `Type`; in D2, $\Phi,Cs,Q,E,Ix$ are in `Type`; in D3, $K$ is in `Type`; and in D4, $Pl,J$ are in `Type`. Typeclass assumptions written in square brackets in the source are implicit instance arguments; the named variables are explicit. The definitions themselves have no outer explicit parameters.

Standard notation used below: $\mathcal O_K$ is the ring of integers of $K$; a height-one spectrum is denoted by $w$, with associated prime ideal $w.\mathrm{asIdeal}$; $vw(w,a)$ is the integer valuation denoted `Formalism.DivisionValues.vw`; `Formalism.DivisionValues.matLat` denotes the lattice obtained by applying a matrix; and `Formalism.HermitianLatticesTheory.localization₂` denotes localization at the prime complement of the given prime ideal. Norms are denoted by $\|\cdot\|$, and $\langle\cdot,\cdot\rangle_{\mathbb C}$ denotes the complex inner product.

## D1. `Formalism.DivisionValues.StepA`

`StepA` is the following closed proposition. For every type $K$ in `Type` with `Field K`, `NumberField K`, and `StarRing K` (these three are implicit typeclass assumptions), for every height-one spectrum $w$ of $\mathcal O_K$, for all natural numbers $n,D$, for every $\mathcal O_K$-submodule

$$
M \subseteq K^n = (\mathrm{Fin}\,n \to K),
$$

for every matrix $\pi\in M_{D\times n}(K)$, every matrix $\iota\in M_{D\times D}(K)$, every $K$-linear map $B:K^D\to K$, every $K$-linear map $P:K^n\to K$, every $\zeta\in K$, and every $\sigma\in\mathbb Z$, if

1. $\zeta\ne 0$;
2. $vw(w,\zeta)=0$;
3. for every $F\in K^n$,
   

$$
P(F)=\zeta\,B(\iota(\pi F)),
$$

   where matrices act by matrix-vector multiplication, first by $\pi$ and then by $\iota$;
4. for every $F\in M$,
   

$$
P(F)=0 \quad\text{or}\quad \sigma\le vw(w,P(F));
$$

then for every element

$$
x\in \mathrm{localization₂}(w.\mathrm{asIdeal})\bigl(\mathrm{matLat}\,\iota\,(\mathrm{matLat}\,\pi\,M)\bigr),
$$

one has

$$
B(x)=0 \quad\text{or}\quad \sigma\le vw(w,B(x)).
$$

Here the localization is taken at the prime ideal $w.\mathrm{asIdeal}$, and `matLat` is applied first with $\pi$ to $M$, then with $\iota$.

## D2. `Formalism.DivisionValues.StepC`

`StepC` is the following closed proposition. For all types $\Phi,Cs,Q,E$ in `Type`, each equipped with a normed additive commutative group structure and a complex inner product space structure, with $Q$ finite-dimensional over $\mathbb C$, for every surjective $\mathbb C$-linear map

$$
\iota:Q\to E,
$$

for every finite index type $Ix$ and every family $(Q_i)_{i\in Ix}$ of $\mathbb C$-submodules of $Q$ such that

$$
\bigvee_{i\in Ix} Q_i = Q,
$$

for all functions $s:Ix\to\mathbb R$ and all $s_{\min}\in\mathbb R$, if

1. $0<s_{\min}$;
2. $s_{\min}\le s(i)$ for every $i\in Ix$;
3. for every $i\in Ix$, every $x\in Q_i$, and every $y\in Q$,
   

$$
\langle \iota x,\iota y\rangle_{\mathbb C}
   =
   (s(i):\mathbb C)\,\langle x,y\rangle_{\mathbb C};
$$

then for all functions $col:\Phi\to Cs$ and all $k\in\mathbb R$, if

$$
\|col(\varphi)\|\le k\|\varphi\|
$$

for every $\varphi\in\Phi$, then for all functions $P:Cs\to Q\to\mathbb C$ and all $p\in\mathbb R$, if

$$
\|P(c,F)\|\le p\,\|c\|\,\|F\|
$$

for every $c\in Cs$ and $F\in Q$, then for every function $B:\Phi\to E\to\mathbb C$, if

$$
B(\varphi,\iota F)=P(col(\varphi),F)
$$

for every $\varphi\in\Phi$ and $F\in Q$, and if $0\le k$ and $0\le p$, then for every $\varphi\in\Phi$ and $e\in E$,

$$
\|B(\varphi,e)\|
\le
\frac{p\,k}{\sqrt{s_{\min}}}\,\|\varphi\|\,\|e\|.
$$

The norm on $P$ and $B$ is the complex absolute value; the other norms are the norms on $Cs$, $Q$, $\Phi$, and $E$. The scalar $s(i)$ is a real number viewed as a complex scalar in the inner-product identity.

## D3. `Formalism.DivisionValues.StepCMean`

`StepCMean` is the following closed proposition. For every type $K$ in `Type` with `Field K` and `NumberField K` (implicit typeclass assumptions), and for all functions

$$
nB,\ p,\ k,\ s:\mathrm{InfinitePlace}(K)\to\mathbb R,
$$

if

1. $0<nB(v)$ for every infinite place $v$;
2. $0<p(v)$ for every infinite place $v$;
3. $0<k(v)$ for every infinite place $v$;
4. $0<s(v)$ for every infinite place $v$;
5. for every infinite place $v$,
   

$$
nB(v)\le \frac{p(v)\,k(v)}{\sqrt{s(v)}};
$$

then

$$
\begin{aligned}
&\frac{1}{|\mathrm{InfinitePlace}(K)|}
  \sum_{v} \log\bigl(nB(v)^2\bigr)\\
&\qquad\le
\frac{1}{|\mathrm{InfinitePlace}(K)|}
  \sum_{v} \Bigl(\log\bigl(p(v)^2\bigr)+\log\bigl(k(v)^2\bigr)\Bigr)
-
\frac{1}{|\mathrm{InfinitePlace}(K)|}
  \sum_{v} \log\bigl(s(v)\bigr).
\end{aligned}
$$

Here the sums are finite sums over all infinite places of $K$, and $\log$ is the real logarithm. The cardinality factor is the real number $\frac{1}{|\mathrm{InfinitePlace}(K)|}$.

## D4. `Formalism.DivisionValues.BoundsSum`

`BoundsSum` is the following closed proposition. For all types $Pl,J$ in `Type`, with $J$ finite (an implicit `Fintype J` instance), for every finite set $S\subseteq Pl$, and for every natural number $D$ with $0<D$, let

- $lcvR,\log\kappa,LG,E3\in\mathbb R$;
- $lcvM_j,L_j,E1_j,E2_j\in\mathbb R$ for each $j\in J$;
- $l_w,\ell_w,vG_w,g_w\in\mathbb R$ for each $w\in Pl$;
- $I_{wj},Ic_{wj},jT_{wj},F_{wj},err_{wj},Jx_{wj},\eta_{wj}\in\mathbb R$ for each $w\in Pl$ and $j\in J$.

Assume the following conditions, in this order:

1. $0\le l_w$ for every $w\in Pl$.
2. 
   

$$
lcvR\le
   D\log\kappa
   +\sum_{j\in J} lcvM_j
   +\sum_{w\in S} l_w\left(vG_w+\sum_{j\in J}\bigl(I_{wj}+Ic_{wj}+jT_{wj}\bigr)\right).
$$

3. For every $w\in S$,
   

$$
vG_w\le D\,g_w.
$$

4. 
   

$$
\sum_{w\in S} l_w\,g_w\le LG.
$$

5. For every $j\in J$,
   

$$
\frac{lcvM_j}{D}\le L_j.
$$

6. For every $w\in S$,
   

$$
\sum_{j\in J}\bigl(I_{wj}+Ic_{wj}\bigr)
   \le
   \left(\sum_{j\in J}\bigl(2F_{wj}+err_{wj}\bigr)+\frac{2}{\ell_w^2}\right)D.
$$

7. For every $w\in S$ and every $j\in J$,
   

$$
jT_{wj}\le Jx_{wj}\,D+\eta_{wj}.
$$

8. For every $j\in J$,
   

$$
\sum_{w\in S} l_w\bigl(err_{wj}+Jx_{wj}\bigr)\le E1_j.
$$

9. For every $j\in J$,
   

$$
\sum_{w\in S} \frac{l_w\,\eta_{wj}}{D}\le E2_j.
$$

10. 
   

$$
\sum_{w\in S} l_w\left(\frac{2}{\ell_w^2}\right)\le E3.
$$

Then

$$
\frac{lcvR}{D}
\le
\log\kappa
+\sum_{j\in J} L_j
+2\sum_{j\in J}\sum_{w\in S} l_w\,F_{wj}
+LG
+\sum_{j\in J}\bigl(E1_j+E2_j\bigr)
+E3.
$$

All arithmetic in the inequalities is real arithmetic; the natural number $D$ is coerced to a real number where it appears. The sums over $S$ are finite sums over the finite set $S$, while the sums over $J$ are finite sums over the finite type $J$.
