// sorting an array of employee objects firstly by department, then by name

const employees = [
  { name: "Liam", department: "Education", tenureInMonths: 9 },
  { name: "Tavie", department: "Governance", tenureInMonths: 2 },
  { name: "Poonam", department: "Education", tenureInMonths: 13 },
  { name: "Lucille", department: "Community", tenureInMonths: 5 },
  { name: "Nick", department: "Community", tenureInMonths: 19 },
  { name: "Abdi", department: "Education", tenureInMonths: 10 },
];
employees.sort((employeeA, employeeB) => {
  if (employeeA.department === employeeB.department) {
    if (employeeA.name > employeeB.name) return 1;
    if (employeeA.name < employeeB.name) return -1;
    return 0;
  }
  return employeeA.department > employeeB.department ? 1 : -1;
});
console.log(employees);
