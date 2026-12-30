function showDateTime() {
    let now = new Date();

    //Time
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let ampm = h >= 12 ? "PM" : "AM";

    h = h % 12;
    h = h ? h : 12;

    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    let timeString = h + ":" + m + ":" + s + " " + ampm;

    //Date
    let dayNum = now.getDate();
    let year = now.getFullYear();

    let months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let monthName = months[now.getMonth()];

    let dateString = dayNum + " " + monthName + " " + year;

    //Day Name
    let days = [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    let dayName = days[now.getDay()];

    //Update HTML
    document.getElementById("time").innerHTML = timeString;
    document.getElementById("date").innerHTML = dateString;
    document.getElementById("day").innerHTML = dayName;
}

setInterval(showDateTime, 1000);
showDateTime();
