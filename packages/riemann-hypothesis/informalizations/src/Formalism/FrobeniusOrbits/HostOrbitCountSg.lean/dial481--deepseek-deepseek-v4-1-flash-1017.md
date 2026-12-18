---
module: "src/Formalism/FrobeniusOrbits/HostOrbitCountSg.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces the host orbit count condition, a group-theoretic assertion about the size of the set of positions obtained by repeatedly acting by a specified element and then applying a place-adjusting map. It does not prove the condition; it packages it as a proposition.

For a natural number \(e\), set
\[
G_0=(\mathbb Z^\times)\times(\mathbb Z^\times),
\qquad
H_e=\left(\mathbb Z/2^{e+2}\mathbb Z\right)^\times \big/\langle -1\rangle,
\qquad
G_e=G_0\times H_e .
\]
Thus an element \(g\in G_e\) has a first component \(g_0\in G_0\), which is a pair \((a,b)\in(\mathbb Z^\times)^2\), and a second component \(g_H\in H_e\). Let \(\Psi_e=\{((a,b),h)\in G_e : b=1\}\) be the kernel of the homomorphism \(G_e\to\mathbb Z^\times\) sending \(((a,b),h)\mapsto b\). Set \(c_e=((-1,-1),1)\in G_e\), and define the place map \(p_e\colon G_e\to G_e\) by
\[
p_e(g)=
\begin{cases}
g, & b=1,\\
c_e g, & b\neq 1,
\end{cases}
\]
where \(g_0=(a,b)\). Also let \(\operatorname{ord}\) denote the order of a group element.

<!-- lean: Formalism.FrobeniusOrbits.HostOrbitCountSg -->
**Definition 1 (Host orbit count condition).** The host orbit count condition is the following assertion. For every \(e\in\mathbb N\), every \(\varphi\in G_e\) whose first component satisfies
\[
\varphi_0=(1,-1),
\]
and every \(\tau\in\Psi_e\), one has
\[
\operatorname{ord}(\varphi)
=
\operatorname{lcm}\!\left(2,\operatorname{ord}(\varphi_H)\right),
\]
and the set of all positions
\[
\left\{\,p_e(\varphi^i\tau)\mid i\in\mathbb N\,\right\}
\]
has cardinality equal to \(\operatorname{ord}(\varphi)\).
