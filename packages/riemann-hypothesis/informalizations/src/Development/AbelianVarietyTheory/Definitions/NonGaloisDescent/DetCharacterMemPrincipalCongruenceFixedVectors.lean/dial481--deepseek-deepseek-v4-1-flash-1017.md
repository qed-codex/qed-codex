---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/DetCharacterMemPrincipalCongruenceFixedVectors.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops a calculus of **Serre systems**: families of central orthogonal idempotents in complex group algebras of \(\mathrm{GL}_n(\mathbb{F}_p)\), indexed by polynomials over \(\mathbb{F}_p\), together with a product law for these idempotents. The main results show how such systems interact with determinant characters, with smooth irreducible \(p\)-adic representations, and with the local data of a global datum; they culminate in the construction of local types from Serre parameters and from label ties. A further result shows that the “coarse” system is not of label type for any label datum when \(p\ne2\).

## Serre systems

Let \(p\) be a prime, write \(\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}\), and let \(G_n=\mathrm{GL}_n(\mathbb{F}_p)\). A **Serre system** \(S\) consists of elements \(e_n(f)\in\mathbb{C}[G_n]\), for every \(n\ge0\) and every polynomial \(f\in\mathbb{F}_p[X]\), satisfying the following axioms.

- **Idempotence:** \(e_n(f)^2=e_n(f)\).
- **Centrality:** \(e_n(f)A=Ae_n(f)\) for every \(A\in\mathbb{C}[G_n]\).
- **Orthogonality:** if \(f\ne h\), then \(e_n(f)e_n(h)=0\).
- **Label condition:** if \(e_n(f)\ne0\), then \(f\) is monic, has degree \(n\), and has nonzero constant term.
- **Completeness:** for every \(n\) there is a finite set \(T\) of polynomials with \(\sum_{f\in T}e_n(f)=1\).
- **Multiplication law:** let \(n=a+b\), let \(\rho\) be a complex representation of \(G_n\) on a vector space \(V\), and let \(w\in V\). Write \(\mathrm{blk}(x,y)\in G_{a+b}\) for the block-diagonal matrix \(\begin{pmatrix}x&0\\0&y\end{pmatrix}\) with \(x\in G_a\) and \(y\in G_b\). Suppose \(w\) is fixed by every matrix of the form \(\begin{pmatrix}I_a&*\\0&I_b\end{pmatrix}\). Suppose also that \(w\) is fixed by the sum \(\sum_{x\in G_a}\operatorname{coeff}_{e_a(f)}(x)\,\rho(\mathrm{blk}(x,I_b))w=w\) and by the analogous sum for \(e_b(f')\) in the lower-right block. Then \(w\) is fixed by \(\rho(e_n(ff'))w=w\).

## Representations and the predicates `Has` and `CharIn`

Let \(QRep(p,n)\) be the set of complex representations of \(\mathrm{GL}_n(\mathbb{Q}_p)\). Such a representation is **irreducible smooth** if it is irreducible and smooth.

For a Serre system \(S\) and a representation \(\pi\) of \(\mathrm{GL}_n(\mathbb{Q}_p)\), write \(\mathrm{inc}:\mathrm{GL}_n(\mathbb{Z}_p)\hookrightarrow\mathrm{GL}_n(\mathbb{Q}_p)\) for the inclusion, \(\mathrm{red}:\mathrm{GL}_n(\mathbb{Z}_p)\to G_n\) for reduction modulo \(p\), and \(\mathrm{lift}:G_n\to\mathrm{GL}_n(\mathbb{Q}_p)\) for \(\mathrm{inc}\) composed with a chosen section of \(\mathrm{red}\). The group-algebra action on \(V\) is \(\mathrm{actK}_\pi(A)=\sum_{x\in G_n}\operatorname{coeff}_A(x)\,\pi(\mathrm{lift}(x))\). Say that \(f\) is **carried by** \(\pi\), written \(\mathrm{Has}_S(\pi,f)\), if there exists a vector \(w\) fixed by the principal congruence subgroup \(K_1=\mathrm{inc}(\ker\mathrm{red})\) such that \(\mathrm{actK}_\pi(e_n(f))w\ne0\).

