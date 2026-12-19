---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BlockParabolicProductExtendedByZeroAssoc.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $g$, and put $\mathbb F_g=\mathbb Z/g\mathbb Z$. For $n\ge 0$, let

$$
G_n=GL_n(\mathbb F_g),\qquad \mathrm{Mat}_n=\mathrm{Mat}_{n\times n}(\mathbb F_g).
$$

All matrices below have entries in $\mathbb F_g$. For a matrix $M\in \mathrm{Mat}_n$, define $u(M)\in G_n$ to be the group element represented by $M$ if $M$ is invertible, and set $u(M)=1$ if $M$ is not invertible.

The central result of the module is the associativity of the Hecke operators

$$
H_{a,b}(\alpha,\beta,n,x),
$$

where $\alpha,\beta$ are complex-valued functions on $G_a,G_b$, respectively. The main theorem states that, when $n=a+b+c$ and $\alpha,\beta,\gamma$ are class functions,

$$
H_{a+b,c}\bigl(H_{a,b}(\alpha,\beta,a+b),\gamma,n\bigr)
=
H_{a,b+c}\bigl(\alpha,H_{b,c}(\beta,\gamma,b+c),n\bigr)
$$

as functions on $G_n$. The proof factors the Hecke operator through an “extended-by-zero” block parabolic product $E_{a,b}(\alpha,\beta)$, proves associativity of $E$, and then combines two conjugation-averaging identities with the parabolic cardinality formula for the normalizing constants.

## 1. The matrix-to-group map

<!-- lean: GlobalTheory.GLm.HcAssoc.toG_coe -->
For $x\in G_n$, regarded as a matrix, one has

$$
u(x)=x.
$$

<!-- lean: GlobalTheory.GLm.HcAssoc.coe_toG -->
If $M\in\mathrm{Mat}_n$ is invertible, then the underlying matrix of $u(M)$ is $M$:

$$
(u(M))_{ij}=M_{ij}.
$$

<!-- lean: GlobalTheory.GLm.HcAssoc.toG_mul -->
If $M,N\in\mathrm{Mat}_n$ are invertible, then

$$
u(MN)=u(M)u(N).
$$

Indeed, both sides are group elements, and their underlying matrices agree by the preceding identity.

## 2. Parabolic indicator, submatrices, and entries

For $a\ge 0$ and $M\in\mathrm{Mat}_n$, say that $M$ is in the $a$-parabolic position, written $\operatorname{InPar}_a(M)$, if

$$
M_{ij}=0\qquad\text{whenever }0\le j<a\le i<n.
$$

Equivalently, the lower-left block of size $(n-a)\times a$ is zero. Let

$$
P_a(n)=\{p\in G_n:\operatorname{InPar}_a(p)\}.
$$

This is the standard parabolic subgroup of block upper triangular matrices preserving the first $a$ coordinates.

For natural numbers $i,j$ and $M\in\mathrm{Mat}_n$, define the extended entry function

$$
\operatorname{ent}_n(M,i,j)=
\begin{cases}
M_{ij},& i<n\text{ and }j<n,\\
0,&\text{otherwise}.
\end{cases}
$$

Using this, define the top-left $a\times a$ submatrix $\operatorname{tl}_a M\in\mathrm{Mat}_a$ by

$$
(\operatorname{tl}_a M)_{ij}=\operatorname{ent}_n(M,i,j)\qquad(0\le i,j<a),
$$

and the $b\times b$ bottom-right submatrix starting at $a$, $\operatorname{br}_{a,b}M\in\mathrm{Mat}_b$, by

$$
(\operatorname{br}_{a,b}M)_{ij}=\operatorname{ent}_n(M,a+i,a+j)\qquad(0\le i,j<b).
$$

<!-- lean: GlobalTheory.GLm.HcAssoc.entN_tl -->
The following entry identities are immediate from the definitions. If $M\in\mathrm{Mat}_n$ and $i,j<m$, then

$$
\operatorname{ent}_m(\operatorname{tl}_m M,i,j)
=
\operatorname{ent}_n(M,i,j).
$$

<!-- lean: GlobalTheory.GLm.HcAssoc.entN_br -->
If $M\in\mathrm{Mat}_n$ and $i,j<m$, then

$$
\operatorname{ent}_m(\operatorname{br}_{a,m}M,i,j)
=
\operatorname{ent}_n(M,a+i,a+j).
$$

