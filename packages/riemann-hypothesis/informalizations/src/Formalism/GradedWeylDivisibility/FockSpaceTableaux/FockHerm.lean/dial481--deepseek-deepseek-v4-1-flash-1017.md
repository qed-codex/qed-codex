---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockHerm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Fock-Hermitian symmetry theorem: the complex-valued Fock pairing `fockF` on complex multivariate polynomials, defined for any variable set \(\sigma\) and \(f,g \in \mathbb{C}[\sigma]\) by
\[
\operatorname{fockF}(f,g) = \sum_{m \in \operatorname{supp}(f)} f_m \,\overline{g_m} \prod_{k \in \operatorname{supp}(m)} (m(k))!,
\]
is Hermitian. Precisely, for every variable set \(\sigma\) and all complex multivariate polynomials \(f, g \in \mathbb{C}[\sigma]\), the value of the pairing on the ordered pair \((g,f)\) equals the complex conjugate of its value on \((f,g)\).

The proof is a direct specialization of the already established conjugate-symmetry identity for `fockF`. Fixing arbitrary \(\sigma\), \(f\), and \(g\), we apply that identity to the ordered pair \((g,f)\), obtaining
\[
\operatorname{fockF}(g,f)=\overline{\operatorname{fockF}(f,g)}.
\]
