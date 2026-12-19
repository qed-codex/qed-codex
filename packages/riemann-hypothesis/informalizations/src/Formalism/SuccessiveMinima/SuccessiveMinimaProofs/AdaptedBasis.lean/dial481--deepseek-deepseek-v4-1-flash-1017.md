---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/AdaptedBasis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, for a subset \(S\) of a real vector space, \(\operatorname{span}_{\mathbb R}(S)\) denotes its real linear span, and for a subset of a \(\mathbb Z\)-module, \(\operatorname{span}_{\mathbb Z}(S)\) denotes its integral span. If \(E\) is a finite-dimensional real normed vector space, \(d=\dim_{\mathbb R}E\), \(L\subseteq E\) is a \(\mathbb Z\)-submodule, and \(v=(v_0,\ldots,v_{d-1})\) is a tuple in \(L\), an adapted basis for \(v\) is a \(\mathbb Z\)-basis \(b=(b_0,\ldots,b_{d-1})\) of \(L\), regarded also as elements of \(E\), such that for every \(j=0,\ldots,d-1\),
\[
\operatorname{span}_{\mathbb R}\{b_0,\ldots,b_j\}
=
\operatorname{span}_{\mathbb R}\{v_0,\ldots,v_j\}.
\]
The proposition denoted \(\mathrm{AdaptedBasis}\) asserts that for every finite-dimensional real normed vector space \(E\), every discrete full \(\mathbb Z\)-lattice \(L\subseteq E\) (that is, a \(\mathbb Z\)-submodule with the discrete subspace topology whose \(\mathbb R\)-span is all of \(E\)), and every real-linearly independent tuple \(v=(v_0,\ldots,v_{d-1})\) in \(L\), such an adapted basis exists.

The module proves this existence statement. Its main auxiliary result shows that a discrete \(\mathbb Z\)-submodule contained in the real span of a real basis is controlled by a single positive integer multiple: after multiplying by that integer, every element of the submodule lies in the integral span of the basis.

<!-- lean: Formalism.FN.AdaptedBasisExistence.exists_nsmul_mem_span -->
**Lemma 1 (Integer multiple in the integral span).** Let \(E\) be a finite-dimensional real normed vector space, let \(L\subseteq E\) be a \(\mathbb Z\)-submodule with the discrete subspace topology, let \(\iota\) be a finite index set, and let \(B=(B_i)_{i\in\iota}\) be a real basis of \(E\) such that \(B_i\in L\) for every \(i\). Then there exists a positive integer \(N\) such that for every \(x\in L\),
\[
N x\in \operatorname{span}_{\mathbb Z}\{B_i:i\in\iota\}.
\]

**Proof.** Since every \(B_i\) lies in \(L\), the integral span \(\operatorname{span}_{\mathbb Z}\{B_i\}\) is contained in \(L\).

Because \(E\) is finite-dimensional over \(\mathbb R\), it is a proper metric space: bounded closed subsets are compact. The discreteness of the subspace \(L\) implies that \(L\) is closed in \(E\); indeed, an additive subgroup with the discrete subspace topology in a normed space is closed. Let
\[
\mathcal F_B=\left\{\sum_{i\in\iota} c_i B_i : c_i\in\mathbb R,\ 0\le c_i<1\text{ for all }i\in\iota\right\}
\]
be the bounded fundamental domain of the lattice \(\operatorname{span}_{\mathbb Z}\{B_i\}\). The intersection \(\mathcal F_B\cap L\) is finite: its closure is bounded and, since \(L\) is closed, lies in \(L\); hence that closure is a compact subset of the discrete space \(L\), so it is finite.

Let \(S=\mathcal F_B\cap L\), let \(n=|S|\), and set \(N=n!\). We show that this \(N\) works. For \(x\in L\) and a nonnegative integer \(k\), expand \(kx=\sum_{i\in\iota} c_i B_i\) in the real basis \(B\), and define its integral part and fractional part relative to \(B\) by
\[
\lfloor kx\rfloor_B=\sum_{i\in\iota} \lfloor c_i\rfloor B_i\in \operatorname{span}_{\mathbb Z}\{B_i\},
\qquad
\{kx\}_B=\sum_{i\in\iota} (c_i-\lfloor c_i\rfloor)B_i\in \mathcal F_B,
\]
so that \(kx=\lfloor kx\rfloor_B+\{kx\}_B\). Since \(kx\in L\) and \(\lfloor kx\rfloor_B\in \operatorname{span}_{\mathbb Z}\{B_i\}\subseteq L\), the fractional part \(\{kx\}_B\) also lies in \(L\). Thus \(\{kx\}_B\in S\) for every \(k\ge 0\).

