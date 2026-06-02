const bars = {
  mon: document.querySelector('.monday-bar'),
  tue: document.querySelector('.tuesday-bar'),
  wed: document.querySelector('.wednesday-bar'),
  thu: document.querySelector('.thursday-bar'),
  fri: document.querySelector('.friday-bar'),
  sat: document.querySelector('.saturday-bar'),
  sun: document.querySelector('.sunday-bar'),
};

const amounts = {
  mon: document.getElementById('amount1'),
  tue: document.getElementById('amount2'),
  wed: document.getElementById('amount3'),
  thu: document.getElementById('amount4'),
  fri: document.getElementById('amount5'),
  sat: document.getElementById('amount6'),
  sun: document.getElementById('amount7'),
};

async function moneyAmount() {
  try {
    const response = await fetch('./data.json');
    const data = await response.json();
    data.forEach(item => {
      if (amounts[item.day]) {
        amounts[item.day].innerHTML = `$${item.amount}`;
      }
    });
  } catch (error) {
    console.log('Error:', error);
  }
}

Object.keys(bars).forEach(day => {
  bars[day].addEventListener('mouseenter', () => amounts[day].classList.add('active'));
  bars[day].addEventListener('mouseleave', () => amounts[day].classList.remove('active'));
});

moneyAmount();
