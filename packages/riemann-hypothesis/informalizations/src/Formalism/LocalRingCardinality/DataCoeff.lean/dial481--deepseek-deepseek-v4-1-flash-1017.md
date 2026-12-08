---
module: "src/Formalism/LocalRingCardinality/DataCoeff.lean"
declarations: ["Formalism.BasicNotions.DomWeight", "Formalism.BasicNotions.rhoVec", "Formalism.BasicNotions.hcToWeightQ", "Formalism.BasicNotions.IsIntegralHC", "Formalism.BasicNotions.detPow", "Formalism.BasicNotions.inside₂", "Formalism.BasicNotions.diagGL"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "dad34e7d5436fa03e7e01786f533dd6c7dd977de595a19efbc00ecda84c87937", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 0, "verified": 7, "wrong": 22}
---

# Setting

The module is in the namespace `Formalism.BasicNotions`, with `MvPolynomial` opened, and it is a `noncomputable section`; accordingly, its definitions are noncomputable. No declaration in the module is a theorem or an instance: the module contains one structure and a sequence of definitions, some of which define propositions.

For a natural number $N$, let $\operatorname{Fin} N$ denote the type $\{0,\dots,N-1\}$. For a commutative ring $R$, let

$$
P_N(R)=\text{the multivariate polynomial ring over }R\text{ in variables indexed by }\operatorname{Fin}N\times \operatorname{Fin}N.
$$

Let $\operatorname{GL}_N(R)$ be the general linear group of $N\times N$ matrices over $R$, and let $R^\times$ be the unit group of $R$.

All type parameters written as `Type` in this module are in the lowest universe, i.e. they are not universe-polymorphic. In the `DomWeight` namespace, $N$ is an implicit variable. In the later `Modules` section, $R$ is an explicit type parameter with a commutative ring instance, and $N$ is an explicit natural-number parameter. The declarations after that section again have $N$ implicit when indicated below.

## D1. `Formalism.BasicNotions.DomWeight`

This is a structure parameterized by an explicit natural number $N$. It has two fields, in order:

1. $w : \operatorname{Fin}N \to \mathbb Z$.
2. `anti` : a proof that $w$ is antitone. Explicitly, for all $i,j:\operatorname{Fin}N$, if $i\le j$, then $w(j)\le w(i)$.

Thus a dominant weight is represented by an integer-valued nonincreasing function on $\operatorname{Fin}N$.

## D2. `Formalism.BasicNotions.DomWeight.detShift`

For implicit $N$ and an explicit dominant weight $\lambda:\operatorname{DomWeight}N$, this defines an integer

$$
\operatorname{detShift}(\lambda)=
\begin{cases}
\lambda.w(N-1), & \text{if }0<N,\\
0, & \text{if }N=0.
\end{cases}
$$

Here $N-1$ is the last element of $\operatorname{Fin}N$ when $N>0$.

## D3. `Formalism.BasicNotions.DomWeight.natW`

For implicit $N$ and explicit $\lambda:\operatorname{DomWeight}N$, this defines

$$
\lambda.\operatorname{natW}:\operatorname{Fin}N\to\mathbb N,
\qquad
(\lambda.\operatorname{natW})_i
=
\operatorname{toNat}\bigl(\lambda.w_i-\operatorname{detShift}(\lambda)\bigr),
$$

where $\operatorname{toNat}$ truncates a nonnegative integer to the corresponding natural number and sends negative integers to $0$.

## D4. `Formalism.BasicNotions.DomWeight.dual`

For implicit $N$ and explicit $\lambda:\operatorname{DomWeight}N$, this defines another dominant weight $\lambda^{\mathrm{dual}}:\operatorname{DomWeight}N$. Its underlying function is

$$
(\lambda^{\mathrm{dual}}).w_i
=
-\lambda.w_{\operatorname{rev}(i)},
$$

where $\operatorname{rev}:\operatorname{Fin}N\to\operatorname{Fin}N$ sends $i$ to $N-1-i$. The field `anti` is proved by reversing the order via $\operatorname{rev}$, applying antitonicity of $\lambda.w$, and then negating the resulting inequality.

## D5. `Formalism.BasicNotions.DomWeight.spread`

For implicit $N$ and explicit $\lambda:\operatorname{DomWeight}N$, this defines

$$
\operatorname{spread}(\lambda)=
\begin{cases}
\lambda.w_0-\lambda.w_{N-1}+N, & \text{if }0<N,\\
0, & \text{if }N=0.
\end{cases}
$$

The natural number $N$ is regarded as an integer in the displayed expression.

## D6. `Formalism.BasicNotions.rhoVec`

This has explicit parameters $N:\mathbb N$ and $i:\operatorname{Fin}N$, and defines

