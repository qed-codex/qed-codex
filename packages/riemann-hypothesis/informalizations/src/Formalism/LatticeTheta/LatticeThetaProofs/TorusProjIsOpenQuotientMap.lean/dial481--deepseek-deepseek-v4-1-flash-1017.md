---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/TorusProjIsOpenQuotientMap.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central idea is to realize the torus as the quotient of Euclidean coordinate space by the integer lattice and to use a basis of a finite-dimensional real inner product space to transfer periodic functions on that space to continuous functions on the torus. The main results are that the coordinate projection is an open quotient map, that periodic functions descend continuously to the torus, and that the Fourier coefficients of the descended function can be computed by an integral over the half-open unit box.

Let \(I\) be a finite index set. Write
\[
T=(\mathbb R/\mathbb Z)^I
\]
for the product of circles, with its product Haar probability measure. For \(t\in\mathbb R^I\), let \(\pi(t)\in T\) be the point whose \(i\)-th coordinate is the class of \(t_i\) modulo \(\mathbb Z\).

<!-- lean: Formalism.H.torusProj -->
**Definition 1 (Torus projection).** The projection \(\pi:\mathbb R^I\to T\) sends \(t=(t_i)_{i\in I}\) to the coordinatewise class \((t_i\bmod \mathbb Z)_{i\in I}\).

<!-- lean: Formalism.H.torusProj_isOpenQuotientMap -->
**Theorem 2.** The projection \(\pi:\mathbb R^I\to T\) is an open quotient map.

*Proof.* For each coordinate, the quotient map \(\mathbb R\to\mathbb R/\mathbb Z\) is an open quotient map. A finite product of open quotient maps is again an open quotient map, and \(\pi\) is precisely the product of these coordinate quotient maps. The finiteness of \(I\) is used here to form the product quotient. \(\square\)

<!-- lean: Formalism.H.torusProj_surjective -->
**Theorem 3.** The projection \(\pi:\mathbb R^I\to T\) is surjective.

*Proof.* Given a point of \(T\), choose a real representative in each coordinate. These representatives form a vector in \(\mathbb R^I\) mapping to the given point. \(\square\)

<!-- lean: Formalism.H.torusProj_eq -->
**Theorem 4.** If \(s,t\in\mathbb R^I\) satisfy \(\pi(s)=\pi(t)\), then there exists \(n\in\mathbb Z^I\) such that
\[
t=s+n
\]
coordinatewise.

*Proof.* Equality in \(\mathbb R/\mathbb Z\) means that the difference of the two real representatives is an integer. Applying this coordinate by coordinate gives an integer \(n_i\) with \(t_i=s_i+n_i\) for every \(i\in I\). \(\square\)

Now let \(V\) be a finite-dimensional real inner product space equipped with its Borel \(\sigma\)-algebra, and let \(e=(e_i)_{i\in I}\) be a basis of \(V\). Define the lattice
\[
L=\operatorname{span}_{\mathbb Z}\{e_i:i\in I\}\subseteq V.
\]
Let \(\Phi:\mathbb R^I\to V\) be the inverse coordinate map, so that
\[
\Phi(t)=\sum_{i\in I} t_i e_i.
\]

<!-- lean: Formalism.H.equivFunL_symm_eq -->
**Lemma 5.** For every \(t\in\mathbb R^I\), the inverse coordinate map is given by
\[
\Phi(t)=\sum_{i\in I} t_i e_i.
\]
It is a continuous linear isomorphism from \(\mathbb R^I\) onto \(V\).

*Proof.* This is the defining property of the basis coordinate equivalence. Finite-dimensionality ensures that the coordinate inverse is continuous. \(\square\)

<!-- lean: Formalism.H.periodic_comp -->
**Lemma 6 (Periodic composition).** Let \(G:V\to\mathbb C\) satisfy
\[
G(l+x)=G(x)
\]
for all \(l\in L\) and all \(x\in V\). Then for every \(s\in\mathbb R^I\) and every \(n\in\mathbb Z^I\),
\[
G\bigl(\Phi(s+n)\bigr)=G\bigl(\Phi(s)\bigr).
\]

