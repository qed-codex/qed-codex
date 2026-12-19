---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/FourierIsometryOnNormKernel.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This note establishes two identities for complex-valued functions on the additive group \(V=k^r\), where \(k\) is a finite field. The first is a product formula for the Gauss operator and its adjoint: composing the adjoint Gauss operator with the Gauss operator gives \(q=|k|\) times the identity minus the sum over nonzero multiplicative orbits. The second is a Fourier identity: if a function has zero sum on every nonzero multiplicative orbit, then its zero-free Fourier transform equals the sum of its Gauss transform over the affine hyperplane \(\{g:B(g,x)=1\}\). The proofs rest on elementary character sums over finite fields and on the invariance of hyperplanes under nonzero scaling.

Let \(k\) be a finite field, let \(r\ge 0\), and put \(V=k^r\). Write \(q=|k|\). For \(a,b\in V\), define
\[
B(a,b)=\sum_{i=1}^{r} a_i b_i\in k.
\]
For \(u\in k^\times\) and \(a\in V\), write \(u a=(u a_i)\). Let \(\psi:k\to\mathbb C^\times\) be an additive character, so \(\psi(s+t)=\psi(s)\psi(t)\). For a function \(\eta:V\to\mathbb C\), define
\[
N_\eta(a)=\sum_{u\in k^\times}\eta(u a),
\]
\[
G_\psi\eta(a)=\sum_{u\in k^\times}\psi(u)\eta(u a),
\]
\[
G_\psi^*\eta(a)=\sum_{u\in k^\times}\overline{\psi(u)}\,\eta(u^{-1}a),
\]
\[
\mathcal F_\psi\eta(b)=\sum_{\substack{a\in V\\ a\ne 0}}\psi(B(a,b))\eta(a),
\]
and
\[
H_\eta(b)=\sum_{\substack{a\in V\\ B(a,b)=1}}\eta(a).
\]
Thus \(N_\eta\) sums over the nonzero multiplicative orbit, \(G_\psi\) is the Gauss transform, \(G_\psi^*\) is its adjoint transform, \(\mathcal F_\psi\) is the Fourier transform with the zero vector omitted, and \(H_\eta\) sums over the affine hyperplane determined by \(B(\cdot,b)=1\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.gauss_operator_mul_adjoint_eq -->
**Theorem 1 (Gauss operator composed with its adjoint).** Let \(k\) be a finite field, let \(r\ge 0\), and let \(\psi:k\to\mathbb C^\times\) be a nontrivial additive character. For every function \(\varphi:V\to\mathbb C\) and every \(v\in V\),
\[
G_\psi(G_\psi^*\varphi)(v)=q\,\varphi(v)-N_\varphi(v),
\]
where \(q=|k|\) and \(G_\psi(G_\psi^*\varphi)\) means: apply \(G_\psi^*\) first, then apply \(G_\psi\).

Proof. We use the standard character sum
\[
\sum_{t\in k}\psi(st)=
\begin{cases}
q, & s=0,\\
0, & s\ne 0,
\end{cases}
\]
which holds because \(\psi\) is nontrivial: for \(s\ne0\), translation by \(s^{-1}y\) with \(\psi(y)\ne1\) makes the sum unchanged but multiplied by \(\psi(y)\). Subtracting the \(t=0\) term gives
\[
\sum_{t\in k^\times}\psi(st)=
\begin{cases}
q-1, & s=0,\\
-1, & s\ne 0.
\end{cases}
\]

Apply \(G_\psi^*\) first and then \(G_\psi\). For \(v\in V\),
\[
G_\psi(G_\psi^*\varphi)(v)
=\sum_{u\in k^\times}\psi(u)\sum_{d\in k^\times}\overline{\psi(d)}\,\varphi(d^{-1}u v)
=\sum_{u,d\in k^\times}\psi(u)\overline{\psi(d)}\,\varphi(d^{-1}u v).
\]
Set \(t=d^{-1}u\), so \(u=td\) and the map \((u,d)\mapsto(t,d)\) is a bijection \(k^\times\times k^\times\to k^\times\times k^\times\). Since \(\psi(d)\) is a root of unity, \(\overline{\psi(d)}=\psi(-d)\). Hence the coefficient of \(\varphi(t v)\) is
\[
\sum_{d\in k^\times}\psi(t d)\overline{\psi(d)}
=\sum_{d\in k^\times}\psi((t-1)d).
\]
For \(t=1\), this coefficient is \(q-1\). For \(t\ne1\), the element \(t-1\) is nonzero, so the same coefficient is \(-1\). Therefore
\[
G_\psi(G_\psi^*\varphi)(v)
=(q-1)\varphi(v)-\sum_{\substack{t\in k^\times\\ t\ne1}}\varphi(t v)
=q\varphi(v)-\sum_{t\in k^\times}\varphi(t v)
=q\varphi(v)-N_\varphi(v).
\]
The nontriviality of \(\psi\) was used exactly in the character sum above. \(\square\)

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.fourier_eq_down_comp_gauss -->
**Theorem 2 (Zero-free Fourier transform as a hyperplane sum of a Gauss transform).** Let \(k\) be a finite field, let \(r\ge 0\), and let \(\psi:k\to\mathbb C^\times\) be any additive character. Let \(\phi:V\to\mathbb C\) satisfy
\[
N_\phi(a)=0
\]
for every nonzero \(a\in V\). Then for every \(b\in V\),
\[
\mathcal F_\psi\phi(b)=H_{G_\psi\phi}(b).
\]
That is, the zero-free Fourier transform of \(\phi\) equals the hyperplane sum of the Gauss transform \(G_\psi\phi\).

Proof. For \(b\in V\),
\[
H_{G_\psi\phi}(b)
=\sum_{\substack{w\in V\\ B(w,b)=1}}\sum_{u\in k^\times}\psi(u)\phi(u w).
\]
Interchange the finite sums and set \(g=u w\). Since \(u\ne0\), the condition \(B(w,b)=1\) is equivalent to \(B(g,b)=u\). Thus
\[
H_{G_\psi\phi}(b)
=\sum_{u\in k^\times}\sum_{\substack{g\in V\\ B(g,b)=u}}\psi(B(g,b))\phi(g)
=\sum_{\substack{g\in V\\ B(g,b)\ne0}}\psi(B(g,b))\phi(g).
\]
The last equality holds because each nonzero value \(B(g,b)\) is a unit of \(k\), and it occurs for exactly one \(u\in k^\times\).

On the other hand,
\[
\mathcal F_\psi\phi(b)
=\sum_{\substack{g\in V\\ g\ne0}}\psi(B(g,b))\phi(g)
=\sum_{\substack{g\in V\\ B(g,b)\ne0}}\psi(B(g,b))\phi(g)
+\sum_{\substack{g\in V\\ g\ne0,\ B(g,b)=0}}\phi(g).
\]
It remains to show that the second sum is zero. Put
\[
P_b=\{g\in V:g\ne0,\ B(g,b)=0\}.
\]
For every \(g\in P_b\), the hypothesis gives \(N_\phi(g)=0\). Also \(P_b\) is invariant under multiplication by every \(u\in k^\times\), because \(B(u g,b)=uB(g,b)=0\) and \(u g\ne0\). Hence
\[
0=\sum_{g\in P_b}N_\phi(g)
=\sum_{g\in P_b}\sum_{u\in k^\times}\phi(u g)
=\sum_{u\in k^\times}\sum_{h\in P_b}\phi(h)
=(q-1)\sum_{h\in P_b}\phi(h).
\]
Since \(k\) is a finite field, \(q\ge2\), so \(q-1\ne0\) in \(\mathbb C\). Therefore \(\sum_{h\in P_b}\phi(h)=0\), and the desired identity follows. The hypothesis \(N_\phi(g)=0\) for nonzero \(g\) was used exactly to eliminate the sum over \(P_b\). \(\square\)
