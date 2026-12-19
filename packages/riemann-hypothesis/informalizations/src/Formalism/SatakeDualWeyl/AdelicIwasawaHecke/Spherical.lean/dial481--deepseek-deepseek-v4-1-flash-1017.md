---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Spherical.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the existence of a normalized spherical function on $\mathrm{GL}_n$ over the completion of a number field at a finite place, and shows that the space of such spherical functions is one-dimensional. The central idea is to combine an elementary Iwasawa decomposition with the well-definedness of a diagonal character $\chi_\Delta$ on Iwasawa cosets.

Fix a number field $F$, a finite place $v$ of $F$, and let $F_v$ be the completion of $F$ at $v$. Let $\lvert\cdot\rvert_v$ be the nonarchimedean absolute value on $F_v$, and let
\[
\mathcal O_v=\{x\in F_v:\lvert x\rvert_v\le 1\}
\]
be its ring of integers. Let $q_v$ be the absolute norm of the prime ideal corresponding to $v$. Let $\mathrm{ord}_v$ be the additive order on $F_v^\times$ normalized by $\lvert x\rvert_v=q_v^{-\mathrm{ord}_v(x)}$, and extend it by $\mathrm{ord}_v(0)=0$. Put $G_v=\mathrm{GL}_n(F_v)$ and let $K_v$ be the image of $\mathrm{GL}_n(\mathcal O_v)$ in $G_v$; thus $K_v$ is the subgroup of integral general linear matrices. A matrix in $G_v$ is upper triangular if its entries below the diagonal are zero.

For a tuple $\alpha=(\alpha_0,\dots,\alpha_{n-1})$ of nonzero complex numbers and an upper triangular matrix $b=(b_{ij})\in G_v$, define
\[
\chi_\Delta(\alpha,b)
=
\prod_{i=0}^{n-1}
\alpha_i^{\mathrm{ord}_v(b_{ii})}
q_v^{-\mathrm{ord}_v(b_{ii})(n-1-2i)/2}.
\]
The exponent of $q_v$ is interpreted as a complex power of the positive real number $q_v$. A function $\varphi:G_v\to\mathbb C$ is spherical for $\alpha$ if
\[
\varphi(bgk)=\chi_\Delta(\alpha,b)\varphi(g)
\]
for every upper triangular $b\in G_v$, every $g\in G_v$, and every $k\in K_v$.

<!-- lean: Formalism.UG.P.spherical_iwasawa -->
**Theorem 1 (Iwasawa decomposition over a finite place).** For every $g\in G_v$, there exist an upper triangular matrix $b\in G_v$ and an integral matrix $k\in K_v$ such that
\[
g=bk.
\]

Proof. We use two elementary facts about right multiplication by matrices in $K_v$. First, if a matrix is obtained from the identity by adding to each column $j\ne r$ an $\mathcal O_v$-multiple of column $r$, then it belongs to $K_v$; its inverse is the same operation with the negatives of the coefficients. Second, suppose a matrix $M$ has zeros below the diagonal in every row strictly below a row $i_0$. We can multiply $M$ on the right by an element of $K_v$ to clear row $i_0$ below the diagonal without disturbing the rows below $i_0$. Indeed, if row $i_0$ is already zero below the diagonal, take $k=1$. Otherwise choose $p\le i_0$ for which $\lvert M_{i_0,p}\rvert_v$ is maximal. If the diagonal entry does not already have maximal size, add column $p$ to column $i_0$; this makes the new diagonal pivot have maximal size. Then for each $j<i_0$, subtract $(M_{i_0,j}/M_{i_0,i_0})$ times column $i_0$ from column $j$. The quotient lies in $\mathcal O_v$ because the pivot has maximal absolute value, so this operation belongs to $K_v$. The rows below $i_0$ are unaffected because all entries there in columns at most $i_0$ are already zero.

Now let $r=0,1,\dots,n$. We claim there is $k_r\in K_v$ such that $(gk_r)_{ij}=0$ whenever $i\ge n-r$ and $j<i$. For $r=0$ take $k_0=1$. If the claim holds for $r<n$, apply the clearing fact to $M=gk_r$ and $i_0=n-r-1$. The induction hypothesis gives the required zeros in all rows strictly below $i_0$, so the clearing fact produces $k'\in K_v$ such that $gk_rk'$ has zeros below the diagonal in rows $i\ge n-r-1$. Set $k_{r+1}=k_rk'$. At $r=n$, the matrix $b=gk_n$ is upper triangular. Since $K_v$ is a subgroup, $k=k_n^{-1}\in K_v$, and $g=bk$. This proves the decomposition.

