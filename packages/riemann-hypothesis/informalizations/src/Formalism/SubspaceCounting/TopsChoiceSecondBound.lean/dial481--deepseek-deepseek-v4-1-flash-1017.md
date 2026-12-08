---
module: "src/Formalism/SubspaceCounting/TopsChoiceSecondBound.lean"
declarations: ["Formalism.G0.condProb", "Formalism.G0.TopsChoicePartA", "Formalism.G0.TopsChoiceSecondBound", "Formalism.G0.TopsChoiceThirdBound", "Formalism.G0.SmallCardCondProbBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "67bd7649719ea513f493a6b157071b2fe3405fd45053ba0d3e5737fbd752759c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module opens a noncomputable section and places all declarations in the namespace `Formalism.G0`. There are no additional ambient variables or hypotheses declared once for the whole module; each declaration introduces its own parameters. All natural-number parameters have type $\mathbb N$, all real parameters have type $\mathbb R$, and predicates on finite subsets of $\mathbb N$ are of the form $A : \text{Finset}(\mathbb N) \to \mathrm{Prop}$. No declaration imposes a special universe restriction beyond these types. The definition `Formalism.G0.condProb` uses classical logic internally; the other declarations are Prop-valued definitions in the same noncomputable section.

## D1. `Formalism.G0.condProb`

For natural $n$, real $\delta$, and a predicate $A$ on finite subsets of $\mathbb N$, the definition assigns a real number

$$
\operatorname{condProb}(n,\delta,A)
=
\sum_{T\subseteq \{0,\dots,n-1\}}
\begin{cases}
\delta^{|T|-1}(1-\delta)^{n-|T|}, & \text{if }0\in T\text{ and }A(T),\\
0, & \text{otherwise}.
\end{cases}
$$

Here the sum is over all finite subsets $T$ of the range $\{0,1,\dots,n-1\}$. The exponents $|T|-1$ and $n-|T|$ are natural-number subtractions. The parameters $n,\delta,A$ are all explicit. The definition is noncomputable and uses classical logic to decide the condition in the if-then-else expression.

## D2. `Formalism.G0.TopsChoicePartA`

This declaration defines the proposition asserting the following. For all natural $n$, real $\delta$, and natural $L_2,K$, if

$$
2\le n,\qquad 0\le \delta,\qquad 1\le L_2,\qquad (L_2:\mathbb R)\delta\le 1,
$$

then

$$
\operatorname{condProb}\!\left(n,\delta,\;T\mapsto \neg \operatorname{CondA}(n,T,L_2,K)\right)
\le
n\binom{L_2}{K}\delta^K.
$$

Here $\binom{L_2}{K}$ is the natural binomial coefficient cast to $\mathbb R$, and `Formalism.G0.CondA` is the referenced predicate. All quantifiers and hypotheses occur in the order shown. This is a named proposition definition; no proof is supplied in the module.

## D3. `Formalism.G0.TopsChoiceSecondBound`

This declaration defines the proposition asserting the following. For all natural $n$, real $\delta$, and natural $L_2,r,N_1$, if

$$
2\le n,\qquad n\text{ is even},\qquad 0\le \delta,\qquad 1\le L_2,
$$

$$
(L_2:\mathbb R)\delta\le 1,\qquad 1\le r,\qquad 3r\le N_1,
$$

then

$$
\operatorname{condProb}\!\left(
n,\delta,\;
T\mapsto \neg \operatorname{CondB}(n,T,L_2,r,N_1)\land N_1\le |T|
\right)
\le
n\left(1-\left(\frac12\right)^{3r}(1-L_2\delta)^{3r}\right)^{N_1/(3r)-1}.
$$

The expression $L_2\delta$ is the real product after coercing $L_2$ to $\mathbb R$. The exponent $N_1/(3r)-1$ uses natural division and natural subtraction. `Formalism.G0.CondB` is the referenced predicate. This is a named proposition definition; no proof is supplied.

## D4. `Formalism.G0.TopsChoiceThirdBound`

This declaration defines the proposition asserting the following. For all natural $n$, real $\delta$, and natural $G$, if

$$
2\le n,\qquad 0\le \delta,\qquad \delta\le 1,
$$

then

$$
\operatorname{condProb}\!\left(n,\delta,\;T\mapsto \neg \operatorname{CondC}(n,T,G)\right)
\le
n(1-\delta)^G.
$$

Here `Formalism.G0.CondC` is the referenced predicate. This is a named proposition definition; no proof is supplied.

## D5. `Formalism.G0.SmallCardCondProbBound`

This declaration defines the proposition asserting the following. For all natural $n$, real $\delta$, and natural $N_1$, if

$$
2\le n,\qquad 0\le \delta,\qquad \delta\le 1,
$$

then

$$
\operatorname{condProb}\!\left(n,\delta,\;T\mapsto |T|<N_1\right)
\le
\operatorname{binLower}(n,\delta,N_1).
$$

Here `Formalism.G0.binLower` is the referenced lower binomial-tail expression. This is a named proposition definition; no proof is supplied.
