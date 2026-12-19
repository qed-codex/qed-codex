---
module: "src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the character-sum data for a chain of \(L\)-function identities. The central objects are a finite additive abelian group \(H\), the group
\[
G=E_0\times H,\qquad E_0=(\mathbb Z/2\mathbb Z)^2,
\]
and the additive characters of \(G\) into the multiplicative group of nonzero complex numbers. The main propositional targets are the Ask–Main balance condition, which separates an arithmetic von Mangoldt sum into a main term and a character-theoretic error term, and the Ask expansion proposition, which rewrites that arithmetic sum as a double character sum. The module also isolates local primitive-value, orthogonality, colour-sum, partner-bijection, and ramified-coset uniqueness statements. All of these are definitions or proposition-valued definitions; no theorem is asserted as proved.

Throughout, \(H\) is a finite additive abelian group, \(G\) is written additively, and \(\widehat G\) denotes the finite group of additive characters \(G\to \mathbb C^\times\). The trivial character is denoted \(\mathbf 1_G\). The von Mangoldt function is \(\Lambda\), the natural logarithm is \(\log\), and \(\gamma\) is the Euler–Mascheroni constant. For a real \(y\), \(\lfloor y\rfloor_+\) denotes the nonnegative integer floor. For a natural number \(n\), \(v_p(n)\) is the exponent of the prime \(p\) in \(n\), with the empty-product convention at \(n=0\). For a subgroup \(J\le G\), \(|J|\) is its cardinality.

