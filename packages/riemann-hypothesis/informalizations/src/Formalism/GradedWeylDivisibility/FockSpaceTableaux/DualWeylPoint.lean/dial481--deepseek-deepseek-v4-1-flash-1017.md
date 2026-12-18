---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylPoint.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a practical criterion for membership in a dual Weyl module. The main result is that, for a polynomial over an infinite integral domain, membership in the dual Weyl module is equivalent to weighted homogeneity together with invariance under every elementary column addition \(A_{l,j,c}\) with \(l<j\). The central idea is to introduce a generalized column operation \(G_{l,j}\) that uses an extra auxiliary variable, prove three specialization/evaluation identities relating it to the ordinary scalar column additions \(A_{l,j,c}\), and then use those identities to replace generalized invariance by scalar invariance. No external papers or blog posts are named in the module.

Let \(R\) be a commutative ring, and let \(r,n\) be natural numbers. Write \(R[U]\) for the polynomial ring in variables \(U_{i,k}\) with \(1\le i\le r\) and \(1\le k\le n\). Write \(R[U,t]\) for the polynomial ring obtained by adjoining one extra variable \(t\), whose non-extra variables we denote \(V_{i,k}\). All polynomial rings are \(R\)-algebras in the usual way; commutativity of \(R\) is what makes evaluation and renaming maps \(R\)-algebra homomorphisms.

For \(l,j\in\{1,\dots,n\}\), define the generalized column map
\[
G_{l,j}\colon R[U]\longrightarrow R[U,t]
\]
to be the \(R\)-algebra homomorphism determined on variables by
\[
G_{l,j}(U_{i,k})=
\begin{cases}
V_{i,k}+tV_{i,l}, & k=j,\\
V_{i,k}, & k\ne j.
\end{cases}
\]
For \(c\in R\), define the ordinary elementary column addition
\[
A_{l,j,c}\colon R[U]\longrightarrow R[U]
\]
to be the \(R\)-algebra homomorphism determined by
\[
A_{l,j,c}(U_{i,k})=
\begin{cases}
U_{i,k}+cU_{i,l}, & k=j,\\
U_{i,k}, & k\ne j.
\end{cases}
\]
Also let
\[
\rho\colon R[U]\longrightarrow R[U,t]
\]
be the renaming map sending each original variable \(U_{i,k}\) to the corresponding non-extra variable \(V_{i,k}\), and for \(c\in R\) let
\[
S_c\colon R[U,t]\longrightarrow R[U]
\]
be the specialization that sends \(t\) to \(c\) and each \(V_{i,k}\) to \(U_{i,k}\).

<!-- lean: Formalism.GradedWeylDivisibility.lsat_spec_colAddGen -->
**Lemma 1 (Specializing the auxiliary variable).** For every \(c\in R\), the composite \(S_c\circ G_{l,j}\), meaning first apply \(G_{l,j}\) and then specialize \(t\) to \(c\), equals \(A_{l,j,c}\).

Proof. Both sides are \(R\)-algebra homomorphisms from the polynomial ring \(R[U]\), so it suffices to check them on the algebra generators \(U_{i,k}\). If \(k=j\), then
\[
S_c(G_{l,j}(U_{i,j}))
=S_c(V_{i,j}+tV_{i,l})
=U_{i,j}+cU_{i,l}
=A_{l,j,c}(U_{i,j}).
\]
If \(k\ne j\), then both sides send \(U_{i,k}\) to \(U_{i,k}\). Hence the two algebra homomorphisms agree on all variables, and therefore everywhere. This uses the commutative-ring hypothesis to regard all maps as \(R\)-algebra homomorphisms. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lsat_spec_rename -->
**Lemma 2 (Renaming followed by specialization).** For every \(c\in R\), the composite \(S_c\circ \rho\), meaning first rename \(U_{i,k}\) to \(V_{i,k}\) and then specialize \(t\) to \(c\), is the identity on \(R[U]\).

