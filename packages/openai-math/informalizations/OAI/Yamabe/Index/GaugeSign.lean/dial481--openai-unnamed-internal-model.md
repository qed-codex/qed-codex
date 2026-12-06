---
{
  "module": "OAI/Yamabe/Index/GaugeSign.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/GaugeSign.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/GaugeSign.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Orientation characters of the gauge group

Symbol symmetries act on gauge generators, variations and equation values. The
three actions intertwine the gauge equations modulo compact operators. This
identifies the orientation sign of a gauge with a character of the group of
invertible symbol symmetries.



## Character on symbol automorphisms

Consider a Fredholm gauge pair `P` and an action on the underlying spaces by
automorphisms commuting with the arrows **modulo compact operators**.

Each automorphism induces an exact isomorphism on the pair, if we allow the
destination arrows to be changed by compact operators. Meanwhile, orientation
is canonically transported by such changes. Thus we obtain a sign character
of the group.

The lemma `exists_character` identifies the character's value via any forward
isomorphism between pairs in the compact-perturbation class.


### `Preserves`

 The maps form an automorphism of `P` modulo compact operators. 

### `same_sign`

 All isomorphisms near `P` with the same coordinate maps have the same sign. 

### `exists_character`

 The sign character of symbol automorphisms. 


## Gauge orientation via a larger sign character

Map a gauge transformation into an abstract group of symbol automorphisms.
If all sign characters of this group are trivial on the gauge transformation,
then it acts positively on orientations in the sense of `Degree.PreservesOrientation`.


### `positive_of_symbol`

 Gauge positivity by symbol character. 


## Sobolev action by symbol automorphisms

A group acting on a bundle by smooth automorphisms has a representation
by equivalences of Sobolev spaces. For a pair of bundles with a first-order
operator between them, if these actions respect the symbol, we get
commuting squares modulo compact operators.


### `Realizes`

 Relation between pointwise and Sobolev automorphisms. 

### `Realizes.eq_cle`

 Uniqueness from pointwise action. 

### `exists_rep`

 A representation in smooth bundle automorphisms induces one on any of our
Sobolev spaces of sections of that bundle. 

### `Realizes.modK`

 Commutation modulo compacts. 

 ## Application to the symbol automorphisms 

 ### Symbol commutation 

 ### Preservation modulo compact operators 

 ### For a gauge transformation, we recover the action 

### `preservesOrientation_of_sectionAction_char`

 Gauge sign via characters. 
