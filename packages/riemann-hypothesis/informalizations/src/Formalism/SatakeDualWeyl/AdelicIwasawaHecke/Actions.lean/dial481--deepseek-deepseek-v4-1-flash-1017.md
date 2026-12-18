---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Actions.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Over a commutative ring, matrix multiplication controls three related actions: the standard action of invertible matrices, its finite tensor powers, and the polynomial action by linear substitution. The main technical point is that composing two linear substitutions gives substitution by the product of the two matrices in reversed order. From this and the identity substitution, the polynomial action is shown to be multiplicative and unital. The standard action is multiplicative by associativity of matrix-vector multiplication, and the tensor action inherits multiplicativity factorwise from the standard action. 

Throughout, let $O$ be a commutative ring and let $I$ be a finite index set with decidable equality. Let $O[X_i : i\in I]$ be the polynomial ring in variables indexed by $I$. For an $I\times I$ matrix $M$ over $O$, define the $O$-algebra endomorphism $L_M$ of $O[X_i : i\in I]$ by
$$L_M(X_i)=\sum_{j\in I} M_{i j}X_j .$$
This is the linear substitution determined by $M$. Let $\mathrm{Id}_I$ denote the identity matrix, and let $G$ be the group of invertible $I\times I$ matrices over $O$. In all compositions below, $(F\circ H)(x)=F(H(x))$, so the right-hand map is applied first.

**Lemma 1 (Composition of linear substitutions).** For all $I\times I$ matrices $M,N$ over $O$,
$$L_M\circ L_N=L_{N M}.$$
Here the matrix product is $N M$, not $M N$.

*Proof.* It suffices to check on the polynomial generators $X_i$, since both sides are $O$-algebra homomorphisms and the variables generate the polynomial algebra. We compute
$$(L_M\circ L_N)(X_i)
=L_M\!\left(\sum_{j\in I} N_{i j}X_j\right)
=\sum_{j\in I} N_{i j}\sum_{l\in I} M_{j l}X_l
=\sum_{l\in I}\left(\sum_{j\in I} N_{i j}M_{j l}\right)X_l
=L_{N M}(X_i).
$$
The finiteness of $I$ is used to interchange the finite sums, and commutativity of $O$ ensures that the coefficients behave as required in the polynomial algebra. $\square$

**Lemma 2 (Identity substitution).** The linear substitution $L_{\mathrm{Id}_I}$ for the identity matrix is the identity:
$$L_{\mathrm{Id}_I}=\mathrm{id}.$$

*Proof.* On a generator $X_i$,
$$L_{\mathrm{Id}_I}(X_i)=\sum_{j\in I}\delta_{i j}X_j=X_i,$$
where $\delta_{i j}$ is the Kronecker delta. Since the generators determine an $O$-algebra homomorphism, the claim follows. $\square$

**Theorem 3 (Standard action is multiplicative).** For $g\in G$, let $S_g:O^I\to O^I$ be the standard $O$-linear action given by matrix-vector multiplication, $S_g(v)=gv$. For all $g,h\in G$,
$$S_{g h}=S_g\circ S_h,\qquad S_{\mathrm{Id}_I}=\mathrm{id}.$$

*Proof.* The first identity is associativity of matrix-vector multiplication: applying $h$ and then $g$ is the same as applying the product $g h$. The second identity is the fact that the identity matrix acts as the identity map. Invertibility only places $g$ and $h$ in the matrix group; the algebraic identities themselves use the ring structure of $O$ and the finite index set $I$. $\square$

**Theorem 4 (Tensor action is multiplicative).** For every natural number $k$ and $g\in G$, let $T_k(g)$ be the $O$-linear endomorphism of the $k$-fold tensor power $\bigotimes_O^k O^I$ acting as $S_g$ on each tensor factor. For all $g,h\in G$,
$$T_k(g h)=T_k(g)\circ T_k(h),\qquad T_k(\mathrm{Id}_I)=\mathrm{id}.$$

*Proof.* The tensor action is defined factorwise from the standard action. Functoriality of the tensor product gives the composition identity once it holds on each tensor factor, and on each factor it is exactly Theorem 3 applied to $g$ and $h$. For the identity element, each factor is the identity by the identity part of Theorem 3, and the tensor product of identity maps is the identity map. The factor index set has size $k$, hence is finite, so the tensor construction is the usual finite tensor power. $\square$

**Theorem 5 (Polynomial action is multiplicative).** For $g\in G$, let $P_g=L_{g^{-1}}$ be the $O$-algebra endomorphism of $O[X_i : i\in I]$ given by linear substitution by $g^{-1}$. For all $g,h\in G$,
$$P_{g h}=P_g\circ P_h,\qquad P_{\mathrm{Id}_I}=\mathrm{id}.$$

*Proof.* The polynomial action is built from linear substitution. After unfolding its definition, the first identity reduces to the composition law of Lemma 1 applied to the inverse matrices. The inverse reversal $(g h)^{-1}=h^{-1}g^{-1}$ changes the order of the factors, and multiplication of invertible matrices agrees with multiplication of their underlying matrices. The second identity follows from $\mathrm{Id}_I^{-1}=\mathrm{Id}_I$ together with the identity substitution Lemma 2. The same commutative-ring and finite-index hypotheses as above are used throughout. $\square$

Thus the standard, tensor, and polynomial actions are all unital and compatible with multiplication, with the polynomial case relying on the reversed-order composition law for linear substitutions.
