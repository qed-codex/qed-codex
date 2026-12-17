---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HNStep.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The module develops two facts inside a Harder–Narasimhan formalism for submodules of a module over a ring, mapped additively into a finite-dimensional real inner product space. The main theorem is a step-construction theorem: from six hypotheses—degree supermodularity, a minimum/maximum-slope characterization, a ratio-maximality principle, a finite-supremum property, saturation realizability, and basic saturation facts—one obtains the four defining properties of the imported Harder–Narasimhan step `hnStep ρ L θ`.

The central idea is to fix a real slope threshold \(\theta\) and study the auxiliary function
\[
g_\theta(N)=d_\rho(N)-\theta\,r_\rho(N),
\]
where \(d_\rho(N)\) is the degree of the image lattice of \(N\) and \(r_\rho(N)\) is the imported rank. The degree-supermodularity hypothesis makes \(g_\theta\) supermodular on submodules inside \(L\). The slope-characterization hypothesis identifies the condition \(\theta\le m^-_\rho(N)\) with \(g_\theta\)-maximality of \(N\). A finite-supremum property reduces a supremum over all such submodules to a finite supremum, and saturation plus ratio maximality force the resulting supremum to be saturated and to have strictly smaller \(g_\theta\)-value on every proper extension.

The other declaration is the elementary monotonicity lemma that inclusion of submodules is preserved by taking image lattices.

## Setting and notation

Let \(R\) be a ring, let \(V\) be an \(R\)-module, and let \(E\) be a real inner product space, finite-dimensional in the lattice statements. Let \(\rho:V\to E\) be an additive homomorphism.

For a submodule \(N\le V\), let \(z_\rho(N)\) denote the image of \(N\) under \(\rho\), regarded as an integer submodule of \(E\). For a discrete \(\mathbb Z\)-submodule \(I\le E\), its rank \(\operatorname{rk}_{\mathrm F}(I)\) is its \(\mathbb Z\)-rank, its degree \(\operatorname{deg}_{\mathrm F}(I)=-\log\operatorname{covol}(I)\) (where \(\operatorname{covol}(I)=\sqrt{\det G}\) is the square root of the Gram determinant of a \(\mathbb Z\)-basis of \(I\)), and its slope is \(\operatorname{slope}_{\mathrm F}(I)=\operatorname{deg}_{\mathrm F}(I)/\operatorname{rk}_{\mathrm F}(I)\). Let
\[
d_\rho(N)=\operatorname{deg}_{\mathrm F}(z_\rho(N)),\qquad
r_\rho(N)=\operatorname{rk}_{\mathrm F}(z_\rho(N)),\qquad
s_\rho(N)=\operatorname{slope}_{\mathrm F}(z_\rho(N))
\]
be the degree (`deg ρ N`), rank (`rk ρ N`), and slope (`slope ρ N`) of the image lattice \(z_\rho(N)\). The predicate `IsLat ρ L` means that \(\rho\) is injective on \(L\) and \(z_\rho(L)\) is discrete in \(E\). The saturation of \(I\le J\) is \(\operatorname{satur}(J,I)=J\cap\mathbb R I\), and `IsSat ρ L N` means \(N\le L\) and \(z_\rho(N)\) is saturated in \(z_\rho(L)\), i.e. \(z_\rho(L)\cap\mathbb R z_\rho(N)=z_\rho(N)\). The maximal and minimal slopes are defined by
\[
m^+_\rho(L)=\texttt{muMax}\,\rho\,L=\sup\{s_\rho(N): N\le L,\ N\ne 0\},
\]
\[
m^-_\rho(L)=\texttt{muMin}\,\rho\,L=\inf\{\operatorname{slope}_{\mathrm F}(Q_\rho(L,N)): \texttt{IsSat}\,\rho\,L\,N,\ N\ne L\},
\]
and the Harder–Narasimhan step `hnStep ρ L θ` is defined as the supremum
\[
\operatorname{hnStep}_\rho(L,\theta)=\bigvee\{N\le L : N\ne 0,\ \theta\le m^-_\rho(N)\}.
\]

