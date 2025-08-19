// script.js
// ===== PART 1: JavaScript Basics =====
// Variables, conditionals, and user input handling

// DOM elements
const evaluateAgeBtn = document.getElementById('evaluateAge');
const ageOutput = document.getElementById('ageOutput');

// Event listener for age evaluation
evaluateAgeBtn.addEventListener('click', function() {
    const userAge = document.getElementById('userAge').value;
    
    // Input validation
    if (userAge === '') {
        ageOutput.innerHTML = 'Please enter your age.';
        ageOutput.style.color = '#ff6b6b';
        return;
    }
    
    const age = parseInt(userAge);
    let message;
    
    // Conditional logic
    if (age < 0) {
        message = 'Age cannot be negative!';
    } else if (age < 13) {
        message = 'You are a child.';
    } else if (age < 18) {
        message = 'You are a teenager.';
    } else if (age < 65) {
        message = 'You are an adult.';
    } else {
        message = 'You are a senior.';
    }
    
    ageOutput.innerHTML = `<span class="highlight">${message}</span>`;
    ageOutput.style.color = '#4fc3f7';
    
    console.log(`User age: ${age}, Evaluation: ${message}`);
});

// ===== PART 2: JavaScript Functions =====
// Reusable blocks of logic for common tasks

// Function to format text based on selected option
function formatText() {
    const input = document.getElementById('formatInput').value;
    const option = document.getElementById('formatOption').value;
    let result;
    
    if (option === 'uppercase') {
        result = input.toUpperCase();
    } else if (option === 'lowercase') {
        result = input.toLowerCase();
    } else {
        result = input.charAt(0).toUpperCase() + input.slice(1);
    }
    
    document.getElementById('formatOutput').innerHTML = 
        `<span class="highlight">Formatted text:</span> ${result}`;
        
    console.log(`Text formatting: Original="${input}", Formatted="${result}"`);
}

// Function to calculate total price with tax
function calculateTotal(price, quantity, taxRate = 0.1) {
    const subtotal = price * quantity;
    const tax = subtotal * taxRate;
    const total = subtotal + tax;
    
    return {
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2)
    };
}

// Event listeners for function demonstrations
document.getElementById('formatText').addEventListener('click', formatText);

document.getElementById('calculateTotal').addEventListener('click', function() {
    const price = parseFloat(document.getElementById('price').value);
    const quantity = parseInt(document.getElementById('quantity').value);
    
    if (isNaN(price) || isNaN(quantity) || price < 0 || quantity < 1) {
        document.getElementById('totalOutput').innerHTML = 'Please enter valid values.';
        return;
    }
    
    const total = calculateTotal(price, quantity);
    document.getElementById('totalOutput').innerHTML = 
        `<span class="highlight">Subtotal: $${total.subtotal}, Tax: $${total.tax}, Total: $${total.total}</span>`;
});

// ===== PART 3: JavaScript Loops =====
// Repetition and iteration for working with lists

// Function to generate multiplication table using for loop
function generateTable() {
    const number = parseInt(document.getElementById('tableNumber').value);
    let output = `<span class="highlight">Multiplication Table for ${number}:</span><br>`;
    
    // For loop example
    for (let i = 1; i <= 10; i++) {
        output += `${number} × ${i} = ${number * i}<br>`;
    }
    
    document.getElementById('tableOutput').innerHTML = output;
    console.log(`Generated multiplication table for ${number}`);
}

// Function to demonstrate while loop with countdown
function startCountdown() {
    let seconds = parseInt(document.getElementById('countdownStart').value);
    const countdownOutput = document.getElementById('countdownOutput');
    
    if (isNaN(seconds) || seconds < 1) {
        countdownOutput.innerHTML = 'Please enter a valid number of seconds.';
        return;
    }
    
    countdownOutput.innerHTML = '';
    
    // While loop example
    const countdownInterval = setInterval(() => {
        if (seconds > 0) {
            countdownOutput.innerHTML = `<span class="highlight">Countdown: ${seconds} seconds</span>`;
            seconds--;
        } else {
            countdownOutput.innerHTML = '<span class="highlight">Countdown complete!</span>';
            clearInterval(countdownInterval);
        }
    }, 1000);
}

// Event listeners for loop demonstrations
document.getElementById('generateTable').addEventListener('click', generateTable);
document.getElementById('startCountdown').addEventListener('click', startCountdown);

// ===== PART 4: DOM Manipulation =====
// Making a static page interactive with JavaScript

// Function to change title color
function changeTitleColor() {
    const title = document.querySelector('h1');
    title.style.color = title.style.color === 'rgb(255, 204, 0)' ? '#ff6b6b' : '#ffcc00';
    console.log("Title color changed");
}

// Function to create new DOM element
function createNewElement() {
    const newElement = document.createElement('div');
    newElement.className = 'dom-element';
    newElement.innerHTML = 'Newly created element! Click me to change color.';
    newElement.addEventListener('click', function() {
        changeElementColor(this);
    });
    document.getElementById('domContent').appendChild(newElement);
    console.log("New DOM element created");
}

// Function to toggle visibility of DOM elements
function toggleContentVisibility() {
    const elements = document.querySelectorAll('.dom-element');
    elements.forEach(element => {
        element.style.display = element.style.display === 'none' ? 'block' : 'none';
    });
    console.log("Toggled element visibility");
}

// Function to reset DOM to initial state
function resetDOM() {
    const domContent = document.getElementById('domContent');
    domContent.innerHTML = `
        <div class="dom-element">
            Click me to change my color!
        </div>
        <div class="dom-element">
            I'm also clickable!
        </div>
    `;
    
    // Reattach event listeners to the reset elements
    document.querySelectorAll('.dom-element').forEach(element => {
        element.addEventListener('click', function() {
            changeElementColor(this);
        });
    });
    
    console.log("DOM reset to initial state");
}

// Function to change element color
function changeElementColor(element) {
    const colors = ['#ff6b6b', '#4fc3f7', '#66bb6a', '#ffcc00', '#ab47bc'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    element.style.backgroundColor = randomColor;
    console.log(`Element color changed to: ${randomColor}`);
}

// Event listeners for DOM manipulation
document.getElementById('changeTitle').addEventListener('click', changeTitleColor);
document.getElementById('createElement').addEventListener('click', createNewElement);
document.getElementById('toggleVisibility').addEventListener('click', toggleContentVisibility);
document.getElementById('resetDOM').addEventListener('click', resetDOM);

// Initialize the page with event listeners for DOM elements
document.addEventListener('DOMContentLoaded', function() {
    console.log("JavaScript Learning Playground initialized");
    
    // Attach event listeners to initial DOM elements
    document.querySelectorAll('.dom-element').forEach(element => {
        element.addEventListener('click', function() {
            changeElementColor(this);
        });
    });
    
    // Generate initial multiplication table
    generateTable();
});