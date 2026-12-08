---
module: "src/Formalism/LocalToGlobal/NormalizedHeckeFactors/TypesDefs.lean"
declarations: ["Formalism.L2.NT.IsRayPrime", "Formalism.L2.NT.finrank_eq_of_equiv", "Formalism.L2.NT.mem_of_pow_eq_one", "Formalism.L2.NT.pow_eq_one_of_charP", "Formalism.L2.NT.degSer", "Formalism.L2.NT.ipG", "Formalism.L2.NT.IsChar", "Formalism.L2.NT.IsIrrChar", "Formalism.L2.NT.offs", "Formalism.L2.NT.IsBaseBlockVar", "Formalism.L2.NT.onMat", "Formalism.L2.NT.GreenAt", "Formalism.L2.NT.IsGenSys", "Formalism.L2.NT.labCusp", "Formalism.L2.NT.offs_add_le", "Formalism.L2.NT.offs_add_le_sum", "Formalism.L2.NT.tameQuot_pow", "Formalism.L2.NT.tameQuot_mem", "Formalism.L2.NT.toZModAlgEquiv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b0836c36a906f648bc8838d4cc15d9ae88ea0d947a29b99cf5a1675b107e051c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 44, "undecided": 13, "verified": 19, "wrong": 12}
---

# Setting

All declarations are in the namespace `Formalism.L2.NT`. The module is a noncomputable section, and the definitions use classical logic where a case split is mentioned. It opens the number-field, Dedekind-domain, polynomial, and `Formalism.L2.Host` contexts.

Write $Q_b$ for `Formalism.L2.Host.Qb`, the algebraic closure of $\mathbb Q$. Write $\mathcal F$ for `Formalism.L2.Host.Fld`, the type of intermediate fields $\mathbb Q \le K \le Q_b$. For a prime $p$, write $\bar F_p$ for `Formalism.CyclotomicNorms.Fbar p`, the algebraic closure of $\mathbb Z/p\mathbb Z$. For a field $K$, write $\mathcal O_K$ for its ring of integers. Polynomials over $\mathbb Z/g\mathbb Z$ are written in $(\mathbb Z/g\mathbb Z)[X]$. All types explicitly described as arbitrary types are in `Type` (universe 0), not in a higher universe.

## D1. `Formalism.L2.NT.plOver`

Parameters: $L:\mathcal F$ explicit, $p:\mathbb N$ explicit.

Definition: `plOver L p` is the set of height-one primes $v$ of $\mathcal O_L$ such that the natural image of $p$ in $\mathcal O_L$ lies in the ideal $v.asIdeal$.

## D2. `Formalism.L2.NT.SplitsIn`

Parameters: $L:\mathcal F$ explicit, $p:\mathbb N$ explicit.

Definition: `SplitsIn L p` is the proposition

$$
\operatorname{ncard}(\mathrm{plOver}(L,p))=\operatorname{finrank}_{\mathbb Q}(L).
$$

Thus it says that the number of height-one primes of $\mathcal O_L$ containing $p$ equals the degree of $L$ over $\mathbb Q$.

## D3. `Formalism.L2.NT.IsRayPrime`

Parameters: $K:\mathcal F$ explicit, $m:\mathbb N$ explicit, $p:\mathbb N$ explicit.

Definition: `IsRayPrime K m p` means that $p$ is prime and there exists $\pi:Q_b$ such that:

1. $\pi\in K$;
2. $\pi$ is integral over $\mathbb Z$;
3. $(\pi-1)/m$ is integral over $\mathbb Z$, where $m$ is regarded in $Q_b$;
4. there exists a $\mathbb Q$-algebra homomorphism $\sigma:Q_b\to Q_b$ such that

$$
\pi\,\sigma(\pi)=p.
$$

## D4. `Formalism.L2.NT.RayAdm`

Parameters: $K:\mathcal F$ explicit, $m:\mathbb N$ explicit, $L:\mathcal F$ explicit.

Definition: `RayAdm K m L` is the conjunction:

1. $K\le L$;
2. $L$ is finite-dimensional over $\mathbb Q$;
3. for every $p:\mathbb N$, if `IsRayPrime K m p`, then `SplitsIn L p`.

## D5. `Formalism.L2.NT.rayField`

Parameters: $K:\mathcal F$ explicit, $m:\mathbb N$ explicit.

Definition: `rayField K m` is the supremum, in the complete lattice $\mathcal F$, of all $L:\mathcal F$ satisfying `RayAdm K m L`. Thus

$$
\mathrm{rayField}(K,m)=\bigvee_{L:\ \mathrm{RayAdm}(K,m,L)}L.
$$

## D6. `Formalism.L2.NT.le_rayField`

Parameters: $K,L:\mathcal F$ implicit, $m:\mathbb N$ implicit, $h:\mathrm{RayAdm}(K,m,L)$ explicit.

Statement: If `RayAdm K m L`, then

$$
L\le \mathrm{rayField}(K,m).
$$

Proof: This is the defining property of a supremum over admissible fields. The proof uses the standard lemma that any term in a double supremum is below the supremum.

## D7. `Formalism.L2.NT.RayCFT`

Parameters: $K:\mathcal F$ explicit, $m:\mathbb N$ explicit.

Definition: `RayCFT K m` is the proposition

$$
\mathrm{RayAdm}(K,m,\mathrm{rayField}(K,m)).
$$

So it asserts that the ray field itself is admissible.

## D8. `Formalism.L2.NT.ncard_places_of_equiv`

Parameters: $A,B$ are types in `Type`, with field structures; $e:A\simeq B$ is a ring equivalence, explicit; $p:\mathbb N$ is explicit.

Statement:

$$
\operatorname{ncard}\{v:\text{height-one prime of }\mathcal O_A\mid p\in v.asIdeal\}
=
\operatorname{ncard}\{v:\text{height-one prime of }\mathcal O_B\mid p\in v.asIdeal\}.
$$

That is, a ring equivalence between the fields induces an equality of the numbers of height-one primes over $p$ in their rings of integers.

Proof: Let $e'$ be the induced ring equivalence on rings of integers. Send a height-one prime $v$ on the $A$-side to the inverse image of $v.asIdeal$ under $e'$. This ideal is prime, is nonzero because comap along a surjective ring map preserves nonzeroness, and still contains $p$. Injectivity follows from injectivity of comap for surjective maps and extensionality for height-one spectra. Surjectivity is obtained by the inverse comap construction. The equality of `ncard`s follows from the resulting bijection between the two sets.

## D9. `Formalism.L2.NT.finrank_eq_of_equiv`

Parameters: $A,B$ are types in `Type`, with field structures and characteristic zero; $e:A\simeq B$ is a ring equivalence, explicit.

Statement:

$$
\operatorname{finrank}_{\mathbb Q}(A)=\operatorname{finrank}_{\mathbb Q}(B).
$$

Proof: Since both fields have characteristic zero, the ring equivalence induces a $\mathbb Q$-algebra equivalence and hence a $\mathbb Q$-linear equivalence. Invariance of `finrank` under linear equivalence gives the result.

## D10. `Formalism.L2.NT.IsTeich`

Parameters: $\Omega$ is a type in `Type` with a field structure; $A$ is a valuation subring of $\Omega$, explicit; $p:\mathbb N$ is implicit with the assumption that $p$ is prime; $\kappa$ is an equivalence from the residue field of $A$ to $\bar F_p$, explicit; $t:\bar F_p\to\Omega$ is a multiplicative monoid homomorphism, explicit.

Definition: `IsTeich A κ t` means that for every $x:\bar F_p$, there exists a proof $h:t(x)\in A$ such that

$$
\kappa\bigl(\operatorname{residue}_A(t(x))\bigr)=x.
$$

Here the residue is taken using the membership proof $h$. Thus $t$ is a section of the residue map after identifying the residue field with $\bar F_p$.

## D11. `Formalism.L2.NT.IsTeich.injective`

Parameters: same as D10, with $h:\mathrm{IsTeich}(A,\kappa,t)$ explicit.

Statement: If `IsTeich A κ t`, then $t$ is injective.

Proof: Suppose $t(x)=t(y)$. From the Teichmüller property applied to $x$ and $y$, choose representatives of $t(x)$ and $t(y)$ in $A$ whose residues map back to $x$ and $y$. Since $t(x)=t(y)$, the corresponding elements of $A$ are equal by subtype extensionality. Applying the residue map and $\kappa$ gives $x=y$.

## D12. `Formalism.L2.NT.IsTeich.map_zero`

Parameters: same as D11.

Statement: If `IsTeich A κ t`, then

$$
t(0)=0.
$$

Proof: Multiplicativity gives $t(0)t(0)=t(0)$. If $t(0)\ne 0$, cancellation gives $t(0)=1$. The Teichmüller property at $0$ then gives an element of $A$ equal to $1$ whose residue maps to $0$, contradicting that the residue of $1$ is $1$ and that $\bar F_p$ is nontrivial.

## D13. `Formalism.L2.NT.redThrough`

Parameters: $\Omega$ is a type in `Type` with a field structure; $B$ is a valuation subring of $\Omega$, explicit; $l:\mathbb N$ is implicit with the assumption that $l$ is prime; $\kappa$ is an equivalence from the residue field of $B$ to $\bar F_l$, explicit; $z:\Omega$ is explicit.

Definition: `redThrough B κ z` is defined by classical case split:

$$
\operatorname{redThrough}(B,\kappa,z)=
\begin{cases}
\kappa(\operatorname{residue}_B(z)), & z\in B,\\
0, & z\notin B.
\end{cases}
$$

The residue is taken using the proof of membership in the first case.

## D14. `Formalism.L2.NT.mem_of_pow_eq_one`

Parameters: $B$ is a valuation subring of a field $\Omega$, explicit; $z:\Omega$ implicit; $n:\mathbb N$ implicit; $h_n:0<n$ explicit; $h:z^n=1$ explicit.

Statement: If $0<n$ and $z^n=1$, then $z\in B$.

Proof: Use the dichotomy that either $z\in B$ or $z^{-1}\in B$. In the second case, $z\ne0$. From $z^n=1$ one derives $z=(z^{-1})^{n-1}$, so $z$ is a power of an element of $B$, hence lies in $B$.

## D15. `Formalism.L2.NT.redThrough_mul`

Parameters: $B$ and $\kappa$ as in D13, with $l$ prime; $z,w:\Omega$ implicit; $h_z:z\in B$ explicit; $h_w:w\in B$ explicit.

Statement: If $z,w\in B$, then

$$
\operatorname{redThrough}(B,\kappa,zw)
=
\operatorname{redThrough}(B,\kappa,z)\,
\operatorname{redThrough}(B,\kappa,w).
$$

Proof: Since $z,w\in B$, also $zw\in B$. All three case splits in `redThrough` take the membership branch. The residue map and $\kappa$ are multiplicative, giving the equality.

## D16. `Formalism.L2.NT.redThrough_one`

Parameters: $B$ and $\kappa$ as in D13.

Statement:

$$
\operatorname{redThrough}(B,\kappa,1)=1.
$$

Proof: $1\in B$, its residue is $1$, and $\kappa(1)=1$.

## D17. `Formalism.L2.NT.redThrough_pow`

Parameters: $B$ and $\kappa$ as in D13; $z:\Omega$ implicit; $h_z:z\in B$ explicit; $n:\mathbb N$ explicit.

Statement: If $z\in B$, then

$$
\operatorname{redThrough}(B,\kappa,z^n)
=
\operatorname{redThrough}(B,\kappa,z)^n.
$$

Proof: Induct on $n$. The zero case uses D16. The successor case writes $z^{n+1}=z^n z$, uses that $z^n\in B$, applies D15, and then the induction hypothesis.

## D18. `Formalism.L2.NT.pow_eq_one_of_charP`

Parameters: $k$ is a type in `Type` with a field structure; $l:\mathbb N$ explicit with $l$ prime; $k$ has characteristic $l$; $y:k$ explicit; $a,m:\mathbb N$ explicit; $h:y^{l^a m}=1$ explicit.

Statement: If $k$ has characteristic $l$ and $y^{l^a m}=1$, then

$$
y^m=1.
$$

Proof: In characteristic $l$, the Frobenius identity gives

$$
(y^m-1)^{l^a}=y^{l^a m}-1=0.
$$

Since $l^a\ne0$ and $k$ is a field, $y^m-1=0$, so $y^m=1$.

## D19. `Formalism.L2.NT.redThrough_primeToPart`

Parameters: $M$ is a type in `Type` with a monoid structure; $t:M\to\Omega$ is a multiplicative monoid homomorphism, explicit; $u:M$ explicit; $h_u:0<\operatorname{orderOf}(u)$ explicit; $B,\kappa,l$ as in D13.

Statement:

$$
\operatorname{redThrough}\bigl(B,\kappa,t(\mathrm{primeToPart}_l(u))\bigr)
=
\operatorname{redThrough}\bigl(B,\kappa,t(u)\bigr).
$$

Here `primeToPart` is `Formalism.CyclotomicNorms.primeToPart`.

Proof: Put $m=\operatorname{orderOf}(u)$, $a=m.factorization(l)$, and $m'=m/l^a$, so $l^a m'=m$. First, $t(u)\in B$ by D14, because $(t(u))^m=1$ and $m>0$. Let $y=\operatorname{redThrough}(B,\kappa,t(u))$. By D17, $y^m=1$. The identity $l^a m'=m$ and D18 in characteristic $l$ give $y^{m'}=1$. Also $l^a$ is coprime to $m'$. Hence $l^a$ is invertible modulo $m'$, and the exponent appearing in `primeToPart` is congruent to $1$ modulo $m'$. Since $y^{m'}=1$, powers of $y$ depend only on the exponent modulo $m'$. Applying D17 and the definition of `primeToPart` reduces the desired equality to $y=y$.

