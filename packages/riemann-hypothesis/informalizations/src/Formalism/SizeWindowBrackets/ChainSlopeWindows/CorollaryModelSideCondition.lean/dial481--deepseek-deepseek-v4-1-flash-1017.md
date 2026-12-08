---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/CorollaryModelSideCondition.lean"
declarations: ["Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.corollary_model_side_condition", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.corollary_final_model"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "30aecfdd16bd880421b1cd422a7f97229f0a283831e8ce9f7b5604385617b067", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is written in the namespace `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas`. It opens `Real` and `Filter`. There are no ambient variables, hypotheses, or universe parameters. All numerical quantities appearing in the declarations are real numbers, i.e. elements of `ℝ`; the theorem statements themselves are propositions. No new definitions, structures, classes, or instances are introduced, and nothing is marked noncomputable.

The module also contains an empty section named `SizeData₂`, inside which the namespace `Formalism.RankGapBounds.WeightedMeanData` is opened. This section contains no declarations and does not affect the two theorems below.

---

## D1. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.corollary_model_side_condition`

This is a closed theorem with no explicit parameters and no hypotheses. Its conclusion is the real inequality

$$
\bigl(0+1+\operatorname{ErrF}(1/8,1,32,5\cdot(1/32)+3\cdot(1/192),2\cdot(1/131072))\bigr)-0
\le 32,
$$

where `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ErrF` is the five-argument real function from the reference material. All constants are real numbers.

Proof outline:

1. It first proves
   

$$
\sqrt{2\cdot(1/131072)}=1/256.
$$

   This is obtained by rewriting the radicand as $(1/256)^2$ and applying `Real.sqrt_sq` with positivity.

2. It next proves
   

$$
\log(1+32/1)\le 6\log 2.
$$

   The right-hand side is rewritten as $\log(2^6)$ using `Real.log_pow`; then `Real.log_le_log` is applied, with positivity and the numerical inequality $1+32/1\le 2^6$ checked by numerical normalization.

3. It invokes the numerical bound `Real.log_two_lt_d9` for $\log 2$.

4. Finally it unfolds `ErrF` and `phi`, rewrites the square root using the first calculation, normalizes numerical constants in the hypothesis and goal, and finishes by linear arithmetic using the logarithm inequality and the bound for $\log 2$.

---

## D2. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.corollary_final_model`

This is a closed theorem with no explicit parameters and no hypotheses. Its conclusion is exactly the proposition
`Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinalModel`
from the reference material. Thus the theorem asserts the existential statement defining `CorFinalModel`.

Proof outline:

The proof constructs the existential witnesses in the order required by `CorFinalModel`:

$$
\begin{aligned}
s &= 0+1+\operatorname{ErrF}(1/8,1,32,\eta_0,e_0'),\\
\mu &= 0,\\
\mathrm{logI} &= 1,\\
\delta &= 1/8,\\
u &= 1,\\
U &= 1,\\
HH &= 32,\\
\eta &= \eta_0=5\cdot(1/32)+3\cdot(1/192),\\
e &= e_0'=2\cdot(1/131072),\\
e_0 &= 1/131072,\\
de &= 1/36864,\\
C_1 &= 3,\\
b &= 1,\\
x &= 2,\\
c &= 5.
\end{aligned}
$$

Before checking the conjuncts, the proof establishes four numerical facts:

1. $2^5=32$, using the real power evaluated at a natural exponent.
2. $2^{-5}=1/32$, using the negative real power rule.
3. $\sqrt{1/36864}=1/192$, by rewriting the radicand as $(1/192)^2$ and applying `Real.sqrt_sq`.
4. $\sqrt{2\cdot(1/131072)}=1/256$, by rewriting the radicand as $(1/256)^2$ and applying `Real.sqrt_sq`.

Then it verifies the conjuncts of `CorFinalModel` for these witnesses:

- $2\le x$, here $2\le 2$, by reflexivity.
- $0\le c$, here $0\le 5$.
- $0<b$, here $0<1$.
- $0<HH$, here $0<32$.
- $HH\le x^c b$, here $32\le 2^5\cdot 1$, using $2^5=32$.
- $0<u$, here $0<1$.
- $u\le U$, here $1\le 1$, by reflexivity.
- $0<\delta$, here $0<1/8$.
- $\delta\le 1/7$, here $1/8\le 1/7$.
- $0<de$, here $0<1/36864$.
- $0<e_0$, here $0<1/131072$.
- $0<C_1$, here $0<3$.
- $x^{-c}\le 1/20$, here $2^{-5}\le 1/20$, using $2^{-5}=1/32$.
- $\eta=5x^{-c}+C_1\sqrt{de}$, here
  

$$
5/32+3/192 = 5\cdot 2^{-5}+3\sqrt{1/36864},
$$

  using $2^{-5}=1/32$ and $\sqrt{1/36864}=1/192$.
- $e=2e_0$, here $2\cdot(1/131072)=2\cdot(1/131072)$, by reflexivity.
- $e\le 1/4$, checked numerically.
- $C_1\sqrt{de}+4\sqrt{2e_0}\le x^{-c}$, here
  

$$
3\sqrt{1/36864}+4\sqrt{2\cdot(1/131072)}\le 2^{-5},
$$

  using the square-root identities and $2^{-5}=1/32$.
- $0\le \mathrm{logI}$, here $0\le 1$.
- $s-\mu\le HH$, here
  

$$
\bigl(0+1+\operatorname{ErrF}(1/8,1,32,\eta_0,e_0')\bigr)-0\le 32,
$$

  which is exactly the result of D1, `corollary_model_side_condition`.
- $s-\mathrm{logI}-\operatorname{ErrF}(\delta,u,HH,\eta,e)=\mu$, which holds by ring arithmetic because $s=1+\operatorname{ErrF}(\delta,u,HH,\eta,e)$, $\mathrm{logI}=1$, and $\mu=0$.

Thus the existential statement `CorFinalModel` is established with the displayed witnesses.
