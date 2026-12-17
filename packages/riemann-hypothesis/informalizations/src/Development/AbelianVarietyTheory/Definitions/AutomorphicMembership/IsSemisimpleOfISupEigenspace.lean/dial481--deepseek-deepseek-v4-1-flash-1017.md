---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/IsSemisimpleOfISupEigenspace.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $\mathbb C$ is the complex field and all vector spaces are complex. For an endomorphism $T$ of a vector space $V$, let

$$
E_\lambda(T)=\ker(T-\lambda I)
$$

be the eigenspace of $T$ for the eigenvalue $\lambda$. An endomorphism is semisimple when the associated module over $\mathbb C[X]$, with $X$ acting as $T$, is semisimple. In finite dimensions this is equivalent to diagonalizability, and also to the minimal polynomial having distinct roots. We use the standard fact that an endomorphism annihilated by a squarefree polynomial is semisimple.

The main result constructs a pure pair from a diagonal operator with geometrically spaced eigenvalue moduli and a nilpotent coordinate shift. The central idea is that the absolute eigenspaces of the diagonal operator are coordinate layers, while powers of the shift move one layer bijectively to another. The exposition also establishes the basic permanence properties of semisimple endomorphisms under algebra homomorphisms, products, tensor products, and duality, together with the functoriality of absolute eigenspaces under intertwining linear maps and equivalences.

## Semisimple endomorphisms

### Algebra homomorphisms preserve semisimplicity

<!-- lean: GlobalTheory.WeilDeligne.isSemisimple_map -->
Let $V$ be a finite-dimensional complex vector space, let $W$ be any complex vector space, and let $\Phi$ be a unital complex-algebra homomorphism from the endomorphism algebra of $V$ to the endomorphism algebra of $W$. If $T$ is a semisimple endomorphism of $V$, then $\Phi(T)$ is a semisimple endomorphism of $W$.

Indeed, since $V$ is finite-dimensional, the semisimple operator $T$ has a squarefree minimal polynomial $p$ with $p(T)=0$. Applying the unital algebra homomorphism $\Phi$ gives

$$
p(\Phi(T))=\Phi(p(T))=0.
$$

Thus $\Phi(T)$ is annihilated by the squarefree polynomial $p$, so it is semisimple.

### A criterion from spanning eigenspaces

<!-- lean: GlobalTheory.WeilDeligne.isSemisimple_of_iSup_eigenspace -->
Let $V$ be finite-dimensional over $\mathbb C$, and let $T$ be an endomorphism of $V$. If the sum of all eigenspaces of $T$ is the whole space,

$$
\sum_{\lambda\in\mathbb C} E_\lambda(T)=V,
$$

then $T$ is semisimple.

Because $V$ is finite-dimensional, $T$ has only finitely many eigenvalues. Let $S$ be this finite set and set

$$
p(X)=\prod_{\lambda\in S}(X-\lambda).
$$

The polynomial $p$ is squarefree, being a product of distinct linear factors. We claim that $p(T)=0$. It suffices to check this on each eigenspace $E_\mu(T)$ with $\mu\in S$. If $v\in E_\mu(T)$, then the factor $T-\mu I$ kills $v$, and since the factors commute, $p(T)v=0$. Therefore $T$ is annihilated by the squarefree polynomial $p$, hence $T$ is semisimple.

### Products and tensor products

<!-- lean: GlobalTheory.WeilDeligne.isSemisimple_prodMap -->
Let $V$ and $W$ be finite-dimensional complex vector spaces, and let $f$ and $g$ be semisimple endomorphisms of $V$ and $W$, respectively. Then the product operator

$$
(f\times g)(v,w)=(f(v),g(w))
$$

on $V\times W$ is semisimple. Indeed, for every eigenvalue $\lambda$ of $f$, the subspace $E_\lambda(f)\times\{0\}$ lies in $E_\lambda(f\times g)$; similarly, for every eigenvalue $\mu$ of $g$, the subspace $\{0\}\times E_\mu(g)$ lies in $E_\mu(f\times g)$. Since semisimple endomorphisms over $\mathbb C$ have spanning eigenspaces, the subspaces $V\times\{0\}$ and $\{0\}\times W$ are both contained in the sum of the eigenspaces of $f\times g$. Hence the eigenspaces of $f\times g$ span $V\times W$, and the previous criterion gives semisimplicity.