Now consider the \(n+1\) values \(\{kx\}_B\) for \(k=0,1,\ldots,n\). They all lie in the \(n\)-element set \(S\). By the pigeonhole principle, two distinct indices \(r,s\in\{0,\ldots,n\}\) satisfy \(\{rx\}_B=\{sx\}_B\). Hence \((s-r)x\), or its negative, is an integral combination of the \(B_i\); in either case \(k_0 x\in \operatorname{span}_{\mathbb Z}\{B_i\}\) for \(k_0=|s-r|\). This \(k_0\) is positive and satisfies \(k_0\le n\), so \(k_0\) divides \(n!=N\). Therefore
\[
N x=\frac{N}{k_0}\,(k_0 x)\in \operatorname{span}_{\mathbb Z}\{B_i\}.
\]
This proves the lemma. \(\square\)

<!-- lean: Formalism.FN.AdaptedBasisExistence.adapted_basis_exists -->
**Theorem 2 (Existence of an adapted basis).** Let \(E\) be a finite-dimensional real normed vector space, let \(d=\dim_{\mathbb R}E\), and let \(L\subseteq E\) be a discrete full \(\mathbb Z\)-lattice in \(E\) (a discrete \(\mathbb Z\)-submodule with \(\operatorname{span}_{\mathbb R}(L)=E\)). Let \(v=(v_0,\ldots,v_{d-1})\) be a real-linearly independent tuple in \(L\). Then there exists a \(\mathbb Z\)-basis \(b=(b_0,\ldots,b_{d-1})\) of \(L\) such that for every \(j=0,\ldots,d-1\),
\[
\operatorname{span}_{\mathbb R}\{b_0,\ldots,b_j\}
=
\operatorname{span}_{\mathbb R}\{v_0,\ldots,v_j\},
\]
where the \(b_i\) are regarded as elements of \(E\) through the inclusion \(L\subseteq E\). Equivalently, the proposition \(\mathrm{AdaptedBasis}\) holds.

**Proof.** Since \(v\) consists of \(d=\dim_{\mathbb R}E\) real-linearly independent vectors, it is a real basis of \(E\). Let \(C\) be the real basis with \(C_i=v_i\). Each \(C_i\) lies in \(L\), so Lemma 1 applies to \(C\) and gives a positive integer \(N_0\) such that for every \(x\in L\),
\[
N_0 x\in \operatorname{span}_{\mathbb Z}\{C_i:i=0,\ldots,d-1\}.
\]
Thus, for every \(x\in L\) and every index \(i\), the \(C\)-coordinate of \(N_0 x\) is an integer; equivalently, \(N_0\operatorname{coord}_i(x)\in\mathbb Z\).

For each \(j=0,\ldots,d-1\), consider the positive integers \(m\) for which there exists \(x\in L\) such that \(\operatorname{coord}_i(x)=0\) for all \(i>j\) and
\[
N_0\operatorname{coord}_j(x)=m.
\]
This set is nonempty: taking \(x=v_j=C_j\), the coordinates above \(j\) vanish and the \(j\)-th coordinate equals \(1\), so \(m=N_0\) is attained. Let \(m_j\) be the least such positive integer, and choose \(b_j\in L\) with
\[
\operatorname{coord}_i(b_j)=0\quad(i>j),
\qquad
N_0\operatorname{coord}_j(b_j)=m_j.
\]

We first prove a divisibility property. Let \(x\in L\) satisfy \(\operatorname{coord}_i(x)=0\) for all \(i>j\). By the choice of \(N_0\), there is an integer \(z\) with
\[
N_0\operatorname{coord}_j(x)=z.
\]
Divide \(z\) by \(m_j\): \(z=q m_j+\rho\) with \(0\le \rho<m_j\). Put \(y=x-q b_j\). Since both \(x\) and \(b_j\) have vanishing \(C\)-coordinates above \(j\), so does \(y\), and
\[
N_0\operatorname{coord}_j(y)
=
z-q m_j
=
\rho.
\]
If \(\rho>0\), then \(y\) would be an admissible vector giving the positive value \(\rho<m_j\), contradicting the minimality of \(m_j\). Hence \(\rho=0\). Therefore
\[
N_0\operatorname{coord}_j(x)=q m_j=q N_0\operatorname{coord}_j(b_j).
\]
Since \(N_0>0\), we may cancel it in \(\mathbb R\) and obtain
\[
\operatorname{coord}_j(x)=q\,\operatorname{coord}_j(b_j).
\]
Thus every such \(j\)-th coordinate is an integer multiple of the corresponding coordinate of \(b_j\).

