function processOrders(orders) {
    let totalRevenue = 0;
    let successfulOrders = 0;
    let processedOrders = 0;
    let skipped = 0;
    let stockFail = 0;

    for (let i = 0; i < orders.length; i++) {

        if (
            orders[i].status == "cancelled" ||
            orders[i].status == "invalid" ||
            orders[i].stockAvailable == false
        ) {

            skipped++;

            if (orders[i].stockAvailable == false) {
                stockFail++;
            }

            if (skipped == 3 || stockFail == 3) {
                console.log("System stopped due to critical failure");
                break;
            }

            continue;
        }

        totalRevenue += orders[i].amount;
        successfulOrders++;
        processedOrders++;

        skipped = 0;
    }

    console.log("Total Revenue:", totalRevenue);
    console.log("Successful Orders:", successfulOrders);
    console.log("Processed Orders:", processedOrders);
}

let orders = [
    { id: 1, status: "valid", stockAvailable: true, amount: 200 },
    { id: 2, status: "cancelled", stockAvailable: true, amount: 150 },
    { id: 3, status: "valid", stockAvailable: false, amount: 300 },
    { id: 4, status: "valid", stockAvailable: true, amount: 100 },
    { id: 5, status: "invalid", stockAvailable: true, amount: 250 },
    { id: 6, status: "valid", stockAvailable: false, amount: 400 },
    { id: 7, status: "valid", stockAvailable: false, amount: 500 }
];

processOrders(orders);


// Check if Array is Sorted
function isSorted(arr) {

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }

    return true;
}

console.log(isSorted([1, 2, 3, 4]));
console.log(isSorted([1, 5, 3, 4]));

// Return Numbers Greater Than a Value
function greaterThan(arr, value) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > value) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(greaterThan([3, 8, 1, 10, 5, 7], 5));