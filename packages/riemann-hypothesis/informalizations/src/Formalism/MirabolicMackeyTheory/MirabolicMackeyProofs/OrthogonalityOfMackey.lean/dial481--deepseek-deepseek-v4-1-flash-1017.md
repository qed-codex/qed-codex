---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/OrthogonalityOfMackey.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Mackey orthogonality theorem: for a finite group acting linearly on a vector space over a number field, a finite subgroup, and a function from the group to the ring of integers satisfying Mackey’s condition, every vector in the simultaneous eigenspace for the subgroup is annihilated by a certain weighted sum over the subgroup conjugated by an element outside it. The central idea is to compare two reindexings of the same sum: one using multiplication by a subgroup element chosen by Mackey’s condition, and one using conjugation by an outside element. Their difference gives a nonzero scalar multiple of the desired sum, so the sum must vanish.

Let $K$ be a field that is a number field and carries a star-ring structure, let $Z$ be a $K$-vector space, let $P$ be a finite group, and let $\rho$ be a $K$-linear representation of $P$ on $Z$. Let $U\le P$ be a finite subgroup, and let $\psi:P\to\mathcal O_K$ be a function into the ring of integers of $K$; its values are viewed as scalars in $K$ via the canonical inclusion $\mathcal O_K\subseteq K$. All products of operators are compositions, with the rightmost operator applied first.

We say that $(U,\psi)$ satisfies the Mackey condition if:

1. $\psi(1)=1$;
2. $\psi(uu')=\psi(u)\psi(u')$ for all $u,u'\in U$;
3. for every $h\notin U$, there exists $u\in U$ such that $h^{-1}uh\in U$ and $\psi(h^{-1}uh)\ne \psi(u)$.

For this data, define the Mackey eigenspace
$$
E=\bigcap_{u\in U}\ker\bigl(\rho(u)-\psi(u)I\bigr)\subseteq Z,
$$
where $I$ is the identity operator on $Z$. Thus $z\in E$ exactly when $\rho(u)z=\psi(u)z$ for every $u\in U$.

<!-- lean: Formalism.EigenvalueLevelCeiling.orthogonality_of_mackey -->
**Theorem 1 (Orthogonality for Mackey pairs).** Let $K$ be a field that is a number field with a star-ring structure, let $Z$ be a $K$-vector space, let $P$ be a finite group with a $K$-linear representation $\rho$ on $Z$, let $U\le P$ be a finite subgroup, and let $\psi:P\to\mathcal O_K$. Assume that $(U,\psi)$ satisfies the Mackey condition. If $h\in P\setminus U$ and $z\in E$, then
$$
\sum_{u\in U}\psi(u^{-1})\,\rho(u)\rho(h)z=0.
$$

*Proof.* Let
$$
S=\sum_{u\in U}\psi(u^{-1})\,\rho(u)\rho(h)z.
$$
We prove $S=0$. By the Mackey condition and $h\notin U$, choose $u_0\in U$ such that
$$
w=h^{-1}u_0h\in U
\qquad\text{and}\qquad
\psi(w)\ne \psi(u_0).
$$

Since $z\in E$, for every $v\in U$ we have
$$
\rho(v)z=\psi(v)z.
$$

Consider
$$
A=\sum_{u\in U}\psi(u^{-1})\,\rho(u)\rho(u_0)\rho(h)z.
$$
First, because $\rho(u)\rho(u_0)=\rho(uu_0)$, reindex by $v=uu_0$. Right multiplication by $u_0$ permutes the finite subgroup $U$. For $u=vu_0^{-1}$ we have $u^{-1}=u_0v^{-1}$, and the multiplicativity clause of the Mackey condition gives
$$
\psi(u^{-1})=\psi(u_0v^{-1})=\psi(u_0)\psi(v^{-1}),
$$
since both $u_0$ and $v^{-1}$ lie in $U$. Therefore
$$
A=\psi(u_0)\sum_{v\in U}\psi(v^{-1})\rho(v)\rho(h)z
=\psi(u_0)S.
$$

Second, since $u_0h=hw$, we have
$$
\rho(u_0)\rho(h)=\rho(u_0h)=\rho(hw)=\rho(h)\rho(w).
$$
Using $w\in U$ and the eigenspace relation for $w$,
$$
\rho(u_0)\rho(h)z
=\rho(h)\rho(w)z
=\rho(h)(\psi(w)z)
=\psi(w)\rho(h)z.
$$
Hence, by $K$-linearity of each $\rho(u)$ and commutativity of scalar multiplication in $K$,
$$
A=\sum_{u\in U}\psi(u^{-1})\rho(u)(\psi(w)\rho(h)z)
=\psi(w)\sum_{u\in U}\psi(u^{-1})\rho(u)\rho(h)z
=\psi(w)S.
$$

Thus
$$
(\psi(u_0)-\psi(w))S=A-A=0.
$$
The scalar $\psi(u_0)-\psi(w)$ is nonzero in $K$, because $\psi(u_0)\ne\psi(w)$ in $\mathcal O_K$ and the canonical inclusion $\mathcal O_K\subseteq K$ is injective. Since $K$ is a field, multiplication by a nonzero scalar is injective, so $S=0$. This is exactly the desired identity. ∎
