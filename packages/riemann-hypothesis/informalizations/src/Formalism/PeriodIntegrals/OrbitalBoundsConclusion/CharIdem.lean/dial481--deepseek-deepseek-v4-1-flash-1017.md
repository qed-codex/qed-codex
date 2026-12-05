---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/CharIdem.lean"
declarations: ["orthogonalCentral"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "45230bdc0ba38778c39db9b9a91767bd7a792c05f7e62e4b0dfe25fb775f8de7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module introduces no ambient variables, namespaces, notation, or assumptions. It contains a single theorem in the root namespace, with no explicit or implicit parameters. The theorem’s conclusion is a proposition, so no universe condition on a type parameter is imposed by the declaration itself. No definitions or instances are introduced.

## D1. `orthogonalCentral`

The theorem `orthogonalCentral` has no hypotheses and no arguments. Its conclusion is exactly the proposition

`PI.CharIdem.CharIdem`.

The proof is a direct application of `PI.CharIdemW.charIdem_of`. That result requires three hypotheses, corresponding to `PI.CharIdemW.Central`, `PI.CharIdemW.Scalar`, and `PI.CharIdemW.MulEq`, and yields `PI.CharIdem.CharIdem`. In the proof these are supplied as follows:

1. The centralness hypothesis is `PI.CharIdemW.central`.
2. The scalar hypothesis is `PI.CharIdemW.scalar`.
3. The multiplication hypothesis is obtained by applying `PI.CharIdemW.mulEq_of` to `PI.CharIdemW.scalar`.

Thus the theorem is proved by combining these three facts through `PI.CharIdemW.charIdem_of`.