<!-- lean: GlobalTheory.WeilDeligne.isSemisimple_tensorMap -->
For tensor products, the operator

$$
(f\otimes g)(v\otimes w)=f(v)\otimes g(w)
$$

on $V\otimes_{\mathbb C}W$ is semisimple whenever $f$ and $g$ are semisimple. The proof uses the factorization

$$
f\otimes g=(f\otimes \mathrm{id}_W)\circ(\mathrm{id}_V\otimes g),
$$

where $\mathrm{id}_V\otimes g$ is applied first and then $f\otimes \mathrm{id}_W$. The operator $f\otimes \mathrm{id}_W$ is the image of $f$ under the unital algebra homomorphism $A\mapsto A\otimes \mathrm{id}_W$, so it is semisimple by the algebra-homomorphism result. Similarly, $\mathrm{id}_V\otimes g$ is semisimple. These two operators commute, and a composition of commuting semisimple endomorphisms is semisimple. Therefore $f\otimes g$ is semisimple.

### Duality

<!-- lean: GlobalTheory.WeilDeligne.aeval_dualMap -->
For any complex vector space $V$ and any endomorphism $T$ of $V$, let $T^*$ be the dual endomorphism on the dual space $V^*$, defined by

$$
T^*(\varphi)=\varphi\circ T.
$$

For every polynomial $p\in\mathbb C[X]$, one has

$$
p(T^*)=(p(T))^*.
$$

The proof reduces to monomials: $(T^n)^*=(T^*)^n$ for every $n\ge 0$, and polynomial evaluation is additive.

<!-- lean: GlobalTheory.WeilDeligne.isSemisimple_dualMap -->
If $V$ is finite-dimensional and $T$ is semisimple, then $T^*$ is semisimple. Let $p$ be the minimal polynomial of $T$. It is squarefree and satisfies $p(T)=0$. Taking duals gives

$$
p(T^*)=(p(T))^*=0.
$$

Thus $T^*$ is annihilated by the squarefree polynomial $p$, so $T^*$ is semisimple.

### Diagonal operators

<!-- lean: GlobalTheory.WeilDeligne.diagEnd -->
Let $I$ be any index set and let $c:I\to\mathbb C$ be a function. The diagonal operator $D_c$ on the vector space $\mathbb C^I$ is defined by
<!-- lean: GlobalTheory.WeilDeligne.diagEnd_apply -->

$$
(D_c v)(i)=c(i)v(i)
$$

for every $v:I\to\mathbb C$ and every $i\in I$.

<!-- lean: GlobalTheory.WeilDeligne.isSemisimple_diagEnd -->
If $I$ is finite, then $D_c$ is semisimple. Indeed, the standard coordinate vector $e_i$ satisfies $D_c e_i=c(i)e_i$, so the coordinate axis for $i$ is contained in the eigenspace for $c(i)$. Since $I$ is finite, these coordinate axes span $\mathbb C^I$, and the spanning-eigenspace criterion applies.

<!-- lean: GlobalTheory.WeilDeligne.charpoly_diagEnd -->
Also, when $I$ is finite, the characteristic polynomial of $D_c$ is

$$
\chi_{D_c}(X)=\prod_{i\in I}\bigl(X-c(i)\bigr).
$$

This is the usual characteristic polynomial of a diagonal matrix.

## Absolute eigenspaces

<!-- lean: GlobalTheory.WeilDeligne.absSpace -->
For an endomorphism $T$ of a complex vector space $V$ and a real number $r$, define the absolute eigenspace

$$
\mathcal A_r(T)=\sum_{\substack{\lambda\in\mathbb C\\ |\lambda|=r}} E_\lambda(T).
$$

Thus $\mathcal A_r(T)$ is the internal sum of all eigenspaces whose eigenvalue has modulus $r$.

### Functoriality under linear maps

<!-- lean: GlobalTheory.WeilDeligne.map_absSpace_le -->
Let $L:V\to W$ be a complex-linear map, let $T$ be an endomorphism of $V$, and let $S$ be an endomorphism of $W$. Suppose that

$$
L(Tv)=S(Lv)
$$

for every $v\in V$. Then for every real $r$,

