---
module: "src/Formalism/LogFactorialIndices/StatementNorm.lean"
declarations: ["Formalism.LatticeIndexTer.NormRelVal"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1f2dac90f1c5b0ad5ae398f163f9bf980811fa7e3fd0ac5146b81a9317f4bec9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 2, "verified": 1, "wrong": 2}
---

# Setting

The module is inside a noncomputable section and the namespace `Formalism.LatticeIndexTer`. It opens the scoped notation `ComplexConjugate`, so complex conjugation is available. There are no ambient variables or assumptions declared once for all declarations. All five declarations are noncomputable definitions whose type is `Prop`; they have no external arguments. Every quantified type in every declaration lies in Lean’s `Type` (universe 0), not in an arbitrary universe.

## D1. `Formalism.LatticeIndexTer.NormRel`

`NormRel` is the proposition:

For every type $L$ in `Type` with a field structure, every ring homomorphism $\sigma:L\to\mathbb C$, and every ring homomorphism $c:L\to L$, if for every $x\in L$,

$$
\sigma(c(x))=\overline{\sigma(x)},
$$

then for every natural number $D$, every $D\times D$ matrix $Y$ over $L$, and every $D\times D$ matrix $G$ over $\mathbb C$,

$$
\det\big((\sigma(Y))\,G\,(\sigma(Y))^*\big)
=
\sigma\big(\det(Y)\cdot c(\det(Y))\big)\cdot \det(G).
$$

Here $\sigma(Y)$ is the matrix obtained by applying $\sigma$ entrywise to $Y$, and $(\sigma(Y))^*$ is its conjugate transpose. The symbol $c(\det(Y))$ means the ring homomorphism $c$ applied to $\det(Y)$, and the product $\det(Y)\cdot c(\det(Y))$ is taken in $L$.

## D2. `Formalism.LatticeIndexTer.NormRelDiv`

`NormRelDiv` is the proposition:

For every type $L$ in `Type` with a field structure, every ring homomorphism $\sigma:L\to\mathbb C$, and every ring homomorphism $c:L\to L$, if for every $x\in L$,

$$
\sigma(c(x))=\overline{\sigma(x)},
$$

then for every natural number $D$, every $D\times D$ matrix $Y$ over $L$, every $D\times D$ matrix $G$ over $\mathbb C$, every real number $\kappa$, and every $z_0,z_\mu\in L$, if

$$
\kappa\ne 0,\qquad z_0\ne 0,\qquad
\det(G)=\kappa\,\sigma(z_0),
$$

and

$$
\det\big((\sigma(Y))\,G\,(\sigma(Y))^*\big)=\kappa\,\sigma(z_\mu),
$$

where $\kappa$ is viewed as a complex number, then

$$
\det(Y)\cdot c(\det(Y))=\frac{z_\mu}{z_0}.
$$

The division $z_\mu/z_0$ is taken in the field $L$.

## D3. `Formalism.LatticeIndexTer.NormRelVal`

`NormRelVal` is the proposition:

For every type $L$ in `Type` with a field structure, and every ring homomorphism $c:L\to L$, if for every $x\in L$,

$$
c(c(x))=x,
$$

then for every pair of additive valuations $v,v'$ from $L$ to `WithTop ℤ`, if for every $x\in L$,

$$
v'(c(x))=v(x),
$$

then for every $y,z_0,z_\mu\in L$, if

$$
z_0\ne 0,\qquad c(z_0)=z_0,\qquad c(z_\mu)=z_\mu,\qquad
y\cdot c(y)=\frac{z_\mu}{z_0},
$$

then both equations

$$
v(y)+v'(y)+v(z_0)=v(z_\mu)
$$

and

$$
v(y)+v'(y)+v'(z_0)=v'(z_\mu)
$$

hold, with the additions taking place in `WithTop ℤ`.

## D4. `Formalism.LatticeIndexTer.IntegralityLocal`

`IntegralityLocal` is the proposition:

