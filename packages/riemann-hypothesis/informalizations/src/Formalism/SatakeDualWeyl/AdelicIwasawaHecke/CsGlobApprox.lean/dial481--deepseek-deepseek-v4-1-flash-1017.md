---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsGlobApprox.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $F$ be a number field with ring of integers $\mathcal O_F$. For a height-one prime $\mathfrak p$ of $\mathcal O_F$, let $F_{\mathfrak p}$ be the completion of $F$ at $\mathfrak p$, let $\mathcal O_{F,\mathfrak p}=\{x\in F_{\mathfrak p}:\nu_{\mathfrak p}(x)\le1\}$ be its valuation ring, and let $\mathrm{ev}_{\mathfrak p}:F\to F_{\mathfrak p}$ be the canonical embedding. Here $\nu_{\mathfrak p}$ is the normalized discrete multiplicative valuation on $F_{\mathfrak p}$. On $\mathcal O_F$ we write $\nu_{\mathfrak p}^{\mathrm{int}}$ for the normalized discrete multiplicative valuation at $\mathfrak p$, taking values in $\{0\}\cup\gamma^{\mathbb Z}$ (with generator $\gamma<1$ matching the value group of $\nu_{\mathfrak p}$): it sends $0$ to $0$, and for nonzero $u\in\mathcal O_F$ it sends $u$ to $\gamma^e$, where $e\in\mathbb N$ is the exponent of $\mathfrak p$ in the factorization of the principal ideal $(u)$.

The main result of the module is the global integral-adele approximation theorem: every integral finite adele is congruent modulo a nonzero integral element $D$ to a global integer, with integral quotient. The proof reduces the global statement to local approximation in each completion and then patches the local choices by the Chinese remainder theorem over the finitely many primes dividing $D$. Two preliminary results establish the compatibility of the completion and integral valuations and the local approximation statement.

<!-- lean: Formalism.UG.P.csGlobApprox_vD -->
**Theorem 1 (Compatibility of the completion valuation with the integral valuation).** Let $u\in\mathcal O_F$. Then
\[
\nu_{\mathfrak p}\bigl(\mathrm{ev}_{\mathfrak p}(u)\bigr)=\nu_{\mathfrak p}^{\mathrm{int}}(u).
\]

Indeed, the completion $F_{\mathfrak p}$ is defined by completing $F$ with respect to the $\mathfrak p$-adic valuation, so the canonical embedding $\mathrm{ev}_{\mathfrak p}$ preserves the valuation. The principal ideal $(u)$ factors over the height-one primes of the Dedekind domain $\mathcal O_F$; if $e\in\mathbb N$ is the exponent of $\mathfrak p$ in this factorization, then the integral multiplicative valuation of $u$ is $\nu_{\mathfrak p}^{\mathrm{int}}(u)=\gamma^e$ (where $\gamma<1$ generates the value group), matching the valuation of $\mathrm{ev}_{\mathfrak p}(u)$ in $F_{\mathfrak p}$. The zero case is immediate.

<!-- lean: Formalism.UG.P.csGlobApprox_local -->
**Theorem 2 (Local approximation modulo a nonzero integral element).** Let $E\in\mathcal O_F$ with $E\neq0$, and let $x\in\mathcal O_{F,\mathfrak p}$. Then there exists $s\in\mathcal O_F$ such that
\[
\nu_{\mathfrak p}\bigl(x-\mathrm{ev}_{\mathfrak p}(s)\bigr)\le \nu_{\mathfrak p}\bigl(\mathrm{ev}_{\mathfrak p}(E)\bigr).
\]

Set $\delta=\mathrm{ev}_{\mathfrak p}(E)$. Since $E\neq0$ and $\mathrm{ev}_{\mathfrak p}$ is injective, $\delta\neq0$, so $\nu_{\mathfrak p}(\delta)\neq0$. Also $\nu_{\mathfrak p}(\delta)\le1$ because $E\in\mathcal O_F$ and Theorem 1. The valuation ring $\mathcal O_{F,\mathfrak p}$ is open in $F_{\mathfrak p}$, and the image of $F$ is dense in $F_{\mathfrak p}$. Hence there exists $f\in F$ with $\nu_{\mathfrak p}\bigl((f-x)\delta^{-1}\bigr)\le1$, equivalently $\nu_{\mathfrak p}(f-x)\le\nu_{\mathfrak p}(\delta)$. Since $x$ is integral, $\nu_{\mathfrak p}(x)\le1$, so the ultrametric inequality gives
\[
\nu_{\mathfrak p}(f)\le \max\{\nu_{\mathfrak p}(f-x),\nu_{\mathfrak p}(x)\}\le1.
\]
Thus $f$ is integral at $\mathfrak p$. By density of $\mathcal O_F$ in the integral elements $\mathcal O_{F,\mathfrak p}$, and using the nonzero precision $\nu_{\mathfrak p}(\delta)$ together with Theorem 1 to identify it with the integral valuation of $E$, choose $s\in\mathcal O_F$ with $\nu_{\mathfrak p}(s-f)<\nu_{\mathfrak p}(\delta)$. Finally,
\[
x-s=(x-f)+(f-s),
\]
so the ultrametric inequality yields
\[
\nu_{\mathfrak p}(x-s)\le \max\{\nu_{\mathfrak p}(x-f),\nu_{\mathfrak p}(f-s)\}\le\nu_{\mathfrak p}(\delta).
\]
This proves the claim.