## D20. `Formalism.L2.NT.degSer`

Parameters: $G$ is a type in `Type` with a group structure; $g:\mathbb N$ implicit; $f_0,f$ are polynomials over $\mathbb Z/g\mathbb Z$, explicit.

Definition: `degSer G f₀ f` is the element of the complex monoid algebra on $G$ which equals $1$ when $f=f_0$ and equals $0$ otherwise. No primality assumption on $g$ is made.

## D21. `Formalism.L2.NT.ipG`

Parameters: $G$ is a type in `Type` with a finite type structure; $\chi,\psi:G\to\mathbb C$ explicit.

Definition:

$$
\operatorname{ipG}(\chi,\psi)=\sum_{x:G}\chi(x)\overline{\psi(x)}.
$$

No group structure is assumed here.

## D22. `Formalism.L2.NT.IsChar`

Parameters: $G$ is a type in `Type` with a group structure; $\chi:G\to\mathbb C$ explicit.

Definition: `IsChar χ` means that there exist $n:\mathbb N$ and a group homomorphism

$$
\rho:G\to GL_n(\mathbb C)
$$

such that for every $x:G$,

$$
\chi(x)=\operatorname{trace}(\rho(x)).
$$

Thus $\chi$ is the character of a finite-dimensional complex representation of $G$.

