---
title: "Analyzing Acoustic Features for Speech Emotion Classification"
slug: "mount-sinai"
affiliation: "Schiller Lab @ Mount Sinai"
priority: 4
dateStart: "2024-05"
dateEnd: "2026-02"
typeTags: ["research", "internship", "lab"]
topicTags: ["neuroscience", "nlp", "ml"]
cardSummary: "Research on ML emotion recognition in speech/audio, focusing on effects of audio length, acoustic features, and model complexity."
links:
  - label: "Repo"
    url: "https://github.com/ananyakmehta/AAFSEC"
  - label: "Published in NHSJS"
    url: "https://nhsjs.com/2026/analyzing-acoustic-features-for-speech-emotion-classification-a-comparative-study-on-the-ravdess-male-corpus/"
publication:
  title: "Analyzing Acoustic Features for Speech Emotion Classification: A Comparative Study on the RAVDESS Male Corpus"
  citation: "Mehta, A. (2026). Analyzing acoustic features for speech emotion classification: A comparative study on the RAVDESS male corpus. *The National High School Journal of Science*. https://nhsjs.com/2026/analyzing-acoustic-features-for-speech-emotion-classification-a-comparative-study-on-the-ravdess-male-corpus/"
headerLinks:
  - label: "This paper has been published and featured in NHSJS"
    url: "https://nhsjs.com/2026/analyzing-acoustic-features-for-speech-emotion-classification-a-comparative-study-on-the-ravdess-male-corpus/"
  - label: "All code can be found here"
    url: "https://github.com/ananyakmehta/AAFSEC"
