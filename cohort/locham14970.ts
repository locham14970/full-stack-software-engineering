
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "LOKURUKA SIMON LOCHAM",
  location: "Kakuma, Turkana County, Kenya",
  goals: [
    "Become a professional Full-Stack Software Engineer",
    "Learn Data Analytics and Data Science",
    "Develop software solutions using Artificial Intelligence"
  ],
  githubUrl: "https://github.com/locham14970"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
