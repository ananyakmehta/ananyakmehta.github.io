// The pills on project pages and the home page. Red ones (`typeTags`) say what kind of
// work it was; green ones (`topicTags`) name the technical fields.

// Order here is the order they're listed in on the home page. Each project lists its own
// pills in the order they should show on it.
export const TYPE_TAG_LABELS: Record<string, string> = {
  research: 'Research',
  internship: 'Internship',
  lab: 'Lab',
  independent: 'Independent',
};

export const TOPIC_TAG_LABELS: Record<string, string> = {
  'fluids-aero': 'Fluids & Aero',
  simulation: 'Simulation',
  ml: 'ML',
  'mechanical-design': 'Mechanical Design & CAD',
  robotics: 'Robotics',
  nlp: 'NLP',
  biomechanics: 'Biomechanics',
  neuroscience: 'Neuroscience',
};
