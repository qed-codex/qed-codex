---
module: "src/Formalism/GradedWeylDivisibility/StatementC.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the combinatorial and order-theoretic infrastructure for a standard-monomial-span theorem for dual Weyl modules. The central ideas are a column-lex monomial order on variables indexed by row-column pairs, initial minors and their products (bideterminants), an interlacing condition on exponent vectors, and a peeling operation on polynomials. Except for the elementary comparison lemma for the column-lex order, the capital-letter declarations are proposition-valued definitions: they record a chain of reduction and assembly statements rather than proving them. The final assembly proposition states that four properties imply the standard-monomial-span property over domains, and the last proposition specializes this to the integer antitone case.

Let \([r]=\{0,\ldots,r-1\}\) and \([n]=\{0,\ldots,n-1\}\). The polynomial variables are cells \((i,t)\in[r]\times[n]\), written \(X_{i,t}\). An exponent vector is a finitely supported function \(m:[r]\times[n]\to\mathbb N\); the corresponding monomial is \(X^m=\prod_{i,t}X_{i,t}^{m(i,t)}\). For a cell \(v=(i,t)\in[r]\times[n]\), let \(e_v:[r]\times[n]\to\mathbb N\) denote the unit exponent vector with value \(1\) at \(v\) and \(0\) elsewhere. For a polynomial \(p\) in a set of variables \(\tau\) and a variable \(v\in\tau\), let \(\deg_v(p)=\max(\{m(v):m\in\operatorname{supp}(p)\}\cup\{0\})\) denote the degree of \(p\) in \(v\) (with \(\deg_v(0)=0\)). For a column \(t\), write \(\operatorname{colsum}_t(m)=\sum_i m(i,t)\).

More generally, for any additive commutative monoid \(M\), any weight function \(w:[r]\times[n]\to M\), and any exponent vector \(m:[r]\times[n]\to\mathbb N\), define the \(w\)-weight of \(m\) by
\[
\operatorname{wt}_w(m)=\sum_{v\in[r]\times[n]} m(v)\,w(v)\in M.
\]
A polynomial \(f\in R[X_{i,t}]\) is \(w\)-weighted homogeneous of weight \(\delta\in M\), written \(\operatorname{IsWeightedHomogeneous}(w,f,\delta)\), if every monomial \(m\) in the support of \(f\) satisfies \(\operatorname{wt}_w(m)=\delta\). For any polynomial \(f\in R[X_{i,t}]\) and weight \(\delta\in M\), its \(w\)-weighted homogeneous component of weight \(\delta\) is
\[
\operatorname{weightedHomogeneousComponent}(w,\delta,f)
=\sum_{\substack{m\in\operatorname{supp}(f)\\ \operatorname{wt}_w(m)=\delta}}\operatorname{coeff}_m(f)\,X^m,
\]
and the \(w\)-weighted homogeneous submodule of weight \(\delta\) is the \(R\)-submodule of all \(f\) satisfying \(\operatorname{IsWeightedHomogeneous}(w,f,\delta)\).

The imported column weight `Formalism.GradedWeylDivisibility.colW r n` is the function \(\operatorname{colW}(i,t)=\epsilon_t\in\mathbb N^n\), where \(\epsilon_t\) is the standard basis vector at \(t\). Thus a polynomial is column-weight homogeneous of weight \(\nu:[n]\to\mathbb N\) if every monomial \(m\) in its support has \(\operatorname{colsum}_t(m)=\nu(t)\) for all \(t\in[n]\).