For all types $O,K,U,Xm,Zp,E$ in `Type`, with the following assumptions in order:
- $O$ is a commutative ring, an integral domain, and a discrete valuation ring;
- $K$ is a field;
- $K$ is an $O$-algebra;
- $K$ is a fraction ring of $O$;
- $U$ is an additive commutative group, a $K$-module, and an $O$-module, with a scalar tower $O,K,U$;
- $Xm$ is an additive commutative group, a $K$-module, and an $O$-module, with a scalar tower $O,K,Xm$;
- $Zp$ is an additive commutative group and a $K$-module;
- $E$ is an additive commutative group and a $K$-module;

then for every $K$-linear map

$$
P:U\to \operatorname{Hom}_K(Xm,K),
$$

equivalently a $K$-bilinear form $P:U\times Xm\to K$, every $K$-linear map

$$
B:U\to \operatorname{Hom}_K(E,K),
$$

equivalently a $K$-bilinear form $B:U\times E\to K$, every $K$-linear map $pr:Xm\to Zp$, every $K$-submodule $Z\subseteq Zp$, every $K$-linear map $\iota:Zp\to E$, every unit $\zeta\in O^\times$, every $O$-submodule $N\subseteq U$, every $O$-submodule $Mt\subseteq Xm$, every set $abelian_2\subseteq Zp$, every $\varpi\in O$, and every integer $s$, the following hypotheses imply the stated conclusion.

The hypotheses, in order, are:
1. $\varpi$ is irreducible in $O$.
2. For all $\varphi\in U$ and $F\in Xm$, if $pr(F)\in Z$, then

$$
P(\varphi,F)=\zeta\cdot B(\varphi,\iota(pr(F)))
$$

in $K$, where $\zeta$ is identified with its image under the algebra map $O\to K$.
3. For all $\varphi\in N$ and $F\in Mt$, there exists $o\in O$ such that

$$
P(\varphi,F)=\varpi^s\cdot o
$$

in $K$, where $\varpi$ and $o$ are identified with their images under the algebra map $O\to K$, and $s\in\mathbb Z$ is the integer exponent.
4. For all $l\in abelian_2$, one has $l\in Z$, and there exists $F\in Mt$ such that $pr(F)=l$.

Under these hypotheses, the conclusion is: for all $\varphi\in N$ and all $l\in abelian_2$, there exists $o\in O$ such that

$$
B\big(\varpi^{-s}\cdot \varphi,\ \iota(l)\big)=o
$$

in $K$, where $\varpi^{-s}$ denotes the image in $K$ of $\varpi$ raised to the integer power $-s$, and the scalar multiplication $\varpi^{-s}\cdot\varphi$ is the $K$-module action on $U$.

## D5. `Formalism.LatticeIndexTer.LogProductFormula`

`LogProductFormula` is the proposition:

For every type $L$ in `Type` with a field structure and a number-field structure, and for every $x\in L$, if $x\ne 0$, then

$$
\sum_{\sigma:L\to\mathbb C}\log\|\sigma(x)\|
=
\sum_{\mathfrak p}^{\mathrm{fs}}
\left(\operatorname{count}_{L,\mathfrak p}(I_x):\mathbb R\right)
\cdot
\log\left(\operatorname{absNorm}(\mathfrak p.asIdeal):\mathbb R\right),
$$

where:
- the left sum is over all ring homomorphisms $\sigma:L\to\mathbb C$, and $\|\cdot\|$ is the complex norm;
- $R_L$ denotes `NumberField.RingOfIntegers L`;
- $I_x$ is the principal fractional ideal

$$
I_x=\operatorname{spanSingleton}\big(\operatorname{nonZeroDivisors}(R_L),x\big);
$$

- the right sum is a finite-support sum over all height-one prime spectra $\mathfrak p$ of `IsDedekindDomain.HeightOneSpectrum R_L`;
- $\operatorname{count}_{L,\mathfrak p}(I_x)$ is the integer count of $\mathfrak p$ in the fractional ideal $I_x$, coerced to a real number;
- $\mathfrak p.asIdeal$ is the underlying ideal of $\mathfrak p$, and `Ideal.absNorm` is its absolute norm, coerced to a real number;
- $\log$ is `Real.log`.
