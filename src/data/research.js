export const researchData = {
  title: "Electroencephalography (EEG) Motor Imagery Classification for Brain-Computer Interfaces",
  field: "Biomedical Signal Processing & Machine Learning",
  objective: "To investigate high-accuracy, computationally efficient feature extraction and classification methodologies for BCI motor imagery tasks, assisting assistive neuro-technologies.",
  dataset: {
    name: "BCI Competition IV Dataset 2a & 2b",
    description: "Multi-channel EEG recordings capturing motor imagery tasks (left hand, right hand, feet, tongue) across multiple subjects and recording sessions.",
    channels: "22 Ag/AgCl electrodes at 250 Hz sampling rate with bandpass filtered artifact reduction."
  },
  methodology: [
    {
      step: "Signal Preprocessing & Filtering",
      detail: "Butterworth bandpass filtering applied to extract Mu (8-12 Hz) and Beta (16-24 Hz) rhythms where sensorimotor desynchronization (ERD/ERS) manifests."
    },
    {
      step: "Spatial Covariance Optimization (CSP)",
      detail: "Common Spatial Pattern algorithm applied to project multi-channel time-series into a low-dimensional subspace maximizing discriminative variance between imagery states."
    },
    {
      step: "Meta-Heuristic Optimization (Grey Wolf Optimizer)",
      detail: "GWO applied to systematically search the continuous hyperparameter space (Regularization parameter C and Gamma) of Support Vector Machines (SVM), avoiding local minima."
    },
    {
      step: "Deep Learning Benchmarking (EEGNet)",
      detail: "Evaluation against EEGNet, a compact Convolutional Neural Network tailored for brain-computer interfaces incorporating spatial depthwise convolutions."
    }
  ],
  keyFindings: [
    "Spatial filtering using CSP significantly enhances signal discriminability over raw temporal or spectral features.",
    "Meta-heuristic tuning (GWO) of SVM hyperparameters yields faster convergence and improved generalization compared to standard grid search.",
    "Compact CNN architectures like EEGNet demonstrate competitive accuracy with reduced manual feature engineering while remaining computationally viable for near real-time BCI."
  ],
  publications: [
    {
      title: "Comparative Study of Machine Learning Approaches in EEG Motor Imagery Classification",
      status: "Research Documentation & Experimental Analysis",
      year: "2024",
      conference: "Academic Project & Technical Report"
    }
  ]
};
