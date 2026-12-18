---
module: "src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/PadicIsNonarchimedeanLocalField.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development establishes the foundational harmonic analysis of nonarchimedean local fields needed for the split Weil representation. The main results are a Fourier inversion formula for locally constant compactly supported functions and the self-duality of a conductor-one additive character with respect to a unit-volume Haar measure. The central idea is that nonarchimedean balls are compact open additive subgroups, that their Haar measures are governed by the positive real modulus of the scaling element, and that the conductor of an additive character gives exact Fourier support: translation invariance plus a nontrivial character value forces orthogonality outside the dual ball.

## 1. The $p$-adic field

Let $p$ be prime. Write $v_p$ for the $p$-adic valuation on $\mathbb Q_p$, normalized multiplicatively, and write $\lVert\cdot\rVert_p$ for the $p$-adic absolute value.

<!-- lean: GlobalTheory.SplitWeil.padic_valuation_lt_iff -->
**Theorem.** For all $x,y\in\mathbb Q_p$,

$$
v_p(x)<v_p(y)\quad\Longleftrightarrow\quad \lVert x\rVert_p<\lVert y\rVert_p .
$$

Indeed, the $p$-adic absolute value is obtained from the valuation by a strictly increasing function on the value group, so the two order relations agree. The endpoint cases $x=0$ or $y=0$ are immediate from the convention $v_p(0)=0$ and $\lVert0\rVert_p=0$.

<!-- lean: GlobalTheory.SplitWeil.padic_isValuativeTopology -->
<!-- lean: GlobalTheory.SplitWeil.padic_isNonarchimedeanLocalField -->
The topology on $\mathbb Q_p$ is the valuative topology induced by $v_p$, and $\mathbb Q_p$ is a nonarchimedean local field.

## 2. General nonarchimedean local fields

Let $k$ be a nonarchimedean local field, with valuation $v$, integer ring

$$
\mathcal O=\{z\in k: v(z)\le 1\},
$$

and maximal ideal $\mathfrak m=\{z\in k: v(z)<1\}$. We use the convention $v(0)=0$, the least value, and $v(x)>0$ for $x\ne0$. The valuation is multiplicative, and the nonarchimedean triangle inequality is

$$
v(x+y)\le \max\{v(x),v(y)\}.
$$

<!-- lean: GlobalTheory.SplitWeil.secondCountable -->
<!-- lean: GlobalTheory.SplitWeil.t2Space -->
<!-- lean: GlobalTheory.SplitWeil.isOpen_int -->
<!-- lean: GlobalTheory.SplitWeil.isCompact_int -->
The field $k$ is second countable and Hausdorff. The integer ring $\mathcal O$ is both open and compact. These facts use the local-field hypotheses: local compactness gives properness and hence second countability, the additive group is a uniform topological group, the valuation ring is open in the valuation topology, and $\mathcal O$ is a closed ball, hence compact.

## 3. Balls and the Haar modulus

<!-- lean: GlobalTheory.SplitWeil.cball -->
For $s\in k^\times$, define the closed ball

$$
B_s=\{z\in k: v(z)\le v(s)\}.
$$

<!-- lean: GlobalTheory.SplitWeil.cball_eq_smul -->
Equivalently,

$$
B_s=s\mathcal O.
$$

Indeed, $z\in s\mathcal O$ means $z=s u$ with $u\in\mathcal O$, so $v(z)=v(s)v(u)\le v(s)$; conversely, if $v(z)\le v(s)$, then $v(s^{-1}z)=v(s)^{-1}v(z)\le1$, so $s^{-1}z\in\mathcal O$.

<!-- lean: GlobalTheory.SplitWeil.isOpen_cball -->
<!-- lean: GlobalTheory.SplitWeil.isCompact_cball -->
<!-- lean: GlobalTheory.SplitWeil.cball_mem_nhds -->
<!-- lean: GlobalTheory.SplitWeil.exists_cball_subset -->
Consequently $B_s$ is open and compact: it is the image of the compact open set $\mathcal O$ under the homeomorphism $z\mapsto sz$. It contains $0$, so $B_s$ is a neighborhood of $0$. Moreover, the balls $B_s$ form a neighborhood basis of $0$: for every neighborhood $U$ of $0$, there exists $s\in k^\times$ with $B_s\subseteq U$. This uses nontriviality of the valuation: one first finds a valuation threshold defining a smaller neighborhood, then shrinks it by an element $r$ with $v(r)<1$.

<!-- lean: GlobalTheory.SplitWeil.add_mem_cball -->
<!-- lean: GlobalTheory.SplitWeil.neg_mem_cball -->
Each $B_s$ is an additive subgroup. If $x,y\in B_s$, then

