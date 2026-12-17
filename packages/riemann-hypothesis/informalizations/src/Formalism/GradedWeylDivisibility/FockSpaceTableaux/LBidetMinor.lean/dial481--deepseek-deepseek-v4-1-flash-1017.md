---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LBidetMinor.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies initial minors in a polynomial ring whose variables are indexed by pairs \((a,i)\) with \(a\in\mathrm{Fin}(r)\) and \(i\in\mathrm{Fin}(n)\). The main theorem states that the initial minor \(D_{I,s}\) associated with an index map \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\) belongs to the dual Weyl submodule of weight \(w_{n,s}\), the weight vector with ones in the first \(s\) coordinates. The central idea is that the determinant is weighted homogeneous of weight \(w_{n,s}\), and that the column-addition operators defining the dual Weyl submodule leave the determinant unchanged because they add a multiple of one column to another.

Let \(R\) be a commutative ring. Set \(V=\mathrm{Fin}(r)\times\mathrm{Fin}(n)\) and write \(P=R[x_v:v\in V]\) for the polynomial ring in variables \(x_v\). For \(i\in\mathrm{Fin}(n)\), let \(e_i:\mathrm{Fin}(n)\to\mathbb N\) be the unit function with \(e_i(i)=1\) and \(e_i(t)=0\) for \(t\ne i\). For \(v=(a,i)\in V\), define the column weight by \(\operatorname{colW}_{r,n}(v)=e_i\). A polynomial is weighted homogeneous of weight \(\nu:\mathrm{Fin}(n)\to\mathbb N\) if every monomial has total weight \(\nu\). Let \(H_\nu\) denote the submodule of weighted homogeneous polynomials of weight \(\nu\).

For \(s\le n\), let \(\mathrm{inc}_{s,n}:\mathrm{Fin}(s)\to\mathrm{Fin}(n)\) be the canonical inclusion. For \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), define the initial minor
\[
D_{I,s}=\det\bigl(x_{(I(p),\mathrm{inc}_{s,n}(q))}\bigr)_{p,q\in\mathrm{Fin}(s)}.
\]
Thus \(D_{I,s}\) is the determinant of the \(s\times s\) matrix whose rows are selected by \(I\) and whose columns are the first \(s\) columns.

For \(l,j\in\mathrm{Fin}(n)\), let \(Q=R[z,y_v:v\in V]\), where \(z\) is an extra variable corresponding to the optional index “none” and \(y_v\) corresponds to the optional index “some \(v\)”. Define an \(R\)-algebra homomorphism \(\Phi_{l,j}:P\to Q\) by substituting
\[
\Phi_{l,j}(x_{(a,i)})=
\begin{cases}
y_{(a,i)}+z\,y_{(a,l)}, & i=j,\\
y_{(a,i)}, & i\ne j.
\end{cases}
\]
Also let \(\iota:P\to Q\) be the \(R\)-algebra homomorphism sending \(x_v\) to \(y_v\). For a weight \(\nu:\mathrm{Fin}(n)\to\mathbb N\), define the dual Weyl submodule
\[
W_\nu=H_\nu\cap\bigcap_{l<j}\{f\in P:\Phi_{l,j}(f)=\iota(f)\},
\]
where the intersection runs over all \(l,j\in\mathrm{Fin}(n)\) with \(l<j\).

<!-- lean: Formalism.GradedWeylDivisibility.initW -->
**Definition 1 (Initial weight).** For \(n,s\in\mathbb N\), define \(w_{n,s}:\mathrm{Fin}(n)\to\mathbb N\) by
\[
w_{n,s}(t)=
\begin{cases}
1, & t_0<s,\\
0, & t_0\ge s,
\end{cases}
\]
where \(t_0\) is the underlying natural number of \(t\). Thus \(w_{n,s}\) has ones in the first \(s\) positions and zeros elsewhere.

<!-- lean: Formalism.GradedWeylDivisibility.sum_single_castLE -->
**Lemma 2 (Sum of the first \(s\) unit weights).** Let \(s\le n\). Then
\[
\sum_{q\in\mathrm{Fin}(s)} e_{\mathrm{inc}_{s,n}(q)}=w_{n,s}
\]
as functions on \(\mathrm{Fin}(n)\).

*Proof.* Evaluate both sides at \(t\in\mathrm{Fin}(n)\). If \(t_0<s\), then exactly one \(q\in\mathrm{Fin}(s)\) satisfies \(\mathrm{inc}_{s,n}(q)=t\), namely the element with underlying natural number \(t_0\), and it contributes \(1\). If \(t_0\ge s\), then no \(q\in\mathrm{Fin}(s)\) maps to \(t\), because every \(\mathrm{inc}_{s,n}(q)\) has underlying natural number \(<s\). The hypothesis \(s\le n\) is used to form the inclusion \(\mathrm{inc}_{s,n}\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.initMinor_isWeightedHomogeneous -->
**Lemma 3 (The initial minor is weighted homogeneous).** Let \(R\) be a commutative ring, let \(r,n,s\in\mathbb N\), let \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), and let \(s\le n\). Then \(D_{I,s}\) is weighted homogeneous with respect to \(\operatorname{colW}_{r,n}\) and weight \(w_{n,s}\).

