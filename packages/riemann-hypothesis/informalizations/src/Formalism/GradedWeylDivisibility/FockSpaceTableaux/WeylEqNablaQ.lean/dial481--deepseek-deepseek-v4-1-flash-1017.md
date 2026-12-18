---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylEqNablaQ.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main result is the implication from a closedness criterion for row-division-closed submodules of the dual Weyl module to equality between the Weyl and dual Weyl submodules for all antitone data. The central idea is to apply the closedness criterion to the Weyl submodule itself: the Weyl submodule is contained in the dual Weyl submodule, is stable under row divided-power operators, and contains the highest-weight polynomial (corresponding to the empty word of row divided-power operators). The criterion then forces the Weyl submodule to equal the dual Weyl submodule. The result is conditional; it proves that the closedness criterion implies the Weyl equality conclusion.

Let $r,n\in\mathbb N$. Let $P_{r,n}$ be the polynomial ring over $\mathbb Q$ in variables $X_{i,j}$ indexed by pairs $(i,j)$ with $0\le i<r$ and $0\le j<n$. Fix a weight $\nu:\{0,\dots,n-1\}\to\mathbb N$. For $0\le l<j<n$, let $\Phi_{l,j}:P_{r,n}\to P_{r,n}[t]$ be the $\mathbb Q$-algebra homomorphism sending $X_{i,j}\mapsto X_{i,j}+t X_{i,l}$ and $X_{i,c}\mapsto X_{i,c}$ for $c\ne j$, and let $\rho:P_{r,n}\to P_{r,n}[t]$ be the canonical inclusion. The dual Weyl submodule $D_{r,n,\nu}\subseteq P_{r,n}$ consists of all polynomials that are column-weighted homogeneous of weight $\nu$ (every monomial has sum of exponents in column $j$ equal to $\nu(j)$) and satisfy $\Phi_{l,j}(f)=\rho(f)$ for all $0\le l<j<n$. For $a,b\in\{0,\dots,r-1\}$ and $k\in\mathbb N$, let $\Psi_{a,b}:P_{r,n}\to P_{r,n}[T]$ be the $\mathbb Q$-algebra homomorphism sending $X_{i,j}\mapsto X_{i,j}+T X_{a,j}$ if $i=b$ and $X_{i,j}\mapsto X_{i,j}$ if $i\ne b$; the row divided-power operator $R_{a,b,k}:P_{r,n}\to P_{r,n}$ sends $f$ to the coefficient of $T^k$ in $\Psi_{a,b}(f)$. A $\mathbb Q$-submodule $M\subseteq P_{r,n}$ is called row-division closed if $R_{a,b,k}(f)\in M$ for all $a,b\in\{0,\dots,r-1\}$, $k\in\mathbb N$, and $f\in M$. When $n\le r$, let $L_{s+1}=\det(X_{p,q})_{0\le p,q\le s}$ be the leading principal $(s+1)\times(s+1)$ minor for $0\le s<n$, and set $\nu^+(s)=\nu(s+1)$ for $s+1<n$ and $\nu^+(n-1)=0$; the highest-weight polynomial is
$$u_{r,n,\nu}=\prod_{s=0}^{n-1} L_{s+1}^{\nu(s)-\nu^+(s)}\in P_{r,n}.$$
The Weyl submodule $W_{r,n,\nu}\subseteq P_{r,n}$ is the $\mathbb Q$-linear span of all polynomials $A_w(u_{r,n,\nu})$ as $w$ ranges over finite words of triples $(a,b,k)\in\{0,\dots,r-1\}^2\times\mathbb N$, where $A_{[]}(f)=f$ for the empty word $[]$ and $A_{(a,b,k)::w}(f)=R_{a,b,k}(A_w(f))$. Thus $W_{r,n,\nu}$ depends on the inequality $n\le r$, while $D_{r,n,\nu}$ does not.

The closedness criterion says: for every $r,n$, every inequality $n\le r$, every antitone $\nu:\{0,\dots,n-1\}\to\mathbb N$, and every $\mathbb Q$-submodule $M\subseteq P_{r,n}$, if $M\subseteq D_{r,n,\nu}$, $M$ is row-division closed, and $u_{r,n,\nu}\in M$, then $M=D_{r,n,\nu}$.

The Weyl equality conclusion says: for every $r,n$, every inequality $n\le r$, and every antitone $\nu:\{0,\dots,n-1\}\to\mathbb N$, one has $W_{r,n,\nu}=D_{r,n,\nu}$.

<!-- lean: Formalism.GradedWeylDivisibility.weylEqNablaQ_of -->
**Theorem 1.** Assume the closedness criterion. Then for every $r,n\in\mathbb N$, every inequality $n\le r$, and every antitone $\nu:\{0,\dots,n-1\}\to\mathbb N$, the Weyl submodule equals the dual Weyl submodule:
$$W_{r,n,\nu}=D_{r,n,\nu}.$$

**Proof.** Assume the closedness criterion. Fix $r,n$, an inequality $n\le r$, and an antitone map $\nu$. We must show $W_{r,n,\nu}=D_{r,n,\nu}$.

First, the imported comparison lemma gives
$$W_{r,n,\nu}\subseteq D_{r,n,\nu}.$$
This is where the antitone hypothesis on $\nu$ is used.

Second, the imported stability lemma gives that $W_{r,n,\nu}$ is row-division closed. This verifies the row-division closure hypothesis of the closedness criterion for the submodule $W_{r,n,\nu}$.

Third, the highest-weight polynomial $u_{r,n,\nu}$ belongs to $W_{r,n,\nu}$ because it is the generator $A_{[]}(u_{r,n,\nu})$ indexed by the empty word $[]$ of row divided-power operators.

Thus the closedness criterion applies with $M=W_{r,n,\nu}$: the submodule $W_{r,n,\nu}$ is contained in $D_{r,n,\nu}$, is row-division closed, and contains $u_{r,n,\nu}$. The criterion therefore yields
$$W_{r,n,\nu}=D_{r,n,\nu}.$$
Since $r,n$ and the antitone map $\nu$ were arbitrary, the Weyl equality conclusion holds. The inequality $n\le r$ was used both to form the Weyl submodule and to instantiate the closedness criterion, and the antitone hypothesis was used both in the comparison lemma and in the criterion.
