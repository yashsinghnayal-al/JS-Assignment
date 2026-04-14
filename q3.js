var N = parseInt(prompt("Enter N"));
var K = parseInt(prompt("Enter K"));

var answer = -1;

for (var X = 0; X <= 100000; X++) {
    var num = N + X;

    var str = num.toString();
    var rev = str.split('').reverse().join('');

    if (str == rev && num % K == 0) {
        answer = X;
        break;
    }
}

alert(answer);