---
{
  "module": "OAI/Yamabe/Fredholm/IsolatedSolutions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/IsolatedSolutions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/IsolatedSolutions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth interface for the degree on closed manifolds

* `IsOpenGaugeCondition`: restrict to an open subgroup of the gauge group.
* `IsolatedLocus q B S W`: a compact, open, free portion of smooth solutions modulo smooth
  gauges. `IsolatedFamily` for families.

No Sobolev spaces needed as input. For degree, see `OAI.Yamabe.Fredholm.MonopoleCount`.


### `GaugeCondition`

 A cut on the gauge group (e.g. vanishing of a winding). 

### `IsOpenGaugeCondition`

 A cut defines an open subgroup of continuous gauges. Continuity measured in frames;
the uniform bound is measured without changing frames (group of fibers is compact). 

### `SolutionSet`

 Smooth solution. 

### `Stable`

 Invariance under smooth cut gauges. Only the values of `W` on solutions matter. 

### `IsolatedFamily`

 An isolated solution set as data for degree in families. Assumptions on `X`, `B`, `q`, `S` separate.
The tests for compactness and isolation use ultrafilters on sequences; in applications
the parameter will be first countable. 

### `IsolatedLocus`

 An isolated solution set at a single equation. 

 ### Basic lemmas 

### `comp`

 Reparametrization. 

### `congr`

 Change the cut and the predicate on irrelevant inputs. 