## D23. `Formalism.L2.NT.IsIrrChar`

Parameters: $G$ is a type in `Type` with group and finite type structures; $\chi:G\to\mathbb C$ explicit.

Definition: `IsIrrChar χ` is the conjunction

$$
\operatorname{IsChar}(\chi)
\quad\text{and}\quad
\operatorname{ipG}(\chi,\chi)=|G|,
$$

where $|G|$ is the cardinality of $G$, regarded in $\mathbb C$.

## D24. `Formalism.L2.NT.unipBlock`

Parameters: $F$ is a type in `Type` with field, finite type, and decidable equality structures; $d,a:\mathbb N$ explicit.

Definition: `unipBlock d a` is the subset of $GL_d(F)$ consisting of matrices $u$ such that for every $i,j\in\{0,\dots,d-1\}$,

$$
u_{ij}=\delta_{ij}
\quad\text{or}\quad
(i<a\ \text{and}\ a\le j).
$$

Here $\delta_{ij}$ is $1$ when $i=j$ and $0$ otherwise.

## D25. `Formalism.L2.NT.IsCuspChar`

Parameters: $F$ as in D24; $d:\mathbb N$ implicit; $\chi:GL_d(F)\to\mathbb C$ explicit.

Definition: `IsCuspChar χ` is the conjunction:

