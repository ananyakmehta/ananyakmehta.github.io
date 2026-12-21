---
title: "Machine Learning Surrogates for Interface Transport in Two-Phase Flow"
slug: "gt-research"
affiliation: "Flow Physics & Computational Science / Jain Lab @ Georgia Tech"
priority: 2
dateStart: "2026-01"
dateEnd: "2026-09"
topicTags: ["fluids-aero", "simulation", "ml"]
cardSummary: "Compared neural network surrogates for moving the interface between two fluids, then tested one inside a C++ flow solver."
banner:
  - src: "../../assets/blocks/gt-research/fragmented-droplet-round1-fixed.png"
    alt: "Model predictions for a fragmented droplet beside the input and ground truth"
  - src: "../../assets/blocks/gt-research/model-comparison-round2.png"
    alt: "Predictions from four models for a deformed droplet beside the input and ground truth"
  - src: "../../assets/blocks/gt-research/model-comparison-round5.png"
    alt: "Predictions from several models for many droplet fragments beside the input and ground truth"
heroImage:
  src: "../../assets/blocks/gt-research/card-droplets.png"
  alt: "Rows of model predictions for a droplet as it deforms and breaks apart"
isOther: false
primaryDescription: |
  This research explores whether a neural network can learn the transport of the interface between two fluids, a step that a physics solver normally computes numerically. The test case is a circular droplet within a vortical flow, which deforms into a thin spiral and breaks into many small droplets. Training data was generated with a two-phase flow solver, several network architectures and physics-informed loss functions were compared on single-step prediction, and the best-performing model type was then coupled into the C++ solver to evaluate stability over repeated steps.

  Two-phase flows occur in sprays, breaking waves, fuel injection, and droplet impact, and are costly to simulate because the interface is thin, sharp, and continuously changing topology. A learned surrogate for the interface transport step is only useful if its output remains consistent with the solver's physical constraints: conserved fluid volume, and a volume fraction bounded between 0 and 1. Values outside that range were the dominant failure mechanism throughout this work. Because density is a function of the volume fraction, out-of-range predictions produced negative or non-physical densities, which corrupted the pressure solve and caused nearly every divergence observed in the coupled runs.

  I am very grateful to the Flow Physics and Computational Science Lab for their resources, support, and guidance.
