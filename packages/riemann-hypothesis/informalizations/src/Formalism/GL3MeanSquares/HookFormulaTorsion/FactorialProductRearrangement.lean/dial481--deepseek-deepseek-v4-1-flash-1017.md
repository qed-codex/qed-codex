---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/FactorialProductRearrangement.lean"
declarations: ["Formalism.HermitianLattices.GenusMassVolumes.bracket_bound", "Formalism.HermitianLattices.GenusMassVolumes.initial_sum_comparison", "Formalism.HermitianLattices.GenusMassVolumes.volume_parameter_bounds", "Formalism.HermitianLattices.GenusMassVolumes.volume_parameter_le_log", "Formalism.HermitianLattices.GenusMassVolumes.initial_sum_identity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1f6e061056f24b17ac782378fc63884060b983ceb4d78975e1e400af0898de56", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HermitianLattices.GenusMassVolumes`. It opens `Finset` and `Formalism.LogVandermondeBounds.StandardLattice`. There are no ambient variables or global hypotheses; every quantifier and assumption appears explicitly in the declarations below. The module introduces no new definitions, structures, classes, or instances. The five listed declarations are all theorems, and each has type a proposition defined in the reference material.

Notation: sums and products over `range m` mean over $j=0,\dots,m-1$; sums and products over `Ico a b` mean over the natural numbers $M$ with $a\le M<b$. Natural-number subtraction in indices is the usual truncated subtraction, but the stated lower bounds ensure it agrees with the expected nonnegative difference. Real powers are used when the exponent is real, and natural powers when the exponent is a natural number. The functions `vandN` and `dimVN` are those from the opened reference namespace and are not redefined here.

---

## D1. `Formalism.HermitianLattices.GenusMassVolumes.bracket_bound`

The theorem has type `BracketSumBound`. Explicitly, for every $k,m\in\mathbb N$, $L,vE,G\in\mathbb R$, and $b,w:\mathbb N\to\mathbb R$, if

$$
1\le k,\quad 1\le m,\quad \pi\le vE,\quad \log vE\le L,\quad 1\le G,\quad 1\le b_0,
$$

$$
\forall j<m,\; b_j<w_j,\qquad
\forall j,\; j+1<m\Rightarrow w_j<b_{j+1},\qquad
w_{m-1}\le 2e^L,
$$

then the following three inequalities hold:

$$
m\log\!\left(\frac{vE}{\pi}\right)-L
\le
\left((m-1)+\frac{m(m-1)}{2k}\right)\log\!\left(\frac{vE}{\pi}\right),
$$

$$
m\log G
\le
\left(m+\frac{m(m-1)}{2k}\right)\log G,
$$

and

$$
\sum_{j=0}^{m-1}\log(w_j)-(L+\log 2)-\frac{m(L+\log 2)}{k}
\le
\frac{k-1}{k}\sum_{j=0}^{m-1}\log(b_j).
$$

Here the natural numbers $k,m$ are coerced to real numbers in the displayed formulas.

Proof: The proof first uses a private lemma that from $\pi\le vE$ and $\log vE\le L$ one obtains

$$
0\le \log(vE/\pi)\le L,\qquad 0\le L.
$$

It also uses a private “interlaced log chain” lemma. Under the assumptions $1\le m$, $1\le b_0$, the interlacing inequalities $b_j<w_j$ and $w_j<b_{j+1}$, and the upper bound $w_{m-1}\le 2e^L$, that lemma gives, for all $j<m$,

$$
1\le b_j,\qquad 1<w_j,\qquad \log b_j\le L+\log 2,
$$

and also

$$
0\le \sum_{j=0}^{m-1}(\log w_j-\log b_j)\le L+\log 2.
$$

The interlaced-chain lemma itself is proved from three auxiliary facts: first, $b_j\ge1$ for all $j<m$ by induction using $b_j<w_j<b_{j+1}$; second, the sequence $w$ is nondecreasing on indices below $m$; third, the partial sums

$$
\sum_{j=0}^{n}(\log w_j-\log b_j)
$$

are bounded by $\log w_n-\log b_0$ for $n<m$, by telescoping and monotonicity. From these, the desired three inequalities follow by linear arithmetic. The coefficient

$$
\frac{m(m-1)}{2k}
$$

is nonnegative because $k,m\ge1$. For the third inequality, one uses the bound

$$
\sum_{j=0}^{m-1}\log b_j\le m(L+\log 2)
$$

and rewrites

$$
\frac{k-1}{k}\sum_{j=0}^{m-1}\log b_j
=
\sum_{j=0}^{m-1}\log b_j
-
\frac{1}{k}\sum_{j=0}^{m-1}\log b_j.
$$

---

## D2. `Formalism.HermitianLattices.GenusMassVolumes.initial_sum_comparison`

The theorem has type `InterlacedProductComparison`. Explicitly, for every $L,vE,\mathit{aeff},A\in\mathbb R$, $m\in\mathbb N$, and $b,w:\mathbb N\to\mathbb R$, if

$$
1\le m,\quad \pi\le vE,\quad \log vE\le L,\quad 1\le b_0,
$$

$$
\forall j<m,\; b_j<w_j,\qquad
\forall j,\; j+1<m\Rightarrow w_j<b_{j+1},\qquad
w_{m-1}\le 2e^L,
$$

$$
0<\mathit{aeff},\qquad |\log \mathit{aeff}|\le A,
$$

then, setting $\kappa=\pi/vE$, both of the following hold:

$$
\prod_{j=0}^{m-1}\left(w_j\frac{vE}{\pi}\right)
=
\left(
\frac{(\kappa^{-1})^{m-1}\prod_{j=0}^{m-1}b_j}{\mathit{aeff}}
\right)
\left(
\kappa^{-1}\mathit{aeff}\prod_{j=0}^{m-1}\frac{w_j}{b_j}
\right),
$$

and

$$
\left|
\log\!\left(\prod_{j=0}^{m-1}w_j\frac{vE}{\pi}\right)
-
\log\!\left(
\frac{(\kappa^{-1})^{m-1}\prod_{j=0}^{m-1}b_j}{\mathit{aeff}}
\right)
\right|
\le
2L+\log 2+A.
$$

Equivalently, since $\kappa^{-1}=vE/\pi$, the formulas may be read with $vE/\pi$ in place of $\kappa^{-1}$.

Proof: The proof again uses the private lemma giving

$$
0\le \log(vE/\pi)\le L,\qquad 0\le L,
$$

and the interlaced log-chain lemma from D1, which supplies positivity of all $b_j,w_j$ and the bound

$$
0\le \sum_{j=0}^{m-1}(\log w_j-\log b_j)\le L+\log 2.
$$

It first proves that all $b_j$ and $w_j$ are positive, hence all products involved are positive. The algebraic identity is obtained by writing

$$
\prod_{j=0}^{m-1}\left(w_j\frac{vE}{\pi}\right)
=
\left(\prod_{j=0}^{m-1}w_j\right)\left(\frac{vE}{\pi}\right)^m,
$$

using

$$
\left(\frac{vE}{\pi}\right)^m
=
\left(\frac{vE}{\pi}\right)^{m-1}\left(\frac{vE}{\pi}\right),
$$

and splitting the product of quotients $\prod_j(w_j/b_j)$. For the logarithmic inequality, one takes logarithms of the established product identity and cancels the logarithm of the first factor. The remaining expression is

$$
\log(vE/\pi)+\log(\mathit{aeff})
+
\sum_{j=0}^{m-1}(\log w_j-\log b_j).
$$

The first term lies in $[0,L]$, the sum lies in $[0,L+\log 2]$, and the middle term lies in $[-A,A]$. Combining these bounds gives

$$
\left|\log(vE/\pi)+\log(\mathit{aeff})
+\sum_{j=0}^{m-1}(\log w_j-\log b_j)\right|
\le 2L+\log 2+A.
$$

---

## D3. `Formalism.HermitianLattices.GenusMassVolumes.volume_parameter_bounds`

The theorem has type `VolumeParameterBounds`. Explicitly, for all natural numbers $e,q,d$, if

$$
2\le e,\qquad 3\le q,\qquad 7\le d,
$$

then, with $e,q,d$ coerced to real numbers where necessary, define

$$
n=2^e,\qquad
rd=2^{\,e+1-2^{-e}}\sqrt{qd},\qquad
v=\frac{rd}{2}.
$$

Then

$$
\pi\le v
$$

and

$$
\log v\le \log(2n)+\frac{\log(qd)}{2}.
$$

Proof: From $e\ge2$, one has $0<2^{-e}\le1$, hence

$$
e+1-2^{-e}\ge2.
$$

Therefore

$$
2^{\,e+1-2^{-e}}\ge 2^2=4.
$$

Also $q\ge3$ and $d\ge7$ give $qd\ge21>16$, so $\sqrt{qd}\ge4$. Thus

$$
rd\ge4\cdot4=16,\qquad v=\frac{rd}{2}\ge8.
$$

Since $\pi\le4$, this gives $\pi\le v$. For the logarithmic inequality, the proof expands

$$
\log v
=
\log\!\left(\frac{rd}{2}\right)
=
\left(e+1-2^{-e}\right)\log2
+\frac12\log(qd)-\log2.
$$

Since $n=2^e$, we have

$$
\log(2n)=\log(2\cdot 2^e)=(e+1)\log2.
$$

Thus it remains to compare

$$
\left(e-2^{-e}\right)\log2+\frac12\log(qd)
$$

with

$$
(e+1)\log2+\frac12\log(qd),
$$

which follows from $0<2^{-e}$ and $\log2>0$.

---

## D4. `Formalism.HermitianLattices.GenusMassVolumes.volume_parameter_le_log`

The theorem has type `LogVolumeLeParameter`. Explicitly, for all real $\varepsilon,C_0,A$, if

$$
0<\varepsilon,\qquad 0\le C_0,\qquad 0\le A,
$$

then there exists $x_0\in\mathbb R$ such that for every real $x$ with $x_0\le x$, and every real $n,q,d$, if

$$
1\le n,\quad 1\le q,\quad 1\le d,\quad
n\le x^{C_0},\quad
\log q\le A x^{\varepsilon/5},\quad
\log d\le A x^{\varepsilon/5}(\log x)^2,
$$

then

$$
\log(2n)+\frac{\log(qd)}{2}\le x^\varepsilon.
$$

Proof: The proof sets

$$
K=\log2+\frac{5C_0}{\varepsilon}+\frac{A}{2}
+\frac{25A}{2\varepsilon^2},
$$

which is nonnegative by the assumptions, and chooses

$$
x_0=\max\left(1,(K+1)^{5/\varepsilon}\right).
$$

For $x\ge x_0$, one has $x\ge1$, and with $y=x^{\varepsilon/5}$,

$$
y\ge K+1.
$$

Also

$$
x^\varepsilon=(x^{\varepsilon/5})^5=y^5.
$$

Using $\log t\le t-1$ with $t=y$, one obtains

$$
\log x\le \frac5\varepsilon\, y.
$$

From $n\le x^{C_0}$,

$$
\log n\le C_0\log x\le \frac{5C_0}{\varepsilon}y.
$$

The other hypotheses give

$$
\log q\le A y,
\qquad
\log d\le A y(\log x)^2
\le A y\left(\frac5\varepsilon y\right)^2
=
\frac{25A}{\varepsilon^2}y^3.
$$

Since $y\ge1$, the term $\log2$ is bounded by $(\log2)y^3$, and the term involving $C_0$ is bounded by $(5C_0/\varepsilon)y^3$. Hence

$$
\log(2n)+\frac{\log(qd)}{2}
\le
K y^3.
$$

Since $y\ge K+1$, we have $K\le y^2$, so

$$
K y^3\le y^5=x^\varepsilon.
$$

This proves the required inequality.

---

## D5. `Formalism.HermitianLattices.GenusMassVolumes.initial_sum_identity`

The theorem has type `InitialSumIdentity`. Explicitly, for all

$$
f,m,k\in\mathbb N,\quad
vE,g_1,g_2\in\mathbb R,\quad
u:\mathbb N\to\mathbb N\to\mathbb R,
$$

$$
Dstar,dstar,massk,massr,Isig,Ipi\in\mathbb R,
\quad
Lval,dsig:\mathbb N\to\mathbb R,
$$

assume

$$
1\le m,\quad 1\le k,\quad 0<vE,\quad 0<g_1,\quad 0<g_2,\quad 0<massk,\quad 0<Ipi,
$$

$$
\forall \rho<f,\quad 0<\operatorname{vandN}(u_\rho,k),
$$

$$
massr
=
massk
\prod_{M=k+1}^{k+m-1}
\frac{\left(((M-1)!:\mathbb N):\mathbb R)\,(vE/\pi)^M\right)^f}
{\sqrt{(2vE)^f}}
\,Lval_M,
$$

$$
Dstar=massr\cdot Isig\cdot\prod_{\rho=0}^{f-1}dsig_\rho,
\qquad
dstar=massk\cdot Ipi\cdot\prod_{\rho=0}^{f-1}\operatorname{dimVN}(u_\rho,k).
$$

Then

$$
\frac{Dstar}{dstar}
=
\left(\prod_{M=k+1}^{k+m-1}Lval_M\right)
\frac{Isig/Ipi}{(g_1g_2)^{\,f(km+m(m-1)/2)}}
\prod_{\rho=0}^{f-1}
\Bigg[
\left(\left(\frac{\pi}{vE}\right)^{-1}\right)^{(m-1)k+m(m-1)/2}
(2vE)^{-((m-1)/2)}
(g_1g_2)^{km+m(m-1)/2}
\frac{dsig_\rho\prod_{i=0}^{k+m-2}(i!:\mathbb R)}
{\operatorname{vandN}(u_\rho,k)}
\Bigg].
$$

All exponents involving only $f,m,k$ are natural-number exponents; the exponent of $2vE$ is the real exponent $-((m-1)/2)$, with $m$ coerced to $\mathbb R$. The natural divisions by $2$ are the usual halves because $m(m-1)$ is even.

Proof: The proof first rewrites $(\pi/vE)^{-1}$ as $vE/\pi$. It sets

$$
S=\sqrt{(2vE)^f}>0.
$$

It aligns the index $k-1+m$ with $k+(m-1)$ and the exponent

$$
(m-1)k+\frac{m(m-1)}2
$$

with

$$
(m-1)k+\frac{((m-1)+1)(m-1)}2.
$$

It then uses a private rearrangement lemma. For $j\in\mathbb N$, $a,s\in\mathbb R$ with $s\ne0$, and $Lval:\mathbb N\to\mathbb R$, that lemma states

$$
\prod_{M=k+1}^{k+j}
\left(
\frac{\left(((M-1)!)\,a^M\right)^f}{s}\,Lval_M
\right)
\left(\prod_{i=0}^{k-1}i!\right)^f s^j
=
\left(\prod_{M=k+1}^{k+j}Lval_M\right)
\left(a^{\,jk+(j+1)j/2}\right)^f
\left(\prod_{i=0}^{k+j-1}i!\right)^f.
$$

It is proved by induction on $j$. In the induction step, the last factor of the product is split off, the factorial product is extended by the factor $(k+j)!$, and the identity

$$
\frac{(j+2)(j+1)}2=\frac{(j+1)j}{2}+(j+1)
$$

is used to update the exponent of $a$. The factor $s$ is cancelled using $s\ne0$.

In the main proof, this rearrangement lemma is applied with $j=m-1$, $a=vE/\pi$, and $s=S$. Let

$$
P=
\prod_{M=k+1}^{k+m-1}
\frac{\left(((M-1)!)\,(vE/\pi)^M\right)^f}{S}\,Lval_M.
$$

Then the mass hypothesis says $massr=massk\cdot P$. Positivity of all $\operatorname{vandN}(u_\rho,k)$ gives

$$
V:=\prod_{\rho=0}^{f-1}\operatorname{vandN}(u_\rho,k)>0,
$$

and

$$
F_k:=\prod_{i=0}^{k-1}i!>0.
$$

The product of the `dimVN` factors is

$$
\prod_{\rho=0}^{f-1}\operatorname{dimVN}(u_\rho,k)
=
\frac{V}{F_k^f}.
$$

Also $S=(2vE)^{f/2}$, so

$$
\left((2vE)^{-((m-1)/2)}\right)^f S^{m-1}=1.
$$

Equivalently,

$$
\left((2vE)^{-((m-1)/2)}\right)^f=(S^{m-1})^{-1}.
$$

Using the rearrangement identity, one obtains the explicit formula

$$
P=
\left(\prod_{M=k+1}^{k+m-1}Lval_M\right)
\left((vE/\pi)^{(m-1)k+m(m-1)/2}\right)^f
\frac{\left(\prod_{i=0}^{k+m-2}i!\right)^f}
{F_k^f\,S^{m-1}}.
$$

Substituting the definitions of $massr$, $Dstar$, $dstar$, and the product formula for the `dimVN` terms, then expanding all finite products and constant powers, gives the desired identity. The final simplification uses the nonzero factors $massk$, $Ipi$, $V$, $F_k$, $S$, $g_1g_2$, and $vE/\pi$, together with the identity replacing

$$
\left((2vE)^{-((m-1)/2)}\right)^f
$$

by $(S^{m-1})^{-1}$.