<!-- lean: GlobalTheory.GLm.HcAssoc.inPar_iff -->
The parabolic condition can be tested entrywise:

$$
\operatorname{InPar}_a(M)
\iff
\forall i,j\in\mathbb N,\quad
i<n\ \Rightarrow\ j<a\ \Rightarrow\ a\le i\ \Rightarrow\
\operatorname{ent}_n(M,i,j)=0.
$$

This is just a reformulation of the defining zero condition using the extended entry function.

The following submatrix identities are used in the associativity proof. If $a\le m$, then

$$
\operatorname{tl}_a(\operatorname{tl}_m M)=\operatorname{tl}_a M.
$$

If $a+b\le m$ and $b\le k$, then

$$
\operatorname{br}_{a,b}(\operatorname{tl}_m M)
=
\operatorname{tl}_b(\operatorname{br}_{a,k} M).
$$

Finally,

$$
\operatorname{br}_{a+b,c}M
=
\operatorname{br}_{b,c}(\operatorname{br}_{a,b+c}M).
$$

<!-- lean: GlobalTheory.GLm.HcAssoc.par_par -->
For $n=a+b+c$, the nested parabolic conditions satisfy

$$
\bigl(\operatorname{InPar}_{a+b}(M)
\ \wedge\
\operatorname{InPar}_a(\operatorname{tl}_{a+b}M)\bigr)
\iff
\bigl(\operatorname{InPar}_a(M)
\ \wedge\
\operatorname{InPar}_b(\operatorname{br}_{a,b+c}M)\bigr).
$$

Indeed, both sides say that, relative to the ordered block sizes $a,b,c$, every entry strictly below the block diagonal is zero. The equivalence follows by translating the two sides into entrywise conditions using the preceding entry formulas.

## 3. Hecke operators and extended block products

<!-- lean: GlobalTheory.GLm.HcAssoc.cP -->
Define the normalization constant

$$
\kappa_{a,n}=\frac1{|P_a(n)|}\in\mathbb C.
$$

For $a,b,n\ge 0$ and a function

$$
\Phi:G_a\times G_b\to\mathbb C,
$$

define the Hecke operator $T_{a,b}(\Phi,n)$ on $G_n$ by

$$
T_{a,b}(\Phi,n)(x)
=
\kappa_{a,n}
\sum_{y\in G_n}
\begin{cases}
\Phi\bigl(u(\operatorname{tl}_a(y^{-1}xy)),\,
u(\operatorname{br}_{a,b}(y^{-1}xy))\bigr),
& y^{-1}xy\in P_a(n),\\[2mm]
0,& y^{-1}xy\notin P_a(n).
\end{cases}
$$

For functions $\alpha:G_a\to\mathbb C$ and $\beta:G_b\to\mathbb C$, define

$$
H_{a,b}(\alpha,\beta,n)(x)
=
T_{a,b}\bigl((s,t)\mapsto \alpha(s)\beta(t),n\bigr)(x).
$$

Thus $H_{a,b}(\alpha,\beta,n)$ is $T_{a,b}$ evaluated on the product function $(s,t)\mapsto \alpha(s)\beta(t)$.

<!-- lean: GlobalTheory.GLm.HcAssoc.ext0 -->
Define the extended-by-zero block product

$$
E_{a,b}(\alpha,\beta,n)(z)
=
\begin{cases}
\alpha\bigl(u(\operatorname{tl}_a z)\bigr)\,
\beta\bigl(u(\operatorname{br}_{a,b}z)\bigr),
& z\in P_a(n),\\
0,& z\notin P_a(n).
\end{cases}
$$

The notation $E_{a,b}(\alpha,\beta,n)$ is a function on $G_n$; when the size is clear from context we write $E_{a,b}(\alpha,\beta,n,z)$.

<!-- lean: GlobalTheory.GLm.HcAssoc.hc_eq -->
By definition of $H_{a,b}$ and $E_{a,b}$, one has the identity

$$
H_{a,b}(\alpha,\beta,n)(x)
=
\kappa_{a,n}
\sum_{y\in G_n}
E_{a,b}(\alpha,\beta,n)(y^{-1}xy).
$$

This is the basic formula relating the Hecke operator to the extended block product.

### Lemma (reindexing conjugacy sums)

