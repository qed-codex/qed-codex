---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/QuantumDetHighestWeightHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central objects are shifted matrix generators built from a matrix over a complex algebra, together with a quadratic “global” commutation relation among the matrix entries. The module proves the basic identity expressing a shifted generator as the original entry plus a scalar diagonal term, derives the RTT commutation relation for these shifted generators, proves row skew-symmetry of quantum minors under permutation of row labels, and establishes the highest-weight action of the quantum determinant. Two elementary lemmas on products of endomorphisms acting on a common eigenvector are used to isolate the identity permutation in the determinant sum.

Let \(\mathbb C\) be the complex numbers. Let \(R\) be a unital ring equipped with a \(\mathbb C\)-algebra structure, so that complex scalars act centrally. For an \(n\times n\) matrix \(M=(M_{pq})_{p,q=0}^{n-1}\) with entries in \(R\), define the shifted generator by
$$
T(M,r)_{pq}
=
\begin{cases}
r\,1_R+M_{pq}, & p=q,\\
M_{pq}, & p\neq q,
\end{cases}
$$
or equivalently
$$
T(M,r)_{pq}=M_{pq}+r\delta_{pq}1_R,
$$
where \(\delta_{pq}\) is the Kronecker delta. We say that \(M\) satisfies the global relation if, for all indices \(a,b,c,d\),
$$
M_{ab}M_{cd}-M_{cd}M_{ab}
=
\delta_{bc}M_{ad}-\delta_{da}M_{cb}.
$$

<!-- lean: Formalism.REAL.shiftedGenerator_eq_smul_add -->
**Theorem 1 (Shifted generator as scalar diagonal plus matrix).**  
Let \(R\) be a unital ring with a \(\mathbb C\)-algebra structure, let \(M\) be an \(n\times n\) matrix over \(R\), let \(r\in\mathbb C\), and let \(p,q\) be indices. Then
$$
T(M,r)_{pq}
=
(\text{if }p=q\text{ then }r\text{ else }0)\,1_R+M_{pq}.
$$

Indeed, this is exactly the definition of \(T\), using that the algebra structure identifies the complex scalar \(r\) with the central element \(r1_R\).

<!-- lean: Formalism.REAL.rttRelation -->
**Theorem 2 (RTT relation).**  
Let \(R\) be a unital ring with a \(\mathbb C\)-algebra structure, let \(M\) be an \(n\times n\) matrix over \(R\) satisfying the global relation, and let \(x,y\in\mathbb C\). For all indices \(a,b,c,d\),
$$
\begin{aligned}
&(x-y)\bigl(T(M,x)_{ab}T(M,y)_{cd}-T(M,y)_{cd}T(M,x)_{ab}\bigr)\\
&\qquad
=
T(M,x)_{cb}T(M,y)_{ad}-T(M,y)_{cb}T(M,x)_{ad}.
\end{aligned}
$$

Because scalar diagonal shifts are central, the cross terms in
$$
T(M,x)_{ab}T(M,y)_{cd}-T(M,y)_{cd}T(M,x)_{ab}
$$
cancel, leaving the unshifted commutator
$$
M_{ab}M_{cd}-M_{cd}M_{ab}.
$$
By the global relation this equals \(\delta_{bc}M_{ad}-\delta_{da}M_{cb}\), so the left-hand side equals \((x-y)\bigl(\delta_{bc}M_{ad}-\delta_{da}M_{cb}\bigr)\). On the other hand, expanding the right-hand side gives
$$
(x-y)\bigl(\delta_{cb}M_{ad}-\delta_{ad}M_{cb}\bigr)
=
(x-y)\bigl(\delta_{bc}M_{ad}-\delta_{da}M_{cb}\bigr),
$$
which proves the identity.

