---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylMul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the multiplicative law for the dual Weyl grading. Fix a commutative ring \(R\), natural numbers \(r,n\), and form the polynomial ring over \(R\) in variables \(x_{i,j}\) indexed by pairs \((i,j)\), where \(i\) runs over \(r\) indices and \(j\) over \(n\) indices. For a column-weight vector \(\nu\in\mathbb N^n\), the dual Weyl module (or dual Weyl piece) of grade \(\nu\) is the \(R\)-submodule of polynomials that are weighted homogeneous of degree \(\nu_j\) in column \(j\) for every \(j\) and invariant under the formal column-addition maps \(x_{i,j}\mapsto x_{i,j}+u x_{i,l}\) for all \(l<j\) (with an adjoined indeterminate \(u\)). The theorem says that the dual Weyl pieces are closed under multiplication with grades adding, and that the constant polynomial \(1\) has grade zero.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleMul -->
**Theorem 1 (Graded multiplication for dual Weyl pieces).** Let \(R\) be a commutative ring, let \(r,n\in\mathbb N\), and let \(\nu\) and \(\mu\) be exponent vectors with \(n\) nonnegative integer coordinates. For all polynomials \(f,g\) in the polynomial ring over \(R\) in variables indexed by pairs \((i,j)\) with \(i\) among \(r\) indices and \(j\) among \(n\) indices, if \(f\) lies in the dual Weyl piece of grade \(\nu\) and \(g\) lies in the dual Weyl piece of grade \(\mu\), then the product \(fg\) lies in the dual Weyl piece of grade \(\nu+\mu\), where \(\nu+\mu\) is the pointwise sum. Moreover, the constant polynomial \(1\) lies in the dual Weyl piece of grade the zero vector.

**Proof.** The first assertion is the multiplication-closure property of the dual Weyl pieces, applied to \(f\) and \(g\). The second assertion is the containment of the multiplicative identity in the zero-grade piece. The product \(fg\) is taken in the polynomial ring over the commutative ring \(R\). Hence both required conditions hold for every choice of the data, which proves the theorem. \(\square\)
