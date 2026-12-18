---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaE.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is an Iwasawa upper-triangular form for $\sigma$-unitary matrices over a discretely valued field: every such matrix can be multiplied on the left by an integral $\sigma$-unitary matrix so that the product is upper triangular. The proof triangularizes one column at a time. At each step one chooses a pivot of maximal valuation in a symmetric interval of indices and performs an elementary unitary elimination; after triangularizing the first $\lfloor n/2\rfloor$ columns, unitarity forces the remaining entries below the diagonal to vanish.

## Setting and notation

Let $L$ be a field with a discrete valuation $v$ taking values in the multiplicative integers together with a zero value. Thus $v(x)\le 1$ means that $x$ is integral, and the integral elements form the valuation ring. Let $\sigma\colon L\to L$ be a ring homomorphism satisfying $\sigma(\sigma(x))=x$ for all $x$ and $v(\sigma(x))=v(x)$ for all $x$; thus $\sigma$ is a valuation-preserving involution.

Fix $n\ge 0$. Identify an index $i\in\{0,\ldots,n-1\}$ with its numerical value, and write $\operatorname{rev}i=n-1-i$. Let $J$ be the anti-identity matrix
$$J_{ij}=\begin{cases}1,& i+j+1=n,\\0,& i+j+1\ne n.\end{cases}$$
For a matrix $A\in M_n(L)$, define the $\sigma$-transpose $A^\star$ by $(A^\star)_{ij}=\sigma(A_{ji})$. We call $A$ $\sigma$-unitary if
$$A^\star J A=J.$$
We call $A$ integral if $v(A_{ij})\le 1$ for all $i,j$. Let $\mathcal K$ be the set of matrices that are both integral and $\sigma$-unitary.

For a natural number $r$, say that $A$ has its first $r$ columns upper triangular if $A_{ij}=0$ whenever $j<r$ and $i>j$. For $r=n$ this is the usual upper-triangular condition: all entries below the main diagonal vanish.

<!-- lean: Formalism.UG.P.fIwasawa_tri_succ_of_max_pivot -->
**Lemma 1 (Advancing triangularity at a maximal pivot).** Let $M\in M_n(L)$ be $\sigma$-unitary. Let $r$ be a natural number, and let $\rho$ be the index with value $r$. Suppose that the first $r$ columns of $M$ are upper triangular, that $\rho<\operatorname{rev}\rho$, that $M_{\rho\rho}\ne 0$, and that
$$v(M_{i\rho})\le v(M_{\rho\rho})$$
for every index $i$ with $\rho\le i\le \operatorname{rev}\rho$. Then there exists $U\in\mathcal K$ such that $UM$ has its first $r+1$ columns upper triangular.

**Proof.** Put $p=M_{\rho\rho}$. Since $M$ is $\sigma$-unitary and its first $r$ columns are upper triangular, the column-zero property for such matrices gives
$$M_{i\rho}=0\qquad\text{for all }i>\operatorname{rev}\rho.$$
This is obtained by expanding the unitary equation $M^\star J M=J$ and using the zeros in the columns of index $<r$.

Define a vector $z$ by
$$z_t=\begin{cases}
-\dfrac{M_{t\rho}}{p},& \rho<t<\operatorname{rev}\rho,\\
0,& \text{otherwise}.
\end{cases}$$
Thus $M_{t\rho}=-p\,z_t$ for $\rho<t<\operatorname{rev}\rho$. Let $e$ be the standard basis vector at the index $\operatorname{rev}\rho$, and let $H$ be the sesquilinear form
$$H(u,w)=\sum_j \sigma(u_{\operatorname{rev}j})\,w_j.$$
Set $S=H(z,z)$. Expanding the $(\rho,\rho)$-entry of the unitary equation $M^\star J M=J$ and using the support of $z$ gives, with $q=M_{\operatorname{rev}\rho,\rho}$,
$$ \sigma(q)p+\sigma(p)q+\sigma(p)pS=0. $$
Define
$$c=-S-\frac{q}{p}.$$
The involution hypothesis gives $\sigma(S)=S$, and the identity above gives $c+\sigma(c)+S=0$.

Now define a linear map $U$ on column vectors by
$$ U w=w+z\,H(e,w)+e\bigl(c\,H(e,w)-H(z,w)\bigr). $$
A direct calculation using $H(e,e)=H(e,z)=H(z,e)=0$ and $H(z,z)=S$ gives
$$ U^\star J U=J+(c+\sigma(c)+S)E_{\rho,\rho}, $$
where $E_{\rho,\rho}$ is the matrix unit with a single $1$ in position $(\rho,\rho)$. Since $c+\sigma(c)+S=0$, $U$ is $\sigma$-unitary.

