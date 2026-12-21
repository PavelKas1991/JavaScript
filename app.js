const rate = 80;
const currency = 'USD';
const workingHoursPerDay = 5;
const workingDaysPerWeek = 5;
const hoursPerOrder = 40;
const availableDays = 11;

const daysPerOrder = hoursPerOrder/workingHoursPerDay;
const availableWorkingDays = workingDaysPerWeek * (availableDays / 7);
if (daysPerOrder <= availableDays)
    console.log("You can complete the order in time.") 
else
    console.log("You cannot complete the order in time.");

const pricePerOrder = hoursPerOrder * rate;

console.log("Full price per order is: " + pricePerOrder + " " + currency);