$$
\rho_N(i)=\frac{N-1}{2}-i\in\mathbb Q.
$$

Here $N$ and $i$ are regarded as rational numbers.

## D7. `Formalism.BasicNotions.hcToWeightQ`

For implicit $N$ and explicit $hc:\operatorname{Fin}N\to\mathbb Q$, this defines

$$
\operatorname{hcToWeightQ}(hc):\operatorname{Fin}N\to\mathbb Q,
\qquad
i\mapsto hc_i-\rho_N(i).
$$

## D8. `Formalism.BasicNotions.IsIntegralHC`

For implicit $N$ and explicit $hc:\operatorname{Fin}N\to\mathbb Q$, this defines the proposition

$$
\operatorname{IsIntegralHC}(hc)
\quad:\Longleftrightarrow\quad
\forall i:\operatorname{Fin}N,\ \exists z:\mathbb Z,\ 
\operatorname{hcToWeightQ}(hc)_i=z
\text{ in }\mathbb Q.
$$

That is, every value of $\operatorname{hcToWeightQ}(hc)$ is an integer.

## D9. `Formalism.BasicNotions.nablaSq`

This definition has explicit parameters $R$, $N$, and $\lambda:\operatorname{DomWeight}N$, where $R$ is a type with a commutative ring instance. It defines the $R$-submodule

$$
\nabla^2(\lambda)
=
\texttt{Formalism.GradedWeylDivisibility.dualWeyl}(R,N,N,\lambda.\operatorname{natW})
$$

of $P_N(R)$.

## D10. `Formalism.BasicNotions.delSq`

With the same explicit parameters $R,N,\lambda$, this defines the $R$-submodule

$$
\delta^2(\lambda)
=
\texttt{Formalism.GradedWeylDivisibility.weyl}(R,N,N,\mathrm{le\_rfl},\lambda.\operatorname{natW})
$$

of $P_N(R)$. The third argument $N\le N$ is the reflexive inequality.

## D11. `Formalism.BasicNotions.extremal`

With explicit parameters $R,N,\lambda$, this defines the polynomial

$$
\operatorname{extremal}(\lambda)
=
\texttt{Formalism.GradedWeylDivisibility.hw}(R,\mathrm{le\_rfl},\lambda.\operatorname{natW})
\in P_N(R).
$$

## D12. `Formalism.BasicNotions.detPow`

This has explicit parameters $R$, $N$, $g:\operatorname{GL}_N(R)$, and $c:\mathbb Z$, with $R$ a commutative ring. It defines

$$
\operatorname{detPow}(g,c)
=
\bigl((\det g)^c\bigr)\in R,
$$

where $\det g$ is first regarded as a unit in $R^\times$, then raised to the integer power $c$ in the group $R^\times$, and finally coerced back to $R$.

## D13. `Formalism.BasicNotions.sqAct`

This has explicit parameters $R,N,\lambda,g,f$, where $g:\operatorname{GL}_N(R)$ and $f\in P_N(R)$. It defines

$$
\operatorname{sqAct}(\lambda,g,f)
=
\operatorname{detPow}\bigl(g,\operatorname{detShift}(\lambda)\bigr)
\cdot
\texttt{Formalism.GradedWeylDivisibility.rowAct}_{R,N}\bigl(g^T\bigr)(f),
$$

where $g^T$ is the transpose of the underlying matrix of $g$, and the scalar multiplication is by an element of $R$.

## D14. `Formalism.BasicNotions.roundAct`

With the same explicit parameters $R,N,\lambda,g,f$, it defines

$$
\operatorname{roundAct}(\lambda,g,f)
=
\operatorname{detPow}\bigl(g,-\operatorname{detShift}(\lambda)\bigr)
\cdot
\texttt{Formalism.UG.dwAct}_{R,N,N}(g)(f).
$$

Again $g:\operatorname{GL}_N(R)$, $f\in P_N(R)$, and the scalar is in $R$.

## D15. `Formalism.BasicNotions.inside₂`

For explicit $R,N$ and $g:\operatorname{GL}_N(R)$, this constructs an element

$$
\operatorname{inside}_2(g):\operatorname{GL}_N(R).
$$

Its underlying matrix is

$$
((g^{-1})^T),
$$

the transpose of the inverse of $g$ in $\operatorname{GL}_N(R)$, and its inverse matrix field is

$$
g^T.
$$

The two inverse axioms are proved by rewriting products of transposes as transposes of products and simplifying.

## D16. `Formalism.BasicNotions.diagGL`

For explicit $R,N$ and $t:\operatorname{Fin}N\to R^\times$, this constructs the element

$$
\operatorname{diagGL}(t):\operatorname{GL}_N(R)
$$

