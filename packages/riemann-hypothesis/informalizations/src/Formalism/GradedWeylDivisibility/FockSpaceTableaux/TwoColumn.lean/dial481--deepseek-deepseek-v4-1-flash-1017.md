---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/TwoColumn.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the two-column theorem: assuming four peeling properties—decomposition, homogeneity of peeling components, a leading-term formula, and a degree bound—one obtains the interlacing inequality for the leading exponent of any weighted-homogeneous polynomial after a column substitution. The central inductive step is Theorem 4, which proves the same interlacing statement with a row threshold and an induction on the number of rows remaining above that threshold. The three preliminary lemmas are combinatorial facts about the special weight map that sends the \(j\)-column to the \(l\)-column, about monomials in a weighted-homogeneous polynomial, and about finite sums with a single distinguished index. The four peeling properties are hypotheses here; they are not proved in this development.

We fix notation. Let \(\rho\) and \(\nu\) be natural numbers, representing the numbers of rows and columns. Rows are elements \(i,b,a\) of the ordered set \(\{0,\dots,\rho-1\}\), and columns are elements \(c,l,j\) of \(\{0,\dots,\nu-1\}\), ordered by their natural values. Let \(B\) be a commutative ring. We write \(X_{(i,c)}\) for the polynomial variable indexed by the row-column pair \((i,c)\). An exponent vector is a finitely supported function from row-column pairs to natural numbers; the support of a polynomial is the set of exponent vectors whose monomials have nonzero coefficient.

For distinct columns \(l\ne j\), define the pair weight
\[
\varphi_{l,j}(i,c)=
\begin{cases}
\mathbf e_{(i,l)}, & c=j,\\
\mathbf e_{(i,c)}, & c\ne j,
\end{cases}
\]
where \(\mathbf e_{(i,c)}\) is the unit exponent vector at \((i,c)\). For an exponent vector \(\eta\), its weighted exponent at a cell \((b,c)\) is
\[
\operatorname{wt}_{l,j}(\eta)(b,c)=\sum_{u}\eta(u)\,\varphi_{l,j}(u)(b,c),
\]
with the sum over the finite support of \(\eta\). When \(l\ne j\), the only cells contributing to \(\operatorname{wt}_{l,j}(\eta)(b,l)\) are \((b,l)\) and \((b,j)\), so
\[
\operatorname{wt}_{l,j}(\eta)(b,l)=\eta(b,l)+\eta(b,j).
\]
A polynomial \(G\) is weighted homogeneous of weight \(\omega\) for the pair weight \(\varphi_{l,j}\) if every monomial \(X^\eta\) occurring in \(G\) with nonzero coefficient satisfies \(\operatorname{wt}_{l,j}(\eta)=\omega\). The column-lexicographic monomial order \(\prec_{\mathrm{col}}\) is the monomial order on row-column exponent vectors obtained by transporting the lexicographic order on exponent vectors indexed by a fixed column-major enumeration of the row-column set. For a nonzero polynomial \(G\), its leading exponent \(\operatorname{lead}(G)\) is the greatest exponent vector in its support with respect to \(\prec_{\mathrm{col}}\).

Let \(t\) be an extra variable. For columns \(l,j\), let \(\Phi_{l,j}\) be the \(B\)-algebra homomorphism from polynomials in the variables \(X_{(i,c)}\) to polynomials in the same variables together with \(t\), defined on variables by
\[
\Phi_{l,j}(X_{(i,c)})=
\begin{cases}
X_{(i,j)}+tX_{(i,l)}, & c=j,\\
X_{(i,c)}, & c\ne j.
\end{cases}
\]
We write \(\deg_t\) for the degree in \(t\), with the convention that the zero polynomial has \(t\)-degree \(0\).

For a natural number \(s\), columns \(l,j\), and an exponent vector \(\mu\), the interlacing condition \(\operatorname{InterlacedAt}(s,l,j,\mu)\) means that for every row \(a\),
\[
\sum_{b\le a}\mu(b,j)\le s+\sum_{b<a}\mu(b,l),
\]
where the sums are over rows \(b\) satisfying the displayed inequalities.

The four peeling hypotheses are formulated in terms of an auxiliary family of polynomials
\[
\mathrm{peel}_{l,j,i_0,k}(G)
=
\sum_{\substack{\eta\in\operatorname{supp}(G)\\ \eta(i_0,l)=k}}
c_\eta\, X^{\eta^{(i_0,l),(i_0,j)}},
\]
where \(i_0\) is a row, \(k\ge0\), \(G=\sum_{\eta} c_\eta X^\eta\) is a polynomial, and \(\eta^{(i_0,l),(i_0,j)}\) is the exponent vector obtained from \(\eta\) by setting the entries at \((i_0,l)\) and \((i_0,j)\) to \(0\). For a weight vector \(\omega\), let \(\omega^{(i_0,l)}\) denote the weight obtained from \(\omega\) by replacing its value at \((i_0,l)\) by \(0\). The hypotheses are as follows.