*Proof.* By linearity,
\[
\Phi(s+n)=\Phi(s)+\Phi(n).
\]
Because the entries of \(n\) are integers,
\[
\Phi(n)=\sum_{i\in I} n_i e_i\in L.
\]
The periodicity hypothesis applies with \(l=\Phi(n)\) and \(x=\Phi(s)\). Since addition in \(V\) is commutative, this gives
\[
G\bigl(\Phi(s)+\Phi(n)\bigr)=G\bigl(\Phi(n)+\Phi(s)\bigr)=G\bigl(\Phi(s)\bigr).
\]
Thus \(G(\Phi(s+n))=G(\Phi(s))\). This is exactly where the periodicity of \(G\) under the lattice \(L\) is used. \(\square\)

<!-- lean: Formalism.H.torusFun -->
**Definition 7 (Torus function).** Fix a section \(\sigma:T\to\mathbb R^I\) of the projection \(\pi\), so that \(\pi(\sigma(\theta))=\theta\) for every \(\theta\in T\). For any function \(G:V\to\mathbb C\), define \(H_G:T\to\mathbb C\) by
\[
H_G(\theta)=G\bigl(\Phi(\sigma(\theta))\bigr).
\]
The section exists by Theorem 3.

<!-- lean: Formalism.H.torusFun_proj -->
**Theorem 8.** Let \(G:V\to\mathbb C\) be periodic under \(L\), in the sense that \(G(l+x)=G(x)\) for all \(l\in L\) and \(x\in V\). Then for every \(t\in\mathbb R^I\),
\[
H_G(\pi(t))=G(\Phi(t)).
\]
In particular, for periodic \(G\) the value \(H_G(\theta)\) does not depend on the chosen section \(\sigma\).

*Proof.* Let \(\theta=\pi(t)\). The point \(\sigma(\theta)\) is another preimage of \(\theta\), so Theorem 4 gives \(n\in\mathbb Z^I\) with
\[
t=\sigma(\theta)+n.
\]
Applying Lemma 6 with \(s=\sigma(\theta)\) gives
\[
G\bigl(\Phi(\sigma(\theta)+n)\bigr)=G\bigl(\Phi(\sigma(\theta))\bigr).
\]
Since \(t=\sigma(\theta)+n\), the left-hand side is \(G(\Phi(t))\), while the right-hand side is \(H_G(\theta)=H_G(\pi(t))\). This uses both Theorem 4 and the periodicity hypothesis. \(\square\)

<!-- lean: Formalism.H.torusFun_continuous -->
**Theorem 9.** Let \(G:V\to\mathbb C\) be continuous and periodic under \(L\). Then \(H_G:T\to\mathbb C\) is continuous.

*Proof.* By Theorem 2, \(\pi\) is an open quotient map, so a map out of \(T\) is continuous if and only if its composition with \(\pi\) is continuous. By Theorem 8,
\[
H_G\circ \pi(t)=G(\Phi(t))
\]
for all \(t\in\mathbb R^I\). The map \(t\mapsto G(\Phi(t))\) is continuous because \(G\) is continuous and \(\Phi\) is continuous by Lemma 5. Thus \(H_G\) is continuous. The continuity of \(\Phi\) uses finite-dimensionality. \(\square\)

<!-- lean: Formalism.H.torusFunC -->
**Definition 10 (Continuous torus function).** If \(G:V\to\mathbb C\) is continuous and periodic under \(L\), let \(\mathcal G:T\to\mathbb C\) be the continuous map whose underlying function is \(H_G\). Its continuity is Theorem 9.

Next, let \(d_i\in V\) be the vector representing the \(i\)-th coordinate functional with respect to the inner product, so that
\[
\langle d_i,e_j\rangle=\delta_{ij}.
\]
For an integer vector \(m\in\mathbb Z^I\), set
\[
w_m=\sum_{i\in I} m_i d_i\in V.
\]
For each \(m\in\mathbb Z^I\), define the character \(\chi_m:T\to\mathbb C\) by
\[
\chi_m(\theta)=\exp\left(2\pi i\sum_{i\in I} m_i t_i\right),
\]
where for each \(i\in I\), \(t_i\in\mathbb R\) is any real representative of the \(i\)-th coordinate \(\theta_i\in\mathbb R/\mathbb Z\). This is well defined because the coefficients \(m_i\) are integers.