1. `IsIrrChar χ`;
2. for every $a:\mathbb N$ with $0<a<d$,

$$
\sum_{u:GL_d(F)}
\begin{cases}
\chi(u), & u\in \mathrm{unipBlock}(d,a),\\
0, & u\notin \mathrm{unipBlock}(d,a),
\end{cases}
=0.
$$

## D26. `Formalism.L2.NT.offs`

Parameters: $m:\mathbb N$ implicit; $c:\{0,\dots,m-1\}\to\mathbb N$ explicit; $i:\{0,\dots,m-1\}$ explicit.

Definition:

$$
\operatorname{offs}(c,i)
=
\sum_{j\in\{0,\dots,m-1\}}
\begin{cases}
c(j), & j<i,\\
0, & \text{otherwise}.
\end{cases}
$$

Thus it is the prefix sum of the entries of $c$ strictly before $i$.

## D27. `Formalism.L2.NT.IsBaseBlockVar`

Parameters: $m:\mathbb N$ implicit; $c:\{0,\dots,m-1\}\to\mathbb N$ explicit; $i:\{0,\dots,m-1\}$ explicit; $x:\mathbb N$ explicit.

Definition: `IsBaseBlockVar c i x` means

$$
\operatorname{offs}(c,i)\le x
\quad\text{and}\quad
x<\operatorname{offs}(c,i)+c(i).
$$

