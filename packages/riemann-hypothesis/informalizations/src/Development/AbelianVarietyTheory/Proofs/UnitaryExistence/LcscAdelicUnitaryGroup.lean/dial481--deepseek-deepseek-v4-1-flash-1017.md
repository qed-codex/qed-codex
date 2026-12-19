---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/LcscAdelicUnitaryGroup.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, a number field is a finite extension of $\mathbb Q$, and $\mathcal O_F$ denotes its ring of integers. A finite place $v$ of $F$ is a height-one prime of $\mathcal O_F$; its completion is written $F_v$, and the valuation ring of $F_v$, i.e. the adic completion of the integers, is written $\mathfrak o_v$. For a countable index set $I$, topological spaces $X_i$, and open subsets $U_i\subseteq X_i$, the restricted product $\prod^r_{i\in I}(X_i,U_i)$ consists of tuples whose $i$-th coordinate lies in $U_i$ for all but finitely many $i$, equipped with the usual restricted-product topology. We write

$$
\mathbb A_{F,f}=\prod^r_{v}(F_v,\mathfrak o_v),\qquad
\mathbb A_{F,\infty}=\prod_{v\mid\infty}F_v,\qquad
\mathbb A_F=\mathbb A_{F,\infty}\times\mathbb A_{F,f},
$$

for the finite adele ring, the infinite adele ring, and the full adele ring, respectively. The main result of the module is that the adelic unitary groups over number fields are locally compact, second-countable, and Hausdorff. The proof reduces these properties to local properness and compactness of completions, countability of finite places, restricted-product criteria, and the product decomposition of adeles.

<!-- lean: GlobalTheory.AdelicUnitaryTop.secondCountable_restrictedProduct -->
**Lemma 1 (Second countability of restricted products).** Let $I$ be a countable index set. For each $i\in I$, let $X_i$ be a second-countable topological space and let $U_i\subseteq X_i$ be open. Then the restricted product $\prod^r_{i\in I}(X_i,U_i)$ is second-countable.

*Proof.* For each finite subset $T\subseteq I$, let $Y_T$ be the set of points of the restricted product whose coordinates outside $T$ lie in $U_i$. The sets $Y_T$ are open and cover the restricted product: for any point, take $T$ to be the finite set of indices where the coordinate does not lie in $U_i$. On $Y_T$, the restricted-product topology agrees with the product topology on

$$
\prod_{i\in T}X_i \times \prod_{i\notin T}U_i.
$$

The first factor is a finite product of second-countable spaces, and the second is a countable product of second-countable spaces, hence both are second-countable. Thus every $Y_T$ is second-countable. Since there are only countably many finite subsets $T$, the restricted product is covered by countably many open second-countable subspaces and is therefore second-countable. The countability of $I$ and the openness of the $U_i$ are used exactly here.

<!-- lean: GlobalTheory.AdelicUnitaryTop.properSpace_adicCompletion -->
**Theorem 2 (Properness of finite completions).** Let $F$ be a number field and let $v$ be a finite place. The completion $F_v$ is proper.

*Proof.* Let $\mathfrak o_v$ be the valuation ring of $F_v$. We use the criterion for a valued field: $F_v$ is proper if and only if $F_v$ is complete, $\mathfrak o_v$ is a discrete valuation ring, and the residue field is finite. The field $F_v$ is complete by construction as a completion. The ring $\mathfrak o_v$ is a discrete valuation ring because $v$ is a height-one prime of $\mathcal O_F$. The residue field is finite by the standard number-field fact for finite places. Hence $F_v$ is proper.

<!-- lean: GlobalTheory.AdelicUnitaryTop.compactSpace_adicCompletionIntegers -->
**Theorem 3 (Compactness of the local integer rings).** Let $F$ be a number field and let $v$ be a finite place. The valuation ring $\mathfrak o_v$ of $F_v$ is compact.

