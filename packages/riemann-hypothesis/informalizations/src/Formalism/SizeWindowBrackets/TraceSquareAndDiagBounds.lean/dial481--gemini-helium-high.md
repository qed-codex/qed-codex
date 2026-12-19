---
module: "src/Formalism/SizeWindowBrackets/TraceSquareAndDiagBounds.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the notation and statement layer for Hilbert–Schmidt norm bounds, trace identities, and isometric compression bounds attached to a family of complex matrices \(B=(B_u)_{u\in\iota}\) with real weights \(\gamma=(\gamma_u)_{u\in\iota}\). It introduces the squared Hilbert–Schmidt norm and Hilbert–Schmidt norm, the weighted Gram blocks \(K_{B,\gamma}(u,u')\) and diagonal blocks \(K_{B,\gamma}^{\mathrm{diag}}(u)\), the weighted sum of outer products \(Q_{B,\gamma}\), the total column dimension \(R(d)\), two output bound predicates \(\mathcal F_1\) and \(\mathcal F_2\), an input hypothesis package \(\mathcal S\), the isometry predicate \(\operatorname{Isom}\), and right-composition compression \(B^{\mathrm{ram}}\). It then defines nine mathematical assertions as propositions: trace identities, a trace lower bound, moment and trace bounds, trace-square and diagonal defect bounds, and five compression bounds. None of these nine propositions is proved in this module; the module contains only definitions and stated propositions.

## Background and Notation

- **Matrices, conjugate transpose, identity, and trace.** For finite types \(m\) and \(n\), write \(M_{m,n}(\mathbb C)\) for the space of complex matrices with rows indexed by \(m\) and columns indexed by \(n\). For natural numbers \(p,q\ge 0\), write \(M_{p\times q}(\mathbb C)\) when rows are indexed by \(\{0,\ldots,p-1\}\) and columns by \(\{0,\ldots,q-1\}\), and write \(I_p\in M_{p\times p}(\mathbb C)\) for the \(p\times p\) identity matrix (with \(0\times 0\) matrices forming a singleton whose unique element is both \(0\) and \(I_0\)). For a matrix \(M\), write \(M^H\) for its conjugate transpose (defined entrywise by \((M^H)_{b,a}=\overline{M_{a,b}}\)). For a square complex matrix \(A\in M_{p\times p}(\mathbb C)\), write \(\operatorname{tr}(A)\) for the sum of its diagonal entries (equal to \(0\) when \(p=0\)).
- **Real and imaginary parts and modulus.** For \(z\in\mathbb C\), write \(\operatorname{Re}(z)\) and \(\operatorname{Im}(z)\) for its real and imaginary parts, and \(|z|=\sqrt{\operatorname{Re}(z)^2+\operatorname{Im}(z)^2}\) for its complex modulus.
- **Totalized real square root and division.** In the formalization, \(\sqrt{t}\) for \(t\in\mathbb R\) denotes the nonnegative real square root when \(t\ge 0\), and takes the convention \(\sqrt{t}=0\) when \(t<0\). Similarly, for \(s_1,s_2\in\mathbb R\), division \(s_1/s_2\) takes the convention \(s_1/0=0\). Whenever a definition below omits a nonnegativity or positivity hypothesis, these conventions determine its value at edge cases.
- **Complex partial order and positive semidefiniteness.** With respect to the standard complex partial order (`ComplexOrder`), for \(z,w\in\mathbb C\) one writes \(z\le w\) when \(\operatorname{Re}(z)\le \operatorname{Re}(w)\) and \(\operatorname{Im}(z)=\operatorname{Im}(w)\). In particular, \(0\le z\) means that \(z\) is a nonnegative real number (\(\operatorname{Re}(z)\ge 0\) and \(\operatorname{Im}(z)=0\)). A square matrix \(A\in M_{p\times p}(\mathbb C)\) is *positive semidefinite* if it is Hermitian (\(A^H=A\)) and \(0\le x^H A x\) in this order for every column vector \(x\in\mathbb C^p\). (For \(p=0\), the unique \(0\times 0\) matrix is trivially positive semidefinite.)
- **Natural-to-real and real-to-complex coercions.** Natural numbers representing dimensions are coerced to \(\mathbb R\) wherever real arithmetic is performed, and real scalars are coerced to \(\mathbb C\) when scaling complex matrices or comparing against complex traces.
- **Sums over finite types.** When an index type is empty, any sum over it evaluates to \(0\).

---

