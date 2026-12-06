---
{
  "module": "OAI/Yamabe/Manifolds/PartitionOfUnity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/PartitionOfUnity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/PartitionOfUnity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# HasSmoothBumps spaces and smooth partitions of unity

A space is `HasSmoothBumps n` if it admits arbitrarily small point cutoffs.
Here we prove basic consequences in a Lindelöf space:
* `partitionOfUnity`: partition of unity subordinate to a cover
* `cutoff`: cutoff equal to one near a specified closed set

As usual the Lindelöf assumption can be weakened, e.g. disjoint union of
Lindelöf spaces, but we won't need this.


### `partitionOfUnity`

 Smooth partition of unity subordinate to a given cover. 