So $x$ lies in the half-open block associated with index $i$.

## D28. `Formalism.L2.NT.IsParab`

Parameters: $F$ as in D24; $m,r:\mathbb N$ implicit; $c:\{0,\dots,m-1\}\to\mathbb N$ explicit; $p:GL_r(F)$ explicit.

Definition: `IsParab c p` means that for all $x,y\in\{0,\dots,r-1\}$ and $i,j\in\{0,\dots,m-1\}$, if

1. `IsBaseBlockVar c i x`;
2. `IsBaseBlockVar c j y`;
3. $j<i$,

then the $(x,y)$-entry of $p$ is $0$. Thus the entries below the block diagonal, with block sizes given by $c$, vanish.

## D29. `Formalism.L2.NT.blkOf`

Parameters: $F$ as in D24; $m,r:\mathbb N$ implicit; $c:\{0,\dots,m-1\}\to\mathbb N$ explicit; $i:\{0,\dots,m-1\}$ explicit; $M$ is an $r\times r$ matrix over $F$, explicit.

Definition: `blkOf c i M` is the $c(i)\times c(i)$ matrix whose $(a,b)$-entry, for $a,b\in\{0,\dots,c(i)-1\}$, is

$$
\begin{cases}
M_{\operatorname{offs}(c,i)+a,\ \operatorname{offs}(c,i)+b},
& \text{if both indices are }<r,\\
0, & \text{otherwise}.
\end{cases}
$$

## D30. `Formalism.L2.NT.onMat`

Parameters: $F$ as in D24; $n:\mathbb N$ implicit; $\chi:GL_n(F)\to\mathbb C$ explicit; $M$ is an $n\times n$ matrix over $F$, explicit.

Definition: `onMat χ M` is defined by classical case split:

$$
\operatorname{onMat}(\chi,M)=
\begin{cases}
\chi(M), & M\text{ is invertible},\\
0, & M\text{ is not invertible}.
\end{cases}
$$

