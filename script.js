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