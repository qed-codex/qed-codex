---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/ClassSetFiniteBoundedHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Assume the covolume boundedness property for dual Hermitian lattices. The main result is that the bounded class set property holds: for every nonzero pair of algebraic integers \(d,e\), the family of Hermitian \(\mathcal O_K\)-lattices satisfying the \(d\)-bounded inner-product condition and the \(e\)-dual inclusion admits a finite set of representatives modulo the Hermitian isometry group. The proof first replaces \(d\) by a positive integer multiple \(m\) using the absolute norm of a principal ideal, then applies the trace-realization and finite-core theorems for Hermitian lattices.

Throughout, \(K\) is a number field equipped with a ring involution \(a\mapsto a^*\), \(\mathcal O_K\) is its ring of integers, and \(V\) is a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure. A \(K\)-lattice in \(V\) is an \(\mathcal O_K\)-submodule \(M\subseteq V\) that is finitely generated over \(\mathcal O_K\) and spans \(V\) over \(K\). Let
\[
h:V\times V\longrightarrow K
\]
be a sesquilinear form (conjugate-linear in its first argument and \(K\)-linear in its second argument with respect to \(a\mapsto a^*\)) that is Hermitian-symmetric, i.e. \(h(y)(x)=h(x)(y)^*\) for all \(x,y\in V\), and positive definite in the sense that
\[
\operatorname{Tr}_{K/\mathbb Q}(h(x)(x))>0
\]
for every nonzero \(x\in V\). For an \(\mathcal O_K\)-submodule \(M\subseteq V\), define its Hermitian dual by
\[
M^{\vee_h}
=
\{x\in V:\ h(y)(x)\in\mathcal O_K\ \text{for all }y\in M\}.
\]
For \(e\in\mathcal O_K\) nonzero, write \(e^{-1}M=\{x\in V:e x\in M\}\). Let \(I(h)\) be the group of \(K\)-linear automorphisms \(g\) of \(V\) satisfying
\[
h(gx)(gy)=h(x)(y)
\]
for all \(x,y\in V\). For such \(g\) and an \(\mathcal O_K\)-submodule \(P\subseteq V\), let \(gP\) denote the image of \(P\) under \(g\), applying \(g\) first.

The covolume boundedness property for duals is the following. For every number field \(K\), finite-dimensional \(K\)-vector space \(V\), positive-definite Hermitian form \(h\) on \(V\), every \(n\) and additive map
\[
\iota:V\longrightarrow \mathbb R^n
\]
satisfying
\[
\langle \iota x,\iota y\rangle_{\mathbb R^n}
=
\operatorname{Tr}_{K/\mathbb Q}(h(x)(y)),
\]
and every nonzero \(e\in\mathcal O_K\), there exists a constant \(B\) such that for every \(K\)-lattice \(M\subseteq V\) with
\[
M^{\vee_h}\subseteq e^{-1}M,
\]
whenever the \(\mathbb Z\)-span \(\iota_*(M)\) of \(\iota(M)\) is a discrete \(\mathbb Z\)-lattice in \(\mathbb R^n\), its covolume is at most \(B\).

The bounded class set property is the following. For every such \(K,V,h\) and every nonzero \(d,e\in\mathcal O_K\), there exists a finite set \(s\) of \(\mathcal O_K\)-submodules of \(V\) such that every \(K\)-lattice \(M\subseteq V\) satisfying
\[
d\,h(x)(y)\in\mathcal O_K
\quad\text{for all }x,y\in M,
\]
and
\[
M^{\vee_h}\subseteq e^{-1}M,
\]
has the form \(M=gP\) for some \(P\in s\) and some \(g\in I(h)\).

<!-- lean: Formalism.UG.P.csBdd_nat_mul -->
**Lemma 1 (A nonzero algebraic integer divides a positive integer).** Let \(K\) be a number field with ring of integers \(\mathcal O_K\). For every nonzero \(a\in\mathcal O_K\), there exist a positive integer \(m\) and an element \(t\in\mathcal O_K\) such that
\[
m=a t
\]
in \(\mathcal O_K\).