For a commutative ring \(R\), the imported column-addition map `Formalism.GradedWeylDivisibility.colAddGen R l j` is the \(R\)-algebra homomorphism \(\Phi_{l,j}\) from \(R[X_{i,t}]\) to \(R[Y;X_{i,t}]\), where \(Y\) is the extra variable, determined by
\[
\Phi_{l,j}(X_{i,t})=
\begin{cases}
X_{i,j}+Y X_{i,l}, & t=j,\\
X_{i,t}, & t\ne j.
\end{cases}
\]
Let \(\varepsilon:R[X_{i,t}]\to R[Y;X_{i,t}]\) be the canonical inclusion sending each variable \(X_{i,t}\) to itself (corresponding to `MvPolynomial.rename Option.some`). The imported dual Weyl module `Formalism.GradedWeylDivisibility.dualWeyl R r n ν` is the submodule of \(R[X_{i,t}]\) obtained by intersecting the column-weight \(\nu\) homogeneous submodule with the kernels of \(\Phi_{l,j}-\varepsilon\) for all column pairs \(l<j\). Thus \(f\in\mathcal W_{r,n,\nu}(R)\) means that every monomial of \(f\) has column sums \(\nu\), and \(\Phi_{l,j}(f)=\varepsilon(f)\) for all \(l<j\).

