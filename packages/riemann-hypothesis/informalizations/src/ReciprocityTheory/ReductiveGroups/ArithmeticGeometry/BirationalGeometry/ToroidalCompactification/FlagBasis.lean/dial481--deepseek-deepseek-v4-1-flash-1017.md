---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/FlagBasis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a definitional setup in a CM number field and moduli-theoretic setting. It has two layers. First, for a group scheme over an affine base, it defines first-order tangent morphisms at the identity from the dual-number thickening, together with formal group-law combinations of such tangents. Second, for a complete discretely valued point of a CM moduli problem, it defines algebraic and coefficient-field triviality conditions, eigenvalue conditions for the action of the ring of integers, and a flag basis of tangent eigenvectors. It then constructs an index set of “letters” and defines a harmonic operator, row weights, row-addition automorphisms, and the resulting weighted harmonic invariant polynomial space. The module contains definitions and structures only; it states no theorems.

Throughout, $E$ is a CM number field, $\mathcal O_E$ its ring of integers, and complex conjugation on $\mathbb C$ is denoted by $\iota$. A host datum $H$ supplies, in particular, an algebraic integer $r_H\in \mathcal O_E$ and a complex number $r_{H,0}$ such that $r_{H,0}^2=-d$ and $r_H^2=-d$ for an odd prime $d\equiv 7\pmod{16}$. A datum $D$ supplies, among other structures, natural numbers $p_D$ and $q_D$ and a finite projective $\mathcal O_E$-module with an alternating unimodular integer bilinear form. A level supplies the arithmetic level data used by the moduli problem, and determines the base subfield $K_A\subset\mathbb C$ generated over $\mathbb Q$ by $r_{H,0}$ and the relevant root of unity. A coefficient object $c$ supplies a number field $F_c\subset\mathbb C$, finite over $\mathbb Q$, containing all conjugates $\tau(a)$ of elements $a\in E$ and containing $K_A$. A moduli object supplies a scheme over $\operatorname{Spec} K_A$, and for the coefficient field $F_c$ we write $\mathcal X_c$ for its base change along $\operatorname{Spec} F_c\to \operatorname{Spec} K_A$. Given a commutative ring $O$ with a ring homomorphism $\beta:O\to F_c$, a model $Y$ over the moduli, coefficient, and base-ring data supplies a normal projective flat $O$-scheme $X_Y$ with a morphism $j_Y:\mathcal X_c\to X_Y$ and a semiabelian scheme $t_Y$ over $X_Y$, equipped with the host structure. A semiabelian scheme over a base scheme $S$ is a smooth, separated, quasi-compact, geometrically connected commutative group scheme over $S$ whose geometric fibres are extensions of an abelian variety by a split torus; here such a scheme is further equipped with an action of $\mathcal O_E$ and the rigidified symmetric cubical line-bundle data compatible with the host involution and polarization.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ptOver -->
**Definition 1 (Point object over an affine base).** Let $B$ be a commutative ring and let $A$ be a commutative $B$-algebra. The point object $\mathrm{Pt}_{B,A}$ is the affine scheme $\operatorname{Spec} A$ regarded as an object over $\operatorname{Spec} B$ via the morphism induced by the structure map $B\to A$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsOver -->
**Definition 2 (Dual-number thickening over an affine base).** Let $A[\varepsilon]=A[\varepsilon]/(\varepsilon^2)$ be the ring of dual numbers over $A$. The dual-number object $\mathrm{Eps}_{B,A}$ is the affine scheme $\operatorname{Spec} A[\varepsilon]$ over $\operatorname{Spec} B$ via the composite $B\to A\to A[\varepsilon]$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsMul -->
**Definition 3 (Infinitesimal scaling).** Let $C$ be a commutative ring and let $\kappa\in C$. The infinitesimal scaling endomorphism $\eta_{C,\kappa}:C[\varepsilon]\to C[\varepsilon]$ fixes $C$ and sends $\varepsilon$ to $\kappa\varepsilon$. Thus on $a+b\varepsilon$ it acts by $a+b\varepsilon\mapsto a+\kappa b\,\varepsilon$. It induces a self-map of the dual-number scheme.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTan -->
**Definition 4 (Tangent morphism at the identity).** Let $\mathcal G$ be a group object over $\operatorname{Spec} B$, and let $v:\mathrm{Eps}_{B,A}\to\mathcal G$ be a morphism over the base. Then $v$ is tangent at the identity if its pullback along the zero section $\operatorname{Spec} A\to\operatorname{Spec} A[\varepsilon]$, induced by $\varepsilon\mapsto 0$, is the identity section $\mathrm{Pt}_{B,A}\to\mathcal G$. Equivalently, the constant term of $v$ is the identity point of $\mathcal G$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsComb -->
**Definition 5 (Formal group combination of tangent morphisms).** Let $\mathcal G$ be a group object over $\operatorname{Spec} B$. Let $m$ be a natural number, let $v_i:\mathrm{Eps}_{B,A}\to\mathcal G$ be morphisms indexed by $i\in\{0,\dots,m-1\}$, let $\kappa_i\in A$, and let $\omega:\mathrm{Eps}_{B,A}\to\mathcal G$. We say that $\omega$ is a combination of the $v_i$ with coefficients $\kappa_i$ if there exist morphisms $u_i:\mathrm{Eps}_{B,A}\to\mathcal G$ whose underlying maps are obtained by first applying the infinitesimal scaling $\eta_{A,\kappa_i}$ to the source and then $v_i$, and such that the product of the $u_i$ in the group law of $\mathcal G$, in the order $i=0,\dots,m-1$, equals $\omega$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt -->
**Structure 6 (Valuation point of a model).** Let $Y$ be a model over the chosen moduli and coefficient data, with coefficient ring $O$ and ring homomorphism $\beta:O\to F_c$. A valuation point $P$ of $Y$ consists of:
- a complete discrete valuation ring $V_P$, with maximal ideal $\mathfrak m_P$, which is a domain;
- a field $K_P$ that is a fraction field of $V_P$, with $\operatorname{char} K_P=0$, such that $V_P$ is complete for the $\mathfrak m_P$-adic topology;
- a ring homomorphism $o_P:O\to V_P$ and a ring homomorphism $f_P:F_c\to K_P$ satisfying $(V_P\to K_P)\circ o_P=f_P\circ\beta$;
- a $K_P$-point $y_P:\operatorname{Spec} K_P\to\mathcal X_c$ over $\operatorname{Spec} F_c$ via $f_P$;
- an $O$-point $y_{P,t}:\operatorname{Spec} V_P\to X_Y$ over $\operatorname{Spec} O$ via $o_P$;
- a compatibility between $y_P$ and $y_{P,t}$ after base change to $K_P$ through the model morphism $j_Y:\mathcal X_c\to X_Y$;
- a semiabelian scheme $G_P$ over $\operatorname{Spec} V_P$, equipped with the host structure, and a morphism of semiabelian data $\pi_P:G_P\to t_Y$ over $y_{P,t}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.IsAlg -->
**Definition 7 (Algebraic valuation point).** A valuation point $P$ is algebraic if its residue field $V_P/\mathfrak m_P$ is finite and the ring homomorphism $o_P:O\to V_P$ is local.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.IsTrivOnF -->
**Definition 8 (Triviality on the coefficient field).** A valuation point $P$ is trivial on $F_c$ if there exists a ring homomorphism $g_P:F_c\to V_P$ such that $g_P\circ\beta=o_P$ and such that the composite $F_c\to V_P\to K_P$ equals $f_P$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.emb -->
**Definition 9 (Embedding of an algebraic integer in the fraction field).** Let $P$ be a valuation point, let $\tau:E\to\mathbb C$ be a complex embedding, and let $a\in\mathcal O_E$. Since $F_c$ contains $\tau(a)$, the element $\tau(a)$ defines an element of $F_c$; applying $f_P$ gives
$$ \operatorname{emb}_P(\tau,a)=f_P(\tau(a))\in K_P. $$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.IsEig -->
**Definition 10 (Eigenvector for the ring-of-integers action).** Let $P$ be a valuation point, let $S$ be a commutative $V_P$-algebra, and let $v:\mathrm{Eps}_{V_P,S}\to G_P$ be a morphism over $\operatorname{Spec} V_P$. For a complex embedding $\tau:E\to\mathbb C$, we say that $v$ is a $\tau$-eigenvector if for every $a\in\mathcal O_E$ and every $z\in V_P$ satisfying $(V_P\to K_P)(z)=\operatorname{emb}_P(\tau,a)$ in $K_P$, the action of $a$ on $G_P$ after $v$ equals the precomposition of $v$ by the infinitesimal scaling $\eta_{S,(V_P\to S)(z)}$:
$$ \alpha_a\circ v=v\circ \operatorname{Spec}\bigl(\eta_{S,(V_P\to S)(z)}\bigr), $$
where $\alpha_a:G_P\to G_P$ is the endomorphism induced by $a$ under the $\mathcal O_E$-action.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum.mult -->
**Definition 11 (Multiplicity of a complex embedding).** For a datum $D$ and a complex embedding $\tau:E\to\mathbb C$, define
$$ m_D(\tau)= \begin{cases} p_D, & \tau(r_H)=r_{H,0},\\ q_D, & \tau(r_H)\neq r_{H,0}. \end{cases} $$
Here $r_H$ is the host algebraic integer and $r_{H,0}$ is its chosen complex value.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.conjEmb -->
**Definition 12 (Conjugate embedding).** For a complex embedding $\tau:E\to\mathbb C$, its conjugate embedding is
$$ \tau^{\mathrm c}=\iota\circ\tau, $$
where $\iota$ is complex conjugation on $\mathbb C$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.FlagBasis -->
**Structure 13 (Flag basis of tangent eigenvectors).** Let $P$ be a valuation point. A flag basis for $P$ consists, for each complex embedding $\tau:E\to\mathbb C$, of a family of morphisms
$$ u_{\tau,i}:\mathrm{Eps}_{V_P,V_P}\to G_P,\qquad 0\le i<m_D(\tau), $$
such that:
1. each $u_{\tau,i}$ is tangent at the identity;
2. each $u_{\tau,i}$ is a $\tau$-eigenvector for the $\mathcal O_E$-action;
3. for every $\tau$ and every tangent $\tau$-eigenvector $w:\mathrm{Eps}_{V_P,V_P}\to G_P$, there is a unique family of coefficients $a_i\in V_P$, indexed by $0\le i<m_D(\tau)$, such that $w$ is the formal group combination of the $u_{\tau,i}$ with coefficients $a_i$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Letter -->
**Definition 14 (Letter set).** Let $D$ be a datum and let $n$ be a natural number. The letter set $\mathrm{Lt}_{D,n}$ consists of triples $(\tau,i,b)$ where $\tau:E\to\mathbb C$ is a complex embedding, $i$ is a natural number with $i<m_D(\tau)$, and $b\in\{0,\dots,n-1\}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Letter.row -->
**Definition 15 (Row of a letter).** For a letter $x=(\tau,i,b)$, its row is
$$ \rho(x)=(\tau,i), $$
so the auxiliary index $b$ is forgotten.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.letter -->
**Definition 16 (Letter constructor).** Given a complex embedding $\tau:E\to\mathbb C$, a natural number $i$ with $i<m_D(\tau)$, and an auxiliary index $b\in\{0,\dots,n-1\}$, the corresponding letter is
$$ x_{\tau,i,b}=(\tau,i,b)\in\mathrm{Lt}_{D,n}. $$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.harmOp -->
**Definition 17 (Harmonic operator).** For a complex embedding $\tau:E\to\mathbb C$ and natural numbers $i,i'$ satisfying $i<m_D(\tau)$ and $i'<m_D(\tau^{\mathrm c})$, define the $\mathbb Z$-linear endomorphism $\Delta_{\tau,i,i'}$ of the polynomial ring $\mathbb Z[\mathrm{Lt}_{D,n}]$ by
$$ \Delta_{\tau,i,i'}(f)= \sum_{b=0}^{n-1} \frac{\partial}{\partial X_{\tau,i,b}} \left( \frac{\partial}{\partial X_{\tau^{\mathrm c},i',b}}(f) \right). $$
Thus one first differentiates with respect to the variable indexed by $(\tau^{\mathrm c},i',b)$, then with respect to the variable indexed by $(\tau,i,b)$, and sums over $b$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.rowWt -->
**Definition 18 (Row weight).** For a row $\rho=(\tau,i)$ and a letter $x$, the row weight is
$$ \mathrm{wt}_\rho(x)= \begin{cases} 1, & \rho(x)=\rho,\\ 0, & \rho(x)\neq \rho. \end{cases} $$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.rowAdd -->
**Definition 19 (Row-addition automorphism).** Let $\tau:E\to\mathbb C$, let $j<i$ be natural numbers, and let $t\in\mathbb Z$. The row-addition automorphism $T_{\tau,j,i,t}$ of $\mathbb Z[\mathrm{Lt}_{D,n}]$ is the $\mathbb Z$-algebra automorphism that acts on a variable $x=(\tau_x,i_x,b)$ by
$$ X_x\mapsto \begin{cases} X_x+t\,X_{(\tau,j,b)}, & \tau_x=\tau \text{ and } i_x=i,\\ X_x, & \text{otherwise.} \end{cases} $$
The new variable is a letter because $j<i<m_D(\tau)$ whenever $x$ has row $(\tau,i)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.FF -->
**Definition 20 (Weighted harmonic invariant polynomial space).** Let $a$ be a function from rows $(\tau,i)$ to natural numbers. The space $\mathcal F(a)\subseteq \mathbb Z[\mathrm{Lt}_{D,n}]$ is the intersection of the following three $\mathbb Z$-submodules:
1. the common kernel of all harmonic operators $\Delta_{\tau,i,i'}$ for which $\tau(r_H)=r_{H,0}$;
2. for every row $\rho$, the weighted-homogeneous submodule of degree $a(\rho)$ with respect to the row weight $\mathrm{wt}_\rho$;
3. the common fixed space of all row-addition automorphisms $T_{\tau,j,i,t}$, that is, the intersection over all $\tau$, all $j<i$, and all $t\in\mathbb Z$ of the kernel of $T_{\tau,j,i,t}-1$.

Because each row weight takes only the values $0$ and $1$, the second condition says that every monomial of a polynomial in $\mathcal F(a)$ has total degree in the variables of row $\rho$ exactly equal to $a(\rho)$, for every row $\rho$.
