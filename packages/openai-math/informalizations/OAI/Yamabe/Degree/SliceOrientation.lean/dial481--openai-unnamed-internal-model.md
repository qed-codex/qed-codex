---
{
  "module": "OAI/Yamabe/Degree/SliceOrientation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SliceOrientation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SliceOrientation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Sliced: IFT chart criterion for a local presentation by sliced zeros

Auxiliary lemma for regular gauge moduli spaces: `M` embeds into `Q`; around `m`,
present it as the image of the zeros of a submersion `F : Z → T` near `z` under
an open quotient map `q : Z → Q`. Then invariant smooth observations on `Z`
with derivative detecting tangent directions (iso on `ker F'`) define charts,
with transition derivative computed in that fixed slice/presentation.

Only `C¹` is used. The coordinate target `E` will be finite-dimensional.



## Frame: Framing an oriented kernel

On a regular slice, we orient the kernel of a surjective Fredholm operator `D`.
A positive chart will be characterized by a linear map `R` on the ambient space
(derivative of an invariant observable) satisfying `Frames D d R o`: it induces
an isomorphism on the kernel carrying its orientation to `o`.


### `FramesAug.extend`

 Enlarging a parameter augmentation: if the new columns restrict to the old ones
and the new readout appends projection onto the new parameters, the new readout
frames with product orientation. 


## Presentation: Slice presentation and existence of positive charts

Definition of the observation criterion at a representative.
Sliced zeros present the moduli space in the sense of `Sliced`.
Positive observations exist by projecting to the kernel in the slice.


### `col`

 Parameter column for the augmented linearization. 

### `matrix`

 Gauge-sliced total linearization: append parameter columns to gauge-augmented
vertical linearization. The gauge row is chosen continuously at free zeros. 

### `OrientsChart`

 Criterion on a gauge-invariant observable `k` at representative `p, x`:
it is C¹ there, with derivative a positive readout on the kernel of the matrix.
Defined independently of the topology/model for the set of solutions. 

### `Over`

 A representative over the moduli space. 

### `exists_reads`

 To construct a chart, use an observable valued in the matrix kernel itself,
oriented using the determinant orientation of the matrix. Take a continuous linear
projection onto this finite-dimensional subspace, composed with gauge projection
to the slice; on the kernel its derivative is the identity. 


## Oriented charts on the solution space

The framing criterion `OrientsChart` from `Presentation` defines positive charts.
To compare two, we first show the criterion independent of representative,
then apply slice comparison. Persistence and compatibility with parameter
extension follow from the corresponding linear `FramesAug` facts.


### `OrientsChart.extend`

 Extend the observable under parameter enlargement by appending projection to
the new parameters. The vertical linearization and orientation are unchanged;
`FramesAug.extend` applies by simple derivative calculations. 

### `_root_.OAI.Yamabe.Degree.OrientedFamily.atlas`

 The oriented atlas of the regular moduli space. 
