// // $(function() {

// //   $("#contactForm input,#contactForm textarea").jqBootstrapValidation({
// //     preventSubmit: true,
// //     submitError: function($form, event, errors) {
// //       // additional error messages or events
// //     },
// //     submitSuccess: function($form, event) {
// //       event.preventDefault(); // prevent default submit behaviour
// //       // get values from FORM
// //       var name = $("input#name").val();
// //       var email = $("input#email").val();
// //       var phone = $("input#phone").val();
// //       var message = $("textarea#message").val();
// //       var firstName = name; // For Success/Failure Message
// //       // Check for white space in name for Success/Fail message
// //       if (firstName.indexOf(' ') >= 0) {
// //         firstName = name.split(' ').slice(0, -1).join(' ');
// //       }
// //       $this = $("#sendMessageButton");
// //       $this.prop("disabled", true); // Disable submit button until AJAX call is complete to prevent duplicate messages
// //       $.ajax({
// //         url: "././mail/contact_me.php",
// //         type: "POST",
// //         data: {
// //           name: name,
// //           phone: phone,
// //           email: email,
// //           message: message
// //         },
// //         cache: false,
// //         success: function() {
// //           // Success message
// //           $('#success').html("<div class='alert alert-success'>");
// //           $('#success > .alert-success').html("<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;")
// //             .append("</button>");
// //           $('#success > .alert-success')
// //             .append("<strong>Your message has been sent. </strong>");
// //           $('#success > .alert-success')
// //             .append('</div>');
// //           //clear all fields
// //           $('#contactForm').trigger("reset");
// //         },
// //         error: function() {
// //           // Fail message
// //           $('#success').html("<div class='alert alert-danger'>");
// //           $('#success > .alert-danger').html("<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;")
// //             .append("</button>");
// //           $('#success > .alert-danger').append($("<strong>").text("Sorry " + firstName + ", it seems that my mail server is not responding. Please try again later!"));
// //           $('#success > .alert-danger').append('</div>');
// //           //clear all fields
// //           $('#contactForm').trigger("reset");
// //         },
// //         complete: function() {
// //           setTimeout(function() {
// //             $this.prop("disabled", false); // Re-enable submit button when AJAX call is complete
// //           }, 1000);
// //         }
// //       });
// //     },
// //     filter: function() {
// //       return $(this).is(":visible");
// //     },
// //   });

// //   $("a[data-toggle=\"tab\"]").click(function(e) {
// //     e.preventDefault();
// //     $(this).tab("show");
// //   });
// // });

// // /*When clicking on Full hide fail/success boxes */
// // $('#name').focus(function() {
// //   $('#success').html('');
// // });














// document.getElementById("contactForm").addEventListener("submit", async function (e) {
//   e.preventDefault();

//   const form = e.target;
//   const successMessage = document.getElementById("success-message");
//   successMessage.textContent = ""; // clear previous message

//   let isValid = true;
//   form.querySelectorAll(".error-message").forEach(msg => msg.textContent = "");

//   const fields = [
//     { name: "name", message: "Please enter your name." },
//     { name: "email", message: "Please enter your email address." },
//     { name: "phone", message: "Please enter your phone number." },
//     { name: "message", message: "Please enter your message." },
//   ];

//   fields.forEach(field => {
//     const input = form.querySelector(`[name="${field.name}"]`);
//     const errorMsg = input.parentElement.querySelector(".error-message");
//     if (!input.value.trim()) {
//       errorMsg.textContent = field.message;
//       isValid = false;
//     }
//   });

//   if (!isValid) return;

//   // Create form data
//   const formData = new FormData(form);

//   try {
//     const res = await fetch("https://formsubmit.co/ajax/belayzeleke1888@gmail.com", {
//       method: "POST",
//       headers: {
//         'Accept': 'application/json'
//       },
//       body: formData
//     });

//     if (res.ok) {
//       successMessage.textContent = "Your message has been sent.";
//       form.reset();
//     } else {
//       successMessage.textContent = "Failed to send message. Please try again.";
//       successMessage.style.color = "red";
//     }
//   } catch (err) {
//     successMessage.textContent = "Something went wrong. Please try again later.";
//     successMessage.style.color = "red";
//   }
// });

















document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = e.target;
  const successContainer = document.getElementById("success-message");
  const successText = document.getElementById("success-text");
  const closeBtn = document.getElementById("close-success");

  // Reset styles and text
  successContainer.style.display = "none";
  successText.textContent = "";
  successContainer.style.backgroundColor = "#e6f9e6";
  successContainer.style.color = "#2e7d32";
  successContainer.style.border = "1px solid #2e7d32";

  // Clear any previous field errors
  form.querySelectorAll(".error-message").forEach(msg => msg.textContent = "");

  let isValid = true;
  const fields = [
    { name: "name", message: "Please enter your name." },
    { name: "email", message: "Please enter your email address." },
    { name: "phone", message: "Please enter your phone number." },
    { name: "message", message: "Please enter your message." },
  ];

  fields.forEach(field => {
    const input = form.querySelector(`[name="${field.name}"]`);
    const errorMsg = input.parentElement.querySelector(".error-message");
    if (!input.value.trim()) {
      errorMsg.textContent = field.message;
      isValid = false;
    }
  });

  if (!isValid) return;

  const formData = new FormData(form);

  try {
    const res = await fetch("https://formsubmit.co/ajax/belayzeleke1888@gmail.com", {
      method: "POST",
      headers: { 'Accept': 'application/json' },
      body: formData
    });

    if (res.ok) {
      successText.textContent = "Your message has been sent.";
      successContainer.style.display = "block";
      form.reset();
    } else {
      successText.textContent = "Failed to send message. Please try again.";
      successContainer.style.display = "block";
      successContainer.style.backgroundColor = "#fdecea";
      successContainer.style.color = "#b71c1c";
      successContainer.style.border = "1px solid #b71c1c";
    }
  } catch (err) {
    successText.textContent = "Something went wrong. Please try again later.";
    successContainer.style.display = "block";
    successContainer.style.backgroundColor = "#fdecea";
    successContainer.style.color = "#b71c1c";
    successContainer.style.border = "1px solid #b71c1c";
  }

  // Handle close (X) button
  closeBtn.addEventListener("click", () => {
    successContainer.style.display = "none";
  });
});

