---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/TwistFinrankEq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The two main results concern a totally complex number field \(K\) and the behavior of Hermitian lattices under rescaling the local complex matrices by positive real numbers. The first result identifies the degree of \(K\) over \(\mathbb Q\) with twice the number of infinite places of \(K\). The second proves that a twist law for slopes, Harder–Narasimhan invariants, and related \(\mu\)-invariants follows from three global assertions: rescaling covariance of covolumes, positivity and rank formulas for planar lattices, and shift invariance of the Harder–Narasimhan formalism.

**Notation and ambient constructions.** Let \(K\) be a number field, let \(\mathcal O_K\) be its ring of integers, and let \(\operatorname{Pl}(K)\) be its set of infinite places. Write \(n_{\mathrm{Pl}}(K)=|\operatorname{Pl}(K)|\). A place is real if it corresponds to a real embedding and complex otherwise; \(K\) is totally complex if every infinite place is complex. We also use the discriminant \(\operatorname{disc}K\) and write \(D_K=\log|\operatorname{disc}K|\).

Let \(V\) be a \(K\)-vector space with an \(\mathcal O_K\)-module structure compatible with scalar multiplication, and let \(I\) be a finite index set. Fix a \(K\)-basis \(b=(b_i)_{i\in I}\) of \(V\). For each \(v\in\operatorname{Pl}(K)\), let \(X_v=(X_{v,ij})_{i,j\in I}\) be a complex matrix and let \(c_v>0\) be real. Write \(X'_v=c_vX_v\). Let
\[
E=\mathbb R^{\operatorname{Pl}(K)\times I\times\{0,1\}}
\]
with its Euclidean inner product. The Hermitian realization \(\rho_{b,X}\colon V\to E\) is the additive map defined as follows. For \(x=\sum_i a_i b_i\), at each place \(v\) form the vector \(z_v=(v(a_i))_{i\in I}\), using a fixed representative embedding at \(v\); then the coordinates of \(\rho_{b,X}(x)\) at \((v,i,0)\) and \((v,i,1)\) are the real and imaginary parts of the \(i\)-th coordinate of \(X_v^{-1}z_v\). For an \(\mathcal O_K\)-submodule \(L\subseteq V\), put \(L_{b,X}=\rho_{b,X}(L)\), viewed as a \(\mathbb Z\)-submodule of \(E\).

More generally, for any additive map \(\rho\colon V\to E\) from an \(R\)-module \(V\) to a finite-dimensional real inner product space \(E\), and any submodule \(L\subseteq V\), let \(L_\rho=\rho(L)\subseteq E\). We say \(\rho\) is a lattice on \(L\) if \(\rho\) is injective on \(L\) and \(L_\rho\) is discrete in \(E\). The rank \(\operatorname{rk}(\rho,L)\) is the \(\mathbb Z\)-rank of \(L_\rho\). If \(L_\rho\) is discrete, its covolume is
\[
\operatorname{covol}(L_\rho)
=\sqrt{\det(\langle e_i,e_j\rangle)},
\]
where \(e_1,\dots,e_m\) is a \(\mathbb Z\)-basis of \(L_\rho\); if \(L_\rho\) is not discrete, its covolume is \(0\). The degree is \(\deg(\rho,L)=-\log\operatorname{covol}(L_\rho)\), and the slope is
\[
\operatorname{slope}(\rho,L)=\frac{\deg(\rho,L)}{\operatorname{rk}(\rho,L)}.
\]
For the Hermitian realization we abbreviate \(\operatorname{rk}(b,X,L)=\operatorname{rk}(\rho_{b,X},L)\), and similarly for covolume, degree, slope, \(\operatorname{muMax}\), \(\operatorname{muMin}\), and \(\operatorname{hnStep}\). Let
\[
\operatorname{rk}_K(L)=\dim_K(KL)
\]
be the \(K\)-rank of \(L\). The height is
\[
h(b,X,L)
=2^{n_{\mathrm{Pl}}(K)\operatorname{rk}_K(L)}
|\operatorname{disc}K|^{-\operatorname{rk}_K(L)/2}
\operatorname{covol}(b,X,L).
\]

For submodules \(N\subseteq L\), we say \(N\) is saturated in \(L\) for \(\rho\) if \(N\le L\) and, for every \(x\in L_\rho\), if \(x\) lies in the real span of \(N_\rho\), then \(x\in N_\rho\). The quotient lattice \(L_\rho/N_\rho\) is the image of \(L_\rho\) under the orthogonal projection onto the orthogonal complement of the real span of \(N_\rho\). Define
\[
\operatorname{muMax}(\rho,L)
=\sup_{\substack{N\le L\\ N\ne0}}
\operatorname{slope}(\rho,N),
\]
and
\[
\operatorname{muMin}(\rho,L)
=\inf_{\substack{N\le L\\ N\text{ saturated in }L\\ N\ne L}}
\operatorname{slope}(L_\rho/N_\rho),
\]
where the slope of a quotient lattice is its degree divided by its rank. For real \(\theta\), let
\[
\operatorname{hnStep}(\rho,L,\theta)
=\sup\{N\le L: N\ne0,\ \theta\le\operatorname{muMin}(\rho,N)\},
\]
with the supremum taken in the lattice of submodules of \(V\). For \(0\le j<\operatorname{rk}(\rho,L)\), set
\[
\operatorname{slopeList}(\rho,L,j)
=\sup\{\theta: j<\operatorname{rk}(\rho,\operatorname{hnStep}(\rho,L,\theta))\}.
\]
For \(k\in\mathbb N\),
\[
\operatorname{hnPoly}(\rho,L,k)
=\sum_{\substack{0\le j<\operatorname{rk}(\rho,L)\\ j<k}}
\operatorname{slopeList}(\rho,L,j).
\]
Finally, for the Hermitian realization define
\[
\mu_{\mathrm{def}}(b,X,L)
=2\operatorname{slope}(b,X,L)-\log 2+\frac{D_K}{[K:\mathbb Q]},
\]
and define \(\mu_{\mathrm{max,def}}\) and \(\mu_{\mathrm{min,def}}\) by the same formula with \(\operatorname{muMax}\) and \(\operatorname{muMin}\) in place of the slope.

The **rescaling covariance assertion** is the following. For every totally complex number field \(K\) with a star-ring structure, every \(V,I,b,X,c\) as above with \(\det X_v\ne0\) and \(c_v>0\), and every finitely generated \(\mathcal O_K\)-submodule \(N\subseteq V\),
\[
\operatorname{covol}(b,X',N)
=\Big(\prod_{v\in\operatorname{Pl}(K)}c_v\Big)^{-2\operatorname{rk}_K(N)}
\operatorname{covol}(b,X,N).
\]

The **planar lattice positivity assertion** is the following. For every number field \(K\) with a star-ring structure, every \(V,I,b,X\) with \(\det X_v\ne0\), and every finitely generated \(\mathcal O_K\)-submodule \(L\subseteq V\), the realization \(\rho_{b,X}\) is a lattice on \(L\),
\[
\operatorname{rk}(b,X,L)=[K:\mathbb Q]\,\operatorname{rk}_K(L),
\]
and \(h(b,X,L)>0\).

The **shift invariance assertion** is the following. Let \(R\) be a ring, \(V\) an \(R\)-module, \(E,E_2\) finite-dimensional real inner product spaces, \(\rho\colon V\to E\) and \(\rho_2\colon V\to E_2\) additive maps, \(L\subseteq V\) an \(R\)-submodule, and \(s\in\mathbb R\). If \(\rho\) and \(\rho_2\) are lattices on \(L\), and for every \(N\le L\),
\[
\operatorname{rk}(\rho_2,N)=\operatorname{rk}(\rho,N),
\qquad
\deg(\rho_2,N)=\deg(\rho,N)+s\,\operatorname{rk}(\rho,N),
\]
then:
- for every \(N\le L\), \(N\) is saturated in \(L\) for \(\rho_2\) if and only if it is saturated in \(L\) for \(\rho\);
- if \(L\ne0\), then
\[
\operatorname{muMax}(\rho_2,L)=\operatorname{muMax}(\rho,L)+s,
\qquad
\operatorname{muMin}(\rho_2,L)=\operatorname{muMin}(\rho,L)+s;
\]
- for every real \(\theta\),
\[
\operatorname{hnStep}(\rho_2,L,\theta+s)
=\operatorname{hnStep}(\rho,L,\theta);
\]
- for every \(k\in\mathbb N\),
\[
\operatorname{hnPoly}(\rho_2,L,k)
=\operatorname{hnPoly}(\rho,L,k)
+s\min(k,\operatorname{rk}(\rho,L)),
\]
where the minimum is the smaller natural number.

The **twist law** is the following. For every totally complex number field \(K\) with a star-ring structure, every \(V,I,b,X,c\) with \(\det X_v\ne0\) and \(c_v>0\), setting \(X'_v=c_vX_v\) and
\[
t=\frac1{n_{\mathrm{Pl}}(K)}\sum_{v\in\operatorname{Pl}(K)}\log c_v,
\]
for every finitely generated \(\mathcal O_K\)-submodule \(L\subseteq V\):
- if \(L\ne0\), then
\[
\operatorname{slope}(b,X',L)=\operatorname{slope}(b,X,L)+t;
\]
- if \(L\ne0\), then
\[
\operatorname{muMax}(b,X',L)=\operatorname{muMax}(b,X,L)+t,
\qquad
\operatorname{muMin}(b,X',L)=\operatorname{muMin}(b,X,L)+t;
\]
- if \(L\ne0\), then
\[
\mu_{\mathrm{def}}(b,X',L)=\mu_{\mathrm{def}}(b,X,L)+2t,
\]
and the same shift by \(2t\) holds for \(\mu_{\mathrm{max,def}}\) and \(\mu_{\mathrm{min,def}}\);
- for every real \(\theta\),
\[
\operatorname{hnStep}(b,X',L,\theta+t)
=\operatorname{hnStep}(b,X,L,\theta).
\]

<!-- lean: Formalism.HN.twist_finrank_eq -->
**Theorem 1.** Let \(K\) be a totally complex number field. Then
\[
[K:\mathbb Q]=2\,n_{\mathrm{Pl}}(K).
\]
Equivalently, after casting to real numbers,
\[
([K:\mathbb Q] : \mathbb R)=2\,(n_{\mathrm{Pl}}(K):\mathbb R).
\]

**Proof.** The standard infinite-place formula for a number field states that
\[
[K:\mathbb Q]=r_1+2r_2,
\]
where \(r_1\) is the number of real infinite places and \(r_2\) is the number of complex infinite places. Since \(K\) is totally complex, \(r_1=0\). Every infinite place is complex, so the complex places are exactly all infinite places, and hence \(r_2=n_{\mathrm{Pl}}(K)\). Therefore \([K:\mathbb Q]=2n_{\mathrm{Pl}}(K)\). Casting this natural-number identity to the reals gives the displayed real identity. \(\square\)

<!-- lean: Formalism.HN.twist_of -->
**Theorem 2.** Assume the rescaling covariance assertion, the planar lattice positivity assertion, and the shift invariance assertion. Then the twist law holds for every totally complex number field equipped with a star-ring structure.

**Proof.** Fix a totally complex number field \(K\) with a star-ring structure, data \(V,I,b,X,c\) with \(\det X_v\ne0\) and \(c_v>0\), and a finitely generated \(\mathcal O_K\)-submodule \(L\subseteq V\). Put \(X'_v=c_vX_v\), \(n=n_{\mathrm{Pl}}(K)\), \(d=[K:\mathbb Q]\), \(P=\prod_v c_v\), and
\[
t=\frac1n\sum_v\log c_v.
\]

First, \(X'\) again has nonzero determinant at every place: indeed
\[
\det X'_v=c_v^{|I|}\det X_v,
\]
and \(c_v>0\) implies \(c_v^{|I|}\ne0\). This is where positivity of each \(c_v\) is used.

Because \(L\) is finitely generated over the Noetherian ring \(\mathcal O_K\), every submodule \(N\le L\) is finitely generated. Also \(n>0\), so \(n\ne0\) in \(\mathbb R\). By Theorem 1, \(d=2n\).

For any \(N\le L\), planar lattice positivity applied to \(X\) and to \(X'\) gives
\[
\operatorname{rk}(b,X,N)=d\,\operatorname{rk}_K(N),
\qquad
\operatorname{rk}(b,X',N)=d\,\operatorname{rk}_K(N),
\]
so the two ranks agree. Rescaling covariance gives
\[
\operatorname{covol}(b,X',N)
=P^{-2\operatorname{rk}_K(N)}\operatorname{covol}(b,X,N).
\]
Since \(N\) is a lattice by planar lattice positivity, its covolume is positive, so taking negative logarithms is legitimate. We obtain
\[
\deg(b,X',N)
=\deg(b,X,N)+2\operatorname{rk}_K(N)\log P.
\]
Because all \(c_v\) are positive, \(\log P=\sum_v\log c_v\), so \(\frac{\log P}{n}=t\). Using \(d=2n\) and the rank formula,
\[
2\operatorname{rk}_K(N)\log P
=\frac{\log P}{n}\,d\,\operatorname{rk}_K(N)
=t\,\operatorname{rk}(b,X,N).
\]
Thus for every \(N\le L\),
\[
\deg(b,X',N)=\deg(b,X,N)+t\,\operatorname{rk}(b,X,N).
\]

We now apply shift invariance to \(\rho=\rho_{b,X}\), \(\rho_2=\rho_{b,X'}\), the submodule \(L\), and the shift constant \(t\). The hypotheses are exactly the lattice property supplied by planar lattice positivity and the rank and degree relations just proved. Hence, if \(L\ne0\),
\[
\operatorname{muMax}(b,X',L)=\operatorname{muMax}(b,X,L)+t,
\qquad
\operatorname{muMin}(b,X',L)=\operatorname{muMin}(b,X,L)+t,
\]
and for every real \(\theta\),
\[
\operatorname{hnStep}(b,X',L,\theta+t)
=\operatorname{hnStep}(b,X,L,\theta).
\]

To obtain the slope shift, suppose \(L\ne0\). Then \(KL\ne0\), so \(\operatorname{rk}_K(L)>0\); by planar lattice positivity,
\[
\operatorname{rk}(b,X,L)=d\,\operatorname{rk}_K(L)>0.
\]
Using the degree relation for \(N=L\) and the equality of ranks,
\[
\operatorname{slope}(b,X',L)
=\frac{\deg(b,X',L)}{\operatorname{rk}(b,X',L)}
=\frac{\deg(b,X,L)+t\,\operatorname{rk}(b,X,L)}
{\operatorname{rk}(b,X,L)}
=\operatorname{slope}(b,X,L)+t.
\]
This uses \(L\ne0\) to ensure that the rank is nonzero.

Finally, for \(L\ne0\), the definition of \(\mu_{\mathrm{def}}\) gives
\[
\mu_{\mathrm{def}}(b,X',L)
=2\operatorname{slope}(b,X',L)-\log2+\frac{D_K}{d}
=\mu_{\mathrm{def}}(b,X,L)+2t.
\]
The same computation with \(\operatorname{muMax}\) and \(\operatorname{muMin}\) in place of the slope gives
\[
\mu_{\mathrm{max,def}}(b,X',L)=\mu_{\mathrm{max,def}}(b,X,L)+2t,
\qquad
\mu_{\mathrm{min,def}}(b,X',L)=\mu_{\mathrm{min,def}}(b,X,L)+2t.
\]
The remaining \(\operatorname{hnStep}\) equality is exactly the one obtained from shift invariance. This proves the twist law. \(\square\)
