// Mortgage Calculator JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('mortgageForm');
    const monthlyPaymentDisplay = document.getElementById('monthlyPayment');
    
    // Add event listener for form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // Get input values
        const homePrice = parseFloat(document.getElementById('homePrice').value);
        const downPayment = parseFloat(document.getElementById('downPayment').value);
        const loanYears = parseFloat(document.getElementById('loanYears').value);
        const interestRate = parseFloat(document.getElementById('interestRate').value);
        
        // Validate inputs
        if (isNaN(homePrice) || isNaN(downPayment) || isNaN(loanYears) || isNaN(interestRate)) {
            alert('Please enter valid numbers for all fields.');
            return;
        }
        
        if (homePrice <= 0 || downPayment < 0 || loanYears <= 0 || interestRate < 0) {
            alert('Please enter positive values for all fields.');
            return;
        }
        
        if (downPayment >= homePrice) {
            alert('Down payment must be less than home price.');
            return;
        }
        
        // Calculate monthly payment
        const monthlyPayment = calculateMonthlyPayment(homePrice, downPayment, loanYears, interestRate);
        
        // Display result
        monthlyPaymentDisplay.textContent = formatCurrency(monthlyPayment);
        
        // Add animation effect
        monthlyPaymentDisplay.style.transform = 'scale(1.1)';
        setTimeout(() => {
            monthlyPaymentDisplay.style.transform = 'scale(1)';
        }, 200);
    });
    
    // Function to calculate monthly mortgage payment
    function calculateMonthlyPayment(homePrice, downPayment, loanYears, interestRate) {
        // Calculate loan amount
        const loanAmount = homePrice - downPayment;
        
        // Convert annual interest rate to monthly rate
        const monthlyRate = interestRate / 100 / 12;
        
        // Calculate number of monthly payments
        const numberOfPayments = loanYears * 12;
        
        // Handle case where interest rate is 0
        if (monthlyRate === 0) {
            return loanAmount / numberOfPayments;
        }
        
        // Calculate monthly payment using the standard mortgage formula
        // M = P [ r(1 + r)^n ] / [ (1 + r)^n - 1 ]
        const monthlyPayment = loanAmount * 
            (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        
        return monthlyPayment;
    }
    
    // Function to format currency
    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }
    
    // Add real-time calculation as user types (optional enhancement)
    const inputs = form.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Only calculate if all fields have values
            const allFilled = Array.from(inputs).every(input => input.value.trim() !== '');
            if (allFilled) {
                const homePrice = parseFloat(document.getElementById('homePrice').value);
                const downPayment = parseFloat(document.getElementById('downPayment').value);
                const loanYears = parseFloat(document.getElementById('loanYears').value);
                const interestRate = parseFloat(document.getElementById('interestRate').value);
                
                // Only calculate if all values are valid
                if (!isNaN(homePrice) && !isNaN(downPayment) && !isNaN(loanYears) && !isNaN(interestRate) &&
                    homePrice > 0 && downPayment >= 0 && loanYears > 0 && interestRate >= 0 &&
                    downPayment < homePrice) {
                    
                    const monthlyPayment = calculateMonthlyPayment(homePrice, downPayment, loanYears, interestRate);
                    monthlyPaymentDisplay.textContent = formatCurrency(monthlyPayment);
                }
            }
        });
    });
    
    // Add input validation styling
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            const value = parseFloat(this.value);
            if (this.value.trim() !== '' && (isNaN(value) || value < 0)) {
                this.style.borderColor = '#ff6b6b';
            } else {
                this.style.borderColor = '#e1e5e9';
            }
        });
    });
});