*Proof.* For a valued field, properness is equivalent to compactness of its valuation ring. By Theorem 2, $F_v$ is proper, so $\mathfrak o_v$ is compact.

<!-- lean: GlobalTheory.AdelicUnitaryTop.countable_heightOneSpectrum -->
**Theorem 4 (Countability of finite places).** Let $F$ be a number field. The set of finite places of $F$, i.e. the height-one primes of $\mathcal O_F$, is countable.

*Proof.* Since $F$ has a finite basis over $\mathbb Q$, the field $F$ is countable. The ring of integers $\mathcal O_F$ injects into $F$, so $\mathcal O_F$ is countable. The ring $\mathcal O_F$ is Noetherian, so every ideal is finitely generated. Hence every ideal is the span of a finite subset of the countable set $\mathcal O_F$, and there are only countably many such finite subsets. Thus the set of ideals of $\mathcal O_F$ is countable. The map sending a height-one prime to its underlying ideal is injective, so the set of finite places is countable.

<!-- lean: GlobalTheory.AdelicUnitaryTop.locallyCompact_finiteAdele -->
**Theorem 5 (Local compactness of finite adeles).** Let $F$ be a number field. The finite adele ring $\mathbb A_{F,f}$ is locally compact.

*Proof.* By definition, $\mathbb A_{F,f}$ is the restricted product of the locally compact fields $F_v$ with respect to the local integer rings $\mathfrak o_v$. Each $F_v$ is proper by Theorem 2, hence locally compact. Each $\mathfrak o_v$ is compact by Theorem 3 and open in $F_v$ because it is the valuation ring of a nontrivial valuation. The restricted-product local-compactness criterion for additive groups says that if every factor is locally compact and the restricting subgroups $\mathfrak o_v$ are compact and open, then the restricted product is locally compact. Applying this criterion gives local compactness of $\mathbb A_{F,f}$.

<!-- lean: GlobalTheory.AdelicUnitaryTop.secondCountable_finiteAdele -->
**Theorem 6 (Second countability of finite adeles).** Let $F$ be a number field. The finite adele ring $\mathbb A_{F,f}$ is second-countable.

*Proof.* The index set of finite places is countable by Theorem 4. Each completion $F_v$ is proper by Theorem 2, hence second-countable as a proper metric space. Each $\mathfrak o_v$ is open in $F_v$ because it is a valuation ring. Lemma 1, applied to the factors $X_v=F_v$ and the open subsets $U_v=\mathfrak o_v$, gives second-countability of the restricted product $\mathbb A_{F,f}$.

<!-- lean: GlobalTheory.AdelicUnitaryTop.t2Space_finiteAdeleRing_of_numberField -->
**Theorem 7 (Hausdorffness of finite adeles).** Let $F$ be a number field. The finite adele ring $\mathbb A_{F,f}$ is Hausdorff.

*Proof.* Each completion $F_v$ is Hausdorff. The restricted-product topology refines the subspace topology coming from the product $\prod_v F_v$, and a refinement of a Hausdorff topology is again Hausdorff. Equivalently, two distinct tuples are separated by choosing a place where their coordinates differ and using disjoint neighborhoods there, extending the separation to the remaining coordinates by the restricted-product basic neighborhoods. Hence $\mathbb A_{F,f}$ is Hausdorff.

<!-- lean: GlobalTheory.AdelicUnitaryTop.secondCountable_infiniteAdele -->
**Theorem 8 (Second countability of infinite adeles).** Let $F$ be a number field. The infinite adele ring $\mathbb A_{F,\infty}$ is second-countable.

*Proof.* By definition, $\mathbb A_{F,\infty}=\prod_{v\mid\infty}F_v$. For each infinite place $v$, the completion $F_v$ embeds isometrically into $\mathbb C$ (via the continuous extension of the archimedean embedding), and since $\mathbb C$ is second-countable, every subspace of $\mathbb C$ — hence $F_v$ — is second-countable. The set of infinite places of a number field is finite. Therefore $\mathbb A_{F,\infty}$ is a finite product of second-countable spaces and is second-countable.

