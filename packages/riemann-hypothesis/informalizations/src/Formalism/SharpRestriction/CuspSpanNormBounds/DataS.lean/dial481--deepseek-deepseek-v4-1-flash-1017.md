---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/DataS.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module contains no theorem or proof. Its only declaration is a bundled data structure, the S-datum, which packages the parameters and analytic objects used in a later sharp-restriction cusp-span norm-bounds construction. The central idea is to record, in one structure, the combinatorial rank data, the HC parameters, the local field data at each height-one prime, and the Hilbert-space, term, pair, volume, and counting data needed for that construction.

Throughout, a frame \(\mathcal F\) consists of natural numbers \(e\) and \(\operatorname{ord}(\mathcal F)\), an abelian group structure on the finite index set \(\{0,\ldots,\operatorname{ord}(\mathcal F)-1\}\), a surjective additive group homomorphism \(h_0\) from this group to the additive form of the quotient group \((\mathbb Z/2^{e+2}\mathbb Z)^\times/\langle -1\rangle\), and a distinguished element \(g_0\in\{0,\ldots,\operatorname{ord}(\mathcal F)-1\}\) such that \(h_0(a\cdot g_0)=0\) implies \(a\cdot g_0=0\) for every \(a\in\mathbb Z\). A rank datum \(R\) consists of a frame \(\mathcal F\) together with natural numbers \(k,m,t\) satisfying: \(k\) and \(m\) are even, \(t\) is odd, \(2\le m\), \(m+3\le k\), \((k+m-1)+5\le t\), \(3m<t\), \(m\le 2\operatorname{ord}(\mathcal F)\), \(2\operatorname{ord}(\mathcal F)\le k\), and \(m^2\le k+m(t+1)\). We write
\[
r=\frac m2-1.
\]

For a rank datum \(R\), an HC parameter consists of rational numbers \(x_i\) for \(0\le i<k\), \(y_i\) for \(0\le i<k-1\), and \(b_j,e_j\) for \(0\le j<m\), satisfying:
\(y_i<x_i\) for \(0\le i<k-1\);
\(x_{i+1}<y_i\) for \(0\le i<k-1\);
\(-b_0<x_{k-1}\);
\((t+3)/2\le e_j-b_j\) for all \(j\);
\((t+3)/2\le b_{j+1}-e_j\) whenever \(j+1<m\);
each \(e_j\) is an integer;
each \(x_i\) is an integer plus \(1/2\);
each \(y_i\) and each \(b_j\) is an integer.

For a number field \(E\) and a natural number \(i\), a point of weight \(i\) is a finite list of pairs \((x,n)\) with \(x\in E\setminus\{0\}\), \(n\in\mathbb N\), \(n\ge 1\), and \(\sum n=i\).

At a height-one prime \(p\) of the ring of integers of \(F\), a local datum consists of the following. There is a nonarchimedean local field \(F_p\) of characteristic zero, equipped with a valuative relation \(\le_p\) and a topology. There is a commutative ring \(E_p\) with a topology, a measurable-space structure, and an \(F_p\)-algebra structure. There are ring homomorphisms \(\iota_F:F\to F_p\) and \(\iota_E:E\to E_p\) such that for every \(a\in F\), the image of \(a\) under \(F\to E\to E_p\) equals its image under \(F\to F_p\to E_p\); the map \(\iota_F\) has dense range; and for all \(x,y\in F\), the valuative relation \(\iota_F(x)\le_p \iota_F(y)\) in \(F_p\) is equivalent to \(v_p(x)\le v_p(y)\) for the multiplicative \(p\)-adic valuation \(v_p\) on \(F\) (so \(v_p(0)=0\) is minimal and \(v_p(\varpi)<1\) for a uniformizer \(\varpi\); equivalently, \(\operatorname{ord}_p(x)\ge \operatorname{ord}_p(y)\) for nonzero \(x,y\)). The ring \(E_p\) is free of rank two over \(F_p\), the \(F_p\)-linear span of \(\iota_E(E)\) is all of \(E_p\), the topology on \(E_p\) is the \(F_p\)-module topology, and \(E_p\) is a Borel space. There is an \(F_p\)-algebra automorphism \(J\) of \(E_p\) satisfying \(J(\iota_E(x))=\iota_E(\sigma(x))\) for all \(x\in E\). There is a subring \(O_p\subseteq E_p\) consisting exactly of the elements integral over the valuation ring \(\mathcal O_{F_p}\) of \(F_p\). Let \(q_p\) be the residue characteristic of \(p\); it is prime. The field \(F_p\) is an algebra over the \(q_p\)-adic field \(\mathbb Q_{q_p}\), the structure map is continuous, and \(F_p\) is finite-dimensional over \(\mathbb Q_{q_p}\). There is an additive character \(\psi_p:E_p\to\mathbb C\) (that is, a homomorphism from the additive group of \(E_p\) to the multiplicative monoid of \(\mathbb C\)) such that for every \(y\in E_p\) there exists a rational number \(\alpha\) whose denominator is a power of \(q_p\), the \(q_p\)-adic norm of \(\operatorname{Tr}_{E_p/\mathbb Q_{q_p}}(y)-\alpha\) is at most \(1\), and \(\psi_p(y)=\exp(2\pi i\alpha)\). Finally, there is an optional splitting datum \(\mathrm{SplitAt}(F_p,E_p,J,q_p)\), which—when present—consists of an \(F_p\)-algebra isomorphism \(e:E_p\xrightarrow{\sim} F_p\times F_p\) intertwining \(J\) with the coordinate swap (\(e(J(x))=(b,a)\) whenever \(e(x)=(a,b)\)) together with an irreducible element \(q\in\mathcal O_{F_p}\) whose image in \(F_p\) equals \(q_p\).

