export const researchData = {
  title: "EEG Signal Classification & Mental State Analysis Pipeline",
  subtitle: "EEG-Based Cognitive State & Motor Imagery Classification System",
  field: "AI / Machine Learning & Biomedical Signal Processing",
  objective: "To design a scientifically rigorous, leak-free machine learning and deep learning pipeline that preprocesses multi-channel EEG brainwave signals, extracts discriminative spatio-temporal patterns, and classifies neurological and cognitive states with high accuracy for assistive brain-computer interfaces and mental state monitoring.",
  dataset: {
    name: "BCI Competition IV Dataset 2a & 2b",
    description: "Multi-channel binary biomedical signal recordings (.gdf - General Data Format) capturing motor imagery tasks across multiple human subjects and recording sessions.",
    channels: "22 Ag/AgCl electrodes configured under the International standard 10–20 electrode montage system, sampled at 250 Hz."
  },
  methodology: [
    {
      step: "Signal Preprocessing & Artifact Removal",
      detail: "Applied average re-referencing, standard 10–20 electrode montage mapping, 8–30 Hz Butterworth bandpass filtering (isolating Mu and Beta sensorimotor rhythms), and FastICA (Independent Component Analysis) for ocular and muscular artifact rejection."
    },
    {
      step: "Filter Bank Common Spatial Patterns (FB-CSP)",
      detail: "Formulated CSP spatial filters across discrete sub-bands (8–12 Hz, 12–16 Hz, 16–20 Hz, 20–30 Hz) combined with Multitaper Power Spectral Density (PSD) to maximize class-discriminative spatial covariance between imagery states."
    },
    {
      step: "Metaheuristic Hyperparameter Optimization (GWO)",
      detail: "Implemented Grey Wolf Optimizer (GWO) to explore the continuous parameter space of Support Vector Machines (SVM with RBF Kernel), finding optimal penalty C and gamma values while avoiding local minima traps."
    },
    {
      step: "Deep Learning Benchmarking (EEGNet)",
      detail: "Constructed a parameter-efficient EEGNet convolutional neural network utilizing 2D temporal convolution followed by depthwise and separable convolutions for end-to-end spatio-temporal feature learning."
    }
  ],
  keyFindings: [
    "Filter Bank CSP (FB-CSP) spatial filtering significantly enhances feature separability compared to raw temporal or single-band spectral features.",
    "Metaheuristic GWO optimization of SVM hyperplanes yields faster convergence and higher validation accuracy compared to exhaustive grid searches.",
    "EEGNet depthwise separable convolutions drastically reduce trainable parameter counts, preventing overfitting on small trial counts while maintaining high cross-session generalization.",
    "Integrated strict leak-free Stratified K-Fold cross-validation routines to ensure robust, reproducible scientific evaluation."
  ],
  publications: [
    {
      title: "EEG Signal Classification & Mental State Analysis Pipeline",
      status: "Academic Research & Experimental Engineering Pipeline",
      year: "2024",
      conference: "MAKAUT CSE Department Research Project"
    }
  ]
};
