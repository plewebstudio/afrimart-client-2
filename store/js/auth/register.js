// const registerButton = document.getElementById("registerButton");

// registerButton.addEventListener("click", async () => {
//   const username = document.getElementById("username").value;
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;

//   const data = { username, email, password };

//   // Disable button and show spinner
//   registerButton.disabled = true;
//   registerButton.innerHTML = `<span class="spinner"></span> Registering...`;

//   try {
//     const response = await fetch(
//       "https://afrimart-backend-2lrr.onrender.com/api/v1/auth/register",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(data),
//       }
//     );

//     if (response.ok) {
//       const result = await response.json();
//       localStorage.setItem("token", result.token);

//       document.getElementById("username").value = "";
//       document.getElementById("email").value = "";
//       document.getElementById("password").value = "";

//       // Open the popup without a timer
//       Swal.fire({
//         title: "Registration Successful!",
//         html: `
//     <div style="font-family: 'Segoe UI', sans-serif; color: #333; text-align: center; padding: 10px;">
//       <h2 style="margin: 0; font-size: 1.8rem; color: #5a67d8;">Check Your Email</h2>
//       <p style="margin: 10px 0; font-size: 1rem;">
//         We've sent a verification otp to your email. Please check your inbox and complete your registration.
//       </p>
//     </div>
//   `,
//         icon: "success",
//         showConfirmButton: false,
//       });

//       // Now, set a delay before starting the auto-close timer.
//       setTimeout(() => {
//         localStorage.setItem("email", result.user.email);
//         Swal.close();
//         window.location.href = "/verify.html";
//       }, 3000);
//     } else {
//       const error = await response.json();
//       Swal.fire({
//         title: "Register failed",
//         text: error.message,
//         icon: "error",
//         showConfirmButton: false,
//         timer: 2000,
//       });
//     }
//   } catch (err) {
//     Swal.fire({
//       title: "Register failed",
//       text: err.message,
//       icon: "error",
//       showConfirmButton: false,
//       timer: 2000,
//     });
//   } finally {
//     // Revert button to original state
//     registerButton.disabled = false;
//     registerButton.innerHTML = "Register";
//   }
// });

const registerButton = document.getElementById("registerButton");

registerButton.addEventListener("click", async () => {
  const usernameInput = document.getElementById("username");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Clear previous error styles
  usernameInput.classList.remove("error-border");
  emailInput.classList.remove("error-border");

  // Frontend validation
  if (!username || !email || !password) {
    Swal.fire({
      title: "Missing Fields",
      text: "Please fill in all fields before registering.",
      icon: "warning",
      timer: 2000,
      showConfirmButton: false,
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Swal.fire({
      title: "Invalid Email",
      text: "Please enter a valid email address.",
      icon: "warning",
      timer: 2000,
      showConfirmButton: false,
    });
    return;
  }

  const data = { username, email, password };

  // Disable button and show spinner
  registerButton.disabled = true;
  registerButton.innerHTML = `<span class="spinner"></span> Registering...`;

  try {
    const response = await fetch(
      "https://afrimart-backend-2lrr.onrender.com/api/v1/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const result = await response.json();

    if (response.ok) {
      localStorage.setItem("token", result.token);

      usernameInput.value = "";
      emailInput.value = "";
      passwordInput.value = "";

      Swal.fire({
        title: "Registration Successful!",
        html: `
        <div style="font-family: 'Segoe UI', sans-serif; color: #333; text-align: center; padding: 10px;">
          <h2 style="margin: 0; font-size: 1.8rem; color: #5a67d8;">Check Your Email</h2>
          <p style="margin: 10px 0; font-size: 1rem;">
            We've sent a verification OTP to your email. Please check your inbox and complete your registration.
          </p>
        </div>
      `,
        icon: "success",
        showConfirmButton: false,
      });

      setTimeout(() => {
        localStorage.setItem("email", result.user.email);
        Swal.close();
        window.location.href = "/verify.html";
      }, 3000);
    } else {
      // Highlight the input field based on error
      if (result.message.includes("email")) {
        emailInput.classList.add("error-border");
      } else if (result.message.includes("username")) {
        usernameInput.classList.add("error-border");
      }

      Swal.fire({
        title: "Register failed",
        text: result.message || "An unexpected error occurred.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  } catch (err) {
    Swal.fire({
      title: "Register failed",
      text: err.message || "An unexpected error occurred.",
      icon: "error",
      showConfirmButton: false,
      timer: 2000,
    });
  } finally {
    registerButton.disabled = false;
    registerButton.innerHTML = "Register";
  }
});