<!-- lean: Formalism.H.mFourier_torusProj -->
**Theorem 11 (Fourier character formula).** For every \(m\in\mathbb Z^I\) and every \(t\in\mathbb R^I\),
\[
\chi_m(\pi(t))
=
\exp\left(2\pi i\,\langle w_m,\Phi(t)\rangle\right).
\]

*Proof.* Since \(\Phi(t)=\sum_j t_j e_j\), the defining property of the dual vectors \(d_i\) gives
\[
\langle w_m,\Phi(t)\rangle
=
\sum_{i\in I}\sum_{j\in I} m_i t_j\langle d_i,e_j\rangle
=
\sum_{i\in I} m_i t_i.
\]
Therefore
\[
\chi_m(\pi(t))
=
\exp\left(2\pi i\sum_{i\in I} m_i t_i\right)
=
\exp\left(2\pi i\,\langle w_m,\Phi(t)\rangle\right).
\]
The integrality of the entries of \(m\) is used to make the character well defined on the quotient. \(\square\)

Let
\[
Q=\{x\in\mathbb R^I:\forall i\in I,\ 0<x_i\le 1\}
\]
and let
\[
B=\{x\in\mathbb R^I:\forall i\in I,\ 0\le x_i<1\}
\]
be the half-open unit box.

<!-- lean: Formalism.H.boxIoc_ae_eq -->
**Lemma 12.** With respect to product Lebesgue measure on \(\mathbb R^I\), the sets \(Q\) and \(B\) are almost equal; equivalently, their symmetric difference has measure zero.

*Proof.* Both \(Q\) and \(B\) differ from the closed cube \([0,1]^I\) only on coordinate hyperplanes where some coordinate equals \(0\) or \(1\). Each such hyperplane has measure zero in product Lebesgue measure, and a finite union of measure-zero sets has measure zero. Thus \(Q\) and \(B\) are almost equal. The finiteness of \(I\) is used in taking the finite union of boundary sets. \(\square\)

For a continuous function \(f:T\to\mathbb C\), define its Fourier coefficient at \(m\in\mathbb Z^I\) by
\[
\widehat f(m)=\int_T f(\theta)\overline{\chi_m(\theta)}\,d\theta,
\]
where the integral is with respect to the product Haar probability measure on \(T\).

<!-- lean: Formalism.H.mFourierCoeff_torusFunC -->
**Theorem 13 (Fourier coefficient formula).** Let \(G:V\to\mathbb C\) be continuous and periodic under \(L\), and let \(\mathcal G:T\to\mathbb C\) be the descended continuous function from Definition 10. Then for every \(m\in\mathbb Z^I\),
\[
\widehat{\mathcal G}(m)
=
\int_B G(\Phi(t))\exp\left(-2\pi i\,\langle w_m,\Phi(t)\rangle\right)dt,
\]
where the integral is over \(B\) with respect to restricted product Lebesgue measure.

*Proof.* By definition,
\[
\widehat{\mathcal G}(m)=\int_T \mathcal G(\theta)\overline{\chi_m(\theta)}\,d\theta.
\]
The restriction of \(\pi\) to \(Q\) is measure preserving onto \(T\) with its Haar probability measure, by the product of the coordinate quotient maps \(\mathbb R\to\mathbb R/\mathbb Z\). Therefore the change-of-variables formula gives
\[
\widehat{\mathcal G}(m)
=
\int_Q \mathcal G(\pi(t))\overline{\chi_m(\pi(t))}\,dt.
\]
On \(Q\), Theorem 8 gives \(\mathcal G(\pi(t))=G(\Phi(t))\), and Theorem 11 gives
\[
\overline{\chi_m(\pi(t))}
=
\exp\left(-2\pi i\,\langle w_m,\Phi(t)\rangle\right).
\]
Thus the integral over \(Q\) is
\[
\int_Q G(\Phi(t))\exp\left(-2\pi i\,\langle w_m,\Phi(t)\rangle\right)dt.
\]
Finally, Lemma 12 allows the domain \(Q\) to be replaced by \(B\) without changing the integral. This uses the continuity and periodicity of \(G\), the measure-preserving projection, Theorem 11, and Lemma 12. \(\square\)
