function showValues(...values) {
    console.log("Values received:");

    values.forEach((value, index) => {
        console.log(`Value ${index + 1}: ${value}`);
    });
}


showValues(10, 20, 30, 40, 50);