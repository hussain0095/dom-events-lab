/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/

let firstNumber = '';
let operator = '';
let currentInput = '';


/*------------------------ Cached Element References ------------------------*/

const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');


/*----------------------------- Event Listeners -----------------------------*/

calculator.addEventListener('click', handleClick);


/*-------------------------------- Functions --------------------------------*/

function handleClick(event) {
  const value = event.target.innerText;

  // إذا مو زر، تجاهل
  if (!event.target.classList.contains('button')) return;

  console.log('Pressed:', value);

  // لو الزر هو C → مسح كامل
  if (value === 'C') {
    firstNumber = '';
    operator = '';
    currentInput = '';
    display.innerText = '';
    return;
  }

  // لو الزر رقم
  if (event.target.classList.contains('number')) {
    // نضيف الرقم للنص الحالي
    currentInput += value;

    // نخلي الشاشة تعرض الرقم الحالي
    display.innerText = currentInput;

    return;
  }

  // لو الزر عملية (+ - * /)
  if (event.target.classList.contains('operator') && value !== 'C') {
    // نخزّن الرقم الأول
    firstNumber = currentInput;
    // نخزّن نوع العملية
    operator = value;
    // نصفر الإدخال الحالي عشان نكتب الرقم الثاني
    currentInput = '';
    return;
  }

  // لو الزر يساوي =
  if (event.target.classList.contains('equals')) {
    // الرقم الثاني هو اللي كتبه المستخدم بعد العملية
    const num1 = Number(firstNumber);
    const num2 = Number(currentInput);

    let result;

    // نسوي العملية حسب الزر
    if (operator === '+') {
      result = num1 + num2;
    } else if (operator === '-') {
      result = num1 - num2;
    } else if (operator === '*') {
      result = num1 * num2;
    } else if (operator === '/') {
      result = num1 / num2;
    }

    // نعرض النتيجة
    display.innerText = result;

    // نخلي النتيجة جاهزة لعملية ثانية
    currentInput = result.toString();
    firstNumber = '';
    operator = '';

    return;
  }
}




