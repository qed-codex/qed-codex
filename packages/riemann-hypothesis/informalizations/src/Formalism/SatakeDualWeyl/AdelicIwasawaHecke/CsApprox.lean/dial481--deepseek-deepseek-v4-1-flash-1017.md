---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsApprox.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the integral finite-adele approximation theorem: for a number field \(F\), every integral finite adele of \(F\) can be written as a diagonal element of the ring of integers \(O_F\) plus a nonzero element of \(O_F\) times another integral finite adele. The proof proceeds in three steps: compatibility of the local valuation with the integer valuation, local approximation in each completion, and a global approximation obtained by patching finitely many local approximations using the Chinese remainder theorem for ideals in a Dedekind domain.

Let \(F\) be a number field with ring of integers \(O_F\). For a height-one prime \(v\) of \(O_F\), write \(F_v\) for the complete nonarchimedean completion, \(O_v\) for its valuation ring, and \(\iota_v:O_F\to F_v\) for the diagonal embedding. Let \(\nu_v\) denote the valuation on \(F_v\), and let \(\operatorname{ord}_v\) denote the corresponding integer valuation on \(O_F\). The finite adele ring consists of tuples \((a_v)_v\in\prod_v F_v\) indexed by the height-one primes such that \(a_v\in O_v\) for all but finitely many \(v\), and an integral finite adele is one whose \(v\)-component lies in \(O_v\) for every \(v\).

**Lemma (valuation compatibility).** For every \(v\) and every \(r\in O_F\),
\[
\nu_v(\iota_v(r))=\operatorname{ord}_v(r).
\]
Indeed, the embedding \(O_F\to F_v\) factors through \(F\), and the valuation on the completion restricts to the integer valuation \(\operatorname{ord}_v\) on the ring of integers.

**Lemma (local approximation).** Let \(v\) be a height-one prime, let \(d\in O_F\) be nonzero, and let \(x\in O_v\). Then there exists \(s\in O_F\) such that
\[
\nu_v\bigl(x-\iota_v(s)\bigr)<\operatorname{ord}_v(d).
\]
Here the hypothesis \(d\neq0\) is used to ensure that \(\iota_v(d)\neq0\), so its valuation is a nonzero threshold. By density of \(F\) in the completion \(F_v\), choose \(b\in F\) with
\[
\nu_v(b-x)<\nu_v(\iota_v(d))=\operatorname{ord}_v(d).
\]
Since \(x\in O_v\) and \(d\in O_F\) is integral, the chosen \(b\) is integral at \(v\), i.e. \(\nu_v(b)\le 1\). The dense image of \(O_F\) in the integral local ring then supplies \(s\in O_F\) with
\[
\nu_v\bigl(\iota_v(s)-b\bigr)<\operatorname{ord}_v(d).
\]
Writing
\[
x-\iota_v(s)=-(b-x)-(\iota_v(s)-b),
\]
the nonarchimedean triangle inequality gives the desired strict bound.

**Lemma (global approximation).** Let \(e\in O_F\) be nonzero, and let \(a\) be an integral finite adele. Then there exists \(r\in O_F\) such that for every height-one prime \(w\),
\[
\nu_w\bigl(a_w-\iota_w(r)\bigr)\le \nu_w(\iota_w(e))=\operatorname{ord}_w(e).
\]
The nonzero hypothesis \(e\neq0\) gives a finite set \(S\) of primes at which \(e\) is not a unit. For each \(w\in S\), the local approximation lemma supplies \(s_w\in O_F\) with
\[
\nu_w\bigl(a_w-\iota_w(s_w)\bigr)<\operatorname{ord}_w(e).
\]
Using the Chinese remainder theorem for ideals in the Dedekind domain \(O_F\), choose \(r\in O_F\) satisfying
\[
r-s_w\in w^{m_w}
\]
for every \(w\in S\), where \(m_w\) is the exponent determined by the valuation of \(e\) at \(w\). Then at primes \(w\in S\), the congruence forces the difference \(r-s_w\) to be sufficiently divisible at \(w\), and the local strict bound combines with this divisibility to give the required non-strict inequality. At primes \(w\notin S\), the element \(e\) is a unit at \(w\), so \(\nu_w(\iota_w(e))=1\). Since \(a\) is integral and \(r\in O_F\), both \(a_w\) and \(\iota_w(r)\) lie in \(O_w\), hence their difference also lies in \(O_w\), giving \(\nu_w(a_w-\iota_w(r))\le 1=\nu_w(\iota_w(e))\). This proves the global approximation.

**Theorem (integral finite-adele approximation).** Let \(c\in O_F\) be nonzero, and let \(a\) be an integral finite adele. Then there exist \(r\in O_F\) and an integral finite adele \(y\) such that
\[
a=\Delta(r)+\Delta(c)y,
\]
where \(\Delta:O_F\to \mathbf A_{F,f}\) is the diagonal embedding into the finite adele ring and multiplication is the componentwise multiplication in the finite adele ring.

Apply the global approximation lemma with \(e=c\) to obtain \(r\in O_F\) such that
\[
\nu_u\bigl(a_u-\iota_u(r)\bigr)\le \nu_u(\iota_u(c))
\]
for every height-one prime \(u\). Define \(y\) componentwise by
\[
y_u=\iota_u(c)^{-1}\bigl(a_u-\iota_u(r)\bigr)\in F_u,
\]
that is, first form the difference \(a_u-\iota_u(r)\), and then multiply it on the left by \(\iota_u(c)^{-1}\). The hypothesis \(c\neq0\) ensures that \(\iota_u(c)\neq0\), so this is well-defined. Since the valuation is multiplicative, the inequality above gives
\[
\nu_u(y_u)
= \nu_u\bigl(\iota_u(c)^{-1}(a_u-\iota_u(r))\bigr)
= \frac{\nu_u\bigl(a_u-\iota_u(r)\bigr)}{\nu_u(\iota_u(c))}
\le 1,
\]
where division is in the multiplicative value monoid, i.e. multiplication by the inverse of \(\nu_u(\iota_u(c))\); equivalently, in additive exponent notation one subtracts the exponents. Hence \(y_u\in O_u\) for every \(u\), because integrality is characterized by \(\nu_u(y_u)\le 1\). Thus \(y\) is an integral finite adele. Finally, since \(c\neq0\), its diagonal image in the finite adele ring is invertible, and componentwise the definition of \(y\) gives
\[
a_u-\iota_u(r)=\iota_u(c)y_u.
\]
Therefore \(a-\Delta(r)=\Delta(c)y\), equivalently \(a=\Delta(r)+\Delta(c)y\). This is precisely the asserted integral finite-adele approximation theorem.
