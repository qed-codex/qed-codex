---
module: "src/Formalism/RealPlaceAnalysis/Complexify.lean"
declarations: ["Formalism.REAL.Jm", "Formalism.REAL.inUJ", "Formalism.REAL.inG", "Formalism.REAL.inK", "Formalism.REAL.inP", "Formalism.REAL.Kset", "Formalism.REAL.hs", "Formalism.REAL.Jm_mul_self", "Formalism.REAL.Jm_conjTranspose", "Formalism.REAL.UJ", "Formalism.REAL.UJClosed", "Formalism.REAL.ExpUJ", "Formalism.REAL.KFacts", "Formalism.REAL.PChar", "Formalism.REAL.Brackets", "Formalism.REAL.Polar", "Formalism.REAL.Complexify", "Formalism.REAL.HSBall", "Formalism.REAL.UJInv", "Formalism.REAL.OneParam", "Formalism.REAL.BallOpen"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "63e03c157736e54b3e43e2c2abc25e38c417cf55e75bf98d9120bfa5ceb45e80", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 0, "verified": 21, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens the `Matrix` namespace, and is a `noncomputable section`; all definitions below are noncomputable. It uses square complex matrices of size indexed by a finite type of $n$ elements, written $\operatorname{Fin} n$. Thus $n$ is a natural number, $\varepsilon : \operatorname{Fin} n \to \mathrm{Bool}$ is a Boolean-valued function on the $n$-element index set, and all matrices below are $n \times n$ matrices over $\mathbb C$. The notation $A^\mathsf{H}$ means conjugate transpose; $1$ and $0$ mean the identity and zero matrices. The matrix exponential is the normed-algebra exponential `NormedSpace.exp`. All concrete types used, such as $\mathbb C$, $\operatorname{Fin} n$, matrix types, their unit groups, sets of matrices, and function spaces of matrices, lie in `Type`; the propositions defined below lie in `Prop`. No universe variables are introduced.

For fixed $n$ and $\varepsilon$, I write $J_\varepsilon$ for `Jm ε`.

## D1. `Formalism.REAL.Jm`

The definition takes $n$ implicitly and $\varepsilon$ explicitly. It defines $J_\varepsilon$ to be the diagonal $n \times n$ complex matrix whose $a$-th diagonal entry is $1$ if $\varepsilon(a)=\mathrm{true}$ and $-1$ if $\varepsilon(a)=\mathrm{false}$. All off-diagonal entries are $0$.

## D2. `Formalism.REAL.inUJ`

The definition takes $n$ implicitly, $\varepsilon$ explicitly, and a matrix $g$ explicitly. It defines the predicate $\operatorname{inUJ}_\varepsilon(g)$ to be the assertion

$$
g^\mathsf{H} J_\varepsilon g = J_\varepsilon,
$$

with multiplication associated as $(g^\mathsf{H} J_\varepsilon)g$.

## D3. `Formalism.REAL.inG`

The definition takes $n$ implicitly, $\varepsilon$ explicitly, and a matrix $X$ explicitly. It defines the predicate $\operatorname{inG}_\varepsilon(X)$ to be

$$
X^\mathsf{H} J_\varepsilon + J_\varepsilon X = 0.
$$

## D4. `Formalism.REAL.inK`

The definition takes $n$ implicitly, $\varepsilon$ explicitly, and a matrix $X$ explicitly. It defines $\operatorname{inK}_\varepsilon(X)$ to mean

$$
\operatorname{inG}_\varepsilon(X)
\quad\text{and}\quad
X J_\varepsilon = J_\varepsilon X.
$$

## D5. `Formalism.REAL.inP`

The definition takes $n$ implicitly, $\varepsilon$ explicitly, and a matrix $X$ explicitly. It defines $\operatorname{inP}_\varepsilon(X)$ to mean

$$
\operatorname{inG}_\varepsilon(X)
\quad\text{and}\quad
X J_\varepsilon = -(J_\varepsilon X).
$$

## D6. `Formalism.REAL.Kset`

The definition takes $n$ implicitly and $\varepsilon$ explicitly. It defines $K_\varepsilon$ as the set of $n \times n$ complex matrices $g$ such that $g$ belongs to the unitary group of $n \times n$ complex matrices and

$$
g J_\varepsilon = J_\varepsilon g.
$$

## D7. `Formalism.REAL.hs`

The definition takes $n$ implicitly and a matrix $g$ explicitly. It defines the real number

$$
\operatorname{hs}(g)=\sum_i \sum_j \lVert g_{ij}\rVert^2,
$$

where $\lVert\cdot\rVert$ is the complex norm. This is the squared Frobenius norm of $g$.

## D8. `Formalism.REAL.Jm_mul_self`

For every $n$ and every $\varepsilon$, the theorem states

$$
J_\varepsilon J_\varepsilon = 1.
$$

The proof expands $J_\varepsilon$ as a diagonal matrix, uses that the product of diagonal matrices is diagonal with entrywise products, compares the result with the identity diagonal matrix, and checks each index. If $\varepsilon(a)=\mathrm{true}$, the diagonal entry is $1\cdot 1=1$; if $\varepsilon(a)=\mathrm{false}$, it is $(-1)\cdot(-1)=1$.

## D9. `Formalism.REAL.Jm_conjTranspose`

For every $n$ and every $\varepsilon$, the theorem states

$$
(J_\varepsilon)^\mathsf{H}=J_\varepsilon.
$$

The proof uses that the conjugate transpose of a diagonal matrix is the diagonal matrix of conjugate entries. Each diagonal entry of $J_\varepsilon$ is either $1$ or $-1$, both of which are fixed by complex conjugation.

## D10. `Formalism.REAL.UJ`

The definition takes $n$ implicitly and $\varepsilon$ explicitly. It defines a subgroup of the unit group of the multiplicative monoid of $n \times n$ complex matrices, i.e. a subgroup of the group of invertible complex matrices. Its carrier consists of those units $u$ whose underlying matrix satisfies $\operatorname{inUJ}_\varepsilon(u)$.

The subgroup fields are as follows.

- `carrier`: the set of units $u$ of $n \times n$ complex matrices such that $\operatorname{inUJ}_\varepsilon(u)$.
- `mul_mem'`: if units $g,h$ satisfy $\operatorname{inUJ}_\varepsilon(g)$ and $\operatorname{inUJ}_\varepsilon(h)$, then $gh$ satisfies it. Indeed,
  

$$
(gh)^\mathsf{H}J_\varepsilon(gh)
  =h^\mathsf{H}\bigl(g^\mathsf{H}J_\varepsilon g\bigr)h
  =h^\mathsf{H}J_\varepsilon h
  =J_\varepsilon,
$$

  using associativity and the two hypotheses.
- `one_mem'`: the identity unit satisfies $\operatorname{inUJ}_\varepsilon(1)$, since $1^\mathsf{H}J_\varepsilon 1=J_\varepsilon$.
- `inv_mem'`: if a unit $g$ satisfies $\operatorname{inUJ}_\varepsilon(g)$, then so does $g^{-1}$. The proof uses
  

$$
(g^{-1})^\mathsf{H}g^\mathsf{H}=1,\qquad gg^{-1}=1,
$$

  and computes
  

$$
(g^{-1})^\mathsf{H}J_\varepsilon g^{-1}
  =(g^{-1})^\mathsf{H}\bigl(g^\mathsf{H}J_\varepsilon g\bigr)g^{-1}
  =\bigl((g^{-1})^\mathsf{H}g^\mathsf{H}\bigr)
     J_\varepsilon\bigl(gg^{-1}\bigr)
  =J_\varepsilon.
$$

## D11. `Formalism.REAL.UJClosed`

The definition states the proposition: for every natural number $n$ and every $\varepsilon$, the set

$$
\{g \mid \operatorname{inUJ}_\varepsilon(g)\}
$$

of $n \times n$ complex matrices is closed in the ambient topological space of matrices. It has no explicit parameters; all variables are quantified inside the proposition.

## D12. `Formalism.REAL.ExpUJ`

The definition states the proposition: for every $n$, every $\varepsilon$, and every $n \times n$ complex matrix $X$, if $\operatorname{inG}_\varepsilon(X)$, then for every real number $t$,

$$
\operatorname{inUJ}_\varepsilon\!\left(\exp((t:\mathbb C)\,X)\right)
$$

holds, where $t$ is viewed as a complex scalar and $\exp$ is the matrix exponential. It has no explicit parameters.

## D13. `Formalism.REAL.KFacts`

The definition states the proposition: for every $n$ and $\varepsilon$, the following five assertions hold, in order.

1. For every matrix $g$, if $g\in K_\varepsilon$, then $\operatorname{inUJ}_\varepsilon(g)$.
2. The set $K_\varepsilon$ is compact.
3. The matrix $J_\varepsilon$ belongs to $K_\varepsilon$.
4. For every matrix $X$, if $\operatorname{inK}_\varepsilon(X)$, then $\exp(X)\in K_\varepsilon$.
5. For every matrix $g$,
   

$$
g\in K_\varepsilon
   \quad\Longleftrightarrow\quad
   \operatorname{inUJ}_\varepsilon(g)
   \ \text{and}\ g\ \text{is unitary}.
$$

It has no explicit parameters.

## D14. `Formalism.REAL.PChar`

The definition states the proposition: for every $n$, every $\varepsilon$, and every matrix $X$, both of the following hold.

1. $\operatorname{inP}_\varepsilon(X)$ if and only if
   

$$
X^\mathsf{H}=X
   \quad\text{and}\quad
   XJ_\varepsilon=-(J_\varepsilon X).
$$

2. If $\operatorname{inP}_\varepsilon(X)$, then
   

$$
J_\varepsilon X J_\varepsilon=-X.
$$

It has no explicit parameters.

## D15. `Formalism.REAL.Brackets`

The definition states the proposition: for every $n$, every $\varepsilon$, and all matrices $X,Y$, the following five assertions hold, in order.

1. If $\operatorname{inK}_\varepsilon(X)$ and $\operatorname{inK}_\varepsilon(Y)$, then
   

$$
\operatorname{inK}_\varepsilon(XY-YX).
$$

2. If $\operatorname{inK}_\varepsilon(X)$ and $\operatorname{inP}_\varepsilon(Y)$, then
   

$$
\operatorname{inP}_\varepsilon(XY-YX).
$$

3. If $\operatorname{inP}_\varepsilon(X)$ and $\operatorname{inP}_\varepsilon(Y)$, then
   

$$
\operatorname{inK}_\varepsilon(XY-YX).
$$

4. If $\operatorname{inG}_\varepsilon(X)$, then there exist matrices $A,B$ such that
   

$$
\operatorname{inK}_\varepsilon(A),\qquad
   \operatorname{inP}_\varepsilon(B),\qquad
   X=A+B.
$$

5. If $\operatorname{inK}_\varepsilon(X)$ and $\operatorname{inP}_\varepsilon(X)$, then $X=0$.

It has no explicit parameters.

## D16. `Formalism.REAL.Polar`

The definition states the proposition: for every $n$ and $\varepsilon$, the following three assertions hold, in order.

1. For every matrix $g$, if $\operatorname{inUJ}_\varepsilon(g)$, then there exist matrices $k,X$ such that
   

$$
k\in K_\varepsilon,\qquad
   \operatorname{inP}_\varepsilon(X),\qquad
   g=k\exp(X).
$$

2. For all matrices $k,k',X,X'$, if
   

$$
k\in K_\varepsilon,\quad
   k'\in K_\varepsilon,\quad
   \operatorname{inP}_\varepsilon(X),\quad
   \operatorname{inP}_\varepsilon(X'),
$$

   and
   

$$
k\exp(X)=k'\exp(X'),
$$

   then $k=k'$ and $X=X'$.
3. There exists a function $L$ from $n \times n$ complex matrices to themselves such that $L$ is continuous on the set $\{g\mid \operatorname{inUJ}_\varepsilon(g)\}$, and for every matrix $g$ with $\operatorname{inUJ}_\varepsilon(g)$,
   

$$
\operatorname{inP}_\varepsilon(L(g))
   \quad\text{and}\quad
   g\exp(-L(g))\in K_\varepsilon.
$$

It has no explicit parameters.

## D17. `Formalism.REAL.Complexify`

The definition states the proposition: for every $n$, every $\varepsilon$, and every matrix $Z$, there exists a unique ordered pair $(A,B)$ of $n \times n$ complex matrices such that

$$
\operatorname{inG}_\varepsilon(A),\qquad
\operatorname{inG}_\varepsilon(B),\qquad
Z=A+\mathrm{i}B,
$$

where $\mathrm{i}$ is the imaginary unit and $\mathrm{i}B$ is scalar multiplication.

It has no explicit parameters.

## D18. `Formalism.REAL.HSBall`

The definition states the proposition: for every $n$ and $\varepsilon$, both of the following hold.

1. For every real number $R$, the set
   

$$
\{g\mid \operatorname{inUJ}_\varepsilon(g)\ \text{and}\ \operatorname{hs}(g)\le R\}
$$

   is compact.
2. For all matrices $g,k$, if $k\in K_\varepsilon$, then
   

$$
\operatorname{hs}(gk)=\operatorname{hs}(g)
   \quad\text{and}\quad
   \operatorname{hs}(kg)=\operatorname{hs}(g).
$$

It has no explicit parameters.

## D19. `Formalism.REAL.UJInv`

The definition states the proposition: for every $n$, every $\varepsilon$, and every matrix $g$, if $\operatorname{inUJ}_\varepsilon(g)$, then

$$
g\,(J_\varepsilon g^\mathsf{H}J_\varepsilon)=1
$$

and

$$
(J_\varepsilon g^\mathsf{H}J_\varepsilon)\,g=1.
$$

Thus $J_\varepsilon g^\mathsf{H}J_\varepsilon$ is a two-sided inverse of $g$ under the stated hypothesis. It has no explicit parameters.

## D20. `Formalism.REAL.OneParam`

The definition states the proposition: for every natural number $n$, every $n \times n$ complex matrix $X$, and all real numbers $s,t$,

$$
\exp(((s+t):\mathbb C)\,X)
=
\exp((s:\mathbb C)\,X)\exp((t:\mathbb C)\,X).
$$

Here $s+t$, $s$, and $t$ are first regarded as real numbers and then as complex scalars. It has no explicit parameters.

## D21. `Formalism.REAL.BallOpen`

The definition states the proposition: for every natural number $n$ and every real number $R$, if $n<R$ when $n$ is regarded as a real number, then there exists a set $U$ of $n \times n$ complex matrices such that $U$ is open, the identity matrix belongs to $U$, and every $g\in U$ satisfies

$$
\operatorname{hs}(g)<R.
$$

It has no explicit parameters.
