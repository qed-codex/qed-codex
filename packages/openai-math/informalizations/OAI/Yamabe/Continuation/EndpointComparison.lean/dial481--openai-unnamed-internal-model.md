---
{
  "module": "OAI/Yamabe/Continuation/EndpointComparison.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/EndpointComparison.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/EndpointComparison.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Endpoint bridge

Near the compact initial slice, where every solution is on the top layer
and regular in the parameterized sense, choose a regular value of the
parameter projection (Sard). The pullback of its point cocycle is exact
with compact support on the total space: compare with a point outside the
image. On the regular locus of the top layer, the trace of that cocycle
equals the signed count at that value, since the parameter projection
gives charts there and its sign is calibrated by the vertical orientation
of the Fredholm problem. Thus, given a vanishing theorem for such traces,
we get zero absolute degree on the initial slice.


### `nearby`

 Neighborhoods of a clean slice. 

### `TraceVanish`

 Trace vanishes on restrictions of compactly supported coboundaries supported in M.
The compactly supported primitive may spill out of M, so this does not follow
just from the usual properties of the trace. 

### `trace_zero`

 The pullback of the point class is a coboundary on the total space, so on
restricting to M, trace vanishes. 

 The open set M embeds into P × a.Q and describes a regular moduli space.
Apart from mapping properly to P, we don't need to know the structure of
the complement Z \ M. 

### `K`

 Configurations over the given parameter whose orbit belongs to M. 

### `count_eq_zero_of_trace_vanish`

 If we have stabilized enough that the initial slice lies in the regular locus,
and trace vanishes there on coboundaries from the total space, the initial count vanishes. 
