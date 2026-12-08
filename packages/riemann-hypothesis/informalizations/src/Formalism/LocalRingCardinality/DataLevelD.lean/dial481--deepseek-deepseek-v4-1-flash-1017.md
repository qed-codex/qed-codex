---
module: "src/Formalism/LocalRingCardinality/DataLevelD.lean"
declarations: ["Formalism.BasicNotions.LevelData"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e2f911c06248a68d70bc72514d99e26a49575e6835051dff40bf5440aeef5041", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module is contained in the namespace `Formalism.BasicNotions`. It has no ambient variables or sections. It contains a single definition, `Formalism.BasicNotions.LevelData`. The source declares it as a plain `def`, not as a theorem, and does not add a `noncomputable` modifier. Its only explicit parameter is a datum `D` of type `Formalism.BasicNotions.D7`; `D7` itself lies in `Type 1`.

Inside the body, the definition locally installs the instance `D.host.cmStar` as the `StarRing` structure on `D.host.E`. This is the CM star-ring instance attached to the host. All other field, number-field, algebra, finiteness, and related assumptions needed by the `ColLevel` structure are supplied by the fields of `D` and `D.host`.

## D1. `Formalism.BasicNotions.LevelData`

For each explicit parameter `D : Formalism.BasicNotions.D7`, the declaration defines a type `Formalism.BasicNotions.LevelData D`, lying in `Type 1`. It is not a proposition. A term of this type is exactly a dependent function assigning, to every word `u : D.what₂.Word`, a `Formalism.BasicNotions.ColLevel` with the following parameters, in order:

- the rank data is `D.R`;
- the base field is `D.host.F`, with its field and number-field structures;
- the extension field is `D.host.E`, with its field and number-field structures;
- the `StarRing` structure on `D.host.E` is the locally installed instance `D.host.cmStar`;
- the algebra structure of `D.host.E` over `D.host.F` is the one carried by the host data;
- the spaces are `D.sp`;
- the two global primes are `D.host.g : Fin 2 → ℕ`;
- the index type is `D.what₂.Tau`, equipped with the `Fintype` instance carried by the rows data `D.what₂`;
- the parameter map from indices to `HCParam D.R` is `D.hcW u`;
- the column chain is `(D.mem u).C`;
- the columns-at-`T` datum is `(D.mem u).A`;
- the level lattice datum is `D.clsLat u`.

The last item has the required meaning: for each index `i`, it assigns to each class `c` in `(D.mem u).C.cls i` a submodule of `(D.sp.X i).V` over the ring of integers of `D.host.E`.

Thus `Formalism.BasicNotions.LevelData D` is the type of families of local level data, one `ColLevel` for each word `u` of `D.what₂.Word`, using the corresponding member `D.mem u` and the level lattices `D.clsLat u`. There is no proof component; the declaration constructs a dependent function type.
