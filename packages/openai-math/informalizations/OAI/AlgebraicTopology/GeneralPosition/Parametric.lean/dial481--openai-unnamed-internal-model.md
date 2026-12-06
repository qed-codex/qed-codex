---
{
  "module": "OAI/AlgebraicTopology/GeneralPosition/Parametric.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/GeneralPosition/Parametric.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/GeneralPosition/Parametric.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Parametric transversality, sparse dimension range

Fixed and countable-family exceptional sets removed simultaneously a.e. in any
finite-dimensional perturbation parameter space. Tailored to pair, triple and rank
conditions when generic intersections have dimension zero or less.

The passage from a submersion to a slice uses a local inverse chart.
The case of *equal* dimension (2+2 intersection in dim4) uses Sard
`addHaar_image_eq_zero_of_det_fderivWithin_eq_zero`. Since the critical parameter
locus lives on the same dimension chart now, shrinking around one base point does not
produce null images. Need det-zero at every bad parameter.


### `image_critical_null_eq`

 Sard's lemma, domain equal dimension but different model. 

### `full_slice`

 Algebra behind parametric transversality: full rank in ambient and
parameter directions within the level set forces full rank along the slice. 

### `local_measure`

 Local chart proof. Use a single critical set for multiple coincident sheets.
`hø`: on neighbouring bad points, `g` is the same witness AND those points are
nontransverse for `g`.

Typical `g(a,b,theta)=sheet(theta,a)-sheet(theta,b)`. For obstruction dimension
strict (e.g. triples here), slice rank is automatically insufficient.


### `measure_projection_nonregular_local`

 Parametric transversality of projected subsets given ONE local witness at a time.
Useful stereographic, neighborhood-overlap and stratum-specific witnesses.
 Doesn't require countably many witnesses—second countable space automatically covers.
 For obstructions requiring a single criterion per point, `measure_projection_nonregular`
 exposes common API. 

### `ae_slices_regular`

 Special case of the parametric transversality theorem where generic intersections
have nonpositive dimension. Handles fixed locus exception: output is only regular at
hits **inside the requested set**, no differentiability outside whatsoever. 
