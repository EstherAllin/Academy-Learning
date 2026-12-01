let count = 0;

const button = document.querySelector('#increment');
const output = document.querySelector('#count');

if (!button || !output) {
  throw new Error('Counter elements are missing.');
}

button.addEventListener('click', event => {
  count += 1;
  output.textContent = String(count);

  console.log('Target:', event.target);
  console.log('Current target:', event.currentTarget);
});