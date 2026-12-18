---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/RatioMax.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the maximal slope-ratio theorem: under two imported saturation hypotheses, every saturated submodule \(S\) of a lattice \(L\) admits a saturated overmodule \(N\) that maximizes the slope
\[
\frac{\deg_\rho(M)-\deg_\rho(S)}{\operatorname{rk}_\rho(M)-\operatorname{rk}_\rho(S)}
\]
among all submodules \(M\) with \(S<M\le L\). The central idea is to reduce the comparison with an arbitrary competitor \(N'\) to a finite maximization problem: if \(N'\) lies above the line determined by \(L\), one first replaces \(N'\) by its saturation inside \(L\), which has the same rank and no smaller degree; finiteness then follows from discreteness and a covolume bound. The preliminary theorem shows that inclusion of image lattices reflects inclusion of the original submodules when the additive map is injective on the ambient lattice.

We use the following notation throughout. Let \(R\) be a ring, let \(V\) be an \(R\)-module, and let \(E\) be a real inner product space. For an additive homomorphism \(\rho:V\to E\) and a submodule \(M\le V\), write
\[
Z_M=\rho(M),
\]
the image additive subgroup of \(E\), regarded as a \(\mathbb Z\)-submodule. A submodule \(L\le V\) is a lattice for \(\rho\) if \(\rho\) is injective on \(L\) and \(Z_L\) is discrete in \(E\). For such an \(L\), define
\[
\operatorname{rk}_\rho(M)=\operatorname{rk}(Z_M),\qquad
\deg_\rho(M)=-\log \operatorname{covol}(Z_M),
\]
where \(\operatorname{rk}(Z_M)=\operatorname{finrank}_{\mathbb Z}(Z_M)\) is the \(\mathbb Z\)-rank of \(Z_M\) and \(\operatorname{covol}(Z_M)=\sqrt{\det(\langle v_i,v_j\rangle)}\) for a \(\mathbb Z\)-basis \((v_i)\) when \(Z_M\) is discrete (and \(0\) otherwise). For a sublattice \(Z_N\le Z_L\), its saturation in \(Z_L\) is
\[
\operatorname{sat}_{Z_L}(Z_N)=Z_L\cap\operatorname{span}_{\mathbb R}(Z_N)
\]
(which for discrete \(Z_L\) coincides with \(\{v\in Z_L:\exists m\in\mathbb Z\setminus\{0\},\ mv\in Z_N\}\)), and a submodule \(S\le L\) is saturated in \(L\) if \(Z_S=\operatorname{sat}_{Z_L}(Z_S)\). For \(S\le L\), the projected quotient lattice \(Z_L/Z_S\) denotes the image of \(Z_L\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}Z_S)^\perp\).