## Core Definitions

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.hsSq -->
**Definition 1 (Squared Hilbert–Schmidt norm).** Let \(m\) and \(n\) be finite types, and let \(M\in M_{m,n}(\mathbb C)\). The *squared Hilbert–Schmidt norm* of \(M\) is the real number
\[
\|M\|_{\mathrm{HS}}^2 := \sum_{a\in m}\sum_{b\in n} |M_{a,b}|^2.
\]
Note that \(\|M\|_{\mathrm{HS}}^2\ge 0\) always, and \(\|M\|_{\mathrm{HS}}^2=0\) whenever \(m\) or \(n\) is empty.

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.hsNorm -->
**Definition 2 (Hilbert–Schmidt norm).** Let \(m\) and \(n\) be finite types, and let \(M\in M_{m,n}(\mathbb C)\). The *Hilbert–Schmidt norm* of \(M\) is the real number
\[
\|M\|_{\mathrm{HS}} := \sqrt{\|M\|_{\mathrm{HS}}^2}.
\]
Since \(\|M\|_{\mathrm{HS}}^2\ge 0\), this is the ordinary nonnegative square root; in particular, \(\|M\|_{\mathrm{HS}}\ge 0\), and \(\|M\|_{\mathrm{HS}}=0\) whenever \(m\) or \(n\) is empty.

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Kp -->
**Definition 3 (Weighted cross-Gram block).** Let \(\iota\) be a type (not required to be finite), let \(D\in\mathbb N\), and let \(d:\iota\to\mathbb N\). Given a family of matrices \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), a real weight function \(\gamma:\iota\to\mathbb R\), and indices \(u,u'\in\iota\), define the \(d(u)\times d(u')\) complex matrix
\[
K_{B,\gamma}(u,u') := \sqrt{\gamma_u \gamma_{u'}}\, B_u^H B_{u'} \in M_{d(u)\times d(u')}(\mathbb C),
\]
where the real scalar \(\sqrt{\gamma_u\gamma_{u'}}\) is coerced into \(\mathbb C\). No sign assumption is placed on \(\gamma\) in this definition; if \(\gamma_u\gamma_{u'}<0\), then \(\sqrt{\gamma_u\gamma_{u'}}=0\) by convention, and hence \(K_{B,\gamma}(u,u')=0\). If \(D=0\), then \(B_u^H B_{u'}=0\), so \(K_{B,\gamma}(u,u')=0\).

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Kd -->
**Definition 4 (Weighted diagonal Gram block).** Under the same assumptions as Definition 3, for each \(u\in\iota\) define the \(d(u)\times d(u)\) complex matrix
\[
K_{B,\gamma}^{\mathrm{diag}}(u) := K_{B,\gamma}(u,u) = \sqrt{\gamma_u^2}\, B_u^H B_u \in M_{d(u)\times d(u)}(\mathbb C).
\]
In general \(\sqrt{\gamma_u^2}=|\gamma_u|\); whenever \(\gamma_u\ge 0\), this simplifies to \(K_{B,\gamma}^{\mathrm{diag}}(u)=\gamma_u\,B_u^H B_u\).

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Qm -->
**Definition 5 (Weighted sum of outer products).** Let \(\iota\) be a finite type, let \(D\in\mathbb N\), and let \(d:\iota\to\mathbb N\). Given a matrix family \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\) and a real weight function \(\gamma:\iota\to\mathbb R\), define the \(D\times D\) complex matrix
\[
Q_{B,\gamma} := \sum_{u\in\iota} \gamma_u\, B_u B_u^H \in M_{D\times D}(\mathbb C),
\]
where each \(\gamma_u\) is coerced into \(\mathbb C\). No sign assumption is placed on \(\gamma\) in this definition. If \(\iota\) is empty, then \(Q_{B,\gamma}=0\); if \(d(u)=0\), the \(u\)-th summand is \(0\); if \(D=0\), \(Q_{B,\gamma}\) is the unique \(0\times 0\) matrix.

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Rs -->
**Definition 6 (Total column dimension).** Let \(\iota\) be a finite type and let \(d:\iota\to\mathbb N\). Define the real number
\[
R(d) := \sum_{u\in\iota} d(u) \in \mathbb R.
\]
Thus \(R(d)\ge 0\), and \(R(d)=0\) if \(\iota\) is empty or if \(d(u)=0\) for all \(u\in\iota\).

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.F1 -->
**Definition 7 (Trace-square upper bound predicate).** Let \(\iota\) be a finite type, let \(D\in\mathbb N\), let \(d:\iota\to\mathbb N\), let \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), let \(\gamma:\iota\to\mathbb R\), and let \(\eta\in\mathbb R\). Define the proposition \(\mathcal F_1(B,\gamma,\eta)\) to hold if and only if
\[
\operatorname{Re}\bigl(\operatorname{tr}(Q_{B,\gamma}^2)\bigr) \le \frac{(1+\eta)\bigl(\operatorname{Re}\operatorname{tr}(Q_{B,\gamma})\bigr)^2}{D}.
\]
No positivity condition \(D>0\) is built into this definition; when \(D=0\), both sides equal \(0\) (the left-hand side because \(Q_{B,\gamma}\) is a \(0\times 0\) matrix, and the right-hand side by the division-by-zero convention), so the inequality holds trivially.

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.F2 -->
**Definition 8 (Aggregated diagonal defect predicate).** Under the same parameters as Definition 7, except with a real parameter \(e\in\mathbb R\) in place of \(\eta\), define the proposition \(\mathcal F_2(B,\gamma,e)\) to hold if and only if
\[
\sum_{u\in\iota} \bigl\|K_{B,\gamma}^{\mathrm{diag}}(u)-I_{d(u)}\bigr\|_{\mathrm{HS}}^2 \le e\,R(d).
\]
If \(\iota\) is empty, both sides vanish and the inequality holds for every \(e\in\mathbb R\). For any \(u\) with \(d(u)=0\), the \(u\)-th summand is \(0\).

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.InputS -->
**Definition 9 (Input bound package).** Let \(\iota\) be a type (not required to be finite), let \(D\in\mathbb N\), let \(d:\iota\to\mathbb N\), let \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), let \(\gamma:\iota\to\mathbb R\), and let \(D_*,\eta_0,\eta_1,e_0\in\mathbb R\). Define the proposition \(\mathcal S(B,\gamma,D_*,\eta_0,\eta_1,e_0)\) to be the conjunction of the following three conditions:
1. For all \(u,u'\in\iota\) with \(u\ne u'\),
   \[
   \bigl\|K_{B,\gamma}(u,u')\bigr\|_{\mathrm{HS}}^2 \le \frac{(1+\eta_0)\,d(u)\,d(u')}{D_*}.
   \]
