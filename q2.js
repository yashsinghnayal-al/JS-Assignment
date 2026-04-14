var N = parseInt(prompt("Enter N"));
var seed = parseInt(prompt("Enter seed"));
var current = N;

for (var i = 0; i < 3; i++) {
    if (current % 2 == 0) {
        current = Math.floor(current / 2) + seed;
    } else {
        current = current * 3 - seed;
    }
}

var result = "NO";

if (current >= 100 && current <= 999) {
    var str = current.toString();
    if (parseInt(str[1]) == seed) {
        result = "YES";
    }
}

alert(result + ", " + current);