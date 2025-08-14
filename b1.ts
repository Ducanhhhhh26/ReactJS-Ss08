enum weekDays {
    Monday = "Monday",
    TuesDay = "Tuesday",
    Wednesday = "Wednesday",
    Thursday = "Thursday",
    Friday = "Friday",
    Saturday = "Saturday",
    Sunday = "Sunday"
}
// To iterate over the values of a string enum, you can use Object.values()
Object.values(weekDays).forEach(day => {
    console.log(day);
});