primaryDescription: |
  This research examines how three parameters affect speech emotion recognition accuracy: temporal segmentation length (full sentences, 2-second windows, and 1-second windows), acoustic feature set (41 features spanning prosody, MFCCs, and voice quality), and model complexity (four classical machine learning models and four neural networks). All conditions were evaluated on an eight-class task using male speakers from the RAVDESS corpus with leave-one-speaker-out cross-validation, and the effect of emotional intensity was analyzed separately. The aim is to determine how each of these choices affects classification of speech from unseen speakers, and why.

  The same sentence can convey entirely different meanings depending on the emotion behind it, yet there is limited consensus on which acoustic features reliably correspond to specific emotions. Reported findings vary across speakers and cultures, and high inter-speaker variability limits how well models generalize. Reliable speech emotion recognition would support emotionally aware human-computer interaction, as well as applications that detect distress, anger, or other highly expressive speech.

  Although I independently authored this work, I am very grateful to Mount Sinai and the Schiller Lab for their support and guidance, especially Professor Daniela Schiller and Dr. Ella Podvalny.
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
otherWork:
  heading: "Mapping Conversations with Sentence Embeddings + Emotion Clustering"
  body: |
    I worked with the Schiller Lab from May 2024 to February 2026, under the guidance of Dr. Ella Podvalny. This section outlines some of my starting research there, with the objective being to find relationships between the language of two speakers in conversation (a direction with little existing research). Before branching off into audio sentiment analysis, I researched speaker diarization (separating a recording by who is speaking), voice activity detection and pause patterns, pitch and volume, transcription and forced alignment (timestamping each word), semantic analysis, and text-based sentiment analysis.

    During this time I gave two lab presentations, one to the Schiller Lab and one to the Saez Lab, the latter in February 2025. The notebook from that presentation shows a good portion of the work leading up to the audio sentiment analysis, including some experimentation with visual contextual representations:
  link:
    label: "Saez Lab presentation notebook (Google Colab)"
    url: "https://colab.research.google.com/drive/1MueEXoAbNQfDaSnjF2XuW0HwzdyAXkib#scrollTo=k0HhtUlbems9"
  afterLink: |
    One of the more interesting paths I explored, but never ended up pursuing, was representing the context of a conversation visually. I embedded each phrase of a two-speaker conversation with the Sentence-BERT model paraphrase-MiniLM-L6-v2, which maps it to a 384-dimensional vector capturing its meaning, and then used t-SNE to project those vectors into three and later two dimensions. Each phrase appears as a point, with lines connecting each speaker’s phrases in the order they were said. To compare consecutive phrases, I measured the distance between their full embeddings, and found that Euclidean distance worked much better than cosine similarity. Points that sit close together suggest related ideas, so the plot shows how a conversation moves between them. On a larger scale, this could help identify the type of conversation and how the dynamic between speakers changes over time.
  nerdNumbers: |
    The conversation was split into 65 phrases, 18 from one speaker and 47 from the other. t-SNE was run with a perplexity of 2, which emphasizes very local neighborhoods, and a fixed random state.

    Two limitations stood out. The model was not trained on spoken language, which is full of fragments and filler words, and reducing the dimensions can distort distances: in the 3D version, “you are looking” and “you’re looking okay” landed far apart.
  tools: ["Python", "SpeechBrain", "pyannote.audio", "torchaudio", "Librosa", "WebRTC VAD", "Sentence-Transformers", "vaderSentiment", "Hugging Face Transformers"]
  images:
    - src: "../../assets/blocks/mount-sinai/conversation-2d.png"
      alt: "Two-dimensional plot of phrase embeddings from a two-speaker conversation, with each speaker in a different color and lines following the order of speech"
    - src: "../../assets/blocks/mount-sinai/conversation-3d.png"
      alt: "Three-dimensional plot of the same phrase embeddings and conversation flow"
  more:
    - body: |
        Around February 2025, my focus was audio sentiment analysis. The first attempt extracted pitch, volume, and pause features from individual phrases and sorted them into categories such as calm or intense using simple thresholds. Averages over a whole phrase revealed little, since differences in emotion appear in more subtle changes, so I moved to analysis within single words. A forced aligner from torchaudio located each word, and I plotted its pitch and spectral centroid (where the audio’s frequencies are concentrated) over a spectrogram. For non-filler words, both tended to peak at the very beginning of a word in harsher tones such as anger, and in the middle for more positive tones such as excitement.

        I also began working with the RAVDESS database and tested Wav2Vec2, a self-supervised speech model, using its averaged outputs as the input to a logistic regression classifier. Across eight emotion labels, it classified 9 of 16 test clips correctly (about 56%), and 5 of 8 (about 63%) after more clips were moved into training. These sets were far too small to be conclusive, but they motivated looking further into learned features and classifiers.

        I then turned to unsupervised learning, to test whether emotion groups would form without predefined labels. I ran K-means clustering on a small set of recordings, starting with 71 acoustic features per clip, and ran into two problems: far too little data for that many dimensions, and strongly correlated features, which can bias the clustering. To address the correlation, I narrowed the input to 24 chroma features (the mean and standard deviation of 12 pitch classes, describing the tonal quality of speech) and applied Variance Inflation Factor (VIF) filtering. VIF measures how well each feature can be predicted from all the others, and I removed features with a value above 10. The heatmap shows the pairwise correlations that remained after filtering.
      nerdNumbers: |
        The per-word analysis measured average pitch, pitch range and standard deviation, the mean and standard deviation of the spectral centroid, and energy. The Wav2Vec2 test used the facebook/wav2vec2-base model, averaging its final hidden layer over time to give one vector per clip.

        The initial 71 clustering features were the mean and standard deviation of 13 MFCCs (26), spectral contrast (14), and chroma (24), along with zero-crossing rate (2), pitch mean and variation (2), amplitude (1), and pause duration and frequency (2). K-means was run with four clusters on 12 clips, four each of calm, happy, and angry speech, and visualized in 3D using principal component analysis.

        VIF filtering reduced the chroma set from 24 features to 11, with removed features reaching values as high as 61. Some pairs remained strongly correlated, such as the first two chroma means at 0.87. The amount of data remained the larger limitation, since RAVDESS has relatively few recordings for each actor.
      images:
        - src: "../../assets/blocks/mount-sinai/vif-postfiltering.png"
          alt: "Correlation heatmap of the 11 chroma features remaining after VIF filtering"
      nerdImages:
        - src: "../../assets/blocks/mount-sinai/vif-prefiltering.png"
          alt: "Correlation heatmap of all 24 chroma features before VIF filtering"
heroImage:
  src: "../../assets/blocks/mount-sinai/card-spectrogram.png"
  alt: "Spectrogram of one spoken word with its pitch contour"
banner:
  - src: "../../assets/blocks/mount-sinai/spectrograms.png"
    alt: "Spectrograms of one spoken word in two emotions"
  - src: "../../assets/blocks/mount-sinai/vif-prefiltering.png"
    alt: "Correlation heatmap of chroma features"
  - src: "../../assets/blocks/mount-sinai/conversation-3d.png"
    alt: "Three-dimensional plot of phrase embeddings from a conversation"
  - src: "../../assets/blocks/mount-sinai/confusion-matrix.png"
    alt: "Random forest confusion matrices across eight emotions"
  - src: "../../assets/blocks/mount-sinai/training-curves.png"
    alt: "Training and validation curves for the CNN-LSTM"
images:
  - src: "../../assets/blocks/mount-sinai/1.svg"
    alt: "Placeholder image 1 for the speech emotion project"
    caption: "[Placeholder image] Lab photo — filler"
  - src: "../../assets/blocks/mount-sinai/2.svg"
    alt: "Placeholder image 2 for the speech emotion project"
    caption: "[Placeholder image] Output figure — filler"
tools: ["Python", "Librosa", "Parselmouth", "TensorFlow"]
isOther: false
---
Body is intentionally unused — see src/content.config.ts for why primaryDescription
lives in frontmatter instead of here.