For integrality, the maximality hypothesis gives $v(z_t)\le 1$ for all $t$: on the interval $\rho<t<\operatorname{rev}\rho$ this is $v(M_{t\rho}/p)\le 1$, and outside the interval $z_t=0$. The valuation-preserving hypothesis gives $v(\sigma(z_t))=v(z_t)$, so $v(S)\le 1$. Also $v(q/p)\le 1$ by maximality at $i=\operatorname{rev}\rho$. Hence $v(c)\le 1$. The entries of $e$ are $0$ or $1$, so the formula for $U$ shows that $U$ is integral. Thus $U\in\mathcal K$.

It remains to check triangularity. For a column $j<r$, the triangularity of $M$ and the support of $z$ imply $H(e,M_{\bullet j})=H(z,M_{\bullet j})=0$, so $U$ fixes that column; hence the zeros below the diagonal in columns $<r$ persist. For the column $\rho$, write $w=M_{\bullet\rho}$. Then
$$ U w=w+p z+e(cp+pS). $$
If $\rho<i<\operatorname{rev}\rho$, then $w_i=-p z_i$ and $e_i=0$, so $(Uw)_i=0$. If $i=\operatorname{rev}\rho$, then $w_i=q$, $z_i=0$, and $e_i=1$, so
$$(Uw)_i=q+p(c+S)=q+p\left(-S-\frac{q}{p}+S\right)=0.$$
If $i>\operatorname{rev}\rho$, then $w_i=0$, $z_i=0$, and $e_i=0$, so again $(Uw)_i=0$. Therefore $UM$ has its first $r+1$ columns upper triangular. This proves the lemma.

<!-- lean: Formalism.UG.P.fIwasawa_reduce -->
**Theorem 2 (Reduction to column-triangular form).** Let $M\in M_n(L)$ be $\sigma$-unitary. For every natural number $r$ with $2r\le n$, there exists $K\in\mathcal K$ such that $KM$ has its first $r$ columns upper triangular.

**Proof.** Induct on $r$. For $r=0$ the condition is vacuous, and the identity matrix lies in $\mathcal K$. Suppose $2(r+1)\le n$ and the result is known for $r$. Choose $K_1\in\mathcal K$ such that $M_1=K_1M$ has its first $r$ columns upper triangular. Since $2(r+1)\le n$, the index $\rho=r$ satisfies $\rho<\operatorname{rev}\rho$.

The maximal-pivot lemma for this Iwasawa development, using the valuation-preserving involution, supplies $K_2\in\mathcal K$ such that $M_2=K_2M_1$ still has its first $r$ columns upper triangular, the entry $(M_2)_{\rho\rho}$ is nonzero, and
$$v((M_2)_{i\rho})\le v((M_2)_{\rho\rho})$$
for all $\rho\le i\le\operatorname{rev}\rho$. Applying Lemma 1 to $M_2$ gives $K_3\in\mathcal K$ such that $M_3=K_3M_2$ has its first $r+1$ columns upper triangular.

Set $K=K_3K_2K_1$. The product of integral $\sigma$-unitary matrices is again integral and $\sigma$-unitary: the unitary condition is multiplicative, and the valuation ring is closed under addition and multiplication. The matrix $K$ acts by applying $K_1$ first, then $K_2$, then $K_3$, and
$$ KM=K_3\bigl(K_2(K_1M)\bigr)=M_3 $$
has the required triangularity. This completes the induction.

<!-- lean: Formalism.UG.P.fIwasawa_upper -->
**Theorem 3 (Iwasawa upper-triangular form).** Let $M\in M_n(L)$ be $\sigma$-unitary. Then there exists $K'\in\mathcal K$ such that $K'M$ is upper triangular.

**Proof.** Apply Theorem 2 with $r=\lfloor n/2\rfloor$. Since $2\lfloor n/2\rfloor\le n$, we obtain $K'\in\mathcal K$ such that $N=K'M$ has its first $\lfloor n/2\rfloor$ columns upper triangular. The matrix $N$ is $\sigma$-unitary because $K'$ and $M$ are $\sigma$-unitary.

We show that every entry of $N$ below the main diagonal vanishes. Let $i>j$. If $j<\lfloor n/2\rfloor$, then $N_{ij}=0$ by the column-triangularity of $N$. If $j\ge\lfloor n/2\rfloor$, then $i>j$ implies $\operatorname{rev}i<\lfloor n/2\rfloor$. We use the row-zero property for $\sigma$-unitary matrices: if a $\sigma$-unitary matrix has its first $s$ columns upper triangular, then for every index $a$ with $\operatorname{rev}a<s$, the row $a$ vanishes in all columns $j<a$. Applying this with $a=i$ and $s=\lfloor n/2\rfloor$ gives $N_{ij}=0$. Thus all entries below the diagonal of $N$ are zero, so $N$ is upper triangular.
