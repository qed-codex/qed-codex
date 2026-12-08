---
module: "src/Formalism/LocalToGlobal/NormalizedHeckeFactors/CoeffZeroNeOfMonicIrr.lean"
declarations: ["Formalism.L2.NT.convC", "Formalism.L2.NT.coeff_zero_ne_of_monic_irr", "Formalism.L2.PT.coe_glEquiv", "Formalism.L2.PT.coe_glEquiv_symm", "Formalism.L2.PT.transp_ρ", "Formalism.L2.PT.character_transp", "Formalism.L2.PT.mem_unip_glEquiv", "Formalism.L2.PT.isCuspidal_transp", "Formalism.L2.PT.hasCuspLabel_transp", "Formalism.L2.NT.hasLabelO_spec"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5a94aa93ab5921af6af652aedc196b70a51afb23a0a0b788aa050d8811de08ca", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 3, "verified": 10, "wrong": 1}
---

# Setting

The whole module is a noncomputable section. Declarations D1–D4 and D13–D14 are in the namespace `Formalism.L2.NT`. Declarations D5–D12 are in the namespace `Formalism.L2.PT`.

For D1–D4 and D13–D14 there is an implicit natural number $g$ together with the assumption that $g$ is prime. We write $\mathbb F_g$ for $\mathbb Z/g\mathbb Z$ and $\overline{\mathbb F}_g$ for the algebraic closure of $\mathbb F_g$. All of these types lie in `Type` (universe 0).

For D5–D12 there are implicit type variables $K,\iota,\kappa$, all lying in `Type`, with $K$ a field with `Fintype` and `DecidableEq`, and with $\iota,\kappa$ finite types with decidable equality. We write $\mathrm{GL}_d(K)$ for the general linear group on $\mathrm{Fin}(d)$, $\mathrm{FDRep}_{\mathbb C}(G)$ for finite-dimensional complex representations of $G$, and $\mathrm{rootsBar}_K(f)$ for the multiset of roots in an algebraic closure of $K$.

The module uses the predicates and constructions from the reference material, including `Simple`, `IsCuspidal`, `HasCuspLabel`, `HasLabelO`, `zIdem`, `labO`, `rootsBar`, `unip`, `parab`, and `transp`.

## D1. `Formalism.L2.NT.convC`

Let $g$ be prime. This definition constructs a label conversion for $\mathbb F_g$. Its explicit parameters are:

- a multiplicative monoid homomorphism $\iota:\overline{\mathbb F}_g\to\mathbb C$;
- a proof $h_\iota$ that $\iota$ is injective on nonzero elements: for all $x,y\in\overline{\mathbb F}_g$, if $x\neq0$, $y\neq0$, and $\iota(x)=\iota(y)$, then $x=y$;
- a sequence $\zeta:\mathbb N\to\overline{\mathbb F}_g$;
- a proof $h_\zeta$ that $\zeta$ is a generator system, i.e. a term of type `IsGenSys ζ`.

The result is a `LabelConv (ZMod g)`. Its fields, in order, are:

1. `ι`, equal to the given homomorphism $\iota$.
2. `ι_inj`, equal to the given injectivity-on-nonzero proof $h_\iota$.
3. `gen`, equal to the sequence $\zeta$.
4. `gen_order`: for every $d$ with $1\le d$,
   

$$
\operatorname{orderOf}(\zeta(d))=|\mathbb F_g|^d-1.
$$

   Since $|\mathbb F_g|=g$, this is equivalently $g^d-1$. The proof rewrites $|\mathbb F_g|$ to $g$ and uses the order part of $h_\zeta$.
5. `gen_norm`: for every $d,e$ with $1\le d$ and $1\le e$,
   

$$
\zeta(de)^{\frac{|\mathbb F_g|^{de}-1}{|\mathbb F_g|^d-1}}=\zeta(d).
$$

   Equivalently, with $g$ in place of $|\mathbb F_g|$,
   

$$
\zeta(de)^{(g^{de}-1)/(g^d-1)}=\zeta(d).
$$

   The proof uses the compatibility part of $h_\zeta$, together with $d\mid de$ and positivity of $de$.

## D2. `Formalism.L2.NT.LabTwLawO`

Let $K$ be a field with `Fintype` and `DecidableEq`, let $C$ be a label conversion for $K$, and let $O$ be a label map for $C$. The predicate `LabTwLawO O` says:

For every $d\in\mathbb N$, every pair of finite-dimensional complex representations

$$
\tau,\tau' : \mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_d(K)),
$$

and every $x\in K$, if

- $1\le d$;
- $x\neq0$;
- $\tau$ is simple;
- $\tau$ is cuspidal;
- $\tau'$ is simple;
- $\tau'$ is cuspidal;
- and for every $\gamma\in\mathrm{GL}_d(K)$ and every $m\in\mathbb N$, the equation
  

$$
C.\mathrm{gen}(1)^m
  =
  \mathrm{alg}_{K\to\overline K}\bigl(\det(\gamma)\bigr)
$$

  implies
  

$$
\operatorname{Tr}\bigl(\tau'(\gamma)\bigr)
  =
  C.\iota\!\left(\mathrm{alg}_{K\to\overline K}(x)\right)^m
  \cdot
  \operatorname{Tr}\bigl(\tau(\gamma)\bigr),
$$

then

$$
\mathrm{rootsBar}_K(O.\mathrm{lab}(d,\tau'))
=
\bigl(\mathrm{rootsBar}_K(O.\mathrm{lab}(d,\tau))\bigr)
  \text{ mapped by } z\mapsto z\cdot \mathrm{alg}_{K\to\overline K}(x).
$$

The label map $O$ is explicit; $K$ and $C$ are implicit.

## D3. `Formalism.L2.NT.eSerO`

Let $g$ be prime, let $C$ be a label conversion for $\mathbb F_g$, let $O$ be a label map for $C$, let $r\in\mathbb N$, and let $f\in\mathbb F_g[X]$. This defines an element

$$
\mathrm{eSerO}(O,r,f)
\in
\mathrm{MonoidAlgebra}\bigl(\mathbb C,\ \mathrm{GL}_r(\mathbb F_g)\bigr).
$$

The parameters $O,r,f$ are explicit; $C$ is implicit.

The definition is the finite sum over all elements $z$ of that monoid algebra for which there exists a simple representation

$$
\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_r(\mathbb F_g))
$$

satisfying

$$
\mathrm{zIdem}(\tau)=z
\quad\text{and}\quad
\mathrm{HasLabelO}(O,\tau,f),
$$

of the element $z$ itself. In other words, it sums the idempotents $\mathrm{zIdem}(\tau)$ attached to simple representations $\tau$ labelled by $f$, taking each monoid-algebra element $z$ once when it occurs as such an idempotent.

## D4. `Formalism.L2.NT.coeff_zero_ne_of_monic_irr`

Let $K$ be a field and let $P\in K[X]$. The hypotheses are explicit:

- $P$ is monic;
- $P$ is irreducible;
- $P\neq X$.

The conclusion is

$$
P.\mathrm{coeff}(0)\neq0.
$$

Proof: suppose $P.\mathrm{coeff}(0)=0$. Then $X\mid P$, so $P=Xq$ for some polynomial $q$. Since $P$ is irreducible, one of $X$ and $q$ is a unit. The polynomial $X$ is not a unit. If $q$ is a unit, then $q$ is monic because $P$ is monic and $P=Xq$; a monic unit is $1$. Hence $P=X$, contradicting $P\neq X$. Therefore the constant coefficient cannot be zero. The proof uses `X_dvd_iff`, `Monic.of_mul_monic_left`, and the fact that a monic unit is one.

## D5. `Formalism.L2.PT.coe_glEquiv`

Let $K$ be a field with `Fintype` and `DecidableEq`, let $\iota,\kappa$ be finite types with decidable equality, let $e:\iota\simeq\kappa$, and let $u\in\mathrm{GL}_\iota(K)$. The underlying matrix of $\mathrm{glEquiv}(K,e)(u)$ is the reindexed matrix:

$$
\bigl(\mathrm{glEquiv}(K,e)(u)\bigr)_{\kappa\times\kappa}
=
\mathrm{reindex}_{e,e}(u_{\iota\times\iota}).
$$

The parameters $e$ and $u$ are explicit. The proof is by definition.

## D6. `Formalism.L2.PT.coe_glEquiv_symm`

With the same ambient assumptions, for $e:\iota\simeq\kappa$ and $\gamma\in\mathrm{GL}_\kappa(K)$, the underlying matrix of the inverse equivalence applied to $\gamma$ is

$$
\bigl((\mathrm{glEquiv}(K,e))^{-1}(\gamma)\bigr)_{\iota\times\iota}
=
\mathrm{reindex}_{e^{-1},e^{-1}}(\gamma_{\kappa\times\kappa}).
$$

The parameters $e$ and $\gamma$ are explicit. The proof is by definition.

## D7. `Formalism.L2.PT.transp_ρ`

With the same ambient assumptions, for $e:\iota\simeq\kappa$, a representation

$$
\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_\iota(K)),
$$

and $\gamma\in\mathrm{GL}_\kappa(K)$, the action of the transported representation satisfies

$$
(\mathrm{transp}(e,\tau))(\gamma)
=
\tau\bigl((\mathrm{glEquiv}(K,e))^{-1}(\gamma)\bigr).
$$

The parameters $e,\tau,\gamma$ are explicit. The proof is by definition.

## D8. `Formalism.L2.PT.character_transp`

With the same ambient assumptions, for $e:\iota\simeq\kappa$, $\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_\iota(K))$, and $\gamma\in\mathrm{GL}_\kappa(K)$,

$$
\chi_{\mathrm{transp}(e,\tau)}(\gamma)
=
\chi_{\tau}\bigl((\mathrm{glEquiv}(K,e))^{-1}(\gamma)\bigr),
$$

where $\chi$ denotes the character. The parameters $e,\tau,\gamma$ are explicit. The proof is by definition.

## D9. `Formalism.L2.PT.simple_transp`

With the same ambient assumptions, if $e:\iota\simeq\kappa$ and

$$
\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_\iota(K))
$$

