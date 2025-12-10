function swapImage() {
    var year = document.getElementById("yeardropdown1").value;
    var lottery = document.getElementById("Lottery");

    if (year === "") {
        lottery.src = "";
        return;
    }

    if (year == 2010) { lottery.src = "2010 Powerball Lottery Numbers.JPEG"; }
    if (year == 2011) { lottery.src = "2011 Powerball Lottery Numbers.JPEG"; }
    if (year == 2012) { lottery.src = "2012 Powerball Lottery Numbers.JPEG"; }
    if (year == 2013) { lottery.src = "2013 Powerball Lottery Numbers.JPEG"; }
    if (year == 2014) { lottery.src = "2014 Powerball Lottery Numbers.JPEG"; }
    if (year == 2015) { lottery.src = "2015 Powerball Lottery Numbers.JPEG"; }
    if (year == 2016) { lottery.src = "2016 Powerball Lottery Numbers.JPEG"; }
    if (year == 2017) { lottery.src = "2017 Powerball Lottery Numbers.JPEG"; }
    if (year == 2018) { lottery.src = "2018 Powerball Lottery Numbers.JPEG"; }
    if (year == 2019) { lottery.src = "2019 Powerball Lottery Numbers.JPEG"; }
    if (year == 2020) { lottery.src = "2020 Powerball Lottery Numbers.JPEG"; }
    if (year == 2021) { lottery.src = "2021 Powerball Lottery Numbers.JPEG"; }
    if (year == 2022) { lottery.src = "2022 Powerball Lottery Numbers.JPEG"; }
    if (year == 2023) { lottery.src = "2023 Powerball Lottery Numbers.JPEG"; }
    if (year == 2024) { lottery.src = "2024 Powerball Lottery Numbers.JPEG"; }
    if (year == 2025) { lottery.src = "2025 Powerball Lottery Numbers.JPEG"; }
}

swapImage();

document.getElementById("yeardropdown1").addEventListener("change", swapImage);

var point1 = document.getElementById("Point1");
var point2 = document.getElementById("Point2");
var point3 = document.getElementById("Point3");

var point1Box = document.getElementById("Point1Box");
var point2Box = document.getElementById("Point2Box");
var point3Box = document.getElementById("Point3Box");

function togglePopup(box) {
    box.style.display = (box.style.display === "block") ? "none" : "block";
}

point1.addEventListener("click", function() { togglePopup(point1Box); });
point2.addEventListener("click", function() { togglePopup(point2Box); });
point3.addEventListener("click", function() { togglePopup(point3Box); });