<!-- lean: Formalism.MainNotions.S.Draft.SData -->
**Definition 1 (S-datum).** Let \(R\) be a rank datum, let \(F\) and \(E\) be number fields, let \(E\) be an \(F\)-algebra, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(W\) and \(\Theta\) be arbitrary types, and let \(h:W\times\Theta\to\mathrm{HCParam}(R)\) assign an HC parameter to each pair \((w,\theta)\). Write \(x_{w,\theta,i}\) and \(y_{w,\theta,i}\) for the \(x\)- and \(y\)-coordinates of \(h(w,\theta)\). An S-datum over this data consists of the following:

- For each natural number \(n\) and each Boolean string \(\varepsilon:\{0,\ldots,n-1\}\to\mathrm{Bool}\), a nonnegative real number \(c_{n,\varepsilon}\) with \(c_{n,\varepsilon}>0\).

- A positive rational number \(\Delta\).

- For all \(w\in W\), \(\theta\in\Theta\), and natural numbers \(l\) with \(l+1<k-1\),
\[
y_{w,\theta,l}-y_{w,\theta,l+1}=4\Delta.
\]

- A Boolean-valued letter map \(\ell:W\to\{0,\ldots,k-3\}\to\mathrm{Bool}\), such that the induced map \(W\to\mathrm{Bool}^{k-2}\) is injective.

- For all \(w\in W\), \(\theta\in\Theta\), and \(l<k-2\),
\[
x_{w,\theta,l+1}=y_{w,\theta,l}-\frac12-\Delta\cdot \mathbf 1_{\ell(w,l)},
\]
where \(\mathbf 1_{\ell(w,l)}\) is \(1\) when \(\ell(w,l)\) is true and \(0\) otherwise.

- A finite-dimensional complex inner product space \(\mathcal H\).

- For each \(w\in W\), a finite-dimensional complex inner product space \(C_w\).

- For each \(w\in W\), a bounded complex-linear map \(P_w:C_w\to\mathcal H\).

- For each \(w\in W\), positive real numbers \(\nu_w\) and \(\eta_w\).

- For each pair \(w,w'\in W\), a type \(\mathcal T_{w,w'}\) of terms.

- For each term \(a\in\mathcal T_{w,w'}\), a bounded complex-linear map
\[
A_a:C_{w'}\to C_w.
\]

- For each term \(a\), four propositions \(\mathrm{isId}(a)\), \(\mathrm{inS}(a)\), \(\mathrm{relevant}(a)\), and \(\mathrm{FeqF}(a)\), and an element \(G_a\in F\).

- For each height-one prime \(p\) of the ring of integers of \(F\), a local datum \(\mathcal L_p\) at \(p\), as described above.

- A type \(X\).

- For each term \(a\) and each \(x\in X\), a proposition \(\mathrm{BBne}(a,x)\); and for each term \(a\), a proposition \(\mathrm{generic}(a)\).

- For each pair \(w,w'\in W\), a type \(\mathcal P_{w,w'}\) of pairs.

- For each pair \(\pi\in\mathcal P_{w,w'}\), a first term \(a_1(\pi)\in\mathcal T_{w,w'}\), a second term \(a_2(\pi)\in\mathcal T_{w,w'}\), a natural number \(s_0(\pi)\), a proposition \(\mathrm{scalarPair}(\pi)\), a complex number \(\mathrm{pval}(\pi)\), and a real number \(\mathrm{mass}(\pi)\).

- For each term \(a\), a point \(\mathrm{pt}(a)\) of weight \(r+1\) for \(E\), and a complex number \(\gamma(a)\).

- A function
\[
\mathrm{meanCount}:W\times W\times \mathrm{Point}(E,r+1)\to\mathbb R,
\]
sending \((w,w',Q)\) to the real number \(\mathrm{meanCount}(w,w',Q)\).
