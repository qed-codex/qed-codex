---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/HWDiag.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the linear algebra of an indexed family of elements or endomorphisms satisfying the general linear relation, which is the matrix-unit commutation relation. The central results are a covariance formula for iterated entries, a vanishing theorem for highest-weight vectors, a diagonal recursion for iterated powers, and finally a diagonal characteristic relation obtained by applying Cayley–Hamilton to an explicit upper-triangular auxiliary matrix. The diagonal characteristic relation is the culminating statement.

Let \(n\ge 0\), and let indices run over \(0,\ldots,n-1\). Write \(\delta_{ij}\) for the Kronecker delta. Let \(R\) be a ring, not assumed commutative, and let \(U=(u_{ij})\) be an \(n\times n\) array with entries in \(R\). We say that \(U\) satisfies the general linear relation if, for all indices \(i,j,k,l\),
\[
u_{ij}u_{kl}-u_{kl}u_{ij}=\delta_{jk}u_{il}-\delta_{li}u_{kj}.
\]
For such an array, define the iterated entries \(U^{(r)}_{ij}\) by
\[
U^{(0)}_{ij}=\delta_{ij}1_R,\qquad
U^{(r+1)}_{ij}=\sum_{p} U^{(r)}_{ip}u_{pj}.
\]
In the complex case, let \(V\) be a complex vector space and let \(T=(T_{ij})\) be an \(n\times n\) array of complex-linear endomorphisms of \(V\). We use the composition convention \(fg=f\circ g\), so \((fg)(v)=f(g(v))\). The iterated entries \(T^{(r)}_{ij}\) are defined by the same recursion, with \(\delta_{ij}\operatorname{id}_V\) in degree \(0\). A vector \(v\in V\) is called a highest-weight vector of type \(\nu=(\nu_i)\) for \(T\) if
\[
T_{ii}v=\nu_i v\quad\text{for all }i,\qquad
T_{ij}v=0\quad\text{whenever }i<j.
\]

<!-- lean: Formalism.REAL.HWDiag_cov -->
**Theorem 1 (Covariance of iterated entries).** Let \(U=(u_{ij})\) be an \(n\times n\) array over a ring \(R\) satisfying the general linear relation. Then for every \(r\ge 0\) and all indices \(i,j,k,l\),
\[
u_{kl}U^{(r)}_{ij}-U^{(r)}_{ij}u_{kl}
=\delta_{li}U^{(r)}_{kj}-\delta_{jk}U^{(r)}_{il}.
\]

**Proof.** Induct on \(r\). For \(r=0\), both sides reduce to the identity \(\delta_{li}\delta_{kj}-\delta_{jk}\delta_{il}=0\). For the induction step, expand
\[
u_{kl}U^{(r+1)}_{ij}-U^{(r+1)}_{ij}u_{kl}
=\sum_{p}\Bigl((u_{kl}U^{(r)}_{ip}-U^{(r)}_{ip}u_{kl})u_{pj}
+U^{(r)}_{ip}(u_{kl}u_{pj}-u_{pj}u_{kl})\Bigr).
\]
Substitute the induction hypothesis in the first summand and the general linear relation in the second. The resulting sum is exactly
\[
\delta_{li}U^{(r+1)}_{kj}-\delta_{jk}U^{(r+1)}_{il},
\]
so the formula holds for \(r+1\).

<!-- lean: Formalism.REAL.HWDiag_covApply -->
**Theorem 2 (Pointwise covariance of iterated entries).** Let \(V\) be a complex vector space and let \(T=(T_{ij})\) be an \(n\times n\) array of endomorphisms of \(V\) satisfying the general linear relation. Then for every \(r\ge 0\), all indices \(i,j,k,l\), and every \(v\in V\),
\[
T^{(r)}_{ij}(T_{kl}v)
=T_{kl}(T^{(r)}_{ij}v)
-\bigl(\delta_{li}T^{(r)}_{kj}v-\delta_{jk}T^{(r)}_{il}v\bigr).
\]

**Proof.** Apply Theorem 1 in the endomorphism ring of \(V\), using the composition convention \(fg=f\circ g\), and then evaluate both sides at \(v\).