Rank is integer-valued and is regarded as real in products with \(\theta\). The quotient of image lattices is
\[
Q_\rho(L,S)=\operatorname{quot}(z_\rho(L),z_\rho(S)),
\]
obtained by orthogonally projecting \(z_\rho(L)\) onto the orthogonal complement of \(\mathbb R z_\rho(S)\) in \(E\).

## Image-lattice monotonicity

**Lemma.** Let \(R\) be a ring, \(V\) an \(R\)-module, and \(E\) a normed additive group with real inner product space structure. For every additive homomorphism \(\rho:V\to E\) and submodules \(A\le B\le V\),
\[
z_\rho(A)\le z_\rho(B).
\]

**Proof.** If \(x\in z_\rho(A)\), then \(x=\rho(y)\) for some \(y\in A\). Since \(A\le B\), we have \(y\in B\), hence \(x=\rho(y)\in z_\rho(B)\). Thus \(z_\rho(A)\subseteq z_\rho(B)\). \(\square\)

This lemma is used later to supply the inclusion \(z_\rho(F)\le z_\rho(L)\) when applying the saturation properties to a submodule \(F\le L\).

## The six hypotheses

The main theorem assumes the following six properties, each quantified over all admissible \(R,V,E,\rho,L\) with \(E\) finite-dimensional and with the indicated lattice condition `IsLat ρ L`.

1. **Degree supermodularity.** If `IsLat ρ L`, then for all \(A,B\le L\),
\[
r_\rho(A\sqcup B)+r_\rho(A\sqcap B)=r_\rho(A)+r_\rho(B),
\]
and
\[
d_\rho(A)+d_\rho(B)\le d_\rho(A\sqcup B)+d_\rho(A\sqcap B).
\]

2. **Minimum/maximum-slope characterization.** If `IsLat ρ L` and \(L\ne 0\), then for every real \(\theta\),
\[
\theta\ge m^+_\rho(L)
\iff
\forall N\le L,\quad d_\rho(N)\le \theta\,r_\rho(N),
\]
and
\[
\theta\le m^-_\rho(L)
\iff
\forall N\le L,\quad
\theta\bigl(r_\rho(L)-r_\rho(N)\bigr)\le d_\rho(L)-d_\rho(N).
\]
Moreover, there exists a nonzero saturated submodule \(N\le L\) with
\[
s_\rho(N)=m^+_\rho(L),
\]
and
\[
m^-_\rho(L)\le s_\rho(L)\le m^+_\rho(L).
\]

3. **Ratio maximality.** If `IsLat ρ L`, and if \(S\) is saturated in \(L\) and \(S\ne L\), then there exists \(P\) with
\[
S<P,\qquad P\text{ saturated in }L,
\]
such that for every \(Q\) with \(S<Q\le L\),
\[
\bigl(d_\rho(Q)-d_\rho(S)\bigr)\bigl(r_\rho(P)-r_\rho(S)\bigr)
\le
\bigl(d_\rho(P)-d_\rho(S)\bigr)\bigl(r_\rho(Q)-r_\rho(S)\bigr).
\]

4. **Finite suprema.** If `IsLat ρ L`, then for every set \(\mathcal S\) of submodules all contained in \(L\), there exists a finite subset \(T\subseteq \mathcal S\) such that
\[
\bigvee \mathcal S=\bigvee T.
\]

5. **Saturation realizability.** If `IsLat ρ L`, then for every \(N\le L\), there exists \(N^\star\) with
\[
N\le N^\star\le L
\]
and
\[
z_\rho(N^\star)=\operatorname{satur}\bigl(z_\rho(L),z_\rho(N)\bigr),
\]
where \(\operatorname{satur}\) is `Formalism.F.satur`.