<!-- lean: Formalism.UG.P.spherical_wd -->
**Theorem 2 (Well-definedness of the diagonal character on Iwasawa cosets).** Let $\alpha_i\ne0$ for all $i$. Suppose $b,b'\in G_v$ are upper triangular, $k,k'\in K_v$, and
\[
bk=b'k'.
\]
Then
\[
\chi_\Delta(\alpha,b)=\chi_\Delta(\alpha,b').
\]

Proof. From $bk=b'k'$ we get
\[
b'^{-1}b=k'k^{-1}.
\]
The right-hand side lies in $K_v$ because $K_v$ is a subgroup. The left-hand side is upper triangular because the inverse of an upper triangular matrix is upper triangular and the product of upper triangular matrices is upper triangular. Let $u=b'^{-1}b$. Then $b=b'u$, and $u$ is both upper triangular and integral.

A direct calculation from the product formula shows that $\chi_\Delta$ is multiplicative on upper triangular matrices:
\[
\chi_\Delta(\alpha,b'u)=\chi_\Delta(\alpha,b')\chi_\Delta(\alpha,u).
\]
Here the hypothesis $\alpha_i\ne0$ is used so that the integer powers and the addition law for exponents are valid for negative orders as well. Also, for any upper triangular $u\in K_v$, we have $\chi_\Delta(\alpha,u)=1$: since $u\in\mathrm{GL}_n(\mathcal O_v)$ and is upper triangular, its determinant is the product of its diagonal entries; the determinant is a unit in $\mathcal O_v$, and $\mathcal O_v$ is local, so each diagonal entry $u_{ii}$ is a unit in $\mathcal O_v$. Hence $\mathrm{ord}_v(u_{ii})=0$, and every factor in the product defining $\chi_\Delta(\alpha,u)$ is $1$. Therefore
\[
\chi_\Delta(\alpha,b)
=
\chi_\Delta(\alpha,b')\chi_\Delta(\alpha,u)
=
\chi_\Delta(\alpha,b').
\]
This proves well-definedness.

<!-- lean: Formalism.UG.P.exists_spherical_function -->
**Theorem 3 (Existence and uniqueness up to scalar of a normalized spherical function).** For every number field $F$, every finite place $v$, every natural number $n$, and every tuple $\alpha=(\alpha_0,\dots,\alpha_{n-1})$ with $\alpha_i\ne0$ for all $i$, there exists a function $\varphi:G_v\to\mathbb C$ such that:
1. $\varphi$ is spherical for $\alpha$;
2. $\varphi(1)=1$;
3. for every spherical function $\psi:G_v\to\mathbb C$, one has
\[
\psi(g)=\psi(1)\varphi(g)
\]
for all $g\in G_v$.

Proof. For each $g\in G_v$, choose by Theorem 1 an Iwasawa decomposition
\[
g=b_gk_g
\]
with $b_g$ upper triangular and $k_g\in K_v$. Define
\[
\varphi(g)=\chi_\Delta(\alpha,b_g).
\]
Theorem 2 shows that this definition is independent of the chosen decomposition.

If $b\in G_v$ is upper triangular and $k\in K_v$, then
\[
bgk=(bb_g)(k_gk)
\]
is again an Iwasawa decomposition: $bb_g$ is upper triangular and $k_gk\in K_v$. Hence, using the multiplicativity of $\chi_\Delta$ on upper triangular matrices,
\[
\varphi(bgk)
=
\chi_\Delta(\alpha,bb_g)
=
\chi_\Delta(\alpha,b)\chi_\Delta(\alpha,b_g)
=
\chi_\Delta(\alpha,b)\varphi(g).
\]
Thus $\varphi$ is spherical for $\alpha$.

Taking $g=1$ and the decomposition $1=1\cdot1$ gives
\[
\varphi(1)=\chi_\Delta(\alpha,1)=1.
\]
Finally, let $\psi:G_v\to\mathbb C$ be any spherical function. For $g=b_gk_g$, applying the defining equivariance of $\psi$ with $b=b_g$, $g=1$, and $k=k_g$ gives
\[
\psi(g)=\psi(b_gk_g)=\chi_\Delta(\alpha,b_g)\psi(1)=\psi(1)\varphi(g).
\]
Therefore every spherical function is a scalar multiple of $\varphi$, and the scalar is its value at the identity. This completes the proof.
