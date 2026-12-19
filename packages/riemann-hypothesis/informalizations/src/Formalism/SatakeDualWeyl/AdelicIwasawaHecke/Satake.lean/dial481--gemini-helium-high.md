---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Satake.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the Satake eigenvalue formula for the elementary Hecke operators \(T_{v,\varpi,j}\) acting on unramified spherical functions on \(\operatorname{GL}_n(F_v)\), conditional on two imported proposition-valued hypotheses: the existence and uniqueness up to scaling of normalized spherical functions (`SphericalExists`), and the \(q\)-binomial formula for the number of left \(\operatorname{GL}_n(\mathcal{O}_v)\)-cosets contained in the double coset \(\operatorname{GL}_n(\mathcal{O}_v)\operatorname{diag}(\varpi,\dots,\varpi,1,\dots,1)\operatorname{GL}_n(\mathcal{O}_v)\) (`TjCosets`). The argument constructs an explicit family of upper triangular coset representatives indexed by \(j\)-element subsets \(S\subseteq\{0,\dots,n-1\}\) together with residue-ring entries at the inversion pairs of \(S\), shows by counting that these representatives exhaust all left cosets in the double coset, evaluates the action of \(T_{v,\varpi,j}\) at the identity as a sum of twisted unramified characters matching \(q_v^{j(n-j)/2} e_j(\alpha)\), and verifies that the Hecke action preserves sphericality so that uniqueness extends the eigenvalue identity from the identity matrix to the entire group.

Note that the final theorem takes `SphericalExists` and `TjCosets` (and three earlier results take `TjCosets`) as explicit hypotheses; these propositions are not proved in this module.

## Notation and Imported Background

Throughout this exposition, fix a number field \(F\) with ring of integers \(\mathcal{O}_F\), a finite place \(v\) (a nonzero prime ideal \(\mathfrak{p}_v\) of \(\mathcal{O}_F\)), and an integer \(n\ge 0\). Let \([n]=\{0,1,\dots,n-1\}\) be the standard \(n\)-element linearly ordered index set.

- **Local field, valuation, and residue cardinality.** Let \(F_v\) be the \(v\)-adic completion of \(F\), equipped with its multiplicative valuation \(|\cdot|_v:F_v\to\mathbb{Z}^{\mathrm{m}0}=\{0\}\cup\{\gamma^d:d\in\mathbb{Z}\}\), where \(\gamma\) is the formal multiplicative generator corresponding to \(1\in\mathbb{Z}\) (so \(\gamma^{-1}<1<\gamma\)). Define the additive valuation \(\operatorname{ord}_v:F_v\to\mathbb{Z}\) by setting \(\operatorname{ord}_v(x)=0\) if \(|x|_v=0\) and \(\operatorname{ord}_v(x)=-d\) if \(|x|_v=\gamma^d\). Let
  \[\mathcal{O}_v=\{x\in F_v:|x|_v\le 1\}\]
  be the valuation subring of \(F_v\), with inclusion \(\operatorname{inc}_v:\mathcal{O}_v\hookrightarrow F_v\). Let \(q_v=|\mathcal{O}_F/\mathfrak{p}_v|\in\mathbb{N}\) be the absolute norm of \(\mathfrak{p}_v\). An element \(\varpi\in F_v\) is a *uniformizer* if \(|\varpi|_v=\gamma^{-1}\).

