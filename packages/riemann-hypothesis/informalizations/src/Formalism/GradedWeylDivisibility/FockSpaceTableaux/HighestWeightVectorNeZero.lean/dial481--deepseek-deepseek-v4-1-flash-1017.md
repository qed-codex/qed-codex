---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HighestWeightVectorNeZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is the nonvanishing of the highest-weight polynomial \(P_R(\nu)\) for every multiplicity vector \(\nu\). Over any nontrivial commutative ring \(R\), for all natural numbers \(r,n\) with \(n\le r\), and for every function \(\nu:\{0,\dots,n-1\}\to\mathbb N\), the highest-weight polynomial \(P_R(\nu)\) is nonzero.

The central idea is elementary: suppose the highest-weight polynomial were zero, and evaluate it at the rectangular matrix with ones on the diagonal and zeros elsewhere. Every leading principal minor factor becomes the determinant of an identity matrix, hence equals \(1\). Therefore the evaluated product equals \(1\), while the evaluation of the zero polynomial is \(0\). Since \(R\) is nontrivial, this is impossible.

Let \(R\) be a commutative ring with identity. For natural numbers \(r,n\), introduce formal variables \(X_{ij}\) with \(1\le i\le r\) and \(1\le j\le n\). For \(s\le r\) and \(s\le n\), let \(D_s\) denote the leading principal \(s\times s\) minor polynomial, namely the determinant of the top-left \(s\times s\) submatrix of the \(r\times n\) matrix \((X_{ij})\). Thus \(D_s\in R[X_{ij}:1\le i\le r,\ 1\le j\le n]\).

Given \(\nu=(\nu_0,\dots,\nu_{n-1})\), set \(\nu_n=0\) and write \(e_i=\max(\nu_i-\nu_{i+1},0)\) for the truncated natural-number difference \(\nu_i\dot{-}\nu_{i+1}\) (\(0\le i\le n-1\)). Define the highest-weight polynomial
\[
P_R(\nu)=\prod_{i=0}^{n-1} D_{i+1}^{\,e_i}=\prod_{i=0}^{n-1} D_{i+1}^{\,\max(\nu_i-\nu_{i+1},0)},
\]
with the empty product interpreted as \(1\) when \(n=0\). The hypothesis \(n\le r\) ensures that each \(D_{i+1}\) occurring in the product is defined.

Auxiliary fact. Let \(E=(e_{ij})\) be the \(r\times n\) matrix over \(R\) given by \(e_{ij}=1\) if \(i=j\) and \(e_{ij}=0\) otherwise. For every \(s\) with \(s\le r\) and \(s\le n\), the evaluation of \(D_s\) at \(E\) equals \(1\). Indeed, substituting \(e_{ij}\) for \(X_{ij}\) turns the top-left \(s\times s\) matrix into the \(s\times s\) identity matrix, so the evaluated determinant is \(\det(I_s)=1\). This uses that evaluation is a ring homomorphism and therefore commutes with determinant.

<!-- lean: Formalism.GradedWeylDivisibility.highestWeightVectorNeZero -->
**Theorem 1 (Nonvanishing of highest-weight polynomials).** Let \(R\) be a nontrivial commutative ring with identity. For all natural numbers \(r,n\) with \(n\le r\), and for every function \(\nu:\{0,\dots,n-1\}\to\mathbb N\), the highest-weight polynomial \(P_R(\nu)\) is nonzero.

*Proof.* Suppose for contradiction that \(P_R(\nu)=0\). Evaluate this equality at the matrix \(E\) defined in the auxiliary fact. On the left, multiplicativity of evaluation gives
\[
\operatorname{ev}_E(P_R(\nu))
=\prod_{i=0}^{n-1}\operatorname{ev}_E(D_{i+1})^{e_i}.
\]
By the auxiliary fact, each factor \(\operatorname{ev}_E(D_{i+1})\) equals \(1\), so the whole product equals \(1\). On the right, the evaluation of the zero polynomial is \(0\). Hence \(1=0\) in \(R\). This contradicts the nontriviality of \(R\). Therefore \(P_R(\nu)\neq 0\). The condition \(n\le r\) was used to ensure that all principal minor factors are defined, and nontriviality of \(R\) was used to rule out the final equality \(1=0\). \(\square\)