<!-- lean: GlobalTheory.GLm.HcAssoc.sum_conj -->
Let $G$ be a finite group, let $f,f':G\to\mathbb C$, and let $s,x\in G$. If

$$
f(z)=f'(s^{-1}zs)\qquad\text{for all }z\in G,
$$

then

$$
\sum_{y\in G} f(y^{-1}xy)
=
\sum_{y\in G} f'(y^{-1}xy).
$$

Indeed, substituting the relation gives

$$
f(y^{-1}xy)
=
f'\bigl(s^{-1}y^{-1}xys\bigr)
=
f'\bigl((ys)^{-1}x(ys)\bigr),
$$

and reindexing the finite sum by $y\mapsto ys$ yields the claim.

### Theorem (conjugation invariance of $T_{a,b}$)

<!-- lean: GlobalTheory.GLm.HcAssoc.hcT_conj -->
Let $n=a+b$. Let $\Phi:G_a\times G_b\to\mathbb C$, let $h_1\in G_a$, and let $h_2\in G_b$. Define

$$
\Phi^{h_1,h_2}(s,t)
=
\Phi(h_1^{-1}sh_1,\ h_2^{-1}th_2).
$$

Then

$$
T_{a,b}(\Phi^{h_1,h_2},n)=T_{a,b}(\Phi,n).
$$

For the proof, let

$$
s=\operatorname{diag}(h_1,h_2)\in G_{a+b}.
$$

If $z\in G_{a+b}$ lies in $P_a(a+b)$, write it in block form

$$
z=\begin{pmatrix}A&B\\0&D\end{pmatrix},
$$

with $A\in G_a$ and $D\in G_b$. Then

$$
s^{-1}zs=
\begin{pmatrix}
h_1^{-1}Ah_1 & h_1^{-1}Bh_2\\
0 & h_2^{-1}Dh_2
\end{pmatrix}.
$$

Thus conjugation by $s$ preserves the parabolic condition (and likewise its negation, since conjugating back by $s^{-1}=\operatorname{diag}(h_1^{-1},h_2^{-1})$ also preserves $P_a(a+b)$), and when $z\in P_a(a+b)$ it sends the top-left block $A$ to $h_1^{-1}Ah_1$ and the bottom-right block $D$ to $h_2^{-1}Dh_2$. Consequently the summand for $T_{a,b}(\Phi^{h_1,h_2})$ at $w=y^{-1}xy$ equals the summand for $T_{a,b}(\Phi)$ at $s^{-1}ws$. Applying the reindexing lemma to the functions

$$
f(w)=\mathbf 1_{P_a(a+b)}(w)\,
\Phi^{h_1,h_2}\bigl(u(\operatorname{tl}_a w),u(\operatorname{br}_{a,b}w)\bigr),
$$

$$
f'(w)=\mathbf 1_{P_a(a+b)}(w)\,
\Phi\bigl(u(\operatorname{tl}_a w),u(\operatorname{br}_{a,b}w)\bigr),
$$

and to $s$, we obtain $T_{a,b}(\Phi^{h_1,h_2},n)=T_{a,b}(\Phi,n)$.

### Theorem (linearity in the test function)

<!-- lean: GlobalTheory.GLm.HcAssoc.hcT_sum -->
Let $I$ be a finite index set, let $k\in\mathbb C$, and let $\Phi_i:G_a\times G_b\to\mathbb C$ for $i\in I$. Then for every $x\in G_n$,

$$
T_{a,b}\Bigl((s,t)\mapsto k\sum_{i\in I}\Phi_i(s,t),n\Bigr)(x)
=
k\sum_{i\in I} T_{a,b}(\Phi_i,n)(x).
$$

This follows by interchanging the finite sum over $y\in G_n$ with the finite sum over $i\in I$, and using that the parabolic indicator is independent of $i$.

### Theorem (normalization for block size $a+b$)

<!-- lean: GlobalTheory.GLm.HcAssoc.indicatorIdempotent_eq_add_sum -->
If $n=a+b$, then

$$
\kappa_{a,a+b}
=
\frac{1}{|G_a|\,|G_b|\,g^{ab}}.
$$

Indeed, the parabolic subgroup $P_a(a+b)$ consists of block upper triangular matrices

$$
\begin{pmatrix}A&B\\0&D\end{pmatrix},
\qquad A\in G_a,\quad D\in G_b,\quad B\in \mathrm{Mat}_{a\times b}(\mathbb F_g).
$$

