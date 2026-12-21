//for toggling dark/light modes
const toggleSwitch = document.querySelector('#flexSwitchCheckDefault');
const page = document.querySelector('#page');
const currentTheme = localStorage.getItem('theme');

// Check if there's a saved theme preference
if (currentTheme === 'dark') {
  document.body.classList.add('dark-mode');
  toggleSwitch.checked = true;
}
// Event listener for the toggle switch
toggleSwitch.addEventListener('change', function () {
  if (toggleSwitch.checked) {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
  }
});

//language dropdown change to selected language
const languageButton = document.getElementById("languageDropdown");

document.querySelectorAll(".dropdown-item").forEach(item => {
    item.addEventListener("click", function (event) {
        event.preventDefault();
      //change button text to selected language
        languageButton.textContent = this.textContent;
        //Change page text to selected language using JSON file
        changeLanguage(this.textContent);

    });
}
);


//selector to change text content based on JSON file
const languages = {
    "English": "en.json",
    "Español": "es.json"
};
function changeLanguage(language) {
   const file = languages[language];

 
    fetch(file)
    .then(response => response.json())
    .then(data => {
      document.querySelectorAll("[data-i18n]").forEach(element => {
  const key = element.getAttribute("data-i18n");
  const translation = getTranslation(data, key);

  if (!translation) {
    return;
  }

  if (element.tagName === "TEXTAREA" || element.tagName === "INPUT") {
    element.placeholder = translation;
  } else {
    element.textContent = translation;
  }
});
      });

  // to retrieve nested values from the JSON file
function getTranslation(data, key) {
  return key
    .split(".")
    .reduce((current, part) => current?.[part], data);
}
}


// Contact popover
const contactButton = document.querySelector('#contactButton');
const contactOverlay = document.querySelector('#contactOverlay');
const contactPopover = document.querySelector('#contactPopover');
const closeContact = document.querySelector('#closeContact');

function openContact() {
  contactPage.style.display = 'block';
successMessage.style.display = 'none';
errorMessage.style.display = 'none';
    contactOverlay.style.display = 'flex';
}

function closeContactPopover() {
    contactOverlay.style.display = 'none';
}

contactButton.addEventListener('click', openContact);

closeContact.addEventListener('click', closeContactPopover);

// Close when clicking outside the panel
contactOverlay.addEventListener('click', function(event) {
    if (!contactPopover.contains(event.target)) {
        closeContactPopover();
    }
});

// Close with Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      form.reset();
        closeContactPopover();
    }
});


    document.querySelector('#cancelContact').addEventListener('click', () => {
    form.reset();
    closeContactPopover();
});

document.querySelector('#thankYou').addEventListener('click', () => {
    form.reset();
    closeContactPopover();
});



//submit contact form
const errorMessage = document.querySelector('#errorMessage');
const successMessage = document.querySelector('#successMessage');
const contactPage = document.querySelector('.contactpage');
const submitButton = document.querySelector('#submitContact');
const form = document.querySelector('#contactForm');

form.addEventListener('submit', submitMessage);

async function submitMessage(event) {
    event.preventDefault();

    const formData = new FormData(form);

    try {
      submitButton.disabled = true;
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            form.reset();
            errorMessage.style.display = 'none';
            contactPage.style.display = 'none';
            successMessage.style.display = 'block';
        } else {
            
            errorMessage.style.display = 'block';
        }

    } catch (error) {
        console.error('Submission error:', error);
        errorMessage.style.display = 'block';
    } finally {
        
        submitButton.disabled = false;
    }
}