2. For all \(u\in\iota\),
   \[
   \bigl\|K_{B,\gamma}^{\mathrm{diag}}(u)-I_{d(u)}\bigr\|_{\mathrm{HS}}^2 \le e_0\,d(u).
   \]
3. \(D \le (1+\eta_1)\,D_*\).

No positivity condition \(D_*>0\) is built into this definition; when \(D_*=0\), the right-hand side of condition (1) evaluates to \(0\) by the division-by-zero convention.

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Isom -->
**Definition 10 (Family of isometries).** Let \(\iota\) be a type (not required to be finite), and let \(d,r:\iota\to\mathbb N\). Given a family of matrices \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), define the proposition \(\operatorname{Isom}(V)\) to hold if and only if
\[
V_u^H V_u = I_{r(u)} \qquad \text{for every } u\in\iota.
\]
(This condition does not depend on \(D\). For each \(u\), it says that the columns of \(V_u\) are orthonormal in \(\mathbb C^{d(u)}\), which automatically forces \(r(u)\le d(u)\); when \(r(u)=0\), the equality holds trivially.)

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.Bram -->
**Definition 11 (Right-compressed matrix family).** Let \(\iota\) be a type (not required to be finite), let \(D\in\mathbb N\), and let \(d,r:\iota\to\mathbb N\). Given a family \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\) and a family \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), define the compressed family \(B^{\mathrm{ram}}(B,V)\) indexed by \(\iota\), with \(u\)-th matrix
\[
B^{\mathrm{ram}}(B,V)_u := B_u V_u \in M_{D\times r(u)}(\mathbb C) \qquad (u\in\iota).
\]

---

## Stated Propositions (Unproved in This Module)

