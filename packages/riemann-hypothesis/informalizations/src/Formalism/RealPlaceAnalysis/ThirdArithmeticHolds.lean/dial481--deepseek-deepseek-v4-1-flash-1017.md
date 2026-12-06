---
module: "src/Formalism/RealPlaceAnalysis/ThirdArithmeticHolds.lean"
declarations: ["Formalism.REAL.casKHighest", "Formalism.REAL.sumSq", "Formalism.REAL.wdCas", "Formalism.REAL.rhoStd", "Formalism.REAL.omEigen", "Formalism.REAL.uGap", "Formalism.REAL.growthIter", "Formalism.REAL.taylorRadius", "Formalism.REAL.casCentral", "Formalism.REAL.epowCov", "Formalism.REAL.etrCentral", "Formalism.REAL.diagChar", "Formalism.REAL.charId", "Formalism.REAL.qSkewRow", "Formalism.REAL.qSkewCol", "Formalism.REAL.qDetHW", "Formalism.REAL.qDetCentral", "Formalism.REAL.qComatrix"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4c3f5b22b06d6558f07970d078a0aaa98dd58fc819accfa415da374975bbc6ee", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 0, "verified": 18, "wrong": 0}
---

# Setting

The file is contained in the namespace `Formalism.REAL`. It introduces no ambient variables, no assumptions, no notation, no definitions, no structures, no classes, and no instances. Every declaration in the module is a closed theorem whose type is one of the named propositions listed below. None of the declarations is marked noncomputable. The module itself introduces no universe parameters or type variables; all quantification over types occurs inside the referenced propositions. The file is split across several repeated namespace blocks, but all declarations have full names under `Formalism.REAL`.

---

## D1. `Formalism.REAL.casKHighest`

The theorem asserts exactly the proposition `Formalism.REAL.CasKHighest`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.compactCasimirOnHighestWeight_holds`.

---

## D2. `Formalism.REAL.sumSq`

The theorem asserts exactly the proposition `Formalism.REAL.SumSq`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.sumOfSquaresIdentity_holds`.

---

## D3. `Formalism.REAL.wdCas`

The theorem asserts exactly the proposition `Formalism.REAL.WDCas`; it has no explicit arguments at the theorem level.

The proof unfolds `Formalism.REAL.WDCas` and fixes a complex inner-product space $V$, a natural number $n$, a sign map $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, an $n\times n$ family $E$ of complex linear endomorphisms of $V$, a real weight vector $\mu:\mathrm{Fin}\,n\to\mathbb R$, a vector $w\in V$, and assumptions `GlRel E`, `IsUnitary ε E`, and `KHighest ε E μ w`.

Define a modified family $E'$ by

$$
E'_{ab}=\begin{cases}
E_{ab}, & \varepsilon(a)=\varepsilon(b),\\
0, & \varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

First the proof shows that $E'$ is unitary with respect to $\varepsilon$: when $\varepsilon(a)=\varepsilon(b)$, this is exactly the unitary condition for $E$; when $\varepsilon(a)\ne\varepsilon(b)$, both $E'_{ab}$ and $E'_{ba}$ are the zero operator, so the required inner-product identity reduces to $0=0$.

Next it shows

$$
\operatorname{Cas}(E')=\operatorname{CasK}_\varepsilon(E),
\qquad
\operatorname{CasK}_\varepsilon(E')=\operatorname{CasK}_\varepsilon(E).
$$

This is obtained by unfolding both sums and splitting on whether $\varepsilon(a)=\varepsilon(b)$. In each same-sign term the two definitions agree; in each different-sign term the modified family contributes zero.

It then splits the total sum of squared norms:

$$
\sum_{a,b}\|E_{ab}w\|^2
=
\sum_{a,b}\|E'_{ab}w\|^2
+
\sum_{a,b}\begin{cases}
0,&\varepsilon(a)=\varepsilon(b),\\
\|E_{ab}w\|^2,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

This identity is then cast to $\mathbb C$.

Let

$$
C=N(\mu+\rho_C(\varepsilon))-N(\rho_C(\varepsilon)),
$$

where $N(x)=\sum_i x_i^2$ is the square norm of a real vector. The proof uses the reference theorem `Formalism.REAL.sumOfSquaresIdentity_holds` twice. Applied to $E$, it gives an identity for

$$
S:=\sum_{a,b}\|E_{ab}w\|^2
$$

in terms of $\langle w,\operatorname{Cas}(E)w\rangle$ and $\operatorname{CasK}_\varepsilon(E)$. Applied to $E'$, together with the equalities $\operatorname{Cas}(E')=\operatorname{CasK}_\varepsilon(E)$ and $\operatorname{CasK}_\varepsilon(E')=\operatorname{CasK}_\varepsilon(E)$, it simplifies to an identity for

$$
S':=\sum_{a,b}\|E'_{ab}w\|^2.
$$

The proof also invokes the reference theorem `Formalism.REAL.compactCasimirOnHighestWeight_holds`, which says

$$
\operatorname{CasK}_\varepsilon(E)w=C\cdot w.
$$

Using the inner-product identities $\langle w,w\rangle=(\|w\|^2:\mathbb C)$, linearity of the inner product in its second argument, and the relation $2\cdot \operatorname{CasK}-\operatorname{CasK}=\operatorname{CasK}$, the first identity becomes

$$
S=2C\|w\|^2-\langle w,\operatorname{Cas}(E)w\rangle,
$$

while the second becomes

$$
S'=C\|w\|^2.
$$

Together with the splitting identity

$$
S=S'+\sum_{\varepsilon(a)\ne\varepsilon(b)}\|E_{ab}w\|^2,
$$

these three equalities combine by linear combination to give

$$
\langle w,\operatorname{Cas}(E)w\rangle
=
C\|w\|^2-\sum_{\varepsilon(a)\ne\varepsilon(b)}\|E_{ab}w\|^2,
$$

which is exactly the conclusion of `Formalism.REAL.WDCas` after unfolding. The proof does not use the earlier aliases D1 or D2; it calls the two reference theorems directly.

---

## D4. `Formalism.REAL.rhoStd`

The theorem asserts exactly the proposition `Formalism.REAL.RhoStd`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.half_sum_roots_standard`.

---

## D5. `Formalism.REAL.omEigen`

The theorem asserts exactly the proposition `Formalism.REAL.OmEigen`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.omega_eigenvalue_holds`.

---

## D6. `Formalism.REAL.uGap`

The theorem asserts exactly the proposition `Formalism.REAL.UGap`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.unitary_spectral_gap`.

---

## D7. `Formalism.REAL.growthIter`

The theorem asserts exactly the proposition `Formalism.REAL.GrowthIter`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.iteratedGrowthBound_holds`.

---

## D8. `Formalism.REAL.taylorRadius`

The theorem asserts exactly the proposition `Formalism.REAL.TaylorRadius`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.taylorSummable_holds`.

---

## D9. `Formalism.REAL.casCentral`

The theorem asserts exactly the proposition `Formalism.REAL.CasCentral`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.casimir_central_holds`.

---

## D10. `Formalism.REAL.epowCov`

The theorem asserts exactly the proposition `Formalism.REAL.EpowCov`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.generatorPowCovariance_holds`.

---

## D11. `Formalism.REAL.etrCentral`

The theorem asserts exactly the proposition `Formalism.REAL.EtrCentral`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.generatorTraceCentral_holds`.

---

## D12. `Formalism.REAL.diagChar`

The theorem asserts exactly the proposition `Formalism.REAL.DiagChar`; it has no explicit arguments or hypotheses. The proof applies the reference result `Formalism.REAL.diagChar_of` to the reference theorem `Formalism.REAL.generatorPowDiagRecursion_holds`.

---

## D13. `Formalism.REAL.charId`

The theorem asserts exactly the proposition `Formalism.REAL.CharId`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.characteristicIdentity_holds`.

---

## D14. `Formalism.REAL.qSkewRow`

The theorem asserts exactly the proposition `Formalism.REAL.QSkewRow`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.quantumMinorRowSkew_holds`.

---

## D15. `Formalism.REAL.qSkewCol`

The theorem asserts exactly the proposition `Formalism.REAL.QSkewCol`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.quantumMinorColSkew_holds`.

---

## D16. `Formalism.REAL.qDetHW`

The theorem asserts exactly the proposition `Formalism.REAL.QDetHW`; it has no explicit arguments or hypotheses. The proof is the direct reference result `Formalism.REAL.quantumDetHighestWeight_holds`.

---

## D17. `Formalism.REAL.qDetCentral`

The theorem asserts exactly the proposition `Formalism.REAL.QDetCentral`; it has no explicit arguments or hypotheses. The proof applies the reference theorem `Formalism.REAL.qDetCentral_of` to the two reference results `Formalism.REAL.quantumMinorRowSkew_holds` and `Formalism.REAL.quantumMinorColSkew_holds`, in that order.

---

## D18. `Formalism.REAL.qComatrix`

The theorem asserts exactly the proposition `Formalism.REAL.QComatrix`; it has no explicit arguments or hypotheses. The proof applies the reference theorem `Formalism.REAL.qComatrix_of` to the two reference results `Formalism.REAL.quantumMinorRowSkew_holds` and `Formalism.REAL.quantumMinorColSkew_holds`, in that order.