Proof. On a generator \(U_{i,k}\), we have
\[
S_c(\rho(U_{i,k}))=S_c(V_{i,k})=U_{i,k}.
\]
Thus the composite fixes every algebra generator, so it is the identity. Again commutativity of \(R\) is part of the ambient \(R\)-algebra structure. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lsat_eval_colAddGen -->
**Lemma 3 (Evaluation of the generalized operation).** Let \(x\) be an arbitrary assignment of the variables of \(R[U,t]\) to elements of \(R\), and put \(c=x(t)\). Let \(x'\) be the restriction of \(x\) to the original variables, so that \(x'(U_{i,k})=x(V_{i,k})\). Let \(E_x\) denote evaluation in \(R[U,t]\) at \(x\), and let \(E_{x'}\) denote evaluation in \(R[U]\) at \(x'\). Then
\[
E_x\circ G_{l,j}=E_{x'}\circ A_{l,j,x(t)},
\]
where the left composite first applies \(G_{l,j}\) and then evaluates by \(E_x\), and the right composite first applies \(A_{l,j,x(t)}\) and then evaluates by \(E_{x'}\).

Proof. Check on generators \(U_{i,k}\). If \(k=j\), then
\[
E_x(G_{l,j}(U_{i,j}))
=E_x(V_{i,j}+tV_{i,l})
=x(V_{i,j})+x(t)x(V_{i,l}),
\]
while
\[
E_{x'}(A_{l,j,x(t)}(U_{i,j}))
=E_{x'}(U_{i,j}+x(t)U_{i,l})
=x'(U_{i,j})+x(t)x'(U_{i,l}).
\]
These are equal by the definition of \(x'\). If \(k\ne j\), both sides send \(U_{i,k}\) to \(x(V_{i,k})=x'(U_{i,k})\). Hence the two evaluation homomorphisms agree on all variables and therefore everywhere. This uses the commutative-ring structure for the evaluation maps. \(\square\)

The column weighting on \(R[U]\) assigns to each variable \(U_{i,k}\) the \(k\)-th standard basis vector \(e_k\in\mathbb N^n\), so a polynomial \(f\in R[U]\) is weighted homogeneous of weight \(\nu\colon\{1,\dots,n\}\to\mathbb N\) for the column weights if every monomial occurring with nonzero coefficient in \(f\) has total degree \(\nu(k)\) in the variables of column \(k\) for each \(k\in\{1,\dots,n\}\). Define the dual Weyl module \(D_\nu\subseteq R[U]\) to be the \(R\)-submodule of polynomials \(f\in R[U]\) that are weighted homogeneous of weight \(\nu\) for the column weights and satisfy, for every \(l<j\),
\[
G_{l,j}(f)=\rho(f).
\]
The main theorem replaces this single generalized invariance condition by invariance under all scalar elementary column additions.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleMemIff -->
**Theorem 4 (Criterion for the dual Weyl module).** Let \(R\) be a commutative integral domain with infinitely many elements. Let \(r,n\) be natural numbers, let \(\nu\colon\{1,\dots,n\}\to\mathbb N\) be a weight vector, and let \(f\in R[U]\). Then \(f\in D_\nu\) if and only if:

1. \(f\) is weighted homogeneous of weight \(\nu\) with respect to the column weights; and
2. for every \(l<j\) and every \(c\in R\),
\[
A_{l,j,c}(f)=f.
\]

Equivalently, the proposition asserts that for every such ring \(R\), every \(r,n,\nu,f\), membership in the dual Weyl module is equivalent to weighted homogeneity together with invariance under all elementary column additions \(A_{l,j,c}\) with \(l<j\).

Proof. By the membership criterion above, \(f\in D_\nu\) is equivalent to weighted homogeneity together with
\[
G_{l,j}(f)=\rho(f)
\qquad\text{for every }l<j.
\]
The weighted homogeneity condition is common to both sides, so it remains to prove, for fixed \(l<j\),
\[
G_{l,j}(f)=\rho(f)
\quad\Longleftrightarrow\quad
\forall c\in R,\; A_{l,j,c}(f)=f.
\]

First suppose \(G_{l,j}(f)=\rho(f)\). Fix \(c\in R\). Applying the specialization \(S_c\) to both sides gives
\[
S_c(G_{l,j}(f))=S_c(\rho(f)).
\]
By Lemma 1, the left side is \(A_{l,j,c}(f)\). By Lemma 2, the right side is \(f\). Hence \(A_{l,j,c}(f)=f\). Since \(c\) was arbitrary, \(f\) is fixed by every scalar column addition.

Conversely, suppose \(A_{l,j,c}(f)=f\) for every \(c\in R\). We must show \(G_{l,j}(f)=\rho(f)\). The domain and infinitude hypotheses on \(R\) are used here through polynomial extensionality: over an infinite integral domain, two polynomials in finitely many variables that have the same value at every assignment of the variables to elements of \(R\) are equal. Thus it suffices to show that \(G_{l,j}(f)\) and \(\rho(f)\) have the same evaluation at every assignment \(x\) of the enlarged variables to \(R\).

Fix such an assignment \(x\), and set \(c=x(t)\). Let \(x'\) be the restriction of \(x\) to the original variables. By Lemma 3,
\[
E_x(G_{l,j}(f))=E_{x'}(A_{l,j,c}(f)).
\]
The hypothesis \(A_{l,j,c}(f)=f\) for this scalar \(c\) gives
\[
E_{x'}(A_{l,j,c}(f))=E_{x'}(f).
\]
On the other hand, because \(\rho\) sends each original variable \(U_{i,k}\) to the corresponding non-extra variable \(V_{i,k}\), and \(x'\) is exactly the restriction of \(x\) to those variables, we have
\[
E_x(\rho(f))=E_{x'}(f).
\]
Therefore \(E_x(G_{l,j}(f))=E_x(\rho(f))\) for every assignment \(x\). Polynomial extensionality over the infinite integral domain \(R\) yields \(G_{l,j}(f)=\rho(f)\). This proves the required equivalence for every \(l<j\), and hence the stated characterization of membership in \(D_\nu\). \(\square\)
