---
module: "src/Formalism/LocalRingCardinality/DataParamsT.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a numerical bookkeeping module. It defines two auxiliary real-valued quantities and then introduces a parameter package \(T\) that bundles the integer and real parameters used in a later local-ring cardinality argument together with all of the numerical inequalities those parameters are required to satisfy. The central idea is to isolate the full set of admissibility conditions once, so that subsequent estimates can use them without re-deriving them. No existence theorem for such a package is asserted here; the package is a record of hypotheses.

The main consequences extracted from the package are the positivity of the precision parameter under a positivity hypothesis on the base, lower bounds for the order parameter in terms of the degree parameter, the lower bound \(40\le W\) for the width parameter, evenness of the width, divisibility of the polynomial parameter by \(4\), and evenness of the polynomial parameter.

Throughout, fix an ambient arithmetic datum \(\mathcal D\) with rank integers \(f,r,k,m,t\), where \(N(j)=k+j(t+1)\). Let \(\mathcal S\) be size data for \(\mathcal D\), and write
\[
x=\mathcal S.sc.x,\qquad \ell=\mathcal S.sc.L,\qquad \beta=\mathcal S.sc.b=\exp(\ell),\qquad C_t=\mathcal S.Ct,\qquad \delta_2=\mathcal S.de2.
\]
Let \(h_0 = \mathcal S.\mathrm{etaSz} / m\) be the height bound of \(\mathcal S\), and let \(\Delta\) be the real cast of the rational quantity \(\mathcal D.s.Del\). Let \(C_{nW}\) be the real parameter supplied by the parameter choice. Define the width function
\[
g(C)=C\,r\left(f+f^2(k-1)^3\frac{\ell^2}{m}\right).
\]
Natural numbers appearing in real inequalities are identified with their real images.

The module defines the logarithmic discriminant
\[
\log d_E(\mathcal D)=\log\left|\operatorname{disc}(E)\right|,
\]
where \(E\) is the number field carried by \(\mathcal D\), and the base quantity
\[
z(\mathcal S)=f\,r\,\ell.
\]

A parameter package \(T\) consists of integers
\[
O,\ W,\ N_p,\ d,\ q\in\mathbb N
\]
and real numbers
\[
\Pi,\ C_P,\ e_P,\ C_p,\ C_b,\ c_O,\ C_h,\ C_{bN}.
\]
These are constrained as follows.

First, the basic constant inequalities are
\[
1\le C_P,\qquad 12\le e_P,\qquad 1\le C_p,\qquad 0\le C_b,\qquad 1\le C_h,\qquad 1\le C_{bN}.
\]
The precision and degree identities are
\[
\Pi=C_P\,z(\mathcal S)^{e_P},\qquad d=f\binom{r}{2},
\]
where \(\Pi\) denotes the precision parameter \(PP\). The polynomial bounds are
\[
\Pi\le x^{C_t},\qquad d\le x^{C_t},\qquad O\le x^{C_t}.
\]
The width constraints are
\[
g(C_{nW})\le W<g(C_{nW})+8,\qquad 8\mid W,
\]
together with
\[
(2fm)^4 W\le \Pi,\qquad W\le \Pi,
\]
and the lower bounds
\[
f r(r+1)\le W,\qquad (k-1)f+2r\le W,\qquad N_p\le W.
\]
The splitting and polynomial-parameter constraints are
\[
r+t=N_p+O W,\qquad N_p=8fr+4,\qquad O=\left\lceil x^{c_O}\right\rceil.
\]
The order parameter satisfies the lower bounds
\[
\frac{\Pi^4 d^3 k f\,x^{C_p}}{m\delta_2}\le O,
\]
\[
O\,\Pi\,x^{C_b}\le \beta,
\]
\[
(d+2)W+2r\le O,
\]
\[
40(d+2)\le O,
\]
\[
11d^2\le O,
\]
\[
r+2(2\cdot 5^4 r)(d+1)\le O,
\]
and
\[
O\,\Pi\le \beta^{1/2}.
\]
The precision-order constraints are
\[
\Pi^3 O^2 x^{C_b}\le \beta,\qquad \Pi^3 O^2\le \beta^{1/2},
\]
\[
\frac{dk}{m}\le O,\qquad O^2\le \Delta,
\]
and
\[
(O+d+2)\bigl(O+d+2+2N(m)\bigr)\le \Delta.
\]
The height constraints are
\[
4O^2+2t\le h_0,
\]
\[
\Pi\,d\,f\,m^2\,N(m)\,O\le h_0,
\]
\[
\Pi\,(fmk)^3\frac{k}{m}\le h_0,
\]
and
\[
C_h\,O\,N(m)\,f^2\,m^2\,k\,d\,\Pi\le h_0.
\]
The logarithmic constraints are
\[
O\,d^2\log(\beta)\,x^{C_b}\le \beta,
\]
\[
O\,d^2\log(\beta)\le \beta^{1/2},
\]
and
\[
C_{bN}\,r\,m\,k\,\Pi^2\,d^3\le \beta.
\]
Finally, the odd shift satisfies
\[
q\ \text{is odd},\qquad r+5<q\le r+7.
\]

From these constraints one obtains the following immediate consequences. Since \(1\le C_p\), the constant \(C_p\) is nonnegative. From \(40(d+2)\le O\) and \(11d^2\le O\), one gets
\[
4d+4\le O,\qquad d^2\le O.
\]
Using the lower bound \(f r(r+1)\le W\) together with the ambient rank facts \(f\ge 2\) and \(r\ge 6\), one obtains
\[
40\le W.
\]
Since \(8\mid W\), the width \(W\) is even. The identity \(N_p=8fr+4\) immediately gives the lower bound
\[
8fr+4\le N_p,
\]
and writing \(N_p=4(2fr+1)\) yields \(4\mid N_p\), whence \(N_p\) is even.

For the precision parameter, if \(z(\mathcal S)>0\), then \(\Pi>0\). Indeed, \(\Pi=C_P z(\mathcal S)^{e_P}\) with \(C_P\ge 1\) and \(z(\mathcal S)>0\), so both factors are positive.
