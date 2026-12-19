---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/GeneratorCommutatorQuantumDet.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies a quantum determinant of a matrix of generators satisfying a general linear commutation relation. The two main results are: under alternating hypotheses on the quantum minors, the quantum determinant is central, and the quantum cofactor/comatrix identity holds. The central idea is to compute the commutator of a generator with the determinant by expanding the determinant over permutations and applying a telescoping product-commutator identity; the alternating property then kills the correction terms. A separate combinatorial decomposition of permutations according to their last value gives the last-column expansion and hence the comatrix identity.

## 1. Product replacement identities

Let \(B\) be a unital associative ring, not necessarily commutative. For \(t\ge 0\) and a finite sequence \(F=(F_0,\dots,F_{t-1})\) in \(B\), write
\[
P(F)=F_0F_1\cdots F_{t-1}
\]
with the product taken in that order; the empty product is \(1\). For an index \(k\), let \(F^{(k,x)}\) denote the sequence obtained from \(F\) by replacing its \(k\)-th entry by \(x\).

**Lemma (product replacement factorization).** For every \(F\) and \(k\), there exist \(L,R\in B\), independent of \(x\), such that for all \(x\in B\),
\[
P(F^{(k,x)})=LxR.
\]
In fact one may take \(L=F_0\cdots F_{k-1}\) and \(R=F_{k+1}\cdots F_{t-1}\). This follows immediately by splitting the product before and after the replaced entry.

**Lemma (product replacement under subtraction).** For all \(x,y\in B\),
\[
P(F^{(k,x-y)})=P(F^{(k,x)})-P(F^{(k,y)}).
\]
Indeed, the previous factorization gives \(L(x-y)R=LxR-LyR\).

**Lemma (product replacement with a conditional zero).** If \(p\) is a proposition, then
\[
P\bigl(F^{(k,\text{if }p\text{ then }x\text{ else }0)}\bigr)
=
\text{if }p\text{ then }P(F^{(k,x)})\text{ else }0.
\]
If \(p\) is true this is tautological; if \(p\) is false the replaced entry is \(0\), so the product has a zero factor.

**Lemma (commutator of a product).** For every \(X\in B\),
\[
X P(F)-P(F)X
=
\sum_{k=0}^{t-1} P\bigl(F^{(k,\, X F_k-F_kX)}\bigr).
\]
This is proved by induction on \(t\). The noncommutativity is handled by keeping the replaced commutator in the \(k\)-th position; the sum telescopes.

## 2. Quantum minors, determinant, and hypotheses

Let \(A\) be a unital associative ring equipped with a complex algebra structure; thus \(\mathbb C\) maps centrally into \(A\). Fix \(n\ge 0\) and a matrix \(E=(E_{ab})_{a,b\in\{0,\dots,n-1\}}\) with entries in \(A\). For a complex number \(v\) and indices \(a,b\), define the shifted entry
\[
T_v(a,b)=\delta_{ab}\,v\,1_A+E_{ab},
\]
where \(\delta_{ab}\) is the Kronecker delta and \(1_A\) is the unit of \(A\).

For \(t\ge 0\), row and column maps
\[
\alpha,\beta:\{0,\dots,t-1\}\to\{0,\dots,n-1\},
\]
and a complex number \(u\), define the quantum minor
\[
M_t(E;\alpha,\beta,u)
=
\sum_{\sigma\in S_t}
\operatorname{sgn}(\sigma)
\prod_{k=0}^{t-1}
T_{u-k}\bigl(\alpha(\sigma(k)),\beta(k)\bigr),
\]
where the product is taken in increasing order of \(k\), and \(k\) is viewed as a complex number in \(u-k\). The quantum determinant is
\[
D(E,u)=M_n(E;\operatorname{id},\operatorname{id},u).
\]

The general linear relation is the condition
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\delta_{bc}E_{ad}-\delta_{da}E_{cb}
\]
for all \(a,b,c,d\).

The row-skew property says that for every complex algebra \(A\), every \(E\), every \(t\), every row and column map \(\alpha,\beta\), every \(\tau\in S_t\), and every complex \(u\),
\[
M_t(E;\alpha\circ\tau,\beta,u)
=
\operatorname{sgn}(\tau)M_t(E;\alpha,\beta,u),
\]
where \(\alpha\circ\tau\) applies \(\tau\) first and then \(\alpha\). The column-skew property says that, for every \(E\) satisfying the general linear relation,
\[
M_t(E;\alpha,\beta\circ\tau,u)
=
\operatorname{sgn}(\tau)M_t(E;\alpha,\beta,u),
\]
again with composition applying \(\tau\) first.