*Proof.* Consider the principal ideal \((a)\subseteq\mathcal O_K\). Since \(a\neq 0\), this ideal is nonzero, so its absolute norm \(m=N((a))\) is a positive integer. The absolute norm of an ideal belongs to that ideal, hence \(m\in(a)\). Therefore \(m=a t\) for some \(t\in\mathcal O_K\). \(\square\)

<!-- lean: Formalism.UG.P.class_set_finite_bounded_holds -->
**Theorem 2 (The bounded class set property follows from covolume boundedness).** Assume the covolume boundedness property for duals. Let \(K\) be a number field equipped with a ring involution \(a\mapsto a^*\), let \(V\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, and let \(h\) be a positive-definite Hermitian-symmetric sesquilinear form on \(V\). Then for all nonzero \(d,e\in\mathcal O_K\), there exists a finite set \(s\) of \(\mathcal O_K\)-submodules of \(V\) such that every \(K\)-lattice \(M\subseteq V\) satisfying
\[
d\,h(x)(y)\in\mathcal O_K
\quad\text{for all }x,y\in M,
\]
and
\[
M^{\vee_h}\subseteq e^{-1}M,
\]
is of the form \(M=gP\) for some \(P\in s\) and some \(g\in I(h)\).

*Proof.* Apply the trace-realization theorem for positive-definite Hermitian forms to \(h\). It gives an integer \(n\) and an additive map \(\iota:V\to\mathbb R^n\) satisfying
\[
\langle \iota x,\iota y\rangle_{\mathbb R^n}
=
\operatorname{Tr}_{K/\mathbb Q}(h(x)(y))
\]
for all \(x,y\in V\), and it supplies the discreteness required for the trace-realized images of \(K\)-lattices.

Apply the assumed covolume boundedness property to this \(\iota\) and to the nonzero element \(e\in\mathcal O_K\). We obtain a constant \(B\) such that every \(K\)-lattice \(M\) with \(M^{\vee_h}\subseteq e^{-1}M\), whose image \(\iota_*(M)\) is a discrete \(\mathbb Z\)-lattice, has covolume at most \(B\).

By Lemma 1 applied to \(d\neq 0\), choose a positive integer \(m\) and \(t\in\mathcal O_K\) with
\[
m=d t.
\]
Define \(S\) to be the set of \(K\)-lattices \(M\subseteq V\) satisfying
\[
d\,h(x)(y)\in\mathcal O_K
\quad\text{for all }x,y\in M,
\]
and
\[
M^{\vee_h}\subseteq e^{-1}M.
\]
If \(M\in S\) and \(x,y\in M\), then \(d\,h(x)(y)=a\) for some \(a\in\mathcal O_K\), and hence
\[
m\,h(x)(y)=t\,a\in\mathcal O_K.
\]
Thus every member of \(S\) has inner products bounded by the positive integer \(m\).

Now invoke the finite-core theorem for Hermitian lattices on the family \(S\). The hypotheses are satisfied: \(S\) consists of \(K\)-lattices; the inner products on every \(M\in S\) are bounded by \(m\); the trace-realized images are discrete by the trace-realization theorem; and the covolume of every member of \(S\) is bounded by \(B\), because membership in \(S\) includes the dual inclusion and the covolume boundedness property applies to the trace-realized discrete \(\mathbb Z\)-lattices. The finite-core theorem yields a finite set \(s\) of \(\mathcal O_K\)-submodules such that every \(M\in S\) is of the form \(M=gP\) for some \(P\in s\) and some \(g\in I(h)\).

Since the hypotheses imposed on \(M\) in the theorem are precisely the defining conditions for membership in \(S\), the finite set \(s\) is the required set of representatives. Therefore the bounded class set property holds. \(\square\)