For a character \(\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times\), a degree \(b\), and a polynomial \(h\in\mathbb{F}_p[X]\), define \(\mathrm{CharIn}_S(\chi,b,h)\) by
$$
\sum_{y\in G_b}\operatorname{coeff}_{e_b(h)}(y)\,\chi(\det y)\ne0.
$$

A Serre system \(S\) is **of label type** \(L\) (for a label datum \(L\) providing a family of group-algebra elements `eSerC`, a multiplicative Teichmüller character \(\mathrm{teich}_L:\overline{\mathbb{F}}_p\to\mathbb{C}\), and level generators \(\mathrm{gen}_m(L)\in\overline{\mathbb{F}}_p\)) if \(e_n(f)=\mathrm{eSerC}(L,n,f)\) for all \(n\) and \(f\). If \(S\) is of label type \(L\), then for every representation \(\pi\) and polynomial \(f\), one has \(\mathrm{Has}_S(\pi,f)\) if and only if the label predicate `HasLab`\((L,\pi,f)\) (defined identically with `eSerC`\((L,n,f)\) in place of \(e_n(f)\)) holds. This is immediate from the definitions.

A pair \((\chi,c)\) with \(\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times\) and \(c\in\mathbb{F}_p\) is a **character label** for \(L\) (written `IsCharLab`\((L,\chi,c)\)) if \(c\ne0\) and for every \(u\in\mathbb{F}_p^\times\) whose image in \(\overline{\mathbb{F}}_p\) equals \(\mathrm{gen}_1(L)\), one has \(\chi(u)=\mathrm{teich}_L(\bar c)\), where \(\bar c\) is the image of \(c\) in \(\overline{\mathbb{F}}_p\). If \(S\) is of label type \(L\) and \((\chi,c)\) is a character label for \(L\), then for every character \(\psi:\mathbb{F}_p^\times\to\mathbb{C}^\times\) one has
$$
\mathrm{CharIn}_S(\psi,1,X-c)\quad\Longleftrightarrow\quad \psi=\chi.
$$
This follows by evaluating the determinant representation \(\mathrm{detRep}(1,\mathrm{tame}(\psi))\) (the \(1\)-dimensional representation \(\psi_{\mathrm{tame}}\circ\det\) of \(\mathrm{GL}_1(\mathbb{Q}_p)\), where \(\mathrm{tame}(\psi)\) is the tame lift of \(\psi\) to \(\mathbb{Q}_p^\times\)) and using the description `Model.hasLab_tame`. In the same situation, for every \(b\ge0\) one has \(\mathrm{CharIn}_S(\chi,b,(X-c)^b)\); this is obtained from the power-closure lemma below.

## Evaluation of determinant characters

For a character \(\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times\) and an element \(A\in\mathbb{C}[G_n]\), define
$$
\operatorname{ev}_\chi(A)=\sum_{y\in G_n}\operatorname{coeff}_A(y)\,\chi(\det y).
$$

**Lemma (expansion in a finite group).** Let \(G\) be a finite group, \(\rho\) a complex representation of \(G\) on a vector space \(U\), \(A\in\mathbb{C}[G]\), and \(w\in U\). Then
$$
\rho(A)w=\sum_{x\in G}\operatorname{coeff}_A(x)\,\rho(x)w.
$$
This follows by linearity from the case where \(A\) is a single group element.

**Lemma (determinant-character evaluation).** For the \(1\)-dimensional representation \(\mathrm{chRep}(\chi\circ\det)\) of \(G_n\) on \(\mathbb{C}\) defined by \(y\cdot v = \chi(\det y)v\), the element \(A\) acts on \(\mathbb{C}\) as multiplication by \(\operatorname{ev}_\chi(A)\). Indeed, expanding the action via the previous lemma yields \(\sum_{y\in G_n}\operatorname{coeff}_A(y)\,(\chi(\det y)v)=\bigl(\sum_{y\in G_n}\operatorname{coeff}_A(y)\,\chi(\det y)\bigr)v=\operatorname{ev}_\chi(A)v\) by associativity and distributivity of multiplication.

**Lemma (characteristic criterion).** For every Serre system \(S\), character \(\chi\), degree \(b\), and polynomial \(h\),
$$
\mathrm{CharIn}_S(\chi,b,h)\quad\Longleftrightarrow\quad \operatorname{ev}_\chi(e_b(h))=1.
$$
Indeed, \(\mathrm{CharIn}_S(\chi,b,h)\) is by definition \(\operatorname{ev}_\chi(e_b(h))\ne0\). The idempotence of \(e_b(h)\) and the determinant-character evaluation show that \(\operatorname{ev}_\chi(e_b(h))\) is an idempotent complex number; a nonzero idempotent in \(\mathbb{C}\) is \(1\).