$$
v(x+y)\le \max\{v(x),v(y)\}\le v(s),
$$

so $x+y\in B_s$. Also $v(-x)=v(x)$, so $-x\in B_s$.

<!-- lean: GlobalTheory.SplitWeil.nabs_mul -->
<!-- lean: GlobalTheory.SplitWeil.nabs_one -->
<!-- lean: GlobalTheory.SplitWeil.nabs_pos -->
Let $\omega:k^\times\to\mathbb R_{>0}$ be the positive real Haar modulus: $\omega(s)$ is the factor by which multiplication by $s$ scales additive Haar measure, i.e., the positive real value of the distributive Haar character of $k$ at $s$, characterized by $\nu(sA)=\omega(s)\nu(A)$ for every measurable set $A\subseteq k$ and every additive Haar measure $\nu$. It satisfies

$$
\omega(xy)=\omega(x)\omega(y),\qquad \omega(1)=1,\qquad \omega(x)>0,
$$

and if $x=x'$ then $\omega(x)=\omega(x')$.

<!-- lean: GlobalTheory.SplitWeil.mem_cball_uniformiser -->
For a uniformizer $\varpi\in\mathcal O$, the ball $B_\varpi$ is the maximal ideal:

$$
B_\varpi=\mathfrak m.
$$

Indeed, $v(z)\le v(\varpi)$ is equivalent to divisibility by $\varpi$, and $\varpi$ generates $\mathfrak m$. Let

$$
\kappa=\mathcal O/\mathfrak m,\qquad q=|\kappa|.
$$

<!-- lean: GlobalTheory.SplitWeil.nabs_uniformiser -->
Then

$$
\omega(\varpi)=\frac1q.
$$

To see this, choose a Haar measure $\nu$ with $\nu(\mathcal O)=1$. The $q$ residue classes modulo $\mathfrak m$ partition $\mathcal O$ into $q$ translates of $\mathfrak m=B_\varpi$. Each translate has measure $\nu(B_\varpi)=\omega(\varpi)\nu(\mathcal O)=\omega(\varpi)$. Since the total measure of $\mathcal O$ is $1$, we get $q\,\omega(\varpi)=1$.

<!-- lean: GlobalTheory.SplitWeil.nabs_eq_one_of_valuation_eq_one -->
If $v(u)=1$ for $u\in k^\times$, then $B_u=\mathcal O$, and the scaling law for Haar measure gives $\omega(u)=1$.

## 4. Haar measure on balls

<!-- lean: GlobalTheory.SplitWeil.exists_isUnitVol -->
Let $\nu$ be a Haar measure on $k$. A unit-volume Haar measure is a Haar measure $\nu$ satisfying $\nu(\mathcal O)=1$. Such a measure exists: $\mathcal O$ is compact, open, and nonempty, so one may normalize any Haar measure by the positive finite measure of $\mathcal O$.

<!-- lean: GlobalTheory.SplitWeil.measure_cball -->
For every $s\in k^\times$,

$$
\nu(B_s)=\omega(s)\,\nu(\mathcal O).
$$

<!-- lean: GlobalTheory.SplitWeil.measureReal_cball -->
Equivalently, for the real-valued measure,

$$
\nu_{\mathbb R}(B_s)=\omega(s)\,\nu_{\mathbb R}(\mathcal O).
$$

Both formulas follow from $B_s=s\mathcal O$ and the defining scaling law of the Haar modulus under the homeomorphism $z\mapsto sz$. The passage to real values is legitimate because $B_s$ and $\mathcal O$ are compact and hence have finite Haar measure.

## 5. Additive characters and conductors

Let $\mathbb T=\{z\in\mathbb C: |z|=1\}$ be the circle group, and let $\psi:k\to\mathbb T$ be an additive character. For $x\in k$, write

$$
B_x=\{y\in k: v(y)\le v(x)\},
$$

extending the notation from the case $x\in k^\times$. For $c\in k^\times$, we say that $\psi$ has conductor $c$ if for every $z\in k$,

$$
\bigl(\forall y\in k,\ v(y)\le v(z)\Rightarrow \psi(y)=1\bigr)
\quad\Longleftrightarrow\quad
v(z)\le v(c).
$$

In words, $\psi$ is trivial on the ball $B_z$ exactly when $z$ lies in $B_c$. In particular, the conductor records the largest ball on which $\psi$ is trivial.

