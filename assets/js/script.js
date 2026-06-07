/* ==========================================
   E-WASTE AWARENESS WEBSITE - JAVASCRIPT
   Author: SWPD Micro Project
   Description: Form validation, Web3Forms submission, and navigation
   ========================================== */

// ==========================================
// MOBILE NAVIGATION TOGGLE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle")
  const navMenu = document.querySelector(".nav-menu")
  const hamburger = document.querySelector(".hamburger")

  // Toggle mobile menu on button click
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")

      // Animate hamburger to X
      if (navMenu.classList.contains("active")) {
        hamburger.style.background = "transparent"
        hamburger.style.transform = "rotate(45deg)"
      } else {
        hamburger.style.background = ""
        hamburger.style.transform = ""
      }
    })

    // Close menu when clicking on a link (mobile)
    const navLinks = document.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active")
        hamburger.style.background = ""
        hamburger.style.transform = ""
      })
    })

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
        navMenu.classList.remove("active")
        hamburger.style.background = ""
        hamburger.style.transform = ""
      }
    })
  }
})

// ==========================================
// CONTACT FORM HANDLING WITH WEB3FORMS
// ==========================================

/**
 * Web3Forms API endpoint - FREE form submission service
 * Form data will be sent to your email address
 * Sign up at https://web3forms.com to get your access key
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit"

// Replace this with your Web3Forms access key
// Get your FREE access key at: https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"

/**
 * Validates email format using regex
 * @param {string} email - The email address to validate
 * @returns {boolean} - True if email is valid, false otherwise
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Displays error message for a form field
 * @param {string} fieldId - The ID of the input field
 * @param {string} message - The error message to display
 */
function showError(fieldId, message) {
  const field = document.getElementById(fieldId)
  const errorElement = document.getElementById(fieldId + "Error")

  if (field && errorElement) {
    field.classList.add("error")
    errorElement.textContent = message
  }
}

/**
 * Clears error message for a form field
 * @param {string} fieldId - The ID of the input field
 */
function clearError(fieldId) {
  const field = document.getElementById(fieldId)
  const errorElement = document.getElementById(fieldId + "Error")

  if (field && errorElement) {
    field.classList.remove("error")
    errorElement.textContent = ""
  }
}

/**
 * Clears all error messages in the form
 */
function clearAllErrors() {
  clearError("name")
  clearError("email")
  clearError("message")
}

/**
 * Validates the contact form fields
 * @returns {boolean} - True if all fields are valid, false otherwise
 */
function validateForm() {
  let isValid = true
  clearAllErrors()

  // Get form field values
  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()
  const message = document.getElementById("message").value.trim()

  // Validate name (required, min 2 characters)
  if (!name) {
    showError("name", "Please enter your name")
    isValid = false
  } else if (name.length < 2) {
    showError("name", "Name must be at least 2 characters")
    isValid = false
  }

  // Validate email (required, valid format)
  if (!email) {
    showError("email", "Please enter your email address")
    isValid = false
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address")
    isValid = false
  }

  // Validate message (required, min 10 characters)
  if (!message) {
    showError("message", "Please enter your message")
    isValid = false
  } else if (message.length < 10) {
    showError("message", "Message must be at least 10 characters")
    isValid = false
  }

  return isValid
}

/**
 * Shows the loading state on the submit button
 */
function showLoading() {
  const btnText = document.querySelector(".btn-text")
  const btnLoading = document.querySelector(".btn-loading")
  const submitBtn = document.querySelector(".btn-submit")

  if (btnText && btnLoading && submitBtn) {
    btnText.style.display = "none"
    btnLoading.style.display = "inline"
    submitBtn.disabled = true
  }
}

/**
 * Hides the loading state on the submit button
 */
function hideLoading() {
  const btnText = document.querySelector(".btn-text")
  const btnLoading = document.querySelector(".btn-loading")
  const submitBtn = document.querySelector(".btn-submit")

  if (btnText && btnLoading && submitBtn) {
    btnText.style.display = "inline"
    btnLoading.style.display = "none"
    submitBtn.disabled = false
  }
}

