const generateRedVacancyPayload = (overrides = {}) => {
  return {
    additionalTechnologies: [
      "2d69662f-2114-11e8-8bb9-00155d9c500d",
      "a5724362-c845-11e7-bd16-00155d9c500d"
    ],
    candidatePortrait: "Check delete group",
    customers: [],
    benchCandidates: [
      {
        id: 2502354,
        name: "Demo Andersen",
        status: "Proposed"
      }
    ],
    candidates: [
      {
        recruitmentId: 8026073,
        status: "Proposed"
      }
    ],
    countries: [
      "db15f08f-ca6d-11e5-9fdb-0050569441cb",
      "b42f2678-01f5-11ec-85ea-0c9d92c3d39d"
    ],
    currency: "EUR",
    demandStatus: "Open",
    demandType: "Opportunity",
    department: "0c9d625c-f8ee-11eb-85ea-0c9d92c3d39d",
    engagementDuration: null,
    exceptedCountries: [
      "13983e35-877a-11e5-805b-0050569441cb",
      "3f3f8be6-3f86-11e6-af8e-00155d9c500d"
    ],
    languageLevels: [
      "B1",
      "B1_PLUS"
    ],
    demandId: "239081711",
    mainTechnology: "653c79e1-1c79-11e6-ba60-00155d9c500d",
    niceToHave: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum socellus gravida semper nisi. Nullam vel sem. Pellentesque libero tortor, tincidunt et, tincidunt eget, semper nec, quam. Sed hendrerit. Morbi ac felis.",
    notActionable: true,
    notSearch: false,
    project: {
      description: "Lore nulla facilisi.Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wist aliqut, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobo",
      name: "Demo Andersen",
      websiteLink: "https://astaffing-dev.andersenlab.dev/potential-candidates"
    },
    projectResponsible: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sSed hendrerit. Morbi ac felis.",
    rate: "2000",
    seniorityLevels: [
      "LABORATORY",
      "J1",
      "M2"
    ],
    resourceDirector: null,
    staffingPriority: "D",
    vacancyName: "Slavery",
    searchSprintAmount: 5,
    bookmark: true,
    ...overrides
  };
};

// Constants based on your API
const demandStatuses = ["Open", "Closed", "OnHold"];
const demandTypes = ["Opportunity", "Project", "Bench"];
const currencies = ["EUR", "USD", "GBP", "UAH"];
const languageLevels = ["A1", "A2", "B1", "B1_PLUS", "B2", "B2_PLUS", "C1", "C2"];
const seniorityLevels = ["LABORATORY", "J1", "J2", "J3", "M1", "M2", "M3", "S1", "S2", "S3"];
const staffingPriorities = ["A", "B", "C", "D"];
const candidateStatuses = ["Proposed", "Rejected", "Accepted", "Considering"];

module.exports = {
  generateRedVacancyPayload,
  demandStatuses,
  demandTypes,
  currencies,
  languageLevels,
  seniorityLevels,
  staffingPriorities,
  candidateStatuses
};