note: "The solver is from the FPCS lab, and solver code is therefore not shared. Figures and numbers here are from my own experiments."
sections:
  - heading: "Solver + Dataset"
    layout: "banner"
    body: |
      The solver represents the two fluids with a volume fraction field φ₁ on a fixed Eulerian grid. In each cell, φ₁ is the fraction of the cell volume occupied by the first fluid, and the second fluid occupies φ₂ = 1 − φ₁. The mixture density is computed as ρ = ρ₁φ₁ + ρ₂φ₂, with a density ratio of 1000 to 1.2, so the momentum and pressure equations depend directly on φ₁. The interface is the thin band across which φ₁ transitions from 0 to 1 (a diffuse-interface, or phase-field, method). φ₁ is advected by the velocity field, and a sharpening term balanced against diffusion maintains the band at a fixed thickness ε with strength Γ. The terms are written in conservative form, so total volume is preserved by the transport equation.

      The benchmark is a drop in a vortex: a droplet of radius 0.15 centered at (0.5, 0.75) in a periodic unit square, advected by a single analytic vortex whose strength is modulated by cos(πt/4), which gradually reverses the flow. The velocity amplitude was varied between runs. At low amplitude the droplet bends; at higher amplitude it winds into a spiral whose tail pinches off; at the highest amplitude it fragments into dozens of droplets. This range was needed so that the data covers deformation, pinch-off, and breakup.

      The solver runs in two modes, referred to throughout this page by their input flags. With interface_test = 1, velocity is prescribed analytically and is independent of φ₁; all training data was generated this way. With interface_test = 0, velocity is solved from the incompressible Navier–Stokes equations with a pressure Poisson solve, so φ₁ and velocity are coupled through density. Two interface formulations are also available: the original sharpening formulation, and the accurate conservative diffuse-interface (ACDI) formulation, selected through a set of input parameters (ε, ε₀, ψ_ε, and a right-hand-side switch). Under the original formulation, φ₁ overshot its physical range by roughly ±0.25 over the run; under ACDI the range was [−0.0007, 1.0002]. A model trained on bounded data is therefore trained on fields that are close to, but not exactly, within [0, 1].
    nerdNumbers: |
      The solver is a 2D MPI C++ code that uses HYPRE for the pressure Poisson solve. The case runs on a 128×128 periodic grid with a time step of 0.000383166 and saves a snapshot every 10 steps. Interface capturing uses ε = 0.51 and Γ = 1 with the ACDI switch enabled. Each snapshot is a binary file of 31 fields, of which φ₁, u, and v are used here.

      The model input is three channels (φ₁, u, and v), with velocity divided by the maximum training velocity (4.9985), and the output is φ₁ one output step later. Base runs cover t = 0 to 0.5 (131 snapshots each); extended 5x runs, restarted from the end of the base runs, add 262 more.
    image:
      src: "../../assets/blocks/gt-research/filmstrip-5x.png"
      alt: "A droplet in a vortex at six times, stretching into a spiral and starting to break apart"
    nerdImages:
      - src: "../../assets/blocks/gt-research/initial-droplet-vortex.png"
        alt: "The starting droplet with arrows showing the vortex velocity field"
      - src: "../../assets/blocks/gt-research/filmstrip-10x.png"
        alt: "The same droplet at ten times the velocity, breaking into many fragments"
  - heading: "Comparing Architectures"
    layout: "banner"
    body: |
      Four architectures were compared, differing in how much spatial structure is retained. The fully connected network (FCN) flattens the 3×128×128 input into a vector of 49,152 values and maps it through two 2048-unit dense layers, so each output cell is an unconstrained function of every input cell, with no locality or translation structure. The convolutional autoencoder encodes the field through four strided stages (32 to 256 channels) into a 128-value linear bottleneck and decodes from that vector alone. The autoencoder with skip connections (AE-Skip) retains this bottleneck but concatenates the encoder feature map of each stage into the corresponding decoder stage, so full-resolution detail bypasses the compression. The U-Net follows the same encoder-decoder pattern with skip connections at every scale and a spatial 512×8×8 bottleneck that is never flattened.

      The two models with skip connections reproduced the droplets, including small fragments. The two without them produced faint, diffuse rings, indicating that they learned where fluid is statistically likely to be and not where it is. For the FCN, flattening discards the spatial structure that defines an advection problem, and most of its 138 million parameters sit in dense layers that must learn the same local relationship separately at every location. In one round, its output never exceeded 0.30, a near-uniform blur whose total happened to be close to the correct volume, so its volume error in that round (1.95%) is misleading; in the others it was 33.3% and 33.6%. For the autoencoder, a 128-value code cannot encode the positions and sizes of dozens of fragments, and the decoder reconstructs a smoothed estimate from it. Its validation loss began to rise after about 10 epochs in an early round (final value 0.155), consistent with the network fitting the training set without generalizing. Corrected evaluation on an unseen, faster flow gave it a negative R² (−0.043) and a 31.8% volume error, and its test volume error remained between 12% and 18% in later rounds. Resolution of the interface is carried by the high-frequency content of φ₁, and without skip connections that content must pass through the bottleneck.

      Out-of-range output was also architecture-dependent. All four models produced values outside [0, 1] on at least some frames, and none of the skip models produced a frame entirely inside the range. AE-Skip stayed within [−0.1, 1.1] on every test frame, while the U-Net reached a minimum of −0.172 and exceeded that band on up to 35 of 57 frames in some rounds. The remaining error in the best models is concentrated at the interface, where φ₁ changes fastest.
    nerdNumbers: |
      All models were written in PyTorch and trained on CPU with Adam (learning rate 0.001, batch size 16), keeping the checkpoint with the lowest validation MSE. The fully connected network and U-Net trained for 20 epochs and the two autoencoders for 100, so this is not a perfectly controlled comparison. AE-Skip has four encoder stages (32 to 256 channels), a 128-value linear bottleneck, and a skip connection at every decoder stage.

      On 57 held-out test frames, AE-Skip reached an MSE of 0.00018 (R² 0.995, 1.0% volume error) with 5.9 million parameters, and the U-Net 0.00041 (R² 0.990, 0.5%) with 7.8 million. The autoencoder (5.3 million) and the fully connected network (138 million) both had an MSE near 0.037 and an R² near 0.1.

      Training used 467 input-output pairs, with 117 for validation. The 5x runs were split into repeating blocks of 70 training, 40 validation, and 20 test snapshots, with pairs that cross a block boundary dropped. Test frames therefore come from the same flow as the training frames, at times the model did not train on, so these numbers measure interpolation within one case rather than generalization to new flows.
    image:
      src: "../../assets/blocks/gt-research/four-models-round5.png"
      alt: "Four models' predictions on a heavily fragmented test frame beside the input and ground truth"
    nerdImages:
      - src: "../../assets/blocks/gt-research/chart-r2-by-model.png"
        alt: "Test R² for each architecture across three training rounds"
      - src: "../../assets/blocks/gt-research/aeskip-prediction.png"
        alt: "AE-Skip prediction, solver result, and their difference on a held-out frame"
  - heading: "Physics-Informed Losses + FNO"
    body: |
      Training on pixel-wise MSE alone places no constraint on conserved quantities or on the range of φ₁. A weighted penalty was added, L = MSE + λ·L_phys, with λ set to 0 for the first 25% of epochs, increased linearly to 0.1 by 50%, and kept constant thereafter, so that the interface is localized before the constraint is applied. Three penalties were evaluated individually. The volume loss is the squared relative difference between the summed prediction and the summed input. The area loss is the squared relative difference in total interface length, computed as the sum of |∇φ₁| from central differences. The boundedness loss is a squared hinge on predicted values below 0 or above 1. Interface length is not conserved by the exact flow, since the droplet stretches, so the area loss is an approximation that is reasonable only because the step is short.

      None of the penalties produced a bounded output. Averaged over 57 test frames, the share of cells with φ₁ < 0 for AE-Skip was 30.4% under the volume loss, 7.2% under the area loss, and 31.4% under the boundedness loss, while the U-Net remained between 47% and 53% under all three. No frame from any skip model was entirely inside [0, 1] in any round. A soft penalty lowers the size and frequency of violations but cannot forbid them; a bounded output activation or a projection step would enforce the range directly. The reduction under the area loss is specific to AE-Skip, and the same round also changed the velocity normalization (from 9.997 to 4.9985, with the fastest case excluded), so the loss cannot be isolated as the sole cause. One possible explanation is that penalizing gradient magnitude suppresses low-amplitude ripple in the empty background, which was not tested.

      The Fourier Neural Operator (FNO) learns a mapping between function spaces. Each layer applies a Fourier transform to the field, multiplies a truncated set of the lowest-frequency modes by learned complex weights, applies the inverse transform, and adds a pointwise linear path and a nonlinearity. A single layer therefore has a global receptive field, and the learned operator is independent of grid resolution, which suits PDE solution maps where the output at a point depends on the field everywhere, as in advection and diffusion. The limitation for this problem is truncation: a sharp interface contains high spatial frequencies, so a small mode count smooths it. With 16 modes, FNO outputs showed blurred boundaries and a repeating grid-like artifact, with φ₁ ranging from −0.110 to 1.085 over the test set. At 32 modes, test MSE decreased by a factor of nearly nine, from 0.00858 to 0.00099, still about five times that of AE-Skip (0.00018), and the output range was −0.038 to 1.126, a larger overshoot above 1 than AE-Skip (1.071).
    nerdNumbers: |
      The penalty weight λ reached 0.1. In an early round, adding the volume loss to the U-Net decreased its validation volume error from 9.31% to 1.36% while MSE increased from 0.0023 to 0.0036. On the same setup AE-Skip's volume error increased from 0.79% to 2.87%. In the final three rounds, AE-Skip's test MSE was 0.00015 (volume loss), 0.00018 (area loss), and 0.00015 (boundedness loss), and every AE-Skip frame stayed within [−0.1, 1.1].

      The FNO used the neuraloperator library, with 4 layers, 32 hidden channels, and 50 epochs. Going from 16 to 32 modes took R² from 0.781 to 0.975 and volume error from 4.82% to 2.10%. The 32-mode run's best epoch was its last, so it may not have converged.
    image:
      src: "../../assets/blocks/gt-research/aeskip-losses-compared.png"
      alt: "AE-Skip predictions under the volume, area, and boundedness losses beside the ground truth"
    nerdImages:
      - src: "../../assets/blocks/gt-research/fno-32-modes.png"
        alt: "FNO with 32 modes beside U-Net and AE-Skip on the same frame"
      - src: "../../assets/blocks/gt-research/chart-val-loss.png"
        alt: "Validation loss for each model on a log scale"
  - heading: "Solver Coupling + Stability Analysis"
    layout: "banner"
    body: |
      The AE-Skip model was exported to TorchScript and loaded in C++ through LibTorch, in a standalone translation unit (ml_phi1_transport.cpp/.h) added to the solver's build. On each call, the wrapper assembles a 1×3×128×128 tensor from φ₁ and the two velocity components at the start of the transport interval, normalizes velocity by the training scale, runs the forward pass without gradient tracking, and writes the result to φ₁ and φ₂ = 1 − φ₁ in the interior cells. It then refreshes the ghost cells and recomputes the auxiliary signed-distance-like field ψ used by the sharpening terms, clamping φ₁ first so that its logarithm stays defined. A new use_ml_transport switch gates this path in the time loop, so the original four-stage Runge–Kutta (RK4) transport remains the default. The model was trained on snapshot pairs ten solver steps apart, so it is called once every 10 steps; φ₁ is not updated in between, while velocity continues to update. The inputs in those intermediate steps therefore differ slightly from the training distribution. Predictions are clipped to [0, 1] before being written, since negative values were produced on a large share of cells.

      With prescribed velocity (interface_test = 1), the coupled run completed 30 model calls (300 solver steps). The φ₁ MSE after the first call was 0.000123, consistent with the validation error, and grew smoothly to 0.026 by call 30, ending with 47 fragments against 54 in the reference. About 30% of cells (roughly 4,900 per call) required clipping, almost entirely at the low end of the range.

      With solved velocity (interface_test = 0), the RK4 velocity update could not be reused, as it requires φ₁ at three intermediate stages that the model does not produce. A single-stage forward Euler velocity update was used instead, built from the solver's existing density, momentum, and pressure routines; this is equivalent to freezing φ₁ across the four stages. After the first call, φ₁ error matched the prescribed-velocity run, but the velocity MSE was 4.14, as the vortex (about 4.7 m/s at peak in the reference) collapsed toward zero following the density change introduced by the clipped output. Over calls 2 to 8 the velocity MSE stayed near 4.13 to 4.18 while φ₁ MSE fluctuated between 0.021 and 0.061 and the clipped share rose to 6,300 to 9,000 cells. From call 9 the velocity error grew exponentially, reaching 3.8×10⁷ (u) and 5.4×10⁷ (v) by call 30, with fragment count rising to 229 against 54 and 13,000 to 16,212 cells clipped per call. The φ₁ MSE remained between 0.039 and 0.065 throughout, but only because clipping bounded it.

      To determine what the clipping was preventing, the run was repeated as an experiment with clipping disabled. On the first call, 4,992 cells were out of range, with φ₁ between −0.0285 and 1.0508. On the second, 8,540 cells were out of range, the pressure solver required 18 iterations against 3 in the clipped run and reported false convergence, and the printed kinetic energy was negative. By the third call every cell was out of range, and after call 11 the fields were NaN. The sequence is consistent with negative φ₁ producing negative density in ρ = ρ₁φ₁ + ρ₂φ₂, which corrupts the right-hand side of the pressure Poisson equation. Out-of-range values were therefore the direct trigger in this mode, and clipping suppresses that path without restoring consistency between φ₁ and the velocity field.

      Several factors in the solver contribute to how the velocity error then grows. The forward Euler convective update is stable only below a critical velocity of about 20.4 m/s (the cell width divided by the time step), above which errors are amplified exponentially. Residuals from the pressure solve carry forward as the initial guess for the next step, and these accumulate over roughly 90 steps before the first call, where the 1000 to 1.2 density ratio amplifies them in cells that experience an abrupt density change from clipping. The adaptive time step evaluates the velocity at the start of the step and not the value about to be produced, so it reacts one step late to exponential growth. The sharpening terms are normally refreshed at every RK4 stage from the current φ₁, and are not updated on the ML path, a secondary contribution after the divergence begins.

      During this work, the restart reader was also found to read three fewer fields than the writer produces, so restarted runs began at simulation time 0 and evaluated the time-dependent velocity formula at the wrong time. The reader in initialization.cpp was updated to match the writer's layout, after which a restart at step 2450 returned t = 0.440641, matching the snapshot. The prescribed-velocity run preceded this correction and has not been repeated; its φ₁ error is unaffected, but its velocity phase is.

      Separately, a variant of AE-Skip with outputs for φ₁, u, and v was fed its own predictions for 30 steps with no solver involved. The first several steps track the reference, but beyond about step 8 small droplets are merged or removed, and by step 30 only 20 fragments remain against 54. The φ₁ MSE at step 30 is about 780 times the one-step validation error. Each prediction's out-of-range cells and missing fragments form the next input, which lies outside the training distribution, so one-step accuracy does not bound the accumulated error. Considered next steps are exporting the 32-mode FNO through the same path, correcting the one-step lag in the adaptive time step, replacing the forward Euler velocity update with a scheme with better stability properties, and training on every solver step instead of every tenth.
    nerdNumbers: |
      The model replaces the four-stage RK4 update of φ₁ once every 10 solver steps, and φ₁ is not updated in between. The model path and the velocity scale (4.9985) are fixed in the wrapper because they are properties of the trained model, and each call writes its clipped-cell count to a log. The prescribed-velocity run was done before the restart correction, so its velocity phase was slightly off.

      In the solved-velocity run with clipping, the velocity MSE was 4.14 at step 2460, 62.0 at step 2550, 687 at step 2570, and 37.7 million by step 2750, with the mean share of clipped cells about 72% (about 45% before step 2550 and about 84% after). The mechanism was traced through the sequence: negative φ₁, negative ρ, a corrupted Poisson right-hand side (norm 1.2×10⁵ against 1.0 in the clipped run), then divergence.

      In the 30-step rollout, φ₁ MSE was 0.0003 at step 1, 0.015 at step 10, and 0.115 at step 30. Out-of-bounds cells rose from 32% to 43% (4.4% in the true initial field), and the largest predicted value reached 5.1. Volume error reached −18.3% at step 18 before ending at −2.8%, so a small final value conceals a large excursion.
    image:
      src: "../../assets/blocks/gt-research/chart-solver-integration.png"
      alt: "Error growth in the coupled solver runs with prescribed velocity and with the full Navier–Stokes equations"
    nerdImages:
      - src: "../../assets/blocks/gt-research/chart-rollout.png"
        alt: "Error and fragment count over a 30-step rollout of the model on its own predictions"
