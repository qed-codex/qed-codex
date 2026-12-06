---
{
  "module": "OAI/Yamabe/Sobolev/MixedCore.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedCore.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedCore.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Mixed fields: finite vector targets

We reason pointwise with `Fits` and in single coordinates with `Profile`.
Change of spatial coordinates is not needed for these results.

Key operations:

* Use linear operators on Fourier profiles to lower the Sobolev order or
  form products.
* Use local superposition to compose in the output variable with a smooth
  family of smooth maps.
* Lift the spatial coordinate function itself to a constant torus profile,
  and deduce the introduction rule for jointly smooth functions.
* Exhibit a good chart at each point of a domain. With this,
  deduce ordinary regularity from `LocalProfiles`.


 ### Formulation with torus profiles 

 ### Elementary operations 

 ### Local superposition 

### `Profile.post`

 Compose with a smooth map, in a single coordinate chart.

`superpose_local` gives a C^k operation on profiles with the right pointwise formula
when both inputs are near the center and in the smoothness set.


### `profile_self`

 In its own coordinates, a coordinate map has a constant profile:
extend a local inverse of the periodization smoothly to the whole torus. 

 ### Obtaining good charts and deducing regularity 

### `good_coord`

 Canonical good chart after choice of basis in the tangent model. 
