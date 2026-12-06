---
{
  "module": "OAI/Yamabe/Surgery/BlockQuotientTopology.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockQuotientTopology.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockQuotientTopology.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gluing with closed domain

We construct a manifold as a quotient of a *closed* subset K of a manifold by
identifications along finitely many closed faces. The local criterion that the topology
and smooth structure are as expected is the existence of a "star" at each
point: i.e., on an abstract common parameter space, a finite family of petals
covering a full neighborhood after restricting each to K. Identification maps
are required as ambient germs along entire faces; they match petal germs.

Although only K is quotiented, we need the quotient map itself defined on the
whole ambient space and étale at points of K, intertwining identification germs. Such an
extension exists; we derive its properties, then construct it.


### `Star`

 Local certificate for the quotient. 

### `Full`

 Existence of local certificates everywhere. 

### `QuotientConditions`

 Desired quotient extension property: the fiber over a petal projection
consists precisely of all petals in K at that same parameter. 

### `transfer`

 Transfer of predicates along all petals, by checking the gluing generators only.
In particular applies to the predicate that y is reached from x by a word in the
generators, with steps allowed in given open neighborhoods of the faces. 

### `step`

 Each generator is a local deck transformation for q around its entire face. 

### `transfer`

 Transfer of predicates (e.g. "pushforwards of the candidate tensor at x and y are
equal") from pairs glued by a single face identification to all pairs on K projecting
to the same point. If we check on entire neighborhoods of each face, we obtain the
result on entire neighborhoods (in the x-variable) too. 

### `chart`

 A star gives a local parametrization of the quotient, i.e., a local homeomorphism. 

 ### Stars with at most two petals 


## Extending the quotient map

At a general ambient point outside K, try following the gluing generators
to land inside K, using a uniform tolerance r for how close to each face we
must be to use the corresponding generator. The set of possible outcomes
in the quotient increases in r. Thus, if for some r there is exactly one
outcome, our answer is canonical.

This criterion holds locally around K: fix a star. The tolerance can be
chosen so small that every move sends petals to petals (without changing
the parameter). Now given the tolerance, sufficiently close to the center
every petal can reach every other petal. Hence there is exactly one outcome:
the one prescribed by any petal lying in K.


### `Move`

 Thickened version of Edge. 

### `Match`

 At some tolerance, the reachable set in K is exactly one fiber. 

### `Star.reach_local`

 Local description of the reachable relation. 

### `Full.exists_good`

 There exists an extension of the quotient map with the local behavior
prescribed by every star. 
