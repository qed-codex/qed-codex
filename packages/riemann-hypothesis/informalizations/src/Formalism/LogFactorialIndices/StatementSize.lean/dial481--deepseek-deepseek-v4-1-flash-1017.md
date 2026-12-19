---
module: "src/Formalism/LogFactorialIndices/StatementSize.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central object is the real function \(u\mapsto u\log u-u\). The note records quantitative estimates for its increments and for differences of sums of its translates along interlacing sequences of real numbers; it also records two inequalities relating row factorials and hook products of Young diagrams. These declarations are definitions of propositions, not proved theorems.

<!-- lean: Formalism.LatticeIndexTer.ph -->
**Definition 1 (The auxiliary function).** Define \(\varphi:\mathbb R\to\mathbb R\) by
\[
\varphi(u)=u\log u-u.
\]
Here \(\log:\mathbb R\to\mathbb R\) denotes the natural logarithm extended to all of \(\mathbb R\) by \(\log 0=0\) and \(\log x=\log|x|\) for \(x<0\) (in particular, \(\varphi(0)=0\)).

<!-- lean: Formalism.LatticeIndexTer.PhIncr -->
**Definition 2 (Increment-estimate proposition).** The increment-estimate proposition is the assertion that for all real \(u,v\),
\[
0\le u,\quad 0\le v,\quad (1\le u\ \text{or}\ 1\le v)
\implies |\varphi(u+v)-\varphi(u)|\le v\log(u+v+2).
\]

<!-- lean: Formalism.LatticeIndexTer.PhIncrFalse -->
**Definition 3 (Unconditional increment-estimate failure proposition).** The unconditional increment-estimate failure proposition is the negation of the assertion that for all nonnegative real \(u,v\), without the additional condition \(1\le u\) or \(1\le v\), the same bound holds:
\[
\neg\left(\forall u,v\in\mathbb R,\ 0\le u\land 0\le v
\implies |\varphi(u+v)-\varphi(u)|\le v\log(u+v+2)\right).
\]

<!-- lean: Formalism.LatticeIndexTer.PhIncrNat -->
**Definition 4 (Natural-number increment-estimate proposition).** The natural-number increment-estimate proposition is the assertion that for all \(m,n\in\mathbb N\),
\[
|\varphi(m+n)-\varphi(m)|\le n\log(m+n+2),
\]
where \(m,n\) are regarded as real numbers in the arguments of \(\varphi\) and on the right-hand side.

<!-- lean: Formalism.LatticeIndexTer.Interlaced -->
**Definition 5 (Interlacing of two real sequences).** Let \(k\in\mathbb N\), let \(c=(c_0,\dots,c_k)\in\mathbb R^{k+1}\), let \(c'=(c'_0,\dots,c'_{k-1})\in\mathbb R^k\), and let \(S\in\mathbb R\). The relation \(\operatorname{Interlaced}(k,c,c',S)\) holds exactly when
\[
0\le c_i\le S\quad (0\le i\le k),
\]
and
\[
c'_i\le c_i,\quad c_{i+1}\le c'_i\quad (0\le i\le k-1).
\]
Thus \(c_{i+1}\le c'_i\le c_i\) for each \(0\le i\le k-1\).

<!-- lean: Formalism.LatticeIndexTer.Interlace -->
**Definition 6 (Interlacing sum-estimate proposition).** The interlacing sum-estimate proposition is the assertion that for every \(k\in\mathbb N\), every real sequences \(c=(c_0,\dots,c_k)\) and \(c'=(c'_0,\dots,c'_{k-1})\), every real bound \(S\), and every real \(w\), if \(\operatorname{Interlaced}(k,c,c',S)\) holds and \(1\le w\), then
\[
\left|\sum_{i=0}^{k}\varphi(w+c_i)-\sum_{i=0}^{k-1}\varphi(w+c'_i)\right|
\le (w+2S)\log(w+S+2).
\]

<!-- lean: Formalism.LatticeIndexTer.InterlaceFalse -->
**Definition 7 (Unconditional interlacing sum-estimate failure proposition).** The unconditional interlacing sum-estimate failure proposition is the negation of the assertion that for every \(k\in\mathbb N\), every real sequences \(c=(c_0,\dots,c_k)\) and \(c'=(c'_0,\dots,c'_{k-1})\), every real bound \(S\), and every real \(z\), if \(\operatorname{Interlaced}(k,c,c',S)\) holds and \(0\le z\), then
\[
\left|\sum_{i=0}^{k}\varphi(z+c_i)-\sum_{i=0}^{k-1}\varphi(z+c'_i)\right|
\le (z+2S)\log(z+S+2).
\]

<!-- lean: Formalism.LatticeIndexTer.InterlaceNat -->
**Definition 8 (Natural-number interlacing sum-estimate proposition).** The natural-number interlacing sum-estimate proposition is the assertion that for every \(k\in\mathbb N\), all \(c_0,\dots,c_k\in\mathbb N\), all \(c'_0,\dots,c'_{k-1}\in\mathbb N\), and all \(N,t\in\mathbb N\), if the real sequences \(i\mapsto c_i\) and \(i\mapsto c'_i\) satisfy \(\operatorname{Interlaced}(k,c,c',N)\) with \(N\) regarded as a real number, then
\[
\left|\sum_{i=0}^{k}\varphi(t+c_i)-\sum_{i=0}^{k-1}\varphi(t+c'_i)\right|
\le (t+2N)\log(t+N+2),
\]
where all natural numbers in the formula are regarded as real numbers.

<!-- lean: Formalism.LatticeIndexTer.hookProd -->
**Definition 9 (Hook product of a Young diagram).** Let \(\mu\) be a Young diagram, and let \(C(\mu)\) be its finite set of cells. For each row index \(i\), let \(r_i\) be the length of row \(i\); for each column index \(j\), let \(q_j\) be the length of column \(j\). For a cell \(x=(i,j)\in C(\mu)\), define its hook length by
\[
h_\mu(x)=(r_i-j)+(q_j-i)-1.
\]
The hook product of \(\mu\) is
\[
P(\mu)=\prod_{x\in C(\mu)} h_\mu(x)\in\mathbb N.
\]

<!-- lean: Formalism.LatticeIndexTer.HookFact -->
**Definition 10 (Row-factorial product bound proposition).** Let \(q_0\) be the length of column \(0\) of the Young diagram \(\mu\), so that \(q_0\) is the number of rows. The row-factorial product bound proposition is the assertion that for every Young diagram \(\mu\),
\[
\prod_{i=0}^{q_0-1} r_i! \le P(\mu),
\]
where \(r_i!\) denotes the usual factorial of the row length \(r_i\).

<!-- lean: Formalism.LatticeIndexTer.HookLog -->
**Definition 11 (Logarithmic hook-product bound proposition).** With the same notation, let \(r_0\) be the length of row \(0\). The logarithmic hook-product bound proposition is the assertion that for every Young diagram \(\mu\),
\[
\sum_{i=0}^{q_0-1}\log(r_i!) - q_0^2\log(r_0+q_0)
\le \log(P(\mu)),
\]
where \(q_0\) is the length of column \(0\), \(r_0\) is the length of row \(0\), and the logarithms are taken after regarding the natural numbers \(r_i!\), \(q_0\), \(r_0\), and \(P(\mu)\) as real numbers (with \(\log 0=0\), so that the term \(q_0^2\log(r_0+q_0)\) vanishes for the empty Young diagram).