6. **Basic saturation facts.** If \(L\) is a lattice, then:
   - every \(N\le L\) satisfies `IsLat ρ N`;
   - if \(A\le B\le L\), then \(r_\rho(A)\le r_\rho(B)\), and if \(r_\rho(A)=r_\rho(B)\), then \(d_\rho(A)\le d_\rho(B)\);
   - if \(S\) is saturated in \(L\), \(S\le N\le L\), and \(r_\rho(N)=r_\rho(S)\), then \(N=S\);
   - for \(N\le L\), \(r_\rho(N)=0\) if and only if \(N=0\);
   - \(d_\rho(0)=0\), and both \(0\) and \(L\) are saturated in \(L\);
   - if \(S\) is saturated in \(L\), then
\[
\operatorname{rk}_{\mathrm F}\bigl(Q_\rho(L,S)\bigr)=r_\rho(L)-r_\rho(S),
\qquad
r_\rho(S)\le r_\rho(L),
\]
and
\[
\operatorname{deg}_{\mathrm F}\bigl(Q_\rho(L,S)\bigr)=d_\rho(L)-d_\rho(S),
\]
where \(\operatorname{rk}_{\mathrm F}\) and \(\operatorname{deg}_{\mathrm F}\) are `Formalism.F.rk` and `Formalism.F.deg`.

## Auxiliary lemmas for the main theorem

Assume the six hypotheses. Fix \(L\) with `IsLat ρ L` and a real number \(\theta\). Define
\[
g_\theta(N)=d_\rho(N)-\theta\,r_\rho(N).
\]

**Lemma A (supermodularity of \(g_\theta\)).** For all \(A,B\le L\),
\[
g_\theta(A)+g_\theta(B)
\le
g_\theta(A\sqcup B)+g_\theta(A\sqcap B).
\]

**Proof.** By degree supermodularity,
\[
d_\rho(A)+d_\rho(B)\le d_\rho(A\sqcup B)+d_\rho(A\sqcap B),
\]
and the rank identity gives
\[
r_\rho(A)+r_\rho(B)=r_\rho(A\sqcup B)+r_\rho(A\sqcap B).
\]
Subtracting \(\theta\) times the rank identity from the degree inequality yields the claim. \(\square\)

**Lemma B (\(g_\theta\)-maximality and minimum slope).** For \(M\le L\) with \(M\ne 0\),
\[
\theta\le m^-_\rho(M)
\iff
\forall N\le M,\quad g_\theta(N)\le g_\theta(M).
\]

**Proof.** The basic saturation facts give `IsLat ρ M` from \(M\le L\). Apply the minimum-slope characterization to \(M\):
\[
\theta\le m^-_\rho(M)
\iff
\forall N\le M,\quad
\theta\bigl(r_\rho(M)-r_\rho(N)\bigr)\le d_\rho(M)-d_\rho(N).
\]
Rearranging gives exactly \(d_\rho(N)-\theta r_\rho(N)\le d_\rho(M)-\theta r_\rho(M)\), i.e. \(g_\theta(N)\le g_\theta(M)\). \(\square\)

We say that a submodule \(A\le L\) is \(g_\theta\)-maximal if \(g_\theta(N)\le g_\theta(A)\) for every \(N\le A\).

**Lemma C (joins of \(g_\theta\)-maximal submodules).** If \(A,B\le L\) are \(g_\theta\)-maximal, then \(A\sqcup B\) is \(g_\theta\)-maximal.

