---
module: "src/Formalism/SmithDeterminants/StatementGram.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces a factorial-weighted Fock pairing on multivariate polynomials with integer coefficients and with Gaussian-integer coefficients. For a variable set $\Sigma$, write $\mathbb Z[\Sigma]$ for the multivariate polynomial ring over $\mathbb Z$, and let $\mathbb G$ denote the Gaussian integers with its conjugation $z\mapsto \overline z$, its integer real and imaginary parts $\operatorname{Re}z,\operatorname{Im}z$, and its standard embedding $\iota_{\mathbb G}:\mathbb G\to\mathbb C$. For a polynomial $P$, let $\operatorname{supp}(P)$ be the finite set of exponent vectors with nonzero coefficient, and let $P_\nu$ be the coefficient of the monomial $X^\nu$. For a finitely supported exponent vector $\nu$, let $\deg(\nu)=\sum_x \nu(x)$ be its total degree. A polynomial is homogeneous of degree $e$ when every monomial in its support has total degree $e$. The main assertions are two universally quantified proposition schemata: one for integer Gram matrices and one for Gaussian-integer Gram matrices. They assert divisibility of entries by monomial factorials, positive definiteness after coefficient casting, determinant positivity and bounds, and $p$-adic valuation inequalities. The module defines these propositions but does not assert or prove them.

<!-- lean: Formalism.A.mfact -->
**Definition 1 (Monomial factorial weight).** For a finitely supported exponent vector $w$ on $\Sigma$, set
$$ \operatorname{mfact}(w)=\prod_{x\in\Sigma} w(x)!, $$
where only finitely many factors differ from $1$.

<!-- lean: Formalism.A.fockZ -->
**Definition 2 (Integer Fock pairing).** For $F_{\mathbb Z},H_{\mathbb Z}\in\mathbb Z[\Sigma]$, define
$$ \operatorname{fockZ}(F_{\mathbb Z},H_{\mathbb Z})=\sum_{u\in\operatorname{supp}(F_{\mathbb Z})} (F_{\mathbb Z})_u (H_{\mathbb Z})_u \operatorname{mfact}(u)\in\mathbb Z. $$

<!-- lean: Formalism.A.gramZ -->
**Definition 3 (Integer Gram matrix).** For a family $P_{\mathbb Z}:\Lambda\to\mathbb Z[\Sigma]$, define the $\Lambda\times\Lambda$ matrix $\operatorname{gramZ}(P_{\mathbb Z})$ by
$$ \operatorname{gramZ}(P_{\mathbb Z})_{i,j}=\operatorname{fockZ}(P_{\mathbb Z}(i),P_{\mathbb Z}(j)). $$

<!-- lean: Formalism.A.l1Z -->
**Definition 4 (Integer coefficient $\ell^1$-norm).** For $Q_{\mathbb Z}\in\mathbb Z[\Sigma]$, set
$$ \operatorname{l1Z}(Q_{\mathbb Z})=\sum_{v\in\operatorname{supp}(Q_{\mathbb Z})} |(Q_{\mathbb Z})_v|\in\mathbb Z. $$

<!-- lean: Formalism.A.famZ -->
**Definition 5 (Integer monomial translate family).** Given $A_{\mathbb Z}:\Lambda\to\mathbb Z[\Sigma]$ and $\beta_{\mathbb Z}:\Lambda\to(\Sigma\to_0\mathbb N)$, define for $i\in\Lambda$
$$ \operatorname{famZ}(A_{\mathbb Z},\beta_{\mathbb Z})(i)=A_{\mathbb Z}(i)X^{\beta_{\mathbb Z}(i)}, $$
where $X^{\beta_{\mathbb Z}(i)}$ is the monomial with exponent vector $\beta_{\mathbb Z}(i)$ and coefficient $1$.

<!-- lean: Formalism.A.fockG -->
**Definition 6 (Gaussian Fock pairing).** For $F_{\mathbb G},H_{\mathbb G}\in\mathbb G[\Sigma]$, define
$$ \operatorname{fockG}(F_{\mathbb G},H_{\mathbb G})=\sum_{r\in\operatorname{supp}(F_{\mathbb G})} (F_{\mathbb G})_r \overline{(H_{\mathbb G})_r} \operatorname{mfact}(r)\in\mathbb G, $$
where $\operatorname{mfact}(r)$ is regarded as a Gaussian integer.

