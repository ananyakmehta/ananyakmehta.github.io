---
title: "Analyzing Acoustic Features for Speech Emotion Classification"
slug: "mount-sinai"
affiliation: "Schiller Lab @ Mount Sinai"
priority: 4
dateStart: "2024-05"
dateEnd: "2026-02"
typeTags: ["internship", "research"]
topicTags: ["signal-processing", "ml"]
cardSummary: "Research on ML emotion recognition in speech/audio, focusing on effects of audio length, acoustic features, and model complexity."
links:
  - label: "Repo"
    url: "https://github.com/ananyakmehta/AAFSEC"
  - label: "Published in NHSJS"
    url: "https://nhsjs.com/2026/analyzing-acoustic-features-for-speech-emotion-classification-a-comparative-study-on-the-ravdess-male-corpus/"
headerLinks:
  - label: "This paper has been published and featured in NHSJS"
    url: "https://nhsjs.com/2026/analyzing-acoustic-features-for-speech-emotion-classification-a-comparative-study-on-the-ravdess-male-corpus/"
  - label: "All code can be found here"
    url: "https://github.com/ananyakmehta/AAFSEC"
primaryDescription: |
  This research examines how three parameters affect speech emotion recognition accuracy: temporal segmentation length (full sentences, 2-second windows, and 1-second windows), acoustic feature set (41 features spanning prosody, MFCCs, and voice quality), and model complexity (four classical machine learning models and four neural networks). All conditions were evaluated on an eight-class task using male speakers from the RAVDESS corpus with leave-one-speaker-out cross-validation, and the effect of emotional intensity was analyzed separately. The aim is to determine how each of these choices affects classification of speech from unseen speakers, and why.

  The same sentence can convey entirely different meanings depending on the emotion behind it, yet there is limited consensus on which acoustic features reliably correspond to specific emotions. Reported findings vary across speakers and cultures, and high inter-speaker variability limits how well models generalize. Reliable speech emotion recognition would support emotionally aware human-computer interaction, as well as applications that detect distress, anger, or other highly expressive speech.

  Although I authored this work, I am very grateful to Mount Sinai and the Schiller Lab for their support and guidance, especially Professor Daniela Schiller and Dr. Ella Podvalny.
