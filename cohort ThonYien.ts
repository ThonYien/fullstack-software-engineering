interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Thon Yien Thon",
    location: "Kakuma, Turkana County, Kenya",
    goals: [
        "Become a professional Full Stack Software Engineer",
        "Improve my programming skills in JavaScript and TypeScript",
        "Learn frontend and backend development",
        "Develop useful applications that solve real-world problems",
        "Build my career in the technology industry"
    ],
    githubUrl: "https://github.com/ThonYien"
};

function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));