<!-- lean: Formalism.REAL.HWDiag_upper -->
**Theorem 3 (Upper vanishing for highest-weight vectors).** Let \(V\) be a complex vector space, let \(T=(T_{ij})\) be an \(n\times n\) array of endomorphisms of \(V\) satisfying the general linear relation, let \(\nu\) be a complex-valued function on the index set, and let \(v\in V\) be a highest-weight vector of type \(\nu\). Then for every \(r\ge 0\) and all indices \(i<j\),
\[
T^{(r)}_{ij}v=0.
\]

**Proof.** Induct on \(r\). The case \(r=0\) is immediate from \(T^{(0)}_{ij}=\delta_{ij}\operatorname{id}_V\). For the induction step,
\[
T^{(r+1)}_{ij}v=\sum_{c}T^{(r)}_{ic}(T_{cj}v).
\]
Fix \(c\). If \(c<j\), then \(T_{cj}v=0\) by the highest-weight property. If \(c=j\), then \(T_{jj}v=\nu_jv\), so the summand is \(\nu_jT^{(r)}_{ij}v=0\) by the induction hypothesis. If \(c>j\), use Theorem 2 with indices \(i,c,c,j\). Since \(i<j\), the indicator \(\delta_{ji}\) vanishes, and one obtains
\[
T^{(r)}_{ic}(T_{cj}v)=T_{cj}(T^{(r)}_{ic}v)+T^{(r)}_{ij}v.
\]
Because \(i<c\), the induction hypothesis gives \(T^{(r)}_{ic}v=0\); because \(i<j\), it also gives \(T^{(r)}_{ij}v=0\). Hence the summand is zero. All summands vanish, so \(T^{(r+1)}_{ij}v=0\).

For a complex-valued function \(\nu\) on the index set, define the shifted weights
\[
\lambda_i=\nu_i+(n-1-i),
\]
where the integer \(n-1-i\) is regarded as a complex number.

<!-- lean: Formalism.REAL.generatorPowDiagRecursion_holds -->
**Theorem 4 (Diagonal recursion for iterated powers).** For every complex vector space \(V\), every \(n\), every \(n\times n\) array \(T=(T_{ij})\) of endomorphisms of \(V\) satisfying the general linear relation, every complex-valued function \(\nu\), every highest-weight vector \(v\) of type \(\nu\), every \(r\ge 0\), and every index \(a\),
\[
T^{(r+1)}_{aa}v
=\lambda_a T^{(r)}_{aa}v-\sum_{b>a}T^{(r)}_{bb}v.
\]

**Proof.** Fix \(r\) and \(a\). By the recursion,
\[
T^{(r+1)}_{aa}v=\sum_{c}T^{(r)}_{ac}(T_{ca}v).
\]
Evaluate each summand. If \(c<a\), then \(T_{ca}v=0\) by the highest-weight property. If \(c=a\), then \(T_{aa}v=\nu_a v\), so the summand is \(\nu_a T^{(r)}_{aa}v\). If \(a<c\), apply Theorem 2 with indices \(a,c,c,a\). The indicators reduce to \(\delta_{aa}=1\) and \(\delta_{cc}=1\), giving
\[
T^{(r)}_{ac}(T_{ca}v)
=T_{ca}(T^{(r)}_{ac}v)-T^{(r)}_{cc}v+T^{(r)}_{aa}v.
\]
By Theorem 3, \(T^{(r)}_{ac}v=0\) because \(a<c\). Thus the summand is \(T^{(r)}_{aa}v-T^{(r)}_{cc}v\). Summing over \(c\), the \(c=a\) term contributes \(\nu_a T^{(r)}_{aa}v\), and each \(c>a\) contributes \(T^{(r)}_{aa}v-T^{(r)}_{cc}v\). There are \(n-1-a\) indices \(c>a\), so
\[
T^{(r+1)}_{aa}v
=\nu_a T^{(r)}_{aa}v+(n-1-a)T^{(r)}_{aa}v-\sum_{c>a}T^{(r)}_{cc}v
=\lambda_a T^{(r)}_{aa}v-\sum_{c>a}T^{(r)}_{cc}v.
\]
This is the desired recursion.