<!-- lean: Formalism.A.gramG -->
**Definition 7 (Gaussian Gram matrix).** For a family $P_{\mathbb G}:\Lambda\to\mathbb G[\Sigma]$, define the $\Lambda\times\Lambda$ matrix $\operatorname{gramG}(P_{\mathbb G})$ by
$$ \operatorname{gramG}(P_{\mathbb G})_{i,j}=\operatorname{fockG}(P_{\mathbb G}(i),P_{\mathbb G}(j)). $$

<!-- lean: Formalism.A.l1G -->
**Definition 8 (Gaussian coefficient $\ell^1$-norm).** For $Q_{\mathbb G}\in\mathbb G[\Sigma]$, set
$$ \operatorname{l1G}(Q_{\mathbb G})=\sum_{t\in\operatorname{supp}(Q_{\mathbb G})} |\iota_{\mathbb G}((Q_{\mathbb G})_t)|\in\mathbb R, $$
where the modulus is the complex modulus.

<!-- lean: Formalism.A.famG -->
**Definition 9 (Gaussian monomial translate family).** Given $A_{\mathbb G}:\Lambda\to\mathbb G[\Sigma]$ and $\beta_{\mathbb G}:\Lambda\to(\Sigma\to_0\mathbb N)$, define for $i\in\Lambda$
$$ \operatorname{famG}(A_{\mathbb G},\beta_{\mathbb G})(i)=A_{\mathbb G}(i)X^{\beta_{\mathbb G}(i)}. $$

For a prime $p$ and an integer $N$, let $\operatorname{padicValInt}(p,N)$ denote the exponent of $p$ in $N$; for a natural number $n$, let $\operatorname{padicValNat}(p,n)$ denote the analogous exponent. The real logarithm $\log$ is used with the formal convention $\log 0=0$. A square matrix is positive definite when its quadratic or Hermitian form is positive on every nonzero vector; in the Gaussian case this is applied after applying $\iota_{\mathbb G}$ entrywise.

<!-- lean: Formalism.A.GramZ -->
**Proposition 10 (Integer Gram determinant assertion).** The proposition states that for every choice of $k,s\in\mathbb N$, every finite index set $\Lambda$, every family $E_{\mathbb Z}:\Lambda\to\mathbb Z[\mathrm{Fin}\,k]$, every degree map $e_{\mathbb Z}:\Lambda\to\mathbb N$, and every exponent map $\alpha_{\mathbb Z}:\Lambda\to(\mathrm{Fin}\,k\to_0\mathbb N)$ satisfying

1. $E_{\mathbb Z}(i)$ is homogeneous of degree $e_{\mathbb Z}(i)$ for every $i\in\Lambda$;
2. $\deg(\alpha_{\mathbb Z}(i))+e_{\mathbb Z}(i)=s$ for every $i\in\Lambda$;
3. $\operatorname{l1Z}(E_{\mathbb Z}(i))\le k^{e_{\mathbb Z}(i)}$ for every $i\in\Lambda$, with the right side regarded as an integer;
4. the family $\operatorname{famZ}(E_{\mathbb Z},\alpha_{\mathbb Z})$ is linearly independent over $\mathbb Z$;

if $M_{\mathbb Z}=\operatorname{gramZ}(\operatorname{famZ}(E_{\mathbb Z},\alpha_{\mathbb Z}))$, then:

(i) for all $i,j\in\Lambda$, the integer $\operatorname{mfact}(\alpha_{\mathbb Z}(i))$ divides $M_{\mathbb Z}(i,j)$;

(ii) the matrix obtained from $M_{\mathbb Z}$ by casting entries to real numbers is positive definite;

(iii) $0<\det M_{\mathbb Z}$;

(iv) $\det M_{\mathbb Z}\le \prod_{i\in\Lambda} M_{\mathbb Z}(i,i)$;

(v) for every $i\in\Lambda$,
$$ M_{\mathbb Z}(i,i)\le \operatorname{mfact}(\alpha_{\mathbb Z}(i))(k^2s)^{e_{\mathbb Z}(i)}; $$

(vi) $\prod_{i\in\Lambda}\operatorname{mfact}(\alpha_{\mathbb Z}(i))$ divides $\det M_{\mathbb Z}$;