Here an invertible matrix is regarded as an element of $GL_n(F)$.

## D31. `Formalism.L2.NT.eOf`

Parameters: $G$ is a type in `Type` with group and finite type structures; $\chi:G\to\mathbb C$ explicit.

Definition: `eOf χ` is the element of the complex monoid algebra on $G$ whose coefficient at $x:G$ is

$$
\frac{\chi(1)}{|G|}\chi(x^{-1}).
$$

Equivalently, it is the finitely supported function with these coefficients, embedded into the monoid algebra.

## D32. `Formalism.L2.NT.GreenAt`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\mathrm{teich}:\bar F_g\to\mathbb C$ a multiplicative monoid homomorphism, explicit; $d:\mathbb N$ implicit; $\chi:GL_d(\mathbb Z/g\mathbb Z)\to\mathbb C$ explicit; $k:\mathbb N$ explicit.

Definition: `GreenAt teich χ k` means that for every $x\in GL_d(\mathbb Z/g\mathbb Z)$, if the characteristic polynomial of $x$ is irreducible over $\mathbb Z/g\mathbb Z$, then

$$
\chi(x)
=
(-1)^{d-1}
\sum_{\alpha\in \operatorname{rootsBar}(\operatorname{charpoly}(x))}
\mathrm{teich}(\alpha)^k.
$$

Here `Formalism.CyclotomicNorms.rootsBar` gives the multiset of roots of the characteristic polynomial in $\bar F_g$, and the sum is over that multiset.

## D33. `Formalism.L2.NT.IsGenSys`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\zeta:\mathbb N\to\bar F_g$ explicit.

Definition: `IsGenSys ζ` means that for every positive $d:\mathbb N$,

1. $\operatorname{orderOf}(\zeta(d))=g^d-1$;
2. for every $d'$ such that $d\mid d'$ and $0<d'$,

$$
\zeta(d')^{\frac{g^{d'}-1}{g^d-1}}=\zeta(d).
$$

The exponent is the natural-number quotient.

## D34. `Formalism.L2.NT.labCusp`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\zeta:\mathbb N\to\bar F_g$ explicit; $d,k:\mathbb N$ explicit.

Definition:

$$
\operatorname{labCusp}(\zeta,d,k)
=
\operatorname{minpoly}_{(\mathbb Z/g\mathbb Z)}(\zeta(d)^k),
$$

the minimal polynomial over $\mathbb Z/g\mathbb Z$ of $\zeta(d)^k$, viewed in $\bar F_g$. It is a polynomial in $(\mathbb Z/g\mathbb Z)[X]$.

## D35. `Formalism.L2.NT.InSeries`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\mathrm{teich}:\bar F_g\to\mathbb C$ a multiplicative monoid homomorphism, explicit; $\zeta:\mathbb N\to\bar F_g$ explicit; $r:\mathbb N$ implicit; $\chi:GL_r(\mathbb Z/g\mathbb Z)\to\mathbb C$ explicit; $f$ a polynomial over $\mathbb Z/g\mathbb Z$, explicit.

Definition: `InSeries teich ζ χ f` means that there exist

- $m:\mathbb N$,
- $c:\{0,\dots,m-1\}\to\mathbb N$,
- for each $i:\{0,\dots,m-1\}$, a function
  $\chi_s(i):GL_{c(i)}(\mathbb Z/g\mathbb Z)\to\mathbb C$,
- $k_s:\{0,\dots,m-1\}\to\mathbb N$,

such that all of the following hold:

1. $0<c(i)$ for every $i$;
2. $\sum_i c(i)=r$;
3. for every $i$,

$$
\operatorname{IsCuspChar}(\chi_s(i))
\ \wedge\
\operatorname{GreenAt}(\mathrm{teich},\chi_s(i),k_s(i))
\ \wedge\
\deg(\operatorname{labCusp}(\zeta,c(i),k_s(i)))=c(i);
$$

4.

$$
\prod_i \operatorname{labCusp}(\zeta,c(i),k_s(i))=f;
$$

