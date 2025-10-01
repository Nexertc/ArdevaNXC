
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('✅ Service Worker terdaftar:', reg.scope))
        .catch(err => console.error('❌ Gagal daftar Service Worker:', err));
    }

    let deferredPrompt;
    const installBtn = document.getElementById('installBtn');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.style.display = 'block';

      installBtn.addEventListener('click', () => {
        installBtn.style.display = 'none';
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            console.log('✅ User menerima install');
          } else {
            console.log('❌ User batal install');
          }
          deferredPrompt = null;
        });
      });
    });



    function toggleMenu() {
      document.getElementById("sideMenu").classList.toggle("active");
      document.getElementById("overlay").classList.toggle("active");
    }



  window.addEventListener("load", () => {
    const savedScroll = sessionStorage.getItem("scrollY");
    if (savedScroll) {
      window.scrollTo(0, parseInt(savedScroll));
    }
  });

  function saveScrollAndGo(url) {
    sessionStorage.setItem("scrollY", window.scrollY);
    window.location.href = url;
  }

  const btns = document.querySelectorAll(".installBtn, .btn1, .btn2, .btn3");
  btns.forEach(btn => {
    const originalOnclick = btn.getAttribute("onclick");
    if (originalOnclick) {
      btn.setAttribute("onclick", `saveScrollAndGo('${originalOnclick.match(/'(.*)'/)[1]}')`);
    }
  });


  