The central determinant property asserts that for every \(E\) satisfying the general linear relation, every complex \(u\), and all \(c,d\),
\[
D(E,u)E_{cd}=E_{cd}D(E,u).
\]

The comatrix property asserts that for every \(m\ge 0\), every \((m+1)\times(m+1)\) matrix \(E\) satisfying the general linear relation, every complex \(u\), and all \(i,l\in\{0,\dots,m\}\),
\[
\sum_{r=0}^{m}
(-1)^{i+r}
M_m(E;\operatorname{skip}_r,\operatorname{skip}_i,u)\,
T_{u-m}(r,l)
=
\delta_{il}D(E,u),
\]
where \(\operatorname{skip}_q:\{0,\dots,m-1\}\to\{0,\dots,m\}\setminus\{q\}\) is the increasing bijection onto the complement of \(q\).

## 3. The shifted-entry commutator

**Lemma (shifted-entry commutator).** Assume \(E\) satisfies the general linear relation. For every complex \(v\) and all indices \(a,b,c,d\),
\[
E_{cd}T_v(a,b)-T_v(a,b)E_{cd}
=
\delta_{da}T_v(c,b)-\delta_{bc}T_v(a,d).
\]
Writing \(T_v(a,b)=\delta_{ab}v1_A+E_{ab}\), the scalar part is central because \(A\) is a complex algebra, so it cancels from the commutator. The remaining commutator is \(E_{cd}E_{ab}-E_{ab}E_{cd}\). Since the general linear relation gives
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\delta_{bc}E_{ad}-\delta_{da}E_{cb},
\]
we have
\[
E_{cd}E_{ab}-E_{ab}E_{cd}
=
\delta_{da}E_{cb}-\delta_{bc}E_{ad}.
\]
Reassembling the scalar part and checking the four equality cases gives the displayed formula. This is the only place where the general linear relation is used in the commutator computation.

## 4. Vanishing on repeated rows or columns

**Lemma (elements equal to their negation vanish).** Let \(A\) be a complex algebra and let \(x\in A\). If \(x=-x\), then \(x=0\). Indeed, \(2x=x+x=-x+x=0\), and multiplying by the scalar \(2^{-1}\in\mathbb C\) gives \(x=2^{-1}(2x)=0\).

**Lemma (transposition invariance).** If \(f\) is a function on a set and \(p,s\) are points with \(f(p)=f(s)\), then
\[
f\circ \operatorname{swap}(p,s)=f,
\]
where \(\operatorname{swap}(p,s)\) is applied first. This is checked directly at \(p\), at \(s\), and at all other points; if \(p=s\), the swap is the identity and the claim is immediate.

**Lemma (row-repeated minor).** Assume the row-skew property. If in \(M_t(E;\alpha,\beta,u)\) two distinct positions \(p\ne s\) satisfy \(\alpha(p)=\alpha(s)\), then
\[
M_t(E;\alpha,\beta,u)=0.
\]
Indeed, let \(\tau=(p\,s)\) be the transposition. Row-skew gives
\[
M_t(E;\alpha\circ\tau,\beta,u)
=
\operatorname{sgn}(\tau)M_t(E;\alpha,\beta,u)
=
-M_t(E;\alpha,\beta,u).
\]
By transposition invariance, \(\alpha\circ\tau=\alpha\), so the left side equals \(M_t(E;\alpha,\beta,u)\). Thus \(M=-M\). Since \(A\) is a complex algebra, \(2\) is invertible in \(A\), so \(M=0\).

**Lemma (column-repeated minor).** Assume the column-skew property and assume \(E\) satisfies the general linear relation. If two distinct positions \(p\ne s\) satisfy \(\beta(p)=\beta(s)\), then
\[
M_t(E;\alpha,\beta,u)=0.
\]
The proof is the same: apply column-skew to the transposition \((p\,s)\), use transposition invariance of \(\beta\), and use invertibility of \(2\) in \(A\). The general linear relation is required because column-skew is stated only for matrices satisfying it.

## 5. Commutator of a generator with the determinant

**Theorem (generator–determinant commutator).** Assume \(E\) satisfies the general linear relation. For every complex \(u\) and all \(c,d\),
\[
E_{cd}D(E,u)-D(E,u)E_{cd}
=
M_n(E;\alpha_{d\to c},\operatorname{id},u)
-
M_n(E;\operatorname{id},\beta_{c\to d},u),
\]
where \(\alpha_{d\to c}\) is the identity map except that \(\alpha_{d\to c}(d)=c\), and \(\beta_{c\to d}\) is the identity map except that \(\beta_{c\to d}(c)=d\).

