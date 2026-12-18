---
module: "src/Formalism/TameInertiaTowers/InvLength.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** This module defines a single proposition, \(\mathrm{InvLength}\), and does not prove it. The proposition asserts that for every natural number \(N\) and every integer \(u\ne 1\), the number of residue classes \(x \in \mathbb{Z}/2^N\mathbb{Z}\) satisfying \((u-1)x \equiv 0 \pmod{2^N}\) equals \(2^{\min(N, v_2(u-1))}\), where \(v_2(u-1)\) denotes the \(2\)-adic valuation of \(u-1\). Equivalently, it gives the cardinality of the kernel of multiplication by \(u-1\) on \(\mathbb{Z}/2^N\mathbb{Z}\), with the exponent governed by the smaller of \(N\) and \(v_2(u-1)\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.InvLength -->
**Definition 1 (Cardinality of the kernel of multiplication by a difference modulo a power of two).** Let \(N \in \mathbb{N}\) and let \(u \in \mathbb{Z}\) with \(u \ne 1\). In the residue class ring \(\mathbb{Z}/2^N\mathbb{Z}\), consider the set
\[
K_{N,u}
=
\left\{
x \in \mathbb{Z}/2^N\mathbb{Z}
: \left((u-1)\bmod 2^N\right)x = 0
\right\}.
\]
The proposition \(\mathrm{InvLength}\) asserts that
\[
|K_{N,u}|
=
2^{\min\left(N,\, v_2(u-1)\right)}
\]
for all such \(N\) and \(u\), where \(|K_{N,u}|\) denotes the cardinality of \(K_{N,u}\) and \(v_2(u-1)\) is the \(2\)-adic valuation of the integer \(u-1\).
