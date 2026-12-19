---
module: "src/Formalism/LocalRingCardinality/Params.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development sets up arithmetic parameter data for a rank-and-signature formalism. The main proved result is the monotonicity of HC parameters: for every rank datum and every HC parameter, the defining order inequalities imply the reversed inequalities among the negative \(e\)- and \(b\)-values. The module also defines a collection of arithmetic propositions about rank, signature, parity, and integrality data; apart from the monotonicity proposition, these are recorded only as propositions and are not proved here.

<!-- lean: Formalism.BasicNotions.Ranks -->
<!-- lean: Formalism.BasicNotions.Ranks.n -->
**Definition (Rank datum and order parameter).** A rank datum \(R\) is an extension of an ambient frame; the only part of the frame used below is its order parameter, denoted \(n\). In addition, \(R\) carries natural numbers \(k,m,t\) satisfying: \(k\) and \(m\) are even, \(t\) is odd, \(2\le m\), \(m+3\le k\), \(k+m-1+5\le t\), \(3m<t\), \(m\le 2n\), \(2n\le k\), and \(m^2\le k+m(t+1)\).

<!-- lean: Formalism.BasicNotions.Ranks.f -->
**Definition (Rank \(f\)).** For a rank datum \(R\), \(f=2n\).

<!-- lean: Formalism.BasicNotions.Ranks.r -->
**Definition (Rank \(r\)).** For a rank datum \(R\), \(r=k+m-1\).

<!-- lean: Formalism.BasicNotions.Ranks.nV -->
**Definition (Rank \(n_V\)).** For a rank datum \(R\), \(n_V=r+t\).

<!-- lean: Formalism.BasicNotions.Ranks.N -->
**Definition (The sequence \(N\)).** For a natural number \(\ell\), \(N(\ell)=k+\ell(t+1)\).

<!-- lean: Formalism.BasicNotions.Ranks.rS -->
**Definition (Rank \(r_S\)).** For a rank datum \(R\), \(r_S=m/2-1\), where \(m/2\) is integer division; since \(m\) is even this is the usual half of \(m\).

<!-- lean: Formalism.BasicNotions.Ranks.rankY -->
**Definition (Rank \(Y\)).** For a natural number \(\ell\), \(Y(\ell)=r+\ell t\).