**Lemma (existence of characteristic polynomials).** For every Serre system \(S\), character \(\chi\), and degree \(b\), there exists a polynomial \(h\) such that \(\mathrm{CharIn}_S(\chi,b,h)\) holds, \(h\) is monic, \(\deg h=b\), and \(h(0)\ne0\). The completeness axiom gives a finite sum of idempotents equal to \(1\); applying \(\operatorname{ev}_\chi\) gives a sum equal to \(1\), so at least one term is nonzero. Since \(\operatorname{ev}_\chi(e_b(h))\ne0\) implies \(e_b(h)\ne0\), the label condition then gives the stated properties of \(h\).

**Lemma (block determinant).** For \(x\in G_a\) and \(y\in G_b\), the determinant of the block matrix \(\mathrm{blk}(x,y)\in G_{a+b}\) equals \(\det x\cdot\det y\). The underlying block-diagonal matrix \(M\) is block upper triangular with top-left block \(x\) and bottom-right block \(y\), so the block-triangular determinant formula gives \(\det M=\det x\cdot\det y\). Since \(\det x\) and \(\det y\) are nonzero, \(\det M\ne0\), and lifting \(M\) to \(G_{a+b}\) preserves the determinant, yielding \(\det(\mathrm{blk}(x,y))=\det x\cdot\det y\) in \(\mathbb{F}_p^\times\).

**Lemma (unipotent-radical determinant).** If \(N\in G_{a+b}\) is block upper triangular with top-left block \(I_a\) and bottom-right block \(I_b\), then \(\det N=1\). By the parabolic block determinant formula, \(\det N\) is the product of the determinants of its top-left and bottom-right blocks, and since both blocks equal the identity matrix, \(\det N=\det I_a\cdot\det I_b=1\).