The imported saturation property says: for every finite-dimensional real inner product space \(E\), ring \(R\), \(R\)-module \(V\), additive map \(\rho:V\to E\), submodules \(L,N\le V\), if \(L\) is a lattice for \(\rho\) and \(N\le L\), then there exists \(N'\) with
\[
N\le N'\le L
\qquad\text{and}\qquad
Z_{N'}=\operatorname{sat}_{Z_L}(Z_N).
\]
The imported basic saturation package says: for every finite-dimensional real inner product space \(E\), ring \(R\), \(R\)-module \(V\), additive map \(\rho:V\to E\), and submodule \(L\le V\) that is a lattice for \(\rho\), the following hold.

1. Every submodule \(N\le L\) is a lattice for \(\rho\).
2. If \(A\le B\le L\), then \(\operatorname{rk}_\rho(A)\le \operatorname{rk}_\rho(B)\); and if equality holds, then \(\deg_\rho(A)\le \deg_\rho(B)\).
3. If \(S\) is saturated in \(L\), \(S\le N\le L\), and \(\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)\), then \(N=S\).
4. If \(N\le L\), then \(\operatorname{rk}_\rho(N)=0\) if and only if \(N=0\).
5. \(\deg_\rho(0)=0\).
6. The zero submodule and \(L\) are saturated in \(L\).
7. If \(S\) is saturated in \(L\), then the quotient lattice \(Z_L/Z_S\) satisfies
   \[
   \operatorname{rk}(Z_L/Z_S)=\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(S),
   \qquad
   \operatorname{rk}_\rho(S)\le \operatorname{rk}_\rho(L),
   \]
   and
   \[
   \deg(Z_L/Z_S)=\deg_\rho(L)-\deg_\rho(S).
   \]

The maximal ratio property says: for every finite-dimensional real inner product space \(E\), ring \(R\), \(R\)-module \(V\), additive map \(\rho:V\to E\), and submodules \(L,S\le V\), if \(L\) is a lattice for \(\rho\), \(S\) is saturated in \(L\), and \(S\ne L\), then there exists \(N\) with
\[
S<N,\qquad N\text{ saturated in }L,
\]
such that for every \(N'\) with \(S<N'\le L\),
\[
(\deg_\rho(N')-\deg_\rho(S))(\operatorname{rk}_\rho(N)-\operatorname{rk}_\rho(S))
\le
(\deg_\rho(N)-\deg_\rho(S))(\operatorname{rk}_\rho(N')-\operatorname{rk}_\rho(S)).
\]
Here the ranks are regarded as real numbers in the inequality.

<!-- lean: Formalism.HN.le_of_imageLattice_le -->
**Theorem 1 (Reflection of lattice inclusion).** Let \(R\) be a ring, \(V\) an \(R\)-module, and \(E\) a real inner product space, not assumed finite-dimensional. Let \(\rho:V\to E\) be additive, and let \(L,N_1,N_2\le V\) be submodules. Suppose that \(\rho\) is injective on \(L\), that \(N_1\le L\) and \(N_2\le L\), and that \(Z_{N_1}\le Z_{N_2}\). Then \(N_1\le N_2\).

Proof. Take \(x\in N_1\). Then \(\rho(x)\in Z_{N_1}\le Z_{N_2}\), so there exists \(y\in N_2\) with \(\rho(y)=\rho(x)\). Since \(x\in N_1\le L\) and \(y\in N_2\le L\), injectivity of \(\rho\) on \(L\) gives \(y=x\). Hence \(x\in N_2\), as required. \(\square\)

<!-- lean: Formalism.HN.ratioMax_of -->
**Theorem 2 (From saturation to maximal ratio).** Assume the saturation property and the basic saturation package for all finite-dimensional real inner product spaces. Then the maximal ratio property holds.

Proof. Fix finite-dimensional real inner product data, a lattice \(L\) for \(\rho\), and a saturated submodule \(S\le L\) with \(S\ne L\). From the basic package, \(S\le L\), and since \(S\ne L\), we have \(S<L\). Also \(L\) is saturated in \(L\).

For \(S<M\le L\), define
\[
f(M)=\frac{\deg_\rho(M)-\deg_\rho(S)}{\operatorname{rk}_\rho(M)-\operatorname{rk}_\rho(S)}.
\]
The denominator is positive: monotonicity of rank gives \(\operatorname{rk}_\rho(S)\le \operatorname{rk}_\rho(M)\), and if equality held, the rigidity part of the basic package would give \(M=S\), contradicting \(S<M\).

We first record a lower degree bound. If \(S<N\le L\) and \(f(L)\le f(N)\), then
\[
\deg_\rho(S)-|f(L)|\operatorname{rk}_\rho(L)\le \deg_\rho(N).
\]
Indeed, set \(d=\operatorname{rk}_\rho(N)-\operatorname{rk}_\rho(S)>0\). Monotonicity gives \(\operatorname{rk}_\rho(N)\le \operatorname{rk}_\rho(L)\), and \(\operatorname{rk}_\rho(S)\ge0\), so \(d\le \operatorname{rk}_\rho(L)\). From \(f(L)\le f(N)\) we get
\[
f(L)d\le \deg_\rho(N)-\deg_\rho(S).
\]
Since \(-|f(L)|\le f(L)\) and \(-|f(L)|\le0\), we have
\[
-|f(L)|\operatorname{rk}_\rho(L)\le -|f(L)|d\le f(L)d,
\]
and hence the displayed lower bound follows.

Now let
\[
T=\{\,M: M\text{ is saturated in }L,\ S<M,\ f(L)\le f(M)\,\}.
\]
We show that \(T\) is finite. For \(M\in T\), the lower bound gives
\[
\operatorname{covol}(Z_M)\le
\exp\bigl(-(\deg_\rho(S)-|f(L)|\operatorname{rk}_\rho(L))\bigr),
\]
because \(\deg_\rho(M)=-\log\operatorname{covol}(Z_M)\). Since \(L\) is a lattice, \(Z_L\) is discrete. The standard finiteness fact for saturated sublattices of a discrete lattice in a finite-dimensional real inner product space says that, for a fixed real bound, there are only finitely many saturated sublattices of \(Z_L\) whose covolume is at most that bound. Thus the set of possible image lattices \(Z_M\) for \(M\in T\) is finite. The map \(M\mapsto Z_M\) is injective on \(T\): if \(Z_A=Z_B\) for \(A,B\in T\), then \(A\le L\) and \(B\le L\), and Theorem 1 applied in both directions gives \(A\le B\) and \(B\le A\), hence \(A=B\). Therefore \(T\) is finite.

Moreover \(L\in T\): \(L\) is saturated in \(L\), \(S<L\), and \(f(L)\le f(L)\). Choose \(N\in T\) maximizing \(f\) on the finite set \(T\).

We claim that this \(N\) has the required maximal ratio. Let \(N'\) be any submodule with \(S<N'\le L\). If \(f(L)\le f(N')\), apply the saturation property to \(N'\) inside \(L\). We obtain \(N''\) with
\[
N'\le N''\le L,\qquad Z_{N''}=\operatorname{sat}_{Z_L}(Z_{N'}).
\]
The standard saturation lemma for lattices says that this saturation is saturated in \(Z_L\) and has the same rank as \(Z_{N'}\). Hence \(N''\) is saturated in \(L\) and \(\operatorname{rk}_\rho(N'')=\operatorname{rk}_\rho(N')\). By the rank-degree monotonicity part of the basic package, applied to \(N'\le N''\le L\) and equal ranks, we get \(\deg_\rho(N')\le\deg_\rho(N'')\). Therefore
\[
f(N')\le f(N'').
\]
Also \(N''\in T\): it is saturated, \(S<N''\), and \(f(L)\le f(N')\le f(N'')\). By maximality of \(N\), \(f(N'')\le f(N)\). Thus \(f(N')\le f(N)\). If instead \(f(N')<f(L)\), then \(f(N')<f(L)\le f(N)\) because \(N\in T\). Hence in all cases \(f(N')\le f(N)\).

Since the denominators are positive, this inequality is equivalent to
\[
(\deg_\rho(N')-\deg_\rho(S))(\operatorname{rk}_\rho(N)-\operatorname{rk}_\rho(S))
\le
(\deg_\rho(N)-\deg_\rho(S))(\operatorname{rk}_\rho(N')-\operatorname{rk}_\rho(S)).
\]
Thus \(N\) satisfies the maximal ratio property. \(\square\)

<!-- lean: Formalism.HN.maximal_slope_ratio -->
**Theorem 3 (Maximal slope ratio).** The maximal ratio property holds for all finite-dimensional real inner product spaces, rings, modules, additive maps, and submodules as above.

Proof. Apply Theorem 2 to the imported real saturation property and the imported basic saturation properties. \(\square\)