(PD) Decomposition. For every commutative ring \(B\), distinct columns \(l\ne j\), row \(i_0\), weight \(\omega\), and polynomial \(G\) weighted homogeneous of weight \(\omega\),
\[
G=\sum_{k=0}^{\omega(i_0,l)}
X_{(i_0,l)}^k X_{(i_0,j)}^{\omega(i_0,l)-k}\,
\mathrm{peel}_{l,j,i_0,k}(G).
\]

(PH) Homogeneity of peeling components. For every commutative ring \(B\), distinct columns \(l\ne j\), row \(i_0\), weight \(\omega\), integer \(k\ge0\), and polynomial \(G\) weighted homogeneous of weight \(\omega\), the polynomial \(\mathrm{peel}_{l,j,i_0,k}(G)\) is weighted homogeneous of weight \(\omega^{(i_0,l)}\), and every monomial in its support has zero exponent at both \((i_0,l)\) and \((i_0,j)\).

(PL) Leading-term formula. Let \(B\) be an integral domain and let \(l<j\). Let \(G\) be weighted homogeneous of weight \(\omega\). Assume that \(\omega(b,l)=0\) for every row \(b<i_0\), that \(\mathrm{peel}_{l,j,i_0,K}(G)\ne0\), and that \(\mathrm{peel}_{l,j,i_0,k}(G)=0\) for every \(k>K\). Then
\[
\operatorname{lead}(G)
=
\mathbf e_{(i_0,l)}K+\mathbf e_{(i_0,j)}(\omega(i_0,l)-K)
+\operatorname{lead}\bigl(\mathrm{peel}_{l,j,i_0,K}(G)\bigr),
\]
with natural subtraction in the second summand.

(PDB) Degree bound. Let \(B\) be an integral domain and let \(l\ne j\). Let \(W_0,W_1,\dots\) be polynomials such that every monomial in the support of every \(W_k\) has zero exponent at \((i_0,l)\) and at \((i_0,j)\). Assume \(W_K\ne0\) and
\[
\deg_t\Phi_{l,j}\!\left(
\sum_{k=0}^{K}X_{(i_0,l)}^k X_{(i_0,j)}^{e+(K-k)}W_k
\right)\le s.
\]
Then \(e\le s\) and
\[
\deg_t\Phi_{l,j}(W_K)\le s-e+K.
\]

The target two-column property (TC) is the following statement. Let \(B\) be an integral domain and let \(l<j\). Let \(a_0\) and \(s\) be natural numbers, let \(\omega\) be a weight, and let \(G\ne0\) be weighted homogeneous of weight \(\omega\). Assume that \(\omega(b,l)=0\) for every row \(b\) with \(b<a_0\), and that \(\deg_t\Phi_{l,j}(G)\le s\). Then
\[
\operatorname{InterlacedAt}\bigl(s,l,j,\operatorname{lead}(G)\bigr).
\]

<!-- lean: Formalism.GradedWeylDivisibility.lctwo_le_weight -->
**Lemma 1.** Let \(l\ne j\) be columns, let \(\eta\) be an exponent vector on row-column pairs, and let \(b\) be a row. Then
\[
\eta(b,l)\le \operatorname{wt}_{l,j}(\eta)(b,l)
\quad\text{and}\quad
\eta(b,j)\le \operatorname{wt}_{l,j}(\eta)(b,l).
\]

*Proof.* For the target cell \((b,l)\), the only cells whose pair weight contributes are \((b,l)\) and \((b,j)\); the distinctness \(l\ne j\) separates these two contributions. Hence
\[
\operatorname{wt}_{l,j}(\eta)(b,l)=\eta(b,l)+\eta(b,j).
\]
Both summands are nonnegative natural numbers, so each is at most their sum. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lctwo_le_of_mem -->
**Lemma 2.** Let \(B\) be a commutative ring, let \(l\ne j\) be columns, let \(p\) be a polynomial weighted homogeneous of weight \(\omega\), and let \(\mu\) be an exponent vector in the support of \(p\). Then for every row \(b\),
\[
\mu(b,l)\le \omega(b,l)
\quad\text{and}\quad
\mu(b,j)\le \omega(b,l).
\]

