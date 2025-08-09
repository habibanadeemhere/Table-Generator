var input = prompt("Enter a number:");

if (input === "" || input === null) {
    alert("Input is empty or canceled.");
} else {
    var number = input * 1;

    if (number == 0 && input !== "0") {
        alert("Invalid number entered.");
    } else {
        var table = [];

        for (var i = 1; i <= 10; i++) {
            var sent = number + " * " + i + " = " + (number * i);
            table.push(sent);
        }

        for (var j = 0; j < table.length; j++) {
            document.write("<div class='sent'>" + table[j] + "</div>");
        }
    }
}
















