---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharIffCoord.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes two facts about complex characters of groups. The first identifies two natural formulations of “being a character”: being the character of an abstract finite-dimensional complex representation, and being the trace of a finite-dimensional coordinate representation on $\mathbb{C}^n$. The second shows that the standard induced-character formula sends characters of a subgroup of a finite group to characters of the whole group. The central idea is that choosing a basis identifies any finite-dimensional complex representation with a coordinate representation without changing traces, and this equivalence lets one transfer the usual induction construction for coordinate characters back to abstract finite-dimensional representations.

**Lemma (coordinate transport).** Let $G$ be a group and let $V$ be a finite-dimensional complex representation of $G$. If $e:V\to \mathbb{C}^n$ is a complex-linear isomorphism, then transporting the action of $G$ across $e$ gives a representation on $\mathbb{C}^n$ with the same character as $V$. Indeed, for each $g\in G$, the transported operator is $e\,T_g\,e^{-1}$, where $T_g$ is the operator on $V$, and conjugate operators have equal trace. Conversely, every representation on $\mathbb{C}^n$ is already a finite-dimensional complex representation. This lemma uses only the complex vector-space structure and finite dimension.

**Theorem 1 (equivalence of character notions).** Let $G$ be a group and let $\chi:G\to\mathbb{C}$ be a function. Then $\chi$ is the character of a finite-dimensional complex representation of $G$ if and only if there exist a natural number $n$ and a representation $\rho:G\to \mathrm{GL}_n(\mathbb{C})$ such that $\chi(g)=\operatorname{tr}\rho(g)$ for every $g\in G$. The scalar-extension map $\mathbb{C}\to\mathbb{C}$ appearing in the coordinate formulation is the identity.

*Proof.* If $\chi$ comes from a finite-dimensional complex representation $V$, choose a complex basis of $V$, equivalently a complex-linear isomorphism $e:V\to \mathbb{C}^n$ with $n=\dim_{\mathbb{C}}V$. Transporting the action across $e$ gives a coordinate representation $\rho$ on $\mathbb{C}^n$, and the preceding lemma shows that $\operatorname{tr}\rho(g)=\operatorname{tr}(g\mid V)=\chi(g)$ for all $g$. Conversely, if a coordinate representation $\rho$ on $\mathbb{C}^n$ is given, regard $\mathbb{C}^n$ as a finite-dimensional complex vector space and bundle $\rho$ as a finite-dimensional representation. Its character is exactly $g\mapsto\operatorname{tr}\rho(g)$. The group structure is used to have a representation, the complex field supplies the vector-space structure, and finite dimension is used to obtain the integer $n$ and the basis identification.

**Theorem 2 (induced characters).** Let $G$ be a finite group, let $H\le G$ be a subgroup, and let $\varphi:H\to\mathbb{C}$ be a complex character of $H$. Define a function $\psi:G\to\mathbb{C}$ by
$$ \psi(x) = \frac{1}{|H|}\sum_{y\in G} \begin{cases} \varphi(y^{-1}xy), & y^{-1}xy\in H,\\ 0, & y^{-1}xy\notin H. \end{cases} $$
Then $\psi$ is a complex character of $G$. Equivalently, $\psi$ is the character of some finite-dimensional complex representation of $G$. The subgroup $H$ need not be normal; the condition $y^{-1}xy\in H$ selects exactly those conjugates of $x$ that lie in $H$.

*Proof.* By Theorem 1, the character $\varphi$ of $H$ may be regarded as a coordinate character on $H$. The proof then applies the standard induction theorem for the coordinate character predicate over $\mathbb{C}$, taking the finite group $G$, the subgroup $H$, and the character $\varphi$ as input; this produces the induced coordinate character on $G$. The finiteness of $G$ is used to make the sum over all $y\in G$ finite and to make the subgroup $H$ finite. The displayed average is identified with that induced function by expanding the definition and using that the finite sum over $G$ is the same as the finite sum in the induced construction. Since $H$ is a subgroup, it contains the identity, so $|H|\neq 0$ and the scalar $|H|^{-1}$ is legitimate. Finally, Theorem 1 is applied in the reverse direction to convert the resulting coordinate character back into the character of a finite-dimensional complex representation of $G$. The assumption that $\varphi$ is a character is used exactly to invoke the induction step.
