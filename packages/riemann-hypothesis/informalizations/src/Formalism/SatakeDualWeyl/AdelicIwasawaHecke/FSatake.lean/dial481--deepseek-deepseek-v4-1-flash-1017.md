---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FSatake.lean"
declarations: ["Formalism.UG.P.fSatake_chiDelta_one", "Formalism.UG.P.fSatake_key", "Formalism.UG.P.fSatake_hAct_sph", "Formalism.UG.P.satake_transform_inert_prime", "Formalism.UG.P.satake_transform_multiplicative"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "90f5b185173f39a112733a6ccc3d1551dfc53ac97c696629987a1c1157a623b1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 5, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.UG.P`, with the namespace `Formalism.UG` opened, and all declarations are in a noncomputable section. It contains only six theorems; there are no new definitions, structures, classes, or instances in this module.

For D2–D4 the following ambient data are fixed implicitly:

- a type $L$, assumed to be a field and to carry a valuation with values in $\mathrm{WithZero}(\mathrm{Multiplicative}(\mathbb Z))$;
- a ring homomorphism $\sigma:L\to L$;
- a natural number $n$.

For D1, the types $X$ and $Y$ are type parameters. For D5–D6 there is no ambient $L,\sigma,n$; all such data are quantified inside the target propositions.

Finite sums are denoted by $\sum^{f}$. For a quotient class $x$, $x_{\mathrm{out}}$ denotes its chosen representative.

---

## D1. `Formalism.UG.P.finsum_mul_eq_sum_over_classes`

Let $X$ and $Y$ be types. The theorem has the following data, in order:

- implicit type parameters $X,Y$;
- a finite set $S\subseteq X$;
- functions $g:X\to\mathbb C$ and $\varphi_v:X\to\mathbb C$;
- a function $c:Y\to\mathbb C$;
- a complex number $\varphi_1$;
- a relation $P:Y\to X\to\mathrm{Prop}$;
- an implicit decidability assumption that every $P(y,x)$ is decidable;
- assumptions
  1. for every $x$, if $g(x)\neq0$, then $x\in S$;
  2. for every $x,y,y'$, if $P(y,x)$ and $P(y',x)$, then $y=y'$;
  3. for every $x,y$, if $P(y,x)$, then $\varphi_v(x)=c(y)\varphi_1$;
  4. for every $x$, if no $y$ satisfies $P(y,x)$, then $\varphi_v(x)=0$.

The conclusion is

$$
\sum_{x:X}^{f} g(x)\varphi_v(x)
=
\left(
\sum_{y:Y}^{f} c(y)\sum_{x:X}^{f} [P(y,x)]\,g(x)
\right)\varphi_1,
$$

where $[P(y,x)]$ is $1$ when $P(y,x)$ holds and $0$ otherwise.

Proof. The proof is classical. First it shows that the support of $x\mapsto g(x)\varphi_v(x)$ is contained in $S$, because a product can be nonzero only when its first factor is nonzero. For each fixed $y$, the inner finite sum over all $X$ is rewritten as a finite sum over $S$. Next it forms the finite set

$$
T=\bigcup_{x\in S}\{y:P(y,x)\}.
$$

This set is finite because the uniqueness assumption makes each set $\{y:P(y,x)\}$ a subsingleton. The outer finite sum over $Y$ is rewritten as a finite sum over $T$. After expanding the product of sums and interchanging the two finite sums, the proof considers each $x\in S$. If there is a $y$ with $P(y,x)$, uniqueness gives a single such $y_0$; all other indicator terms vanish, and the equality follows from $\varphi_v(x)=c(y_0)\varphi_1$. If no such $y$ exists, then $\varphi_v(x)=0$, and every indicator for that $x$ is zero. This proves the stated equality.

---

## D2. `Formalism.UG.P.fSatake_chiDelta_one`

Let $q,m$ be natural numbers, implicit in the statement, and let $\alpha:\mathrm{Fin}(m)\to\mathbb C$ be explicit. With the ambient $L,\sigma,n$, let $\chi_{q,\alpha}$ denote the function `Formalism.UG.chiDeltaU q α` on the subgroup `Formalism.UG.GU σ n`. The theorem states

$$
\chi_{q,\alpha}(1)=1,
$$

where the $1$ on the left is the identity element of `Formalism.UG.GU σ n`.

Proof. The proof unfolds the definition of $\chi_{q,\alpha}$, which is a product over $i:\mathrm{Fin}(m)$. For each factor, it splits on whether $i<n$. In the branch where this holds, the relevant diagonal entry of the identity matrix is $1$, and `Formalism.UG.P.fSatake_ord_one` gives $\operatorname{ordL}(1)=0$, so the factor becomes $\alpha_i^0 q^0=1$. In the other branch the factor is defined to be $1$. Hence the whole product is $1$.

---

## D3. `Formalism.UG.P.fSatake_key`

Let `Formalism.UG.SphericalExistsU` hold, and assume the typeclass `[CompleteSpace L]`. Let $\varpi:L$, $q,m:\mathbb N$ be implicit. The explicit hypotheses are, in order:

