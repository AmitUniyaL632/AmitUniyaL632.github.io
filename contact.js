// The address is put together on click, so it is not shown on the page or left in its code for spam bots.
const address = ['amituniyal632', 'gmail.com'].join('@');
for (const b of document.querySelectorAll('.mail')) b.onclick = () => {
  // Copy it too: visitors without an email app would otherwise see nothing happen.
  navigator.clipboard?.writeText(address).then(() => { b.querySelector('span').textContent = 'Address copied'; }, () => {});
  location.href = 'mailto:' + address;
};
