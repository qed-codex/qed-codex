---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/ClassSetAssembly.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the linear algebra, integrality, denominator, and finiteness arguments needed to assemble a finite class set for Hermitian lattices over a number field. The main results are the finite-assembly theorem for a family of integral lattices under finite-intermediate and trace-isometry hypotheses, the finite-core theorem obtained by combining short-vector and covolume bounds, and the final theorem deriving class-set finiteness from six ambient properties. The central idea is to use positivity of the trace form to make the rational Gram matrix nonsingular, clear denominators to obtain bounded denominators, use finite-intermediate hypotheses to reduce to finitely many additive subgroups, construct isometries from matching finite trace data, and finally use short-vector and covolume bounds to choose finitely many representatives up to isometry.

Throughout, let \(K\) be a number field with an involution \(a\mapsto\overline a\), let \(\mathcal O_K\) be its ring of integers, and let \(\operatorname{Tr}:K\to \mathbb Q\) be the field trace. Let \(V\) be a \(K\)-vector space. A form \(h:V\times V\to K\) is conjugate-linear in the first argument and linear in the second; we write \(h(x,y)\in K\), and call \(h\) symmetric if \(h(x,y)=\overline{h(y,x)}\) for all \(x,y\in V\). The trace form of \(h\) is \((x,y)\mapsto \operatorname{Tr}(h(x,y))\). Positivity means \(\operatorname{Tr}(h(x,x))>0\) for every nonzero \(x\in V\). For a \(K\)-linear automorphism \(g\) of \(V\), let \(\operatorname{Isom}(h)\) be the subgroup of those \(g\) satisfying \(h(gx,gy)=h(x,y)\) for all \(x,y\in V\). For an \(\mathcal O_K\)-submodule \(M\subseteq V\), write \(gM\) for its image under \(g\). A \(\mathbb Z\)-submodule \(\Lambda\subseteq\mathbb R^n\) is a discrete \(\mathbb Z\)-lattice in \(\mathbb R^n\) if it is discrete in the subspace topology and its \(\mathbb R\)-linear span is all of \(\mathbb R^n\); its covolume \(\operatorname{covol}(\Lambda)\) is the \(n\)-dimensional Lebesgue measure of a fundamental domain of \(\Lambda\) in \(\mathbb R^n\) (equivalently, \(|\det B|\) for any \(\mathbb Z\)-basis \(B\) of \(\Lambda\)).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_add_left -->
**Lemma 1 (Additivity in the first argument).** For all \(x,y,z\in V\),
\[
\operatorname{Tr}\bigl(h(x+y,z)\bigr)=\operatorname{Tr}\bigl(h(x,z)\bigr)+\operatorname{Tr}\bigl(h(y,z)\bigr).
\]
Indeed, \(h\) is additive in its first argument and \(\operatorname{Tr}\) is additive.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_sub_left -->
**Lemma 2 (Subtraction in the first argument).** For all \(x,y,z\in V\),
\[
\operatorname{Tr}\bigl(h(x-y,z)\bigr)=\operatorname{Tr}\bigl(h(x,z)\bigr)-\operatorname{Tr}\bigl(h(y,z)\bigr).
\]
This follows from additivity and subtraction in the first argument.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_add_right -->
**Lemma 3 (Additivity in the second argument).** For all \(x,y,z\in V\),
\[
\operatorname{Tr}\bigl(h(z,x+y)\bigr)=\operatorname{Tr}\bigl(h(z,x)\bigr)+\operatorname{Tr}\bigl(h(z,y)\bigr).
\]
This uses linearity of \(h\) in its second argument.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_ratCast_mul -->
**Lemma 4 (Rational homogeneity of the trace).** For \(q\in\mathbb Q\) and \(a\in K\),
\[
\operatorname{Tr}(q a)=q\operatorname{Tr}(a),
\]
where \(q\) on the left is its image in \(K\) and on the right is its image in \(\mathbb Q\). This is the \(\mathbb Q\)-linearity of the field trace.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_qsmul_left -->
**Lemma 5 (Rational homogeneity in the first argument).** For \(q\in\mathbb Q\) and \(x,y\in V\),
\[
\operatorname{Tr}\bigl(h(qx,y)\bigr)=q\operatorname{Tr}\bigl(h(x,y)\bigr).
\]
Because \(q\) is rational, it is fixed by the conjugation used in the first argument, so \(h(qx,y)=q h(x,y)\); then Lemma 4 applies.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_qsmul_right -->
**Lemma 6 (Rational homogeneity in the second argument).** For \(q\in\mathbb Q\) and \(x,y\in V\),
\[
\operatorname{Tr}\bigl(h(x,qy)\bigr)=q\operatorname{Tr}\bigl(h(x,y)\bigr).
\]
This follows from linearity of \(h\) in the second argument and Lemma 4.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_sum_left -->
**Lemma 7 (Finite sums in the first argument).** For a finite index set \(J\), vectors \(v_j\in V\), and \(y\in V\),
\[
\operatorname{Tr}\Bigl(h\Bigl(\sum_{j\in J}v_j,y\Bigr)\Bigr)
=\sum_{j\in J}\operatorname{Tr}\bigl(h(v_j,y)\bigr).
\]
This is additivity in the first argument together with additivity of the trace.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_tr_sum_right -->
**Lemma 8 (Finite sums in the second argument).** For a finite index set \(J\), vectors \(v_j\in V\), and \(y\in V\),
\[
\operatorname{Tr}\Bigl(h\Bigl(y,\sum_{j\in J}v_j\Bigr)\Bigr)
=\sum_{j\in J}\operatorname{Tr}\bigl(h(y,v_j)\bigr).
\]
This is linearity in the second argument.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_trace_int -->
**Lemma 9 (Integrality of the trace).** If \(o\in\mathcal O_K\), then \(\operatorname{Tr}(o)\in\mathbb Z\). More precisely, the trace of an algebraic integer in \(K\) is an integer. The proof uses that \(o\) is integral over \(\mathbb Z\), that its trace is integral over \(\mathbb Z\), and that \(\mathbb Z\) is integrally closed in \(\mathbb Q\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_dint -->
**Lemma 10 (Integrality after multiplying by \(d\)).** Let \(d\in\mathbb N\) and \(x,y\in V\). If \(d\,h(x,y)\in\mathcal O_K\) inside \(K\), then there exists \(z\in\mathbb Z\) such that
\[
d\,\operatorname{Tr}\bigl(h(x,y)\bigr)=z.
\]
Indeed, write \(d\,h(x,y)=o\in\mathcal O_K\); then \(d\operatorname{Tr}(h(x,y))=\operatorname{Tr}(o)\), which is an integer by Lemma 9.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_nondeg -->
**Lemma 11 (Nondegeneracy against a real basis).** Suppose \(h\) is positive in the trace sense. Let \(\iota:V\to\mathbb R^n\) be an additive map satisfying
\[
\langle \iota x,\iota y\rangle_{\mathbb R}
=\operatorname{Tr}\bigl(h(x,y)\bigr)
\]
for all \(x,y\in V\), where the right-hand side is viewed in \(\mathbb R\). Let \(u_1,\dots,u_n\in V\) and suppose \(\iota(u_1),\dots,\iota(u_n)\) are real-linearly independent. If \(y\in V\) satisfies
\[
\operatorname{Tr}\bigl(h(y,u_j)\bigr)=0
\]
for every \(j\), then \(y=0\). The proof uses that \(n\) independent vectors in \(\mathbb R^n\) form a basis, so \(\iota y\) is orthogonal to a basis and hence is zero; positivity then forces \(y=0\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_qindep -->
**Lemma 12 (Rational independence).** Let \(K\) be a number field, \(V\) a \(K\)-vector space, \(\iota:V\to\mathbb R^n\) additive, and \(u_1,\dots,u_n\in V\). If \(\iota(u_1),\dots,\iota(u_n)\) are real-linearly independent, then the \(u_j\) are rationally independent: whenever \(q_j\in\mathbb Q\) and
\[
\sum_{j=1}^n q_j u_j=0,
\]
one has \(q_j=0\) for all \(j\). Applying \(\iota\) gives a real linear relation among the independent vectors \(\iota(u_j)\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_coord_zero -->
**Lemma 13 (Nonsingularity of the rational Gram matrix).** Under the hypotheses of Lemma 11, let \(u_1,\dots,u_n\in V\) have real-linearly independent images under \(\iota\). If \(r_1,\dots,r_n\in\mathbb Q\) satisfy
\[
\sum_{i=1}^n r_i\,\operatorname{Tr}\bigl(h(u_i,u_j)\bigr)=0
\]
for every \(j\), then all \(r_i=0\). Indeed, set \(y=\sum_i r_i u_i\). Lemmas 5 and 7 give \(\operatorname{Tr}(h(y,u_j))=0\) for all \(j\), so Lemma 11 gives \(y=0\); Lemma 12 then gives \(r=0\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_span -->
**Lemma 14 (Rational spanning).** Under the hypotheses of Lemma 13, every \(x\in V\) is a rational linear combination of \(u_1,\dots,u_n\): there exist \(t_1,\dots,t_n\in\mathbb Q\) with
\[
x=\sum_{i=1}^n t_i u_i.
\]
The rational Gram matrix defines an injective endomorphism of \(\mathbb Q^n\) by Lemma 13; since \(\mathbb Q^n\) is finite-dimensional, it is bijective. Solving the corresponding linear system and applying Lemma 11 to the difference \(x-\sum_i t_i u_i\) gives the claim.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_denom -->
**Lemma 15 (Clearing denominators).** Under the hypotheses of Lemma 13, let \(d\in\mathbb N\) with \(d>0\). Suppose that for all \(i,j\),
\[
d\,\operatorname{Tr}\bigl(h(u_i,u_j)\bigr)\in\mathbb Z.
\]
Then there exists a nonzero integer \(e\) such that for every \(x\in V\) satisfying
\[
d\,\operatorname{Tr}\bigl(h(x,u_j)\bigr)\in\mathbb Z
\]
for all \(j\), one has
\[
e x\in \Bigl\langle u_1,\dots,u_n\Bigr\rangle_{\mathbb Z},
\]
the additive subgroup generated by the \(u_j\). The proof writes \(x=\sum_i t_i u_i\) using Lemma 14, forms the integer Gram matrix \(G_{ij}=d\operatorname{Tr}(h(u_i,u_j))\), observes that \(G\) is nonsingular over \(\mathbb Q\) by Lemma 13, and takes \(e=\det G\). The adjugate identity then shows that \(e t_i\in\mathbb Z\) for all \(i\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_finite_rat -->
**Lemma 16 (Finiteness of bounded rationals with fixed denominator).** For \(d\in\mathbb N\) with \(d>0\) and \(R\in\mathbb R\), the set
\[
\left\{q\in\mathbb Q:\ d q\in\mathbb Z,\ |q|\le R\right\}
\]
is finite. Indeed, every such \(q\) has the form \(z/d\) with \(z\in\mathbb Z\) and \(|z|\le dR\), and there are only finitely many such integers \(z\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_torsion -->
**Lemma 17 (Scaling a subgroup by a nonzero integer).** Let \(K\) have characteristic zero, let \(V\) be a \(K\)-vector space, let \(u_1,\dots,u_n\in V\), and let \(e\in\mathbb Z\setminus\{0\}\). The subgroup generated by \(e^{-1}u_1,\dots,e^{-1}u_n\) is contained in the preimage under multiplication by \(e\) of the subgroup generated by \(u_1,\dots,u_n\). In other words, if \(z\in\langle e^{-1}u_i\rangle\), then \(e z\in\langle u_i\rangle\). This uses only \(e(e^{-1}u_i)=u_i\) and characteristic zero to make \(e\) invertible in \(K\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_le_Q -->
**Lemma 18 (Recovering a vector from a scaled subgroup).** With the same notation, if \(e\ne0\) and \(e x\in\langle u_1,\dots,u_n\rangle\), then
\[
x\in \langle e^{-1}u_1,\dots,e^{-1}u_n\rangle.
\]
Indeed, applying \(e^{-1}\) to a representation of \(e x\) gives a representation of \(x\) in the scaled subgroup.

<!-- lean: Formalism.HermitianLatticesTheory.closure_range_le_closure_range_inv_smul -->
**Lemma 19 (Inclusion after inverse scaling).** For \(e\ne0\),
\[
\langle u_1,\dots,u_n\rangle
\subseteq
\langle e^{-1}u_1,\dots,e^{-1}u_n\rangle.
\]
Each generator satisfies \(u_i=e(e^{-1}u_i)\), so it lies in the subgroup generated by the scaled vectors.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_finite_between -->
**Lemma 20 (Finite intermediate subgroups).** Assume the finite-intermediate property: for every additive group \(W\) and additive subgroups \(P_0\le P_1\) with finite quotient \(P_1/P_0\), there are only finitely many additive subgroups between \(P_0\) and \(P_1\). Let \(u_1,\dots,u_n\in V\) and \(e\ne0\). Then the set of additive subgroups \(M\subseteq V\) satisfying
\[
\langle u_1,\dots,u_n\rangle
\le M
\le
\langle e^{-1}u_1,\dots,e^{-1}u_n\rangle
\]
is finite. Indeed, Lemma 19 gives the left inclusion. Lemma 17 shows that the quotient of the upper subgroup by the lower subgroup is killed by \(e\), hence is finite because it is generated by \(n\) elements. The finite-intermediate property then applies.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_exists_isom -->
**Theorem 21 (Isometry from matching trace data).** Let \(h\) be positive in the trace sense, let \(\iota:V\to\mathbb R^n\) satisfy the inner-product identity of Lemma 11, and let \(u_1,\dots,u_n\) and \(u'_1,\dots,u'_n\) be two \(n\)-tuples in \(V\) whose images under \(\iota\) are real-linearly independent. Let \(\omega\) be a \(\mathbb Q\)-basis of \(K\). Suppose the Gram matrices agree:
\[
\operatorname{Tr}\bigl(h(u_i,u_l)\bigr)
=
\operatorname{Tr}\bigl(h(u'_i,u'_l)\bigr)
\]
for all \(i,l\), and suppose also that for every basis element \(\omega_k\),
\[
\operatorname{Tr}\bigl(h(\omega_k u_i,u_l)\bigr)
=
\operatorname{Tr}\bigl(h(\omega_k u'_i,u'_l)\bigr)
\]
for all \(i,l\). Then there exists a \(K\)-linear automorphism \(\varphi\) of \(V\) such that
\[
\operatorname{Tr}\bigl(h(\varphi x,\varphi y)\bigr)
=
\operatorname{Tr}\bigl(h(x,y)\bigr)
\]
for all \(x,y\in V\), and such that \(\varphi(u_i)=u'_i\) for every \(i\). The proof uses Lemma 14 to write elements rationally in the \(u_i\), Lemma 11 to prove well-definedness and injectivity, the symmetric argument for the inverse, and the \(\mathbb Q\)-basis condition to verify \(K\)-linearity.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_mem_zmap -->
**Lemma 22 (Membership in the image lattice).** Let \(V\) have a compatible \(\mathcal O_K\)-module structure, let \(\iota:V\to\mathbb R^n\) be additive, and let \(M\subseteq V\) be an \(\mathcal O_K\)-submodule. Define \(\operatorname{Im}_\iota(M)\) to be the \(\mathbb Z\)-submodule of \(\mathbb R^n\) consisting of all \(\iota(x)\) with \(x\in M\). Then for \(v\in\mathbb R^n\),
\[
v\in \operatorname{Im}_\iota(M)
\iff
\exists x\in M,\ \iota(x)=v.
\]
This is the defining property of the image lattice.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_min -->
**Lemma 23 (Minimal norm in an integral lattice).** Let \(h\) be positive in the trace sense, let \(\iota\) satisfy the inner-product identity, let \(d\in\mathbb N\) with \(d>0\), and let \(M\subseteq V\) be an \(\mathcal O_K\)-submodule such that
\[
d\,h(x,y)\in\mathcal O_K
\]
for all \(x,y\in M\). Then for every nonzero \(x\in M\),
\[
\frac1d\le \lVert \iota(x)\rVert.
\]
Indeed, Lemma 10 gives \(d\operatorname{Tr}(h(x,x))\in\mathbb Z\). Positivity makes this integer positive, hence at least \(1\). Since \(\lVert \iota(x)\rVert^2=\operatorname{Tr}(h(x,x))\), we get \(d\lVert \iota(x)\rVert^2\ge1\), and because \(d\ge1\), this implies \(\lVert \iota(x)\rVert\ge1/d\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_w_mem -->
**Lemma 24 (Integral basis elements are integral).** The element \(1\in K\) and every element of an integral basis of \(K\) lie in the image of \(\mathcal O_K\) in \(K\). Equivalently, each is an algebraic integer. This is used to ensure that multiplication by integral basis elements preserves \(\mathcal O_K\)-submodules.

<!-- lean: Formalism.HermitianLatticesTheory.classSetAssembly_main -->
**Theorem 25 (Finite assembly of a class set).** Assume the finite-intermediate property and the trace-isometry property: every \(K\)-linear automorphism preserving the trace form belongs to \(\operatorname{Isom}(h)\). Let \(h\) be positive in the trace sense, let \(\iota:V\to\mathbb R^n\) satisfy the inner-product identity, and suppose multiplication by every \(a\in K\) is bounded in the sense that there is \(C_a\in\mathbb R\) with
\[
\lVert \iota(a x)\rVert\le C_a\lVert \iota(x)\rVert
\]
for all \(x\in V\). Let \(d\in\mathbb N\) with \(d>0\), and let \(S\) be a set of \(\mathcal O_K\)-submodules such that
\[
d\,h(x,y)\in\mathcal O_K
\]
for every \(M\in S\) and all \(x,y\in M\). Suppose there is \(B\in\mathbb R\) such that every \(M\in S\) contains \(n\) vectors in \(M\) whose images under \(\iota\) are real-linearly independent and have norm at most \(B\). Then there exists a finite set \(s\subseteq S\) such that every \(M\in S\) is of the form \(gN\) for some \(N\in s\) and some \(g\in\operatorname{Isom}(h)\).

The proof uses Lemma 10 to see that the relevant trace pairings lie in \((1/d)\mathbb Z\), Lemma 16 to bound the possible Gram entries, Lemma 21 to construct isometries from matching finite data, Lemma 15 to clear denominators, Lemma 20 to reduce to finitely many intermediate subgroups, and the trace-isometry hypothesis to upgrade trace-preserving equivalences to elements of \(\operatorname{Isom}(h)\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetFinite_core -->
**Theorem 26 (Finite core from short vectors and covolume bounds).** Assume the short-vector property (for every \(N\in\mathbb N\), \(c>0\), and \(C\in\mathbb R\), there exists \(B\in\mathbb R\) such that every discrete \(\mathbb Z\)-lattice in \(\mathbb R^N\) with no nonzero vector of norm \(<c\) and covolume at most \(C\) contains \(N\) real-linearly independent vectors of norm at most \(B\)), the finite-intermediate property, and the trace-isometry property. Let \(h\) be positive in the trace sense, let \(\iota\) satisfy the inner-product identity, and suppose multiplication by every \(a\in K\) is bounded as in Theorem 25. Let \(d\in\mathbb N\) with \(d>0\), let \(C\in\mathbb R\), and let \(S\) be a set of \(\mathcal O_K\)-submodules satisfying the same integrality condition \(d\,h(x,y)\in\mathcal O_K\) for all \(x,y\in M\), \(M\in S\). Assume in addition that for every \(M\in S\), the image lattice \(\operatorname{Im}_\iota(M)\) is discrete and is a \(\mathbb Z\)-lattice in \(\mathbb R^n\), and that its covolume is at most \(C\). Then there exists a finite set \(s\subseteq S\) such that every \(M\in S\) is \(gN\) for some \(N\in s\) and some \(g\in\operatorname{Isom}(h)\).

The short-vector property provides a uniform bound \(B\) for independent lattice vectors in every lattice with no nonzero vectors of norm below \(1/d\) and covolume at most \(C\). Lemma 23 shows that each \(\operatorname{Im}_\iota(M)\) has exactly this lower norm bound. Lifting the short independent lattice vectors back to \(M\) and applying Theorem 25 gives the finite set of representatives.

An \(\mathcal O_K\)-lattice in \(V\) is a finitely generated \(\mathcal O_K\)-submodule spanning \(V\) over \(K\). For a maximal ideal \(\mathfrak p\) of \(\mathcal O_K\), let \(S_{\mathfrak p}\subseteq\mathcal O_K\) be the multiplicative submonoid generated by elements \(s\notin\mathfrak p\) whose star-conjugates (whenever they lie in \(\mathcal O_K\)) also lie outside \(\mathfrak p\), and define the localization \(\operatorname{loc}_{\mathfrak p}(M)=\{x\in V:\exists s\in S_{\mathfrak p},\ sx\in M\}\). The *genus* of an \(\mathcal O_K\)-lattice \(L\) with respect to \(h\) is the set of all \(\mathcal O_K\)-lattices \(M\subseteq V\) such that for every maximal ideal \(\mathfrak p\) of \(\mathcal O_K\), there exists \(g\in\operatorname{Isom}(h)\) with \(g(\operatorname{loc}_{\mathfrak p}(L))=\operatorname{loc}_{\mathfrak p}(M)\).

<!-- lean: Formalism.HermitianLatticesTheory.classSetFinite_of -->
**Theorem 27 (Class-set finiteness from the six properties).** Assume the following six ambient properties.

1. Trace realizability: for every number field \(K\), finite-dimensional \(K\)-vector space \(V\) with compatible \(\mathcal O_K\)-module structure, and symmetric positive definite \(h\), there exist \(n\), an additive inner-product-preserving map \(\iota:V\to\mathbb R^n\), bounded multiplication by every \(a\in K\), and, for every \(\mathcal O_K\)-lattice \(M\), a discrete \(\mathbb Z\)-lattice structure on \(\operatorname{Im}_\iota(M)\).
2. Genus covolume bound: in the same setting, for every such \(\iota\) and every \(\mathcal O_K\)-lattice \(L\), there is a constant \(C\) bounding the covolume of \(\operatorname{Im}_\iota(M)\) for all \(M\) in the genus of \(L\).
3. The short-vector property: for every \(N\), every \(c>0\), and every real \(C\), there is \(B\) such that every discrete \(\mathbb Z\)-lattice in \(\mathbb R^N\) with no nonzero vector of norm \(<c\) and covolume at most \(C\) contains \(N\) real-linearly independent vectors of norm at most \(B\).
4. Genus scale: for every symmetric \(h\) and every lattice \(L\), there is \(d\in\mathbb N\) with \(d>0\) such that \(d\,h(x,y)\in\mathcal O_K\) for all \(M\) in the genus of \(L\) and all \(x,y\in M\).
5. The finite-intermediate property of Lemma 20.
6. The trace-isometry property of Theorem 25.

Then the class-set finiteness property holds: for every number field \(K\), every finite-dimensional \(K\)-vector space \(V\) with compatible \(\mathcal O_K\)-module structure, every symmetric positive definite \(h\), and every \(\mathcal O_K\)-lattice \(L\), the genus of \(L\) has only finitely many classes under the action of \(\operatorname{Isom}(h)\).

The proof fixes \(K,V,h,L\). Trace realizability gives \(n\), \(\iota\), the bounded-multiplication condition, and the lattice property for all relevant image lattices. The genus covolume bound gives a uniform constant \(C\). Genus scale gives a positive integer \(d\) such that \(d\,h(x,y)\in\mathcal O_K\) for all \(x,y\) in every lattice in the genus. Applying Theorem 26 with \(S\) equal to the genus of \(L\) then produces a finite set of representatives for the genus under \(\operatorname{Isom}(h)\).
