---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CasKHW.lean"
declarations: ["Formalism.REAL.casKHW_two_rhoC", "Formalism.REAL.casKHW_coef", "Formalism.REAL.casKHW_arith", "Formalism.REAL.compactCasimirOnHighestWeight_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ae21edf44a30bbe983272d27467a3614119203e734a55fcc0fe86a445669b640", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, inside a `noncomputable section`, and it opens `Finset`. Finite sums are therefore sums over finite types, and in this module the indices are always of the form `Fin n`. The type `Fin n` is used with its usual finite linear order. No ambient variables are declared once and for all; each declaration introduces its own parameters. The module uses the previously defined objects `rhoC`, `nsq`, `GlRel`, `KHighest`, `CasK`, and the proposition `CasKHighest` from the reference material. In D3, the space `V` is required to lie in `Type` (that is, Type 0), not in an arbitrary universe. The module contains no notation beyond standard finite-sum notation.

## D1. `Formalism.REAL.casKHW_two_rhoC`

Let $n$ be a natural number (implicit), let $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$ be explicit, and let $a : \mathrm{Fin}\,n$ be explicit. Then, as an identity in $\mathbb R$,

$$
2\,\rho_C(\varepsilon)(a)
=
\sum_{b\in \mathrm{Fin}\,n}
\left(
\mathbf 1_{\{a<b\ \text{and}\ \varepsilon(b)=\varepsilon(a)\}}
-
\mathbf 1_{\{b<a\ \text{and}\ \varepsilon(b)=\varepsilon(a)\}}
\right),
$$

where each indicator is regarded as the real number $1$ or $0$, and $\rho_C$ is the reference function `Formalism.REAL.rhoC`.

The proof rewrites the sum of differences as the difference of the two sums, applies the finite-sum Boolean-counting lemma `Finset.sum_boole` to both sums, so that they become cardinalities of the corresponding filtered finite sets, then unfolds the definition of `rhoC` and finishes by elementary ring manipulation of real numbers.

## D2. `Formalism.REAL.casKHW_coef`

For a natural number $n$ (implicit), an explicit function $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, an explicit function $\mu : \mathrm{Fin}\,n \to \mathbb R$, and explicit indices $a,b : \mathrm{Fin}\,n$, the definition produces a real number

$$
c_{\varepsilon,\mu}(a,b).
$$

Its value is specified as follows. If $\varepsilon(a)\neq \varepsilon(b)$, then $c_{\varepsilon,\mu}(a,b)=0$. If $\varepsilon(a)=\varepsilon(b)$, then:
- if $a=b$, then $c_{\varepsilon,\mu}(a,b)=\mu(a)^2$;
- if $a\neq b$ and $a<b$, then $c_{\varepsilon,\mu}(a,b)=\mu(a)-\mu(b)$;
- otherwise, meaning $\varepsilon(a)=\varepsilon(b)$, $a\neq b$, and not $a<b$, the value is $0$.

Equivalently, the definition is the nested conditional

$$
c_{\varepsilon,\mu}(a,b)
=
\begin{cases}
\mu(a)^2, & \varepsilon(a)=\varepsilon(b)\text{ and }a=b,\\
\mu(a)-\mu(b), & \varepsilon(a)=\varepsilon(b),\ a\neq b,\ a<b,\\
0, & \varepsilon(a)=\varepsilon(b)\text{ and not }(a<b),\\
0, & \varepsilon(a)\neq \varepsilon(b).
\end{cases}
$$

The parameter $n$ is implicit; $\varepsilon,\mu,a,b$ are explicit. There are no additional assumptions.

## D3. `Formalism.REAL.casKHW_term`

Let $V$ be a type in `Type` with an additive commutative group structure and a complex module structure, so $V$ is a complex vector space. Let $n:\mathbb N$ be explicit, let $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, let

$$
E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to \operatorname{End}_{\mathbb C}(V),
$$

let $\mu:\mathrm{Fin}\,n\to\mathbb R$, and let $w\in V$. Assume the reference hypotheses

$$
\mathrm{GlRel}(E)
\qquad\text{and}\qquad
\mathrm{KHighest}(\varepsilon,E,\mu,w).
$$

Then for every $a,b:\mathrm{Fin}\,n$,

$$
\left(
\begin{cases}
E_{ab}E_{ba}, & \varepsilon(a)=\varepsilon(b),\\
0, & \varepsilon(a)\neq \varepsilon(b)
\end{cases}
\right)(w)
=
\bigl(\iota(c_{\varepsilon,\mu}(a,b))\bigr)\, w,
$$

where $E_{ab}$ denotes $E(a,b)$, the product $E_{ab}E_{ba}$ is composition in the endomorphism ring, $c_{\varepsilon,\mu}$ is the coefficient from D2, and $\iota:\mathbb R\to\mathbb C$ is the canonical real-to-complex cast.

The proof unfolds the coefficient $c_{\varepsilon,\mu}$. If $\varepsilon(a)\neq\varepsilon(b)$, both sides are zero. If $\varepsilon(a)=\varepsilon(b)$, the proof splits into the three cases $a<b$, $a=b$, and $b<a$.

- For $a<b$, the commutation relation `GlRel` is applied to the quadruple $(a,b,b,a)$ and then evaluated at $w$. It gives
  

$$
E_{ab}(E_{ba}w)-E_{ba}(E_{ab}w)=E_{aa}w-E_{bb}w.
$$

  The highest-weight hypothesis gives $E_{ab}w=0$, because $a<b$ and $\varepsilon(a)=\varepsilon(b)$. The weight hypothesis gives $E_{aa}w=\mu(a)w$ and $E_{bb}w=\mu(b)w$. Hence $E_{ab}(E_{ba}w)=(\mu(a)-\mu(b))w$, matching the coefficient $\mu(a)-\mu(b)$.

- For $a=b$, the weight hypothesis applied twice gives
  

$$
E_{aa}(E_{aa}w)=E_{aa}(\mu(a)w)=\mu(a)^2 w,
$$

  matching the coefficient $\mu(a)^2$.

- For $b<a$, the highest-weight hypothesis applied to the pair $(b,a)$ gives $E_{ba}w=0$, because $b<a$ and the signs agree. Therefore $E_{ab}(E_{ba}w)=0$, and the coefficient is also $0$ in this case.

## D4. `Formalism.REAL.casKHW_arith`

Let $n$ be a natural number (implicit), let $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$ and $\mu:\mathrm{Fin}\,n\to\mathbb R$ be explicit. Then

$$
\sum_{a\in \mathrm{Fin}\,n}\sum_{b\in \mathrm{Fin}\,n} c_{\varepsilon,\mu}(a,b)
=
\operatorname{nsq}\bigl(\mu+\rho_C(\varepsilon)\bigr)
-
\operatorname{nsq}\bigl(\rho_C(\varepsilon)\bigr),
$$

where $c_{\varepsilon,\mu}$ is the coefficient from D2, the sum $\mu+\rho_C(\varepsilon)$ is pointwise, and `nsq` is the reference squared norm function on real-valued functions.

The proof first establishes, for every pair $a,b$, the pointwise identity

$$
c_{\varepsilon,\mu}(a,b)
=
\mathbf 1_{\{a=b\}}\mu(a)^2
+
\mathbf 1_{\{a<b\ \text{and}\ \varepsilon(b)=\varepsilon(a)\}}\mu(a)
-
\mathbf 1_{\{a<b\ \text{and}\ \varepsilon(a)=\varepsilon(b)\}}\mu(b).
$$

It then sums this identity over all $a,b$ and splits the finite sums using distributivity of sums over addition and subtraction. The diagonal part sums to $\sum_a \mu(a)^2$. The negative off-diagonal part is rearranged by interchanging the two finite sums (`Finset.sum_comm`) into a sum involving the condition $b<a$. For each fixed $a$, the remaining difference of the two $b$-sums is

$$
\mu(a)\cdot 2\rho_C(\varepsilon)(a),
$$

using D1. Thus the double sum becomes

$$
\sum_a \left(\mu(a)^2+2\mu(a)\rho_C(\varepsilon)(a)\right).
$$

Expanding `nsq` as the sum of squares and comparing pointwise with

$$
(\mu(a)+\rho_C(\varepsilon)(a))^2-\rho_C(\varepsilon)(a)^2
$$

finishes the proof by ring manipulation.

## D5. `Formalism.REAL.compactCasimirOnHighestWeight_holds`

This theorem has no parameters. Its conclusion is exactly the reference proposition

$$
\texttt{Formalism.REAL.CasKHighest}.
$$

Unfolded, it says: for every type $V$ in `Type` with an additive commutative group and a complex module structure, every $n:\mathbb N$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, every

$$
E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to\operatorname{End}_{\mathbb C}(V),
$$

every $\mu:\mathrm{Fin}\,n\to\mathbb R$, and every $w\in V$, if

$$
\mathrm{GlRel}(E)
\qquad\text{and}\qquad
\mathrm{KHighest}(\varepsilon,E,\mu,w),
$$

then

$$
\operatorname{CasK}_\varepsilon(E)(w)
=
\left(
\operatorname{nsq}\bigl(\mu+\rho_C(\varepsilon)\bigr)
-
\operatorname{nsq}\bigl(\rho_C(\varepsilon)\bigr)
\right)\, w,
$$

with the real scalar on the right regarded as a complex scalar.

The proof fixes arbitrary $V,n,\varepsilon,E,\mu,w$ satisfying `GlRel E` and `KHighest ε E μ w`. It unfolds the definition of `CasK` and moves the evaluation at $w$ through the finite sums, so that the left-hand side becomes a double sum of terms

$$
\left(
\begin{cases}
E_{ab}E_{ba}, & \varepsilon(a)=\varepsilon(b),\\
0, & \varepsilon(a)\neq \varepsilon(b)
\end{cases}
\right)(w).
$$

It then applies D3 to each summand, replacing it by

$$
\bigl(\iota(c_{\varepsilon,\mu}(a,b))\bigr)\,w.
$$

The resulting double sum of scalar multiples of $w$ is rewritten as one scalar multiple of $w$, with scalar equal to the real double sum of the coefficients $c_{\varepsilon,\mu}(a,b)$. Finally D4 computes that double sum as

$$
\operatorname{nsq}\bigl(\mu+\rho_C(\varepsilon)\bigr)
-
\operatorname{nsq}\bigl(\rho_C(\varepsilon)\bigr).
$$

After normalizing the real-to-complex casts, this gives exactly the required equality.
