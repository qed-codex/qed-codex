---
{
  "module": "OAI/Yamabe/Continuation/SmoothObservations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/SmoothObservations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/SmoothObservations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Comparing smooth sections and transports

A section assigns a vector to each point and transport assigns a fiber map to
each pair of points in a chart. A match of distance zero yields a smooth bundle
isomorphism preserving the vectors and the transports.


### `TransportData`

 Setup data: ground, representation, projected group to keep fixed. 

### `SmoothTransport`

 Smooth transport data on bundle P. 

### `Intertwines`

 Intertwines intertwinement on interiors. 

### `exact_of_zero`

 Smooth gauge recovery from cost zero. 

### `Agree`

 The transport data agree for testing within K. 

### `ContinuousTransportAt`

 Continuous family of transport data at parameter i, near K. 

### `tendsto_matchingDistance`

 If a family limits (after matching) away from finite D then costs converge. 