For \(t\ge 0\), let \(S_t\) be the symmetric group on \(t\) letters, and write \(\operatorname{sgn}(\sigma)\) for the sign of a permutation \(\sigma\in S_t\), identified with \(+1\) or \(-1\) in the coefficient ring. Given a matrix \(M\) over \(R\), row maps \(\alpha,\beta:\{0,\dots,t-1\}\to\{0,\dots,n-1\}\), and \(u\in\mathbb C\), define the quantum minor
$$
\mathcal Q(M;\alpha,\beta;u)
=
\sum_{\sigma\in S_t}
\operatorname{sgn}(\sigma)
\prod_{k=0}^{t-1}
T(M,u-k)_{\alpha(\sigma(k)),\beta(k)}.
$$
The product is taken in the increasing order \(k=0,1,\dots,t-1\) in the ring \(R\). For a permutation \(\tau\in S_t\), the composition \(\alpha\circ\tau\) means \((\alpha\circ\tau)(k)=\alpha(\tau(k))\).

<!-- lean: Formalism.REAL.quantumMinorRowSkew_holds -->
**Theorem 3 (Row skew-symmetry of quantum minors).**  
Let \(R\) be a unital ring with a \(\mathbb C\)-algebra structure, let \(M\) be an \(n\times n\) matrix over \(R\), let \(\alpha,\beta:\{0,\dots,t-1\}\to\{0,\dots,n-1\}\), let \(\tau\in S_t\), and let \(u\in\mathbb C\). Then
$$
\mathcal Q(M;\alpha\circ\tau,\beta;u)
=
\operatorname{sgn}(\tau)\,
\mathcal Q(M;\alpha,\beta;u).
$$

Expanding the left side, the term indexed by \(\sigma\in S_t\) contains
$$
\operatorname{sgn}(\sigma)
\prod_{k=0}^{t-1}
T(M,u-k)_{\alpha(\tau(\sigma(k))),\beta(k)}.
$$
Reindex the sum by \(\rho=\tau\circ\sigma\). As \(\sigma\) runs over \(S_t\), so does \(\rho\), and
$$
\operatorname{sgn}(\sigma)=\operatorname{sgn}(\tau)\operatorname{sgn}(\rho)
$$
because \(\operatorname{sgn}(\tau)^2=1\). The factor \(\operatorname{sgn}(\tau)\) is central in \(R\), so it may be pulled out of the sum. The remaining sum is precisely \(\mathcal Q(M;\alpha,\beta;u)\).

<!-- lean: Formalism.REAL.prod_ofFn_apply_of_eigen -->
**Theorem 4 (Product of endomorphisms on a common eigenvector).**  
Let \(W\) be a complex vector space, let \(F_0,\dots,F_{m-1}\) be endomorphisms of \(W\), let \(c_0,\dots,c_{m-1}\in\mathbb C\), and let \(w\in W\). Suppose that
$$
F_k(w)=c_k w
\qquad\text{for every }k.
$$
Then
$$
(F_0\circ F_1\circ\cdots\circ F_{m-1})(w)
=
\left(\prod_{k=0}^{m-1}c_k\right)w.
$$
Here the composition \(F_0\circ F_1\circ\cdots\circ F_{m-1}\) means that \(F_{m-1}\) acts first, then \(F_{m-2}\), and so on, with \(F_0\) acting last.

For \(m=0\), both the composition and the scalar product are the identity operation. For \(m>0\), the induction step writes the product as \(F_0\) applied to the product of the remaining endomorphisms. By induction the tail acts on \(w\) as multiplication by \(\prod_{k=1}^{m-1}c_k\), and then linearity and \(F_0(w)=c_0w\) give the claim.

<!-- lean: Formalism.REAL.prod_ofFn_apply_eq_zero -->
**Theorem 5 (Vanishing of a product after a zero factor).**  
Let \(U\) be a complex vector space, let \(G_0,\dots,G_{m-1}\) be endomorphisms of \(U\), let \(d_0,\dots,d_{m-1}\in\mathbb C\), let \(z\in U\), and let \(j\in\{0,\dots,m-1\}\). Suppose that
$$
G_j(z)=0
$$
and that
$$
G_k(z)=d_k z
\qquad\text{for every }k>j.
$$
Then
$$
(G_0\circ G_1\circ\cdots\circ G_{m-1})(z)=0.
$$

