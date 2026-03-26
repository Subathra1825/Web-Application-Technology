let images=["images/img1.jpg","images/img2.jpg","images/img3.jpg"];
let i=0;
function slider(){
document.getElementById("slide").src=images[i];
i=(i+1)%images.length;
}
setInterval(slider,2000);