---
module: "src/Formalism/RealPlaceAnalysis/StatementD.lean"
declarations: ["Formalism.REAL.rhoS", "Formalism.REAL.OperatorMatrixNormSqBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "40ab7db2e0ecbcc9085d2a703063aad53b85426abc2eb3fe5b352b06a6719c81", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

All declarations are in the namespace `Formalism.REAL`. The module opens `Finset` and is a `noncomputable section`; consequently all three definitions below are noncomputable. There are no ambient section variables. Finite sums are over the finite type $\mathrm{Fin}(n)$, whose elements are ordered by their natural values. Norms are the normed-group norms, and in D2 the type $H$ is required to lie in `Type` (the small universe), not in an arbitrary universe. The expression $H\to_L[\mathbb C]H$ denotes continuous complex-linear endomorphisms of $H$, equipped with the operator norm.

## D1. `Formalism.REAL.rhoS`

This defines, for each explicit natural number parameter $n$, a real-valued function on $\mathrm{Fin}(n)$. For $a\in \mathrm{Fin}(n)$,

$$
\rho_S(n)(a)=\frac{n-1}{2}-a,
$$

where $n$ and $a$ are regarded as real numbers (with $a$ first regarded as its underlying natural number). There are no hypotheses. For $n=0$, this is the empty function.

## D2. `Formalism.REAL.OperatorMatrixNormSqBound`

This defines a proposition. It is the following universal statement.

For every type $H$ in `Type`, with a normed additive commutative group structure and a complex inner-product-space structure over $\mathbb C$, and for every natural number $n$, real numbers $A,p,t$, vector $W'\in H$, functions $x,z:\mathrm{Fin}(n)\to H$, and family

$$
R:\mathrm{Fin}(n)\to \mathrm{Fin}(n)\to \mathcal L_{\mathbb C}(H,H)
$$

of continuous complex-linear endomorphisms of $H$, if the following hypotheses hold, in order:

1. $0<A$;
2. $0\le p$;
3. $0\le t$;
4. $p\le \|W'\|$, where the norm is the norm on $H$;
5. for every $a\in \mathrm{Fin}(n)$,
   

$$
z_a=\sum_{b\in \mathrm{Fin}(n)} R_{ab}(x_b);
$$

6. for every $a,b\in \mathrm{Fin}(n)$,
   

$$
\|R_{ab}\|\le 2n,
$$

   where the norm is the operator norm;
7. 

$$
\frac{A}{2}\|W'\|^2\le \sum_{a\in \mathrm{Fin}(n)}\|z_a\|^2;
$$

8. 

$$
\sum_{b\in \mathrm{Fin}(n)}\|x_b\|^2\le t p,
$$

then

$$
p\le \frac{8n^4 t}{A}.
$$

There are no external parameters to this definition; all variables above are quantified inside the proposition. The two structures on $H$ are typeclass assumptions, while $H,n,A,p,t,W',x,z,R$ are explicitly quantified. No proof is involved; this is a definition of a proposition.

## D3. `Formalism.REAL.DomCas`

This defines a proposition. It is the following universal statement.

For every natural number $n$, every pair of functions

$$
\ell,\mu:\mathrm{Fin}(n)\to\mathbb R,
$$

and every real-valued matrix

$$
c:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathbb R,
$$

if the following hypotheses hold, in order:

1. $\ell$ is antitone, meaning that if $a\le b$ in $\mathrm{Fin}(n)$, then $\ell(b)\le \ell(a)$;
2. $\mu$ is antitone, meaning that if $a\le b$ in $\mathrm{Fin}(n)$, then $\mu(b)\le \mu(a)$;
3. $0\le c_{ab}$ for all $a,b\in\mathrm{Fin}(n)$;
4. as functions $\mathrm{Fin}(n)\to\mathbb R$,
   

$$
\ell-\mu
   =
   \sum_{a\in\mathrm{Fin}(n)}
   \sum_{b\in\mathrm{Fin}(n)}
   \begin{cases}
   c_{ab}\cdot \mathrm{root}(a,b), & a<b,\\
   0, & \text{otherwise},
   \end{cases}
$$

   where subtraction and scalar multiplication are pointwise, $a<b$ is the strict order on $\mathrm{Fin}(n)$, and `root` is `Formalism.REAL.root`;

then

$$
\mathrm{nsq}\bigl(\mu+\rho_S(n)\bigr)
\le
\mathrm{nsq}\bigl(\ell+\rho_S(n)\bigr),
$$

where `nsq` is `Formalism.REAL.nsq`, $\rho_S(n)$ is the function from D1, and addition is pointwise.

There are no external parameters to this definition; all variables above are quantified inside the proposition. No proof is involved; this is a definition of a proposition.
