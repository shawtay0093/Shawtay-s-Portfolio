//===================Toggle Icon Navbar=============
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
}

//===================== scroll sections active link======================
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach( sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if(top >= offset && top < offset + height){
      navLinks.forEach(links => {
        links.classList.remove('active');
        document.querySelector('header nav a[href*=' + id +']').classList.add('active')
      });
    };
  });

  //==============Sticky Navbar==================
  let header = document.querySelector('header');

  header.classList.toggle('sticky' , window.scrollY > 100);


  //===================Remove toggle icon and Navbar when click navbar link (scroll)=============
  menuIcon.classList.remove('bx-x');
  navbar.classList.remove('active');
};


// ================scroll reveal==============
ScrollReveal({
  //reset : true,
  distance : '80px',
  duration : 2000,
  delay : 200
});

ScrollReveal().reveal('.home-content, .heading', { origin :'top'});
ScrollReveal().reveal('.home-img, .skills-container , .projects-box, .contact form', { origin : 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin :'left'});
ScrollReveal().reveal('.home-content p, .about-content', { origin :'right'});


// =================typed js======================
const typed = new Typed('.multiple-text',{
  strings : ['Front-End Developer', 'MERN Stack Engineer', 'GenAI Enthusiast', 'A Strong DSA Problem Solver', 'Effective Communicator'],
  typeSpeed : 100,
  backSpeed : 100,
  backDelay : 1000,
  loop : true
});

// ===============================================
// New Contact Form Submission Logic taken from gpt but i understand how it works.
// ===============================================

window.onload = function() {
    // Select the form and the message area using their IDs
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', function(event) {
            // 1. Prevent the default browser form submission (page refresh)
            event.preventDefault(); 

            // Basic Client-Side Validation check
            let allFieldsValid = true;
            contactForm.querySelectorAll('input[required], textarea[required]').forEach(input => {
                // Check if the field is empty after trimming whitespace
                if (!input.value.trim()) {
                    allFieldsValid = false;
                }
            });

            if (!allFieldsValid) {
                // Use the colors defined in your CSS if possible, or use hex/rgb
                formMessage.textContent = 'Please fill out all required fields!';
                formMessage.style.color = '#ff6b6b'; // Red color for error
                return; // Stop execution if validation fails
            }

            // 2. Show user feedback while sending
            formMessage.textContent = 'Sending message... Please wait.';
            formMessage.style.color = '#4D9DE0'; // Using the main-color equivalent

            const form = event.target;
            const data = new FormData(form);
            
            // 3. Use Fetch API to send data to Formsubmit.co
            fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    formMessage.textContent = 'Message Sent Successfully! Swati will be in touch soon.';
                    formMessage.style.color = '#7bed9f'; // Green color for success
                    form.reset(); // Clear form fields on success
                } else {
                    // Handle server-side failure or FormSubmit issue
                    formMessage.textContent = 'Oops! There was an issue sending your message. Please try again or use the email link.';
                    formMessage.style.color = '#ff6b6b';
                }
            })
            .catch(error => {
                // Handle network/connection failure
                console.error('Submission Error:', error);
                formMessage.textContent = 'Network Error: Could not connect to the server.';
                formMessage.style.color = '#ff6b6b';
            });
        });
    }
};


 // --- 5. Image Protection: Disable Right-Click Menu on the Image ---
        const profilePicContainer = document.querySelector('.my-profile-pic');
        if (profilePicContainer) {
            profilePicContainer.addEventListener('contextmenu', function(event) {
                // This prevents the browser's context menu (the right-click menu) from appearing.
                event.preventDefault();
                console.log('Right-click disabled on profile picture for protection.');

                // Optional: Show a subtle message to the user that saving is disabled.
                // You would need a separate modal/message box for this, as alert() is forbidden.
            });
        }