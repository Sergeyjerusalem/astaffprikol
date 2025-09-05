const generateTestPayload = (overrides = {}) => {
  return {
    isFavorites: null,
    vacancyId: null,
    skillId: null,
    skillLevelIdFrom: null,
    skillLevelIdTo: null,
    candidateType: "My candidates",
    slaExpiration: null,
    ...overrides
  };
};

// Based on the actual response structure
const candidateTypes = [
  "New",
  "New repeatedly", 
  "Request for self presentation",
  "Self-presentation",
  "Pre-screening",
  "Message sent",
  "Picked up from Reserve"
];

const skillStatuses = ["ACTIVE", "INACTIVE"];

module.exports = {
  generateTestPayload,
  candidateTypes,
  skillStatuses
};