<!-- lean: GlobalTheory.AdelicUnitaryTop.t2Space_infiniteAdeleRing_of_numberField_field -->
**Theorem 9 (Hausdorffness of infinite adeles).** Let $F$ be a number field. The infinite adele ring $\mathbb A_{F,\infty}$ is Hausdorff.

*Proof.* The space $\mathbb A_{F,\infty}$ is a product of the completions $F_v$ at infinite places. Each such completion is $\mathbb R$ or $\mathbb C$, hence Hausdorff. A product of Hausdorff spaces is Hausdorff.

<!-- lean: GlobalTheory.AdelicUnitaryTop.locallyCompact_adele -->
**Theorem 10 (Local compactness of adeles).** Let $F$ be a number field. The adele ring $\mathbb A_F$ is locally compact.

*Proof.* By definition $\mathbb A_F=\mathbb A_{F,\infty}\times\mathbb A_{F,f}$. The infinite part is a finite product of the local fields $F_v$ at infinite places, hence locally compact. The finite part is locally compact by Theorem 5. A product of locally compact spaces is locally compact.

<!-- lean: GlobalTheory.AdelicUnitaryTop.secondCountable_adele -->
**Theorem 11 (Second countability of adeles).** Let $F$ be a number field. The adele ring $\mathbb A_F$ is second-countable.

*Proof.* The infinite part is second-countable by Theorem 8 and the finite part is second-countable by Theorem 6. A product of second-countable spaces is second-countable.

<!-- lean: GlobalTheory.AdelicUnitaryTop.t2Space_adeleRing_numberField -->
**Theorem 12 (Hausdorffness of adeles).** Let $F$ be a number field. The adele ring $\mathbb A_F$ is Hausdorff.

*Proof.* The infinite part is Hausdorff by Theorem 9 and the finite part is Hausdorff by Theorem 7. A product of Hausdorff spaces is Hausdorff.

<!-- lean: GlobalTheory.AdelicUnitaryTop.nonempty_homeomorph -->
**Theorem 13 (Tensor product as a finite free module).** Let $E/F$ be a finite-dimensional field extension. Let $R$ be a commutative topological ring equipped with an $F$-algebra structure. Give $R\otimes_F E$ the $R$-module topology. Then there is a homeomorphism

$$
R\otimes_F E \;\cong\; R^{[E:F]},
$$

where $R^{[E:F]}$ is the product of $[E:F]$ copies of $R$.

*Proof.* Choose an $F$-basis $e_1,\dots,e_n$ of $E$, where $n=[E:F]$. The elements $1\otimes e_i$ form an $R$-basis of $R\otimes_F E$. The induced $R$-linear isomorphism $R\otimes_F E\to R^n$ sends $\sum_i r_i\otimes e_i$ to $(r_i)_{i=1}^n$. Both this map and its inverse are continuous because the topology on $R\otimes_F E$ is the module topology transported from this free $R$-basis. The finite-dimensionality of $E/F$ and the topological-ring structure on $R$ are used to make this identification a homeomorphism.

<!-- lean: GlobalTheory.AdelicUnitaryTop.continuous_sigR -->
**Theorem 14 (Continuity of the induced endomorphism).** Let $E/F$ be finite-dimensional. Let $R$ be a commutative topological ring equipped with an $F$-algebra structure. For an $F$-algebra endomorphism $\sigma$ of $E$, the map $\sigma_R:R\otimes_F E\to R\otimes_F E$ defined by $\sigma_R(r\otimes e)=r\otimes\sigma(e)$ is continuous for the $R$-module topology.