$$
L\bigl(\mathcal A_r(T)\bigr)\subseteq \mathcal A_r(S).
$$

Indeed, if $Tv=\lambda v$, then

$$
S(Lv)=L(Tv)=L(\lambda v)=\lambda Lv,
$$

so $Lv\in E_\lambda(S)$. Therefore the image of each eigenspace $E_\lambda(T)$ with $|\lambda|=r$ lies in $E_\lambda(S)$, and taking sums gives the claimed inclusion.

<!-- lean: GlobalTheory.WeilDeligne.mem_absSpace_iff -->
If $e:V\to W$ is a linear equivalence intertwining $T$ and $S$, meaning $e(Tv)=S(e(v))$ for all $v$, then for every $r$ and every $v\in V$,

$$
e(v)\in\mathcal A_r(S)\quad\Longleftrightarrow\quad v\in\mathcal A_r(T).
$$

The forward implication follows by applying the previous inclusion to the inverse equivalence $e^{-1}$; the reverse implication is the direct inclusion for $e$.

### Absolute eigenspaces of diagonal operators

<!-- lean: GlobalTheory.WeilDeligne.mem_absSpace_diagEnd -->
Let $I$ be finite, let $c:I\to\mathbb C$, and let $D_c$ be the diagonal operator on $\mathbb C^I$. For every real $r$ and every vector $v\in\mathbb C^I$,

$$
v\in\mathcal A_r(D_c)
\quad\Longleftrightarrow\quad
\forall i\in I,\quad |c(i)|\neq r\implies v(i)=0.
$$

In other words, $\mathcal A_r(D_c)$ is the coordinate subspace spanned by those coordinate axes for which $|c(i)|=r$. The proof uses the finite decomposition of $v$ as a sum of its coordinate vectors. If $v\in\mathcal A_r(D_c)$, then each coordinate projection kills every eigenspace with eigenvalue different from $c(i)$, so $v(i)=0$ whenever $|c(i)|\neq r$. Conversely, if all such coordinates vanish, then $v$ is a finite sum of coordinate vectors whose eigenvalues have modulus $r$, hence lies in $\mathcal A_r(D_c)$.

## Pure pairs

<!-- lean: GlobalTheory.WeilDeligne.IsPurePair -->
Let $q$ be a real parameter, and let $T$ and $N$ be endomorphisms of a complex vector space $V$. The pair $(T,N)$ is called $q$-pure if the following two conditions hold.

First,

$$
\sum_{j\in\mathbb Z}\mathcal A_{q^{j/2}}(T)=V.
$$

Second, for every integer $k\ge 0$, the power $N^k$ maps

$$
\mathcal A_{q^{-k/2}}(T)
$$

bijectively onto

$$
\mathcal A_{q^{k/2}}(T).
$$

Thus the absolute eigenspaces of $T$ at the geometric radii $q^{j/2}$ span the whole space, and the powers of $N$ move the layer at radius $q^{-k/2}$ bijectively to the layer at radius $q^{k/2}$.

### Invariance under linear equivalence

<!-- lean: GlobalTheory.WeilDeligne.IsPurePair.of_equiv -->
Let $e:V\to W$ be a linear equivalence, let $T$ and $N$ be endomorphisms of $V$, and let $S$ and $M$ be endomorphisms of $W$. Suppose that $e$ intertwines both pairs:

$$
e(Tv)=S(e(v)),\qquad e(Nv)=M(e(v))
$$

for every $v\in V$. If $(T,N)$ is $q$-pure, then $(S,M)$ is $q$-pure.

Indeed, by induction on $k$,

$$
e(N^k v)=M^k(e(v))
$$

for every $k\ge 0$. For the first pure-pair condition, the equality $\sum_j \mathcal A_{q^{j/2}}(T)=V$ and the inclusion $e(\mathcal A_{q^{j/2}}(T))\subseteq \mathcal A_{q^{j/2}}(S)$ show that the corresponding sum for $S$ is all of $W$. For the second condition, the equivalence $e$ identifies the domain and codomain layers of $N^k$ with those of $M^k$, and the intertwining identity transfers injectivity and surjectivity of $N^k$ to $M^k$.

## The coordinate shift and the main construction