*Proof.* Since \(\mu\) lies in the support of the weighted-homogeneous polynomial \(p\), its weighted exponent equals the weight \(\omega\). Thus
\[
\operatorname{wt}_{l,j}(\mu)=\omega.
\]
Applying Lemma 1 to \(\mu\) and \(b\) gives
\[
\mu(b,l)\le \operatorname{wt}_{l,j}(\mu)(b,l)=\omega(b,l)
\]
and
\[
\mu(b,j)\le \operatorname{wt}_{l,j}(\mu)(b,l)=\omega(b,l).
\]
\(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lctwo_sum_ite -->
**Lemma 3.** Let \(u\) be a row, let \(c\) be a natural number, let \(F\) be a function from rows to natural numbers, and let \(P\) be a predicate on rows. Then
\[
\sum_{\substack{b\\P(b)}}\bigl((u=b?c:0)+F(b)\bigr)
=
(u\text{ satisfies }P?c:0)
+
\sum_{\substack{b\\P(b)}}F(b),
\]
where \((u=b?c:0)\) denotes \(c\) when \(u=b\) and \(0\) otherwise.

*Proof.* Split the sum into the sum of the first summands and the sum of the \(F(b)\). In the first sum, only the term with \(b=u\) can contribute, and it contributes exactly when \(P(u)\) holds. Hence that sum is \((P(u)?c:0)\). The second sum is \(\sum_{P(b)}F(b)\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lctwo_main -->
**Theorem 4.** Assume the four peeling properties (PD), (PH), (PL), and (PDB). Let \(B\) be an integral domain, let \(\rho,\nu\) be natural numbers, let \(l<j\) be columns, and let \(q,a_0,s\) be natural numbers. Let \(\omega\) be a weight and let \(g\ne0\) be weighted homogeneous of weight \(\omega\). Assume
\[
q=\rho\dot-a_0,
\]
where \(\dot-\) denotes truncated subtraction, that \(\omega(b,l)=0\) for every row \(b\) with \(b<a_0\), and that
\[
\deg_t\Phi_{l,j}(g)\le s.
\]
Then
\[
\operatorname{InterlacedAt}\bigl(s,l,j,\operatorname{lead}(g)\bigr).
\]

*Proof.* We induct on \(q=\rho\dot-a_0\). Let \(M=\operatorname{lead}(g)\).

For the base case \(q=0\), we have \(a_0\ge\rho\). Fix a row \(a\). For every row \(b\le a\), we have \(b<\rho\le a_0\), so the hypothesis gives \(\omega(b,l)=0\). Since \(g\ne0\), the leading exponent \(M\) lies in the support of \(g\). Lemma 2 applied to \(M\) gives
\[
M(b,j)\le \omega(b,l)=0.
\]
Thus every summand in \(\sum_{b\le a}M(b,j)\) is zero, so the left side is \(0\), and the desired inequality holds because \(s\) and the other sum are nonnegative.

For the induction step, assume the statement for \(q\) and suppose \(q+1=\rho\dot-a_0\). Then \(a_0<\rho\), so choose the row \(i_0\) with value \(a_0\). Write \(\omega_l=\omega(i_0,l)\). First, for every row \(b<a_0\), Lemma 2 applied to \(M\) gives \(M(b,j)\le \omega(b,l)=0\), hence \(M(b,j)=0\).

Use the decomposition property (PD) with the row \(i_0\):
\[
g=\sum_{k=0}^{\omega_l}
X_{(i_0,l)}^k X_{(i_0,j)}^{\omega_l-k}
\mathrm{peel}_{l,j,i_0,k}(g).
\]
Write \(L_k=\mathrm{peel}_{l,j,i_0,k}(g)\). Whenever \(k>\omega_l\), Lemma 2 gives \(\eta(i_0,l)\le \omega(i_0,l)=\omega_l<k\) for every \(\eta\in\operatorname{supp}(g)\), so the filtered sum defining \(\mathrm{peel}_{l,j,i_0,k}(g)\) is empty and \(L_k=0\). Since \(g\ne0\), at least one \(L_k\) with \(0\le k\le\omega_l\) is nonzero. Let \(K\) be the largest such index. Then \(L_K\ne0\), \(L_k=0\) for every \(k>K\), and \(K\le\omega_l\). The decomposition can therefore be rewritten as
\[
g=\sum_{k=0}^{K}
X_{(i_0,l)}^k X_{(i_0,j)}^{\omega_l-K+(K-k)}L_k.
\]

Apply the degree-bound property (PDB) to the sequence \(L_0,\dots,L_K\) with \(e=\omega_l-K\). The support condition in (PDB) holds by (PH), and \(L_K\ne0\). The polynomial inside the \(t\)-degree bound is exactly \(g\), so the assumed bound \(\deg_t\Phi_{l,j}(g)\le s\) applies. Hence
\[
\omega_l-K\le s
\]
and
\[
\deg_t\Phi_{l,j}(L_K)\le s-(\omega_l-K)+K.
\]
Put \(s'=s-(\omega_l-K)+K\).

Next apply the leading-term property (PL) to \(g\) and \(K\). The zero-weight condition for rows below \(i_0\) holds because \(i_0\) has value \(a_0\) and \(\omega(b,l)=0\) for \(b<a_0\). Also \(L_K\ne0\) and \(L_k=0\) for \(k>K\). Thus
\[
M=\mathbf e_{(i_0,l)}K+\mathbf e_{(i_0,j)}(\omega_l-K)+L,
\]
where \(L=\operatorname{lead}(L_K)\).

By (PH), \(L_K\) is weighted homogeneous of weight \(\omega^{(i_0,l)}\), and every monomial in its support has zero exponent at both \((i_0,l)\) and \((i_0,j)\). Also \(L_K\ne0\). For any row \(b\) with \(b<a_0+1\), the erased weight satisfies \(\omega^{(i_0,l)}(b,l)=0\): if \(b=i_0\), this is by erasure; if \(b\ne i_0\), then \(b<a_0\), so \(\omega(b,l)=0\) by hypothesis and erasure leaves that value unchanged. The \(t\)-degree bound for \(L_K\) is exactly \(s'\). Therefore the induction hypothesis applies to \(L_K\), the threshold \(a_0+1\), the weight \(\omega^{(i_0,l)}\), and the bound \(s'\), because \(\rho\dot-(a_0+1)=q\). It gives, for every row \(a\),
\[
\sum_{b\le a}L(b,j)\le s'+\sum_{b<a}L(b,l).
\]

Now fix a row \(a\). From the leading-term formula,
\[
M(b,j)=L(b,j)+
\begin{cases}
\omega_l-K,& b=i_0,\\
0,& b\ne i_0,
\end{cases}
\]
and
\[
M(b,l)=L(b,l)+
\begin{cases}
K,& b=i_0,\\
0,& b\ne i_0.
\end{cases}
\]
Using Lemma 3 to split the sums at \(i_0\),
\[
\sum_{b\le a}M(b,j)
=
\sum_{b\le a}L(b,j)
+
\begin{cases}
\omega_l-K,& i_0\le a,\\
0,& i_0\nleq a,
\end{cases}
\]
and
\[
\sum_{b<a}M(b,l)
=
\sum_{b<a}L(b,l)
+
\begin{cases}
K,& i_0<a,\\
0,& i_0\ge a.
\end{cases}
\]

If \(a<a_0\), then every \(b\le a\) satisfies \(b<a_0\), so \(M(b,j)=0\). Thus the left sum is zero and the inequality is trivial.

Assume \(a\ge a_0\). Then \(i_0\le a\). If \(a=i_0\), then every \(b\le a\) satisfies \(b<a_0+1\). By Lemma 2 applied to \(L_K\) with weight \(\omega^{(i_0,l)}\), we have \(L(b,j)\le \omega^{(i_0,l)}(b,l)=0\), so \(\sum_{b\le a}L(b,j)=0\). Hence the left sum is \(\omega_l-K\). The first conclusion of (PDB) gives \(\omega_l-K\le s\), while the right side is \(s\) plus the nonnegative sum \(\sum_{b<a}L(b,l)\). Thus the inequality holds.

If \(a>i_0\), then \(i_0<a\). The left sum is
\[
(\omega_l-K)+\sum_{b\le a}L(b,j),
\]
while the right sum is
\[
s+K+\sum_{b<a}L(b,l).
\]
The induction inequality for \(L_K\) gives
\[
\sum_{b\le a}L(b,j)
\le
s-(\omega_l-K)+K+\sum_{b<a}L(b,l).
\]
Adding \(\omega_l-K\) and using \(\omega_l-K\le s\) yields the desired inequality. This completes the induction. The integral-domain hypothesis is used precisely to apply the leading-term and degree-bound peeling properties (PL) and (PDB), which are stated for integral domains. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.twoColumn_of -->
**Theorem 5.** Assume the four peeling properties (PD), (PH), (PL), and (PDB). Then the two-column property (TC) holds.

*Proof.* Let \(B\) be an integral domain, let \(l<j\), let \(a_0,s\) be natural numbers, let \(\omega\) be a weight, and let \(g\ne0\) be weighted homogeneous of weight \(\omega\). Assume \(\omega(b,l)=0\) for every row \(b<a_0\) and \(\deg_t\Phi_{l,j}(g)\le s\). Apply Theorem 4 with \(q=\rho\dot-a_0\), the same threshold \(a_0\), the same bound \(s\), the same weight \(\omega\), and the same polynomial \(g\). The required identity \(q=\rho\dot-a_0\) is automatic. Theorem 4 gives \(\operatorname{InterlacedAt}(s,l,j,\operatorname{lead}(g))\), which is exactly the conclusion of (TC). \(\square\)
