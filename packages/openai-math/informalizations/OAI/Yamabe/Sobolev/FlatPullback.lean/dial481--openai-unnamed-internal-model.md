---
{
  "module": "OAI/Yamabe/Sobolev/FlatPullback.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/FlatPullback.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/FlatPullback.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local pullback at fixed submersions

For integer order m above critical, composition with a local C^m
submersion lifts to a continuous linear map on the torus Sobolev models
(`Modes.exists_pull`).

First pull back at order zero, with cutoff supported where there is a
measure distortion bound. Then inductively construct a pullback at the
next order by specifying the would-be derivative (inducting also on
related cutoffs). It suffices to verify this recursion on smooth inputs,
where we have classical derivatives. Finally pass from smooth modes to
all modes by summation.


 Elementary periodic calculus in the coordinates of the covering. 

 Compatibility of modes with continuous representatives. 

 The induction step. 

### `HasLift`

 Existence of a lift valid on smooth functions. We parameterize by
the same integer order twice, as a smoothness and a Sobolev order. 

### `lift_succ`

 Build the lift at level s+1.
The operators L, D_i, R_{ik} implement the order-s pullback with
cutoffs respectively χ, ∂_i χ, χ ∂_i F_k. Thus the order-s vector M_i a
represents the i-th derivative of L a for smooth inputs. The graph
criterion then gives the desired map into order s+1 directly. 

 Base case and induction. 

 Passing to all modes and local germs. 

### `Modes.exists_pull`

 Local pullback on integer-order Sobolev spaces, above both critical
indices. The only nondegeneracy required is surjectivity of the derivative
at the point. 