**Proof.** Let \(N\le A\sqcup B\). Applying supermodularity to \(N\) and \(A\),
\[
g_\theta(N)+g_\theta(A)
\le
g_\theta(N\sqcup A)+g_\theta(N\sqcap A).
\]
Since \(N\sqcap A\le A\) and \(A\) is \(g_\theta\)-maximal, \(g_\theta(N\sqcap A)\le g_\theta(A)\). Hence
\[
g_\theta(N)\le g_\theta(N\sqcup A).
\]
Now apply supermodularity to \(N\sqcup A\) and \(B\):
\[
g_\theta(N\sqcup A)+g_\theta(B)
\le
g_\theta\bigl((N\sqcup A)\sqcup B\bigr)
+
g_\theta\bigl((N\sqcup A)\sqcap B\bigr).
\]
Since \(N\le A\sqcup B\), we have \((N\sqcup A)\sqcup B=A\sqcup B\). Also \((N\sqcup A)\sqcap B\le B\), and \(B\) is \(g_\theta\)-maximal, so the last term is at most \(g_\theta(B)\). Thus
\[
g_\theta(N\sqcup A)\le g_\theta(A\sqcup B).
\]
Combining with \(g_\theta(N)\le g_\theta(N\sqcup A)\) gives \(g_\theta(N)\le g_\theta(A\sqcup B)\). \(\square\)

## Main theorem: construction of the Harder–Narasimhan step

**Theorem.** Assume the six hypotheses above. Let \(R\) be a ring, \(V\) an \(R\)-module, \(E\) a finite-dimensional real inner product space, \(\rho:V\to E\) additive, and \(L\le V\) with `IsLat ρ L`. For every real \(\theta\), put
\[
F=\text{hnStep}_\rho(L,\theta).
\]
Then:

1. \(F\) is saturated in \(L\);
2. if \(F\ne 0\), then \(\theta\le m^-_\rho(F)\);
3. for every \(N\le L\) with \(N\ne 0\), if \(\theta\le m^-_\rho(N)\), then \(N\le F\);
4. for every \(N\) with \(F<N\le L\),
\[
d_\rho(N)-d_\rho(F)
<
\theta\bigl(r_\rho(N)-r_\rho(F)\bigr).
\]

These are exactly the four defining clauses of the Harder–Narasimhan step property.

**Proof.** Define
\[
\mathcal S_\theta
=
\{N\le L : N\ne 0,\ \theta\le m^-_\rho(N)\}.
\]
By the finite-supremum property, choose a finite subset \(T\subseteq \mathcal S_\theta\) such that
\[
\bigvee \mathcal S_\theta=\bigvee T.
\]
The proof uses the defining equality of the imported construction `hnStep ρ L θ` with the supremum of \(\mathcal S_\theta\), so
\[
F=\bigvee \mathcal S_\theta=\bigvee T.
\]

First, \(F\le L\) and \(F\) is \(g_\theta\)-maximal. Indeed, the zero submodule is trivially \(g_\theta\)-maximal. By Lemma C, the join of two \(g_\theta\)-maximal submodules contained in \(L\) is again \(g_\theta\)-maximal. Each member of \(T\) is \(g_\theta\)-maximal by Lemma B, because it lies in \(\mathcal S_\theta\). Induction over the finite set \(T\) therefore gives that \(F=\bigvee T\) is contained in \(L\) and is \(g_\theta\)-maximal:
\[
\forall N\le F,\quad g_\theta(N)\le g_\theta(F).
\]