<!-- lean: GlobalTheory.SplitWeil.HasConductor.eq_one -->
If $\psi$ has conductor $c$ and $y\in B_c$, then $\psi(y)=1$. Indeed, applying the conductor condition to $z=c$ and using $v(c)\le v(c)$ shows that $\psi$ is trivial on $B_c$.

<!-- lean: GlobalTheory.SplitWeil.HasConductor.ne_one -->
If $\psi$ has conductor $c$, then $\psi$ is not the trivial character. Indeed, choose $r\in k^\times$ with $v(r)<1$, which exists because the valuation is nontrivial. If $\psi$ were identically $1$, applying the conductor condition to $r^{-1}c$ would force $v(r^{-1}c)\le v(c)$, hence $v(r)^{-1}\le1$, contradicting $v(r)<1$.

<!-- lean: GlobalTheory.SplitWeil.HasConductor.isLocallyConstant -->
<!-- lean: GlobalTheory.SplitWeil.HasConductor.continuous -->
If $\psi$ has conductor $c$, then $\psi$ is locally constant. For each $z\in k$, the set $z+B_c$ is an open neighborhood of $z$. If $w\in B_c$, then $\psi(z+w)=\psi(z)\psi(w)=\psi(z)$ because $\psi$ is trivial on $B_c$. Hence $\psi$ is constant on $z+B_c$. Therefore $\psi$ is locally constant and hence continuous.

<!-- lean: GlobalTheory.SplitWeil.HasConductor.exists_ne_one -->
A basic separation property is the following. Let $\psi$ have conductor $c$, let $s\in k^\times$, and suppose $w\notin B_{c s^{-1}}$. Then there exists $t\in B_s$ such that

$$
\psi(tw)\ne1.
$$

Indeed, $w\ne 0$ since $0\in B_{c s^{-1}}$. If $\psi(tw)=1$ for every $t\in B_s$, then $\psi$ is trivial on $B_{s w}$, because every $y\in B_{s w}$ has the form $y=(yw^{-1})w$ with $yw^{-1}\in B_s$. By the conductor condition, $s w\in B_c$, so $w\in B_{c s^{-1}}$, contradiction.

<!-- lean: GlobalTheory.SplitWeil.exists_hasConductor_one -->
There exists an additive character of conductor $1$. To construct one, choose a uniformizer $\varpi$ of $\mathcal O$. The class of $\varpi^{-1}$ in $k/\mathcal O$ is nonzero. Choose an additive character

$$
\alpha:k/\mathcal O\longrightarrow \mathbb Q/\mathbb Z
$$

with $\alpha([\varpi^{-1}])\ne0$, where $[\varpi^{-1}]$ denotes the class in $k/\mathcal O$. Compose $\alpha$ with the quotient map $k\to k/\mathcal O$, then with the inclusion $\mathbb Q/\mathbb Z\to\mathbb R/\mathbb Z$ (the rational circle map $\rho$ below), and finally with the standard identification $\mathbb R/\mathbb Z\cong\mathbb T$. Let $\psi$ be the resulting additive character. It is trivial on $\mathcal O$, since every element of $\mathcal O$ has zero image in $k/\mathcal O$. It is nontrivial at $\varpi^{-1}$, since $\alpha([\varpi^{-1}])\ne0$ and the rational circle map is injective.

We verify that $\psi$ has conductor $1$. If $x\in\mathcal O$, then $B_x\subseteq\mathcal O$, so $\psi$ is trivial on $B_x$. Conversely, suppose $x\notin\mathcal O$, so $v(x)>1$. Then $v(x^{-1})<1$, hence $x^{-1}\in\mathfrak m$. Since $\mathfrak m=B_\varpi$, we have $v(x^{-1})\le v(\varpi)$. Taking inverses gives $v(\varpi^{-1})\le v(x)$, so $\varpi^{-1}\in B_x$. If $\psi$ were trivial on $B_x$, then $\psi(\varpi^{-1})=1$, contradicting the nontriviality just established. Thus $\psi$ is trivial on $B_x$ exactly when $x\in\mathcal O=B_1$, which is precisely the conductor-one condition.

<!-- lean: GlobalTheory.SplitWeil.ratCircle -->
<!-- lean: GlobalTheory.SplitWeil.ratCircle_eq_zero -->
The rational circle map used in this construction is

$$
\rho:\mathbb Q/\mathbb Z\longrightarrow \mathbb R/\mathbb Z,
$$

induced by the inclusion $\mathbb Q\hookrightarrow\mathbb R$. It is injective: if $\rho(\xi)=0$, then a rational representative of $\xi$ is an integer modulo $1$, so $\xi=0$ in $\mathbb Q/\mathbb Z$.

## 6. Translation-invariant functions and Fourier orthogonality

