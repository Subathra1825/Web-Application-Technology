// IMAGE SLIDER
let images = [
  "https://picsum.photos/id/1018/1200/450",
  "https://picsum.photos/id/1015/1200/450",
  "https://picsum.photos/id/1019/1200/450"
];

let i = 0;

setInterval(() => {
  i = (i + 1) % images.length;
  document.getElementById("slide").src = images[i];
}, 3000);


// BOOKING DATE VALIDATION
document.getElementById("bookingForm").addEventListener("submit", function(e){

  let selectedDate = new Date(document.getElementById("date").value);
  let today = new Date();
  today.setHours(0,0,0,0);

  if(selectedDate < today){
    alert("Please select a future date.");
    e.preventDefault();
  } else {
    alert("Booking successful!");
  }

});