whose underlying matrix is the diagonal matrix with diagonal entries $t_a\in R$, and whose inverse matrix field is the diagonal matrix with diagonal entries $(t_a)^{-1}$. The two inverse axioms are proved using the multiplication rule for diagonal matrices.

## D17. `Formalism.BasicNotions.normFock`

For implicit $N$, explicit $\lambda:\operatorname{DomWeight}N$, and explicit

$$
f,g\in P_N(\mathbb C),
$$

this defines

$$
\operatorname{normFock}(\lambda,f,g)
=
\frac{
\texttt{Formalism.REAL.fockF}(f,g)
}{
\texttt{Formalism.REAL.fockF}
\bigl(\operatorname{extremal}_{\mathbb C}(\lambda),
\operatorname{extremal}_{\mathbb C}(\lambda)\bigr)
}
\in\mathbb C.
$$

Here $\operatorname{extremal}_{\mathbb C}(\lambda)$ means `extremal ℂ N λ`.

## D18. `Formalism.BasicNotions.normFockQ`

For implicit $N$, explicit $\lambda:\operatorname{DomWeight}N$, and explicit

$$
f,g\in P_N(\mathbb Q),
$$

this defines

$$
\operatorname{normFockQ}(\lambda,f,g)
=
\frac{
\texttt{Formalism.GradedWeylDivisibility.fockQ}(f,g)
}{
\texttt{Formalism.GradedWeylDivisibility.fockQ}
\bigl(\operatorname{extremal}_{\mathbb Q}(\lambda),
\operatorname{extremal}_{\mathbb Q}(\lambda)\bigr)
}
\in\mathbb Q.
$$

Here $\operatorname{extremal}_{\mathbb Q}(\lambda)$ means `extremal ℚ N λ`.

## D19. `Formalism.BasicNotions.colCoeff`

This has explicit parameters $R$, $N$, and $\lambda:\iota\to\operatorname{DomWeight}N$, with $\iota$ implicit and $R$ a commutative ring. It defines a type

$$
\operatorname{colCoeff}(R,N,\lambda)
=
\operatorname{PiTensorProduct}_R
\left(
\tau:\iota \mapsto
\left(\delta^2(\lambda_\tau)\right)
\right),
$$

where each $\delta^2(\lambda_\tau)$ is the underlying type of the $R$-submodule `delSq R N (lam τ)`. There is no finiteness hypothesis on $\iota$.

## D20. `Formalism.BasicNotions.FactNatW`

This defines the proposition asserting that for every $N:\mathbb N$ and every $\lambda:\operatorname{DomWeight}N$:

1. $\lambda.\operatorname{natW}$ is antitone, i.e. for $i\le j$, $(\lambda.\operatorname{natW})_j\le(\lambda.\operatorname{natW})_i$.
2. For every $i:\operatorname{Fin}N$,
   

$$
((\lambda.\operatorname{natW})_i:\mathbb Z)+\operatorname{detShift}(\lambda)
   =
   \lambda.w_i.
$$

3. For every proof $h:0<N$,
   

$$
(\lambda.\operatorname{natW})_{N-1}=0.
$$

## D21. `Formalism.BasicNotions.bridge_round_square`

This defines the proposition asserting that for every commutative ring $R$, every $N:\mathbb N$, every $\lambda:\operatorname{DomWeight}N$, every $g:\operatorname{GL}_N(R)$, and every $f\in P_N(R)$,

$$
\operatorname{roundAct}(\lambda,g,f)
=
\operatorname{sqAct}(\lambda,\operatorname{inside}_2(g),f).
$$

## D22. `Formalism.BasicNotions.FactSqActMul`

This defines the proposition asserting that for every commutative ring $R$, every $N$, every $\lambda:\operatorname{DomWeight}N$, every $g,h:\operatorname{GL}_N(R)$, and every $f\in P_N(R)$, both equalities hold:

$$
\operatorname{sqAct}(\lambda,g h,f)
=
\operatorname{sqAct}(\lambda,g,\operatorname{sqAct}(\lambda,h,f)),
$$

and

$$
\operatorname{roundAct}(\lambda,g h,f)
=
\operatorname{roundAct}(\lambda,g,\operatorname{roundAct}(\lambda,h,f)).
$$

## D23. `Formalism.BasicNotions.FactSqStable`

This defines the proposition asserting that for every commutative ring $R$, every $N$, every $\lambda:\operatorname{DomWeight}N$, and every $g:\operatorname{GL}_N(R)$:

1. For every $f\in\nabla^2(\lambda)$, one has
   

$$
\operatorname{sqAct}(\lambda,g,f)\in\nabla^2(\lambda).
$$

2. For every $f\in\delta^2(\lambda)$, one has
   

$$
\operatorname{sqAct}(\lambda,g,f)\in\delta^2(\lambda).
$$