There are $|G_a|$ choices for $A$, $|G_b|$ choices for $D$, and $g^{ab}$ choices for the arbitrary block $B$. Hence

$$
|P_a(a+b)|=|G_a|\,|G_b|\,g^{ab},
$$

which gives the stated reciprocal.

### Theorem (left averaging identity)

<!-- lean: GlobalTheory.GLm.HcAssoc.stage_left -->
Let $n=m+c$. Let $k\in\mathbb C$, let $\phi:G_m\to\mathbb C$, let $\gamma:G_c\to\mathbb C$, and let $f:G_m\to\mathbb C$ satisfy

$$
f(u)=k\sum_{h\in G_m}\phi(h^{-1}uh)
\qquad\text{for all }u\in G_m.
$$

Then for every $x\in G_n$,

$$
H_{m,c}(f,\gamma,n)(x)
=
k\,|G_m|\,H_{m,c}(\phi,\gamma,n)(x).
$$

For the proof, replace $f$ in the defining product for $H_{m,c}$ by its averaged expression. By linearity in the test function,

$$
H_{m,c}(f,\gamma,n)(x)
=
k\sum_{h\in G_m}
T_{m,c}\bigl((u,v)\mapsto \phi(h^{-1}uh)\gamma(v),n\bigr)(x).
$$

For each fixed $h$, the conjugation invariance theorem with $h_1=h$ and $h_2=1$ gives

$$
T_{m,c}\bigl((u,v)\mapsto \phi(h^{-1}uh)\gamma(v),n\bigr)
=
T_{m,c}\bigl((u,v)\mapsto \phi(u)\gamma(v),n\bigr)
=
H_{m,c}(\phi,\gamma,n).
$$

There are $|G_m|$ summands, so the factor $k|G_m|$ results.

### Theorem (right averaging identity)

<!-- lean: GlobalTheory.GLm.HcAssoc.stage_right -->
Let $n=a+m$. Let $k\in\mathbb C$, let $\psi:G_m\to\mathbb C$, let $\alpha:G_a\to\mathbb C$, and let $f:G_m\to\mathbb C$ satisfy

$$
f(u)=k\sum_{h\in G_m}\psi(h^{-1}uh)
\qquad\text{for all }u\in G_m.
$$

Then for every $x\in G_n$,

$$
H_{a,m}(\alpha,f,n)(x)
=
k\,|G_m|\,H_{a,m}(\alpha,\psi,n)(x).
$$

The proof is the same as for the left averaging identity, using conjugation invariance with $h_1=1$ and $h_2=h$.

## 4. Associativity of the extended block product

### Theorem (associativity of $E$)

<!-- lean: GlobalTheory.GLm.HcAssoc.blockParabolicProductExtendedByZero_assoc -->
Let $n=a+b+c$. Let

$$
\alpha:G_a\to\mathbb C,\qquad
\beta:G_b\to\mathbb C,\qquad
\gamma:G_c\to\mathbb C.
$$

Then for every $z\in G_n$,

$$
E_{a+b,c}\bigl(E_{a,b}(\alpha,\beta,a+b),\gamma,n,z\bigr)
=
E_{a,b+c}\bigl(\alpha,E_{b,c}(\beta,\gamma,b+c),n,z\bigr).
$$

Here $E_{a,b}(\alpha,\beta,a+b)$ denotes the function on $G_{a+b}$ obtained by evaluating the extended block product at size $a+b$.

For the proof, first note that both sides vanish unless $z$ is block upper triangular with respect to the ordered block sizes $a,b,c$. More precisely, the condition for the left side to enter the non-default branch of its piecewise definition is

$$
z\in P_{a+b}(n)
\quad\text{and}\quad
\operatorname{tl}_{a+b}z\in P_a(a+b),
$$

while the condition for the right side to enter its non-default branch is

$$
z\in P_a(n)
\quad\text{and}\quad
\operatorname{br}_{a,b+c}z\in P_b(b+c).
$$

By the nested parabolic equivalence established above, these two conditions are equivalent. If they fail, both sides are zero.

Assume the conditions hold. Then, in block form,

$$
z=
\begin{pmatrix}
A_1 & * & *\\
0 & A_2 & *\\
0 & 0 & A_3
\end{pmatrix},
$$

with diagonal blocks $A_1\in G_a$, $A_2\in G_b$, $A_3\in G_c$. Since $z$ is invertible and block upper triangular, each diagonal block is invertible. The inner extended product on the left is