is simple, then the transported representation is simple:

$$
\mathrm{Simple}(\tau)\implies\mathrm{Simple}(\mathrm{transp}(e,\tau)).
$$

The equivalence $e$ is explicit; $\tau$ is implicit; the simplicity hypothesis is explicit.

Proof: rewrite simplicity of both representations using the character-norm-one criterion. The cardinalities of $\mathrm{GL}_\kappa(K)$ and $\mathrm{GL}_\iota(K)$ are equal because $\mathrm{glEquiv}(K,e)$ is an equivalence. Using the character formula of D8, the character sum for the transported representation over $\mathrm{GL}_\kappa(K)$ is reindexed along $\mathrm{glEquiv}(K,e)$ to the character sum for $\tau$ over $\mathrm{GL}_\iota(K)$. The assumed simplicity of $\tau$ gives the required norm-one value, and the cardinality equality transfers it back.

## D10. `Formalism.L2.PT.mem_unip_glEquiv`

With the same ambient assumptions, let $s\in\mathbb N$, let $b:\kappa\to\mathrm{Fin}(s)$, let $e:\iota\simeq\kappa$, and let $u\in\mathrm{GL}_\iota(K)$. If

$$
u\in\mathrm{unip}(K,b\circ e),
$$

then

$$
\mathrm{glEquiv}(K,e)(u)\in\mathrm{unip}(K,b).
$$

