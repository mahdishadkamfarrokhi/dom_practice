// STEP 0
// Why is this `errorEl` a null value?
const errorEl = document.querySelector(".error")
console.log(errorEl)

// STEP 1
// Establish an array called `data`, which contains the text from
// the 3 messages

// STEP 2
// Select the `.message-container` and clear out it's children

// STEP 3
// For each element in the `data` Array, create a `p` tag and add it to the
// `.message-container` element as a child, with the first element under the second
// and so on

// STEP 4
// Abstract the for loop into a function called `populateMessages`

// STEP 5
// Refactor the function into an "arrow" function

// STEP 6
// Establish a variable for the `#message-input`
// Establish a variable for the `#add-message-button`
// Recall the `errorEl` variable is already established

// STEP 7
// Define a new function that checks the text in the `#message-input` element
// If the content is less than 3 characters long, remove the `.hide` class from the `errorEl` element AND set `.disabled` property to `true` on the button
// If the content is 3 or more characters long, add the `.hide` class to the `errorEl` element AND set `.disabled` property to `false` on the button

// STEP 8
// Attach an "oninput" eventHandler to the `#message-input` element, using the above function as the callback

// STEP 9
// Define a new function that:
// A) Adds the current content of the `#message-input` element to the `data` Array
// B) Clears the current content of the `#message-input` element
// C) Calls the `populateMessages()` function
// D) Set `disabled` on button to `true`

// STEP 10
// Attach an "onclick" eventHandler to the `#add-message-button` element, using the above function as the callback
