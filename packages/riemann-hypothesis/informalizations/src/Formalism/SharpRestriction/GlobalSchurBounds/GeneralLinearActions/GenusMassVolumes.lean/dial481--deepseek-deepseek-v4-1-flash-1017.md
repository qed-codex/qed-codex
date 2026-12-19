---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/GenusMassVolumes.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main analytic theorem is a uniqueness result: an additive Haar measure on a locally compact second-countable additive topological group is determined by self-duality with respect to a fixed character, tested against one compactly supported continuous function that does not vanish at a reflected point. The central idea is to compare two Haar measures by a positive scalar and observe that self-duality forces the square of that scalar to be \(1\). The module also proves that entrywise coefficient extension of a Hermitian matrix with respect to an \(F\)-algebra endomorphism remains Hermitian. Most of the remaining material sets up the adelic, tensor, unitary-group, and measure-theoretic vocabulary needed for genus mass volumes.

We use the following imported constructions. For a commutative ring \(A\), a ring endomorphism \(\tau\) of \(A\), and an \(M\times M\) matrix \(J\) over \(A\), put
\[
h_{\tau,J}(x,y)=\sum_{i,j}\tau(x_i)J_{ij}y_j,
\]
where \(x,y\in A^M\). For \(g\in GL_M(A)\), define
\[
({}^\tau g)_{ij}=\tau(g_{ji}),
\]
and
\[
\operatorname{UJ}(\tau,J)=\{g\in GL_M(A):({}^\tau g)Jg=J\}.
\]
For a ring homomorphism \(\iota:A\to B\), let \(\operatorname{bc}_\iota(g)\) be the matrix \((\iota(g_{ij}))_{ij}\) in \(GL_M(B)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AllSome -->
**Definition (Existential-and-universal predicate).** For predicates \(P,Q\) on a type, \(\operatorname{AllSome}(P,Q)\) means that some element satisfies \(P\), and every element satisfying \(P\) satisfies \(Q\):
\[
\operatorname{AllSome}(P,Q)\iff \bigl(\exists a,\ P(a)\bigr)\land \bigl(\forall a,\ P(a)\Rightarrow Q(a)\bigr).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCMExt -->
**Definition (CM extension with conjugation).** Let \(F\) and \(E\) be number fields with an \(F\)-algebra structure, and let \(\sigma\) be an \(F\)-algebra endomorphism of \(E\). The extension is CM with conjugation \(\sigma\) if \(F\) is totally real, \(E\) is totally complex, \([E:F]=2\), and for every complex embedding \(\tau:E\to\mathbb C\) and every \(x\in E\),
\[
\tau(\sigma(x))=\overline{\tau(x)}.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHermND -->
**Definition (Nondegenerate Hermitian matrix).** Let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism and let \(J\) be an \(M\times M\) matrix over \(E\). Then \(J\) is nondegenerate Hermitian with respect to \(\sigma\) if
\[
\sigma(J_{ji})=J_{ij}\quad\text{for all }i,j,
\]
and \(\det J\neq0\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hE -->
**Definition (Sesquilinear form over \(E\)).** For \(\sigma:E\to E\), \(J\in M_M(E)\), and \(x,y\in E^M\),
\[
h_E(\sigma,J)(x,y)=h_{\sigma,J}(x,y)=\sum_{i,j}\sigma(x_i)J_{ij}y_j.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramE -->
**Definition (Gram matrix over \(E\)).** For a tuple \(X=(X_1,\dots,X_n)\) with \(X_a\in E^M\), the Gram matrix is
\[
\operatorname{gram}_E(\sigma,J)(X)_{ab}=h_E(\sigma,J)(X_a,X_b).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sigR -->
**Definition (Coefficient extension of \(\sigma\)).** For a commutative \(F\)-algebra \(R\), let
\[
\operatorname{sig}_R(\sigma):R\otimes_F E\to R\otimes_F E
\]
be the ring homomorphism induced by \(\operatorname{id}_R\otimes\sigma\), so that \(r\otimes e\mapsto r\otimes\sigma(e)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.inclR -->
**Definition (Right inclusion into the tensor product).** Let
\[
\operatorname{incl}_R:E\to R\otimes_F E,\qquad \operatorname{incl}_R(e)=1\otimes e.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.JR -->
**Definition (Matrix after coefficient extension).** For \(J\in M_M(E)\), let
\[
J_R=1\otimes J\in M_M(R\otimes_F E),
\]
meaning \( (J_R)_{ij}=\operatorname{incl}_R(J_{ij})\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HR -->
**Definition (Unitary group defined by \(\sigma\) and \(J\) over \(R\)).** For \(\sigma:E\to E\) and \(J\in M_M(E)\), define
\[
H_R(\sigma,J)=\operatorname{UJ}(\operatorname{sig}_R(\sigma),J_R)\subseteq GL_M(R\otimes_F E).
\]
Equivalently,
\[
H_R(\sigma,J)=\left\{g\in GL_M(R\otimes_F E):({}^{\operatorname{sig}_R(\sigma)}g)J_R\,g=J_R\right\}.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFin -->
**Definition (Finite unitary group extended to \(R\)).** Let \(\operatorname{UJ}(\sigma,J)\subseteq GL_M(E)\) be the unitary group defined using \(\sigma\) as a ring endomorphism of \(E\). Then
\[
H_{\mathrm{fin},R}^{\mathrm{ext}}(\sigma,J)
=
\operatorname{bc}_{\operatorname{incl}_R}\bigl(\operatorname{UJ}(\sigma,J)\bigr)
\subseteq GL_M(R\otimes_F E).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFinIn -->
**Definition (Finite unitary subgroup inside \(H_R\)).** Define
\[
H_{\mathrm{fin},R}(\sigma,J)=H_{\mathrm{fin},R}^{\mathrm{ext}}(\sigma,J)\cap H_R(\sigma,J),
\]
viewed as a subgroup of \(H_R(\sigma,J)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hR -->
**Definition (Sesquilinear form over \(R\otimes_F E\)).** For \(x,y\in(R\otimes_F E)^M\),
\[
h_R(\sigma,J)(x,y)=h_{\operatorname{sig}_R(\sigma),J_R}(x,y)
=
\sum_{i,j}\operatorname{sig}_R(\sigma)(x_i)\,(J_R)_{ij}\,y_j.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.BR -->
**Definition (Trace pairing on tuples).** For tuples \(X=(X_1,\dots,X_n)\) and \(Y=(Y_1,\dots,Y_n)\) of vectors in \((R\otimes_F E)^M\),
\[
B_R(\sigma,J)(X,Y)
=
\sum_{a=1}^{n}\operatorname{tr}_{R}^{R\otimes_F E}\bigl(h_R(\sigma,J)(X_a,Y_a)\bigr),
\]
where \(\operatorname{tr}_{R}^{R\otimes_F E}\) is the algebra trace.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.qR -->
**Definition (Quadratic form over \(R\)).** For \(x\in(R\otimes_F E)^M\),
\[
q_R(\sigma,J)(x)
=
\frac12\operatorname{tr}_{R}^{R\otimes_F E}\bigl(h_R(\sigma,J)(x,x)\bigr),
\]
with \(\frac12\) taken in \(R\) via the structure map \(F\to R\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramR -->
**Definition (Gram matrix over \(R\otimes_F E\)).** For a tuple \(X=(X_1,\dots,X_n)\) of vectors in \((R\otimes_F E)^M\),
\[
\operatorname{gram}_R(\sigma,J)(X)_{ab}
=
h_R(\sigma,J)(X_a,X_b).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HermR -->
**Definition (Additive group of Hermitian matrices).** Let
\[
\operatorname{Herm}_R(\sigma,n)
=
\left\{S\in M_n(R\otimes_F E):\operatorname{sig}_R(\sigma)(S_{ba})=S_{ab}\ \text{for all }a,b\right\}.
\]
This is an additive subgroup of \(M_n(R\otimes_F E)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairHerm -->
**Definition (Hermitian trace pairing).** For \(S,T\in\operatorname{Herm}_R(\sigma,n)\),
\[
\operatorname{pairHerm}(S,T)
=
\frac12\operatorname{tr}_{R}^{R\otimes_F E}\left(\sum_{a,b}S_{ab}T_{ba}\right).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.ratTup -->
**Definition (Rational tuple embedded into the tensor product).** For \(X:\operatorname{Fin}(n)\to\operatorname{Fin}(M)\to E\), define
\[
\operatorname{ratTup}_R(X)_{a i}=\operatorname{incl}_R(X_{a i}).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.actTup -->
**Definition (Matrix action on tuples).** For \(g\in GL_M(R\otimes_F E)\) and \(X:\operatorname{Fin}(n)\to\operatorname{Fin}(M)\to R\otimes_F E\),
\[
\operatorname{actTup}(g,X)_{a}=g\cdot X_a,
\]
where \(g\cdot X_a\) is the usual matrix-vector product.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.topTens -->
**Definition (Topology on the tensor product).** Given a commutative \(F\)-algebra \(R\) equipped with a topology, \(\operatorname{topTens}\) is the topology \(\operatorname{moduleTopology}(R,R\otimes_F E)\) on \(R\otimes_F E\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measTens -->
**Definition (Borel structure on the tensor product).** Given a commutative \(F\)-algebra \(R\) equipped with a topology, \(\operatorname{measTens}\) is the Borel measurable space on \(R\otimes_F E\) generated by \(\operatorname{topTens}\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA -->
**Definition (Group \(H_A\)).** For a commutative \(F\)-algebra \(R\), set
\[
H_A(R,\sigma,J):=H_R(\sigma,J)
\]
as a type.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA.mat -->
**Definition (Underlying matrix of an element of \(H_A\)).** For \(h\in H_A(R,\sigma,J)\), let \(\operatorname{mat}(h)\in GL_M(R\otimes_F E)\) be its underlying general linear element.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanC -->
**Definition (Complex mean over a set).** For a measure \(\mu\) on a measurable space \(G\), a set \(\mathcal F\subseteq G\), and \(f:G\to\mathbb C\),
\[
\operatorname{meanC}(\mu,\mathcal F,f)
=
\bigl(\operatorname{toReal}\mu(\mathcal F)\bigr)^{-1}
\int_{\mathcal F} f\,d\mu,
\]
where \(\operatorname{toReal}\) denotes the usual real value of an extended nonnegative measure.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanL -->
**Definition (Extended nonnegative mean over a set).** For a measure \(\mu\), a set \(\mathcal F\), and \(f:G\to[0,\infty]\),
\[
\operatorname{meanL}(\mu,\mathcal F,f)
=
\mu(\mathcal F)^{-1}\int^{-}_{\mathcal F} f\,d\mu,
\]
with the inverse taken in \([0,\infty]\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual -->
**Definition (Self-dual measure with respect to a character).** Let \(V\) be an additive commutative group equipped with a topology and a measurable space, let \(\mu\) be a measure on \(V\), and let \(\chi:V\times V\to\mathbb C\). The measure \(\mu\) is self-dual with respect to \(\chi\) if \(\mu\) is an additive Haar measure on \(V\) and, for every continuous compactly supported \(\Phi:V\to\mathbb C\) for which
\[
y\mapsto \int_V \Phi(x)\chi(x,y)\,d\mu(x)
\]
is \(\mu\)-integrable, one has
\[
\int_V\left(\int_V \Phi(x)\chi(x,y)\,d\mu(x)\right)\chi(y,z)\,d\mu(y)
=
\Phi(-z)
\]
for every \(z\in V\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual.eq_of_test -->
**Theorem (Uniqueness of a self-dual Haar measure).** Let \(V\) be an additive commutative topological group which is locally compact, second countable, and Borel measurable. Let \(\mu,\nu\) be measures on \(V\), and let \(\chi:V\times V\to\mathbb C\). Assume that \(\mu\) and \(\nu\) are both self-dual with respect to \(\chi\). Let \(\Phi:V\to\mathbb C\) be continuous with compact support, and assume that
\[
y\mapsto \int_V \Phi(x)\chi(x,y)\,d\mu(x)
\]
is \(\mu\)-integrable. If \(z\in V\) satisfies \(\Phi(-z)\neq0\), then \(\nu=\mu\).

*Proof.* Since \(\mu\) and \(\nu\) are self-dual, both are additive Haar measures on \(V\). By uniqueness of additive Haar measure up to scaling, there exists a nonnegative real scalar \(c\ge 0\) such that \(\nu=c\mu\). For every \(y\),
\[
\int_V \Phi(x)\chi(x,y)\,d\nu(x)
=
c\int_V \Phi(x)\chi(x,y)\,d\mu(x).
\]
The \(\nu\)-integrability required in the self-duality of \(\nu\) follows from the \(\mu\)-integrability hypothesis and the relation \(\nu=c\mu\). By self-duality of \(\nu\) at \(z\),
\[
\Phi(-z)
=
\int_V\left(\int_V \Phi(x)\chi(x,y)\,d\nu(x)\right)\chi(y,z)\,d\nu(y).
\]
Substituting \(\nu=c\mu\) and the displayed identity for the inner integrals gives
\[
\Phi(-z)
=
c^2\int_V\left(\int_V \Phi(x)\chi(x,y)\,d\mu(x)\right)\chi(y,z)\,d\mu(y).
\]
By self-duality of \(\mu\) at \(z\), the last integral equals \(\Phi(-z)\). Hence
\[
\Phi(-z)=c^2\Phi(-z).
\]
Because \(\Phi(-z)\neq0\), we get \(c^2=1\). Since \(c\ge0\), it follows that \(c=1\), hence \(\nu=\mu\). The locally compact second-countable additive topological group hypotheses provide the Haar comparison, and the Borel space hypothesis provides the measurable structure for the integrals. ∎

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensity -->
**Definition (Continuous density).** Let \(V\) be a measurable space, let \(X\) be a topological space with a measurable space, let \(Y\) be a type, let \(\mu\) be a measure on \(V\), let \(f:V\to Y\), let \(\iota:X\to Y\), let \(\nu\) be a measure on \(X\), let \(\Phi:V\to\mathbb C\), and let \(g:X\to\mathbb C\). Then \(g\) is a continuous density for \(\Phi\,d\mu\) under \(f\) relative to \(\iota\,d\nu\) if \(g\) is continuous and, for every compact \(S\subseteq X\),
\[
\int_{v\in f^{-1}(\iota(S))}\Phi(v)\,d\mu(v)
=
\int_{b\in S}g(b)\,d\nu(b).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensityOn -->
**Definition (Continuous density on a subset).** Let \(V\) be a measurable space, let \(X\) be a topological space with a measurable space, let \(Y\) be a type, let \(\mu\) be a measure on \(V\), let \(f:V\to Y\), let \(\iota:X\to Y\), let \(\nu\) be a measure on \(X\), let \(B\subseteq X\), let \(\Phi:V\to\mathbb C\), and let \(g:X\to\mathbb C\). Then \(g\) is a continuous density on \(B\) if \(g\) is continuous on \(B\) and, for every compact \(S\subseteq X\) with \(S\subseteq B\),
\[
\int_{v\in f^{-1}(\iota(S))}\Phi(v)\,d\mu(v)
=
\int_{b\in S}g(b)\,d\nu(b).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFibreFamily -->
**Definition (Disintegrating fibre family).** Let \(V\) be a topological space with a measurable space, let \(X\) be a topological space with a measurable space, let \(Y\) be a type, let \(\mu\) be a measure on \(V\), let \(f:V\to Y\), let \(\iota:X\to Y\), let \(U\subseteq V\), let \(\nu\) be a measure on \(X\), let \(B\subseteq X\), and let \(\operatorname{fib}:X\to\operatorname{Measure}(V)\). This is a fibre family for \(\mu\) over \(\nu\) on \(U\) with base set \(B\) if:

1. for every \(b\in X\),
\[
\operatorname{fib}(b)\bigl((f^{-1}(\{\iota(b)\})\cap U)^c\bigr)=0;
\]
2. for every measurable \(\varphi:V\to[0,\infty]\),
\[
\int_{U}\varphi(v)\,d\mu(v)
=
\int_{X}\left(\int_{V}\varphi(v)\,d\operatorname{fib}(b)(v)\right)d\nu(b);
\]
3. for every continuous compactly supported \(\varphi:V\to\mathbb R\) whose topological support is contained in \(U\), the function \(v\mapsto\varphi(v)\) is \(\operatorname{fib}(b)\)-integrable for every \(b\in B\), and
\[
b\mapsto\int_{V}\varphi(v)\,d\operatorname{fib}(b)(v)
\]
is continuous on \(B\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AF -->
**Definition (Adele ring).** For a number field \(F\) with ring of integers \(\mathcal O_F\),
\[
\mathbb A_F=\operatorname{AdeleRing}(\mathcal O_F,F)
\]
is the adele ring of \(F\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Ainf -->
**Definition (Infinite adele ring).** For a field \(F\),
\[
\mathbb A_{F,\infty}=\operatorname{InfiniteAdeleRing}(F)
\]
is the infinite adele ring of \(F\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Af -->
**Definition (Finite adele ring).** For a number field \(F\),
\[
\mathbb A_{F,\mathrm{fin}}=\operatorname{FiniteAdeleRing}(\mathcal O_F,F)
\]
is the finite adele ring of \(F\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Fv -->
**Definition (Local completion).** For a height-one prime \(v\) of \(\mathcal O_F\),
\[
F_v=v\text{-adicCompletion}(F)
\]
is the completion of \(F\) at \(v\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAF -->
**Instance (Borel structure on the adele ring).** The adele ring \(\mathbb A_F\) is equipped with its Borel measurable space.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAinf -->
**Instance (Borel structure on the infinite adele ring).** For a field \(F\), the infinite adele ring \(\mathbb A_{F,\infty}\) is equipped with its Borel measurable space.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAf -->
**Instance (Borel structure on the finite adele ring).** The finite adele ring \(\mathbb A_{F,\mathrm{fin}}\) is equipped with its Borel measurable space.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measFv -->
**Instance (Borel structure on local completions).** For each height-one prime \(v\), the local field \(F_v\) is equipped with its Borel measurable space.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairA -->
**Definition (Pairing infinite and finite adeles).** For a number field \(F\), the map \(\operatorname{pairA}(x,y)=(x,y)\) sends \(x\in\mathbb A_{F,\infty}\) and \(y\in\mathbb A_{F,\mathrm{fin}}\) to the corresponding adele in \(\mathbb A_F\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.fstA -->
**Definition (Projection to the infinite part).** The map
\[
\operatorname{fst}_A:\mathbb A_F\to\mathbb A_{F,\infty}
\]
is the first projection, viewed as an \(F\)-algebra homomorphism.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sndA -->
**Definition (Projection to the finite part).** The map
\[
\operatorname{snd}_A:\mathbb A_F\to\mathbb A_{F,\mathrm{fin}}
\]
is the second projection, viewed as an \(F\)-algebra homomorphism.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.evalV -->
**Definition (Evaluation at a finite place).** For a height-one prime \(v\),
\[
\operatorname{eval}_v:\mathbb A_{F,\mathrm{fin}}\to F_v
\]
is the restricted-product evaluation at \(v\), an \(F\)-algebra homomorphism.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.singleV -->
**Definition (Single-place embedding).** For a height-one prime \(v\) and \(y\in F_v\),
\[
\operatorname{single}_v(y)\in\mathbb A_{F,\mathrm{fin}}
\]
is the finite adele supported at \(v\), with value \(y\) at \(v\) and zero at all other places, using the adic integer rings at all other places.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCharAF -->
**Definition (Adelic additive character).** An additive character \(\psi:\mathbb A_F\to\mathbb C\) is an adelic character if it is continuous, has unit modulus, is trivial on the image of the principal adeles under \(\operatorname{algebraMap}_F^{\mathbb A_F}\), and is nontrivial:
\[
\psi\ \text{continuous},\qquad |\psi(x)|=1\ \forall x,\qquad
\psi(\operatorname{algebraMap}_F^{\mathbb A_F}(a))=1\ \forall a\in F,\qquad
\exists x,\ \psi(x)\neq1.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiInf -->
**Definition (Infinite component of an additive character).** For an additive character \(\psi:\mathbb A_F\to\mathbb C\) and \(x\in\mathbb A_{F,\infty}\),
\[
\psi_\infty(x)=\psi(\operatorname{pairA}(x,0)).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiV -->
**Definition (Local component of an additive character).** For a height-one prime \(v\), \(y\in F_v\), and an additive character \(\psi:\mathbb A_F\to\mathbb C\),
\[
\psi_v(y)=\psi\bigl(\operatorname{pairA}(0,\operatorname{single}_v(y))\bigr).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projInf -->
**Definition (Projection of tuples to the infinite part).** For a tuple \(X\) with entries in \(\mathbb A_F\otimes_F E\), define
\[
(\operatorname{projInf}X)_{a i}
=
(\operatorname{fst}_A\otimes\operatorname{id}_E)(X_{a i}).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projFin -->
**Definition (Projection of tuples to the finite part).** For a tuple \(X\) with entries in \(\mathbb A_F\otimes_F E\), define
\[
(\operatorname{projFin}X)_{a i}
=
(\operatorname{snd}_A\otimes\operatorname{id}_E)(X_{a i}).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projV -->
**Definition (Projection of tuples to a finite place).** For a height-one prime \(v\) and a tuple \(X\) with entries in \(\mathbb A_{F,\mathrm{fin}}\otimes_F E\),
\[
(\operatorname{projV}_v X)_{a i}
=
(\operatorname{eval}_v\otimes\operatorname{id}_E)(X_{a i}).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sizeInf -->
**Definition (Size on the infinite tensor product).** Let \(b=(b_1,\dots,b_d)\) be an \(F\)-basis of \(E\). Use the tensor basis \(1\otimes b\) of \(\mathbb A_{F,\infty}\otimes_F E\) over \(\mathbb A_{F,\infty}\). For
\[
y=\sum_{k=1}^{d}c_k(1\otimes b_k),
\qquad c_k=(c_{k,w})_{w},
\]
where \(w\) runs over the infinite places, define
\[
\operatorname{sizeInf}_b(y)=\sum_{k=1}^{d}\sum_{w}|c_{k,w}|.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sizeTup -->
**Definition (Size of a tuple).** For a tuple \(X:\operatorname{Fin}(n)\to\operatorname{Fin}(M)\to\mathbb A_{F,\infty}\otimes_F E\),
\[
\operatorname{sizeTup}_b(X)=\sum_{a=1}^{n}\sum_{i=1}^{M}\operatorname{sizeInf}_b(X_{a i}).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.RapidDecay -->
**Definition (Rapid decay).** A function \(\Phi\) on tuples over \(\mathbb A_{F,\infty}\otimes_F E\) has rapid decay with respect to \(b\) if for every \(N\in\mathbb N\) there exists \(C\in\mathbb R\) such that for every tuple \(X\),
\[
\|\Phi(X)\|\bigl(1+\operatorname{sizeTup}_b(X)\bigr)^N\le C.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.latV -->
**Definition (Local lattice).** For a height-one prime \(v\), a tuple \(Y\) over \(F_v\otimes_F E\) belongs to \(\operatorname{lat}_v(b)\) if, for all \(a,i,k\), the \(k\)-th coordinate of \(Y_{a i}\) in the tensor basis \(1\otimes b\) lies in the \(v\)-adic integer ring of \(F_v\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsSB -->
**Definition (Locally constant compact support).** A function \(\Phi:V_{\mathrm{sb}}\to\mathbb C\) on a topological space \(V_{\mathrm{sb}}\) is locally constant with compact support if it is locally constant and has compact support.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsProdInfFin -->
**Definition (Product of infinite and finite factors).** A function \(\Phi\) on tuples over \(\mathbb A_F\otimes_F E\) is a product of an infinite factor \(\Phi_\infty\) and a finite factor \(\Phi_f\) if, for every tuple \(X\),
\[
\Phi(X)=\Phi_\infty(\operatorname{projInf}X)\,\Phi_f(\operatorname{projFin}X).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsPureFin -->
**Definition (Pure finite factor).** Let \(b\) be an \(F\)-basis of \(E\), let \(\Phi_f\) be a function on tuples over \(\mathbb A_{F,\mathrm{fin}}\otimes_F E\), and let \(\Phi_v\) be functions on tuples over \(F_v\otimes_F E\). The finite factor is pure if:

1. each \(\Phi_v\) is locally constant with compact support;
2. for cofinitely many \(v\),
\[
\Phi_v=\mathbf 1_{\operatorname{lat}_v(b)};
\]
3. for every tuple \(X\),
\[
\Phi_f(X)=\prod_v{}'\Phi_v(\operatorname{projV}_v X),
\]
where \(\prod_v{}'\) denotes the finite-support product (\(\operatorname{finprod}\)): the product over all height-one primes \(v\) where the factor differs from \(1\) if there are finitely many such \(v\), and \(1\) otherwise.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.map_mem_HermR -->
**Theorem (Entrywise extension of Hermitian matrices).** Let \(F,E\) be fields with an \(F\)-algebra structure, let \(R\) be a commutative \(F\)-algebra, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(T\in M_n(E)\), and suppose
\[
\sigma(T_{ba})=T_{ab}\quad\text{for all }a,b.
\]
Then the entrywise extension \(T_R=(\operatorname{incl}_R(T_{ab}))_{a,b}\) belongs to \(\operatorname{Herm}_R(\sigma,n)\).

*Proof.* For all \(a,b\),
\[
\operatorname{sig}_R(\sigma)((T_R)_{ba})
=
\operatorname{sig}_R(\sigma)(\operatorname{incl}_R(T_{ba}))
=
\operatorname{incl}_R(\sigma(T_{ba}))
=
\operatorname{incl}_R(T_{ab})
=
(T_R)_{ab}.
\]
The middle equality uses that \(\operatorname{sig}_R(\sigma)\) sends \(1\otimes e\) to \(1\otimes\sigma(e)\), and the penultimate equality is the Hermitian hypothesis. Hence \(T_R\in\operatorname{Herm}_R(\sigma,n)\). ∎

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hermOf -->
**Definition (Hermitian matrix from an \(E\)-matrix).** Given \(T\in M_n(E)\) satisfying \(\sigma(T_{ba})=T_{ab}\) for all \(a,b\), define
\[
\operatorname{hermOf}(T)=\operatorname{incl}_R(T)\in\operatorname{Herm}_R(\sigma,n).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMulActionTup -->
**Definition (Action of \(H_A\) on tuples).** For each \(n\), the group \(H_A(R,\sigma,J)\) acts on
\[
(\operatorname{Fin}(n)\to\operatorname{Fin}(M)\to R\otimes_F E)
\]
by
\[
(h\cdot X)_a=\operatorname{mat}(h)\,X_a,
\]
where \(\operatorname{mat}(h)\) acts by matrix-vector multiplication. Identity and associativity follow from the identity matrix and associativity of matrix multiplication.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Hstab -->
**Definition (Stabilizer of a rational tuple).** For \(x:\operatorname{Fin}(1)\to\operatorname{Fin}(M)\to E\), let
\[
H_{\mathrm{stab},R}(x)
=
\{h\in H_A(R,\sigma,J):h\cdot\operatorname{ratTup}_R(x)=\operatorname{ratTup}_R(x)\}
\]
be the stabilizer of the embedded tuple \(\operatorname{ratTup}_R(x)\) under the tuple action.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HstabFin -->
**Definition (Finite part of the stabilizer).** Define
\[
H_{\mathrm{stab,fin},R}(x)
=
H_{\mathrm{fin},R}(\sigma,J)\cap H_{\mathrm{stab},R}(x),
\]
viewed as a subgroup of \(H_{\mathrm{stab},R}(x)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measHerm -->
**Definition (Borel structure on Hermitian matrices).** If \(R\) is a commutative \(F\)-algebra equipped with a topology, then \(\operatorname{Herm}_R(\sigma,n)\) is equipped with the Borel measurable space from its inherited topology.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHaarH -->
**Definition (Haar-measure predicate on \(H_A(\mathbb A_F)\)).** A measure \(\mu\) on \(H_A(\mathbb A_F,\sigma,J)\) satisfies \(\operatorname{IsHaarH}\) if \(\mu\) is a left Haar measure on the topological group \(H_A(\mathbb A_F,\sigma,J)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFDH -->
**Definition (Fundamental-domain predicate for the finite subgroup).** A set \(\mathcal F\subseteq H_A(\mathbb A_F,\sigma,J)\) satisfies \(\operatorname{IsFDH}(\mu,\mathcal F)\) if \(\mathcal F\) is a measurable fundamental domain for the left action of \(H_{\mathrm{fin},\mathbb A_F}(\sigma,J)\) on \(H_A(\mathbb A_F,\sigma,J)\) with respect to \(\mu\) (that is, \(\mathcal F\) is null-measurable, its translates by distinct elements of \(H_{\mathrm{fin},\mathbb A_F}(\sigma,J)\) are pairwise almost everywhere disjoint, and their union has \(\mu\)-null complement).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdW -->
**Definition (Self-duality on tuples over \(R\)).** Let \(F,E\) be fields with an \(F\)-algebra structure, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(M\in\mathbb N\), let \(J\in M_M(E)\), let \(R\) be a commutative \(F\)-algebra equipped with a topology, let \(\psi_R:R\to\mathbb C\), let \(n\in\mathbb N\), and let \(\mu\) be a measure on
\[
\operatorname{Fin}(n)\to\operatorname{Fin}(M)\to R\otimes_F E.
\]
Then \(\mu\) satisfies \(\operatorname{SdW}\) with respect to \(\psi_R\) if it is self-dual with respect to the character
\[
(X,Y)\mapsto \psi_R\bigl(B_R(\sigma,J)(X,Y)\bigr).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdR -->
**Definition (Self-duality on \(R\)).** Let \(R\) be a commutative ring equipped with a topology and a measurable space, let \(\psi_R:R\to\mathbb C\), and let \(\nu\) be a measure on \(R\). Then \(\nu\) satisfies \(\operatorname{SdR}\) with respect to \(\psi_R\) if it is self-dual for the character
\[
(s,t)\mapsto \psi_R(st).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdHerm -->
**Definition (Self-duality on Hermitian matrices).** Let \(F,E\) be fields with an \(F\)-algebra structure, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(R\) be a commutative \(F\)-algebra equipped with a topology, let \(\psi_R:R\to\mathbb C\), let \(n\in\mathbb N\), and let \(\nu\) be a measure on \(\operatorname{Herm}_R(\sigma,n)\). Then \(\nu\) satisfies \(\operatorname{SdHerm}\) with respect to \(\psi_R\) if it is self-dual for the character
\[
(S,T)\mapsto \psi_R\bigl(\operatorname{pairHerm}(S,T)\bigr).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsXbetaMeasure -->
**Definition (Measure of \(X\)-type with parameter \(\beta\)).** Let \(F\) be a number field, let \(E\) be a field with an \(F\)-algebra structure, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(M\in\mathbb N\), let \(J\in M_M(E)\), let \(\psi:\mathbb A_F\to\mathbb C\) be an additive character, let \(\beta\in F\), and let \(\nu_X\) be a measure on
\[
Y_X=\operatorname{Fin}(1)\to\operatorname{Fin}(M)\to \mathbb A_F\otimes_F E.
\]
Put
\[
\beta_{\mathbb A_F}=\operatorname{algebraMap}_F^{\mathbb A_F}(\beta),\qquad
\beta_\infty=\operatorname{algebraMap}_F^{\mathbb A_{F,\infty}}(\beta),
\]
and, for each height-one prime \(v\) of \(\mathcal O_F\),
\[
\beta_v=\operatorname{algebraMap}_F^{F_v}(\beta).
\]
Also write \(\psi_\infty=\operatorname{psiInf}(\psi)\), \(\psi_v=\operatorname{psiV}(\psi,v)\),
\[
Y_\infty=\operatorname{Fin}(1)\to\operatorname{Fin}(M)\to\mathbb A_{F,\infty}\otimes_F E,\qquad
Y_v=\operatorname{Fin}(1)\to\operatorname{Fin}(M)\to F_v\otimes_F E,
\]
and
\[
B_\infty=\{c\in\mathbb A_{F,\infty}: c(w)\neq0\text{ for every infinite place }w\},
\qquad
B_v=F_v^\times.
\]
The measure \(\nu_X\) is of \(X\)-type with parameter \(\beta\) if
\[
\nu_X\{X\in Y_X:q_R(\mathbb A_F,\sigma,J)(X_0)\neq \beta_{\mathbb A_F}\}=0
\]
and the following six-stage existential-and-universal (\(\operatorname{AllSome}\)) condition holds:
1. There exists a measure \(\mu_\infty\) on \(Y_\infty\) satisfying \(\operatorname{SdW}(\sigma,J,\mathbb A_{F,\infty},\psi_\infty,1)\), and for every such \(\mu_\infty\):
2. There exists a measure \(\nu_\infty\) on \(\mathbb A_{F,\infty}\) satisfying \(\operatorname{SdR}(\mathbb A_{F,\infty},\psi_\infty)\), and for every such \(\nu_\infty\):
3. There exists a family \((\mu_v)_v\) of measures on \(Y_v\) (indexed by height-one primes \(v\) of \(\mathcal O_F\)) such that each \(\mu_v\) satisfies \(\operatorname{SdW}(\sigma,J,F_v,\psi_v,1)\), and for every such family \((\mu_v)_v\):
4. There exists a family \((\nu_v)_v\) of measures on \(F_v\) such that each \(\nu_v\) satisfies \(\operatorname{SdR}(F_v,\psi_v)\), and for every such family \((\nu_v)_v\):
5. There exists a disintegrating fibre family \(\operatorname{fib}_\infty\) for \(\mu_\infty\) over \(\nu_\infty\) on all of \(Y_\infty\) along \(X\mapsto q_R(\mathbb A_{F,\infty},\sigma,J)(X_0)\) (with \(\iota=\operatorname{id}\)) over base set \(B_\infty\), and for every such \(\operatorname{fib}_\infty\):
6. There exists a family \((\operatorname{fib}_v)_v\) such that each \(\operatorname{fib}_v\) is a disintegrating fibre family for \(\mu_v\) over \(\nu_v\) on all of \(Y_v\) along \(X\mapsto q_R(F_v,\sigma,J)(X_0)\) (with \(\iota=\operatorname{id}\)) over base set \(B_v\), and for every such family \((\operatorname{fib}_v)_v\):
   for every \(d\in\mathbb N\), every \(F\)-basis \(b\) of \(E\) of length \(d\), every function \(\Phi:Y_X\to\mathbb C\), every continuous compactly supported \(\Phi_\infty:Y_\infty\to\mathbb C\), every finite factor \(\Phi_f\), and every family \((\Phi_v)_v\) such that \(\Phi_f\) is pure with local factors \((\Phi_v)_v\) relative to \(b\) and \(\Phi\) is the product of \(\Phi_\infty\) and \(\Phi_f\), the function \(\Phi\) is \(\nu_X\)-integrable, the product over height-one primes \(v\) of \(\int_{Y_v}\Phi_v(X)\,d\operatorname{fib}_v(\beta_v)(X)\) is multipliable, and
\[
\int_{Y_X} \Phi(X)\,d\nu_X(X)
=
\left(\int_{Y_\infty} \Phi_\infty(X)\,d\operatorname{fib}_\infty(\beta_\infty)(X)\right)
\left(\prod_v \int_{Y_v} \Phi_v(X)\,d\operatorname{fib}_v(\beta_v)(X)\right).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCompatible -->
**Definition (Compatibility of measures under the orbit map).** Let \(F\) be a number field, let \(E\) be a field with an \(F\)-algebra structure, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(M\in\mathbb N\), let \(J\in M_M(E)\), let \(x:\operatorname{Fin}(1)\to\operatorname{Fin}(M)\to E\), let \(\mu\) be a measure on \(H_A(\mathbb A_F,\sigma,J)\), let \(\mu'\) be a measure on \(H_{\mathrm{stab},\mathbb A_F}(x)\), and let \(\nu_X\) be a measure on
\[
Y_X=\operatorname{Fin}(1)\to\operatorname{Fin}(M)\to \mathbb A_F\otimes_F E.
\]
The triple \((\mu,\mu',\nu_X)\) is compatible if for every measurable \(f:H_A(\mathbb A_F,\sigma,J)\to[0,\infty]\) and every section
\[
s:Y_X\to H_A(\mathbb A_F,\sigma,J)
\]
with the property that for every \(y\in Y_X\), if there exists \(g\in H_A(\mathbb A_F,\sigma,J)\) such that \(g\cdot\operatorname{ratTup}_{\mathbb A_F}(x)=y\), then \(s(y)\cdot\operatorname{ratTup}_{\mathbb A_F}(x)=y\), one has
\[
\int_{H_A} f(g)\,d\mu(g)
=
\int_{Y_X}\int_{H_{\mathrm{stab},\mathbb A_F}(x)} f\bigl(s(y)\cdot h'\bigr)\,d\mu'(h')\,d\nu_X(y),
\]
where \(h'\) is coerced to \(H_A(\mathbb A_F,\sigma,J)\) for the product.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instGroupHA -->
**Definition (Group structure on \(H_A\)).** The type \(H_A(R,\sigma,J)\) carries the group structure inherited from \(H_R(\sigma,J)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMeasurableSpaceHAOfTopologicalSpace -->
**Definition (Borel structure on \(H_A\)).** If \(R\) is a commutative \(F\)-algebra equipped with a topology, then \(H_A(R,\sigma,J)\) is equipped with the Borel measurable space.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMulActionSubtypeGeneralLinearGroupFinTensorProductMemSubgroupHRHFinInHA -->
**Definition (Left action of the finite unitary subgroup on \(H_A\)).** The subgroup \(H_{\mathrm{fin},R}(\sigma,J)\) acts on \(H_A(R,\sigma,J)\) by left multiplication, inherited from its action on \(H_R(\sigma,J)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instTopologicalSpaceHA -->
**Definition (Topological structure on \(H_A\)).** If \(R\) is a commutative \(F\)-algebra equipped with a topology, then \(H_A(R,\sigma,J)\) is equipped with the topology inherited from \(H_R(\sigma,J)\).
