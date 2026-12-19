---
module: "src/Formalism/LocalToGlobal/GlobalTheory/GL5/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This is a statement-only development: it defines a network of named propositions and implications around genus mass volumes, Siegel–Weil identities, and Kudla-type family statements. No proposition is proved here. The central inputs are real ties, frame ties, Weil–Siegel CM and gauge conditions, the standard mass ratio, host inputs, and volume-ratio conditions; the central outputs are mass-volume bounds, standard-lattice estimates, a uniform family bound with constant, the literal Kudla family statement, a logarithmic counting condition, and a chosen proviso. The main named conclusions are the two family-bound propositions, with the intermediate links isolating exactly which analytic and arithmetic hypotheses are used.

Throughout, a data object \(\mathcal D\) carries a host number field \(E_{\mathcal D}\), its maximal real subfield \(F_{\mathcal D}\), rank integers \(k_{\mathcal D},m_{\mathcal D},f_{\mathcal D},r_{\mathcal D}\), host primes \(g_{\mathcal D,0},g_{\mathcal D,1}\), a finite set of words \(\mathrm{Word}_{\mathcal D}\), for each word \(u\) a positive integer \(T_{\mathcal D,u}\), a finite set \(\mathrm{Tau}_{\mathcal D}\), for each \(\rho\in\mathrm{Tau}_{\mathcal D}\) an HC parameter tuple with rational entries \((e_0(\rho),\dots,e_{m_{\mathcal D}-1}(\rho))\), positive numbers \(\mathrm{dsig}_{\mathcal D}(\rho)\), a real number \(D^*_{\mathcal D}\), and volume functions on Hermitian spaces. A family \(\mathcal F\) with parameter \(\varepsilon\) has a threshold \(x_1>1\), index sets \(I_{\mathcal F}(x)\), member data \(\mathcal D_{\mathcal F}(x,i)\), and size data \(L_{\mathcal F}(x,i)\). A Hermitian space \(W\) over \(E_{\mathcal D}\) has an underlying \(E_{\mathcal D}\)-vector space \(V_W\), a Hermitian form \(h_W\), a rank, a signature \(\mathrm{sig}_W\), and a base lattice \(L_{W,0}\). The mass of a Hermitian lattice \((V,h,L)\) is the sum of \(1/|\mathrm{Aut}(M)|\) over isometry classes \(M\) in the genus of \(L\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.TiedRealF -->
**Named Proposition 1 (Real-tied family).** Let \(\mathcal F\) be a family with parameter \(\varepsilon\). The condition \(\mathrm{TiedRealF}(\mathcal F)\) holds when, for every real \(x\) and every index \(i\in I_{\mathcal F}(x)\), the member data \(\mathcal D=\mathcal D_{\mathcal F}(x,i)\) satisfies the real-tie condition \(\mathrm{RealTied}(\mathcal D)\). That condition is the conjunction of four requirements: the Haar-scale tie; for every \(\rho\in\mathrm{Tau}_{\mathcal D}\), the formal-degree realization condition \(\mathrm{IsDsig}(\mathcal D,\rho,\mathrm{dsig}_{\mathcal D}(\rho))\), which states that there exists a discrete-series unitary representation of the indefinite unitary group for the rank-datum sign vector and HC parameter at \(\rho\) whose formal degree with respect to the scaled Haar measure equals \(\mathrm{dsig}_{\mathcal D}(\rho)\); the global formal-degree normalization tie; and the varying-signature volume tie.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FrameTied -->
**Named Proposition 2 (Frame tie at a level datum).** Let \(\mathcal D\) be a data object and \(\mathcal L\) a level datum for it, providing for each word \(u\) a base lattice \(L_b(\mathcal L,u)\). Write \(E=E_{\mathcal D}\), \(F=F_{\mathcal D}\), and \(k=k_{\mathcal D}\). For a word \(u\), an index \(i\in\{0,1\}\), a finite place \(v\) of \(F\) over the rational prime \(g_{\mathcal D,i}\), and a vector \(t\in(F_v)^k\), the condition \(\mathrm{FrameTied}(\mathcal D,\mathcal L)\) asserts the equivalence
\[
\exists y\in \mathrm{locL}_v\bigl(L_b(\mathcal L,u)\bigr),\ 
\forall a,\ \mathrm{pr}_1\bigl(\mathrm{split}_{i,v}(y_a)\bigr)=t_a
\]
if and only if
\[
\mathrm{fr}_{i,v}^{-1} t\in \mathcal O_{F_v}^k,
\]
equivalently, for every \(a\),
\[
(\mathrm{fr}_{i,v}^{-1} t)_a\in\mathcal O_{F_v}.
\]
Here \(\mathrm{locL}_v\) is the localization of the lattice at \(v\), \(\mathrm{split}_{i,v}\) is the chosen splitting of the local algebra at \(v\), \(\mathrm{pr}_1\) is projection to the first factor, \(\mathrm{fr}_{i,v}\) is the chosen frame element in \(\mathrm{GL}_k(F_v)\), and \(\mathcal O_{F_v}\) is the ring of integers in the local completion \(F_v\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.TiedFrameF -->
**Named Proposition 3 (Frame-tied family).** Let \(\mathcal F\) be a family with parameter \(\varepsilon\). The condition \(\mathrm{TiedFrameF}(\mathcal F)\) holds when, for every real \(x\) above the family threshold and every index \(i\in I_{\mathcal F}(x)\), the member data \(\mathcal D_{\mathcal F}(x,i)\) together with the level datum supplied by its extra data satisfies the frame tie of Proposition 2.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.WeilSiegelCM -->
**Named Proposition 4 (Weil–Siegel CM condition).** The condition \(\mathrm{WeilSiegelCM}\) asserts the following. For every CM extension \(F_{\mathrm{CM}}\subset E_{\mathrm{CM}}\) with \(F_{\mathrm{CM}}\) totally real, \(E_{\mathrm{CM}}\) totally complex, \([E_{\mathrm{CM}}:F_{\mathrm{CM}}]=2\), and the nontrivial automorphism \(\sigma\) acting as complex conjugation under every complex embedding, and for every nondegenerate Hermitian matrix \(J\) with respect to \(\sigma\), the seven Siegel–Weil conditions \(\mathrm{SW}_{1a1},\mathrm{SW}_{1a2},\mathrm{SW}_{1b1},\mathrm{SW}_{1b2},\mathrm{SW}_{1c1},\mathrm{SW}_{1c2},\mathrm{SW}_{1c3}\) all hold. These are, respectively: finiteness of the measure of every fundamental domain for every admissible Haar measure; finiteness of the regularized theta integral for rapidly decaying measurable data with Schwartz–Bruhat finite part; the adelic theta-integral factorization with arbitrary parameter \(\beta\in F_{\mathrm{CM}}\), in continuous-density form; the adelic theta-integral factorization with nonzero parameter \(\beta\in F_{\mathrm{CM}}\), \(\beta\ne0\), in nonnegative fibre-family form; the Hermitian-matrix theta-integral factorization for an invertible Hermitian matrix; the independent-tuple factorization with zero Gram matrix; and the stabilizer/fundamental-domain compatibility for the rational orbit of a vector with prescribed Hermitian norm.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.WeilSiegelGauge -->
**Named Proposition 5 (Weil–Siegel gauge condition).** Let \(\mathrm{ForAllCM}(P)\) mean that property \(P\) holds for every CM extension and every nondegenerate Hermitian matrix. The condition \(\mathrm{WeilSiegelGauge}\) is the conjunction of \(\mathrm{ForAllCM}(\mathrm{SWa1})\), \(\mathrm{ForAllCM}(\mathrm{SWa2})\), \(\mathrm{ForAllCM}(\mathrm{SWb1})\), \(\mathrm{ForAllCM}(\mathrm{SWb2})\), \(\mathrm{ForAllCM}(\mathrm{SWc1})\), \(\mathrm{ForAllCM}(\mathrm{SWc2})\), and \(\mathrm{ForAllCM}(\mathrm{SWc3})\). These are the gauge-compatible analogues of the seven Weil–Siegel conditions: finite measure on fundamental domains, finite gauge theta integrals, the two parameter factorizations, the Hermitian-matrix factorization, the independent-tuple factorization, and the stabilizer/fundamental-domain compatibility.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.MassRatioStd -->
**Named Proposition 6 (Standard mass ratio).** For an unramified CM field \(K\) and an integer \(M\ge3\), let
\[
m(K,M)=\mathrm{mass}\bigl(\mathrm{stdForm}(K,M),\mathrm{stdLat}(K,M)\bigr),
\]
where \(\mathrm{stdForm}(K,M)\) is the standard Hermitian form \(\sum_{a=1}^M \overline{x_a}y_a\) on \(K^M\), and \(\mathrm{stdLat}(K,M)=\mathcal O_K^M\). The condition \(\mathrm{MassRatioStd}\) asserts
\[
\frac{m(K,M)}{m(K,M-1)}=R(K,M),
\]
where
\[
R(K,M)=
\frac{\bigl((M-1)!(v^{-1}(K)/\pi)^M\bigr)^{f(K)}}
{\sqrt{(2v^{-1}(K))^{f(K)}}}\,L_\eta(K,M).
\]
Here \(f(K)\) is the number of infinite places of \(K\), \(v^{-1}(K)=|\Delta_K|^{1/(2f(K))}/2\), and \(L_\eta(K,M)\) is the Euler product whose local factor is \(1/(1-(-1)^M N\mathfrak p^{-M/2})\) when \(\mathfrak p=\overline{\mathfrak p}\), and \((1-N\mathfrak p^{-M})^{-1/2}\) otherwise.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.VolRatioTrue -->
**Named Proposition 7 (True volume ratio for one data object).** Let \(\mathcal D\) be a data object. The condition \(\mathrm{VolRatioTrue}(\mathcal D)\) asserts that for every Hermitian space \(W\) over \(E_{\mathcal D}\) with constant signature \((P,Q)\), with \(\mathrm{SigOK}\), and with rank at least \(3\), and for each sign \(s\) for which the corresponding part of the signature is positive, there exists a vector \(x\in V_W\) with \(h_W(x,x)=1\) if \(s\) is positive and \(h_W(x,x)=-1\) if \(s\) is negative, together with a codimension-one isometric embedding \(W'\to W\) whose image is the orthogonal complement of \(x\), whose constant signature is \((P-1,Q)\) or \((P,Q-1)\) according to \(s\), and which is again signature-compatible. Moreover, for every admissible volume measure \(\mu\) on the adelic unitary group \(U(W)(\mathbb A_{F_{\mathcal D}})\), admissible volume measure \(\mu'\) on \(U(W')(\mathbb A_{F_{\mathcal D}})\), and fundamental domains \(\mathcal F,\mathcal F'\) for the diagonal rational unitary subgroups \(U(W)(F_{\mathcal D})\) and \(U(W')(F_{\mathcal D})\), one has
\[
\frac{\mu(\mathcal F)}{\mu'(\mathcal F')}=R(E_{\mathcal D},\operatorname{rank}W),
\]
with \(R\) as in Proposition 6.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.HCFormalDegree -->
**Named Proposition 8 (Formal degree computed by the HC formula).** Let \(\mathcal D\) be a data object. Assume the Haar-scale compatibility \(\mathrm{cdScaleTie}(\mathcal D)\). For every \(N\), sign vector \(\varepsilon\in\{0,1\}^N\), and real parameters \(\lambda\) satisfying the HC condition—strictly antitone and \(\lambda_a-(N-1)/2\in\mathbb Z\) for every \(a\)—and for every discrete-series representation \(\sigma\) on a complete nontrivial complex inner-product space, and every nonzero vector \(w\), the formal degree computed from the invariant integral
\[
\mathrm{fdegOf}\bigl(c_N(\varepsilon)\mu_G(\varepsilon),\sigma,w\bigr)
=
\frac{\lVert w\rVert^4}
{\int \bigl|\langle w,\sigma(g)w\rangle\bigr|^2\,d(c_N(\varepsilon)\mu_G(\varepsilon))(g)}
\]
equals the explicit HC formal degree
\[
\mathrm{fdegHC}(\lambda)
=
\frac{\prod_{a<b}|\lambda_a-\lambda_b|}
{\prod_{a<b}(b-a)}.
\]
Here \(c_N(\varepsilon)=\mathrm{cdScale}_{\mathcal D}(N,\varepsilon)\), and \(\mu_G(\varepsilon)\) is the Haar measure on the unitary group determined by \(\varepsilon\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LandherrHasse -->
**Named Proposition 9 (Orthonormal basis in the definite case).** Let \(\mathcal D\) be a data object. The condition \(\mathrm{LandherrHasse}(\mathcal D)\) asserts that every Hermitian space \(W\) over \(E_{\mathcal D}\) with \(\mathrm{SigOK}\) and constant signature \((\operatorname{rank}W,0)\) admits a basis \(b_1,\dots,b_{\operatorname{rank}W}\) of \(V_W\) over \(E_{\mathcal D}\) such that
\[
h_W(b_a,b_c)=\delta_{ac}.
\]

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.GenusMassStd -->
**Named Proposition 10 (Genus mass of the standard lattice).** Let \(\mathcal D\) be a data object. The condition \(\mathrm{GenusMassStd}(\mathcal D)\) asserts that for every Hermitian space \(W\) over \(E_{\mathcal D}\) with \(\mathrm{SigOK}\) and constant signature \((\operatorname{rank}W,0)\),
\[
\mathrm{mass}(h_W,L_{W,0})
=
\mathrm{massI}(\mathcal D,\operatorname{rank}W),
\]
where \(\mathrm{massI}(\mathcal D,M)\) is the mass of the standard Hermitian lattice \((\mathrm{stdForm}(E_{\mathcal D},M),\mathrm{stdLat}(E_{\mathcal D},M))\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.HostInputsF -->
**Named Proposition 11 (Host inputs for a family).** Let \(\mathcal F\) be a family with parameter \(\varepsilon\). The condition \(\mathrm{HostInputsF}(\mathcal F)\) holds when every member \(\mathcal D_{\mathcal F}(x,i)\) satisfies the HC formal-degree condition of Proposition 8, the orthonormal-basis condition of Proposition 9, and the standard genus-mass condition of Proposition 10.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.VolRatioTrueF -->
**Named Proposition 12 (True volume ratio for a family).** Let \(\mathcal F\) be a family with parameter \(\varepsilon\). The condition \(\mathrm{VolRatioTrueF}(\mathcal F)\) holds when every member \(\mathcal D_{\mathcal F}(x,i)\) satisfies the volume-ratio condition of Proposition 7.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkTies -->
**Named Proposition 13 (Real ties imply the standard ties).** The condition \(\mathrm{LinkTies}\) asserts that for every parameter \(\varepsilon\) and every family \(\mathcal F\) with that parameter, if \(\mathrm{TiedRealF}(\mathcal F)\) holds, then the family ties condition \(\mathrm{TiesF}(\mathcal F)\) holds. Here \(\mathrm{TiesF}\) is the conjunction of the volume tie and the formal-degree existence tie: for every member, every Hermitian space \(W\) over \(E_{\mathcal D}\) with \(\mathrm{SigOK}\) and constant signature \((P,Q)\) admits an admissible volume measure \(\mu\) on \(U(W)(\mathbb A_{F_{\mathcal D}})\), and for every such \(\mu\) there exists a fundamental domain \(\mathcal F\) for \(U(W)(F_{\mathcal D})\) and every such fundamental domain satisfies \(\mu(\mathcal F)=\mathrm{vol}(W)\), and every parameter \(\tau\) is realized as the formal degree \(\mathrm{dsig}(\tau)\) of a discrete-series representation with the prescribed scaling.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SiegelWeilPartOneFromWeil -->
**Named Proposition 14 (Part one of Siegel–Weil from the CM condition).** The condition \(\mathrm{SiegelWeilPartOneFromWeil}\) asserts that for every parameter \(\varepsilon\) and every family \(\mathcal F\), the Weil–Siegel CM condition of Proposition 4 implies \(\mathrm{FamilyPartOne}(\mathcal F)\). The latter requires every member of the family to satisfy the seven-part Siegel–Weil CM statement \(\mathrm{SW}_{1a1},\dots,\mathrm{SW}_{1c3}\) for all CM extensions and nondegenerate Hermitian matrices.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SiegelWeilFamilyFromWeil -->
**Named Proposition 15 (Kudla family statement from the gauge condition).** The condition \(\mathrm{SiegelWeilFamilyFromWeil}\) asserts that for every parameter \(\varepsilon\) and every family \(\mathcal F\), the Weil–Siegel gauge condition of Proposition 5 implies the Kudla family statement for \(\mathcal F\). That family statement requires, for every member \(\mathcal D\), both the seven global Weil–Siegel gauge conditions \(\mathrm{ForAllCM}(\mathrm{SWa1}),\dots,\mathrm{ForAllCM}(\mathrm{SWc3})\) (that is, \(\mathrm{WeilSiegelGauge}\)) and the seven specializations of \(\mathrm{SWa1},\dots,\mathrm{SWc3}\) to the member's CM extension \((F_{\mathcal D},E_{\mathcal D},\sigma)\) and all nondegenerate Hermitian matrices over \(E_{\mathcal D}\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link2All -->
**Named Proposition 16 (Mass-ratio input implies the global mass-volume package).** The condition \(\mathrm{Link2All}\) asserts that \(\mathrm{MassRatioStd}\) implies \(\mathrm{MassVolumeBoundsAll}\). The latter is the conjunction of three global statements: the CM standard mass ratio of Proposition 6; the general Hermitian Siegel mass ratio \(\mathrm{mass}(h,L)/\mathrm{mass}(h',L')=R(K,M)\) for every unramified CM field \(K\), every integer \(M\ge3\), and any symmetric Hermitian lattices \((V,h,L)\) and \((V',h',L')\) over \(K\) admitting orthonormal \(\mathcal O_K\)-bases of ranks \(M\) and \(M-1\) respectively; and the logarithmic \(L\)-value zeta bound
\[
\bigl|\log L_\eta(K,M)\bigr|
\le f(K)\log\zeta(M)
\]
for every unramified CM field \(K\) and every \(M\ge2\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link2 -->
**Named Proposition 17 (Family mass-volume bounds).** The condition \(\mathrm{Link2}\) asserts that for every parameter \(\varepsilon\) and every family \(\mathcal F\), if \(\mathrm{TiedRealF}(\mathcal F)\), \(\mathrm{MassRatioStd}\), \(\mathrm{HostInputsF}(\mathcal F)\), and \(\mathrm{VolRatioTrueF}(\mathcal F)\) all hold, then \(\mathrm{FamilyMassVolumeBounds}(\mathcal F)\) holds. This means every member \(\mathcal D\) satisfies \(\mathrm{VolumeMass}(\mathcal D)\), which is the conjunction of: the existence of norm \(\pm1\) vectors and codimension-one isometric subspaces with the volume ratio \(R(E_{\mathcal D},\operatorname{rank}W)\); the identification of volumes with standard masses, namely \(\mathrm{vol}(W)=\mathrm{massI}(\mathcal D,\operatorname{rank}W)\) in the positive-definite case and \(\mathrm{vol}(W)=\mathrm{massI}(\mathcal D,P+Q)\) when the signature is \((P,Q)\) with \(P\ge2\); the mass-ratio identity
\[
\frac{\mathrm{massI}(\mathcal D,M)}{\mathrm{massI}(\mathcal D,M-1)}=R(E_{\mathcal D},M)
\]
for \(M\ge3\); and the logarithmic \(L\)-value bound for \(E_{\mathcal D}\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link3All -->
**Named Proposition 18 (Uniform general representation-dimension bound).** The condition \(\mathrm{Link3All}\) asserts that there exists a constant \(C>0\) such that for every \(C_3\ge C\), every parameter \(\varepsilon\), and every family \(\mathcal F\), if \(\mathrm{TiedRealF}(\mathcal F)\) holds, every member satisfies the HC formal-degree condition of Proposition 8, and \(\mathrm{FamilyTheoremThreeAdmitted}(\mathcal F)\) holds, then \(\mathrm{FamilyTheoremThreeGeneral}(\mathcal F,C_3)\) holds. The admitted condition means every member satisfies three discrete-series facts (for all \(n\), sign vectors \(\varepsilon\in\{0,1\}^n\), HC parameters \(\lambda\), and discrete-series representations \(\sigma\) on a complete complex inner-product space \(H\)): (1) under the gap bound \(120n\min(n_+(\varepsilon),n_-(\varepsilon))^{3/2}\le h\), for the orthogonal projection \(E\) onto the lowest \(K\)-type subspace \(W_K=\mathrm{lowKSub}(\varepsilon,\lambda,\sigma)\), any highest-weight unit vector \(w\), and any \(X\in\mathfrak p(\varepsilon)\), the compression \(E\circ\sigma(\exp X)\circ E\) is positive and equals \((\dim_{\mathbb C}W_K)\int_{K_\varepsilon}\mathrm{wtF}(\lambda,X,k)\,\mathrm{rank}_1(\sigma(k)w)\,d\mu_K(k)\); (2) every discrete-series representation \(\sigma\) has a formal degree \(d>0\) with respect to \(\mu_G(\varepsilon)\); and (3) the lowest \(K\)-type subspace \(\mathrm{lowKSub}(\varepsilon,\lambda,\sigma)\) is an irreducible \(K\)-type of highest weight \(\mathrm{lowK}(\varepsilon,\lambda)\) with complex dimension \(d_\tau(\varepsilon,\lambda)\). The general conclusion means every member satisfies the representation-dimension estimate with constant \(C_3\), giving explicit lower and upper bounds for formal degrees of nonzero vectors in discrete-series representations in terms of the sign vector, spectral parameters, rank data, and \(C_3\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link3 -->
**Named Proposition 19 (Uniform pointwise representation-dimension bound).** The condition \(\mathrm{Link3}\) is the same uniform statement as Proposition 18, except that the conclusion is \(\mathrm{FamilyTheoremThree}(\mathcal F,C_3)\). This means every member satisfies the pointwise gap-to-formal-degree estimate: for every \(\epsilon_0\) with \(\exp(-r_{\mathcal D})\le\epsilon_0<1/2\) and every \(\rho\in\mathrm{Tau}_{\mathcal D}\), if the row parameters have gap at least the prescribed \(C_3\)-gap, then
\[
(1-\epsilon_0)\dim V(\lambda_\rho)
\le \mathrm{dsig}_{\mathcal D}(\rho)
\le
4\,d_\tau(\mathrm{rowSgn}(\mathcal D),\lambda_\rho)
\bigl(C_3\,p_Yq_Yr_{\mathcal D}|\lambda_\rho|\bigr)^{p_Yq_Y},
\]
where \(\dim V(\lambda_\rho)\) is the Weyl dimension polynomial evaluated at the row parameters, \(d_\tau\) is the Vandermonde-type factor, \(p_Y,q_Y\) are the signature integers of the base space, and \(|\lambda_\rho|\) is the maximum absolute difference of the row parameters.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link4p -->
**Named Proposition 20 (Universal pro-group level condition).** The condition \(\mathrm{Link4p}\) asserts that for every data object \(\mathcal D\) and every level datum \(\mathcal L\) for it, the conclusion \(\mathrm{Conclusion4p}(\mathcal D,\mathcal L)\) holds. This conclusion says that for every word \(u\), the level object \(\mathcal L(u)\) satisfies the pro-group condition: for each \(i\in\{0,1\}\) and each finite place \(v\) over the prime \(g_{\mathcal D,i}\), the local subgroup \(U_{\mathrm{loc},v}\) is a pro-\(g_{\mathcal D,i}\) group, that is, it is compact and every open normal subgroup has index a power of \(g_{\mathcal D,i}\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link4 -->
**Named Proposition 21 (Uniform standard-lattice properties).** The condition \(\mathrm{Link4}\) asserts that there exists \(C>0\) such that for every \(C_3\ge C\), every parameter \(\varepsilon\), and every family \(\mathcal F\), if \(\mathrm{TiedRealF}(\mathcal F)\), \(\mathrm{TiedFrameF}(\mathcal F)\), \(\mathrm{MassRatioStd}\), \(\mathrm{HostInputsF}(\mathcal F)\), \(\mathrm{VolRatioTrueF}(\mathcal F)\), and the admitted family condition \(\mathrm{AdmF}(\mathcal F)\) all hold, then \(\mathrm{FamilyPartFour}(\mathcal F,C_3)\) holds. Here \(\mathrm{AdmF}\) is the conjunction of the admitted family condition of Proposition 18 and the level condition. The conclusion \(\mathrm{FamilyPartFour}\) requires every member to satisfy the standard-lattice properties with constant \(C_3\): index bounds for the two primes, rank identities, the prime-order isometry bound (every nontrivial unitary automorphism of \(X_0\) of prime order \(g\) satisfies \(g-1\le 2f_{\mathcal D}k_{\mathcal D}\)), the pro-group condition of Proposition 20, triviality of class-zero stabilizers for every word whenever \(2f_{\mathcal D}k_{\mathcal D}<g_{\mathcal D,i}-1\) for some \(i\in\{0,1\}\), the orbit-stabilizer identity \(|\mathrm{GL}_{k_{\mathcal D}}(\mathbb F_v)|=|\mathrm{Stab}(\varphi)|\,(T_{\mathcal D,u}^{k_{\mathcal D}}-1)\) for every nonzero \(\varphi\in\mathbb F_v^{k_{\mathcal D}}\), the class-number formula, the base-multiplicity dimension formula, the existence of an orthonormal lattice of rank \(k_{\mathcal D}\), and the lower bound for \(D^*_{\mathcal D}\) from the gap.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FamilyBoundWithConstant -->
**Named Proposition 22 (Uniform family bound with constant).** The condition \(\mathrm{FamilyBoundWithConstant}\) asserts that there exists \(C>0\) such that for every \(C_3\ge C\), every parameter \(\varepsilon\), and every family \(\mathcal F\), if \(\mathrm{TiedRealF}(\mathcal F)\), \(\mathrm{TiedFrameF}(\mathcal F)\), \(\mathrm{WeilSiegelCM}\), \(\mathrm{MassRatioStd}\), \(\mathrm{HostInputsF}(\mathcal F)\), \(\mathrm{VolRatioTrueF}(\mathcal F)\), and \(\mathrm{AdmF}(\mathcal F)\) all hold, then the full conclusion on the family \(\mathrm{ConclusionOnFamily}(\mathcal F,C_3)\) holds. That conclusion is the conjunction of: part one of the Siegel–Weil CM statement; the global mass-volume package of Proposition 16; the family mass-volume bounds of Proposition 17; the general representation-dimension estimate; the pointwise representation-dimension estimate; the standard-lattice properties; the section-B part-four estimates, which require for every \(C_0\) an eventual bound for the section-B data with constants \(C_3,C_0\); and the part-five family bounds, which require for every \(C_0\) an eventual constant \(C\) and threshold so that the part-five conclusion holds for all members with constants \(C_0,C\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FamilyBoundWithConstantLiteral -->
**Named Proposition 23 (Uniform literal Kudla family bound).** The condition \(\mathrm{FamilyBoundWithConstantLiteral}\) is the same uniform statement as Proposition 22, except that the conclusion is the literal Kudla family statement with constant \(C_3\). Since that statement is an implication from \(\mathrm{AdmF}(\mathcal F)\) and \(\mathrm{TiesF}(\mathcal F)\) to \(\mathrm{ConclusionOnFamily}(\mathcal F,C_3)\), the content is: if the family also satisfies the ties condition, then the full conclusion on the family holds.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SplitTiedF -->
**Named Proposition 24 (Split-tied family).** Let \(\mathcal F\) be a family with parameter \(\varepsilon\). The condition \(\mathrm{SplitTiedF}(\mathcal F)\) holds when, for every real \(x\) above the family threshold and every index \(i\in I_{\mathcal F}(x)\), the member \(\mathcal D=\mathcal D_{\mathcal F}(x,i)\) satisfies the following split conditions: each prime \(g_{\mathcal D,j}\), \(j=0,1\), splits completely in the sense that the number of prime ideals over it equals \(f_{\mathcal D}\) and every residue field has cardinality equal to that prime; and, for every word \(u\), the integer parameter \(T_{\mathcal D,u}\) splits completely in the same sense.

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Mu0TieF -->
**Named Proposition 25 (Base-multiplicity-tied family).** Let \(\mathcal F\) be a family with parameter \(\varepsilon\). The condition \(\mathrm{Mu0TieF}(\mathcal F)\) holds when, for every real \(x\) above the family threshold, every index \(i\in I_{\mathcal F}(x)\), and every word \(u\), the member \(\mathcal D=\mathcal D_{\mathcal F}(x,i)\) satisfies the base-multiplicity tie: if the action on the zeroth column class is free, meaning every stabilizer of a class-zero column is trivial, then
\[
\dim_{\mathbb C}\mathrm{Mu0}(\mathcal D,u)
=
|\mathrm{cls}_{\mathcal D}(0)|
\prod_{\rho\in\mathrm{Tau}_{\mathcal D}}
\dim V(u_\rho),
\]
where \(u_\rho\in\mathbb R^{k_{\mathcal D}}\) is the \(k_{\mathcal D}\)-tuple of HC \(u\)-parameters of \(\mathcal D\) at word \(u\) and parameter \(\rho\), and
\[
\dim V(x)=\frac{\mathrm{vand}(x)}{\prod_{a=0}^{k_{\mathcal D}-1}a!},
\qquad
\mathrm{vand}(x)=\prod_{a<b}(x_a-x_b).
\]

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkCount5 -->
**Named Proposition 26 (Uniform logarithmic count condition).** The condition \(\mathrm{LinkCount5}\) asserts that for every parameter \(\varepsilon\) and every family \(\mathcal F\), if \(\mathrm{TiedRealF}(\mathcal F)\), \(\mathrm{TiedFrameF}(\mathcal F)\), \(\mathrm{MassRatioStd}\), \(\mathrm{HostInputsF}(\mathcal F)\), \(\mathrm{VolRatioTrueF}(\mathcal F)\), and \(\mathrm{AdmF}(\mathcal F)\) all hold, then the family satisfies the count condition \(\mathrm{CountF}(\mathcal F)\). This means there exist \(C\ge0\) and a threshold \(x_0\) such that for every \(x\ge x_0\), every index \(i\), and every word \(u\),
\[
\sum_{j=1}^{m_{\mathcal D}}\frac1{f_{\mathcal D}}
\sum_{\rho\in\mathrm{Tau}_{\mathcal D}}
\log\frac{w_j(\rho)\,v_{\mathcal D}}{\pi}
+
m_{\mathcal D}\log(g_{\mathcal D,0}g_{\mathcal D,1})
-
C\left(La_{\mathcal D}+\frac{m_{\mathcal D}^2La_{\mathcal D}}{k_{\mathcal D}}\right)
\le
\log T_{\mathcal D,u},
\]
\[
\log T_{\mathcal D,u}\le C\,m_{\mathcal D}\,x^{\varepsilon},
\]
and, for every word \(u'\),
\[
\bigl|\log T_{\mathcal D,u}-\log T_{\mathcal D,u'}\bigr|
\le C\log k_{\mathcal D}.
\]
Here \(w_j(\rho)=e_{j-1}(\rho)\) for \(1\le j\le m_{\mathcal D}\) (from the HC parameter tuple of \(\mathcal D\) at \(\rho\)), \(v_{\mathcal D}=rdE_{\mathcal D}/2\) with \(rdE_{\mathcal D}=|\Delta_{E_{\mathcal D}}|^{1/[E_{\mathcal D}:\mathbb Q]}\), and \(La_{\mathcal D}=\log(a_{\mathcal D}rdE_{\mathcal D})\) with \(a_{\mathcal D}=x e^{x^\varepsilon}\).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkProviso -->
**Named Proposition 27 (Uniform chosen proviso).** The condition \(\mathrm{LinkProviso}\) asserts that for every parameter \(\varepsilon\) and every family \(\mathcal F\), if \(\mathrm{TiedRealF}(\mathcal F)\), \(\mathrm{TiedFrameF}(\mathcal F)\), \(\mathrm{SplitTiedF}(\mathcal F)\), \(\mathrm{Mu0TieF}(\mathcal F)\), \(\mathrm{MassRatioStd}\), \(\mathrm{HostInputsF}(\mathcal F)\), \(\mathrm{VolRatioTrueF}(\mathcal F)\), and \(\mathrm{AdmF}(\mathcal F)\) all hold, then there exists \(C_0\ge1\) such that, eventually in \(x\), for every index \(i\) and every word \(u\),
\[
\frac1{C_0}
\le
\frac{\dim\mathrm{Mu0}\bigl(\mathcal D_{\mathcal F}(x,i),u\bigr)\,
\mathrm{GamL}\bigl(L_{\mathcal F}(x,i)\bigr)^2}
{D^*_{\mathcal D_{\mathcal F}(x,i)}}
\le
C_0.
\]
Here
\[
\mathrm{GamL}(L)
=
\exp\left(C_{\Gamma}\cdot m_{\mathcal D}^5\cdot f_{\mathcal D}\cdot x^\varepsilon\right),
\]
where \(C_{\Gamma}\) is the Gamma-growth exponent constant recorded in the size datum \(L_{\mathcal F}(x,i)\), and \(D^*_{\mathcal D}\) is the real parameter of the data object \(\mathcal D\).