Now let $\mathbb A_{F,f}$ be the finite adele ring of $F$, the restricted product of the completions $F_{\mathfrak p}$ with respect to the valuation rings $\mathcal O_{F,\mathfrak p}$ over all height-one primes $\mathfrak p$. Let $j_F:F\to\mathbb A_{F,f}$ be the diagonal embedding, whose component at $\mathfrak p$ is $\mathrm{ev}_{\mathfrak p}$. Let
\[
\widehat{\mathcal O}_F=\{a\in\mathbb A_{F,f}: a_{\mathfrak p}\in\mathcal O_{F,\mathfrak p}\text{ for every }\mathfrak p\}
\]
be the subring of integral finite adeles. We say that $F$ has the integral-adele approximation property if, for every nonzero $D\in\mathcal O_F$ and every $a\in\widehat{\mathcal O}_F$, there exist $r_0\in\mathcal O_F$ and $y\in\widehat{\mathcal O}_F$ such that
\[
a=j_F(r_0)+j_F(D)y
\]
in $\mathbb A_{F,f}$; here $j_F(D)y$ denotes coordinatewise multiplication by the diagonal adele $j_F(D)$.

<!-- lean: Formalism.UG.P.csGlob_intAdApprox -->
**Theorem 3 (Global integral-adele approximation).** Every number field $F$ has the integral-adele approximation property: for every nonzero $D\in\mathcal O_F$ and every $a\in\widehat{\mathcal O}_F$, there exist $r_0\in\mathcal O_F$ and $y\in\widehat{\mathcal O}_F$ such that
\[
a=j_F(r_0)+j_F(D)y.
\]

Let $S=\{\mathfrak p:D\in\mathfrak p\}$. Since $D\neq0$ and $\mathcal O_F$ is a Dedekind domain, the nonzero principal ideal $(D)$ has only finitely many prime divisors, so $S$ is finite. For each $\mathfrak p\in S$, Theorem 2 gives $t_{\mathfrak p}\in\mathcal O_F$ with
\[
\nu_{\mathfrak p}\bigl(a_{\mathfrak p}-\mathrm{ev}_{\mathfrak p}(t_{\mathfrak p})\bigr)
\le \nu_{\mathfrak p}\bigl(\mathrm{ev}_{\mathfrak p}(D)\bigr).
\]
For each $\mathfrak p\in S$, choose $n_{\mathfrak p}\in\mathbb N$ such that $D\notin\mathfrak p^{n_{\mathfrak p}}$; this is possible because $D\neq0$ and $\bigcap_{n\ge0}\mathfrak p^n=(0)$ in the Dedekind domain $\mathcal O_F$. The ideals $\mathfrak p^{n_{\mathfrak p}}$, for $\mathfrak p\in S$, are pairwise comaximal, so the Chinese remainder theorem gives $r_0\in\mathcal O_F$ satisfying
\[
r_0-t_{\mathfrak p}\in\mathfrak p^{n_{\mathfrak p}}
\]
for every $\mathfrak p\in S$. Since $D\notin\mathfrak p^{n_{\mathfrak p}}$, the defining property of the discrete valuation gives
\[
\nu_{\mathfrak p}^{\mathrm{int}}(r_0-t_{\mathfrak p})<\nu_{\mathfrak p}^{\mathrm{int}}(D),
\]
and Theorem 1 transfers this inequality to the completion valuation. Combining this strict bound with the local bound for $t_{\mathfrak p}$ and the ultrametric inequality yields
\[
\nu_{\mathfrak p}\bigl(a_{\mathfrak p}-\mathrm{ev}_{\mathfrak p}(r_0)\bigr)
\le \nu_{\mathfrak p}\bigl(\mathrm{ev}_{\mathfrak p}(D)\bigr)
\]
for $\mathfrak p\in S$.

If $\mathfrak p\notin S$, then $D\notin\mathfrak p$, so by Theorem 1 we have $\nu_{\mathfrak p}(\mathrm{ev}_{\mathfrak p}(D))=1$. Since $a_{\mathfrak p}$ and $\mathrm{ev}_{\mathfrak p}(r_0)$ are both integral, their difference is integral, hence
\[
\nu_{\mathfrak p}\bigl(a_{\mathfrak p}-\mathrm{ev}_{\mathfrak p}(r_0)\bigr)\le1
=\nu_{\mathfrak p}\bigl(\mathrm{ev}_{\mathfrak p}(D)\bigr).
\]
Thus the displayed bound holds for every height-one prime $\mathfrak p$.

Now define
\[
y_{\mathfrak p}=\frac{a_{\mathfrak p}-\mathrm{ev}_{\mathfrak p}(r_0)}{\mathrm{ev}_{\mathfrak p}(D)}
\in F_{\mathfrak p}.
\]
This is well-defined because $D\neq0$ implies $\mathrm{ev}_{\mathfrak p}(D)\neq0$ in the field $F_{\mathfrak p}$. The bound above gives $\nu_{\mathfrak p}(y_{\mathfrak p})\le1$, so $y_{\mathfrak p}\in\mathcal O_{F,\mathfrak p}$ for every $\mathfrak p$. Hence $y=(y_{\mathfrak p})$ belongs to $\widehat{\mathcal O}_F$. Coordinatewise,
\[
a_{\mathfrak p}=\mathrm{ev}_{\mathfrak p}(r_0)+\mathrm{ev}_{\mathfrak p}(D)y_{\mathfrak p},
\]
so in the finite adele ring,
\[
a=j_F(r_0)+j_F(D)y.
\]
This proves the integral-adele approximation property.