For \(g=(e,u)\in G\) with \(e=(e_1,e_2)\in E_0\) and \(u\in H\), define
\[
\Phi=\{g=(e,u)\in G:e_1=0\}.
\]
Thus \(|\Phi|\) is the cardinality of this set. We use the following fixed elements and maps:
\[
c_0=((1,1),0),\qquad \eta_t=((0,0),t)\quad(t\in H),
\]
and the partner map
\[
\tau_t(g)=c_0+g+\eta_t.
\]
The quadratic sign character \(\chi_C\in\widehat G\) is
\[
\chi_C(g)=
\begin{cases}
1,& g\in\Phi,\\
-1,& g\notin\Phi.
\end{cases}
\]
We also use the auxiliary real functions
\[
S_0(y)=\sum_{n=1}^{\lfloor y\rfloor_+}\Lambda(n)\left(\frac{y}{n}-1\right),
\qquad
Z(y)=S_0(y)-y\log y+(1+\gamma)y.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.sg -->
**Definition (The point \(s_g\)).** Define
\[
s_g=((0,1),0)\in G.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.sgc0 -->
**Definition (The point \(s_{g,0}\)).** Define
\[
s_{g,0}=((1,0),0)\in G.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.partner -->
**Definition (The partner map).** For \(t\in H\), the partner map is
\[
\tau_t:G\to G,\qquad \tau_t(g)=c_0+g+\eta_t.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.chC -->
**Definition (The quadratic sign character).** The additive character \(\chi_C\in\widehat G\) is defined by
\[
\chi_C(g)=
\begin{cases}
1,& g\in\Phi,\\
-1,& g\notin\Phi.
\end{cases}
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.ArithData -->
**Structure (Arithmetic data).** An arithmetic datum \(D\) on \(H\) consists of natural numbers \(q\) and \(d\), a family of additive subgroups
\[
I_p\le G\qquad(p\in\mathbb N),
\]
and a family of elements
\[
f_p\in G\qquad(p\in\mathbb N).
\]
Here \(q\) is the first distinguished prime and \(d\) is the second distinguished prime in the intended applications.

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.HostFacts -->
**Structure (Host facts for arithmetic data).** For an arithmetic datum \(D=(q,d,(I_p),(f_p))\), the host facts are the following conditions:
- \(q\) is prime, \(d\) is prime, \(q\neq 2\), \(d\neq 2\), and \(q\neq d\);
- for every prime \(p\) with \(p\neq 2\), \(p\neq q\), and \(p\neq d\), one has \(I_p=\{0\}\);
- for every \(p\) with \(p=2\) or \(p=q\), every \(x\in I_p\) lies in \(\Phi\);
- for every \(p\) with \(p=2\) or \(p=q\), one has \(f_p\in\Phi\);
- for every \(x\in G\), one has
\[
x\in I_d \quad\Longleftrightarrow\quad x=0\ \text{or}\ x=s_{g,0}.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.cosetMean -->
**Definition (Coset mean of a character).** Let \(J\le G\) be an additive subgroup, let \(z\in G\), and let \(\psi\in\widehat G\). The coset mean of \(\psi\) over \(J\) at \(z\) is
\[
\operatorname{Av}_J(z,\psi)
=
\frac{1}{|J|}\sum_{x\in J}\psi(z+x).
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.primVal -->
**Definition (Prime-factor value of a character).** For an arithmetic datum \(D=(q,d,(I_p),(f_p))\), a character \(\psi\in\widehat G\), and \(n\in\mathbb N\), define
\[
V_D(\psi,n)
=
\prod_{p\mid n}\operatorname{Av}_{I_p}\bigl(v_p(n)f_p,\psi\bigr),
\]
with the product over the prime divisors of \(n\), and with the empty-product convention at \(n=0\).

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.GPsi -->
**Definition (The completed local sum).** For an arithmetic datum \(D\), a complex-valued function \(\ell:\widehat G\to\mathbb C\), a character \(\psi\in\widehat G\), and a real number \(y\), define
\[
\Gamma_D(\ell,\psi,y)=
\begin{cases}
Z(y),& \psi=\mathbf 1_G,\\[2mm]
\displaystyle
\sum_{n=1}^{\lfloor y\rfloor_+}\Lambda(n)V_D(\psi,n)\left(\frac{y}{n}-1\right)
+y\,\ell(\psi),& \psi\neq \mathbf 1_G.
\end{cases}
\]
Here the real values \(Z(y)\) and \(y\) are regarded as complex numbers.

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.IsInert -->
**Definition (Inert primes).** For an arithmetic datum \(D=(q,d,(I_p),(f_p))\) and a natural number \(p\), say that \(p\) is inert for \(D\) if
\[
p\ \text{is prime},\qquad p\neq 2,\qquad p\neq q,\qquad p\neq d,\qquad f_p\notin\Phi.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.askP -->
**Definition (Prime contribution to the arithmetic sum).** For an arithmetic datum \(D=(q,d,(I_p),(f_p))\), \(N\in\mathbb N\), \(a\in\mathbb R\), \(t\in H\), a weight function \(w:G\to\mathbb R\), and \(p\in\mathbb N\), define
\[
\operatorname{AskP}_D(N,a,t,w;p)
=
\sum_{\substack{1\le i\le N\\ i f_p\notin\Phi}}
\max\left(\frac{a}{p^i}-w(\tau_t(i f_p)),0\right).
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.askD -->
**Definition (Ramified contribution to the arithmetic sum).** With the same notation, define
\[
\operatorname{AskD}_D(N,a,t,w)
=
\sum_{i=1}^{N}
\sum_{\substack{g\in G\\ g-i f_d\in I_d,\ g\notin\Phi}}
\max\left(\frac{a}{d^i}-w(\tau_t(g)),0\right).
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.ASK -->
**Definition (The arithmetic sum).** With the same notation, define
\[
\operatorname{Ask}_D(N,a,t,w)
=
\sum_{\substack{0\le p\le N\\ p\text{ inert for }D}}
2\log(p)\,\operatorname{AskP}_D(N,a,t,w;p)
+
\log(d)\,\operatorname{AskD}_D(N,a,t,w).
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.MAIN -->
**Definition (The main term).** For \(\ell:\widehat G\to\mathbb C\), \(a\in\mathbb R\), and \(w:G\to\mathbb R\), define
\[
\operatorname{Main}(\ell,a,w)
=
a\left(
\log a-1-\gamma+\ell(\chi_C)
-\frac{1}{|\Phi|}\sum_{\rho\in\Phi}\log w(\rho)
\right),
\]
viewed as a complex number.

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.De -->
**Definition (The error term).** For an arithmetic datum \(D\), \(\ell:\widehat G\to\mathbb C\), \(a\in\mathbb R\), \(t\in H\), and \(w:G\to\mathbb R\), define
\[
\operatorname{De}_D(\ell,a,t,w)
=
\frac{1}{|\Phi|}
\sum_{g\notin\Phi}
\sum_{\psi\in\widehat G}
\overline{\psi(g)}\,
w(\tau_t(g))\,
\Gamma_D\!\left(\ell,\psi,\frac{a}{w(\tau_t(g))}\right).
\]
Here \(w(\tau_t(g))\) is regarded as a complex number.

The remaining declarations are proposition-valued definitions. They are named conditions, not asserted theorems.

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.AskMainBalance -->
**Definition (Ask–Main balance proposition).** For the fixed group \(H\), the proposition \(\mathrm{AskMainBalance}\) asserts the following. For every arithmetic datum \(D\) satisfying the host facts, every \(\ell:\widehat G\to\mathbb C\), every \(a\in\mathbb R\), \(t\in H\), and \(w:G\to\mathbb R\), if
\[
a>0,\qquad w(\rho)>0\quad(\rho\in\Phi),
\]
and if \(N\in\mathbb N\) satisfies
\[
\frac{a}{w(\rho)}\le N\qquad(\rho\in\Phi),
\]
then
\[
\operatorname{Ask}_D(N,a,t,w)-\operatorname{Main}(\ell,a,w)
=
\operatorname{De}_D(\ell,a,t,w)
\]
in \(\mathbb C\).

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.PrimValPow -->
**Definition (Primitive-value power proposition).** For the fixed group \(H\), the proposition \(\mathrm{PrimValPow}\) asserts that for every arithmetic datum \(D\), every \(\psi\in\widehat G\), every prime \(p\), and every \(i\in\mathbb N\) with \(1\le i\),
\[
V_D(\psi,p^i)
=
\operatorname{Av}_{I_p}(i f_p,\psi).
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.PrimValTriv -->
**Definition (Trivial-character value proposition).** For the fixed group \(H\), the proposition \(\mathrm{PrimValTriv}\) asserts that for every arithmetic datum \(D\) and every \(n\in\mathbb N\),
\[
V_D(\mathbf 1_G,n)=1.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.OrthoUnram -->
**Definition (Unramified orthogonality proposition).** For the fixed group \(H\), the proposition \(\mathrm{OrthoUnram}\) asserts that for every arithmetic datum \(D\) satisfying the host facts, every prime \(p\) with \(p\neq 2\), \(p\neq q\), and \(p\neq d\), every \(i\in\mathbb N\) with \(1\le i\), and every \(g\in G\),
\[
\frac{1}{|\Phi|}
\sum_{\psi\in\widehat G}
\overline{\psi(g)}\,V_D(\psi,p^i)
=
\begin{cases}
2,& i f_p=g,\\
0,& i f_p\neq g.
\end{cases}
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.OrthoRam -->
**Definition (Ramified orthogonality proposition).** For the fixed group \(H\), the proposition \(\mathrm{OrthoRam}\) asserts that for every arithmetic datum \(D\), every prime \(p\), every \(i\in\mathbb N\) with \(1\le i\), and every \(g\in G\),
\[
\frac{1}{|\Phi|}
\sum_{\psi\in\widehat G}
\overline{\psi(g)}\,V_D(\psi,p^i)
=
\begin{cases}
\dfrac{2}{|I_p|},& g-i f_p\in I_p,\\[2mm]
0,& g-i f_p\notin I_p.
\end{cases}
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.ColourSum -->
**Definition (Colour-sum proposition).** For the fixed group \(H\), the proposition \(\mathrm{ColourSum}\) asserts that for every \(\psi\in\widehat G\),
\[
\sum_{g\notin\Phi}\overline{\psi(g)}
=
\begin{cases}
|\Phi|,& \psi=\mathbf 1_G,\\
-|\Phi|,& \psi=\chi_C,\\
0,& \psi\notin\{\mathbf 1_G,\chi_C\}.
\end{cases}
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.PartnerBij -->
**Definition (Partner bijection proposition).** For the fixed group \(H\), the proposition \(\mathrm{PartnerBij}\) asserts that for every \(t\in H\), the partner map \(\tau_t\) maps \(G\setminus\Phi\) bijectively onto \(\Phi\):
\[
\tau_t:\{g\in G:g\notin\Phi\}\xrightarrow{\ \sim\ }\Phi.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.DCosetSingle -->
**Definition (Ramified coset uniqueness proposition).** For the fixed group \(H\), the proposition \(\mathrm{DCosetSingle}\) asserts that for every arithmetic datum \(D\) satisfying the host facts and every \(i\in\mathbb N\), there exists a unique \(g\in G\) such that
\[
g-i f_d\in I_d
\quad\text{and}\quad
g\notin\Phi.
\]

<!-- lean: Formalism.LFunctionChainParameters.characterSumData.AskExpansion -->
**Definition (Ask expansion proposition).** For the fixed group \(H\), the proposition \(\mathrm{AskExpansion}\) asserts the following. For every arithmetic datum \(D\) satisfying the host facts, every \(a\in\mathbb R\), \(t\in H\), and \(w:G\to\mathbb R\), if
\[
a>0,\qquad w(\rho)>0\quad(\rho\in\Phi),
\]
and if \(N\in\mathbb N\) satisfies
\[
\frac{a}{w(\rho)}\le N\qquad(\rho\in\Phi),
\]
then, in \(\mathbb C\),
\[
\operatorname{Ask}_D(N,a,t,w)
=
\frac{1}{|\Phi|}
\sum_{g\notin\Phi}
\sum_{\psi\in\widehat G}
\overline{\psi(g)}
\sum_{n=1}^{N}
\Lambda(n)\,V_D(\psi,n)\,
\max\left(\frac{a}{n}-w(\tau_t(g)),0\right).
\]
The left-hand side is real-valued and is identified with its complex image.
