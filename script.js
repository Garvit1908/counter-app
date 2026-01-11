const screen = document.getElementById('screen');
const buttons = document.querySelectorAll('.c-btn');
const clearBtn = document.getElementById('clear');
const resetBtn = document.getElementById('reset');

let expression = '';


  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.innerText;

      if (value === '=') {
        try {
          expression = eval(expression.replace('×', '*'));
          screen.innerText = expression;
        } catch {
          screen.innerText = 'Error';
        }
      } else {
        expression += value;
        screen.innerText = expression;
      }
    });
  });

  document.getElementById('clear').addEventListener('click', () => {
    expression = '';
    screen.innerText = '';
  });

  document.getElementById('reset').addEventListener('click', () => {
    expression = '';
    screen.innerText = '';
  });