For a complex sequence \(\ell=(\ell_i)\), let \(B(\ell)\) be the \(n\times n\) matrix whose entries are
\[
B(\ell)_{ij}=
\begin{cases}
\ell_i, & i=j,\\
-1, & i<j,\\
0, & i>j.
\end{cases}
\]
Thus \(B(\ell)\) is upper triangular with diagonal \(\ell\) and \(-1\) in every strictly upper-triangular entry (\(i<j\)).

<!-- lean: Formalism.REAL.HWDiag_Amat_upper -->
**Theorem 5 (Upper triangular form of the auxiliary matrix).** For every complex sequence \(\ell\), the matrix \(B(\ell)\) is upper triangular: \(B(\ell)_{ij}=0\) whenever \(i>j\).

**Proof.** If \(i>j\), then \(i\ne j\) and \(i<j\) is false, so the defining cases give \(B(\ell)_{ij}=0\).

For a complex sequence \(\ell\), let
\[
P_\ell(X)=\det(XI-B(\ell))
\]
be the characteristic polynomial of \(B(\ell)\).

<!-- lean: Formalism.REAL.HWDiag_charpoly -->
**Theorem 6 (Characteristic polynomial of the auxiliary matrix).** For every complex sequence \(\ell\),
\[
P_\ell(X)=\prod_{s=0}^{n-1}(X-\ell_s).
\]

**Proof.** By Theorem 5, \(B(\ell)\) is upper triangular. The characteristic polynomial of an upper-triangular matrix is the product of the diagonal entries of \(XI-B(\ell)\), namely \(\prod_{s}(X-\ell_s)\).

<!-- lean: Formalism.REAL.diagChar_of -->
**Theorem 7 (Diagonal characteristic relation).** Assume the diagonal recursion of Theorem 4. Let \(V\) be a complex vector space, let \(T=(T_{ij})\) be an \(n\times n\) array of endomorphisms of \(V\) satisfying the general linear relation, let \(\nu\) be a complex-valued function on the index set, let \(v\) be a highest-weight vector of type \(\nu\), and let \(\lambda_i=\nu_i+(n-1-i)\). Then for every index \(a\),
\[
\sum_{r=0}^{n}[X^r]P_\lambda(X)\,T^{(r)}_{aa}v=0,
\]
where \([X^r]P_\lambda(X)\) denotes the coefficient of \(X^r\) in \(P_\lambda(X)\).

**Proof.** Fix \(a\). Since \(B(\lambda)\) has diagonal entries \(\lambda_b\), strictly upper-triangular entries \(-1\) for all \(c>b\), and lower-triangular entries \(0\), the diagonal recursion gives
\[
T^{(r+1)}_{bb}v=\sum_{c}B(\lambda)_{bc}T^{(r)}_{cc}v
\]
for every \(b\) and \(r\). Induction on \(r\), starting from \(T^{(0)}_{bb}v=v\), yields
\[
T^{(r)}_{bb}v=\sum_{c}\bigl(B(\lambda)^r\bigr)_{bc}v.
\]
By Theorem 6, \(P_\lambda(X)\) is the characteristic polynomial of \(B(\lambda)\). The Cayley–Hamilton theorem over \(\mathbb C\) gives \(P_\lambda(B(\lambda))=0\). Equivalently, for all indices \(b,c\),
\[
\sum_{r=0}^{n}[X^r]P_\lambda(X)\bigl(B(\lambda)^r\bigr)_{bc}=0.
\]
Therefore
\[
\sum_{r=0}^{n}[X^r]P_\lambda(X)T^{(r)}_{aa}v
=\sum_{r=0}^{n}[X^r]P_\lambda(X)\sum_{c}\bigl(B(\lambda)^r\bigr)_{ac}v
=\sum_{c}\left(\sum_{r=0}^{n}[X^r]P_\lambda(X)\bigl(B(\lambda)^r\bigr)_{ac}\right)v
=0.
\]
This is the claimed diagonal characteristic relation.