1. `Formalism.UG.IsUnramInv ϖ σ q`;
2. $2m\le n$;
3. $n\le 2m+1$;
4. a function $\alpha:\mathrm{Fin}(m)\to\mathbb C$, with the assumption that $\alpha_i\neq0$ for every $i$;
5. a function $h:\mathrm{GU}(\sigma,n)\to\mathbb C$, with the assumption that $h$ belongs to the Hecke module `Formalism.UG.Hecke ℂ (Formalism.UG.KU σ n)`;
6. a function $\varphi:\mathrm{GU}(\sigma,n)\to\mathbb C$, with the assumption that $\varphi$ is spherical of type $(q,\alpha)$, i.e. `Formalism.UG.IsSphericalU q α φ`.

Write $H=\mathrm{GU}(\sigma,n)$ and $K=\mathrm{KU}(\sigma,n)$. The conclusion is

$$
\sum_{x\in H/K}^{f} h(x_{\mathrm{out}})\,\varphi(x_{\mathrm{out}})
=
\operatorname{SatU}(\varpi,q,h,\alpha)\,\varphi(1),
$$

where $\operatorname{SatU}$ denotes `Formalism.UG.SatU ϖ q h α`.

Proof. Using `Formalism.UG.P.isCommensurated_integral_unitary_of_unramified` for the given $\varpi,\sigma,q$, together with the reference theorem `Formalism.UG.P.finite_supp`, the proof obtains that the support of $x\mapsto h(x_{\mathrm{out}})$ on $H/K$ is finite. It then applies D1, `Formalism.UG.P.finsum_mul_eq_sum_over_classes`, with:

- $S$ equal to that finite support;
- $g(x)=h(x_{\mathrm{out}})$;
- $\varphi_v(x)=\varphi(x_{\mathrm{out}})$;
- $\varphi_1=\varphi(1)$;
- 

$$
c(a)=\prod_{i:\mathrm{Fin}(m)}
\alpha_i^{a_i}q^{-a_i(n-1-2i)};
$$

- $P(a,x)$ meaning that the matrix of $x_{\mathrm{out}}$ can be written as

$$
\operatorname{tMat}(\varpi,n,m,a)\,u\,k
$$

for some unipotent $u$ and some $k\in K$.

The hypotheses of D1 are supplied as follows. The finite-support result gives the first assumption. Uniqueness of $a$ for fixed $x$ is given by `Formalism.UG.P.fSatake_cell_unique`, using the unramified hypothesis and $2m\le n$. The equality $\varphi_v(x)=c(a)\varphi_1$ on the predicate is given by `Formalism.UG.P.fSatake_phi_cell`. Finally, if no such $a$ exists, then $x$ has no decomposition $bk$ with $b$ Borel and $k\in K$; otherwise `Formalism.UG.P.fSatake_cell_exists` would produce such an $a$. Therefore `Formalism.UG.P.fSatake_vanish`, using the spherical-existence hypothesis and the assumptions on $\alpha$, gives $\varphi(x_{\mathrm{out}})=0$. Applying D1 and comparing with the definition of $\operatorname{SatU}$ gives the stated identity.

---

## D4. `Formalism.UG.P.fSatake_hAct_sph`

Let $q,m:\mathbb N$, $\alpha:\mathrm{Fin}(m)\to\mathbb C$, and $h:\mathrm{GU}(\sigma,n)\to\mathbb C$ be implicit. Assume:

1. $h$ belongs to `Formalism.UG.Hecke ℂ (Formalism.UG.KU σ n)`;
2. $\varphi:\mathrm{GU}(\sigma,n)\to\mathbb C$ is spherical of type $(q,\alpha)$, i.e. `Formalism.UG.IsSphericalU q α φ`.

The conclusion is that the function

$$
g\longmapsto \operatorname{hAct}_{K}(h,\varphi)(g)
$$

is also spherical of type $(q,\alpha)$. In the notation of the reference material, this is

$$
\texttt{IsSphericalU }q\,\alpha\,
\bigl(\texttt{hAct }K\,h\,\varphi\bigr).
$$

Proof. The proof unfolds the definition of sphericality and fixes $b,g,k\in H$ with $b$ Borel and $k\in K$. It first notes that the identity element of $H$ is Borel. Using sphericality of $\varphi$ at the identity Borel element and D2, it obtains right $K$-invariance:

$$
\varphi(y\kappa)=\varphi(y)
$$

for all $y\in H$ and $\kappa\in K$. Using sphericality of $\varphi$ again with the right factor equal to $1$, it obtains the Borel transformation rule

$$
\varphi(by)=\chi_{q,\alpha}(b)\varphi(y).
$$

From the Hecke assumption it extracts bi-invariance of $h$. The proof then unfolds $\operatorname{hAct}$, which is the finite sum

$$
\sum_{x\in H/K}^{f} h(x_{\mathrm{out}})\varphi(bgk\,x_{\mathrm{out}}).
$$