Let $\mathcal S(k)$ denote the complex vector space of locally constant compactly supported functions $f:k\to\mathbb C$.

<!-- lean: GlobalTheory.SplitWeil.exists_cball_invariant -->
For every $f\in\mathcal S(k)$, there exists $s\in k^\times$ such that

$$
f(x+t)=f(x)
$$

for all $t\in B_s$ and all $x\in k$. Indeed, local constancy gives a neighborhood of $0$ on which $f$ is translation-invariant near each point of the compact support. Compactness of the support makes this neighborhood uniform over the support. Choosing $B_s$ inside that neighborhood gives the claim; outside the support, the equality is checked using compact support and symmetry of the ball.

Fix a Haar measure $\nu$ and an additive character $\psi$. For a function $f:k\to\mathbb C$, write

$$
\widehat f(w)=\int_k f(x)\,(\psi(xw):\mathbb C)\,d\nu(x).
$$

<!-- lean: GlobalTheory.SplitWeil.fourier_eq_zero -->
**Orthogonality outside the dual ball.** Suppose $\psi$ has conductor $c$, $f$ is invariant under translations by $B_s$, and $w\notin B_{c s^{-1}}$. Then

$$
\widehat f(w)=0.
$$

By the separation property, choose $t\in B_s$ with $\psi(tw)\ne1$. Translation invariance of Haar measure gives

$$
\widehat f(w)
=\int_k f(x+t)\,(\psi((x+t)w):\mathbb C)\,d\nu(x)
=(\psi(tw):\mathbb C)\,\widehat f(w),
$$

where the last equality uses translation invariance of $f$ and additivity of $\psi$. Hence $(1-(\psi(tw):\mathbb C))\widehat f(w)=0$, and since $\psi(tw)\ne1$, $\widehat f(w)=0$.

<!-- lean: GlobalTheory.SplitWeil.fourier_indicator -->
**Fourier transform of a ball indicator.** Let $\mathbf 1_{B_{c s^{-1}}}$ be the indicator function of the ball $B_{c s^{-1}}$. For every $w\in k$,

$$
\int_k \mathbf 1_{B_{c s^{-1}}}(y)\,(\psi(yw):\mathbb C)\,d\nu(y)
=
\mathbf 1_{B_s}(w)\,\nu_{\mathbb R}\bigl(B_{c s^{-1}}\bigr).
$$

If $w\in B_s$ and $y\in B_{c s^{-1}}$, then $yw\in B_c$, so $\psi(yw)=1$ by the conductor condition; the integral is therefore the measure of $B_{c s^{-1}}$. If $w\notin B_s$, the indicator of $B_{c s^{-1}}$ is invariant under translations by $B_{c s^{-1}}$, and the previous orthogonality theorem applies with $s$ replaced by $c s^{-1}$ and frequency $w$, giving zero.

<!-- lean: GlobalTheory.SplitWeil.fourier_inversion -->
**Fourier inversion.** Suppose $\psi$ has conductor $c$, $\nu$ is a Haar measure, and $f\in\mathcal S(k)$. Then

$$
\int_k\int_k f(x)\,(\psi(xy):\mathbb C)\,d\nu(x)\,d\nu(y)
=
\nu_{\mathbb R}(\mathcal O)^2\,\omega(c)\,f(0).
$$

To prove this, choose $s\in k^\times$ such that $f$ is invariant under translations by $B_s$, and set $e=\mathbf 1_{B_{c s^{-1}}}$. For each frequency $y$, the inner integral equals

$$
\int_k f(x)\,e(y)\,(\psi(yx):\mathbb C)\,d\nu(x),
$$

because when $y\notin B_{c s^{-1}}$ both sides vanish by orthogonality, and when $y\in B_{c s^{-1}}$ the factor $e(y)=1$. Fubini’s theorem applies since $f$ has compact support, $e$ has finite measure, and the character has modulus one. The inner integral over $y$ is the Fourier transform of the indicator $e$, which by the indicator formula equals

$$
\mathbf 1_{B_s}(x)\,\nu_{\mathbb R}(B_{c s^{-1}}).
$$

Thus the double integral equals

$$
\nu_{\mathbb R}(B_{c s^{-1}})\int_{B_s} f(x)\,d\nu(x).
$$

Since $f$ is invariant under translations by $B_s$, $f(x)=f(0)$ for $x\in B_s$. Hence the value is

$$
\nu_{\mathbb R}(B_{c s^{-1}})\,\nu_{\mathbb R}(B_s)\,f(0).
$$

Using the ball measure formula twice,