$$
E_{a,b}(\alpha,\beta,a+b)(\operatorname{tl}_{a+b}z)
=
\alpha(A_1)\beta(A_2),
$$

and the outer product multiplies by $\gamma(A_3)$. The right side gives

$$
\alpha(A_1)\,
E_{b,c}(\beta,\gamma,b+c)(\operatorname{br}_{a,b+c}z)
=
\alpha(A_1)\beta(A_2)\gamma(A_3).
$$

Thus both sides equal $\alpha(A_1)\beta(A_2)\gamma(A_3)$.

## 5. Associativity of the Hecke operators

A function $\chi:G_n\to\mathbb C$ is a class function if

$$
\chi(yxy^{-1})=\chi(x)
\qquad\text{for all }x,y\in G_n.
$$

### Theorem (associativity of $H$)

<!-- lean: GlobalTheory.GLm.HcAssoc.hc_assoc -->
Let $g$ be prime, let $a,b,c,n\ge 0$ with $n=a+b+c$, and let

$$
\alpha:G_a\to\mathbb C,\qquad
\beta:G_b\to\mathbb C,\qquad
\gamma:G_c\to\mathbb C
$$

be class functions. Then for every $x\in G_n$,

$$
H_{a+b,c}\bigl(u\mapsto H_{a,b}(\alpha,\beta,a+b,u),\gamma,n,x\bigr)
=
H_{a,b+c}\bigl(\alpha,\ v\mapsto H_{b,c}(\beta,\gamma,b+c,v),n,x\bigr).
$$

For the proof, apply the left averaging identity to the left-hand side. Since

$$
H_{a,b}(\alpha,\beta,a+b,u)
=
\kappa_{a,a+b}
\sum_{h\in G_{a+b}}
E_{a,b}(\alpha,\beta,a+b)(h^{-1}uh),
$$

the left side equals

$$
\kappa_{a,a+b}\,|G_{a+b}|\,
H_{a+b,c}\bigl(E_{a,b}(\alpha,\beta,a+b),\gamma,n,x\bigr).
$$

Using the basic formula for $H$ again,

$$
H_{a+b,c}\bigl(E_{a,b}(\alpha,\beta,a+b),\gamma,n,x\bigr)
=
\kappa_{a+b,n}
\sum_{y\in G_n}
E_{a+b,c}\bigl(E_{a,b}(\alpha,\beta,a+b),\gamma,n,y^{-1}xy\bigr).
$$

Thus the left-hand side is

$$
\kappa_{a,a+b}\,|G_{a+b}|\,\kappa_{a+b,n}
\sum_{y\in G_n}
E_{a+b,c}\bigl(E_{a,b}(\alpha,\beta,a+b),\gamma,n,y^{-1}xy\bigr).
$$

Similarly, the right averaging identity gives

$$
H_{a,b+c}\bigl(\alpha,H_{b,c}(\beta,\gamma,b+c),n,x\bigr)
=
\kappa_{b,b+c}\,|G_{b+c}|\,
H_{a,b+c}\bigl(\alpha,E_{b,c}(\beta,\gamma,b+c),n,x\bigr),
$$

and hence

$$
=
\kappa_{b,b+c}\,|G_{b+c}|\,\kappa_{a,n}
\sum_{y\in G_n}
E_{a,b+c}\bigl(\alpha,E_{b,c}(\beta,\gamma,b+c),n,y^{-1}xy\bigr).
$$

By the associativity theorem for $E$, the summands are equal for every $y$. It remains to compare the coefficients. Using the normalization formula,

$$
\kappa_{a,a+b}\,|G_{a+b}|\,\kappa_{a+b,n}
=
\frac{1}{|G_a||G_b|g^{ab}}\cdot
\frac{1}{|G_c|g^{(a+b)c}}
=
\frac{1}{|G_a||G_b||G_c|\,g^{ab+ac+bc}}.
$$

Similarly,

$$
\kappa_{b,b+c}\,|G_{b+c}|\,\kappa_{a,n}
=
\frac{1}{|G_b||G_c|g^{bc}}\cdot
\frac{1}{|G_a|g^{a(b+c)}}
=
\frac{1}{|G_a||G_b||G_c|\,g^{ab+ac+bc}}.
$$

The two coefficients are equal. This proves the associativity identity.