The tail \(G_{j+1}\circ\cdots\circ G_{m-1}\) acts on \(z\) as multiplication by the scalar \(\prod_{k=j+1}^{m-1}d_k\), by Theorem 4. Applying \(G_j\) to this scalar multiple of \(z\) gives \(0\), since \(G_j(z)=0\). All earlier endomorphisms send \(0\) to \(0\), so the whole product annihilates \(z\).

For a matrix \(Z\) of endomorphisms of a complex vector space \(V\), a vector \(v\in V\), and a weight \(\nu:\{0,\dots,n-1\}\to\mathbb C\), say that \(v\) is a highest-weight vector of weight \(\nu\) for \(Z\) if
$$
Z_{aa}(v)=\nu_a v
\qquad\text{for all }a,
$$
and
$$
Z_{ab}(v)=0
\qquad\text{whenever }a<b.
$$
The quantum determinant of \(Z\) is
$$
\operatorname{qdet}(Z;u)
=
\mathcal Q(Z;\mathrm{id},\mathrm{id};u)
=
\sum_{\sigma\in S_n}
\operatorname{sgn}(\sigma)
\prod_{k=0}^{n-1}
T(Z,u-k)_{\sigma(k),k},
$$
where \(\mathrm{id}\) denotes the identity permutation.

<!-- lean: Formalism.REAL.quantumDetHighestWeight_holds -->
**Theorem 6 (Quantum determinant on a highest-weight vector).**  
Let \(V\) be a complex vector space, let \(Z\) be an \(n\times n\) matrix of endomorphisms of \(V\) satisfying the global relation, let \(\nu:\{0,\dots,n-1\}\to\mathbb C\), and let \(v\in V\) be a highest-weight vector of weight \(\nu\) for \(Z\). Then for every \(u\in\mathbb C\),
$$
\operatorname{qdet}(Z;u)(v)
=
\left(\prod_{k=0}^{n-1}(u-k+\nu_k)\right)v.
$$

Expand \(\operatorname{qdet}(Z;u)\) as a sum over permutations \(\sigma\in S_n\). For the identity permutation, the \(k\)-th factor is the diagonal entry \(T(Z,u-k)_{k,k}\), which acts on \(v\) by
$$
T(Z,u-k)_{k,k}(v)
=
(u-k+\nu_k)v.
$$
Theorem 4 therefore shows that the identity term contributes the scalar \(\prod_{k=0}^{n-1}(u-k+\nu_k)\) times \(v\).

Now let \(\sigma\neq\mathrm{id}\). Choose the largest index \(j\) such that \(\sigma(j)\neq j\). Then \(\sigma(k)=k\) for every \(k>j\). We claim \(\sigma(j)<j\): if \(\sigma(j)>j\), then \(\sigma(\sigma(j))=\sigma(j)\) because \(\sigma(j)>j\), and injectivity of \(\sigma\) would force \(\sigma(j)=j\), a contradiction. Hence \(\sigma(j)<j\). For this \(j\), the entry \(T(Z,u-j)_{\sigma(j),j}\) has row index strictly smaller than column index, so by the highest-weight condition its action on \(v\) is zero:
$$
T(Z,u-j)_{\sigma(j),j}(v)=0.
$$
For every \(k>j\), we have \(\sigma(k)=k\), so
$$
T(Z,u-k)_{\sigma(k),k}(v)
=
T(Z,u-k)_{k,k}(v)
=
(u-k+\nu_k)v.
$$
Theorem 5 applied to the endomorphisms
$$
F_k=T(Z,u-k)_{\sigma(k),k}
$$
shows that the entire product indexed by \(\sigma\) annihilates \(v\). Thus every nonidentity permutation contributes zero. Summing the endomorphisms and evaluating at \(v\) leaves only the identity contribution, which gives the stated scalar multiple of \(v\).