/**
 * Shows success message after form submission
 */
function showSuccess() {
  const successMessage = document.getElementById("formSuccess")
  const errorMessage = document.getElementById("formError")
  const form = document.getElementById("contactForm")

  if (successMessage && errorMessage && form) {
    errorMessage.style.display = "none"
    successMessage.style.display = "flex"
    form.reset()
  }
}

/**
 * Shows error message after form submission failure
 */
function showFormError() {
  const successMessage = document.getElementById("formSuccess")
  const errorMessage = document.getElementById("formError")

  if (successMessage && errorMessage) {
    successMessage.style.display = "none"
    errorMessage.style.display = "flex"
  }
}

/**
 * Hides all form messages
 */
function hideMessages() {
  const successMessage = document.getElementById("formSuccess")
  const errorMessage = document.getElementById("formError")

  if (successMessage) successMessage.style.display = "none"
  if (errorMessage) errorMessage.style.display = "none"
}

/**
 * Submits the contact form data to Web3Forms
 * This is a FREE service that sends form data to your email
 * @param {Object} formData - The form data to submit
 */
async function submitForm(formData) {
  try {
    // Create form data object for Web3Forms
    const data = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: formData.name,
      email: formData.email,
      message: formData.message,
      subject: "New Contact Form Submission - E-Waste Awareness",
      from_name: "E-Waste Awareness Website",
    }

    // Make API request to Web3Forms
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    // Check if request was successful
    if (result.success) {
      showSuccess()
    } else {
      throw new Error(result.message || "Form submission failed")
    }
  } catch (error) {
    // Log error for debugging
    console.error("Form submission error:", error)

    // For demo purposes (if access key not set), show success
    if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
      console.log("Demo mode: Form data received:", formData)
      showSuccess()
    } else {
      showFormError()
    }
  }
}

// ==========================================
// FORM EVENT LISTENERS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    // Handle form submission
    contactForm.addEventListener("submit", async (event) => {
      // Prevent default form submission (page refresh)
      event.preventDefault()

      // Hide any existing messages
      hideMessages()

      // Validate form
      if (!validateForm()) {
        return
      }

      // Show loading state
      showLoading()

      // Collect form data
      const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim(),
        timestamp: new Date().toISOString(),
      }

      // Simulate small delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Submit form data
      await submitForm(formData)

      // Hide loading state
      hideLoading()
    })

    // Clear errors on input focus
    const inputs = contactForm.querySelectorAll(".form-input")
    inputs.forEach((input) => {
      input.addEventListener("focus", function () {
        clearError(this.id)
        hideMessages()
      })
    })
  }
})

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]')

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href")

      if (targetId !== "#") {
        event.preventDefault()
        const targetElement = document.querySelector(targetId)

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      }
    })
  })
})

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  if ("IntersectionObserver" in window) {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    }, observerOptions)

    // Observe cards and sections for animation
    const animatedElements = document.querySelectorAll(
      ".stat-card, .link-card, .type-card, .impact-card, .process-step, .material-card, .tip-card, .faq-item",
    )

    animatedElements.forEach((element) => {
      element.style.opacity = "0"
      element.style.transform = "translateY(20px)"
      element.style.transition = "opacity 0.5s ease, transform 0.5s ease"
      observer.observe(element)
    })
  }
})

// ==========================================
// SCROLL ANIMATIONS (IMPROVED)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = entry.target.parentElement.querySelectorAll(".animate-in")
            const index = Array.from(siblings).indexOf(entry.target)
            setTimeout(() => {
              entry.target.classList.add("visible")
            }, Math.min(index * 80, 400))
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )

    document.querySelectorAll(".animate-in").forEach((el) => observer.observe(el))
  } else {
    document.querySelectorAll(".animate-in").forEach((el) => el.classList.add("visible"))
  }
})

console.log("GreenCircuit — Designed & Developed by Mantra Riziya")