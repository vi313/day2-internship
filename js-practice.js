
// 1. Filter job list by salary
const jobs1 = [
  { title: "Frontend Developer", salary: 25000 },
  { title: "Backend Developer", salary: 40000 },
  { title: "Tester", salary: 20000 }
];

const highSalaryJobs = jobs1.filter((job) => job.salary > 25000);

console.log("High Salary Jobs:");
console.log(highSalaryJobs);

// 2. Count total applicants
const jobs2 = [
  { title: "Frontend", applicants: 10 },
  { title: "Backend", applicants: 15 },
  { title: "Tester", applicants: 5 }
];

const totalApplicants = jobs2.reduce((total, job) => {
  return total + job.applicants;
}, 0);

console.log("Total Applicants:");
console.log(totalApplicants);

// 3. Sort jobs by experience
const jobs3 = [
  { title: "Frontend", experience: 2 },
  { title: "Backend", experience: 5 },
  { title: "Tester", experience: 1 }
];

const sortedJobs = jobs3.sort((a, b) => {
  return a.experience - b.experience;
});

console.log("Sorted Jobs by Experience:");
console.log(sortedJobs);

// 4. Map job titles
const jobs4 = [
  { title: "Frontend", experience: 2 },
  { title: "Backend", experience: 5 },
  { title: "Tester", experience: 1 }
];

const jobTitles = jobs4.map((job) => {
  return job.title;
});

console.log("Job Titles:");
console.log(jobTitles);

// 5. Reduce salary totals
const jobs5 = [
  { title: "Frontend", salary: 25000 },
  { title: "Backend", salary: 40000 },
  { title: "Tester", salary: 20000 }
];

const totalSalary = jobs5.reduce((total, job) => {
  return total + job.salary;
}, 0);

console.log("Total Salary:");
console.log(totalSalary);