5.

$$
\sum_{p\in GL_r(\mathbb Z/g\mathbb Z)}
\begin{cases}
\chi(p)\,
\overline{\prod_i \operatorname{onMat}(\chi_s(i),\operatorname{blkOf}(c,i,p))},
& \operatorname{IsParab}(c,p),\\
0, & \text{otherwise},
\end{cases}
\ne 0.
$$

The product in item 4 is in the polynomial ring, and the product in item 5 is in $\mathbb C$.

## D36. `Formalism.L2.NT.CuspGreenUnique`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\mathrm{teich}:\bar F_g\to\mathbb C$ a multiplicative monoid homomorphism, explicit.

Definition: `CuspGreenUnique teich` means that for every $d,k:\mathbb N$ and every pair of functions

$$
\chi,\chi':GL_d(\mathbb Z/g\mathbb Z)\to\mathbb C,
$$

if both $\chi$ and $\chi'$ are cusp characters and both satisfy `GreenAt teich` with the same $k$, then $\chi=\chi'$.

## D37. `Formalism.L2.NT.eSerC`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\mathrm{teich}:\bar F_g\to\mathbb C$ a multiplicative monoid homomorphism, explicit; $\zeta:\mathbb N\to\bar F_g$ explicit; $r:\mathbb N$ explicit; $f$ a polynomial over $\mathbb Z/g\mathbb Z$, explicit.

Definition: `eSerC teich ζ r f` is the finite sum

$$
\sum_{\substack{\chi:GL_r(\mathbb Z/g\mathbb Z)\to\mathbb C\\
\operatorname{IsIrrChar}(\chi)\ \wedge\
\operatorname{InSeries}(\mathrm{teich},\zeta,\chi,f)}}
\operatorname{eOf}(\chi)
$$

in the complex monoid algebra on $GL_r(\mathbb Z/g\mathbb Z)$.

## D38. `Formalism.L2.NT.InSeries.label`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\mathrm{teich},\zeta,r,\chi,f$ implicit as in D35; $h_\zeta:\operatorname{IsGenSys}(\zeta)$ explicit; $h:\operatorname{InSeries}(\mathrm{teich},\zeta,\chi,f)$ explicit.

Statement: If $\zeta$ is a generator system and $\operatorname{InSeries}(\mathrm{teich},\zeta,\chi,f)$, then

$$
f\text{ is monic},\qquad
\deg(f)=r,\qquad
f(0)\ne0.
$$

Proof: Decompose $h$ into $m,c,\chi_s,k_s$ and the listed conditions. Replace $f$ by the product of the polynomials $\operatorname{labCusp}(\zeta,c(i),k_s(i))$. Each $\zeta(c(i))^{k_s(i)}$ is integral over $\mathbb Z/g\mathbb Z$, so each minimal polynomial is monic; hence the product is monic. The degree of the product is the sum of the degrees of the factors, each of which is $c(i)$, and their sum is $r$. For the constant coefficient, use that the constant coefficient of a product is the product of the constant coefficients. Each factor has nonzero constant coefficient because its root is nonzero: if it were zero, its order would be zero, contradicting the positive order $g^{c(i)}-1$ supplied by `IsGenSys`.

## D39. `Formalism.L2.NT.offs_add_le`

Parameters: $m:\mathbb N$ implicit; $c:\{0,\dots,m-1\}\to\mathbb N$ explicit; $i,j:\{0,\dots,m-1\}$ implicit; $h:j<i$ explicit.

Statement: If $j<i$, then

$$
\operatorname{offs}(c,j)+c(j)\le \operatorname{offs}(c,i).
$$

Proof: Expand both sides using the definition of `offs`. For each index $k$, compare the contribution to $\operatorname{offs}(c,j)+c(j)$ with the contribution to $\operatorname{offs}(c,i)$. The cases $k<j$, $k=j$, and the remaining cases are checked separately; pointwise the left contribution is at most the right contribution. Summing these inequalities gives the result.

## D40. `Formalism.L2.NT.offs_add_le_sum`