Next we prove a prefix-span claim. For \(t=0,1,\ldots,d\), if \(x\in L\) and \(\operatorname{coord}_i(x)=0\) for every \(i\ge t\), then
\[
x\in \operatorname{span}_{\mathbb Z}\{b_0,\ldots,b_{t-1}\},
\]
with the empty span understood as \(\{0\}\). For \(t=0\), all coordinates vanish, so \(x=0\). Assume the claim for \(t\), where \(t<d\), and take \(x\in L\) with \(\operatorname{coord}_i(x)=0\) for all \(i\ge t+1\). By the divisibility property at \(j=t\), there is an integer \(q\) such that
\[
\operatorname{coord}_t(x)=q\,\operatorname{coord}_t(b_t).
\]
Set \(y=x-q b_t\). Then \(y\) has vanishing \(t\)-th coordinate by construction, and its coordinates above \(t\) vanish because those of \(x\) and \(b_t\) do. Hence \(y\) has vanishing coordinates for all \(i\ge t\), so the induction hypothesis gives
\[
y\in \operatorname{span}_{\mathbb Z}\{b_0,\ldots,b_{t-1}\}.
\]
Also \(b_t\in \operatorname{span}_{\mathbb Z}\{b_0,\ldots,b_t\}\), and therefore
\[
x=y+q b_t\in \operatorname{span}_{\mathbb Z}\{b_0,\ldots,b_t\}.
\]
This proves the claim.

Taking \(t=d\), the hypothesis that coordinates vanish for \(i\ge d\) is vacuous. Hence every \(x\in L\) lies in
\[
\operatorname{span}_{\mathbb Z}\{b_0,\ldots,b_{d-1}\}.
\]
Thus the \(b_i\) integrally span \(L\).

We now show that the \(b_i\) are real-linearly independent. For each \(i\), the vector \(v_i=C_i\) lies in \(L\), so by the preceding paragraph it lies in the integral span of the \(b_i\), hence in their real span. Therefore
\[
\operatorname{span}_{\mathbb R}\{v_0,\ldots,v_{d-1}\}
\subseteq
\operatorname{span}_{\mathbb R}\{b_0,\ldots,b_{d-1}\}.
\]
The left-hand side is all of \(E\), because \(v\) is a real basis. Thus the \(d\) vectors \(b_0,\ldots,b_{d-1}\) span the \(d\)-dimensional real space \(E\), so they are real-linearly independent.

It follows that the \(b_i\) are also \(\mathbb Z\)-linearly independent: an integer linear relation among the \(b_i\) is in particular a real linear relation, and real linear independence forces all integer coefficients to be zero. Since the \(b_i\) integrally span \(L\), they form a \(\mathbb Z\)-basis of \(L\).

It remains to verify the prefix-span equalities. Fix \(j\). For \(k\le j\), the vector \(b_k\) has vanishing \(C\)-coordinates at all indices greater than \(k\), hence at all indices greater than \(j\). Since \(C_i=v_i\), this means \(b_k\in \operatorname{span}_{\mathbb R}\{v_0,\ldots,v_j\}\). Therefore
\[
\operatorname{span}_{\mathbb R}\{b_0,\ldots,b_j\}
\subseteq
\operatorname{span}_{\mathbb R}\{v_0,\ldots,v_j\}.
\]
Conversely, if \(i\le j\), then \(v_i\in L\) and its \(C\)-coordinates vanish at all indices greater than \(i\), hence at all indices greater than \(j\). Applying the prefix-span claim with \(t=j+1\), we get
\[
v_i\in \operatorname{span}_{\mathbb Z}\{b_0,\ldots,b_j\}
\subseteq
\operatorname{span}_{\mathbb R}\{b_0,\ldots,b_j\}.
\]
Thus
\[
\operatorname{span}_{\mathbb R}\{v_0,\ldots,v_j\}
\subseteq
\operatorname{span}_{\mathbb R}\{b_0,\ldots,b_j\}.
\]
The two inclusions give the desired equality for every \(j\). Hence \(b\) is an adapted basis for \(v\). \(\square\)

<!-- lean: Formalism.FN.existsAdaptedBasis -->
**Theorem 3 (Existence of adapted bases, global form).** For every finite-dimensional real normed vector space, every discrete full \(\mathbb Z\)-lattice (a discrete \(\mathbb Z\)-submodule whose \(\mathbb R\)-span is the whole space), and every real-linearly independent tuple in that lattice of length equal to the real dimension, an adapted \(\mathbb Z\)-basis exists. In other words, the proposition \(\mathrm{AdaptedBasis}\) holds.

**Proof.** This is exactly the statement proved in Theorem 2. \(\square\)