The parameters $b,e$ and the hypothesis are explicit; $s$ and $u$ are implicit.

Proof: membership in `unip` has two parts: membership in the parabolic subgroup and the condition that the matrix is the identity within each block. From the hypothesis one obtains both block-upper-triangular conditions for $u$ and for $u^{-1}$ relative to $b\circ e$. Reindexing a block-upper-triangular matrix along $e$ preserves the block-upper-triangular condition relative to $b$. Applying this to $u$ and $u^{-1}$, and using the matrix formula of D5, gives the two parabolic conditions for $\mathrm{glEquiv}(K,e)(u)$. For the within-block identity condition, if $b(i)=b(j)$, then $b(e(e^{-1}i))=b(e(e^{-1}j))$, so the defining condition for $u\in\mathrm{unip}(K,b\circ e)$ gives the reindexed entry as $1$ exactly when $i=j$, and $0$ otherwise.

## D11. `Formalism.L2.PT.isCuspidal_transp`

With the same ambient assumptions, if $e:\iota\simeq\kappa$ and

$$
\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_\iota(K))
$$

is cuspidal, then the transported representation is cuspidal:

$$
\mathrm{IsCuspidal}(K,\tau)\implies
\mathrm{IsCuspidal}(K,\mathrm{transp}(e,\tau)).
$$

The equivalence $e$ is explicit; $\tau$ is implicit; the cuspidality hypothesis is explicit.

Proof: take $s$, a surjection $b:\kappa\to\mathrm{Fin}(s)$ with $2\le s$, a vector $v$ of the transported representation, and assume $v$ is fixed by every element of $\mathrm{unip}(K,b)$. The composite $b\circ e$ is also surjective. By D10, every $u\in\mathrm{unip}(K,b\circ e)$ maps into $\mathrm{unip}(K,b)$, so $v$ is fixed by the transported action at $\mathrm{glEquiv}(K,e)(u)$. By D7, this equals the action of $\tau$ at $u$. Thus $v$ is fixed by every element of $\mathrm{unip}(K,b\circ e)$. Applying cuspidality of $\tau$ to $b\circ e$ gives $v=0$. Hence the transported representation is cuspidal.

## D12. `Formalism.L2.PT.hasCuspLabel_transp`

With the same ambient assumptions, let $C$ be a label conversion for $K$, let $e:\iota\simeq\kappa$, let $\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_\iota(K))$, and let $P\in K[X]$. If

$$
\mathrm{HasCuspLabel}(C,\tau,P),
$$

then

$$
\mathrm{HasCuspLabel}(C,\mathrm{transp}(e,\tau),P).
$$