Parameters: $m:\mathbb N$ implicit; $c:\{0,\dots,m-1\}\to\mathbb N$ explicit; $i:\{0,\dots,m-1\}$ explicit.

Statement:

$$
\operatorname{offs}(c,i)+c(i)\le \sum_{k\in\{0,\dots,m-1\}}c(k).
$$

Proof: As in D39, expand $\operatorname{offs}(c,i)$ and add $c(i)$ as the term at $k=i$. For each $k$, the contribution to the left side is either $c(k)$ when $k<i$ or $k=i$, and $0$ otherwise; in all cases it is at most $c(k)$. Summing the pointwise inequalities gives the result.

## D41. `Formalism.L2.NT.TameCoupled`

Parameters: $E,\Omega$ are types in `Type` with field structures and an $E$-algebra structure on $\Omega$; $A$ is a valuation subring of $\Omega$, explicit; $p:\mathbb N$ implicit with $p$ prime; $\kappa$ is an equivalence from the residue field of $A$ to $\bar F_p$, explicit; $\sigma:\Omega\simeq_E\Omega$ is an $E$-algebra automorphism, explicit; $\zeta:\mathbb N\to\bar F_p$ explicit.

Definition: `TameCoupled A κ σ ζ` means that for every positive $d:\mathbb N$ and every $y:\Omega$, if

$$
y^{p^d-1}=p,
$$

then

$$
\operatorname{redThrough}(A,\kappa,\sigma(y)/y)=\zeta(d).
$$

## D42. `Formalism.L2.NT.tameQuot_pow`

Parameters: $E,\Omega$ are types in `Type` with field structures and an $E$-algebra structure on $\Omega$; $\sigma:\Omega\simeq_E\Omega$ explicit; $y:\Omega$ implicit; $m,p:\mathbb N$ implicit; $h_p:p\ne0$ in $\Omega$, explicit; $h_y:y^m=p$ explicit.

Statement:

$$
\left(\frac{\sigma(y)}{y}\right)^m=1.
$$

Proof: Compute

$$
\left(\frac{\sigma(y)}{y}\right)^m
=
\frac{\sigma(y)^m}{y^m}
=
\frac{\sigma(y^m)}{y^m}
=
\frac{p}{p}
=1.
$$

The equality $\sigma(p)=p$ holds because $\sigma$ is an $E$-algebra automorphism, and $p\ne0$ is used for the final division.

## D43. `Formalism.L2.NT.tameQuot_mem`

Parameters: $E,\Omega$ are types in `Type` with field structures and an $E$-algebra structure on $\Omega$; $A$ is a valuation subring of $\Omega$, explicit; $\sigma:\Omega\simeq_E\Omega$ explicit; $y:\Omega$ implicit; $m,p:\mathbb N$ implicit; $h_m:0<m$ explicit; $h_p:p\ne0$ in $\Omega$, explicit; $h_y:y^m=p$ explicit.

Statement:

$$
\frac{\sigma(y)}{y}\in A.
$$

Proof: By D42, $(\sigma(y)/y)^m=1$. Since $m>0$, D14 with the valuation subring $A$ gives $\sigma(y)/y\in A$.

## D44. `Formalism.L2.NT.toZModAlgEquiv`

Parameters: $g:\mathbb N$ implicit with $g$ prime; $\varphi:\bar F_g\simeq \bar F_g$ a ring equivalence, explicit.

Definition: `toZModAlgEquiv φ` is the $\mathbb Z/g\mathbb Z$-algebra equivalence

$$
\bar F_g\simeq_{\mathbb Z/g\mathbb Z}\bar F_g
$$

whose underlying ring equivalence is $\varphi$. The commutation with the structure map from $\mathbb Z/g\mathbb Z$ is proved using uniqueness of ring homomorphisms from $\mathbb Z/g\mathbb Z$ into a ring of characteristic $g$: the two composites with the algebra map are equal, so evaluating at each $r:\mathbb Z/g\mathbb Z$ gives the required commutation.
