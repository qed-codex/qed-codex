---
{
  "module": "OAI/GeometricTopology/TorusSubdivision/Refinement.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/TorusSubdivision/Refinement.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/TorusSubdivision/Refinement.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The attaching region, perforated bands and plug templates used in one refinement. 

### `AttachingRegion`

 Resource in the actor sphere; the hitch is a framed *attaching* region with thickness.
As in build-rooms from a finite kinky-stage tower. No need for classification of its topology. 

### `RadiusProfile`

 A vertical reading on the attaching region. For production from radial collars. 

### `RadiusProfile.disk`

 normalized radii around the attachment. 

### `PlugTemplate`

 One plug template for one component. May transport through any change of height (and an
open coordinate embedding). Assumes the orientation of the middle height, no need for a
continuous family. The closed plug already has profile in its case; we're asking for such a
template, e.g. from an ordinary capped disk in a thickened solid torus with this profile. Need not
have precisely the homotopy type of the entire complement or any condition on its paths, just this
one model shape. Heights through any of these tori: only finitely many in addition to the ones at
the hole volume itself. 

### `PerforatedBand`

 A single vertical wall: a copy of the chosen **dotted band** in this incumbent. Its
one-sided-collared skin sits in the available space. Carries incubators along its attaching zones
higher up. 

### `Refinable`

 The finite obligation: no shape recognition assumptions on skyscrapers. 