The remaining nine declarations are all defined as standalone propositions. **None of them is proved in this module**; they serve purely as formal statements to be established elsewhere.

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceIdentities -->
**Definition 12 (Trace identities statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), every \(d:\iota\to\mathbb N\), every family \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), and every \(\gamma:\iota\to\mathbb R\) satisfying \(\gamma_u\ge 0\) for all \(u\in\iota\), the following three complex equalities hold:
1. \(\operatorname{tr}(Q_{B,\gamma}) = \sum_{u\in\iota} \operatorname{tr}\bigl(K_{B,\gamma}^{\mathrm{diag}}(u)\bigr)\);
2. \(\operatorname{tr}(Q_{B,\gamma}) = \sum_{u\in\iota} \operatorname{Re}\bigl(\operatorname{tr}(K_{B,\gamma}^{\mathrm{diag}}(u))\bigr)\) (with the real sum coerced to \(\mathbb C\), i.e., the trace has zero imaginary part);
3. \(\operatorname{tr}(Q_{B,\gamma}^2) = \sum_{u\in\iota}\sum_{u'\in\iota} \bigl\|K_{B,\gamma}(u,u')\bigr\|_{\mathrm{HS}}^2\) (with the real double sum coerced to \(\mathbb C\)).

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceLower -->
**Definition 13 (Trace lower bound statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every \(k\in\mathbb N\) and every matrix \(K\in M_{k\times k}(\mathbb C)\),
\[
k - \sqrt{k}\,\|K - I_k\|_{\mathrm{HS}} \le \operatorname{Re}\bigl(\operatorname{tr}(K)\bigr).
\]
(Note that this includes the edge case \(k=0\), where both sides are \(0\).)

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.CorBounds -->
**Definition 14 (Moment and trace bounds statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), every \(d:\iota\to\mathbb N\), every family \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every \(\gamma:\iota\to\mathbb R\), and all real numbers \(D_*,\eta_0,\eta_1,e_0\in\mathbb R\), if
- \(\gamma_u\ge 0\) for all \(u\in\iota\),
- \(0<D_*\),
- \(-1\le \eta_0\),
- \(0\le e_0\), and
- \(\mathcal S(B,\gamma,D_*,\eta_0,\eta_1,e_0)\) holds,

then
\[
\operatorname{Re}\bigl(\operatorname{tr}(Q_{B,\gamma}^2)\bigr)
\le \frac{(1+\eta_0)\,R(d)^2}{D_*} + \bigl(1+\sqrt{e_0}\bigr)^2 R(d)
\]
and
\[
\bigl(1-\sqrt{e_0}\bigr)\,R(d) \le \operatorname{Re}\bigl(\operatorname{tr}(Q_{B,\gamma})\bigr).
\]
(The parameter \(\eta_1\) enters only through the hypothesis \(\mathcal S(B,\gamma,D_*,\eta_0,\eta_1,e_0)\).)

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.TraceSquareAndDiagBounds -->
**Definition 15 (Trace-square and diagonal bounds statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), every \(d:\iota\to\mathbb N\), every family \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every \(\gamma:\iota\to\mathbb R\), and all real numbers \(D_*,\sigma,\eta_0,\eta_1,e_0\in\mathbb R\), if
- \(\gamma_u\ge 0\) for all \(u\in\iota\),
- \(0<D_*\),
- \(0<\sigma\le \tfrac{1}{4}\),
- \(D_*/\sigma \le R(d)\),
- \(-1\le \eta_0\le \sigma/2\),
- \(\eta_1\le \sigma/2\),
- \(0\le e_0\) and \(\sqrt{e_0}\le \sigma/2\), and
- \(\mathcal S(B,\gamma,D_*,\eta_0,\eta_1,e_0)\) holds,

then all three of the following hold:
\[
\mathcal F_1(B,\gamma,5\sigma), \qquad \mathcal F_2(B,\gamma,e_0), \qquad e_0 \le \tfrac{1}{4}.
\]
(Notice that the lower bounds \(D_*>0\), \(\sigma>0\), and \(D_*/\sigma\le R(d)\) force \(R(d)>0\), and together with \(e_0\le 1/4\) they implicitly rule out \(D=0\) as well.)

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.RamCompress -->
**Definition 16 (Gram block compression statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), all dimension functions \(d,r:\iota\to\mathbb N\), every family \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every family \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), and every \(\gamma:\iota\to\mathbb R\), if \(\operatorname{Isom}(V)\) holds, then for every \(u\in\iota\),
\[
K_{B^{\mathrm{ram}}(B,V),\,\gamma}^{\mathrm{diag}}(u) = V_u^H\, K_{B,\gamma}^{\mathrm{diag}}(u)\, V_u
\]
and
\[
\bigl\|K_{B^{\mathrm{ram}}(B,V),\,\gamma}^{\mathrm{diag}}(u)-I_{r(u)}\bigr\|_{\mathrm{HS}}
\le \bigl\|K_{B,\gamma}^{\mathrm{diag}}(u)-I_{d(u)}\bigr\|_{\mathrm{HS}}.
\]
(No nonnegativity assumption is placed on \(\gamma\) in this statement.)

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.RamLoewner -->
**Definition 17 (Loewner ordering under compression statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), all \(d,r:\iota\to\mathbb N\), every \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), and every \(\gamma:\iota\to\mathbb R\), if \(\operatorname{Isom}(V)\) holds and \(\gamma_u\ge 0\) for all \(u\in\iota\), then both matrices
\[
Q_{B^{\mathrm{ram}}(B,V),\,\gamma} \qquad \text{and} \qquad Q_{B,\gamma} - Q_{B^{\mathrm{ram}}(B,V),\,\gamma}
\]
are positive semidefinite (in the complex partial order defined in the background section).

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.RamTrace -->
**Definition 18 (Trace loss under compression statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), all \(d,r:\iota\to\mathbb N\), every \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), every \(\gamma:\iota\to\mathbb R\), and all real numbers \(\delta,e_0\in\mathbb R\), if
- \(\operatorname{Isom}(V)\) holds,
- \(\gamma_u\ge 0\) for all \(u\in\iota\),
- \(0\le \delta\) and \(0\le e_0\),
- \(\bigl\|K_{B,\gamma}^{\mathrm{diag}}(u)-I_{d(u)}\bigr\|_{\mathrm{HS}}^2 \le e_0\,d(u)\) for all \(u\in\iota\), and
- \(\sum_{u\in\iota}\bigl(d(u)-r(u)\bigr) \le \delta\,R(d)\),

