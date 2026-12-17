---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IrreducibleCharacterLinearOrInducedAbelianByPrim.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a linear-or-induced dichotomy for irreducible characters of finite groups that are abelian by a prime-power group. The central idea is to use the stabilizer of a weight character on any normal subgroup whose image under the representation is commutative: either this stabilizer is proper and the character is induced from it, or it is the whole group, in which case that normal subgroup acts by scalars and a group-theoretic commutation criterion forces the whole representation to have commutative image. Algebraic closure then supplies a common eigenvector, and irreducibility forces the representation to be one-dimensional.

Let $L$ be a field and $G$ a group. A class function $\chi:G\to L$ is a character over $L$ if there are $n\ge 0$ and a representation $\rho:G\to \mathrm{GL}_n(L)$ such that $\chi(g)=\operatorname{tr}\rho(g)$ for all $g\in G$. It is an irreducible character if such a representation can be chosen irreducible. A linear character is a homomorphism $\alpha:G\to L^\times$, regarded as a function $G\to L$.

A finite group $G$ satisfies the abelian-by-prime-power condition if there are a prime $p$ and a normal abelian subgroup $A\triangleleft G$ such that for every $g\in G$ there is an integer $r\ge 0$ with $g^{p^r}\in A$. Equivalently, since $G$ is finite, the quotient $G/A$ is a $p$-group.

For a finite subgroup $S\le G$ and a function $\psi:S\to L$, extend $\psi$ by zero outside $S$, and define the induced class function by

$$
\operatorname{Ind}_S^G\psi(g)
=
\frac{1}{|S|}\sum_{x\in G}\dot\psi(x^{-1}gx),
$$

where $\dot\psi$ denotes the zero extension. The factor $|S|$ is inverted in $L$; in the main theorem $L$ has characteristic zero, so this is legitimate.

<!-- lean: GlobalTheory.BI.weightStabiliser -->
Let $B\triangleleft G$ be a normal subgroup and let $\mu:B\to L^\times$ be a multiplicative character. The weight stabilizer of $\mu$ is

$$
\operatorname{Stab}_G(\mu)
=
\{g\in G:\mu(g^{-1}bg)=\mu(b)\text{ for all }b\in B\}.
$$

Because $B$ is normal, the conjugate $g^{-1}bg$ again lies in $B$, so this condition is meaningful. This set is a subgroup of $G$: the identity clearly stabilizes $\mu$; if $g,h$ stabilize $\mu$, then

$$
(gh)^{-1}b(gh)=h^{-1}(g^{-1}bg)h,
$$

and normality of $B$ together with the stabilizing properties of $g$ and $h$ shows that the value of $\mu$ is unchanged; finally, if $g$ stabilizes $\mu$, then applying the defining relation to $c=gbg^{-1}\in B$ shows that $g^{-1}$ also stabilizes $\mu$.

<!-- lean: GlobalTheory.BI.nontrivial_of_isIrreducible -->
We also use the elementary fact that an irreducible representation $\rho$ on an $L$-vector space $V$ has nontrivial (nonzero) underlying space. Indeed, irreducibility means that the lattice of subrepresentations of $\rho$ is simple and in particular nontrivial, so there exist two distinct subrepresentations $x\neq y$. If $V$ were a subsingleton, it would have only one submodule, forcing $x$ and $y$ to have the same underlying submodule and hence $x=y$, a contradiction.

<!-- lean: GlobalTheory.BI.irrChar_linear_or_induced -->
Now let $L$ be a field of characteristic $0$ which is algebraically closed, let $G$ be a finite group satisfying the abelian-by-prime-power condition, and let $\chi:G\to L$ be an irreducible character. Then either there exists a linear character $\alpha:G\to L^\times$ such that

$$
\chi(g)=\alpha(g)\qquad(g\in G),
$$

or there exist a proper subgroup $T<G$ and a character $\psi:T\to L$ such that

$$
\chi=\operatorname{Ind}_T^G\psi.
$$

For the proof, choose an irreducible finite-dimensional representation $\rho$ of $G$ over $L$ whose character is $\chi$. If $\chi$ is already induced from a proper subgroup by some character, the second alternative holds. Assume therefore that no such proper induced expression exists. We will show that $\chi$ is linear.

First we prove that the operators $\rho(a)$ and $\rho(b)$ commute for all $a,b\in G$. By the abelian-by-prime-power commutation criterion, it suffices to show that for every normal subgroup $B\triangleleft G$ whose image $\rho(B)$ is commutative (meaning $\rho(a)\rho(b)=\rho(b)\rho(a)$ for all $a,b\in B$), every operator $\rho(b)$ with $b\in B$ commutes with $\rho(g)$ for all $g\in G$. Let $B\triangleleft G$ be such a normal subgroup. Since $G$ is finite, $B$ is finite, and the operators $\rho(b)$ for $b\in B$ commute with one another by hypothesis. Since $L$ is algebraically closed and the underlying space is nontrivial, these commuting operators have a common eigenvector $v\neq 0$: there is a multiplicative character $\beta:B\to L^\times$ such that

$$
\rho(b)v=\beta(b)v\qquad(b\in B).
$$

Let $T=\operatorname{Stab}_G(\beta)$. The standard imprimitivity construction for the weight $\beta$ produces a nonzero idempotent projection $e$ whose image is the $\beta$-isotypic part and whose stabilizer is $T$; applying the induced-character formula to this projection gives a character $\psi:T\to L$ with

$$
\chi=\operatorname{Ind}_T^G\psi.
$$

Here characteristic $0$ is used to invert $|T|$ in the induced-character formula. If $T$ were proper, this would contradict the assumption that $\chi$ is not induced from a proper subgroup. Hence $T=G$.

Therefore the projection $e$ commutes with every $\rho(g)$. Its image is a nonzero invariant subspace. By irreducibility of $\rho$, that image is the whole representation space, and since $e$ is an idempotent, this forces $e=1$. The weight relation for $e$ gives $\rho(b)e=\beta(b)e$ for every $b\in B$; with $e=1$, this becomes

$$
\rho(b)=\beta(b)\operatorname{id}.
$$

Thus every element of $B$ acts by a scalar operator, so $\rho(b)$ commutes with every $\rho(g)$. Since $B$ was an arbitrary normal subgroup with commutative image under $\rho$, the abelian-by-prime-power commutation criterion now implies that $\rho(a)\rho(b)=\rho(b)\rho(a)$ for all $a,b\in G$.

Now the finite commuting family of operators $\rho(g)$, $g\in G$, has a common eigenvector $w\neq 0$ over the algebraically closed field $L$. Thus there is a multiplicative character $\gamma:G\to L^\times$ with

$$
\rho(g)w=\gamma(g)w\qquad(g\in G).
$$

The line $Lw$ is a nonzero invariant subspace. By irreducibility, the whole representation space is $Lw$. Hence each $\rho(g)$ is scalar multiplication by $\gamma(g)$, and therefore

$$
\chi(g)=\operatorname{tr}\rho(g)=\gamma(g)
$$

for all $g\in G$. Thus $\chi$ is a linear character. This proves the dichotomy.