sections:
  - heading: "Dataset + Feature Extraction"
    body: |
      This research used recordings from six male actors in RAVDESS, a database in which professional actors speak two scripted sentences in eight emotions: neutral, calm, happy, sad, angry, fearful, disgust, and surprised. Every emotion except neutral is recorded at both low and high intensity. The features extracted from each recording describe its pitch and loudness (prosody), the shape of its frequency spectrum (MFCCs), and the stability of the voice (voice quality).

      To evaluate performance on unseen speakers, all models were tested with leave-one-speaker-out cross-validation: each model was trained on five actors and tested on the sixth, repeating until every actor had served as the test speaker once.
    nerdNumbers: |
      The subset contains 360 recordings from actors 01, 03, 05, 07, 09, and 11, with 48 clips per emotion, except neutral, which has 24 because it has only one intensity. Audio was loaded at 16 kHz with Librosa. The 41 features consist of 26 MFCC values (the mean and standard deviation of 13 coefficients), 5 pitch statistics, 5 RMS energy statistics, 2 zero-crossing rate statistics, and 3 voice quality measures (jitter, shimmer, and harmonic-to-noise ratio) extracted with Parselmouth, a Python interface to Praat.

      In each fold, the feature scaler was fit on the five training actors only and then applied to the test actor. Windows were non-overlapping and were assigned to the same speaker as their source recording, so no audio from the test actor appeared in training.
    image:
      src: "../../assets/blocks/mount-sinai/spectrograms.png"
      alt: "Spectrograms of one spoken word in two emotions, with pitch and spectral centroid contours, from early exploratory analysis"
    nerdImages:
      - src: "../../assets/blocks/mount-sinai/per-speaker-accuracy.png"
        alt: "Random forest accuracy and macro-F1 for each held-out actor"
  - heading: "Sentence Length"
    body: |
      Intuitively, there is a tradeoff in the length of speech given to a model. In longer phrases, features are averaged over the full recording, and averaging dilutes the short-term fluctuations that often contain key emotional signals, which can make results unclear. In very short phrases, there is not enough information to decode emotion. This research compared full sentences (4–6 seconds), 2-second windows, and 1-second windows. The 2-second windows achieved the highest accuracy, narrowly above full sentences, presumably because 1-second windows were too short to extract useful information.

      The features tested were the mean and standard deviation of 13 MFCCs; the mean, standard deviation, minimum, maximum, and range of both pitch and loudness (energy); the mean and standard deviation of the zero-crossing rate; and jitter, shimmer, and harmonic-to-noise ratio. Among individual features, measures of loudness ranked as the most important.
    nerdNumbers: |
      Segmentation length was compared using logistic regression, which reached 40.0% accuracy on full sentences (360 samples), 40.9% on 2-second windows (426 samples), and 31.0% on 1-second windows (1,146 samples), against a chance level of 12.5%. Macro-F1 was 0.360, 0.340, and 0.269.

      On 2-second windows, all features combined reached 40.3% accuracy, MFCCs alone 37.3%, prosodic features alone 32.8%, and voice quality features alone 23.7%. In the random forest importance ranking, the top features were energy standard deviation (5.15%), energy maximum (4.73%), energy mean (4.72%), harmonic-to-noise ratio (4.46%), and energy range (4.35%). All five pitch features had an importance of exactly zero. This results from how pitch was extracted in this pipeline, so it should not be interpreted as pitch being unimportant for emotion.
    image:
      src: "../../assets/blocks/mount-sinai/segment-length.png"
      alt: "Accuracy and macro-F1 for full sentences, 2-second windows, and 1-second windows, using a random forest and a 3-layer MLP"
    nerdImages:
      - src: "../../assets/blocks/mount-sinai/feature-importance.png"
        alt: "Top 20 acoustic features ranked by random forest importance"
  - heading: "Classical Models vs. Neural Networks"
    body: |
      Another common question regards the complexity of the model. This research involved eight models, all evaluated under identical conditions: four classical models (logistic regression, random forest, gradient boosting, and a support vector classifier) and four neural networks (a 1-layer MLP, a 3-layer MLP, a 1D CNN, and a CNN-LSTM).

      Greater model complexity did not improve accuracy. The random forest achieved the highest accuracy, with logistic regression and three of the neural networks within about two percentage points, while the CNN-LSTM had the lowest. This is likely because approximately 350 training samples per fold were insufficient for deeper models to outperform simpler ones.
    nerdNumbers: |
      Mean accuracy across the six folds was 41.8% for random forest, 40.5% for the 3-layer MLP, 40.3% for logistic regression, 40.1% for both the 1-layer MLP and the 1D CNN, 37.8% for the support vector classifier, 37.0% for gradient boosting, and 34.7% for the CNN-LSTM.

      The random forest used 200 trees, gradient boosting used 100 trees with a depth of 4, and the support vector classifier used a linear kernel. The neural networks ranged from 6,920 parameters (1-layer MLP) to 189,960 (1D CNN). All were trained with the Adam optimizer at a learning rate of 0.001, a batch size of 32, up to 50 epochs, and early stopping with a patience of 7, monitored on a 15% validation split of the training data.
    image:
      src: "../../assets/blocks/mount-sinai/neural-comparison.png"
      alt: "Accuracy and macro-F1 of the four neural networks"
    nerdImages:
      - src: "../../assets/blocks/mount-sinai/training-curves.png"
        alt: "Training and validation loss and accuracy curves for the CNN-LSTM"
  - heading: "Intensity + Results"
    body: |
      The effect of emotional intensity was largely expected: all four models tested were noticeably more accurate on high-intensity speech than on low-intensity speech, suggesting that stronger emotion produces more distinct acoustic markers. The segmentation comparison was also repeated with the best classical and neural models, and 1-second windows produced the lowest accuracy for both.

      Accuracy also varied by emotion. Anger and calm were classified most accurately, while neutral speech was frequently misclassified as calm. Peak accuracy was approximately 40–44%, more than three times chance level but below what practical applications would require. The main limitations are the small number of speakers, the acted and male-only recordings, and the pitch features. A more robust pitch extractor and a larger set of speakers would be possible next steps.
    nerdNumbers: |
      The intensity test dropped neutral (it has no high-intensity version), leaving seven classes, with 183 low-intensity and 218 high-intensity windows. From low to high intensity, logistic regression went from 41.2% to 55.1%, random forest from 42.5% to 53.7%, the 3-layer MLP from 35.5% to 49.1%, and the CNN-LSTM from 23.3% to 45.5%.

      In the window re-test, random forest scored 43.9% on whole sentences, 41.8% on 2-second windows, and 33.8% on 1-second windows. The 3-layer MLP scored 38.9%, 43.0%, and 30.9%. In the random forest's main comparison run, it correctly identified 72% of calm samples and 67% of angry ones, but only 4% of neutral samples, labeling 52% of them as calm.
    image:
      src: "../../assets/blocks/mount-sinai/intensity-comparison.png"
      alt: "Accuracy and macro-F1 on low-intensity and high-intensity speech for four models"
    nerdImages:
      - src: "../../assets/blocks/mount-sinai/confusion-matrix.png"
        alt: "Random forest confusion matrix across all eight emotions"
heroImage:
  src: "../../assets/blocks/mount-sinai/hero.svg"
  alt: "Placeholder hero image for the speech emotion project"
images:
  - src: "../../assets/blocks/mount-sinai/1.svg"
    alt: "Placeholder image 1 for the speech emotion project"
    caption: "[Placeholder image] Lab photo — filler"
  - src: "../../assets/blocks/mount-sinai/2.svg"
    alt: "Placeholder image 2 for the speech emotion project"
    caption: "[Placeholder image] Output figure — filler"
tools: ["Python", "Librosa", "Parselmouth", "scikit-learn", "TensorFlow"]
isOther: false
---
Body is intentionally unused — see src/content.config.ts for why primaryDescription
lives in frontmatter instead of here.