then
\[
\operatorname{Re}\bigl(\operatorname{tr}(Q_{B,\gamma})\bigr) - \bigl(\delta + \sqrt{\delta e_0}\bigr)\,R(d)
\le \operatorname{Re}\bigl(\operatorname{tr}(Q_{B^{\mathrm{ram}}(B,V),\,\gamma})\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.CompressDiagDefectBound -->
**Definition 19 (Diagonal defect bound under compression statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), all \(d,r:\iota\to\mathbb N\), every \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), every \(\gamma:\iota\to\mathbb R\), and all real numbers \(\delta,e_0\in\mathbb R\), if
- \(\operatorname{Isom}(V)\) holds,
- \(\delta\le \tfrac{1}{2}\),
- \(0\le e_0\),
- \(\bigl\|K_{B,\gamma}^{\mathrm{diag}}(u)-I_{d(u)}\bigr\|_{\mathrm{HS}}^2 \le e_0\,d(u)\) for all \(u\in\iota\), and
- \(\sum_{u\in\iota}\bigl(d(u)-r(u)\bigr) \le \delta\,R(d)\),

then
\[
(1-\delta)\,R(d) \le R(r) \qquad \text{and} \qquad \mathcal F_2\bigl(B^{\mathrm{ram}}(B,V),\gamma,2e_0\bigr).
\]
(Note that no explicit hypotheses \(0\le \delta\) or \(\gamma_u\ge 0\) appear in this statement; since \(\operatorname{Isom}(V)\) implies \(r(u)\le d(u)\) for every \(u\), the sum \(\sum_u(d(u)-r(u))\) is automatically nonnegative.)

<!-- lean: Formalism.LFunctionChainParameters.HilbertSchmidtNormSquare.CompressTraceSquareBound -->
**Definition 20 (Trace-square bound under compression statement).** This declaration is defined as a proposition and is **not proved** in this module. It asserts that for every finite type \(\iota\), every \(D\in\mathbb N\), all \(d,r:\iota\to\mathbb N\), every \(B=(B_u)_{u\in\iota}\) with \(B_u\in M_{D\times d(u)}(\mathbb C)\), every \(V=(V_u)_{u\in\iota}\) with \(V_u\in M_{d(u)\times r(u)}(\mathbb C)\), every \(\gamma:\iota\to\mathbb R\), and all real numbers \(D_*,\sigma,\eta_0,\eta_1,e_0,\delta\in\mathbb R\), if
- \(\operatorname{Isom}(V)\) holds,
- \(\gamma_u\ge 0\) for all \(u\in\iota\),
- \(0<D_*\),
- \(0<\sigma\le \tfrac{1}{20}\),
- \(D_*/\sigma \le R(d)\),
- \(-1\le \eta_0\le \sigma/2\),
- \(\eta_1\le \sigma/2\),
- \(0\le e_0\) and \(\sqrt{e_0}\le \sigma/2\),
- \(0\le \delta\le \tfrac{1}{4}\),
- \(\sum_{u\in\iota}\bigl(d(u)-r(u)\bigr) \le \delta\,R(d)\), and
- \(\mathcal S(B,\gamma,D_*,\eta_0,\eta_1,e_0)\) holds,

then
\[
\mathcal F_1\bigl(B^{\mathrm{ram}}(B,V),\,\gamma,\,5\sigma+3\sqrt{\delta}\bigr).
\]