$$
\nu_{\mathbb R}(B_{c s^{-1}})=\omega(c s^{-1})\nu_{\mathbb R}(\mathcal O)
=\omega(c)\omega(s)^{-1}\nu_{\mathbb R}(\mathcal O),
$$

and

$$
\nu_{\mathbb R}(B_s)=\omega(s)\nu_{\mathbb R}(\mathcal O).
$$

Multiplying gives $\nu_{\mathbb R}(\mathcal O)^2\omega(c)f(0)$, as claimed. Second countability and Hausdorffness of $k$ are used to justify the product measure and the Fubini step.

We say that a pair $(\psi,\nu)$ is self-dual if $\nu$ is an additive Haar measure and, for every $f\in\mathcal S(k)$,

$$
\int_k\int_k f(x)\,(\psi(xy):\mathbb C)\,d\nu(x)\,d\nu(y)=f(0).
$$

<!-- lean: GlobalTheory.SplitWeil.isSelfDual_of_isUnitVol -->
If $\psi$ has conductor $1$ and $\nu$ is a unit-volume Haar measure, then $(\psi,\nu)$ is self-dual. Indeed, Fourier inversion with $c=1$ gives

$$
\nu_{\mathbb R}(\mathcal O)^2\,\omega(1)\,f(0).
$$

But $\nu_{\mathbb R}(\mathcal O)=1$ and $\omega(1)=1$, so the right side is $f(0)$.

## 7. The matrix representation operator

Let $A$ and $B$ be finite index sets, and let $\operatorname{Mat}_{B,A}(k)$ be the space of $B\times A$ matrices over $k$. Let

$$
\lambda:k^\times\to\mathbb C^\times
$$

be a multiplicative character. For $g\in\operatorname{GL}_A(k)$, $h\in\operatorname{GL}_B(k)$, and a function $\Phi:\operatorname{Mat}_{B,A}(k)\to\mathbb C$, define

$$
(T_{\lambda,g,h}\Phi)(X)
=
\lambda(\det g)\,\lambda(\det h)^{-1}
\,\omega(\det g)^{|B|/2}
\,\omega(\det h)^{-|A|/2}
\,\Phi(h^{-1}Xg),
$$

<!-- lean: GlobalTheory.SplitWeil.sideMul -->
where $X\in\operatorname{Mat}_{B,A}(k)$, and $\omega$ is embedded into $\mathbb C$ as a real scalar. The transformation $X\mapsto h^{-1}Xg$ is a homeomorphism

$$
S_{g,h}(X)=h^{-1}Xg,
$$

with inverse

$$
S_{g,h}^{-1}(X)=hXg^{-1}.
$$

Continuity follows from continuity of matrix multiplication by the fixed matrices $h^{-1}$ and $g$.

The operator $T_{\lambda,g,h}$ satisfies the following properties.

<!-- lean: GlobalTheory.SplitWeil.om_one -->
- For the identity matrices,

$$
T_{\lambda,1,1}\Phi=\Phi.
$$

Indeed, all determinants and moduli are $1$, and the matrix transformation is the identity.

<!-- lean: GlobalTheory.SplitWeil.om_mul -->
- For $g,g'\in\operatorname{GL}_A(k)$ and $h,h'\in\operatorname{GL}_B(k)$,

$$
T_{\lambda,gg',hh'}
=
T_{\lambda,g,h}\circ T_{\lambda,g',h'}.
$$

Here the composition on the right means: first apply $T_{\lambda,g',h'}$, then apply $T_{\lambda,g,h}$. The identity follows from multiplicativity of the determinant, $\lambda$, and $\omega$, together with

$$
S_{g g',h h'}(X)
=(h h')^{-1}X(g g')
=h'^{-1}h^{-1}Xg g'
=h'^{-1}(h^{-1}Xg)g'
=S_{g',h'}(S_{g,h}(X)),
$$

which matches the side transformation obtained by applying $T_{\lambda,g,h}$ to $T_{\lambda,g',h'}\Phi$.

<!-- lean: GlobalTheory.SplitWeil.om_mem_SB -->
- If $\Phi$ is locally constant and compactly supported, then $T_{\lambda,g,h}\Phi$ is locally constant and compactly supported. Precomposition with the homeomorphism $S_{g,h}$ preserves local constancy and compact support, and multiplication by the nonzero scalar $\lambda(\det g)\lambda(\det h)^{-1}\omega(\det g)^{|B|/2}\omega(\det h)^{-|A|/2}$ preserves these properties as well. Thus $T_{\lambda,g,h}$ preserves the space $\mathcal S(\operatorname{Mat}_{B,A}(k))$.
