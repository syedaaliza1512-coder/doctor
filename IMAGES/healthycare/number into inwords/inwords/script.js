function numberToWords(num) {

    let ones = [
        "zero", "one", "two", "three", "four",
        "five", "six", "seven", "eight", "nine"
    ];

    let teens = [
        "ten", "eleven", "twelve", "thirteen",
        "fourteen", "fifteen", "sixteen",
        "seventeen", "eighteen", "nineteen"
    ];

    let tens = [
        "", "", "twenty", "thirty", "forty",
        "fifty", "sixty", "seventy", "eighty", "ninety"
    ];

    let words = "";

    if (num < 10) {
        words = ones[num];
    }

    else if (num < 20) {
        words = teens[num - 10];
    }

    else if (num < 100) {
        let t = Math.floor(num / 10);
        let o = num % 10;

        words = tens[t];

        if (o > 0) {
            words = words + "-" + ones[o];
        }
    }

    else if (num < 1000) {
        let h = Math.floor(num / 100);
        let r = num % 100;

        words = ones[h] + " hundred";

        if (r > 0) {
            words = words + " and " + numberToWords(r);
        }
    }

    else {
        words = "Please enter a number up to 3 digits";
    }

    return words;
}

let number = prompt("Enter a number up to 3 digits");

number = Number(number);

if (number >= 0 && number <= 999) {
    document.write(numberToWords(number));
}
else {
    document.write("Invalid number");
}