The parameters $C$ and $e$ are explicit; $\tau,P$ are implicit; the hypothesis is explicit.

Proof: unfold the definition of `HasCuspLabel`. The first three conditions on $P$ are unchanged: $P$ is monic, irreducible, and not equal to $X$. The degree condition is transferred using $|\kappa|=|\iota|$ from the equivalence $e$. For the trace formula, take $x$ with $P(x)=0$, take $\gamma\in\mathrm{GL}_\kappa(K)$ with irreducible characteristic polynomial, take $z$ a root of the characteristic polynomial of $\gamma$, and take $m$ with

$$
C.\mathrm{gen}(|\kappa|)^m=z.
$$

Using the cardinal equality, rewrite this equation and the target formula with $|\iota|$. By D6 and the characteristic-polynomial reindexing formula, the inverse image $(\mathrm{glEquiv}(K,e))^{-1}(\gamma)$ has the same characteristic polynomial as $\gamma$. Hence the characteristic-polynomial hypotheses transfer. Applying the trace formula of $\mathrm{HasCuspLabel}(C,\tau,P)$ to this inverse image, $z$, and $m$, and then rewriting the action via D7, gives the required trace formula for the transported representation.

## D13. `Formalism.L2.NT.hasLabelO_spec`

Let $g$ be prime, let $C$ be a label conversion for $\mathbb F_g$, let $O$ be a label map for $C$, let $r\in\mathbb N$, let

$$
\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_r(\mathbb F_g)),
$$

and let $f\in\mathbb F_g[X]$. If

$$
\mathrm{HasLabelO}(O,\tau,f),
$$

then

$$
f\text{ is monic},\qquad
f.\mathrm{natDegree}=r,\qquad
f.\mathrm{coeff}(0)\neq0.
$$

The label map $O$ and the hypothesis are explicit; $C,r,\tau,f$ are implicit.

Proof: unfold `HasLabelO`. It provides $s$, a surjection $b:\mathrm{Fin}(r)\to\mathrm{Fin}(s)$, representations

$$
\lambda_c:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_{\{i\mid b(i)=c\}}(\mathbb F_g)))
$$

for $c\in\mathrm{Fin}(s)$, such that each $\lambda_c$ is simple and cuspidal, $\tau$ is a constituent of the induced representation, and

$$
f=\prod_{c\in\mathrm{Fin}(s)}\mathrm{labO}(O,\lambda_c).
$$

For each $c$, surjectivity of $b$ gives a nonempty fiber, so

$$
1\le |\{i\mid b(i)=c\}|.
$$

Using D9 and D11, the reference field `O.lab_spec` applies to the transported representation and gives, for each $c$,

- $\mathrm{labO}(O,\lambda_c)$ is monic;
- it is irreducible;
- it is not $X$;
- its natural degree is the cardinality of the fiber $\{i\mid b(i)=c\}$.

The product of monic polynomials is monic, giving the first conclusion. The natural degree of the product is the sum of the natural degrees of the factors, and the sum of the fiber cardinalities over $c$ is $r$, via the equivalence $\mathrm{Fin}(r)\simeq\coprod_c\{i\mid b(i)=c\}$ induced by $b$. Thus the degree is $r$. Finally, the constant coefficient of the product is the product of the constant coefficients. Each factor has nonzero constant coefficient by D4 applied to its monicity, irreducibility, and non-$X$ property. Therefore the constant coefficient of $f$ is nonzero.

## D14. `Formalism.L2.NT.eSerO_eq_zero`

Let $g$ be prime, let $C$ be a label conversion for $\mathbb F_g$, let $O$ be a label map for $C$, let $r\in\mathbb N$, and let $f\in\mathbb F_g[X]$. If

$$
\neg\bigl(f\text{ is monic and }f.\mathrm{natDegree}=r\text{ and }f.\mathrm{coeff}(0)\neq0\bigr),
$$

then

$$
\mathrm{eSerO}(O,r,f)=0.
$$

The label map $O$, the number $r$, the polynomial $f$, and the negated conjunction hypothesis are explicit; $C$ is implicit.

Proof: unfold `eSerO` as the finite sum over monoid-algebra elements $z$ satisfying

$$
\exists\tau:\mathrm{FDRep}_{\mathbb C}(\mathrm{GL}_r(\mathbb F_g)),\
\mathrm{Simple}(\tau)\land \mathrm{zIdem}(\tau)=z\land \mathrm{HasLabelO}(O,\tau,f).
$$

If such a $\tau$ and $z$ existed, then D13 would imply that $f$ is monic, has natural degree $r$, and has nonzero constant coefficient, contradicting the hypothesis. Hence the indexing predicate is empty. A finite sum over an empty predicate is zero, so $\mathrm{eSerO}(O,r,f)=0$.
