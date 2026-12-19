---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/BoundsChain.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

For a number field $K$ and a height-one spectrum $w$ of the ring of integers $\mathcal O_K$, let $I$ be the ideal represented by $w$ and let $d=[K:\mathbb Q]$. The logarithmic weight of $w$ is
$$
\Lambda(w)=\frac{\log N(I)}{d},
$$
where $N(I)$ is the absolute norm of $I$, viewed as a natural number and then as a real number. The main result is that this logarithmic weight is always nonnegative. The argument is elementary: the numerator is the logarithm of a natural number, hence nonnegative in the formal convention that $\log 0=0$, and the denominator is a natural-number cast, hence nonnegative.

<!-- lean: Formalism.DivisionValues.lw_nonneg' -->
**Theorem 1 (Nonnegativity of the logarithmic weight).** Let $K$ be a field that is a number field, and let $w$ be a height-one spectrum of its ring of integers $\mathcal O_K$. Then
$$
\Lambda(w)\ge 0.
$$

*Proof.* By definition, $\Lambda(w)=\log N(I)/d$, where $N(I)$ is a natural number and $d=[K:\mathbb Q]$ is a natural number. The real logarithm of a natural number is nonnegative, so $\log N(I)\ge0$. The real cast of the natural number $d$ is nonnegative, and indeed positive for a number field. Therefore the quotient of the nonnegative numerator by the nonnegative denominator is nonnegative, giving $\Lambda(w)\ge0$. The field and number-field hypotheses provide the ring of integers, the height-one spectrum, and the finite degree $d$ used in the definition.