## D24. `Formalism.BasicNotions.FactSqHighestWeight`

This defines the proposition asserting that for every commutative ring $R$, every $N$, and every $\lambda:\operatorname{DomWeight}N$, two statements hold.

First, for every $t:\operatorname{Fin}N\to R^\times$,

$$
\operatorname{sqAct}\bigl(\lambda,\operatorname{diagGL}(t),
\operatorname{extremal}(\lambda)\bigr)
=
\left(
\prod_{a:\operatorname{Fin}N} t_a^{\lambda.w_a}
\right)
\cdot
\operatorname{extremal}(\lambda),
$$

where the product is taken in $R^\times$, the exponents are integers, and the resulting unit is then coerced to $R$ before scalar multiplication.

Second, for every $g:\operatorname{GL}_N(R)$, if the underlying matrix of $g$ is block upper triangular with respect to the identity order on $\operatorname{Fin}N$ (equivalently, entries strictly below the diagonal vanish) and if every diagonal entry of that matrix is $1$, then

$$
\operatorname{sqAct}(\lambda,g,\operatorname{extremal}(\lambda))
=
\operatorname{extremal}(\lambda).
$$

## D25. `Formalism.BasicNotions.bridge_normFock_extremal`

This defines the proposition asserting that for every $N:\mathbb N$ and every $\lambda:\operatorname{DomWeight}N$,

$$
\operatorname{normFock}
\bigl(\lambda,\operatorname{extremal}_{\mathbb C}(\lambda),
\operatorname{extremal}_{\mathbb C}(\lambda)\bigr)
=
1.
$$

## D26. `Formalism.BasicNotions.FactNormFockUnitary`

This defines the proposition asserting that for every $N$, every $\lambda:\operatorname{DomWeight}N$, and every $g:\operatorname{GL}_N(\mathbb C)$, if the underlying matrix of $g$ belongs to the unitary group of size $N$ over $\mathbb C$, then for every $f,h\in P_N(\mathbb C)$,

$$
\operatorname{normFock}
\bigl(\lambda,\operatorname{roundAct}(\lambda,g,f),
\operatorname{roundAct}(\lambda,g,h)\bigr)
=
\operatorname{normFock}(\lambda,f,h).
$$

## D27. `Formalism.BasicNotions.FactDelDualNabla`

This defines the proposition asserting that for every $N$, every $\lambda:\operatorname{DomWeight}N$, and every $f\in P_N(\mathbb Q)$, if

$$
f\in\nabla^2_{\mathbb Q}(\lambda),
$$

then the following two statements are equivalent:

1. For every $g\in\nabla^2_{\mathbb Z}(\lambda)$, there exists $z:\mathbb Z$ such that
   

$$
\operatorname{normFockQ}
   \bigl(\lambda,f,\operatorname{cast}_{\mathbb Z\to\mathbb Q}(g)\bigr)
   =
   z
   \quad\text{in }\mathbb Q.
$$

   Here $\operatorname{cast}_{\mathbb Z\to\mathbb Q}$ is coefficientwise extension of the integer-to-rational cast, i.e. `map (Int.castRingHom ℚ)`.

2. There exists $f_0\in\delta^2_{\mathbb Z}(\lambda)$ such that
   

$$
\operatorname{cast}_{\mathbb Z\to\mathbb Q}(f_0)=f.
$$

## D28. `Formalism.BasicNotions.NablaMemDeltaLocallyAtLargePrime`

This defines the proposition asserting that for every $N$, every $\lambda:\operatorname{DomWeight}N$, and every natural number $p$, if $p$ is prime and

$$
\operatorname{spread}(\lambda)<p
$$

(with $p$ regarded as an integer), then for every $f\in\nabla^2_{\mathbb Z}(\lambda)$ there exists $c:\mathbb Z$ such that

$$
p\nmid c
$$

and

$$
c\cdot f\in\delta^2_{\mathbb Z}(\lambda).
$$

The scalar multiplication is the natural $\mathbb Z$-module action on the integer polynomial ring.

## D29. `Formalism.BasicNotions.bridge_hc_rho`

This defines the proposition asserting that for every $N:\mathbb N$ and every $hc:\operatorname{Fin}N\to\mathbb Q$, if $hc$ is strictly antitone, meaning

$$
i<j \implies hc_j<hc_i,
$$

and if $\operatorname{IsIntegralHC}(hc)$ holds, then there exists a dominant weight $\lambda:\operatorname{DomWeight}N$ such that for every $i:\operatorname{Fin}N$,

$$
(\lambda.w_i:\mathbb Q)=\operatorname{hcToWeightQ}(hc)_i.
$$

That is, the integer entries of $\lambda$, viewed in $\mathbb Q$, agree with $hc$ shifted by $\rho_N$.