(vii) the integer quotient satisfies
$$ 0<\frac{\det M_{\mathbb Z}}{\prod_{i\in\Lambda}\operatorname{mfact}(\alpha_{\mathbb Z}(i))}; $$

(viii)
$$ \frac{\det M_{\mathbb Z}}{\prod_{i\in\Lambda}\operatorname{mfact}(\alpha_{\mathbb Z}(i))}
\le \prod_{i\in\Lambda}(k^2s)^{e_{\mathbb Z}(i)}; $$

(ix) for every prime $p$,
$$ \operatorname{padicValInt}(p,\det M_{\mathbb Z})
\le \sum_{i\in\Lambda}\left(
\operatorname{padicValNat}(p,\operatorname{mfact}(\alpha_{\mathbb Z}(i)))
+ e_{\mathbb Z}(i)\frac{\log(k^2s)}{\log p}
\right), $$
as a real inequality;

(x) for every $i\in\Lambda$, $\operatorname{mfact}(\alpha_{\mathbb Z}(i))$ divides $s!$.

In (vii) and (viii), the quotient is the integer quotient, which is exact by (vi). In the logarithm, the integer $k^2s$ is regarded as a real number.

<!-- lean: Formalism.A.GramGauss -->
**Proposition 11 (Gaussian Gram determinant assertion).** The proposition states that for every choice of $k,s\in\mathbb N$, every finite index set $\Lambda$, every family $E_{\mathbb G}:\Lambda\to\mathbb G[\mathrm{Fin}\,k]$, every degree map $e_{\mathbb G}:\Lambda\to\mathbb N$, and every exponent map $\alpha_{\mathbb G}:\Lambda\to(\mathrm{Fin}\,k\to_0\mathbb N)$ satisfying

1. $E_{\mathbb G}(i)$ is homogeneous of degree $e_{\mathbb G}(i)$ for every $i\in\Lambda$;
2. $\deg(\alpha_{\mathbb G}(i))+e_{\mathbb G}(i)=s$ for every $i\in\Lambda$;
3. $\operatorname{l1G}(E_{\mathbb G}(i))\le k^{e_{\mathbb G}(i)}$ for every $i\in\Lambda$, with the right side regarded as a real number;
4. the family $\operatorname{famG}(E_{\mathbb G},\alpha_{\mathbb G})$ is linearly independent over $\mathbb G$;

if $M_{\mathbb G}=\operatorname{gramG}(\operatorname{famG}(E_{\mathbb G},\alpha_{\mathbb G}))$, then:

(i) for all $i,j\in\Lambda$, the Gaussian integer $\operatorname{mfact}(\alpha_{\mathbb G}(i))$ divides $M_{\mathbb G}(i,j)$;

(ii) the matrix obtained from $M_{\mathbb G}$ by applying $\iota_{\mathbb G}$ entrywise is positive definite;

(iii) for every $i\in\Lambda$,
$$ \operatorname{Im}(M_{\mathbb G}(i,i))=0
\quad\text{and}\quad
\operatorname{Re}(M_{\mathbb G}(i,i))
\le \operatorname{mfact}(\alpha_{\mathbb G}(i))(k^2s)^{e_{\mathbb G}(i)}; $$

(iv) there exists an integer $N$ such that $\det M_{\mathbb G}=N\cdot 1_{\mathbb G}$ and
$$ 0<N,\qquad
N\le \prod_{i\in\Lambda}\operatorname{Re}(M_{\mathbb G}(i,i)), $$
$$ \prod_{i\in\Lambda}\operatorname{mfact}(\alpha_{\mathbb G}(i))\mid N, $$
$$ 0<
\frac{N}{\prod_{i\in\Lambda}\operatorname{mfact}(\alpha_{\mathbb G}(i))}
\le
\prod_{i\in\Lambda}(k^2s)^{e_{\mathbb G}(i)}, $$
and for every prime $p$,
$$ \operatorname{padicValInt}(p,N)
\le \sum_{i\in\Lambda}\left(
\operatorname{padicValNat}(p,\operatorname{mfact}(\alpha_{\mathbb G}(i)))
+ e_{\mathbb G}(i)\frac{\log(k^2s)}{\log p}
\right). $$

In (iv), the quotient is the integer quotient, which is exact by the divisibility assertion. In the logarithm, the integer $k^2s$ is regarded as a real number.
