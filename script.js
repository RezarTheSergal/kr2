
const ageTable = document.getElementById('age-table');
console.log(ageTable);

const labels = ageTable.querySelectorAll('label');
console.log(labels);

const firstTd = ageTable.querySelector('td');
console.log(firstTd);

const searchForm = document.forms['search'];
console.log(searchForm);

const inputs = searchForm.querySelectorAll('input');
const firstInput = inputs[0];
const lastInput = inputs[inputs.length - 1];
console.log(firstInput);
console.log(lastInput);
