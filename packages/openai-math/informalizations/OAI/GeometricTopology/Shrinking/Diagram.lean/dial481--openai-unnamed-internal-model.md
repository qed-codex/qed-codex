---
{
  "module": "OAI/GeometricTopology/Shrinking/Diagram.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/Diagram.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/Diagram.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A relative shrinking program: set up the ball-to-ball theorem

Another component of the disk embedding proof. This part is a formalization of one of the
key arguments in Freedman's blind-fold shrinking (cf. L. Siebenmann's account, section 5;
we'll use a version for **null** decompositions of **compact balls**, rel a specified closed
subset missing all singular values).

Can't, for example, assume a priori the inverse image of a small disk containing a bad point
is a disk, even when that would enable removing the biggest element in one approximation. In
this argument we'll make the vertical lines of a closed **relation** short. That will involve
exact replication of *a whole decomposition*, not trying to classify its elements. The invariant
(afterwards also apply in the horizontal direction) is based on working over a common coordinator
ball. One simplification is that we can maintain level equality over the *whole* coordinator
ball (also over the prepared region).


### `largeFibers`

 Metric detections of size. `ε` will always be positive. 

### `QuotientWithNullFibers`

 One of the two functions from the balls to the coordinator ball. 

### `graph_closed`

 Closedness (seam singleton requirement, not continuity of a hypothetical inverse). 
