---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWLineTall.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a highest-weight-line vanishing theorem for dual Weyl spaces over an infinite field. It says that under a tallness assumption on the column-weight vector \(\nu\), an element of the dual Weyl space is zero as soon as all of its positive-degree row-divided operators vanish. The proof converts the vanishing of the positive-degree row-divided operators into the constancy of the row-substitution polynomials, invokes the imported highest-weight-line vanishing criterion, and supplies the remaining vanishing on diagonal matrices through the imported tall-diagonal lemma.

Let \(K\) be an infinite field, let \(r,n\in\mathbb N\), and let \(K[x_{i,j}]\) be the polynomial ring in variables indexed by \(0\le i<r\) and \(0\le j<n\). For \(\nu:\{0,\dots,n-1\}\to\mathbb N\), let \(W_{K,r,n,\nu}\subseteq K[x_{i,j}]\) denote the dual Weyl space of polynomials that are column-homogeneous of weight \(\nu\) (meaning every monomial occurring with nonzero coefficient has total degree \(\nu(j)\) in the variables of column \(j\) for each \(j\)) and invariant under all column additions \(x_{i,j}\mapsto x_{i,j}+t\,x_{i,l}\) for \(l<j\). For \(0\le a<b<r\), let \(\Gamma_{a,b}:K[x_{i,j}]\to K[x_{i,j}][z]\) be the row-substitution homomorphism sending \(x_{b,j}\mapsto x_{b,j}+z\,x_{a,j}\) and fixing \(x_{i,j}\) for \(i\ne b\), and for \(k\in\mathbb N\) let \(D_{a,b,k}(f)\) denote the coefficient of \(z^k\) in \(\Gamma_{a,b}(f)\). Call an \(r\times n\) matrix \(D=(D_{i,j})\) over \(K\) diagonal if \(D_{i,j}=0\) whenever \(i\ne j\).

<!-- lean: Formalism.GradedWeylDivisibility.highest_weight_line_tall -->
**Theorem 1 (Highest-weight-line tallness).** Let \(K\) be an infinite field, let \(r,n\in\mathbb N\), and let \(\nu:\{0,\dots,n-1\}\to\mathbb N\). Assume there exists an index \(s\in\{0,\dots,n-1\}\) with \(s\ge r\) and \(\nu(s)>0\). If \(f\in W_{K,r,n,\nu}\) satisfies \(D_{a,b,k}(f)=0\) for every \(0\le a<b<r\) and every integer \(k\ge 1\), then \(f=0\).

*Proof.* Apply the imported point criterion for the dual Weyl space to the membership hypothesis \(f\in W_{K,r,n,\nu}\). It yields that \(f\) is column-homogeneous of weight \(\nu\) and invariant under every scalar column substitution \(x_{i,j}\mapsto x_{i,j}+c\,x_{i,l}\) with \(l<j\) and \(c\in K\).

For each \(a<b\), the hypothesis \(D_{a,b,k}(f)=0\) for all \(k\ge 1\), together with the imported identity relating \(D_{a,b,k}\) to \(\Gamma_{a,b}\) (whose \(z^0\)-coefficient is \(f\)), implies that \(\Gamma_{a,b}(f)=f\) as a constant polynomial in \(z\).

Now invoke the imported highest-weight-line vanishing criterion (which uses that \(K\) is infinite). It concludes \(f=0\) from three hypotheses: that \(\Gamma_{a,b}(f)\) is the constant polynomial \(f\) for all \(a<b\), that \(f\) satisfies the scalar column-addition invariance for all \(l<j\) and \(c\in K\), and that \(f(D)=0\) for every diagonal \(r\times n\) matrix \(D\) over \(K\). The first two hypotheses have just been verified. For the third, let \(D\) be an arbitrary diagonal \(r\times n\) matrix over \(K\). Since \(f\) is column-homogeneous of weight \(\nu\) and there exists \(s\ge r\) with \(\nu(s)>0\), the imported tall-diagonal lemma yields \(f(D)=0\). Since \(D\) was arbitrary, all three hypotheses hold, and the highest-weight-line criterion gives \(f=0\). \(\square\)
