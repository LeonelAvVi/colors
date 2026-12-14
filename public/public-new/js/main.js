/* ==========================================================================
   Colors Spanish School (Spanish Colors) — Shared Scripts
   ========================================================================== */

(function () {
  var WHATSAPP_PHONE = "59175451699";

  // 0. Mobile Navigation Toggle
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 1. Dynamic "Tonight at Colors" & Interactive Weekly Schedule
  var weekData = {
    0: {
      day: "Sunday",
      short: "Latin American and Bolivian cinema",
      title: "Sunday: Latin American & Bolivian Cinema",
      desc: "We close the week with cinema and culture. Relax with good movies, popcorn, and a deep look at our identity.",
      img1: "images/week/sunday1.webp",
      img2: "images/week/sunday2.webp"
    },
    1: {
      day: "Monday",
      short: "Italian night",
      title: "Monday: Italian Night",
      desc: "Start the week with flavor: homemade pasta dishes accompanied by wine or Fernet in a warm and delicious evening.",
      img1: "images/week/monday1.webp",
      img2: "images/week/monday2.webp"
    },
    2: {
      day: "Tuesday",
      short: "Parlana: language exchange",
      title: "Tuesday: Parlana",
      desc: "A night to practice languages, make new friends, and connect with the world without leaving the hostel. All accents are welcome!",
      img1: "images/week/tuesday1.webp",
      img2: "images/week/tuesday2.webp"
    },
    3: {
      day: "Wednesday",
      short: "Bolivian night",
      title: "Wednesday: Bolivian Night",
      desc: "Discover the flavors and traditions of Bolivia with typical dishes, local drinks, and good company. Culture in every bite.",
      img1: "images/week/wednesday1.webp",
      img2: "images/week/wednesday2.webp"
    },
    4: {
      day: "Thursday",
      short: "Bachata and peceras",
      title: "Thursday: Bachata & Peceras",
      desc: "Learn to move to the rhythm of bachata and enjoy our peceras (large drinks to share). Rhythm and fun guaranteed!",
      img1: "images/week/thursday1.webp",
      img2: "images/week/thursday2.webp"
    },
    5: {
      day: "Friday",
      short: "Karaoke and ladies night",
      title: "Friday: Karaoke + Ladies Night",
      desc: "Sing your favorite songs, celebrate Friday, and enjoy special drinks for ladies. A night of laughter, voices, and party!",
      img1: "images/week/friday1.webp",
      img2: "images/week/friday2.webp"
    },
    6: {
      day: "Saturday",
      short: "Pizza rodizio, all you can eat",
      title: "Saturday: Pizza Rodizio",
      desc: "Eat all you want: assorted pizzas served non-stop on a delicious night perfect for sharing with new friends.",
      img1: "images/week/saturday1.webp",
      img2: "images/week/saturday2.webp"
    }
  };

  var todayIndex = new Date().getDay();
  var todayLabel = document.getElementById("todayLabel");
  var todayAct = document.getElementById("todayAct");

  if (todayLabel && weekData[todayIndex]) {
    todayLabel.textContent = weekData[todayIndex].day + " at Colors";
  }
  if (todayAct && weekData[todayIndex]) {
    todayAct.textContent = weekData[todayIndex].short;
  }

  var dayItems = document.querySelectorAll("#days li[data-d]");
  var weekMedia = document.querySelector(".week-media");
  var weekImg1 = document.getElementById("weekImg1");
  var weekImg2 = document.getElementById("weekImg2");
  var weekTitle = document.getElementById("weekTitle");
  var weekDesc = document.getElementById("weekDesc");
  var switchTimer = null;

  // Preload weekly images so transitions don't flicker
  Object.keys(weekData).forEach(function (k) {
    var i1 = new Image();
    i1.src = weekData[k].img1;
    var i2 = new Image();
    i2.src = weekData[k].img2;
  });

  function applyWeekContent(info) {
    if (weekImg1) {
      weekImg1.src = info.img1;
      weekImg1.alt = info.title + " — photo 1";
    }
    if (weekImg2) {
      weekImg2.src = info.img2;
      weekImg2.alt = info.title + " — photo 2";
    }
    if (weekTitle) weekTitle.textContent = info.title;
    if (weekDesc) weekDesc.textContent = info.desc;
  }

  function selectWeekDay(dayNum, instant) {
    var info = weekData[dayNum];
    if (!info) return;

    dayItems.forEach(function (item) {
      item.classList.toggle("now", Number(item.getAttribute("data-d")) === Number(dayNum));
    });

    if (instant || !weekMedia) {
      applyWeekContent(info);
      return;
    }

    if (switchTimer) clearTimeout(switchTimer);
    weekMedia.classList.add("is-switching");
    switchTimer = setTimeout(function () {
      applyWeekContent(info);
      requestAnimationFrame(function () {
        weekMedia.classList.remove("is-switching");
      });
    }, 220);
  }

  if (dayItems.length) {
    var weekOrder = [1, 2, 3, 4, 5, 6, 0];
    var currentPos = weekOrder.indexOf(todayIndex);
    if (currentPos === -1) currentPos = 0;

    selectWeekDay(weekOrder[currentPos], true);

    var autoTimer = null;
    function startWeekAuto() {
      stopWeekAuto();
      autoTimer = setInterval(function () {
        currentPos = (currentPos + 1) % weekOrder.length;
        selectWeekDay(weekOrder[currentPos], false);
      }, 2500);
    }

    function stopWeekAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    startWeekAuto();

    var weekSection = document.getElementById("week");
    if (weekSection) {
      weekSection.addEventListener("mouseenter", stopWeekAuto);
      weekSection.addEventListener("mouseleave", startWeekAuto);
    }

    dayItems.forEach(function (item) {
      var d = Number(item.getAttribute("data-d"));
      item.addEventListener("click", function () {
        currentPos = weekOrder.indexOf(d);
        selectWeekDay(d);
        startWeekAuto();
      });
      item.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          currentPos = weekOrder.indexOf(d);
          selectWeekDay(d);
          startWeekAuto();
        }
      });
    });
  }

  // 2. WhatsApp Reservation / Contact Form
  var sendBtn = document.getElementById("send");
  if (sendBtn) {
    sendBtn.addEventListener("click", function () {
      var nameInput = document.getElementById("n");
      var topicInput = document.getElementById("t");
      var msgInput = document.getElementById("m");

      var n = nameInput ? nameInput.value.trim() : "";
      var t = topicInput ? topicInput.value : "Spanish classes";
      var m = msgInput ? msgInput.value.trim() : "";

      var txt = "Hi, I'm " + (n || "a future student") + ". I'm interested in: " + t + "." + (m ? " " + m : "");
      window.open("https://wa.me/" + WHATSAPP_PHONE + "?text=" + encodeURIComponent(txt), "_blank", "noopener,noreferrer");
    });
  }
})();
