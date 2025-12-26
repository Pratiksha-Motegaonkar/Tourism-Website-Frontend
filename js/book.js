document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const destination = document.getElementById('destination').value.trim();
  const date = document.getElementById('date').value;

  if (name && email && phone && destination && date) {
    alert('Booking is successfully!');
    this.reset();
  } else {
    alert('Please fill out all required fields.');
  }
});