<!-- lean: Formalism.BasicNotions.Ranks.rankX' -->
**Definition (Rank \(X'\)).** For a rank datum \(R\), \(X'=r+m t\).

<!-- lean: Formalism.BasicNotions.Ranks.sigY0 -->
**Definition (Initial signature coordinate).** For a rank datum \(R\), \(\sigma_Y=(k+r_S,r_S+1)\).

<!-- lean: Formalism.BasicNotions.Ranks.sigW -->
**Definition (Signature coordinate \(W\)).** For a natural number \(\ell\), \(\sigma_W(\ell)=(k+\ell-1,m-\ell)\), with natural-number subtraction.

<!-- lean: Formalism.BasicNotions.HCParam -->
**Definition (HC parameter).** Let \(R\) be a rank datum. An HC parameter for \(R\) consists of rational numbers \(u_i\) for \(0\le i<k\), \(v_i\) for \(0\le i<k-1\), \(b_j\) for \(0\le j<m\), and \(e_j\) for \(0\le j<m\), satisfying the following conditions:
- for every \(0\le i<k-1\), \(v_i<u_i\) and \(u_{i+1}<v_i\);
- if \(k>0\) and \(m>0\), then \(-b_0<u_{k-1}\);
- for every \(0\le j<m\), \(\frac{t+3}{2}\le e_j-b_j\);
- for every \(0\le j<m\) with \(j+1<m\), \(\frac{t+3}{2}\le b_{j+1}-e_j\);
- each \(e_j\), \(v_i\), and \(b_j\) is an integer, and each \(u_i\) has the form \(z+\frac12\) for some integer \(z\).

<!-- lean: Formalism.BasicNotions.sExp -->
**Definition (First shifted exponent).** For a rank datum \(R\), rational number \(q\), and natural number \(\ell\), \(s(R,q,\ell)=q-\frac12 N(\ell-1)\), with the convention that \(\ell-1=0\) when \(\ell=0\).

<!-- lean: Formalism.BasicNotions.sExp' -->
**Definition (Second shifted exponent).** For a rank datum \(R\), rational number \(q\), and natural number \(\ell\), \(s'(R,q,\ell)=q-\frac12 N(\ell)\).

<!-- lean: Formalism.BasicNotions.wG -->
**Definition (Weight \(w\)).** For a rank datum \(R\), rational number \(q\), and natural number \(\ell\), \(w(R,q,\ell)=q-\frac{k}{2}-(2\ell-1)\frac{t+1}{2}\).

<!-- lean: Formalism.BasicNotions.RankBaseSpaceEq -->
**Definition (Rank base-space equality proposition).** The proposition asserts that for every rank datum \(R\), \(N(0)+1+2r_S=r\).

<!-- lean: Formalism.BasicNotions.SignatureBaseSpaceSum -->
**Definition (Signature base-space sum proposition).** The proposition asserts that for every rank datum \(R\), if \(\sigma_Y=(\sigma_{Y,1},\sigma_{Y,2})\), then \(\sigma_{Y,1}+\sigma_{Y,2}=r\).

<!-- lean: Formalism.BasicNotions.FactSigW -->
**Definition (Signature coordinate sum for \(W\)).** The proposition asserts that for every rank datum \(R\) and natural number \(j\) with \(1\le j\le m\), if \(\sigma_W(j)=(\sigma_{W,1}(j),\sigma_{W,2}(j))\), then \(\sigma_{W,1}(j)+\sigma_{W,2}(j)=r\).

<!-- lean: Formalism.BasicNotions.SignatureBaseMiddleEq -->
**Definition (Middle signature equality proposition).** The proposition asserts that for every rank datum \(R\), \(\sigma_Y=\sigma_W(m/2)\).

<!-- lean: Formalism.BasicNotions.FactWmDef -->
**Definition (Endpoint of \(W\) proposition).** The proposition asserts that for every rank datum \(R\), the second coordinate of \(\sigma_W(m)\) is \(0\) and its first coordinate is \(r\).

<!-- lean: Formalism.BasicNotions.FactXm -->
**Definition (Endpoint \(X'\) proposition).** The proposition asserts that for every rank datum \(R\), \(N(m)=X'+1\).

<!-- lean: Formalism.BasicNotions.FactYm -->
**Definition (Endpoint \(Y\) proposition).** The proposition asserts that for every rank datum \(R\), \(Y(m)=X'\).

<!-- lean: Formalism.BasicNotions.FactNStep -->
**Definition (Step relation for \(N\)).** The proposition asserts that for every rank datum \(R\) and natural number \(\ell\), \(N(\ell+1)=N(\ell)+(t+1)\).

<!-- lean: Formalism.BasicNotions.FactNEven -->
**Definition (Parity of \(N\)).** The proposition asserts that for every rank datum \(R\) and natural number \(\ell\), \(N(\ell)\) is even.

<!-- lean: Formalism.BasicNotions.FactROdd -->
**Definition (Parity of \(r\)).** The proposition asserts that for every rank datum \(R\), \(r\) is odd.

<!-- lean: Formalism.BasicNotions.FactSigmaCount -->
**Definition (Sigma count proposition).** The proposition asserts that for every rank datum \(R\), \((k-1)+m=r\).

<!-- lean: Formalism.BasicNotions.FactSShift -->
**Definition (Shift between the two exponents).** The proposition asserts that for every rank datum \(R\), rational number \(q\), and natural number \(\ell\ge1\), \(s(R,q,\ell)-s'(R,q,\ell)=\frac{t+1}{2}\).

<!-- lean: Formalism.BasicNotions.FactWG -->
**Definition (Relation between \(w\) and \(s\)).** The proposition asserts that for every rank datum \(R\), rational number \(q\), and natural number \(\ell\ge1\), \(w(R,q,\ell)=s(R,q,\ell)-\ell\frac{t+1}{2}\).

<!-- lean: Formalism.BasicNotions.FactSInt -->
**Definition (Integrality of shifted exponents).** The proposition asserts that for every rank datum \(R\), integer \(z\), and natural number \(\ell\ge1\), both \(s(R,z,\ell)\) and \(s'(R,z,\ell)\) are integers.

<!-- lean: Formalism.BasicNotions.FactNV -->
**Definition (Rank \(n_V\) identity).** The proposition asserts that for every rank datum \(R\), \(n_V-r=t\).

<!-- lean: Formalism.BasicNotions.FactHCMono -->
**Definition (Monotonicity of HC parameters proposition).** The proposition asserts that for every rank datum \(R\) and every HC parameter for \(R\), the following hold:
- for every \(0\le i<k-1\), \(v_i<u_i\) and \(u_{i+1}<v_i\);
- if \(k>0\) and \(m>0\), then \(-b_0<u_{k-1}\);
- for every \(0\le j<m\), \(-e_j<-b_j\);
- for every \(0\le j<m\) with \(j+1<m\), \(-b_{j+1}<-e_j\).

<!-- lean: Formalism.BasicNotions.factHCMono -->
**Theorem (Monotonicity of HC parameters).** The monotonicity proposition is true.

Proof. Let \(R\) be a rank datum and let \(u_i,v_i,b_j,e_j\) be an HC parameter for \(R\). The first two clauses of the monotonicity proposition are exactly the corresponding inequalities in the definition of an HC parameter. For the third clause, fix \(j\) with \(0\le j<m\). The gap condition gives \(\frac{t+3}{2}\le e_j-b_j\). Since \(t\) is a natural number, \(t\ge0\), so \(\frac{t+3}{2}>0\); hence \(e_j-b_j>0\), equivalently \(-e_j<-b_j\). For the fourth clause, fix \(j\) with \(0\le j<m\) and \(j+1<m\). The gap condition gives \(\frac{t+3}{2}\le b_{j+1}-e_j\). Again \(t\ge0\) makes the left-hand side positive, so \(b_{j+1}-e_j>0\), equivalently \(-b_{j+1}<-e_j\). This proves all clauses.