*Proof.* The map is a ring homomorphism because $\sigma$ is an $F$-algebra endomorphism and the first tensor factor is fixed. It is $R$-linear. Choose an $F$-basis of $E$; the matrix of $\sigma$ has entries in $F$, hence acts by scalars in $R$ on the corresponding $R$-basis $1\otimes e_i$ of $R\otimes_F E$. Therefore $\sigma_R$ is an $R$-linear endomorphism of a finite free $R$-module and is continuous for the module topology.

For a commutative $F$-algebra $R$ that is a topological ring, an $F$-algebra endomorphism $\sigma$ of $E$, a natural number $M$, and an $M\times M$ matrix $J$ over $E$, let $J_R$ denote the base change of $J$ to $M_M(R\otimes_F E)$ under $e\mapsto 1\otimes e$. The unitary group $\mathrm H(R,\sigma,J)$ is the subgroup
$$
\mathrm H(R,\sigma,J) = \bigl\{\, g \in GL_M(R\otimes_F E) : \sigma_R(g)^T J_R g = J_R \,\bigr\},
$$
where $\sigma_R(g)$ applies $\sigma_R$ entrywise to $g$, equipped with the subspace topology inherited from $GL_M(R\otimes_F E)$ (with the $R$-module topology on $R\otimes_F E$).

<!-- lean: GlobalTheory.AdelicUnitaryTop.lcsc_HA -->
**Theorem 15 (Topological properties of unitary groups).** Let $E/F$ be finite-dimensional. Let $R$ be a commutative $F$-algebra and a topological ring that is locally compact, second-countable, and Hausdorff. Let $\sigma$ be an $F$-algebra endomorphism of $E$, let $M$ be a natural number, and let $J$ be an $M\times M$ matrix over $E$. Then $\mathrm H(R,\sigma,J)$ is locally compact, second-countable, and Hausdorff.

*Proof.* Let $A = R\otimes_F E$ with the $R$-module topology. By Theorem 13, $A$ is homeomorphic to $R^{[E:F]}$, and it is a topological ring for the $R$-module topology. Since $R$ is locally compact, second-countable, and Hausdorff and $[E:F]$ is finite, so is $A$, and hence so is the finite product $M_M(A)$. The map $g \mapsto (g, g^{-1})$ embeds $GL_M(A)$ as a closed subspace of $M_M(A) \times M_M(A)^{\mathrm{op}}$, so $GL_M(A)$ is locally compact, second-countable, and Hausdorff. By Theorem 14, $\sigma_R : A \to A$ is continuous; hence the map $g \mapsto \sigma_R(g)^T J_R g$ from $GL_M(A)$ to $M_M(A)$ is continuous. Because $M_M(A)$ is Hausdorff, the equalizer $\mathrm H(R,\sigma,J) = \{g \in GL_M(A) : \sigma_R(g)^T J_R g = J_R\}$ is a closed subgroup of $GL_M(A)$. As a closed subspace of a locally compact, second-countable, Hausdorff space, $\mathrm H(R,\sigma,J)$ is locally compact, second-countable, and Hausdorff.

<!-- lean: GlobalTheory.AdelicUnitaryTop.lcsc_adelicUnitary -->
**Theorem 16 (The adelic unitary group is locally compact, second-countable, and Hausdorff).** Let $F$ and $E$ be number fields, and suppose $E$ is an $F$-algebra. Let $\sigma$ be an $F$-algebra endomorphism of $E$, let $M$ be a natural number, and let $J$ be an $M\times M$ matrix over $E$. Then the adelic unitary group $\mathrm H(\mathbb A_F,\sigma,J)$ is locally compact, second-countable, and Hausdorff.

*Proof.* By Theorems 10, 11, and 12, the adele ring $\mathbb A_F$ is a locally compact, second-countable, Hausdorff topological ring. It is a commutative $F$-algebra. Since $E$ is a number field and an $F$-algebra, it is finite-dimensional over $F$. Thus Theorem 15 applies with $R=\mathbb A_F$, giving local compactness, second countability, and Hausdorffness of $\mathrm H(\mathbb A_F,\sigma,J)$.