Next, prove that \(F\) is saturated. Apply saturation realizability to \(F\) to obtain \(F'\) with
\[
F\le F'\le L
\]
and
\[
z_\rho(F')=\operatorname{satur}\bigl(z_\rho(L),z_\rho(F)\bigr).
\]
The inclusion \(z_\rho(F)\le z_\rho(L)\) needed here is supplied by the image-lattice monotonicity lemma. The imported saturation properties `Formalism.F.saturProps` give that \(F'\) is saturated in \(L\) and that
\[
r_\rho(F')=r_\rho(F).
\]
If \(F'=0\), then \(F=0\), and the basic saturation facts give that \(0\) is saturated in \(L\). If \(F'\ne 0\), then \(F'\) is \(g_\theta\)-maximal. Indeed, for \(M\le F'\), supermodularity applied to \(M\) and \(F\) and the \(g_\theta\)-maximality of \(F\) give
\[
g_\theta(M)\le g_\theta(M\sqcup F).
\]
Since \(F\le M\sqcup F\le F'\) and \(r_\rho(F')=r_\rho(F)\), rank monotonicity forces \(r_\rho(M\sqcup F)=r_\rho(F')\), and the equal-rank degree monotonicity from the basic saturation facts gives
\[
d_\rho(M\sqcup F)\le d_\rho(F').
\]
Hence \(g_\theta(M\sqcup F)\le g_\theta(F')\), so \(g_\theta(M)\le g_\theta(F')\). By Lemma B, \(\theta\le m^-_\rho(F')\). Thus \(F'\in\mathcal S_\theta\), and since \(F\) is the supremum of \(\mathcal S_\theta\), we have \(F'\le F\). Together with \(F\le F'\), this gives \(F=F'\). Therefore \(F\) is saturated in \(L\).

The first three clauses now follow. Clause 1 is the saturation just proved. If \(F\ne 0\), Lemma B and the \(g_\theta\)-maximality of \(F\) give \(\theta\le m^-_\rho(F)\), which is clause 2. Clause 3 holds because every nonzero \(N\le L\) with \(\theta\le m^-_\rho(N)\) belongs to \(\mathcal S_\theta\), and \(F\) is the supremum of \(\mathcal S_\theta\).

It remains to prove the strict slope inequality. Let \(N\) satisfy \(F<N\le L\). Suppose, for contradiction, that
\[
d_\rho(N)-d_\rho(F)
\ge
\theta\bigl(r_\rho(N)-r_\rho(F)\bigr).
\]
Since \(F\) is saturated and \(F<N\le L\), the strictness part of the basic saturation facts gives
\[
r_\rho(F)<r_\rho(N).
\]
Also \(F\ne L\), because \(F<N\le L\). Apply ratio maximality to the saturated submodule \(F\) of \(L\). This gives a saturated submodule \(N_0\) with
\[
F<N_0\le L
\]
such that for every \(Q\) with \(F<Q\le L\),
\[
\bigl(d_\rho(Q)-d_\rho(F)\bigr)\bigl(r_\rho(N_0)-r_\rho(F)\bigr)
\le
\bigl(d_\rho(N_0)-d_\rho(F)\bigr)\bigl(r_\rho(Q)-r_\rho(F)\bigr).
\]
Using the assumed inequality for \(N\) and the ratio maximality inequality for \(Q=N\), together with \(r_\rho(N)>r_\rho(F)\) and \(r_\rho(N_0)>r_\rho(F)\), yields
\[
\theta\bigl(r_\rho(N_0)-r_\rho(F)\bigr)
\le
d_\rho(N_0)-d_\rho(F).
\tag{*}
\]

We now show that \(N_0\) is \(g_\theta\)-maximal. Let \(M\le N_0\). Supermodularity applied to \(M\) and \(F\), together with the \(g_\theta\)-maximality of \(F\), gives
\[
g_\theta(M)\le g_\theta(M\sqcup F).
\]
If \(M\sqcup F=F\), then \(g_\theta(M)\le g_\theta(F)\), and \((*)\) is equivalent to \(g_\theta(F)\le g_\theta(N_0)\). If \(F<M\sqcup F\le N_0\), apply the ratio maximality inequality to \(Q=M\sqcup F\). Combining it with \((*)\) and the rank monotonicity \(r_\rho(M\sqcup F)\le r_\rho(N_0)\), and then cancelling the positive factor \(r_\rho(N_0)-r_\rho(F)\), gives
\[
g_\theta(M\sqcup F)\le g_\theta(N_0).
\]
In either case, \(g_\theta(M)\le g_\theta(N_0)\). Thus \(N_0\) is \(g_\theta\)-maximal. By Lemma B,
\[
\theta\le m^-_\rho(N_0).
\]
Hence \(N_0\in\mathcal S_\theta\), so \(N_0\le F\), because \(F\) is the supremum of \(\mathcal S_\theta\). This contradicts \(F<N_0\). Therefore no such \(N\) can violate the strict inequality, and clause 4 holds. \(\square\)
