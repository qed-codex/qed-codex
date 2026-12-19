---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CasComm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes the centrality of the Casimir element associated with a matrix satisfying a commutation relation, together with the commutation of its sector-restricted version with entries in the same sector. The central idea is to prove the restricted commutation statement first and then recover the unrestricted Casimir element by taking the Boolean label to be constant.

Let \(A\) be an associative unital ring, not necessarily commutative. Let \(n\) be a natural number and \(I=\{0,\ldots,n-1\}\). Let \(\varepsilon:I\to\{\mathrm{true},\mathrm{false}\}\) be a Boolean labelling of the indices. Let \(E:I\times I\to A\) be an \(I\times I\) matrix with entries \(E_{a b}\in A\). We say that \(E\) satisfies the displayed commutation relation if for all \(a,b,c,d\in I\),
\[
E_{a b}E_{c d}-E_{c d}E_{a b}
= [b=c]E_{a d}-[d=a]E_{c b},
\]
where \([P]\) denotes \(1\) if \(P\) is true and \(0\) if \(P\) is false. Define the Casimir element and the \(\varepsilon\)-restricted Casimir element by
\[
\mathcal C(E)=\sum_{a\in I}\sum_{b\in I}E_{a b}E_{b a},
\qquad
\mathcal K_\varepsilon(E)
=
\sum_{\substack{a,b\in I\\ \varepsilon(a)=\varepsilon(b)}} E_{a b}E_{b a}.
\]
All sums are finite.

<!-- lean: Formalism.REAL.casComm_casK_comm -->
**Theorem 1 (Restricted Casimir commutes with entries of the same sector).** Let \(A\), \(I\), \(\varepsilon\), and \(E\) be as above. Suppose that \(E\) satisfies the displayed commutation relation. If \(c,d\in I\) and \(\varepsilon(c)=\varepsilon(d)\), then
\[
\mathcal K_\varepsilon(E)\,E_{c d}=E_{c d}\,\mathcal K_\varepsilon(E).
\]
The proof is the restricted commutation theorem imported from elsewhere in the development; it uses the displayed relation on \(E\) and the label equality \(\varepsilon(c)=\varepsilon(d)\).

<!-- lean: Formalism.REAL.casimir_central_holds -->
**Theorem 2 (Centrality of the Casimir elements).** Let \(A\), \(I\), \(\varepsilon\), and \(E\) be as above, and suppose that \(E\) satisfies the displayed commutation relation. Then:

1. \(\mathcal C(E)E_{c d}=E_{c d}\mathcal C(E)\) for all \(c,d\in I\).
2. \(\mathcal K_\varepsilon(E)E_{c d}=E_{c d}\mathcal K_\varepsilon(E)\) for all \(c,d\in I\) with \(\varepsilon(c)=\varepsilon(d)\).

Proof. The second assertion is exactly Theorem 1, so it uses the displayed relation and the label equality. For the first assertion, let \(\varepsilon_{\mathrm{true}}:I\to\{\mathrm{true},\mathrm{false}\}\) be the constant labelling with value \(\mathrm{true}\). Theorem 1 applies to \(\varepsilon_{\mathrm{true}}\) for every pair \(c,d\), because \(\varepsilon_{\mathrm{true}}(c)=\varepsilon_{\mathrm{true}}(d)\) always holds. For this labelling, the condition \(\varepsilon_{\mathrm{true}}(a)=\varepsilon_{\mathrm{true}}(b)\) is true for every \(a,b\), so the restricted sum defining \(\mathcal K_{\varepsilon_{\mathrm{true}}}(E)\) is the full double sum defining \(\mathcal C(E)\). Hence \(\mathcal K_{\varepsilon_{\mathrm{true}}}(E)=\mathcal C(E)\), and the commutation statement for \(\mathcal C(E)\) follows from the one for \(\mathcal K_{\varepsilon_{\mathrm{true}}}(E)\). \(\square\)
