let currentStep = 1;

    // NEXT BUTTON FUNCTION
    function next() {
        // Step 1 Validation Check
        if (currentStep === 1) {
            var text = document.getElementById("name").value;
            var email = document.getElementById("email").value;
            var date = document.getElementById("date").value;

            if (text === "" || email === "" || date === "") {
                alert("Kripya saari fields ko bharein!");
                return;
            }

            // Valid hone par step 2 par bhejo
            document.getElementById("step-1").classList.remove("active-step");
            currentStep = 2;
            document.getElementById("step-2").classList.add("active-step");
            
            // UI & Progress update
            document.getElementById("progressBar").style.width = "50%";
            document.getElementById("c2").classList.add("active");
            document.getElementById("btnBack").disabled = false;
        } 
        
        // Step 2 Validation Check
        else if (currentStep === 2) {
            var user = document.getElementById("username").value;
            var pass = document.getElementById("password").value;
            var cPass = document.getElementById("confirmPassword").value;

            if (user === "" || pass === "" || cPass === "") {
                alert("Kripya Step 2 ki saari fields bharein!");
                return;
            }

            // Valid hone par step 3 par bhejo
            document.getElementById("step-2").classList.remove("active-step");
            currentStep = 3;
            document.getElementById("step-3").classList.add("active-step");
            
            // UI & Progress update
            document.getElementById("progressBar").style.width = "100%";
            document.getElementById("c3").classList.add("active");
            document.getElementById("btnNext").innerText = "Submit";
        } 
        
        // Final Submit Button Action
        else if (currentStep === 3) {
            var otpVal = document.getElementById("otp").value;
            var captchaVal = document.getElementById("captcha").value;

            if (otpVal === "" || captchaVal === "") {
                alert("Kripya verification code bharein!");
                return;
            }
            alert("Form Successfully Submit Ho Gaya! 🎉");
        }
    }

    // BACK BUTTON FUNCTION
    function back() {
        if (currentStep === 2) {
            document.getElementById("step-2").classList.remove("active-step");
            currentStep = 1;
            document.getElementById("step-1").classList.add("active-step");
            
            document.getElementById("progressBar").style.width = "0%";
            document.getElementById("c2").classList.remove("active");
            document.getElementById("btnBack").disabled = true;
        } 
        else if (currentStep === 3) {
            document.getElementById("step-3").classList.remove("active-step");
            currentStep = 2;
            document.getElementById("step-2").classList.add("active-step");
            
            document.getElementById("progressBar").style.width = "50%";
            document.getElementById("c3").classList.remove("active");
            document.getElementById("btnNext").innerText = "Next";
        }
    }