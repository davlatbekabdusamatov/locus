
let count1 = 0;
let target1 = 100;
let speed1 = 70;

const counter1 = document.getElementById("counter1");

const interval1 = setInterval(() => {
   if (count1 < target1) {
      count1++;
      counter1.innerHTML = count1;
   } else {
      clearInterval(interval1);
   }
}, speed1);


let count2 = 0;
let target2 = 12;
let speed2 = 200;

const counter2 = document.getElementById("counter2");

const interval2 = setInterval(() => {
   if (count2 < target2) {
      count2++;
      counter2.innerHTML = count2;
   } else {
      clearInterval(interval2);
   }
}, speed2);


let count3 = 0;
let target3 = 10;
let speed3 = 200;

const counter3 = document.getElementById("counter3");

const interval3 = setInterval(() => {
   if (count3 < target3) {
      count3++;
      counter3.innerHTML = count3;
   } else {
      clearInterval(interval3);
   }
}, speed3);


let count4 = 0;
let target4 = 10;
let speed4 = 200;

const counter4 = document.getElementById("counter4");

const interval4 = setInterval(() => {
   if (count4 < target4) {
      count4++;
      counter4.innerHTML = count4;
   } else {
      clearInterval(interval4);
   }
}, speed4);


let count5 = 0;
let target5 = 360;
let speed5 = 1;

const counter5 = document.getElementById("counter5");

const interval5 = setInterval(() => {
   if (count5 < target5) {
      count5++;
      counter5.innerHTML = count5;
   } else {
      clearInterval(interval5);
   }
}, speed5);