For \(s\le n\) and a row map \(\iota:[s]\to[r]\), the imported initial minor `Formalism.GradedWeylDivisibility.initMinor R I hs` is the determinant
\[
\Delta_{\iota}^{(s)}=\det\bigl(X_{\iota(p),q}\bigr)_{0\le p,q<s},
\]
where \(q\) is regarded as the first \(s\) columns. For a sequence of sizes \(sz:[K]\to\mathbb N\) with \(sz_k\le n\), and row maps \(I_k:[sz_k]\to[r]\), the imported bideterminant `Formalism.GradedWeylDivisibility.bideterminant R sz hsz I` is
\[
\mathcal B_{sz,h,I}=\prod_{k=0}^{K-1}\Delta_{I_k}^{(sz_k)}.
\]
The imported shape `Formalism.GradedWeylDivisibility.shapeDeg sz` is the column-height vector
\[
\operatorname{shape}(sz)(t)=\#\{k: t<sz_k\}.
\]
The imported standard-monomial-span proposition `Formalism.GradedWeylDivisibility.StandardMonomialSpan`, denoted \(P_{\mathrm{span}}\), asserts that, over \(\mathbb Z\), for every antitone \(\nu\), the dual Weyl module \(\mathcal W_{r,n,\nu}(\mathbb Z)\) equals the \(\mathbb Z\)-span of all bideterminants whose shape is \(\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.cmIdx -->
**Definition 1 (Column-major index equivalence).** For natural numbers \(r,n\), let \(\kappa_{r,n}:[r]\times[n]\to[nr]\) be the bijection
\[
\kappa_{r,n}(i,t)=t r+i.
\]
It converts a row-column pair into a single column-major index.

<!-- lean: Formalism.GradedWeylDivisibility.colLex -->
**Definition 2 (Column-lex order).** Let \(\prec_{r,n}\) be the monomial order on exponent vectors \(m:[r]\times[n]\to\mathbb N\) obtained by reindexing along \(\kappa_{r,n}\), sending \(m\) to the exponent vector \(\kappa_{r,n}^*m:[nr]\to\mathbb N\) defined by \((\kappa_{r,n}^*m)(u)=m(\kappa_{r,n}^{-1}(u))\), and using lexicographic order on the resulting finitely supported exponent vectors on \([nr]\). This is the column-lex order. For a polynomial \(f\), write \(\operatorname{degree}_{\mathrm{colLex}}(f)\) for the monomial-order degree assigned by this order (the \(\prec_{r,n}\)-maximum exponent in \(\operatorname{supp}(f)\) for \(f\ne 0\), and \(0\) for \(f=0\)), and define its leading coefficient to be \(\operatorname{coeff}_{\operatorname{degree}_{\mathrm{colLex}}(f)}(f)\).

<!-- lean: Formalism.GradedWeylDivisibility.colLex_lt_iff -->
**Theorem 3 (Comparison lemma for column-lex order).** For exponent vectors \(m_1,m_2:[r]\times[n]\to\mathbb N\), one has \(m_1\prec_{r,n}m_2\) if and only if the reindexed exponent vectors \(\kappa_{r,n}^*m_1\) and \(\kappa_{r,n}^*m_2\) are strictly lexicographically ordered. This is immediate from the definition of the transported lexicographic order.

<!-- lean: Formalism.GradedWeylDivisibility.bidetExp -->
**Definition 4 (Bideterminant exponent).** For sizes \(sz:[K]\to\mathbb N\), bounds \(h_k:sz_k\le n\), and row maps \(I_k:[sz_k]\to[r]\), define
\[
\operatorname{be}(sz,h,I)=
\sum_{k=0}^{K-1}\sum_{p=0}^{sz_k-1} e_{(I_k(p),p)},
\]
where the second coordinate \(p\) is regarded as a column of \([n]\). This is the exponent vector obtained by summing the selected diagonal cells for all \(k\) and \(p\).

<!-- lean: Formalism.GradedWeylDivisibility.colExp -->
**Definition 5 (Column exponent).** For \(h\le n\) and a row map \(c:[h]\to[r]\), define
\[
\operatorname{ce}(c,h)=\sum_{p=0}^{h-1}e_{(c(p),p)}.
\]
It records one cell in each of the first \(h\) columns at the selected rows.

<!-- lean: Formalism.GradedWeylDivisibility.InterlacedAt -->
**Definition 6 (Interlacing with slack).** For columns \(l,j\), slack \(\sigma\in\mathbb N\), and an exponent vector \(m\), say that \(m\) satisfies interlacing at \((l,j)\) with slack \(\sigma\) if for every row \(a\in[r]\),
\[
\sum_{b\le a} m(b,j)\le \sigma+\sum_{b<a} m(b,l).
\]
Thus the cumulative column-\(j\) count up to row \(a\) is bounded by the slack plus the cumulative column-\(l\) count strictly before row \(a\).

<!-- lean: Formalism.GradedWeylDivisibility.Interlaced -->
**Definition 7 (Interlaced exponent).** An exponent vector \(m\) is interlaced if for every adjacent pair of columns \(l,j\) with \(j.val=l.val+1\), it satisfies interlacing at \((l,j)\) with slack \(0\).

<!-- lean: Formalism.GradedWeylDivisibility.pairW -->
**Definition 8 (Two-column weight).** For columns \(l,j\), define the weight vector \(\pi_{l,j}\) on cells by
\[
\pi_{l,j}(a,t)=
\begin{cases}
e_{(a,l)}, & t=j,\\
e_{(a,t)}, & t\ne j.
\end{cases}
\]
It moves the weight of column \(j\) into column \(l\) in the same row. For an exponent vector \(m\), its weight under \(\pi_{l,j}\) is \(\sum_v m(v)\pi_{l,j}(v)\).

<!-- lean: Formalism.GradedWeylDivisibility.peel -->
**Definition 9 (Peeling map).** For columns \(l,j\), a row \(a_0\), an integer \(k\ge0\), and a polynomial \(g\), define
\[
\operatorname{peel}_{l,j,a_0,k}(g)=
\sum_{\substack{m\in\operatorname{supp}(g)\\ m(a_0,l)=k}}
\operatorname{coeff}_m(g)\,
X^{\operatorname{erase}_{(a_0,j)}(\operatorname{erase}_{(a_0,l)}(m))},
\]
where \(\operatorname{erase}_{(a,b)}(m)\) is the exponent vector obtained from \(m\) by setting the coordinate \((a,b)\) to zero. Equivalently, when \(l\ne j\), the exponent is
\[
m-k\,e_{(a_0,l)}-m(a_0,j)\,e_{(a_0,j)}.
\]
The map selects the monomials whose exponent at \((a_0,l)\) is \(k\), then sets the exponents at both \((a_0,l)\) and \((a_0,j)\) to zero.

<!-- lean: Formalism.GradedWeylDivisibility.ColLexInitMinor -->
**Definition 10 (Property: initial minors have diagonal leading term).** The proposition \(P_{\mathrm{init}}\) asserts: for every commutative ring \(R\) with \(1\ne0\), every \(r,n,s\), every strictly increasing row map \(\iota:[s]\to[r]\), and every bound \(s\le n\), the column-lex degree of \(\Delta_{\iota}^{(s)}\) is
\[
\sum_{p=0}^{s-1}e_{(\iota(p),p)},
\]
and its leading coefficient is \(1\).

<!-- lean: Formalism.GradedWeylDivisibility.MinorExpLt -->
**Definition 11 (Property: permuted minor exponents are smaller).** The proposition \(P_{\mathrm{perm}}\) asserts: for every \(r,n,s\), every strictly increasing row map \(\iota:[s]\to[r]\), every bound \(s\le n\), and every nonidentity permutation \(\sigma\) of \([s]\), the exponent vector
\[
\sum_{q=0}^{s-1}e_{(\iota(\sigma(q)),q)}
\]
is strictly smaller under column-lex than the diagonal exponent vector
\[
\sum_{q=0}^{s-1}e_{(\iota(q),q)}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.ColumnLexBideterminant -->
**Definition 12 (Property: bideterminants have prescribed leading term).** The proposition \(P_{\mathrm{bidet}}\) asserts: for every commutative ring \(R\) with \(1\ne0\), every \(r,n,K\), every size sequence \(sz:[K]\to\mathbb N\), every bound \(h_k:sz_k\le n\), and every family of strictly increasing row maps \(I_k:[sz_k]\to[r]\), the column-lex degree of \(\mathcal B_{sz,h,I}\) is \(\operatorname{be}(sz,h,I)\), and its leading coefficient is \(1\).

<!-- lean: Formalism.GradedWeylDivisibility.ColSums -->
**Definition 13 (Property: column sums in dual Weyl modules).** The proposition \(P_{\mathrm{colsum}}\) asserts: for every commutative ring \(R\), every \(r,n\), every \(\nu:[n]\to\mathbb N\), and every \(f\in\mathcal W_{r,n,\nu}(R)\), every monomial \(m\) in the support of \(f\) and every column \(t\) satisfy
\[
\sum_{a\in[r]}m(a,t)=\nu(t).
\]

<!-- lean: Formalism.GradedWeylDivisibility.SSYTPeel -->
**Definition 14 (Property: peeling an interlaced exponent).** The proposition \(P_{\mathrm{SSYTpeel}}\) asserts: for every \(r,n\), every \(\nu:[n]\to\mathbb N\), and every nonzero exponent vector \(m\) with column sums \(\nu\) and interlaced, there exist \(h\le n\) and a strictly increasing row map \(c:[h]\to[r]\) such that:
- \(t.val<h\) if and only if \(\nu(t)>0\);
- \(\operatorname{ce}(c,h)\le m\) coefficientwise;
- \(m-\operatorname{ce}(c,h)\) is interlaced;
- for every column \(t\),
\[
\sum_{a\in[r]}(m-\operatorname{ce}(c,h))(a,t)=
\nu(t)-\begin{cases}1,&t.val<h,\\0,&t.val\ge h.\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.SSYTExists -->
**Definition 15 (Property: every interlaced exponent is a bideterminant exponent).** The proposition \(P_{\mathrm{SSYT}}\) asserts: for every \(r,n\), every \(\nu:[n]\to\mathbb N\), and every exponent vector \(m\) with column sums \(\nu\) and interlaced, there exist \(K\), a size sequence \(sz:[K]\to\mathbb N\), bounds \(h_k:sz_k\le n\), and strictly increasing row maps \(I_k:[sz_k]\to[r]\) such that
\[
\operatorname{shape}(sz)=\nu
\quad\text{and}\quad
\operatorname{be}(sz,h,I)=m.
\]

<!-- lean: Formalism.GradedWeylDivisibility.CompDeg -->
**Definition 16 (Property: degree bound passes to weighted components).** The proposition \(P_{\mathrm{comp}}\) asserts: for every commutative ring \(R\), every \(r,n\), every columns \(l,j\), every exponent vector \(\omega\), every \(s\in\mathbb N\), and every polynomial \(f\), if
\[
\deg_Y(\Phi_{l,j}(f))\le s,
\]
then
\[
\deg_Y\bigl(\Phi_{l,j}(\operatorname{weightedHomogeneousComponent}(\pi_{l,j},\omega,f))\bigr)\le s,
\]
where \(\deg_Y\) is the degree in the extra variable \(Y\).

<!-- lean: Formalism.GradedWeylDivisibility.LeadComp -->
**Definition 17 (Property: leading component has the same column-lex degree).** The proposition \(P_{\mathrm{leadcomp}}\) asserts: for every commutative ring \(R\), every \(r,n\), every additive commutative monoid \(M\), every weight \(w:[r]\times[n]\to M\), and every polynomial \(f\),
\[
\operatorname{degree}_{\mathrm{colLex}}\!\left(
\operatorname{weightedHomogeneousComponent}\bigl(w,\operatorname{wt}_w(\operatorname{degree}_{\mathrm{colLex}}(f)),f\bigr)
\right)
=
\operatorname{degree}_{\mathrm{colLex}}(f),
\]
where \(\operatorname{wt}_w(m)=\sum_v m(v)w(v)\).

<!-- lean: Formalism.GradedWeylDivisibility.PeelDecomp -->
**Definition 18 (Property: peeling decomposition).** The proposition \(P_{\mathrm{peeldec}}\) asserts: for every commutative ring \(R\), every \(r,n\), every distinct columns \(l,j\), every row \(a_0\), every exponent vector \(\omega\), and every polynomial \(g\) satisfying \(\operatorname{IsWeightedHomogeneous}(\pi_{l,j},g,\omega)\),
\[
g=
\sum_{k=0}^{\omega(a_0,l)}
X_{a_0,l}^k X_{a_0,j}^{\omega(a_0,l)-k}
\operatorname{peel}_{l,j,a_0,k}(g).
\]

<!-- lean: Formalism.GradedWeylDivisibility.PeelHomog -->
**Definition 19 (Property: peeled pieces are homogeneous and supported away from the two cells).** The proposition \(P_{\mathrm{peelhom}}\) asserts: for every commutative ring \(R\), every \(r,n\), every distinct columns \(l,j\), every row \(a_0\), every exponent vector \(\omega\), every \(k\), and every polynomial \(g\) satisfying \(\operatorname{IsWeightedHomogeneous}(\pi_{l,j},g,\omega)\), one has
\[
\operatorname{IsWeightedHomogeneous}\bigl(\pi_{l,j},\operatorname{peel}_{l,j,a_0,k}(g),\operatorname{erase}_{(a_0,l)}(\omega)\bigr),
\]
and every monomial \(m\) in the support of \(\operatorname{peel}_{l,j,a_0,k}(g)\) satisfies
\[
m(a_0,l)=0\quad\text{and}\quad m(a_0,j)=0.
\]

<!-- lean: Formalism.GradedWeylDivisibility.PeelLead -->
**Definition 20 (Property: leading term after peeling).** The proposition \(P_{\mathrm{peellead}}\) asserts: for every commutative domain \(D\), every \(r,n\), every columns \(l<j\), every row \(a_0\), every exponent vector \(\omega\), every polynomial \(g\) satisfying \(\operatorname{IsWeightedHomogeneous}(\pi_{l,j},g,\omega)\), and every \(K\), if \(\omega(b,l)=0\) for all rows \(b<a_0\), if \(\operatorname{peel}_{l,j,a_0,K}(g)\ne0\), and if \(\operatorname{peel}_{l,j,a_0,k}(g)=0\) for all \(k>K\), then
\[
\operatorname{degree}_{\mathrm{colLex}}(g)=
e_{(a_0,l)}K+e_{(a_0,j)}(\omega(a_0,l)-K)
+\operatorname{degree}_{\mathrm{colLex}}\bigl(\operatorname{peel}_{l,j,a_0,K}(g)\bigr).
\]

<!-- lean: Formalism.GradedWeylDivisibility.EvalDeg -->
**Definition 21 (Property: degree estimate for a substitution).** The proposition \(P_{\mathrm{eval}}\) asserts: for every commutative ring \(R\), every type \(\tau\) with decidable equality, every three distinct variables \(x,y,z\in\tau\), and every polynomial \(p\) in the variables \(\tau\), let \(\psi_{x,y,z}\) substitute \(x\mapsto1\), \(y\mapsto -X_z\), and every other variable \(v\) to \(X_v\). Then
\[
\deg_z(\operatorname{aeval}(\psi_{x,y,z})(p))\le \deg_z(p)+\deg_y(p),
\]
where \(\deg_z\) and \(\deg_y\) are the degrees in the variables \(z\) and \(y\), respectively.

<!-- lean: Formalism.GradedWeylDivisibility.PeelDegBound -->
**Definition 22 (Property: degree bound for peeled pieces).** The proposition \(P_{\mathrm{peeldeg}}\) asserts: for every commutative domain \(D\), every \(r,n\), every distinct columns \(l,j\), every row \(a_0\), every \(K,e,s\in\mathbb N\), and every family of polynomials \(q_k\) whose monomials all have zero exponent at \((a_0,l)\) and at \((a_0,j)\), if \(q_K\ne0\) and
\[
\deg_Y\Phi_{l,j}\left(
\sum_{k=0}^{K}X_{a_0,l}^k X_{a_0,j}^{e+K-k}q_k
\right)\le s,
\]
then
\[
e\le s
\quad\text{and}\quad
\deg_Y\Phi_{l,j}(q_K)\le s-e+K.
\]

<!-- lean: Formalism.GradedWeylDivisibility.TwoColumn -->
**Definition 23 (Property: two-column interlacing bound).** The proposition \(P_{\mathrm{2col}}\) asserts: for every commutative domain \(D\), every \(r,n\), every columns \(l<j\), every \(a_0,s\in\mathbb N\), every exponent vector \(\omega\), and every polynomial \(g\), if \(g\ne0\), \(\operatorname{IsWeightedHomogeneous}(\pi_{l,j},g,\omega)\), \(\omega(b,l)=0\) for all rows \(b\) with \(b.val<a_0\), and
\[
\deg_Y(\Phi_{l,j}(g))\le s,
\]
then
\[
\operatorname{InterlacedAt}(s,l,j,\operatorname{degree}_{\mathrm{colLex}}(g)).
\]

<!-- lean: Formalism.GradedWeylDivisibility.LeadInterlaced -->
**Definition 24 (Property: leading exponents in dual Weyl modules are interlaced).** The proposition \(P_{\mathrm{leadint}}\) asserts: for every commutative domain \(D\), every \(r,n\), every \(\nu:[n]\to\mathbb N\), and every nonzero \(f\in\mathcal W_{r,n,\nu}(D)\), the column-lex degree of \(f\) is interlaced:
\[
\operatorname{Interlaced}(\operatorname{degree}_{\mathrm{colLex}}(f)).
\]

<!-- lean: Formalism.GradedWeylDivisibility.StandardMonomialSpanDomain -->
**Definition 25 (Property: standard monomial span over a domain).** The proposition \(P_{\mathrm{span,dom}}\) asserts: for every commutative domain \(D\), every \(r,n\), and every \(\nu:[n]\to\mathbb N\),
\[
\mathcal W_{r,n,\nu}(D)
=
\operatorname{span}_D
\left\{
\mathcal B_{sz,h,I}:
\operatorname{shape}(sz)=\nu
\right\},
\]
where \(K\), \(sz:[K]\to\mathbb N\), the bounds \(h_k:sz_k\le n\), and the row maps \(I_k:[sz_k]\to[r]\) range over all admissible data. No monotonicity condition is imposed on the row maps \(I_k\) in this spanning set.

<!-- lean: Formalism.GradedWeylDivisibility.ColLexInitMinorOf -->
**Definition 26 (Reduction: permutation comparison to initial-minor leading terms).** The proposition \(P_{\mathrm{perm}}\Rightarrow P_{\mathrm{init}}\) is the implication from \(P_{\mathrm{perm}}\) to \(P_{\mathrm{init}}\).

<!-- lean: Formalism.GradedWeylDivisibility.ColumnLexBideterminantOf -->
**Definition 27 (Reduction: initial minors to bideterminants).** The proposition \(P_{\mathrm{init}}\Rightarrow P_{\mathrm{bidet}}\) is the implication from \(P_{\mathrm{init}}\) to \(P_{\mathrm{bidet}}\).

<!-- lean: Formalism.GradedWeylDivisibility.SSYTExistsOf -->
**Definition 28 (Reduction: peeling to tableau existence).** The proposition \(P_{\mathrm{SSYTpeel}}\Rightarrow P_{\mathrm{SSYT}}\) is the implication from \(P_{\mathrm{SSYTpeel}}\) to \(P_{\mathrm{SSYT}}\).

<!-- lean: Formalism.GradedWeylDivisibility.PeelDegBoundOf -->
**Definition 29 (Reduction: substitution estimate to peel degree bound).** The proposition \(P_{\mathrm{eval}}\Rightarrow P_{\mathrm{peeldeg}}\) is the implication from \(P_{\mathrm{eval}}\) to \(P_{\mathrm{peeldeg}}\).

<!-- lean: Formalism.GradedWeylDivisibility.TwoColumnOf -->
**Definition 30 (Reduction: peeling package to two-column interlacing).** The proposition
\[
P_{\mathrm{peeldec}}\Rightarrow
\bigl(P_{\mathrm{peelhom}}\Rightarrow
\bigl(P_{\mathrm{peellead}}\Rightarrow
\bigl(P_{\mathrm{peeldeg}}\Rightarrow P_{\mathrm{2col}}\bigr)\bigr)\bigr)
\]
is the right-associated implication from the decomposition, homogeneity, leading-term, and degree-bound properties to the two-column interlacing bound.

<!-- lean: Formalism.GradedWeylDivisibility.LeadInterlacedOf -->
**Definition 31 (Reduction: two-column bound to leading interlacing).** The proposition
\[
P_{\mathrm{comp}}\Rightarrow
\bigl(P_{\mathrm{leadcomp}}\Rightarrow
\bigl(P_{\mathrm{2col}}\Rightarrow P_{\mathrm{leadint}}\bigr)\bigr)
\]
is the right-associated implication from the component-degree property, the leading-component property, and the two-column interlacing bound to the leading-interlacing property.

<!-- lean: Formalism.GradedWeylDivisibility.SMSAssembly -->
**Definition 32 (Assembly of standard monomial span).** The proposition
\[
P_{\mathrm{bidet}}\Rightarrow
\bigl(P_{\mathrm{colsum}}\Rightarrow
\bigl(P_{\mathrm{SSYT}}\Rightarrow
\bigl(P_{\mathrm{leadint}}\Rightarrow P_{\mathrm{span,dom}}\bigr)\bigr)\bigr)
\]
is the right-associated implication from the bideterminant leading-term property, the column-sum property, the existence of semistandard Young tableau exponents, and the leading-interlacing property to the standard-monomial-span property over domains.

<!-- lean: Formalism.GradedWeylDivisibility.StandardMonomialSpanOf -->
**Definition 33 (Specialization to integer antitone column heights).** The proposition \(P_{\mathrm{span,dom}}\Rightarrow P_{\mathrm{span}}\) is the implication from the standard-monomial-span property over arbitrary commutative domains to the imported integer statement for antitone column-height vectors \(\nu\). Setting \(D=\mathbb Z\) and restricting to antitone \(\nu\) gives the imported statement \(P_{\mathrm{span}}\).
