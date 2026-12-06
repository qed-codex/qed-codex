---
module: "src/Formalism/RealPlaceAnalysis/QuotientSettingHolds.lean"
declarations: ["Formalism.REAL.kHaar", "Formalism.REAL.kExp", "Formalism.REAL.genExp", "Formalism.REAL.rdExtV", "Formalism.REAL.rdLeftV", "Formalism.REAL.rdSmoothV", "Formalism.REAL.rdLinV", "Formalism.REAL.rdBracketV", "Formalism.REAL.eabGlV", "Formalism.REAL.rdVPair", "Formalism.REAL.ecSumV", "Formalism.REAL.kWtOrth", "Formalism.REAL.kLow", "Formalism.REAL.kCasSpan", "Formalism.REAL.kOrth", "Formalism.REAL.kHiUniq", "Formalism.REAL.kHiExist", "Formalism.REAL.kIrr", "Formalism.REAL.kDecomp", "Formalism.REAL.kIsoSplit", "Formalism.REAL.kWtBound", "Formalism.REAL.kCasBound", "Formalism.REAL.casOnCyc", "Formalism.REAL.pfilFacts", "Formalism.REAL.arrModule", "Formalism.REAL.thetaFil", "Formalism.REAL.hVCoeff", "Formalism.REAL.typesSplit", "Formalism.REAL.casArr", "Formalism.REAL.omSymSlice", "Formalism.REAL.nStable", "Formalism.REAL.omPlus", "Formalism.REAL.nPos"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c2fb4ab3b26f5e06cea58936ecd4644dccf278c9fb0cf235148859622bbe74f7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 0, "verified": 33, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.REAL`. It introduces no ambient variables, no section hypotheses, no notation, no structures, no definitions, and no noncomputable definitions. Every declaration in the module is a closed theorem with no explicit arguments and no explicit hypotheses; each theorem has as its type one of the propositions defined in the reference material. The declarations are proof aliases or short combinations of earlier proof aliases; they introduce no new data. Universe parameters are not declared on these theorem declarations.

### D1. `Formalism.REAL.kHaar`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KHaar`.

Proof: this is exactly the reference theorem `Formalism.REAL.compact_haar_holds`, whose type is `Formalism.REAL.KHaar`. No earlier declaration of this module is used.

### D2. `Formalism.REAL.kExp`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KExp`.

Proof: this is exactly the reference theorem `Formalism.REAL.compact_exponential_surjective`, whose type is `Formalism.REAL.KExp`. No earlier declaration of this module is used.

### D3. `Formalism.REAL.genExp`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.GenExp`.

Proof: apply the reference theorem `Formalism.REAL.genExp_of` to the earlier theorem D2, `Formalism.REAL.kExp`. The reference result has hypothesis `Formalism.REAL.KExp` and conclusion `Formalism.REAL.GenExp`.

### D4. `Formalism.REAL.rdExtV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.RdExtV`.

Proof: this is exactly the reference theorem `Formalism.REAL.vector_right_derivative_extends`, whose type is `Formalism.REAL.RdExtV`. No earlier declaration of this module is used.

### D5. `Formalism.REAL.rdLeftV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.RdLeftV`.

Proof: this is exactly the reference theorem `Formalism.REAL.vector_right_derivative_left_invariant`, whose type is `Formalism.REAL.RdLeftV`. No earlier declaration of this module is used.

### D6. `Formalism.REAL.rdSmoothV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.RdSmoothV`.

Proof: apply the reference theorem `Formalism.REAL.rdSmoothV_of` to the earlier theorem D4, `Formalism.REAL.rdExtV`. The reference result has hypothesis `Formalism.REAL.RdExtV` and conclusion `Formalism.REAL.RdSmoothV`.

### D7. `Formalism.REAL.rdLinV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.RdLinV`.

Proof: apply the reference theorem `Formalism.REAL.rdLinV_of` to the earlier theorem D4, `Formalism.REAL.rdExtV`. The reference result has hypothesis `Formalism.REAL.RdExtV` and conclusion `Formalism.REAL.RdLinV`.

### D8. `Formalism.REAL.rdBracketV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.RdBracketV`.

Proof: apply the reference theorem `Formalism.REAL.rdBracketV_of` to the earlier theorem D4, `Formalism.REAL.rdExtV`, and the earlier theorem D6, `Formalism.REAL.rdSmoothV`. The reference result has hypotheses `Formalism.REAL.RdExtV` and `Formalism.REAL.RdSmoothV`, and conclusion `Formalism.REAL.RdBracketV`.

### D9. `Formalism.REAL.eabGlV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.EabGlV`.

Proof: apply the reference theorem `Formalism.REAL.eabGlV_of` to the earlier theorem D7, `Formalism.REAL.rdLinV`, the earlier theorem D8, `Formalism.REAL.rdBracketV`, and the earlier theorem D6, `Formalism.REAL.rdSmoothV`. The reference result has hypotheses `Formalism.REAL.RdLinV`, `Formalism.REAL.RdBracketV`, and `Formalism.REAL.RdSmoothV`, and conclusion `Formalism.REAL.EabGlV`.

### D10. `Formalism.REAL.rdVPair`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.RdVPair`.

Proof: apply the reference theorem `Formalism.REAL.rdVPair_of` to the earlier theorem D4, `Formalism.REAL.rdExtV`. The reference result has hypothesis `Formalism.REAL.RdExtV` and conclusion `Formalism.REAL.RdVPair`.

### D11. `Formalism.REAL.ecSumV`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.EcSumV`.

Proof: apply the reference theorem `Formalism.REAL.ecSumV_of` to the earlier theorem D7, `Formalism.REAL.rdLinV`. The reference result has hypothesis `Formalism.REAL.RdLinV` and conclusion `Formalism.REAL.EcSumV`.

### D12. `Formalism.REAL.kWtOrth`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KWtOrth`.

Proof: this is exactly the reference theorem `Formalism.REAL.compact_weight_orthogonal`, whose type is `Formalism.REAL.KWtOrth`. No earlier declaration of this module is used.

### D13. `Formalism.REAL.kLow`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KLow`.

Proof: this is exactly the reference theorem `Formalism.REAL.compact_lowering_holds`, whose type is `Formalism.REAL.KLow`. No earlier declaration of this module is used.

### D14. `Formalism.REAL.kCasSpan`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KCasSpan`.

Proof: this is exactly the reference theorem `Formalism.REAL.compact_casimir_span_holds`, whose type is `Formalism.REAL.KCasSpan`. No earlier declaration of this module is used.

### D15. `Formalism.REAL.kOrth`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KOrth`.

Proof: apply the reference theorem `Formalism.REAL.kOrth_of` to the earlier theorem D13, `Formalism.REAL.kLow`, and the earlier theorem D12, `Formalism.REAL.kWtOrth`. The reference result has hypotheses `Formalism.REAL.KLow` and `Formalism.REAL.KWtOrth`, and conclusion `Formalism.REAL.KOrth`.

### D16. `Formalism.REAL.kHiUniq`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KHiUniq`.

Proof: apply the reference theorem `Formalism.REAL.kHiUniq_of` to the earlier theorem D13, `Formalism.REAL.kLow`, the earlier theorem D12, `Formalism.REAL.kWtOrth`, and the earlier theorem D15, `Formalism.REAL.kOrth`. The reference result has hypotheses `Formalism.REAL.KLow`, `Formalism.REAL.KWtOrth`, and `Formalism.REAL.KOrth`, and conclusion `Formalism.REAL.KHiUniq`.

### D17. `Formalism.REAL.kHiExist`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KHiExist`.

Proof: this is exactly the reference theorem `Formalism.REAL.highestWeightExists_holds`, whose type is `Formalism.REAL.KHiExist`. No earlier declaration of this module is used.

### D18. `Formalism.REAL.kIrr`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KIrr`.

Proof: apply the reference theorem `Formalism.REAL.kIrr_of` to the earlier theorem D17, `Formalism.REAL.kHiExist`, and the earlier theorem D16, `Formalism.REAL.kHiUniq`. The reference result has hypotheses `Formalism.REAL.KHiExist` and `Formalism.REAL.KHiUniq`, and conclusion `Formalism.REAL.KIrr`.

### D19. `Formalism.REAL.kDecomp`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KDecomp`.

Proof: apply the reference theorem `Formalism.REAL.kDecomp_of` to the earlier theorem D17, `Formalism.REAL.kHiExist`, and the earlier theorem D15, `Formalism.REAL.kOrth`. The reference result has hypotheses `Formalism.REAL.KHiExist` and `Formalism.REAL.KOrth`, and conclusion `Formalism.REAL.KDecomp`.

### D20. `Formalism.REAL.kIsoSplit`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KIsoSplit`.

Proof: apply the reference theorem `Formalism.REAL.kIsoSplit_of` to the earlier theorem D19, `Formalism.REAL.kDecomp`, and the earlier theorem D15, `Formalism.REAL.kOrth`. The reference result has hypotheses `Formalism.REAL.KDecomp` and `Formalism.REAL.KOrth`, and conclusion `Formalism.REAL.KIsoSplit`.

### D21. `Formalism.REAL.kWtBound`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KWtBound`.

Proof: apply the reference theorem `Formalism.REAL.kWtBound_of` to the earlier theorem D14, `Formalism.REAL.kCasSpan`. The reference result has hypothesis `Formalism.REAL.KCasSpan` and conclusion `Formalism.REAL.KWtBound`.

### D22. `Formalism.REAL.kCasBound`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.KCasBound`.

Proof: apply the reference theorem `Formalism.REAL.kCasBound_of` to the earlier theorem D19, `Formalism.REAL.kDecomp`, the earlier theorem D14, `Formalism.REAL.kCasSpan`, and the earlier theorem D15, `Formalism.REAL.kOrth`. The reference result has hypotheses `Formalism.REAL.KDecomp`, `Formalism.REAL.KCasSpan`, and `Formalism.REAL.KOrth`, and conclusion `Formalism.REAL.KCasBound`.

### D23. `Formalism.REAL.casOnCyc`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.CasOnCyc`.

Proof: this is exactly the reference theorem `Formalism.REAL.casimir_on_cyclic_holds`, whose type is `Formalism.REAL.CasOnCyc`. No earlier declaration of this module is used.

### D24. `Formalism.REAL.pfilFacts`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.PfilFacts`.

Proof: this is exactly the reference theorem `Formalism.REAL.pfil_facts_hold`, whose type is `Formalism.REAL.PfilFacts`. No earlier declaration of this module is used.

### D25. `Formalism.REAL.arrModule`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.ArrModule`.

Proof: this is exactly the reference theorem `Formalism.REAL.arr_module_facts`, whose type is `Formalism.REAL.ArrModule`. No earlier declaration of this module is used.

### D26. `Formalism.REAL.thetaFil`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.ThetaFil`.

Proof: this is exactly the reference theorem `Formalism.REAL.theta_filtration_holds`, whose type is `Formalism.REAL.ThetaFil`. No earlier declaration of this module is used.

### D27. `Formalism.REAL.hVCoeff`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.HVCoeff`.

Proof: apply the reference theorem `Formalism.REAL.hVCoeff_of` to the earlier theorem D13, `Formalism.REAL.kLow`, the earlier theorem D12, `Formalism.REAL.kWtOrth`, and the earlier theorem D25, `Formalism.REAL.arrModule`. The reference result has hypotheses `Formalism.REAL.KLow`, `Formalism.REAL.KWtOrth`, and `Formalism.REAL.ArrModule`, and conclusion `Formalism.REAL.HVCoeff`.

### D28. `Formalism.REAL.typesSplit`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.TypesSplit`.

Proof: apply the reference theorem `Formalism.REAL.typesSplit_of` to the earlier theorem D27, `Formalism.REAL.hVCoeff`, the earlier theorem D20, `Formalism.REAL.kIsoSplit`, and the earlier theorem D25, `Formalism.REAL.arrModule`. The reference result has hypotheses `Formalism.REAL.HVCoeff`, `Formalism.REAL.KIsoSplit`, and `Formalism.REAL.ArrModule`, and conclusion `Formalism.REAL.TypesSplit`.

### D29. `Formalism.REAL.casArr`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.CasArr`.

Proof: apply the reference theorem `Formalism.REAL.casArr_of` to the earlier theorem D14, `Formalism.REAL.kCasSpan`. The reference result has hypothesis `Formalism.REAL.KCasSpan` and conclusion `Formalism.REAL.CasArr`.

### D30. `Formalism.REAL.omSymSlice`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.OmSymSlice`.

Proof: this is exactly the reference theorem `Formalism.REAL.symmetricSliceMixedCasimir_holds`, whose type is `Formalism.REAL.OmSymSlice`. No earlier declaration of this module is used.

### D31. `Formalism.REAL.nStable`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.NStable`.

Proof: this is exactly the reference theorem `Formalism.REAL.positiveArraysInvariant_holds`, whose type is `Formalism.REAL.NStable`. No earlier declaration of this module is used.

### D32. `Formalism.REAL.omPlus`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.OmPlus`.

Proof: apply the reference theorem `Formalism.REAL.omPlus_of` to the earlier theorem D19, `Formalism.REAL.kDecomp`, the earlier theorem D15, `Formalism.REAL.kOrth`, the earlier theorem D14, `Formalism.REAL.kCasSpan`, the earlier theorem D29, `Formalism.REAL.casArr`, and the earlier theorem D25, `Formalism.REAL.arrModule`. The reference result has hypotheses `Formalism.REAL.KDecomp`, `Formalism.REAL.KOrth`, `Formalism.REAL.KCasSpan`, `Formalism.REAL.CasArr`, and `Formalism.REAL.ArrModule`, and conclusion `Formalism.REAL.OmPlus`.

### D33. `Formalism.REAL.nPos`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.REAL.NPos`.

Proof: apply the reference theorem `Formalism.REAL.nPos_of` to the earlier theorem D29, `Formalism.REAL.casArr`, the earlier theorem D30, `Formalism.REAL.omSymSlice`, and the earlier theorem D32, `Formalism.REAL.omPlus`. The reference result has hypotheses `Formalism.REAL.CasArr`, `Formalism.REAL.OmSymSlice`, and `Formalism.REAL.OmPlus`, and conclusion `Formalism.REAL.NPos`.
