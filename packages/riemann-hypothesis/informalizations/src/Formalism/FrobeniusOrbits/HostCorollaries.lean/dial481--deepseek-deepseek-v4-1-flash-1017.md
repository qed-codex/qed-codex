---
module: "src/Formalism/FrobeniusOrbits/HostCorollaries.lean"
declarations: ["Formalism.FrobeniusOrbits.Final.conj", "Formalism.FrobeniusOrbits.Final.real", "Formalism.FrobeniusOrbits.Final.f1", "Formalism.FrobeniusOrbits.Final.cmType", "Formalism.FrobeniusOrbits.Final.frob", "Formalism.FrobeniusOrbits.Final.splitK", "Formalism.FrobeniusOrbits.Final.efgTwo", "Formalism.FrobeniusOrbits.Final.ramified", "Formalism.FrobeniusOrbits.Final.host_field", "Formalism.FrobeniusOrbits.Final.host_places"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "60fdae3fa7dfd32232f8460c84e12628c03c2a0032bc4a0cc66ff5c9068c3043", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 10, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.FrobeniusOrbits.Final` and opens the namespace `Formalism.FrobeniusOrbits`. There are no ambient variables, no universe parameters, no section assumptions, and no local definitions, structures, classes, instances, or notation. Every declaration listed is a closed theorem with no explicit hypotheses. Its type is a proposition, often one of the propositions defined in the imported namespace `Formalism.FrobeniusOrbits`. No declaration is marked noncomputable.

The theorems refer to imported declarations by their full names in `Formalism.FrobeniusOrbits`, and to earlier theorems in this module by their full names in `Formalism.FrobeniusOrbits.Final`.

## D1. `Formalism.FrobeniusOrbits.Final.conj`

The theorem `Formalism.FrobeniusOrbits.Final.conj` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostConj}.
$$

Its proof applies `Formalism.FrobeniusOrbits.hostConj_of` to the imported theorem `Formalism.FrobeniusOrbits.hostGalois` and then to the imported theorem `Formalism.FrobeniusOrbits.hostGalSpec`.

## D2. `Formalism.FrobeniusOrbits.Final.real`

The theorem `Formalism.FrobeniusOrbits.Final.real` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostReal}.
$$

Its proof applies `Formalism.FrobeniusOrbits.hostReal_of` to `Formalism.FrobeniusOrbits.hostGalois`, then to `Formalism.FrobeniusOrbits.hostGalSpec`, and then to the previously proved theorem `Formalism.FrobeniusOrbits.Final.conj`.

## D3. `Formalism.FrobeniusOrbits.Final.f1`

The theorem `Formalism.FrobeniusOrbits.Final.f1` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.TwoPowerCyclotomicLayerRealSubfieldCharacterization}.
$$

Its proof applies `Formalism.FrobeniusOrbits.real_subfield_of_galois_spec` to the imported theorem `Formalism.FrobeniusOrbits.hostGalSpec`.

## D4. `Formalism.FrobeniusOrbits.Final.cmType`

The theorem `Formalism.FrobeniusOrbits.Final.cmType` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostCMType}.
$$

Its proof applies `Formalism.FrobeniusOrbits.hostCMType_of` to `Formalism.FrobeniusOrbits.hostGalois` and then to `Formalism.FrobeniusOrbits.hostGalSpec`.

## D5. `Formalism.FrobeniusOrbits.Final.frob`

The theorem `Formalism.FrobeniusOrbits.Final.frob` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostFrob}.
$$

Its proof applies `Formalism.FrobeniusOrbits.hostFrob_of` to `Formalism.FrobeniusOrbits.hostGalois` and then to `Formalism.FrobeniusOrbits.hostGalSpec`.

## D6. `Formalism.FrobeniusOrbits.Final.splitK`

The theorem `Formalism.FrobeniusOrbits.Final.splitK` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostSplitK}.
$$

Its proof first constructs a proof of `Formalism.FrobeniusOrbits.HostFrob` by applying `Formalism.FrobeniusOrbits.hostFrob_of` to `Formalism.FrobeniusOrbits.hostGalois` and `Formalism.FrobeniusOrbits.hostGalSpec`. It then applies `Formalism.FrobeniusOrbits.hostSplitK_of` to that proof of `HostFrob`.

## D7. `Formalism.FrobeniusOrbits.Final.efgTwo`

The theorem `Formalism.FrobeniusOrbits.Final.efgTwo` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostEFGTwo}.
$$

Its proof applies `Formalism.FrobeniusOrbits.hostEFGTwo_of` first to the imported theorem `Formalism.FrobeniusOrbits.hostInertia` and then to the imported theorem `Formalism.FrobeniusOrbits.hostDecomp`.

## D8. `Formalism.FrobeniusOrbits.Final.ramified`

The theorem `Formalism.FrobeniusOrbits.Final.ramified` has no hypotheses and asserts

$$
\text{Formalism.FrobeniusOrbits.HostRamified}.
$$

Its proof applies `Formalism.FrobeniusOrbits.hostRamified_of` to the imported theorem `Formalism.FrobeniusOrbits.hostInertia`.

## D9. `Formalism.FrobeniusOrbits.Final.host_field`

The theorem `Formalism.FrobeniusOrbits.Final.host_field` has no hypotheses. Its conclusion is the conjunction, in this order, of the following nineteen propositions:

1. `Formalism.FrobeniusOrbits.HostExample`
2. `Formalism.FrobeniusOrbits.HostGroup`
3. `Formalism.FrobeniusOrbits.HostOrders`
4. `Formalism.FrobeniusOrbits.HostRecip`
5. `Formalism.FrobeniusOrbits.HostFixed`
6. `Formalism.FrobeniusOrbits.HostGalois`
7. `Formalism.FrobeniusOrbits.HostGalSpec`
8. `Formalism.FrobeniusOrbits.HostConj`
9. `Formalism.FrobeniusOrbits.HostReal`
10. `Formalism.FrobeniusOrbits.TwoPowerCyclotomicLayerRealSubfieldCharacterization`
11. `Formalism.FrobeniusOrbits.HostMu`
12. `Formalism.FrobeniusOrbits.HostFrob`
13. `Formalism.FrobeniusOrbits.HostInertia`
14. `Formalism.FrobeniusOrbits.HostUnramEF`
15. `Formalism.FrobeniusOrbits.HostDecomp`
16. `Formalism.FrobeniusOrbits.HostDecompConj`
17. `Formalism.FrobeniusOrbits.HostEFGTwo`
18. `Formalism.FrobeniusOrbits.HostSplitK`
19. `Formalism.FrobeniusOrbits.HostCMType`

The proof is an anonymous constructor whose components, in the same order, are:

1. the imported theorem `Formalism.FrobeniusOrbits.hostExample`,
2. `Formalism.FrobeniusOrbits.hostGroup`,
3. `Formalism.FrobeniusOrbits.hostOrders`,
4. `Formalism.FrobeniusOrbits.hostRecip`,
5. `Formalism.FrobeniusOrbits.hostFixed`,
6. `Formalism.FrobeniusOrbits.hostGalois`,
7. `Formalism.FrobeniusOrbits.hostGalSpec`,
8. the theorem `Formalism.FrobeniusOrbits.Final.conj`,
9. the theorem `Formalism.FrobeniusOrbits.Final.real`,
10. the theorem `Formalism.FrobeniusOrbits.Final.f1`,
11. `Formalism.FrobeniusOrbits.hostMu`,
12. the theorem `Formalism.FrobeniusOrbits.Final.frob`,
13. `Formalism.FrobeniusOrbits.hostInertia`,
14. `Formalism.FrobeniusOrbits.hostUnramEF`,
15. `Formalism.FrobeniusOrbits.hostDecomp`,
16. `Formalism.FrobeniusOrbits.hostDecompConj`,
17. the theorem `Formalism.FrobeniusOrbits.Final.efgTwo`,
18. the theorem `Formalism.FrobeniusOrbits.Final.splitK`,
19. the theorem `Formalism.FrobeniusOrbits.Final.cmType`.

## D10. `Formalism.FrobeniusOrbits.Final.host_places`

The theorem `Formalism.FrobeniusOrbits.Final.host_places` has no hypotheses. Its conclusion is the conjunction, in this order, of the following ten propositions:

1. `Formalism.FrobeniusOrbits.HostThickOrbit`
2. `Formalism.FrobeniusOrbits.HostThickExists`
3. `Formalism.FrobeniusOrbits.HostTops`
4. `Formalism.FrobeniusOrbits.HostProG`
5. `Formalism.FrobeniusOrbits.HostStab`
6. `Formalism.FrobeniusOrbits.HostOrdinary`
7. `Formalism.FrobeniusOrbits.HostUnimodular`
8. `Formalism.FrobeniusOrbits.HostConductor`
9. `Formalism.FrobeniusOrbits.HostEta`
10. `Formalism.FrobeniusOrbits.HostOrbitCountSg`

The proof is an anonymous constructor whose components, in the same order, are the imported theorems `Formalism.FrobeniusOrbits.hostThickOrbit`, `Formalism.FrobeniusOrbits.hostThickExists`, `Formalism.FrobeniusOrbits.hostTops`, `Formalism.FrobeniusOrbits.hostProG`, `Formalism.FrobeniusOrbits.hostStab`, `Formalism.FrobeniusOrbits.hostOrdinary`, `Formalism.FrobeniusOrbits.hostUnimodular`, `Formalism.FrobeniusOrbits.hostConductor`, `Formalism.FrobeniusOrbits.hostEta`, and `Formalism.FrobeniusOrbits.hostOrbitCountSg`.
