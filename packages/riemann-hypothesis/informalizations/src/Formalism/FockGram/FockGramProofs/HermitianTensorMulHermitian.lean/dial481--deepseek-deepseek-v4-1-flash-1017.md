---
module: "src/Formalism/FockGram/FockGramProofs/HermitianTensorMulHermitian.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Over a commutative ring with involution, the tensor product of two sesquilinear forms has three basic properties: it evaluates on elementary tensors as the product of the values of the two forms; its Gram matrix on a product family is the Kronecker product of the factor Gram matrices, with the corresponding determinant formula; and it inherits Hermitian symmetry from the two factors. The central idea is to reduce computations to elementary tensors and then use multiplicativity of the product and antimultiplicativity of the involution.

**Setting.** Let $R$ be a commutative ring with involution $r\mapsto r^*$. Let $M_1$ and $M_2$ be $R$-modules. Let $B_1$ and $B_2$ be sesquilinear forms on $M_1$ and $M_2$, respectively: additive and conjugate-linear in the first variable, and additive and linear in the second. Define the $R$-bilinear map $\texttt{tensorFunctional}:(M_1\to_R R)\times(M_2\to_R R)\to (M_1\otimes_R M_2\to_R R)$ sending $(\varphi_1,\varphi_2)$ to the composite of $\varphi_1\otimes\varphi_2:M_1\otimes_R M_2\to R\otimes_R R$ with the multiplication isomorphism $R\otimes_R R\xrightarrow{\sim} R$, so that $\texttt{tensorFunctional}(\varphi_1,\varphi_2)(y_1\otimes y_2)=\varphi_1(y_1)\varphi_2(y_2)$. Let $H=\texttt{htmul}\,B_1\,B_2 : (M_1\otimes_R M_2)\to_R^\star (M_1\otimes_R M_2\to_R R)$ be the tensor-product sesquilinear form on $M_1\otimes_R M_2$ obtained by lifting the conjugate-bilinear assignment $(x_1,x_2)\mapsto \texttt{tensorFunctional}(B_1(x_1), B_2(x_2))$ to $M_1\otimes_R M_2$. A sesquilinear form $B$ is Hermitian, in the source’s symmetric sense, if $B(x,y)^*=B(y,x)$ for all $x,y$.

**Lemma (evaluation on elementary tensors).** For all $x_1,y_1\in M_1$ and $x_2,y_2\in M_2$,
$$H(x_1\otimes x_2,y_1\otimes y_2)=B_1(x_1,y_1)B_2(x_2,y_2).$$
This is the defining computation of `htmul`; the ring, star-ring, and module structures make the tensor product and the two forms available. This evaluation formula is the key input for the other two results.

**Theorem (Gram matrices and determinants).** Let $I_1$ and $I_2$ be finite index sets with decidable equality. For any sesquilinear form $B$ and family $w:I\to M$, let $\mathrm{sgram}(B, w)$ denote the Gram matrix with $(i,k)$-entry $B(w_i, w_k)$. Let $u:I_1\to M_1$ and $v:I_2\to M_2$ be families. Put $K_1=\mathrm{sgram}(B_1, u)$, $K_2=\mathrm{sgram}(B_2, v)$, and let $G=\mathrm{sgram}\bigl(H, p\mapsto u_{p_1}\otimes v_{p_2}\bigr)$ be the Gram matrix on $I_1\times I_2$. Then
$$G = K_1 \otimes_{\mathrm{Kron}} K_2,$$
where the Kronecker product is formed using multiplication in $R$. Entrywise, for $p=(i,j)$ and $q=(k,l)$,
$$G_{p,q}=B_1(u_i,u_k)B_2(v_j,v_l).$$
Consequently,
$$\det G = (\det K_1)^{|I_2|}(\det K_2)^{|I_1|}.$$

*Proof.* The entrywise formula is exactly the evaluation lemma, so $G$ is the Kronecker product of $K_1$ and $K_2$. For the determinant, use the determinant formula for Kronecker products (`Matrix.det_kronecker`): over a commutative ring, if $A$ is an $n\times n$ matrix and $C$ is an $m\times m$ matrix, then
$$\det(A\otimes_{\mathrm{Kron}}C)=\det(A)^m\det(C)^n.$$
Here $n=|I_1|$ and $m=|I_2|$. The finiteness and decidable-equality hypotheses are used to form the matrices and their determinants; commutativity of $R$ is used in the Kronecker and determinant formulas.

**Theorem (Hermitian symmetry is inherited).** If $B_1$ and $B_2$ are Hermitian, then $H$ is Hermitian: for all $z,w\in M_1\otimes_R M_2$,
$$H(z,w)^*=H(w,z).$$

*Proof.* Both sides are additive in each variable, and elementary tensors additively generate the tensor product. Hence it suffices to check $z=x_1\otimes x_2$ and $w=y_1\otimes y_2$. Using the evaluation lemma,
$$H(z,w)^*=\bigl(B_1(x_1,y_1)B_2(x_2,y_2)\bigr)^*.$$
By antimultiplicativity of the involution and Hermitian symmetry of $B_1$ and $B_2$,
$$\bigl(B_1(x_1,y_1)B_2(x_2,y_2)\bigr)^*=B_2(y_2,x_2)B_1(y_1,x_1).$$
Commutativity of $R$ reorders the last product as $B_1(y_1,x_1)B_2(y_2,x_2)$, which by the evaluation lemma is
$$H(y_1\otimes y_2,x_1\otimes x_2)=H(w,z).$$
The star-ring structure supplies the involution and the Hermitian hypotheses; commutativity of $R$ is used for the reordering. The additive extension from elementary tensors then gives the claim for all tensors.

Together these results show that tensor products of Hermitian forms are Hermitian and that their Gram matrices and determinants are governed by the Kronecker product.
