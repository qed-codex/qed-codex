---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/OrbitSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the orbit-sum formula for an invariant function on a finite set with a finite group action. It expresses the average of the function over the whole set as a sum over orbits, where each orbit contributes the value at a chosen representative divided by the size of that representative’s stabilizer. The proof decomposes the finite set into orbits, uses invariance to make the function constant on each orbit, and then applies the orbit-stabilizer theorem.

Let \(H\) be a finite group acting on a finite set \(X\). For \(x\in X\), let \(H\cdot x=\{a\cdot x:a\in H\}\) be its orbit, and let \(\operatorname{Stab}_H(x)=\{a\in H:a\cdot x=x\}\) be its stabilizer. Let \(X/H\) be the set of orbits. For each orbit \(o\in X/H\), let \(r(o)\in X\) be the chosen representative of \(o\). Let \(k\) be a field of characteristic zero and let \(F:X\to k\) be invariant under the action, meaning \(F(a\cdot x)=F(x)\) for all \(a\in H\) and \(x\in X\). All cardinalities below are regarded as elements of \(k\).

<!-- lean: Formalism.ThetaLiftIndependence.orbitSum -->
**Theorem 1 (Orbit sum formula).** Under these hypotheses,
\[
\frac{1}{\lvert H\rvert}\sum_{x\in X}F(x)
=
\sum_{o\in X/H}\frac{1}{\lvert\operatorname{Stab}_H(r(o))\rvert}F(r(o)).
\]

**Proof.** The finite set \(X\) is the disjoint union of its \(H\)-orbits, so
\(\sum_{x\in X}F(x)=\sum_{o\in X/H}\sum_{x\in o}F(x)\).
This uses finiteness of \(X\) to make the sums finite and the group action to partition \(X\) into orbits. For \(x\in o\), there is \(a\in H\) with \(x=a\cdot r(o)\); invariance gives \(F(x)=F(r(o))\). Hence the inner sum equals \(\lvert o\rvert F(r(o))\). By the orbit-stabilizer theorem, which for a finite group \(H\) acting on a set and an element \(y\) states \(\lvert H\cdot y\rvert\,\lvert\operatorname{Stab}_H(y)\rvert=\lvert H\rvert\), applied to \(y=r(o)\), we have \(\lvert o\rvert\,\lvert\operatorname{Stab}_H(r(o))\rvert=\lvert H\rvert\). Since \(k\) has characteristic zero, the positive integers \(\lvert o\rvert\), \(\lvert\operatorname{Stab}_H(r(o))\rvert\), and \(\lvert H\rvert\) are nonzero in \(k\). Therefore
\(\frac{1}{\lvert H\rvert}\sum_{x\in X}F(x)
=
\sum_{o\in X/H}\frac{\lvert o\rvert}{\lvert H\rvert}F(r(o))
=
\sum_{o\in X/H}\frac{1}{\lvert\operatorname{Stab}_H(r(o))\rvert}F(r(o))\),
as required. The field structure supplies the division by these nonzero cardinalities. \(\square\)