To prove this, expand
\[
D(E,u)=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_{k=0}^{n-1}T_{u-k}(\sigma(k),k).
\]
Fix \(\sigma\) and apply the product-commutator identity with \(X=E_{cd}\) and \(F_k=T_{u-k}(\sigma(k),k)\). By the shifted-entry commutator,
\[
E_{cd}F_k-F_kE_{cd}
=
\delta_{d,\sigma(k)}T_{u-k}(c,k)
-
\delta_{k,c}T_{u-k}(\sigma(k),d).
\]
The first term is nonzero only when \(\sigma(k)=d\), i.e. \(k=\sigma^{-1}(d)\), so for each \(\sigma\) the sum over \(k\) collapses to that single term, which agrees pointwise with \(\prod_{k=0}^{n-1} T_{u-k}(\alpha_{d\to c}(\sigma(k)),k)\); multiplying by \(\operatorname{sgn}(\sigma)\) and summing over \(\sigma\) gives the minor \(M_n(E;\alpha_{d\to c},\operatorname{id},u)\) with row \(d\) replaced by \(c\). The second term is nonzero only when \(k=c\); summing over \(\sigma\) gives the minor with column \(c\) replaced by \(d\). The permutation signs factor out because they are central scalars. This proves the formula.

## 6. Centrality of the quantum determinant

**Theorem (centrality).** Assume the row-skew and column-skew properties. Then for every \(E\) satisfying the general linear relation, every complex \(u\), and all \(c,d\),
\[
D(E,u)E_{cd}=E_{cd}D(E,u).
\]
By the generator–determinant commutator theorem, it suffices to show that the two minors on the right are equal. If \(c=d\), both updated maps are the identity, so the two minors coincide and their difference is zero. If \(c\ne d\), then in the first minor the row map sends both positions \(c\) and \(d\) to \(c\), so the minor vanishes by the row-repeated minor lemma. In the second minor the column map sends both positions \(c\) and \(d\) to \(d\), so the minor vanishes by the column-repeated minor lemma, using the general linear relation. Hence the commutator is zero, so the determinant commutes with every generator.

## 7. Permutation decompositions for the last column

For \(m\ge 0\) and \(q\in\{0,\dots,m\}\), let
\[
\operatorname{skip}_q:\{0,\dots,m-1\}\to\{0,\dots,m\}\setminus\{q\}
\]
be the increasing bijection. Define \(\gamma_{m,q}\in S_{m+1}\) by
\[
\gamma_{m,q}(k)=\operatorname{skip}_q(k)\quad(k<m),
\qquad
\gamma_{m,q}(m)=q.
\]
This is the permutation that sends the last point to \(q\) and preserves the increasing order on the remaining \(m\) points.

Its basic properties are:
\[
\gamma_{m,q}(k)=\operatorname{skip}_q(k)\quad(k<m),
\qquad
\gamma_{m,q}(m)=q,
\]
and
\[
\operatorname{sgn}(\gamma_{m,q})=(-1)^{m-q}.
\]
The sign formula follows by identifying this permutation with a reverse-cycle-reverse construction or by counting inversions.

For \(\tau\in S_m\), define \(\widetilde{\tau}\in S_{m+1}\) by
\[
\widetilde{\tau}(k)=\tau(k)\quad(k<m),
\qquad
\widetilde{\tau}(m)=m.
\]
Thus \(\widetilde{\tau}\) fixes the last point and extends \(\tau\) to the first \(m\) points. One has
\[
\widetilde{\tau}(\iota_m(k))=\iota_m(\tau(k))\quad(k<m),
\]
where \(\iota_m(k)=k\) is the inclusion of \(\{0,\dots,m-1\}\) into \(\{0,\dots,m\}\), and
\[
\widetilde{\tau}(m)=m.
\]
Moreover,
\[
\operatorname{sgn}(\widetilde{\tau})=\operatorname{sgn}(\tau),
\]
because adjoining a fixed point does not change the sign.