<!-- lean: GlobalTheory.WeilDeligne.shiftEnd -->
For a natural number $n$, let $N_n$ be the endomorphism of $\mathbb C^n$ defined, for $i\in\{0,\dots,n-1\}$, by
<!-- lean: GlobalTheory.WeilDeligne.shiftEnd_apply -->

$$
(N_n v)(i)=
\begin{cases}
v(i-1), & i\ge 1,\\
0, & i=0.
\end{cases}
$$

Thus $N_n$ shifts coordinates one step upward in the index and kills the first output coordinate.

<!-- lean: GlobalTheory.WeilDeligne.shiftEnd_pow_apply -->
The iterates of $N_n$ are given by

$$
(N_n^k v)(i)=
\begin{cases}
v(i-k), & k\le i,\\
0, & k>i,
\end{cases}
$$

for every $k\ge 0$.

<!-- lean: GlobalTheory.WeilDeligne.isNilpotent_shiftEnd -->
In particular, $N_n^n=0$, so $N_n$ is nilpotent.

<!-- lean: GlobalTheory.WeilDeligne.shiftEnd_ne_zero -->
If $n\ge 2$, then $N_n$ is not the zero operator: for the all-ones vector $v$, we have $(N_n v)(0)=0$ and $(N_n v)(1)=1$, since $1\ge 1$ and $v(0)=1$. Hence $N_n v$ is nonzero, whereas the zero operator sends $v$ to the zero vector.

### Construction of a pure pair

<!-- lean: GlobalTheory.WeilDeligne.isPurePair_diagEnd_shiftEnd -->
Let $q>1$ be real, let $n$ be a natural number, and let $c_0,\dots,c_{n-1}\in\mathbb C$ satisfy

$$
|c_i|=q^{\,i-(n-1)/2}
$$

for $i=0,\dots,n-1$. Let $D_c$ be the diagonal operator on $\mathbb C^n$ with eigenvalues $c_i$, and let $N_n$ be the coordinate shift. Then $(D_c,N_n)$ is a $q$-pure pair.

The proof first computes the absolute eigenspaces of $D_c$. For $j\in\mathbb Z$, the membership criterion for diagonal operators gives

$$
v\in\mathcal A_{q^{j/2}}(D_c)
\quad\Longleftrightarrow\quad
\forall i,\quad |c_i|\neq q^{j/2}\implies v(i)=0.
$$

Using $|c_i|=q^{i-(n-1)/2}$ and the fact that $q>1$ makes real powers injective, the condition $|c_i|=q^{j/2}$ is equivalent to

$$
2i+1-n=j.
$$

Hence

$$
v\in\mathcal A_{q^{j/2}}(D_c)
\quad\Longleftrightarrow\quad
\forall i,\quad 2i+1-n\neq j\implies v(i)=0.
$$

Thus each absolute eigenspace $\mathcal A_{q^{j/2}}(D_c)$ is either zero or the coordinate axis corresponding to the unique index $i$ satisfying $2i+1-n=j$.

For the first pure-pair condition, every coordinate index $i$ occurs for the choice $j=2i+1-n$. Therefore every standard coordinate vector lies in one of the absolute eigenspaces $\mathcal A_{q^{j/2}}(D_c)$, and these eigenspaces span all of $\mathbb C^n$.

For the second condition, fix $k\ge 0$. The domain layer is

$$
\mathcal A_{q^{-k/2}}(D_c),
$$

which is the coordinate axis for the index $i$ satisfying $2i+1-n=-k$, if such an index exists. The codomain layer is

$$
\mathcal A_{q^{k/2}}(D_c),
$$

which is the coordinate axis for the index $i'$ satisfying $2i'+1-n=k$. These two layers are simultaneously zero or one-dimensional. In the nonzero case their indices satisfy $i'=i+k$. By the power formula for $N_n$,

$$
N_n^k(e_i)=e_{i+k}=e_{i'},
$$

so $N_n^k$ maps the domain axis bijectively onto the codomain axis. If both layers are zero, the zero map between zero spaces is the unique bijection. Therefore $N_n^k$ maps $\mathcal A_{q^{-k/2}}(D_c)$ bijectively onto $\mathcal A_{q^{k/2}}(D_c)$ for every $k\ge 0$. This proves that $(D_c,N_n)$ is $q$-pure.
