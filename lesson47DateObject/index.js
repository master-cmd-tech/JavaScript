// Date objects = Objects that contain values that represent dates and times 
//                These date objects can be changed and formatted

// Date(year,month,day, hour,minute,second,ms)
const date3 = new Date(2024,0,1,2,3,4,5);
const date1 = new Date("2024-01-02T12:00:00Z");
const date2 = new Date(1700000000000);

console.log(date3);
console.log(date1);
console.log(date2);

// -------------------------------
const date = new Date();

const year = date.getFullYear();
const month = date.getMonth()+1;
const day = date.getDate();
const hour = date.getHours();
const minute = date.getMinutes();
const second = date.getSeconds();
const milliseconds = date.getMilliseconds();
const dayOfWeek = date.getDay();

console.log(year);
console.log(month);
console.log(day);
console.log(hour);
console.log(minute);
console.log(second);
console.log(milliseconds);
console.log(dayOfWeek);

// -------------------------------
const date0 = new Date();

date0.setFullYear(2027);

console.log(date0);