otherWork:
  heading: "Solver Setup Process + Initial Test Cases"
  layout: "banner"
  body: |
    Installation of the solver on a local machine required several corrections. The HYPRE build from Homebrew defines HYPRE_Int as an 8-byte integer, while the source assumed 4 bytes, so integer types in energy.cpp and electrostatics.cpp were changed to HYPRE_Int. The generated Makefile included the -pg profiling flag, which is unsupported on macOS and was removed. The mass_transfer flag was not initialized to zero in the SimulationParameters constructor, which activated an unrelated solver path, and the initialization routine was hardcoded for a drop-impact case, whose non-physical velocity field produced NaN values in φ₁ at the first step. In interface-test mode, the vortex velocity is time-dependent through cos(πt/4) and must be reapplied at every RK4 sub-step; the corresponding line had been commented out and replaced with zero, which gave a maximum velocity of 0 from the first step. The existing postprocessing script assumed 10 fields per snapshot, while the solver writes 31, so a replacement reader and a six-panel plotting script were written.
  nerdNumbers: |
    A shortened run of about 500 steps (50 output directories, each a binary snapshot) took 1 to 2 minutes locally. The initial run produced φ₁ with a total volume conserved but a minimum of −0.23 and a maximum of 1.29 at t = 0.5.
  tools: ["Python", "PyTorch", "neuraloperator", "NumPy", "Matplotlib", "C++", "LibTorch", "MPI", "HYPRE", "ParaView"]
  images:
    - src: "../../assets/blocks/gt-research/first-runs-10x.png"
      alt: "The solver's result for the droplet in a vortex at ten times the velocity, after removing the liquid film"
  more:
    - body: |
        The initial test cases were chosen to establish a clean single-droplet baseline and to characterize how the flow strength and interface formulation affect φ₁. The first runs contained a liquid film beneath the droplet; removing it left an isolated droplet whose deformation could be attributed to the vortex alone. The velocity coefficient was then scaled in both the initialization and the time-dependent velocity routine to give vortices at 0.1x, 1x, and 10x, to determine the range from mild bending to full fragmentation.

        The overshoot of φ₁ beyond [0, 1] was then examined, since it would carry into any training data. Refining the grid, reducing the CFL number, and increasing the sharpening strength Γ were tried as isolated changes, to identify whether the excursions came from resolution, time integration, or the interface formulation. Eventually, it was discovered that the ACDI formulation was not present, and adding it significantly improved boundedness.
      nerdNumbers: |
        For the 10x case on a 128×128 grid, φ₁ ranged from −0.284 to 1.246, and from −0.294 to 1.283 on a 256×256 grid, consistent with a finer grid representing sharper profiles that overshoot further. Halving the CFL number from 1.0 to 0.5 gave −0.270 to 1.267, a negligible change. Increasing Γ to 5 caused divergence at the first output step (−2.01 to 2.96), partly because Γ also reduces the CFL-limited time step by the same factor; Γ = 2 gave −0.283 to 1.281. The ACDI parameters (ε = 0.51, ε₀ = 0.51, ψ_ε = 100, right-hand-side switch enabled) gave −0.0007 to 1.0002.
      images:
        - src: "../../assets/blocks/gt-research/overshoot-paraview.png"
          alt: "ParaView view of the volume fraction with contours outside the range 0 to 1"
---
Body is intentionally unused — see src/content.config.ts.