Define the last-column decomposition
\[
\Phi_m:\{0,\dots,m\}\times S_m\to S_{m+1},
\qquad
\Phi_m(q,\tau)=\gamma_{m,q}\circ\widetilde{\tau},
\]
where \(\widetilde{\tau}\) is applied first and \(\gamma_{m,q}\) second. This map is bijective. Indeed, if
\[
\gamma_{m,q}\circ\widetilde{\tau}
=
\gamma_{m,q'}\circ\widetilde{\tau'},
\]
evaluating at \(m\) gives \(q=q'\). Cancelling \(\gamma_{m,q}\) gives \(\widetilde{\tau}=\widetilde{\tau'}\), and restricting to the first \(m\) points gives \(\tau=\tau'\). Thus \(\Phi_m\) is injective. The domain and codomain have cardinalities \((m+1)m!\) and \((m+1)!\), which are equal, so injectivity implies bijectivity.

## 8. Expansion along the last column

**Theorem (last-column expansion).** For any \(E\), any row and column maps
\[
\alpha,\beta:\{0,\dots,m\}\to\{0,\dots,n-1\},
\]
and any complex \(u\),
\[
M_{m+1}(E;\alpha,\beta,u)
=
\sum_{q=0}^{m}
(-1)^{m-q}
M_m(E;\alpha\circ\operatorname{skip}_q,\beta\circ\iota_m,u)\,
T_{u-m}(\alpha(q),\beta(m)).
\]
Here \(\alpha\circ\operatorname{skip}_q\) applies \(\operatorname{skip}_q\) first and then \(\alpha\), and \(\beta\circ\iota_m\) applies the inclusion first and then \(\beta\).

To prove this, reindex the sum over \(S_{m+1}\) using the bijection \(\Phi_m\). Write a permutation as
\[
\sigma=\gamma_{m,q}\circ\widetilde{\tau}.
\]
Then \(\sigma(m)=q\), and for \(k<m\),
\[
\sigma(k)=\operatorname{skip}_q(\tau(k)).
\]
The sign factors as
\[
\operatorname{sgn}(\sigma)
=
\operatorname{sgn}(\gamma_{m,q})\operatorname{sgn}(\tau)
=
(-1)^{m-q}\operatorname{sgn}(\tau).
\]
The product over \(k=0,\dots,m\) splits into the product over \(k=0,\dots,m-1\) and the last factor \(k=m\), which is \(T_{u-m}(\alpha(q),\beta(m))\). The first \(m\) factors directly equal \(\prod_{k=0}^{m-1} T_{u-k}\bigl((\alpha\circ\operatorname{skip}_q)(\tau(k)),(\beta\circ\iota_m)(k)\bigr)\), which (multiplied by \(\operatorname{sgn}(\tau)\)) is the \(\tau\)-term in the definition of the minor \(M_m(E;\alpha\circ\operatorname{skip}_q,\beta\circ\iota_m,u)\). Factoring out \((-1)^{m-q}\) on the left and \(T_{u-m}(\alpha(q),\beta(m))\) on the right and summing over \(\tau\in S_m\) and \(q\in\{0,\dots,m\}\) gives the stated expansion.

## 9. The quantum comatrix identity

**Theorem (comatrix identity).** Assume the row-skew and column-skew properties. Let \(m\ge 0\), let \(E\) be an \((m+1)\times(m+1)\) matrix satisfying the general linear relation, and let \(u\) be complex. For all \(i,l\in\{0,\dots,m\}\),
\[
\sum_{r=0}^{m}
(-1)^{i+r}
M_m(E;\operatorname{skip}_r,\operatorname{skip}_i,u)\,
T_{u-m}(r,l)
=
\delta_{il}D(E,u).
\]

Fix \(i,l\). Choose a column map \(\eta:\{0,\dots,m\}\to\{0,\dots,m\}\) such that
\[
\eta(k)=\operatorname{skip}_i(k)\quad(k<m),
\qquad
\eta(m)=l.
\]
Apply the last-column expansion to \(M_{m+1}(E;\operatorname{id},\eta,u)\):
\[
M_{m+1}(E;\operatorname{id},\eta,u)
=
\sum_{r=0}^{m}
(-1)^{m-r}
M_m(E;\operatorname{skip}_r,\operatorname{skip}_i,u)\,
T_{u-m}(r,l).
\]
Multiplying by \((-1)^{m-i}\) and using
\[
(-1)^{i+r}=(-1)^{m-i}(-1)^{m-r}
\]
shows that the desired sum equals
\[
(-1)^{m-i}M_{m+1}(E;\operatorname{id},\eta,u).
\]

If \(i=l\), then \(\eta=\gamma_{m,i}\). By column-skew,
\[
M_{m+1}(E;\operatorname{id},\eta,u)
=
\operatorname{sgn}(\gamma_{m,i})D(E,u)
=
(-1)^{m-i}D(E,u).
\]
Multiplying by \((-1)^{m-i}\) gives \(D(E,u)\).

If \(i\ne l\), then \(l\) lies in the complement of \(i\), so there is some \(s<m\) with \(\operatorname{skip}_i(s)=l\). Hence \(\eta(s)=l=\eta(m)\) at two distinct positions \(s\) and \(m\). By the column-repeated minor lemma, using column-skew and the general linear relation,
\[
M_{m+1}(E;\operatorname{id},\eta,u)=0.
\]
Thus the desired sum is zero. This proves the quantum comatrix identity.