- **General linear groups and integral subgroup.** Write \(M_n(F_v)\) for the ring of \(n\times n\) matrices over \(F_v\) and \(G_v=\operatorname{GL}_n(F_v)\) for its group of units, with identity \(1\) (or \(I_n\) when emphasizing matrix form). Let \(\operatorname{bc}(\operatorname{inc}_v):\operatorname{GL}_n(\mathcal{O}_v)\to G_v\) be the group homomorphism induced entrywise by \(\operatorname{inc}_v\), and let
  \[K_v=\operatorname{im}\bigl(\operatorname{bc}(\operatorname{inc}_v)\bigr)\le G_v\]
  be the subgroup of integral invertible matrices. Write \(G_v/K_v\) for the set of left cosets \(\{gK_v:g\in G_v\}\). For any coset \(\xi\in G_v/K_v\), denote by \(\xi^{\mathrm{out}}\in G_v\) its fixed chosen representative. For a commutative ring \(R\), a subgroup \(H\le G_v\), a function \(f:G_v\to R\), and a function \(\varphi:G_v\to W\) into an \(R\)-module \(W\), the Hecke action is defined by
  \[\operatorname{hAct}_H(f,\varphi)(g)=\sideset{}{'}\sum_{\xi\in G_v/H} f(\xi^{\mathrm{out}})\cdot\varphi(g\,\xi^{\mathrm{out}}),\]
  where \(\sum'\) denotes the finite-support sum: it equals the ordinary sum over the support of the summand when that support is finite, and \(0\) otherwise.

- **Diagonal matrices, elementary Hecke functions, and spherical functions.** For \(\varpi\in F_v\) and \(j\in\mathbb{N}\), define the diagonal matrix \(D_n(\varpi,j)\in M_n(F_v)\) with \((t,t)\)-entry \(\varpi\) if \(t<j\) and \(1\) if \(t\ge j\). (If \(j\ge n\), every diagonal entry is \(\varpi\); if \(n=0\), this is the unique \(0\times 0\) matrix.) For a commutative ring \(R\), the imported indicator function \(T_{v,\varpi,j}^{(R)}:G_v\to R\) assigns \(1_R\) to every \(g\in G_v\) that can be written in \(M_n(F_v)\) as \(a_1 D_n(\varpi,j) a_2\) with \(a_1,a_2\in K_v\), and \(0_R\) to all other \(g\in G_v\). (Note that \(\varpi\) is not required to be nonzero in this definition; when \(n>0\), \(\varpi=0\), and \(j>0\), no invertible matrix has this form.)

  An element \(b\in G_v\) is *upper triangular* if \(b_{t,u}=0\) for all \(t,u\in[n]\) with \(u<t\). For a tuple of complex parameters \(\alpha:[n]\to\mathbb{C}\) and \(b\in G_v\), define
  \[\chi_\Delta(\alpha;b)=\prod_{t\in[n]} \alpha_t^{\operatorname{ord}_v(b_{t,t})}\cdot q_v^{-\operatorname{ord}_v(b_{t,t})\cdot\frac{n-1-2t}{2}}.\]
  Here integer powers of \(\alpha_t\) follow the convention \(0^0=1\), and complex powers of the positive integer \(q_v\) are given by \(q_v^w=\exp(w\log q_v)\) using the real natural logarithm. (Note that \(q_v\ge 2\), as recalled below, so \(q_v\neq 0\) in \(\mathbb{C}\).) A function \(\varphi:G_v\to\mathbb{C}\) is *spherical* for \(\alpha\) if for all \(b,g,\kappa\in G_v\) with \(b\) upper triangular and \(\kappa\in K_v\),
  \[\varphi(bg\kappa)=\chi_\Delta(\alpha;b)\,\varphi(g).\]
  For \(j\in\mathbb{N}\), write
  \[e_j(\alpha)=\sum_{\substack{S\subseteq[n]\\|S|=j}}\prod_{t\in S}\alpha_t\]
  for the \(j\)-th elementary symmetric polynomial in \(\alpha_0,\dots,\alpha_{n-1}\), with the conventions \(e_0(\alpha)=1\) and \(e_j(\alpha)=0\) for \(j>n\).

- **Imported propositions.** The module references three proposition-valued statements defined in the imported specification (none proved unconditionally in this module; all universally quantified over all number fields \(F\), finite places \(v\), and dimensions \(n\in\mathbb{N}\)):
  - **Spherical existence and uniqueness (`SphericalExists`):** For every \(F,v,n\) and every \(\alpha:[n]\to\mathbb{C}\) with \(\alpha_t\neq 0\) for all \(t\in[n]\), there exists \(\varphi_0:G_v\to\mathbb{C}\) that is spherical for \(\alpha\), satisfies \(\varphi_0(1)=1\), and satisfies \(\varphi(g)=\varphi(1)\varphi_0(g)\) for all \(g\in G_v\) and every function \(\varphi:G_v\to\mathbb{C}\) spherical for \(\alpha\).
  - **Hecke coset count (`TjCosets`):** For every \(F,v,n\), every uniformizer \(\varpi\in\mathcal{O}_v\), and every \(j\le n\),
    \[\operatorname{card}\!\bigl\{\xi\in G_v/K_v:T_{v,\varpi,j}^{(\mathbb{Z})}(\xi^{\mathrm{out}})\neq 0\bigr\}\cdot\prod_{r=0}^{j-1}\bigl(q_v^{r+1}-1\bigr)=\prod_{r=0}^{j-1}\bigl(q_v^{n-r}-1\bigr)\]
    in \(\mathbb{Z}\), where \(\operatorname{card}\) denotes the natural-number cardinality (returning \(0\) for infinite sets).
  - **Satake eigenvalue statement (`SatakeTj`):** For every \(F,v,n\), every uniformizer \(\varpi\in\mathcal{O}_v\), every \(\alpha:[n]\to\mathbb{C}\) with \(\alpha_t\neq 0\) for all \(t\in[n]\), every \(\varphi:G_v\to\mathbb{C}\) spherical for \(\alpha\), and every \(j\le n\),
    \[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)=q_v^{j(n-j)/2}e_j(\alpha)\cdot\varphi\]
    (pointwise multiplication by the scalar \(q_v^{j(n-j)/2}e_j(\alpha)\)).

- **Imported combinatorial, matrix, valuation, and Hecke-action facts.** We collect the exact imported definitions and theorems used in the proofs below:
  1. *Inversions and \(q\)-binomial identity.* For a finite linearly ordered set \(A\) and a subset \(S\subseteq A\), define
     \[\operatorname{inv}(A,S)=\sum_{t\in S}\bigl|\{u\in A\setminus S:t<u\}\bigr|.\]
     For every \(Q\in\mathbb{Z}\), every finite linearly ordered set \(A\), and every \(j\in\mathbb{N}\),
     \[\left(\sum_{\substack{S\subseteq A\\|S|=j}}Q^{\operatorname{inv}(A,S)}\right)\prod_{r=0}^{j-1}\bigl(Q^{r+1}-1\bigr)=\prod_{r=0}^{j-1}\bigl(Q^{\max(|A|-r,0)}-1\bigr).\]
     (Proved by induction on \(A\) inserting a new maximum element \(z_0\): subsets not containing \(z_0\) gain \(j\) inversions, while subsets containing \(z_0\) keep the same inversion count.) Moreover, for every \(S\subseteq[n]\), the following identity holds in \(\mathbb{Z}\):
     \[2\operatorname{inv}([n],S)=\sum_{t\in S}(n-1-2t)+|S|(n-|S|).\]
     (Proved by induction on \(S\) inserting a new maximum element \(z_0\in[n]\), which adds \(n-1-z_0\) new inversions for \(z_0\) and removes \(|S'|\) old inversions where \(z_0\) had been counted.)

  2. *Inversion pairs, residue ring, and matrix representatives.* For \(S\subseteq[n]\), define
     \[\mathcal{P}(S)=\bigl\{(t,u)\in[n]\times[n]:t\in S,\ u\notin S,\ t<u\bigr\}.\]
     Grouping pairs by their first coordinate gives \(|\mathcal{P}(S)|=\operatorname{inv}([n],S)\). For \(\varpi\in\mathcal{O}_v\), define the residue ring \(\mathcal{R}_{v,\varpi}=\mathcal{O}_v/(\varpi)\) and fix a set-theoretic section \(\sigma_{v,\varpi}:\mathcal{R}_{v,\varpi}\to\mathcal{O}_v\) of the quotient homomorphism \(\pi_{v,\varpi}:\mathcal{O}_v\to\mathcal{R}_{v,\varpi}\), so that \(\pi_{v,\varpi}(\sigma_{v,\varpi}(c))=c\) for all \(c\in\mathcal{R}_{v,\varpi}\).

     Given \(S\subseteq[n]\) and a function \(\mu:\mathcal{P}(S)\to\mathcal{O}_v\), let \(N(S,\mu)\in M_n(F_v)\) be the matrix with entry \(\mu(t,u)\) at \((t,u)\in\mathcal{P}(S)\) and \(0\) elsewhere, and for \(\eta\in F_v\) let \(D(\eta,S)\in M_n(F_v)\) be the diagonal matrix with \((t,t)\)-entry \(\eta\) if \(t\in S\) and \(1\) if \(t\notin S\). Since \(N(S,\mu)_{t,u}\neq 0\) implies \(t\in S\) and \(u\notin S\), we have \(N(S,\mu)^2=0\) and \(N(S,\mu)_{t,u}=0\) whenever \(u\le t\). For \(\eta\neq 0\) in \(F_v\), define the unit
     \[B_\eta(S,\mu)=\bigl(I_n+N(S,\mu)\bigr)D(\eta,S)\in G_v,\]
     whose inverse is \(D(\eta^{-1},S)(I_n-N(S,\mu))\). Its entries satisfy:
     - *Lower-triangular vanishing:* \(B_\eta(S,\mu)_{t,u}=0\) whenever \(u<t\).
     - *Diagonal entries:* \(B_\eta(S,\mu)_{t,t}=\eta\) if \(t\in S\) and \(1\) if \(t\notin S\).
     - *Double-coset membership:* there exist \(a_1,a_2\in K_v\) such that \(B_\eta(S,\mu)=a_1 D_n(\eta,|S|)a_2\). (Choose a permutation \(\tau\) of \([n]\) mapping \(S\) onto \(\{t\in[n]:t<|S|\}\); its permutation matrix \(P_\tau\in K_v\) with entries \((P_\tau)_{a,b}=\delta_{\tau(a),b}\) satisfies \(P_\tau D_n(\eta,|S|)P_{\tau^{-1}}=D(\eta,S)\), and \(I_n+N(S,\mu)\in K_v\) because both \(I_n\pm N(S,\mu)\) have entries in \(\mathcal{O}_v\).)
     - *Distinctness of left cosets:* if \(\eta\in\mathcal{O}_v\) satisfies \(\eta\neq 0\) in \(F_v\) and \(\eta^{-1}\notin\mathcal{O}_v\), and if \((S,\rho),(S',\rho')\) with \(\rho:\mathcal{P}(S)\to\mathcal{R}_{v,\eta}\) and \(\rho':\mathcal{P}(S')\to\mathcal{R}_{v,\eta}\) satisfy \(|S|=|S'|=j\) and \(B_\eta(S,\sigma_{v,\eta}\circ\rho)^{-1}B_\eta(S',\sigma_{v,\eta}\circ\rho')\in K_v\), then \((S,\rho)=(S',\rho')\). (Writing \(\mu=\sigma_{v,\eta}\circ\rho\) and \(\mu'=\sigma_{v,\eta}\circ\rho'\), checking diagonal entries forces \(S\subseteq S'\), since \(t\in S\setminus S'\) would yield the integral entry \(\eta^{-1}\in\mathcal{O}_v\); equal cardinalities give \(S=S'\), and then \(N(S,\mu)N(S,\mu')=0\) reduces the \((t,u)\)-entry for \((t,u)\in\mathcal{P}(S)\) to \(\eta^{-1}(\mu'(t,u)-\mu(t,u))\in\mathcal{O}_v\), forcing \(\rho(t,u)=\rho'(t,u)\).)

  3. *Valuation and residue-ring facts.* If \(\varpi\in F_v\) is a uniformizer (\(|\varpi|_v=\gamma^{-1}\)), then:
     - \(\varpi\neq 0\) (since \(|0|_v=0\neq\gamma^{-1}\));
     - \(\varpi^{-1}\notin\mathcal{O}_v\) (since \(|\varpi^{-1}|_v=\gamma>1\));
     - \(\operatorname{ord}_v(\varpi)=1\), and for all \(F,v\) we have \(\operatorname{ord}_v(1)=0\);
     - if also \(\varpi\in\mathcal{O}_v\), then \((\varpi)=\{y_0\in\mathcal{O}_v:|y_0|_v<1\}\) in \(\mathcal{O}_v\), and the composite ring map \(\mathcal{O}_F\to\mathcal{O}_v\to\mathcal{O}_v/(\varpi)\) vanishes on \(\mathfrak{p}_v\) and induces a bijection \(\mathcal{O}_F/\mathfrak{p}_v\xrightarrow{\sim}\mathcal{O}_v/(\varpi)\) (injective because \(\mathcal{O}_F/\mathfrak{p}_v\) is a field and \(1\notin(\varpi)\); surjective because for every \(x\in\mathcal{O}_v\) there exists \(\theta\in\mathcal{O}_F\) with \(|x-\theta|_v<1\), identifying \(\theta\) with its image in \(F_v\), by density of \(F\) in \(F_v\) and approximation of \(v\)-integral elements of \(F\) by \(\mathcal{O}_F\)). Hence \(\operatorname{card}(\mathcal{R}_{v,\varpi})=q_v\);
     - \(q_v\ge 2\) (since \(\mathfrak{p}_v\) is neither the zero ideal nor the unit ideal, so \(q_v\neq 0\) and \(q_v\neq 1\)).

  4. *Reindexing a right-invariant finite-support sum.* For any group \(G\), subgroup \(H\le G\), element \(\ell\in G\), additive commutative monoid \(W_0\), and function \(\Phi:G\to W_0\) satisfying \(\Phi(gh_0)=\Phi(g)\) for all \(g\in G\) and \(h_0\in H\),
     \[\sideset{}{'}\sum_{\xi\in G/H}\Phi(\ell\,\xi^{\mathrm{out}})=\sideset{}{'}\sum_{\xi\in G/H}\Phi(\xi^{\mathrm{out}}).\]
     Indeed, for each \(\xi\in G/H\), both \(\ell\,\xi^{\mathrm{out}}\) and \((\ell\cdot\xi)^{\mathrm{out}}\) lie in the coset \(\ell\cdot\xi\), so \((\ell\cdot\xi)^{\mathrm{out}}=\ell\,\xi^{\mathrm{out}}h_0\) for some \(h_0\in H\); right invariance gives \(\Phi(\ell\,\xi^{\mathrm{out}})=\Phi((\ell\cdot\xi)^{\mathrm{out}})\), and left translation \(\xi\mapsto\ell\cdot\xi\) is a bijection of \(G/H\).

---

## The Double-Coset Set and Coset Cardinality

<!-- lean: Formalism.UG.P.satakeTset -->
**Definition 1 (The Satake double-coset set).** Let \(F\) be a number field, \(v\) a finite place of \(\mathcal{O}_F\), \(n\in\mathbb{N}\), \(\varpi\in F_v\), and \(j\in\mathbb{N}\). Define \(\mathcal{T}_{v,\varpi,j}\subseteq G_v\) by
\[\mathcal{T}_{v,\varpi,j}=\bigl\{g\in G_v:\exists a_1,a_2\in K_v,\ g=a_1 D_n(\varpi,j)a_2\text{ in }M_n(F_v)\bigr\}.\]
(Here \(a_1,a_2,g\) are identified with their underlying matrices in \(M_n(F_v)\).)

<!-- lean: Formalism.UG.P.satake_Tset_right -->
**Lemma 2 (Right \(K_v\)-invariance of \(\mathcal{T}_{v,\varpi,j}\)).** Let \(\varpi\in F_v\), \(j\in\mathbb{N}\), and \(g,\kappa\in G_v\). If \(g\in\mathcal{T}_{v,\varpi,j}\) and \(\kappa\in K_v\), then \(g\kappa\in\mathcal{T}_{v,\varpi,j}\).

*Proof.* Write \(g=a_1 D_n(\varpi,j)a_2\) in \(M_n(F_v)\) with \(a_1,a_2\in K_v\). Since \(K_v\) is a subgroup, \(a_2\kappa\in K_v\). By associativity of matrix multiplication,
\[g\kappa=\bigl(a_1 D_n(\varpi,j)a_2\bigr)\kappa=a_1 D_n(\varpi,j)(a_2\kappa),\]
so \(g\kappa\in\mathcal{T}_{v,\varpi,j}\). \(\square\)

<!-- lean: Formalism.UG.P.satake_Tset_left -->
**Lemma 3 (Left \(K_v\)-invariance of \(\mathcal{T}_{v,\varpi,j}\)).** Let \(\varpi\in F_v\), \(j\in\mathbb{N}\), and \(g,\kappa\in G_v\). If \(g\in\mathcal{T}_{v,\varpi,j}\) and \(\kappa\in K_v\), then \(\kappa g\in\mathcal{T}_{v,\varpi,j}\).

*Proof.* Write \(g=a_1 D_n(\varpi,j)a_2\) in \(M_n(F_v)\) with \(a_1,a_2\in K_v\). Since \(K_v\) is a subgroup, \(\kappa a_1\in K_v\). By associativity of matrix multiplication,
\[\kappa g=\kappa\bigl(a_1 D_n(\varpi,j)a_2\bigr)=(\kappa a_1)D_n(\varpi,j)a_2,\]
so \(\kappa g\in\mathcal{T}_{v,\varpi,j}\). \(\square\)

<!-- lean: Formalism.UG.P.satake_Tj_eq -->
**Lemma 4 (Indicator characterization of \(T_{v,\varpi,j}^{(R)}\)).** Let \(R\) be a commutative ring, \(\varpi\in F_v\), \(j\in\mathbb{N}\), and \(g\in G_v\). Then
\[T_{v,\varpi,j}^{(R)}(g)=\mathbf{1}_{\mathcal{T}_{v,\varpi,j}}^{(R)}(g),\]
where \(\mathbf{1}_{\mathcal{T}_{v,\varpi,j}}^{(R)}:G_v\to R\) is the indicator function taking value \(1_R\) on \(\mathcal{T}_{v,\varpi,j}\) and \(0_R\) outside.

*Proof.* This holds directly by unfolding the definitions of \(T_{v,\varpi,j}^{(R)}\) and \(\mathcal{T}_{v,\varpi,j}\), which are identical. \(\square\)

<!-- lean: Formalism.UG.P.satake_Tj_ne_zero_iff -->
**Lemma 5 (Support characterization of \(T_{v,\varpi,j}^{(R)}\)).** Let \(R\) be a nontrivial commutative ring, \(\varpi\in F_v\), \(j\in\mathbb{N}\), and \(g\in G_v\). Then
\[T_{v,\varpi,j}^{(R)}(g)\neq 0_R \iff g\in\mathcal{T}_{v,\varpi,j}.\]

*Proof.* By Lemma 4, \(T_{v,\varpi,j}^{(R)}(g)=\mathbf{1}_{\mathcal{T}_{v,\varpi,j}}^{(R)}(g)\). If \(g\in\mathcal{T}_{v,\varpi,j}\), this value is \(1_R\), which is nonzero because \(R\) is nontrivial. If \(g\notin\mathcal{T}_{v,\varpi,j}\), this value is \(0_R\), which equals \(0_R\). \(\square\)

<!-- lean: Formalism.UG.P.satake_prodD_ne -->
**Lemma 6 (Nonvanishing of the \(q\)-factorial denominator).** Let \(Q\in\mathbb{Z}\) satisfy \(Q\ge 2\), and let \(j\in\mathbb{N}\). Then
\[\prod_{r=0}^{j-1}\bigl(Q^{r+1}-1\bigr)\neq 0.\]

*Proof.* A finite product in \(\mathbb{Z}\) is nonzero if every factor is nonzero. For every \(r\in\{0,\dots,j-1\}\), we have \(Q\ge 2>1\) and \(r+1\ge 1\), so \(Q^{r+1}>1\), and therefore \(Q^{r+1}-1\neq 0\). (If \(j=0\), the empty product is \(1\neq 0\).) \(\square\)

<!-- lean: Formalism.UG.P.prod_pow_sub_one_ne_zero -->
**Lemma 7 (Nonvanishing of the falling \(q\)-factorial numerator).** Let \(Q\in\mathbb{Z}\) satisfy \(Q\ge 2\), and let \(j,m\in\mathbb{N}\) satisfy \(j\le m\). Then
\[\prod_{r=0}^{j-1}\bigl(Q^{m-r}-1\bigr)\neq 0.\]

*Proof.* For every \(r\in\{0,\dots,j-1\}\), since \(r<j\le m\), we have \(m-r\ge 1\). Because \(Q\ge 2>1\), it follows that \(Q^{m-r}>1\), so \(Q^{m-r}-1\neq 0\). Hence the product of these factors is nonzero (and equals \(1\neq 0\) when \(j=0\)). \(\square\)

<!-- lean: Formalism.UG.P.satake_cosets_card -->
**Theorem 8 (Finiteness and cardinality of left cosets in \(\mathcal{T}_{v,\varpi,j}\)).** Assume `TjCosets`. Let \(F\) be a number field, \(v\) a finite place of \(\mathcal{O}_F\), \(n\in\mathbb{N}\), \(\varpi\in\mathcal{O}_v\) a uniformizer, and \(j\in\mathbb{N}\) with \(j\le n\). Set
\[\mathcal{C}_{v,\varpi,j}=\bigl\{\xi\in G_v/K_v:\xi^{\mathrm{out}}\in\mathcal{T}_{v,\varpi,j}\bigr\}.\]
Then \(\mathcal{C}_{v,\varpi,j}\) is finite, and its cardinality satisfies
\[\bigl|\mathcal{C}_{v,\varpi,j}\bigr|=\sum_{\substack{S\subseteq[n]\\|S|=j}} q_v^{\operatorname{inv}([n],S)}.\]

*Proof.* We have \(q_v\ge 2\) as an integer. Since \(\mathbb{Z}\) is a nontrivial commutative ring, Lemma 5 identifies the set \(\{\xi\in G_v/K_v:T_{v,\varpi,j}^{(\mathbb{Z})}(\xi^{\mathrm{out}})\neq 0\}\) with \(\mathcal{C}_{v,\varpi,j}\). Thus the hypothesis `TjCosets` gives, in \(\mathbb{Z}\),
\[\operatorname{card}(\mathcal{C}_{v,\varpi,j})\cdot\prod_{r=0}^{j-1}\bigl(q_v^{r+1}-1\bigr)=\prod_{r=0}^{j-1}\bigl(q_v^{n-r}-1\bigr).\]
On the other hand, applying the imported \(q\)-binomial identity to \(Q=q_v\) and \(A=[n]\) (which has cardinality \(n\)) and substituting the preceding equation yields
\[\left(\sum_{\substack{S\subseteq[n]\\|S|=j}}q_v^{\operatorname{inv}([n],S)}\right)\prod_{r=0}^{j-1}\bigl(q_v^{r+1}-1\bigr)=\operatorname{card}(\mathcal{C}_{v,\varpi,j})\cdot\prod_{r=0}^{j-1}\bigl(q_v^{r+1}-1\bigr).\]
By Lemma 6 (with \(Q=q_v\ge 2\)), the common factor \(\prod_{r=0}^{j-1}(q_v^{r+1}-1)\) is nonzero in \(\mathbb{Z}\); canceling it gives
\[\operatorname{card}(\mathcal{C}_{v,\varpi,j})=\sum_{\substack{S\subseteq[n]\\|S|=j}}q_v^{\operatorname{inv}([n],S)}\]
in \(\mathbb{Z}\). Moreover, \(\operatorname{card}(\mathcal{C}_{v,\varpi,j})\neq 0\), for otherwise the left-hand side of the `TjCosets` identity would vanish, contradicting Lemma 7 (with \(Q=q_v\ge 2\) and \(j\le n\)). Because \(\operatorname{card}\) vanishes on infinite sets, \(\operatorname{card}(\mathcal{C}_{v,\varpi,j})\neq 0\) implies that \(\mathcal{C}_{v,\varpi,j}\) is finite, and its cardinality \(|\mathcal{C}_{v,\varpi,j}|\) coincides with \(\operatorname{card}(\mathcal{C}_{v,\varpi,j})\). Casting the equality in \(\mathbb{Z}\) back to \(\mathbb{N}\) completes the proof. \(\square\)

---

## Exponent Identities

<!-- lean: Formalism.UG.P.satake_cpow_prod -->
**Lemma 9 (Product of complex powers with a common nonzero base).** Let \(E\) be a set, let \(w\in\mathbb{C}\) with \(w\neq 0\), let \(\mathcal{E}\subseteq E\) be a finite set, and let \(h:E\to\mathbb{C}\) be a function. Then
\[\prod_{p\in\mathcal{E}} w^{h(p)}=w^{\sum_{p\in\mathcal{E}} h(p)}.\]

*Proof.* We induct on the finite set \(\mathcal{E}\). If \(\mathcal{E}=\emptyset\), both sides equal \(1\) (since \(w^0=1\)). If \(\mathcal{E}=\mathcal{E}'\cup\{p_0\}\) with \(p_0\notin\mathcal{E}'\), then by the inductive hypothesis and the additive law \(w^{w_1}w^{w_2}=w^{w_1+w_2}\) for \(w\neq 0\),
\[\prod_{p\in\mathcal{E}'\cup\{p_0\}} w^{h(p)}=w^{h(p_0)}\prod_{p\in\mathcal{E}'} w^{h(p)}=w^{h(p_0)}\cdot w^{\sum_{p\in\mathcal{E}'} h(p)}=w^{h(p_0)+\sum_{p\in\mathcal{E}'} h(p)}=w^{\sum_{p\in\mathcal{E}'\cup\{p_0\}} h(p)}. \quad\square\]

<!-- lean: Formalism.UG.P.satake_exponent -->
**Lemma 10 (Satake exponent identity).** Let \(F\) be a number field, \(v\) a finite place of \(\mathcal{O}_F\), \(n\in\mathbb{N}\), \(\alpha:[n]\to\mathbb{C}\), and \(S\subseteq[n]\). Then
\[q_v^{\operatorname{inv}([n],S)}\prod_{t\in S}\left(\alpha_t\cdot q_v^{-\frac{n-1-2t}{2}}\right)=q_v^{\frac{|S|(n-|S|)}{2}}\prod_{t\in S}\alpha_t\]
in \(\mathbb{C}\) (where \(q_v\) and \(n,|S|,t,\operatorname{inv}([n],S)\) are viewed in \(\mathbb{C}\)).

*Proof.* Since \(q_v\ge 2\), we have \(q_v\neq 0\) in \(\mathbb{C}\). Splitting the product on the left, applying Lemma 9 with base \(w=q_v\), writing the natural-number power \(q_v^{\operatorname{inv}([n],S)}\) as a complex power, and combining the two powers of \(q_v\) gives
\[q_v^{\operatorname{inv}([n],S)}\prod_{t\in S}\left(\alpha_t\cdot q_v^{-\frac{n-1-2t}{2}}\right)=q_v^{\operatorname{inv}([n],S)-\frac{1}{2}\sum_{t\in S}(n-1-2t)}\prod_{t\in S}\alpha_t.\]
(No hypothesis \(\alpha_t\neq 0\) is needed, because the factors \(\alpha_t\) are merely rearranged by commutativity and associativity.) By the imported identity
\[2\operatorname{inv}([n],S)=\sum_{t\in S}(n-1-2t)+|S|(n-|S|)\]
cast from \(\mathbb{Z}\) to \(\mathbb{C}\), dividing by \(2\) gives
\[\operatorname{inv}([n],S)-\frac{1}{2}\sum_{t\in S}(n-1-2t)=\frac{|S|(n-|S|)}{2}.\]
Substituting this exponent yields the stated formula. \(\square\)

---

## Explicit Coset Representatives

In this section, fix \(F,v,n\) and \(\varpi\in\mathcal{O}_v\). Definition 11 requires only \(\varpi\in\mathcal{O}_v\) (\(\varpi\) need not be a uniformizer there); the remaining results in this section additionally assume that \(\varpi\) is a uniformizer (so \(\varpi\neq 0\) and \(\varpi^{-1}\notin\mathcal{O}_v\)).

<!-- lean: Formalism.UG.P.SatakeIdx -->
**Definition 11 (Index type for coset representatives).** For each \(j\in\mathbb{N}\), define the dependent sum type
\[\mathcal{I}_{v,\varpi,j}=\coprod_{\substack{S\subseteq[n]\\|S|=j}}\bigl(\mathcal{P}(S)\to\mathcal{R}_{v,\varpi}\bigr),\]
whose elements are pairs \(\iota=(S,\rho)\) consisting of a \(j\)-element subset \(S\subseteq[n]\) and a map \(\rho:\mathcal{P}(S)\to\mathcal{R}_{v,\varpi}\). (For \(j>n\), this type is empty.)

<!-- lean: Formalism.UG.P.satakeB -->
**Definition 12 (Explicit coset representatives).** For each \(j\in\mathbb{N}\) and each \(\iota=(S,\rho)\in\mathcal{I}_{v,\varpi,j}\), define
\[\beta_{v,\varpi,j}(\iota)=B_\varpi\bigl(S,\sigma_{v,\varpi}\circ\rho\bigr)=\bigl(I_n+N(S,\sigma_{v,\varpi}\circ\rho)\bigr)D(\varpi,S)\in G_v,\]
using \(\varpi\neq 0\) (since \(\varpi\) is a uniformizer).

<!-- lean: Formalism.UG.P.satakeB_mem -->
**Lemma 13 (Double-coset membership of representatives).** For every \(j\in\mathbb{N}\) and \(\iota=(S,\rho)\in\mathcal{I}_{v,\varpi,j}\), we have \(\beta_{v,\varpi,j}(\iota)\in\mathcal{T}_{v,\varpi,j}\).

*Proof.* By the imported double-coset membership property of \(B_\varpi(S,\sigma_{v,\varpi}\circ\rho)\), there exist \(a_1,a_2\in K_v\) such that \(\beta_{v,\varpi,j}(\iota)=a_1 D_n(\varpi,|S|)a_2\) in \(M_n(F_v)\). Since \(\iota\in\mathcal{I}_{v,\varpi,j}\), we have \(|S|=j\), so \(\beta_{v,\varpi,j}(\iota)=a_1 D_n(\varpi,j)a_2\in\mathcal{T}_{v,\varpi,j}\). \(\square\)

<!-- lean: Formalism.UG.P.satakeB_upper -->
**Lemma 14 (Upper triangularity of representatives).** For every \(j\in\mathbb{N}\) and \(\iota\in\mathcal{I}_{v,\varpi,j}\), the matrix \(\beta_{v,\varpi,j}(\iota)\) is upper triangular.

*Proof.* This is the imported lower-triangular vanishing property of \(B_\varpi(S,\sigma_{v,\varpi}\circ\rho)\): for all \(t,u\in[n]\) with \(u<t\), its \((t,u)\)-entry is \(0\). \(\square\)

<!-- lean: Formalism.UG.P.satakeB_inj -->
**Lemma 15 (Distinctness of the left cosets of representatives).** For every \(j\in\mathbb{N}\), the map
\[\mathcal{I}_{v,\varpi,j}\longrightarrow G_v/K_v,\qquad \iota\longmapsto \beta_{v,\varpi,j}(\iota)K_v\]
is injective.

*Proof.* Suppose \(\iota,\iota'\in\mathcal{I}_{v,\varpi,j}\) satisfy \(\beta_{v,\varpi,j}(\iota)K_v=\beta_{v,\varpi,j}(\iota')K_v\). Then \(\beta_{v,\varpi,j}(\iota)^{-1}\beta_{v,\varpi,j}(\iota')\in K_v\). Because \(\varpi\in\mathcal{O}_v\) is a uniformizer, we have \(\varpi\neq 0\) and \(\varpi^{-1}\notin\mathcal{O}_v\), so the imported distinctness theorem for \(B_\varpi(S,\sigma_{v,\varpi}\circ\rho)\) yields \(\iota=\iota'\). \(\square\)

<!-- lean: Formalism.UG.P.satake_res_finite -->
**Lemma 16 (Finiteness of the residue ring \(\mathcal{R}_{v,\varpi}\)).** For any uniformizer \(\varpi\in\mathcal{O}_v\), the ring \(\mathcal{R}_{v,\varpi}=\mathcal{O}_v/(\varpi)\) is finite.

*Proof.* By the imported valuation facts, \(\operatorname{card}(\mathcal{R}_{v,\varpi})=q_v\) and \(q_v\ge 2\). In particular, \(\operatorname{card}(\mathcal{R}_{v,\varpi})\neq 0\), which implies that \(\mathcal{R}_{v,\varpi}\) is finite. \(\square\)

<!-- lean: Formalism.UG.P.satake_idx_card -->
**Lemma 17 (Cardinality of the index type).** Since \(\mathcal{R}_{v,\varpi}\) is finite (Lemma 16), for every \(j\in\mathbb{N}\),
\[\operatorname{card}(\mathcal{I}_{v,\varpi,j})=\sum_{\substack{S\subseteq[n]\\|S|=j}} q_v^{\operatorname{inv}([n],S)}.\]

*Proof.* Since \(\mathcal{I}_{v,\varpi,j}\) is a finite disjoint union over \(j\)-element subsets \(S\subseteq[n]\) of the function spaces \(\mathcal{P}(S)\to\mathcal{R}_{v,\varpi}\), its cardinality is
\[\sum_{\substack{S\subseteq[n]\\|S|=j}}|\mathcal{R}_{v,\varpi}|^{|\mathcal{P}(S)|}.\]
We have \(|\mathcal{P}(S)|=\operatorname{inv}([n],S)\) and \(|\mathcal{R}_{v,\varpi}|=q_v\) from the imported combinatorial and valuation facts, giving the claimed sum. (If \(j>n\), both sides are empty sums equal to \(0\).) \(\square\)

<!-- lean: Formalism.UG.P.satake_range_eq -->
**Theorem 18 (Exhaustion of left cosets in \(\mathcal{T}_{v,\varpi,j}\)).** Assume `TjCosets` (with \(\mathcal{R}_{v,\varpi}\) finite by Lemma 16). For every \(j\in\mathbb{N}\) with \(j\le n\),
\[\bigl\{\beta_{v,\varpi,j}(\iota)K_v:\iota\in\mathcal{I}_{v,\varpi,j}\bigr\}=\mathcal{C}_{v,\varpi,j},\]
where \(\mathcal{C}_{v,\varpi,j}=\{\xi\in G_v/K_v:\xi^{\mathrm{out}}\in\mathcal{T}_{v,\varpi,j}\}\).

*Proof.* By Theorem 8, \(\mathcal{C}_{v,\varpi,j}\) is finite and has cardinality \(\sum_{S\subseteq[n],\,|S|=j} q_v^{\operatorname{inv}([n],S)}\). It therefore suffices to show that the left-hand side is contained in \(\mathcal{C}_{v,\varpi,j}\) and has at least as many elements.

- *Inclusion:* For any \(\iota\in\mathcal{I}_{v,\varpi,j}\), the chosen representative \(\bigl(\beta_{v,\varpi,j}(\iota)K_v\bigr)^{\mathrm{out}}\) lies in the same left coset as \(\beta_{v,\varpi,j}(\iota)\), so it equals \(\beta_{v,\varpi,j}(\iota)\kappa\) for some \(\kappa\in K_v\). Since \(\beta_{v,\varpi,j}(\iota)\in\mathcal{T}_{v,\varpi,j}\) by Lemma 13 and \(\mathcal{T}_{v,\varpi,j}\) is right \(K_v\)-invariant by Lemma 2, we obtain \(\bigl(\beta_{v,\varpi,j}(\iota)K_v\bigr)^{\mathrm{out}}\in\mathcal{T}_{v,\varpi,j}\), i.e., \(\beta_{v,\varpi,j}(\iota)K_v\in\mathcal{C}_{v,\varpi,j}\).
- *Cardinality:* By injectivity (Lemma 15), the image has natural-number cardinality equal to \(\operatorname{card}(\mathcal{I}_{v,\varpi,j})\), which by Lemma 17 equals \(\sum_{S\subseteq[n],\,|S|=j} q_v^{\operatorname{inv}([n],S)}=\operatorname{card}(\mathcal{C}_{v,\varpi,j})\).

Hence the two sets are equal. \(\square\)

---

## Character Evaluation, Value at the Identity, and Sphericality

In this section, fix \(F,v,n\). Results involving \(\varpi\) hold for an arbitrary \(\varpi\in F_v\) unless explicitly assumed to be a uniformizer in \(\mathcal{O}_v\).

<!-- lean: Formalism.UG.P.satake_chiDelta_one -->
**Lemma 19 (Triviality of \(\chi_\Delta\) at the identity).** For every \(\alpha:[n]\to\mathbb{C}\),
\[\chi_\Delta(\alpha;1)=1.\]

*Proof.* Every diagonal entry of \(1\in G_v\) is \(1\in F_v\), and \(\operatorname{ord}_v(1)=0\). Therefore every factor in the product defining \(\chi_\Delta(\alpha;1)\) is \(\alpha_t^0\cdot q_v^0=1\cdot 1=1\), so the product equals \(1\). \(\square\)

<!-- lean: Formalism.UG.P.satake_upper_one -->
**Lemma 20 (Upper triangularity of the identity).** The identity element \(1\in G_v\) is upper triangular.

*Proof.* For all \(t,u\in[n]\) with \(u<t\), we have \(t\neq u\), so the \((t,u)\)-entry of the identity matrix is \(0\). \(\square\)

<!-- lean: Formalism.UG.P.satake_T_mul_right -->
**Lemma 21 (Right \(K_v\)-invariance of \(T_{v,\varpi,j}^{(\mathbb{C})}\)).** For every \(\varpi\in F_v\), \(j\in\mathbb{N}\), and \(z,\kappa\in G_v\) with \(\kappa\in K_v\),
\[T_{v,\varpi,j}^{(\mathbb{C})}(z\kappa)=T_{v,\varpi,j}^{(\mathbb{C})}(z).\]

*Proof.* By Lemma 4, \(T_{v,\varpi,j}^{(\mathbb{C})}\) is the indicator function of \(\mathcal{T}_{v,\varpi,j}\). By Lemma 2 applied to \(\kappa\in K_v\) and to \(\kappa^{-1}\in K_v\) (noting \((z\kappa)\kappa^{-1}=z\)), we have \(z\kappa\in\mathcal{T}_{v,\varpi,j}\) if and only if \(z\in\mathcal{T}_{v,\varpi,j}\). Thus the indicator takes the same value at \(z\kappa\) and \(z\). \(\square\)

<!-- lean: Formalism.UG.P.satake_T_mul_left -->
**Lemma 22 (Left \(K_v\)-invariance of \(T_{v,\varpi,j}^{(\mathbb{C})}\)).** For every \(\varpi\in F_v\), \(j\in\mathbb{N}\), and \(z,\kappa\in G_v\) with \(\kappa\in K_v\),
\[T_{v,\varpi,j}^{(\mathbb{C})}(\kappa z)=T_{v,\varpi,j}^{(\mathbb{C})}(z).\]

*Proof.* By Lemma 4, \(T_{v,\varpi,j}^{(\mathbb{C})}\) is the indicator function of \(\mathcal{T}_{v,\varpi,j}\). By Lemma 3 applied to \(\kappa\in K_v\) and to \(\kappa^{-1}\in K_v\) (noting \(\kappa^{-1}(\kappa z)=z\)), we have \(\kappa z\in\mathcal{T}_{v,\varpi,j}\) if and only if \(z\in\mathcal{T}_{v,\varpi,j}\). Thus the indicator takes the same value at \(\kappa z\) and \(z\). \(\square\)

<!-- lean: Formalism.UG.P.satake_chiDelta_B -->
**Lemma 23 (Evaluation of \(\chi_\Delta\) on coset representatives).** Let \(\varpi\in\mathcal{O}_v\) be a uniformizer, \(\alpha:[n]\to\mathbb{C}\), \(j\in\mathbb{N}\), and \(\iota=(S,\rho)\in\mathcal{I}_{v,\varpi,j}\). Then
\[\chi_\Delta\bigl(\alpha;\beta_{v,\varpi,j}(\iota)\bigr)=\prod_{t\in S}\left(\alpha_t\cdot q_v^{-\frac{n-1-2t}{2}}\right).\]

*Proof.* By the imported diagonal formula for \(B_\varpi(S,\sigma_{v,\varpi}\circ\rho)\), the \((t,t)\)-entry of \(\beta_{v,\varpi,j}(\iota)\) is \(\varpi\) if \(t\in S\) and \(1\) if \(t\notin S\). Since \(\operatorname{ord}_v(\varpi)=1\) and \(\operatorname{ord}_v(1)=0\), the \(t\)-th factor in the product defining \(\chi_\Delta(\alpha;\beta_{v,\varpi,j}(\iota))\) is
\[\begin{cases}
\alpha_t^1\cdot q_v^{-1\cdot\frac{n-1-2t}{2}}=\alpha_t\cdot q_v^{-\frac{n-1-2t}{2}}, & t\in S,\\
\alpha_t^0\cdot q_v^0=1, & t\notin S.
\end{cases}\]
Restricting the product over \(t\in[n]\) to \(t\in S\) yields the stated identity. \(\square\)

<!-- lean: Formalism.UG.P.satake_sum_chi -->
**Proposition 24 (Character sum equals the Satake eigenvalue).** Let \(\varpi\in\mathcal{O}_v\) be a uniformizer (so \(\mathcal{R}_{v,\varpi}\) is finite by Lemma 16). For every \(\alpha:[n]\to\mathbb{C}\) and every \(j\in\mathbb{N}\),
\[\sum_{\iota\in\mathcal{I}_{v,\varpi,j}}\chi_\Delta\bigl(\alpha;\beta_{v,\varpi,j}(\iota)\bigr)=q_v^{\frac{j(n-j)}{2}}\,e_j(\alpha).\]

*Proof.* Splitting the sum over the dependent sum \(\mathcal{I}_{v,\varpi,j}\) by the subset \(S\subseteq[n]\) of cardinality \(j\), and applying Lemma 23, the summand depends only on \(S\) and not on \(\rho:\mathcal{P}(S)\to\mathcal{R}_{v,\varpi}\). Because there are \(|\mathcal{R}_{v,\varpi}|^{|\mathcal{P}(S)|}=q_v^{\operatorname{inv}([n],S)}\) choices for \(\rho\), we obtain
\[\sum_{\iota\in\mathcal{I}_{v,\varpi,j}}\chi_\Delta\bigl(\alpha;\beta_{v,\varpi,j}(\iota)\bigr)=\sum_{\substack{S\subseteq[n]\\|S|=j}} q_v^{\operatorname{inv}([n],S)}\prod_{t\in S}\left(\alpha_t\cdot q_v^{-\frac{n-1-2t}{2}}\right).\]
Applying Lemma 10 to each term and replacing \(|S|\) by \(j\) yields
\[\sum_{\substack{S\subseteq[n]\\|S|=j}} q_v^{\frac{j(n-j)}{2}}\prod_{t\in S}\alpha_t=q_v^{\frac{j(n-j)}{2}}\sum_{\substack{S\subseteq[n]\\|S|=j}}\prod_{t\in S}\alpha_t=q_v^{\frac{j(n-j)}{2}}\,e_j(\alpha).\]
(For \(j>n\), both sides are empty sums equal to \(0\).) \(\square\)

<!-- lean: Formalism.UG.P.satake_value_one -->
**Proposition 25 (Action of \(T_{v,\varpi,j}^{(\mathbb{C})}\) at the identity).** Let \(\varpi\in\mathcal{O}_v\) be a uniformizer (so \(\mathcal{R}_{v,\varpi}\) is finite by Lemma 16), and assume `TjCosets`. Let \(j\in\mathbb{N}\) satisfy \(j\le n\), let \(\alpha:[n]\to\mathbb{C}\), and let \(\varphi:G_v\to\mathbb{C}\) be spherical for \(\alpha\). Then
\[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(1)=\left(\sum_{\iota\in\mathcal{I}_{v,\varpi,j}}\chi_\Delta\bigl(\alpha;\beta_{v,\varpi,j}(\iota)\bigr)\right)\varphi(1).\]

*Proof.* By definition,
\[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(1)=\sideset{}{'}\sum_{\xi\in G_v/K_v} T_{v,\varpi,j}^{(\mathbb{C})}(\xi^{\mathrm{out}})\,\varphi(\xi^{\mathrm{out}}).\]
If a coset \(\xi\in G_v/K_v\) gives a nonzero summand, then \(T_{v,\varpi,j}^{(\mathbb{C})}(\xi^{\mathrm{out}})\neq 0\), so \(\xi\in\mathcal{C}_{v,\varpi,j}\) by Lemma 5. By Theorem 18, \(\mathcal{C}_{v,\varpi,j}\) equals the finite set \(\{\beta_{v,\varpi,j}(\iota)K_v:\iota\in\mathcal{I}_{v,\varpi,j}\}\). Thus the finite-support sum reduces to the ordinary finite sum over this image. By injectivity (Lemma 15), we reindex it over \(\iota\in\mathcal{I}_{v,\varpi,j}\):
\[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(1)=\sum_{\iota\in\mathcal{I}_{v,\varpi,j}} T_{v,\varpi,j}^{(\mathbb{C})}\!\bigl((\beta_{v,\varpi,j}(\iota)K_v)^{\mathrm{out}}\bigr)\,\varphi\!\bigl((\beta_{v,\varpi,j}(\iota)K_v)^{\mathrm{out}}\bigr).\]
For each \(\iota\in\mathcal{I}_{v,\varpi,j}\), the chosen representative \((\beta_{v,\varpi,j}(\iota)K_v)^{\mathrm{out}}\) equals \(\beta_{v,\varpi,j}(\iota)\kappa\) for some \(\kappa\in K_v\). By Lemma 13 and Lemma 2, this element lies in \(\mathcal{T}_{v,\varpi,j}\), so Lemma 4 gives \(T_{v,\varpi,j}^{(\mathbb{C})}(\beta_{v,\varpi,j}(\iota)\kappa)=1\). Furthermore, since \(\beta_{v,\varpi,j}(\iota)\) is upper triangular (Lemma 14), \(\kappa\in K_v\), and \(\varphi\) is spherical for \(\alpha\), we have
\[\varphi\bigl(\beta_{v,\varpi,j}(\iota)\kappa\bigr)=\varphi\bigl(\beta_{v,\varpi,j}(\iota)\cdot 1\cdot\kappa\bigr)=\chi_\Delta\bigl(\alpha;\beta_{v,\varpi,j}(\iota)\bigr)\,\varphi(1).\]
Substituting these values and factoring out \(\varphi(1)\) yields the stated equality. \(\square\)

<!-- lean: Formalism.UG.P.satake_hAct_spherical -->
**Proposition 26 (Preservation of sphericality).** Let \(\varpi\in F_v\), \(j\in\mathbb{N}\), \(\alpha:[n]\to\mathbb{C}\), and let \(\varphi:G_v\to\mathbb{C}\) be spherical for \(\alpha\). Then \(\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)\) is also spherical for \(\alpha\).

*Proof.* Let \(b,g,\kappa\in G_v\) with \(b\) upper triangular and \(\kappa\in K_v\). We must show
\[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(bg\kappa)=\chi_\Delta(\alpha;b)\,\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(g).\]
For each \(\xi\in G_v/K_v\), applying sphericality of \(\varphi\) with \(b\) (upper triangular), \(g\kappa\xi^{\mathrm{out}}\), and \(1\in K_v\) yields
\[\varphi(bg\kappa\xi^{\mathrm{out}})=\chi_\Delta(\alpha;b)\,\varphi(g\kappa\xi^{\mathrm{out}}).\]
Therefore, pulling the scalar \(\chi_\Delta(\alpha;b)\) out of the finite-support sum (valid unconditionally over the field \(\mathbb{C}\)),
\[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(bg\kappa)=\chi_\Delta(\alpha;b)\sideset{}{'}\sum_{\xi\in G_v/K_v} T_{v,\varpi,j}^{(\mathbb{C})}(\xi^{\mathrm{out}})\,\varphi(g\kappa\xi^{\mathrm{out}}).\]
It remains to show that the remaining sum equals \(\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(g)\). Define \(\Phi:G_v\to\mathbb{C}\) by
\[\Phi(y)=T_{v,\varpi,j}^{(\mathbb{C})}(\kappa^{-1}y)\,\varphi(gy).\]
For any \(y\in G_v\) and \(\kappa'\in K_v\), Lemma 21 gives \(T_{v,\varpi,j}^{(\mathbb{C})}(\kappa^{-1}(y\kappa'))=T_{v,\varpi,j}^{(\mathbb{C})}((\kappa^{-1}y)\kappa')=T_{v,\varpi,j}^{(\mathbb{C})}(\kappa^{-1}y)\), while sphericality of \(\varphi\) together with Lemmas 20 and 19 gives
\[\varphi(g(y\kappa'))=\varphi(1\cdot(gy)\cdot\kappa')=\chi_\Delta(\alpha;1)\,\varphi(gy)=\varphi(gy).\]
Hence \(\Phi(y\kappa')=\Phi(y)\), so the imported reindexing lemma for right-\(K_v\)-invariant finite-support sums (applied with \(\ell=\kappa\)) yields
\[\sideset{}{'}\sum_{\xi\in G_v/K_v}\Phi(\kappa\xi^{\mathrm{out}})=\sideset{}{'}\sum_{\xi\in G_v/K_v}\Phi(\xi^{\mathrm{out}}).\]
The left-hand side simplifies via \(\kappa^{-1}(\kappa\xi^{\mathrm{out}})=\xi^{\mathrm{out}}\) to \(\sum'_{\xi\in G_v/K_v} T_{v,\varpi,j}^{(\mathbb{C})}(\xi^{\mathrm{out}})\,\varphi(g\kappa\xi^{\mathrm{out}})\). On the right-hand side, since \(\kappa^{-1}\in K_v\), Lemma 22 gives \(T_{v,\varpi,j}^{(\mathbb{C})}(\kappa^{-1}\xi^{\mathrm{out}})=T_{v,\varpi,j}^{(\mathbb{C})}(\xi^{\mathrm{out}})\) for every \(\xi\in G_v/K_v\), yielding \(\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)(g)\). This completes the proof. \(\square\)

---

## Main Theorem

<!-- lean: Formalism.UG.P.satake_Tj_of_spherical_cosets -->
**Theorem 27 (Satake eigenvalue formula from spherical existence and coset count).** If `SphericalExists` and `TjCosets` hold, then `SatakeTj` holds: for every number field \(F\), finite place \(v\) of \(\mathcal{O}_F\), dimension \(n\in\mathbb{N}\), uniformizer \(\varpi\in\mathcal{O}_v\), tuple \(\alpha:[n]\to\mathbb{C}\) with \(\alpha_t\neq 0\) for all \(t\in[n]\), function \(\varphi:G_v\to\mathbb{C}\) spherical for \(\alpha\), and \(j\in\mathbb{N}\) with \(j\le n\),
\[\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)=q_v^{\frac{j(n-j)}{2}}\,e_j(\alpha)\cdot\varphi.\]

*Proof.* Fix \(F,v,n,\varpi,\alpha,\varphi,j\) satisfying the stated hypotheses. By Lemma 16, the residue ring \(\mathcal{R}_{v,\varpi}\) is finite. By `SphericalExists`, there exists a spherical function \(\varphi_0:G_v\to\mathbb{C}\) for \(\alpha\) such that every spherical function \(\psi:G_v\to\mathbb{C}\) for \(\alpha\) satisfies \(\psi(g)=\psi(1)\varphi_0(g)\) for all \(g\in G_v\).

Set \(\widetilde{\varphi}=\operatorname{hAct}_{K_v}\!\bigl(T_{v,\varpi,j}^{(\mathbb{C})},\varphi\bigr)\). By Proposition 26, \(\widetilde{\varphi}\) is spherical for \(\alpha\), so for every \(g\in G_v\),
\[\widetilde{\varphi}(g)=\widetilde{\varphi}(1)\varphi_0(g)\qquad\text{and}\qquad \varphi(g)=\varphi(1)\varphi_0(g).\]
Combining Proposition 25 (using `TjCosets` and \(j\le n\)) with Proposition 24 gives
\[\widetilde{\varphi}(1)=q_v^{\frac{j(n-j)}{2}}\,e_j(\alpha)\,\varphi(1).\]
Therefore, for every \(g\in G_v\),
\[\widetilde{\varphi}(g)=\widetilde{\varphi}(1)\varphi_0(g)=q_v^{\frac{j(n-j)}{2}}\,e_j(\alpha)\,\varphi(1)\varphi_0(g)=q_v^{\frac{j(n-j)}{2}}\,e_j(\alpha)\,\varphi(g),\]
establishing the desired equality of functions. \(\square\)