**Lemma (multiplication of characteristic conditions).** If \(\mathrm{CharIn}_S(\chi,a,f)\) and \(\mathrm{CharIn}_S(\chi,b,f')\) hold, then \(\mathrm{CharIn}_S(\chi,a+b,ff')\) holds. The proof first uses the characteristic criterion to rewrite both \(\mathrm{CharIn}\) assumptions and the goal as \(\operatorname{ev}_\chi(e_a(f))=1\), \(\operatorname{ev}_\chi(e_b(f'))=1\), and \(\operatorname{ev}_\chi(e_{a+b}(ff'))=1\), then applies the multiplication axiom of \(S\) to the representation \(\mathrm{chRep}(\chi\circ\det)\) and the vector \(1\). The unipotent-radical hypothesis is verified by the determinant lemma above, the two sum hypotheses are these rewritten equalities via the block determinant identity, and the determinant-character evaluation turns the conclusion into \(\operatorname{ev}_\chi(e_{a+b}(ff'))=1\).

**Lemma (power closure).** If \(\mathrm{CharIn}_S(\chi,1,h)\) holds, then \(\mathrm{CharIn}_S(\chi,b,h^b)\) holds for every \(b\ge0\). This is induction on \(b\) using the previous multiplication lemma; the base case uses the existence lemma in degree \(0\).

**Lemma (tame lift).** For every character \(\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times\), the tame lift \(\mathrm{tame}(\chi)\) satisfies the tame-part relation with \(\chi\). By definition, \(\mathrm{tame}(\chi)\) composes \(\chi\) with reduction modulo \(p\) and the unit-part projection on \(\mathbb{Q}_p^\times\); on any unit \(u\in\mathbb{Z}_p^\times\) embedded in \(\mathbb{Q}_p^\times\), the unit-part projection returns \(u\) itself, so \(\mathrm{tame}(\chi)(u)=\chi(u\bmod p)\).

## Tame parts and the determinant representation

For characters \(\mu:\mathbb{Q}_p^\times\to\mathbb{C}^\times\) and \(\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times\), say that \(\mu\) **has tame part** \(\chi\) if for every unit \(u\in\mathbb{Z}_p^\times\),
$$
\mu(u)=\chi(u\bmod p).
$$

Assume now that \(\mu\) has tame part \(\chi\). Let \(n\ge0\).

- For \(k\in\mathrm{GL}_n(\mathbb{Z}_p)\), one has \(\mu(\det(\mathrm{inc}(k)))=\chi(\det(\mathrm{red}(k)))\). This follows because determinant commutes with the inclusions and reductions, and because \(\mu\) and \(\chi\) agree on units.
- Every vector in \(\mathbb{C}\) is fixed by the principal congruence subgroup \(K_1\) under the determinant representation \(\mathrm{detRep}(n,\mu)\). Indeed, an element of \(K_1\) reduces to the identity mod \(p\), so its determinant has \(\chi\)-value \(1\), and the previous comparison gives \(\mu\)-value \(1\).
- For \(x\in G_n\) and \(v\in\mathbb{C}\),
$$
\mathrm{detRep}(n,\mu)(\mathrm{lift}(x))v=\chi(\det x)\,v.
$$
By surjectivity of \(\mathrm{red}:\mathrm{GL}_n(\mathbb{Z}_p)\to G_n\), write \(x=\mathrm{red}(k)\) with \(k\in\mathrm{GL}_n(\mathbb{Z}_p)\). Since \(v\) is \(K_1\)-fixed, \(\mathrm{lift}(\mathrm{red}(k))\) acts on \(v\) the same way as \(\mathrm{inc}(k)\), so the determinant comparison above gives \(\mu(\det(\mathrm{inc}(k)))v=\chi(\det(\mathrm{red}(k)))v=\chi(\det x)v\).
- For every \(A\in\mathbb{C}[G_n]\) and \(v\in\mathbb{C}\),
$$
\mathrm{actK}_{\mathrm{detRep}(n,\mu)}(A)v=\operatorname{ev}_\chi(A)\,v.
$$
This follows by expanding the definition of \(\mathrm{actK}\), applying the lift formula to each term, and factoring out \(v\).
- For every Serre system \(S\) and polynomial \(f\),
$$
\mathrm{Has}_S(\mathrm{detRep}(n,\mu),f)
\quad\Longleftrightarrow\quad
\mathrm{CharIn}_S(\chi,n,f).
$$
One direction uses the scalar formula above; the other uses the vector \(1\), which is fixed by \(K_1\).
- The representation \(\mathrm{Rep.of}(\mathrm{detRep}(n,\mu))\) is irreducible smooth. Irreducibility is the irreducibility of \(\mathrm{chRep}\); smoothness holds because for every \(v\in\mathbb{C}\) the stabilizer of \(v\) contains the open neighborhood \(\{x\in\mathrm{GL}_n(\mathbb{Q}_p) : \|\det x - 1\|_p < 1\}\) of the identity (any such \(x\) has \(\det x \in \mathbb{Z}_p^\times\) reducing to \(1\bmod p\), so the tame-part hypothesis gives \(\mu(\det x)=\chi(1)=1\)).
- A vector \(v\) in a representation \(\pi\) of \(\mathrm{GL}_n(\mathbb{Q}_p)\) is a **paravector** with parameters \(r,t,\chi\) (written `IsParVec`) if: (i) \(v\) is fixed by \(K_1\); (ii) \(\pi(\mathrm{lift}(u))v=v\) for every block upper-triangular matrix \(u\in G_n\) with top-left \(r\times r\) block \(I_r\) and bottom-right \(t\times t\) block \(I_t\); and (iii) \(\pi(\mathrm{lift}(\mathrm{blk}(I_r,y)))v=\chi(\det y)v\) for every \(y\in G_t\). For all \(r,t\ge0\) and every \(v\in\mathbb{C}\), the vector \(v\) is a paravector for \(\mathrm{detRep}(r+t,\mu)\) with parameters \(r,t,\chi\): condition (i) holds by \(K_1\)-fixedness above, condition (ii) follows from the unipotent-radical determinant lemma, and condition (iii) follows from the block determinant identity and the lift formula.
- Given \(\pi\in QRep(p,n)\), parameters \(r,t\ge0\), a character \(\chi:\mathbb{F}_p^\times\to\mathbb{C}^\times\), a complex vector space \(M\), a submodule \(W\subseteq M\), and a family of endomorphisms \(\mathrm{act}:\mathbb{C}[G_r]\to\mathrm{End}_{\mathbb{C}}(M)\), say that \(\mathrm{act}\) on \(W\) **acts through** \(\pi\) with parameters \(r,t,\chi\) (written `ActsThrough`) if there exist an index type \(J\) and an injective \(\mathbb{C}\)-linear map \(\iota:W\to (J\to\pi)\) such that every coordinate \(\iota(w)_j\) is a paravector for \(\pi\) with parameters \(r,t,\chi\), and for every central element \(A\in Z(\mathbb{C}[G_r])\) and \(w\in W\), one has \(\mathrm{act}(A)w\in W\) and \(\iota(\mathrm{act}(A)w)_j=\mathrm{actTop}_\pi(A)(\iota(w)_j)\) for all \(j\in J\), where \(\mathrm{actTop}_\pi(A)=\sum_{x\in G_r}\operatorname{coeff}_A(x)\,\pi(\mathrm{lift}(\mathrm{blk}(x,I_t)))\).
- For all \(r,t\ge0\), the action \(A\mapsto \operatorname{ev}_\chi(A)\cdot\mathrm{id}\) on the top submodule \(\mathbb{C}\) acts through \(\mathrm{Rep.of}(\mathrm{detRep}(r+t,\mu))\) with parameters \(r,t,\chi\). This is witnessed by the unit index set and the paravector property just stated; the compatibility with `actTop` follows by expanding `actTop` and applying the lift formula and the block determinant identity (since \(\det(\mathrm{blk}(x,I_t))=\det x\)).
- Suppose an action on a submodule \(W\) acts through \(\mathrm{Rep.of}(\mathrm{detRep}(r+t,\mu))\) with some auxiliary character \(\psi\). Then for every central element \(A\in\mathbb{C}[G_r]\) and every \(w\in W\),
$$
\mathrm{act}(A)w=\operatorname{ev}_\chi(A)w.
$$
The conclusion uses \(\chi\), the tame part of \(\mu\), not the auxiliary \(\psi\). The proof uses injectivity of the map into a product of copies of the representation and computes the action of `actTop` (the top-left block action of \(\mathbb{C}[G_r]\)) using the lift and block determinant formulas.

**Lemma (linear polynomial roots).** For every multiplicative monoid homomorphism \(\tau:\overline{\mathbb{F}}_p\to\mathbb{C}\) and every \(c\in\mathbb{F}_p\), the product over the roots of \(X-c\) in \(\overline{\mathbb{F}}_p\) of \((X-\tau(x))\) equals \(X-\tau(\bar c)\), where \(\bar c\) is the image of \(c\) in \(\overline{\mathbb{F}}_p\). A linear polynomial has a single root.

## Parameters, local data, and local types

Let \(D\) be a global datum (`D7`), carrying primes \(p_k = \mathrm{g}_k\) for \(k\in\{0,1\}\), ranks \(r, t, n_V\), a finite set \(\mathrm{PlG}_k\) of places over \(p_k\) embedded via \(\mathrm{plGw}_k : \mathrm{PlG}_k \to \mathrm{Pl}_E\) into places of the CM field \(E\), local parameters \(\mathrm{LP}(w)\) at each place \(w\) of \(E\) with dimension \(\mathrm{lpDim}\) and inertia characteristic polynomial \(\mathrm{inePol}(a,\sigma)\in\mathbb{C}[X]\) for \(\sigma\in G(E,\Omega)\), tame inertia generators \(\mathrm{tg}(k,\xi)\) at \(\mathrm{plGw}_k(\xi)\), Teichmüller characters \(\mathrm{teichC}_k : \overline{\mathbb{F}}_{p_k}\to\mathbb{C}\), global idempotents \(\mathrm{eSer}_k\), local indices \(i\in\mathrm{Loc}\) with automorphic parameters \(\mathrm{muC}(i)\) (having local parameter \(\mathrm{locG}(\mathrm{muC}(i),w)\in\mathrm{LP}(w)\)) and finite index sets \(\mathrm{AV}(i)\) of automorphic constituents \(P\) (each having a local parameter \(\mathrm{locV}(i,P,w)\in\mathrm{LP}(w)\) and an isotypic subspace \(\mathrm{typeV}(i,P)\subseteq \mathrm{Mt}(\mu_i,j_i)\)), and the group-algebra action \(\mathrm{onMt}(\mu_i,j_i)\) on \(\mathrm{Mt}(\mu_i,j_i)\) together with the place embedding \(\mathrm{atPlace}(D,k,\xi) : \mathbb{C}[G_r]\to\mathbb{C}[G_{0g}]\).

A **correspondence** \(\mathcal{R}\) for a datum \(D\) assigns to each \(k\in\{0,1\}\), each place \(\xi\in\mathrm{PlG}_k\), each \(n\), and each representation \(\pi\in QRep(p_k,n)\) a local parameter in \(\mathrm{LP}(\mathrm{plGw}_k(\xi))\).

A family of Serre systems \(S=(S_k)\) is **tied** to the global \(e\)-system if for every \(k\) and every polynomial \(f\),
$$
\mathrm{eSer}_k(f)=(S_k)_{r}(f).
$$
A family of label data \(L=(L_k)\) is **label-tied** to \(D\) if for every \(k\) the Teichmüller character of \(L_k\) equals \(\mathrm{teichC}_k\) and, for every \(f\), \(\mathrm{eSer}_k(f)=\mathrm{eSerC}(L_k,r,f)\).

A correspondence \(\mathcal{R}\) is **locally compatible** with \(D\) if each map \(\pi\mapsto \mathcal{R}_{k,\xi}(n,\pi)\) is a class map for the dimension function \(\mathrm{lpDim}\), and if for every local index \(i\in\mathrm{Loc}\), every \(k\), and every place \(\xi\in\mathrm{PlG}_k\) there exist a \(p_k\)-adic character \(\mu\) and a mod-\(p_k\) character \(\chi\) with the tame-part relation such that the local parameter \(\mathrm{locG}(\mathrm{muC}(i),\mathrm{plGw}_k(\xi))\) equals \(\mathcal{R}_{k,\xi}(1,\mathrm{Rep.of}(\mathrm{detRep}(1,\mu)))\), and for every automorphic constituent \(P\in\mathrm{AV}(i)\) there is an irreducible smooth representation \(\pi\) of \(\mathrm{GL}_{n_V}(\mathbb{Q}_{p_k})\) whose local parameter \(\mathrm{locV}(i,P,\mathrm{plGw}_k(\xi))\) equals \(\mathcal{R}_{k,\xi}(n_V,\pi)\) and such that the operator family \(A\mapsto \mathrm{onMt}(\mu_i,j_i)(\mathrm{atPlace}(D,k,\xi)(A))\) on \(\mathrm{typeV}(i,P)\) acts through \(\pi\) with parameters \(r,t,\chi\).

A family of label data \(L\) is a **label parameter** for \(\mathcal{R}\) if for every \(k\) and \(\xi\), the family
$$
(n,\pi)\longmapsto
\mathrm{inePol}\bigl(\mathcal{R}_{k,\xi}(n,\pi),\mathrm{tg}(k,\xi)\bigr)
$$
is a Serre parameter for \(\mathrm{eSerC}(L_k)\) and the Teichmüller character of \(L_k\).

A map \((n,\pi)\mapsto \mathcal{R}(n,\pi)\), defined on all representations \(\pi\in QRep(p,n)\), is a **class map** if, for every irreducible smooth \(\pi\in QRep(p,n)\), \(\dim \mathcal{R}(n,\pi)=n\), and for every irreducible smooth \(\pi'\in QRep(p,n)\), \(\mathcal{R}(n,\pi)=\mathcal{R}(n,\pi')\) if and only if \(\pi\cong\pi'\).

A family \(\mathrm{ine}\) is a **Serre parameter** for a family of idempotents \(e\) and a multiplicative monoid homomorphism \(\tau:\overline{\mathbb{F}}_p\to\mathbb{C}\) if for every \(n\), every irreducible smooth \(\pi\), and every \(f\) for which there exists a \(K_1\)-fixed vector \(w\) with \(\mathrm{actK}_\pi(e_n(f))w\ne0\), one has
$$
\mathrm{ine}_n(\pi)=\prod_{x\in\operatorname{roots}(f)}(X-\tau(x)),
$$
where \(\operatorname{roots}(f)\) is the multiset of roots of \(f\) in \(\overline{\mathbb{F}}_p\).

A **local type** condition (`LocType`) for a family of Serre systems \(S=(S_k)\) and a datum \(D\) says: for every local index \(i\in\mathrm{Loc}\), every automorphic constituent \(P\in\mathrm{AV}(i)\), every \(k\), and every place \(\xi\in\mathrm{PlG}_k\), there exist a representation \(\pi\) of \(\mathrm{GL}_{n_V}(\mathbb{Q}_{p_k})\), a character \(\chi\) of \(\mathbb{F}_{p_k}^\times\), and \(c\in\mathbb{F}_{p_k}\) such that:

1. for every vector \(w\in\mathrm{typeV}(i,P)\) and every central element \(A\in Z(\mathbb{C}[G_r])\), if \(\mathrm{onMt}(\mu_i,j_i)(\mathrm{atPlace}(D,k,\xi)(A))w\ne0\), then there is a paravector \(u\) for \(\pi\) with parameters \(r,t,\chi\) such that \(\mathrm{actTop}(A)u\ne0\);
2. \(\mathrm{CharIn}_{S_k}(\chi,t,(X-c)^t)\) holds;
3. the inertia characteristic polynomial \(\mathrm{inePol}(\mathrm{locG}(\mathrm{muC}(i),\mathrm{plGw}_k(\xi)),\mathrm{tg}(k,\xi))\) equals \(X-\mathrm{teichC}_k(\bar c)\), where \(\bar c\) is the image of \(c\) in \(\overline{\mathbb{F}}_{p_k}\);
4. for every \(f\), if \(\mathrm{Has}_{S_k}(\pi,f)\) holds, then the inertia characteristic polynomial \(\mathrm{inePol}(\mathrm{locV}(i,P,\mathrm{plGw}_k(\xi)),\mathrm{tg}(k,\xi))\) equals \(\prod_{x\in\operatorname{roots}(f)}(X-\mathrm{teichC}_k(x))\).

A datum \(D\) satisfies the **inertia-unramified** condition (`IneUnr`) if for every place \(w\) of \(E\), every local parameter \(a\in\mathrm{LP}(w)\), every \(1\)-dimensional unramified local parameter \(\chi\in\mathrm{LP}(w)\), and every inertia element \(s\) at \(w\), the inertia characteristic polynomial \(\mathrm{inePol}(\mathrm{lpChar}(a,\chi),s)\) of the twist \(\mathrm{lpChar}(a,\chi)\) equals \(\mathrm{inePol}(a,s)\).

For a datum \(D\) and \(k\in\{0,1\}\), the integer \(p_k=\mathrm{g}_k\) is prime.

## Main existence and comparison theorems

**Theorem.** For a datum \(D\), the condition `ESerTie`\(D\) (asserting the existence of a label datum at each \(k\) matching \(\mathrm{teichC}_k\) and \(\mathrm{eSer}_k\)) holds if and only if there exists a family of label data \(L\) with \(\mathrm{LabTie}(D,L)\). One direction chooses the label data supplied by `ESerTie`; the other forgets the chosen label data.

**Theorem.** If \(L\) is label-tied to \(D\) and each \(S_k\) is of label type \(L_k\), then \(S\) is tied to the global \(e\)-system. The proof is transitivity of the two equalities defining the ties.

**Theorem (existence of Serre parameters).** Let \(e\) be a family of group-algebra elements and let \(\tau:\overline{\mathbb{F}}_p\to\mathbb{C}\) be a multiplicative monoid homomorphism. Suppose that for every irreducible smooth representation \(\pi\), the set of polynomials \(f\) for which there exists a \(K_1\)-fixed vector \(w\) with \(\mathrm{actK}_\pi(e_n(f))w\ne0\) has at most one element. Then there exists a family \(\mathrm{ine}\) satisfying the Serre-parameter condition for \(e\) and \(\tau\). The proof uses classical choice (Hilbert's \(\varepsilon\)-operator) to pick an admissible \(f\) for each \(\pi\) whenever one exists; the uniqueness hypothesis ensures that any admissible \(f\) equals the chosen one.

**Theorem.** The canonical map defined on all representations by
$$
\pi\in QRep(p,n)\longmapsto (n,[\pi]),
$$
where \([\pi]\) is the isomorphism class of \(\pi\), is a class map for the dimension function. Indeed, the first projection recovers the dimension \(n\) by definition, and for any \(\pi,\pi'\in QRep(p,n)\), equality \((n,[\pi])=(n,[\pi'])\) holds if and only if \([\pi]=[\pi']\), which by definition of the quotient by isomorphism is equivalent to \(\pi\cong\pi'\).

**Theorem.** Suppose an action on a submodule \(W\) acts through a representation \(\pi\) with parameters \(r,t,\chi\). If \(A\) is a central element of the group algebra of \(G_r\) and \(w\in W\) satisfies \(\mathrm{act}(A)w\ne0\), then there exists a paravector \(u\) for \(\pi\) with parameters \(r,t,\chi\) such that \(\mathrm{actTop}(A)u\ne0\). The proof uses injectivity of the map from \(W\) into a product of copies of \(\pi\) and projects to a coordinate where the image is nonzero.

**Theorem (character value at a generator).** Assume \(L\) is a label parameter for the correspondence \(\mathcal{R}\). For \(k\in\{0,1\}\), a place \(\xi\in\mathrm{PlG}_k\), a character \(\chi\) of \(\mathbb{F}_{p_k}^\times\), and a unit \(u\in\mathbb{F}_{p_k}^\times\) whose image in \(\overline{\mathbb{F}}_{p_k}\) equals \(\mathrm{gen}_1(L_k)\), one has
$$
\mathrm{inePol}\bigl(\mathcal{R}_{k,\xi}(1,\mathrm{Rep.of}(\mathrm{detRep}(1,\mathrm{tame}(\chi)))),
\mathrm{tg}(k,\xi)\bigr)
=
X-\chi(u).
$$
The proof uses the existence of a character label for \(\chi\), the linear-root product lemma, the Serre-parameter property, the irreducibility and smoothness of the determinant representation, and the tame-part lemma.

**Theorem (local types from Serre parameters).** Assume \(\mathcal{R}\) is locally compatible with \(D\). Suppose that for every \(k\) and every place \(\xi\in\mathrm{PlG}_k\), the family
$$
(n,\pi)\longmapsto
\mathrm{inePol}\bigl(\mathcal{R}_{k,\xi}(n,\pi),\mathrm{tg}(k,\xi)\bigr)
$$
is a Serre parameter for \((S_k)_e\) and the Teichmüller character \(\mathrm{teichC}_k\). Then the local-type condition holds for \(S\). The proof uses local compatibility to produce the determinant representation and the paravector action; it uses the existence lemma for characteristic polynomials in degree \(1\) to find a linear polynomial \(X-c\) satisfying the required \(\mathrm{CharIn}\) condition, then applies power closure; the first local-type condition follows from the paravector-existence theorem, and the inertia-polynomial equalities follow from the Serre-parameter hypothesis.

**Theorem (local types from ties).** Suppose \(L\) is label-tied to \(D\), each \(S_k\) is of label type \(L_k\), the correspondence \(\mathcal{R}\) is locally compatible with \(D\), and \(L\) is a label parameter for \(\mathcal{R}\). Then the local-type condition holds for \(S\). The proof reduces to the previous theorem: the label tie and the label-type assumptions replace \(\mathrm{eSerC}(L_k)\) by \((S_k)_e\), and the label-parameter hypothesis supplies the required Serre-parameter condition.

## The coarse system

For a prime \(p\), the **coarse Serre system** is defined by
$$
e_n(f)=
\begin{cases}
1, & f=(X-1)^n,\\
0, & \text{otherwise}.
\end{cases}
$$
It is straightforward to verify the Serre-system axioms: the only nonzero idempotent is the identity in the unique degree-\(n\) polynomial \((X-1)^n\), and the multiplication law holds because the product of the two special polynomials is again special when both factors are special, and otherwise one of the vectors is forced to be zero.

**Theorem.** If \(p\ne2\), the coarse system is not of label type for any label datum \(L\). Suppose otherwise. The imported construction provides a unit \(u\in\mathbb{F}_p^\times\) mapping to \(\mathrm{gen}_1(L)\) of order \(p-1\); restricting the Teichmüller character of \(L\) to \(\mathbb{F}_p^\times\) yields a character \(T:\mathbb{F}_p^\times\to\mathbb{C}^\times\) such that \((T,u)\) is a character label for \(L\). Applying the label-type character criterion in degree \(1\) to the coarse system forces \(X-u=X-1\), hence \(u=1\). But the order of \(u\) is \(p-1>1\) because \(p>2\), a contradiction.
