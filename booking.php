<?php
include 'db.php';
$name=$_POST['name'];
$email=$_POST['email'];
$date=$_POST['date'];

$sql="INSERT INTO bookings(name,email,travel_date) VALUES('$name','$email','$date')";
if($conn->query($sql)){
echo "Booking Successful";
}else{
echo "Error";
}
$conn->close();
?>