*Proof.* Expanding the determinant gives
\[
D_{I,s}
=
\sum_{\sigma\in S_s}\operatorname{sgn}(\sigma)
\prod_{q\in\mathrm{Fin}(s)} x_{(I(\sigma(q)),\mathrm{inc}_{s,n}(q))}.
\]
Each variable \(x_{(I(\sigma(q)),\mathrm{inc}_{s,n}(q))}\) has weight \(e_{\mathrm{inc}_{s,n}(q)}\). Hence each product has weight
\[
\sum_{q\in\mathrm{Fin}(s)} e_{\mathrm{inc}_{s,n}(q)}=w_{n,s}
\]
by Lemma 2. The sign \(\operatorname{sgn}(\sigma)\) is an integer scalar, and scalar multiples and sums of weighted homogeneous polynomials of weight \(w_{n,s}\) remain weighted homogeneous of weight \(w_{n,s}\). The hypothesis \(s\le n\) is used to form the embedded columns and to apply Lemma 2. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.algHom_det_of -->
**Lemma 4 (Determinants commute with algebra homomorphisms).** Let \(R,A,B\) be commutative rings, with \(R\)-algebra structures on \(A\) and \(B\), and let \(\phi:A\to B\) be an \(R\)-algebra homomorphism. For any \(s\) and any \(s\times s\) matrix \(K\) over \(A\),
\[
\phi(\det K)=\det(\phi(K)),
\]
where \(\phi(K)\) is the matrix obtained by applying \(\phi\) entrywise.

*Proof.* The determinant is a polynomial with integer coefficients in the matrix entries. An \(R\)-algebra homomorphism preserves addition, multiplication, and the scalars coming from \(R\), so it commutes with this polynomial expression. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.colAddGen_X -->
**Lemma 5 (Action on a variable).** Let \(R\) be a commutative ring, let \(r,n\in\mathbb N\), let \(l,j\in\mathrm{Fin}(n)\), and let \(v=(a,i)\in V\). With \(\Phi_{l,j}\) defined by the substitution above,
\[
\Phi_{l,j}(x_v)=
\begin{cases}
y_v+z\,y_{(a,l)}, & i=j,\\
y_v, & i\ne j.
\end{cases}
\]

*Proof.* This is exactly the defining substitution for \(\Phi_{l,j}\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.initMinor_invariant -->
**Lemma 6 (Column-addition invariance).** Let \(R\) be a commutative ring, let \(r,n,s\in\mathbb N\), let \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), let \(s\le n\), and let \(l,j\in\mathrm{Fin}(n)\) with \(l<j\). Then
\[
\Phi_{l,j}(D_{I,s})=\iota(D_{I,s}).
\]

*Proof.* Let \(M\) be the \(s\times s\) matrix with entries \(x_{(I(p),\mathrm{inc}_{s,n}(q))}\), so \(D_{I,s}=\det M\). By Lemma 4,
\[
\Phi_{l,j}(D_{I,s})=\det(\Phi_{l,j}(M)).
\]
Let \(N\) be the matrix over \(Q\) with entries \(y_{(I(p),\mathrm{inc}_{s,n}(q))}\). Again by Lemma 4,
\[
\iota(D_{I,s})=\det N.
\]
By Lemma 5, \(\Phi_{l,j}(M)\) is obtained from \(N\) as follows. If \(j_0\ge s\), then no column index \(q\in\mathrm{Fin}(s)\) satisfies \(\mathrm{inc}_{s,n}(q)=j\), so \(\Phi_{l,j}(M)=N\). If \(j_0<s\), then \(l_0<j_0<s\), so there are unique indices \(q_j,q_l\in\mathrm{Fin}(s)\) with \(\mathrm{inc}_{s,n}(q_j)=j\) and \(\mathrm{inc}_{s,n}(q_l)=l\). These indices are distinct. Lemma 5 shows that column \(q_j\) of \(N\) is replaced by column \(q_j\) plus \(z\) times column \(q_l\), while all other columns are unchanged. Adding a scalar multiple of one column to another column does not change the determinant over a commutative ring. Hence
\[
\det(\Phi_{l,j}(M))=\det N=\iota(D_{I,s}).
\]
The hypotheses \(s\le n\) and \(l<j\) are used to form the embedded columns and to ensure that the two columns involved are distinct; in the case \(j_0\ge s\), only \(s\le n\) is used. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.initMinor_mem -->
**Theorem 7 (Initial minors lie in the dual Weyl module).** Let \(R\) be a commutative ring, let \(r,n,s\in\mathbb N\), let \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), and let \(s\le n\). Then
\[
D_{I,s}\in W_{w_{n,s}}.
\]

*Proof.* By Lemma 3, \(D_{I,s}\) is weighted homogeneous of weight \(w_{n,s}\), so \(D_{I,s}\in H_{w_{n,s}}\). By Lemma 6, for every \(l<j\) in \(\mathrm{Fin}(n)\), one has \(\Phi_{l,j}(D_{I,s})=\iota(D_{I,s})\). Therefore \(D_{I,s}\) satisfies both defining conditions of \(W_{w_{n,s}}\), so it lies in the intersection. The hypothesis \(s\le n\) is used in both Lemma 3 and Lemma 6. \(\square\)
