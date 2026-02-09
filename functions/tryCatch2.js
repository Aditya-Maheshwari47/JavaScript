try {
  console.log("Start of try block");
  console.log(num); // Error: num is not defined
  console.log("End of try block (this line won't run)");
} catch (err) {
  console.error("An error occurred:", err.message);
  // Output: An error occurred: num is not defined
}
console.log("Execution continues after the try...catch block");
