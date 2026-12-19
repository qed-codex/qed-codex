---
module: "src/Lemmata/GeneralBFactLeftForm/Imports.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

For an antitone finite real sequence, the indices at which the sequence is at least a given threshold form an initial segment. The main theorem makes this precise: the term at index \(j\) is at least \(\theta\) exactly when more than \(j\) indices have terms at least \(\theta\).

<!-- lean: Bl.general_b_fact_left_form.goal1 -->
**Theorem 1 (Threshold index for an antitone finite sequence).** Let \(n\) be a natural number, let \(f\) be an antitone real-valued function on the index set \(\{0,\ldots,n-1\}\), let \(\theta\) be a real number, and let \(j\in\{0,\ldots,n-1\}\). Define
\[
S_\theta=\{i\in\{0,\ldots,n-1\}:\theta\le f(i)\}.
\]
Then
\[
\theta\le f(j)\quad\Longleftrightarrow\quad j<\operatorname{card}(S_\theta),
\]
where \(j\) is identified with its underlying natural number.

*Proof.* Antitone means that if \(i\le j\), then \(f(j)\le f(i)\).

For the forward implication, assume \(\theta\le f(j)\). If \(i\le j\), then antitonicity gives \(f(j)\le f(i)\), hence \(\theta\le f(i)\). Therefore \(\{0,\ldots,j\}\subseteq S_\theta\). Since \(\{0,\ldots,j\}\) has \(j+1\) elements, it follows that \(\operatorname{card}(S_\theta)\ge j+1\), so \(j<\operatorname{card}(S_\theta)\).

Conversely, suppose \(j<\operatorname{card}(S_\theta)\). If it were not true that \(\theta\le f(j)\), then \(f(j)<\theta\). For every \(i\) with \(j\le i\), antitonicity gives \(f(i)\le f(j)<\theta\), so \(i\notin S_\theta\). Hence every element of \(S_\theta\) is strictly less than \(j\), meaning \(S_\theta\subseteq\{0,\ldots,j-1\}\). The latter set has cardinality \(j\) when \(j>0\), and is empty when \(j=0\). Thus \(\operatorname{card}(S_\theta)\le j\), contradicting \(j<\operatorname{card}(S_\theta)\). Therefore \(\theta\le f(j)\). \(\square\)