It rewrites $bgk\,x_{\mathrm{out}}$ as $b(g(kx_{\mathrm{out}}))$, applies the Borel transformation rule, and pulls the scalar $\chi_{q,\alpha}(b)$ out of the finite sum. It remains to compare the sum involving $kx_{\mathrm{out}}$ with the original sum. This is done by changing variables in the quotient under the action of $k$. Using `Formalism.UG.P.out_smul`, one writes

$$
\mathrm{out}(k\cdot x)=k\,x_{\mathrm{out}}\,\kappa
$$

for some $\kappa\in K$. Bi-invariance of $h$ gives $h(kx_{\mathrm{out}}\kappa)=h(x_{\mathrm{out}})$, and right $K$-invariance of $\varphi$ removes $\kappa$ from the argument of $\varphi$. Thus the two finite sums agree, and the required spherical transformation law follows.

---

## D5. `Formalism.UG.P.satake_transform_inert_prime`

The theorem has one explicit hypothesis:

$$
\texttt{Formalism.UG.SphericalExistsU}.
$$

Its conclusion is the proposition

$$
\texttt{Formalism.UG.SatakeInert}.
$$

Proof. The proof unfolds `Formalism.UG.SatakeInert` and introduces all of its universally quantified data: the field $L$, its valuation, the completeness assumption, the element $\varpi$, the map $\sigma$, the natural numbers $q,n,m$, the unramified hypothesis, the inequalities $2m\le n$ and $n\le 2m+1$, the character $\alpha$ with nonzero components, the Hecke function $h$, and a spherical function $\varphi$.

From the spherical-existence hypothesis it obtains a spherical function $\varphi_0$ together with the uniqueness property that every spherical function of type $(q,\alpha)$ is a scalar multiple of $\varphi_0$, the scalar being its value at the identity. It applies D4, `Formalism.UG.P.fSatake_hAct_sph`, to conclude that $\operatorname{hAct}_K(h,\varphi)$ is spherical. Applying the uniqueness property to this function and to $\varphi$ expresses both as scalar multiples of $\varphi_0$. The value at the identity of $\operatorname{hAct}_K(h,\varphi)$ is computed by D3, `Formalism.UG.P.fSatake_key`:

$$
\operatorname{hAct}_K(h,\varphi)(1)
=
\operatorname{SatU}(\varpi,q,h,\alpha)\,\varphi(1).
$$

Combining these expressions and comparing pointwise gives

$$
\operatorname{hAct}_K(h,\varphi)
=
\operatorname{SatU}(\varpi,q,h,\alpha)\bullet\varphi,
$$

which is exactly the assertion of `Formalism.UG.SatakeInert` for the introduced data.

---

## D6. `Formalism.UG.P.satake_transform_multiplicative`

The theorem has one explicit hypothesis:

$$
\texttt{Formalism.UG.SphericalExistsU}.
$$

Its conclusion is the proposition

$$
\texttt{Formalism.UG.SatMul}.
$$

Proof. The proof unfolds `Formalism.UG.SatMul` and introduces all of its data: the field $L$, its valuation, the completeness assumption, $\varpi$, $\sigma$, $q,n,m$, the unramified hypothesis, the inequalities $2m\le n$ and $n\le 2m+1$, the character $\alpha$ with nonzero components, and two Hecke functions $h_1,h_2$ in the Hecke module for $K=\mathrm{KU}(\sigma,n)$ over $\mathbb C$.

From the spherical-existence hypothesis it obtains a spherical function $\varphi_0$ with $\varphi_0(1)=1$. It applies D5, `Formalism.UG.P.satake_transform_inert_prime`, to obtain the `SatakeInert` property for the current data. It unpacks the Hecke assumptions into bi-invariance and finite double-coset support. Using the reference results `Formalism.UG.P.conv_biInv` and `Formalism.UG.P.conv_finDosetSupp`, together with `Formalism.UG.P.isCommensurated_integral_unitary_of_unramified`, it shows that the convolution $h_1*h_2$ again belongs to the Hecke module.

The proof also shows that $\varphi_0$ lies in the space `Formalism.UG.AMF` for the trivial subgroup and the trivial representation: the condition reduces to right $K$-invariance of $\varphi_0$, which follows from its spherical property and D2. The reference theorem `Formalism.UG.P.hecke_act_mul` then gives the associativity identity for the Hecke action:

$$
h_1\cdot(h_2\cdot\varphi_0)
=
(h_1*h_2)\cdot\varphi_0.
$$

Since $\varphi_0$ is spherical, the scalar multiple

$$
\operatorname{SatU}(\varpi,q,h_2,\alpha)\bullet\varphi_0
$$

is again spherical. Applying D5 three times rewrites the three Hecke actions in the preceding identity as multiplication by the corresponding `SatU` scalars. Evaluating the resulting pointwise equality at the identity and using $\varphi_0(1)=1$ yields

$$
\operatorname{SatU}(\varpi,q,h_1*h_2,\alpha)
=
\operatorname{SatU}(\varpi,q,h_1,\alpha)\,
\operatorname{SatU}(\varpi,q,h_2,\alpha).
$$

This is precisely the assertion of `Formalism.UG.SatMul` for the introduced data.
