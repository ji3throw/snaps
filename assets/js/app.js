(function () {
  "use strict";

  var rot = document.documentElement;
  var visor = Array.prototype.slice.call(document.querySelectorAll(".visa"));

  function ga(visa) {
    if (!visa) return;
    visor.forEach(function (v) { v.classList.remove("vald"); });
    history.replaceState(null, "", "#" + visa.id);
    visa.scrollIntoView({ block: "start" });
    // starta om stämpel-animationen även om samma visa väljs igen
    void visa.offsetWidth;
    visa.classList.add("vald");
  }

  /* Kermit väljer en slumpad visa (aldrig samma som nu) */
  var kermit = document.querySelector("[data-kermit]");
  if (kermit) {
    kermit.addEventListener("click", function () {
      if (!visor.length) return;
      var nu = location.hash.slice(1);
      var val = visor.filter(function (v) { return v.id !== nu; });
      if (!val.length) val = visor;
      ga(val[Math.floor(Math.random() * val.length)]);
    });
  }

  /* Hoppa till visa nummer X */
  var hoppa = document.querySelector("[data-hoppa]");
  if (hoppa) {
    hoppa.addEventListener("submit", function (e) {
      e.preventDefault();
      var falt = hoppa.elements.nr;
      var visa = document.getElementById("visa-" + parseInt(falt.value, 10));
      if (visa) {
        falt.value = "";
        falt.blur();
        ga(visa);
      } else {
        hoppa.classList.remove("fel");
        void hoppa.offsetWidth;
        hoppa.classList.add("fel");
      }
    });
  }

  /* Släck/tänd lampan */
  var lampa = document.querySelector("[data-lampa]");
  var morkFraga = window.matchMedia("(prefers-color-scheme: dark)");

  function arMorkt() {
    var t = rot.dataset.tema;
    return t ? t === "mork" : morkFraga.matches;
  }

  function uppdateraLampa() {
    var mork = arMorkt();
    lampa.textContent = mork ? "Tänd lampan" : "Släck lampan";
    lampa.setAttribute("aria-pressed", String(mork));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = mork ? "#13231a" : "#f4ecda";
  }

  if (lampa) {
    lampa.addEventListener("click", function () {
      var nytt = arMorkt() ? "ljus" : "mork";
      rot.dataset.tema = nytt;
      try { localStorage.setItem("tema", nytt); } catch (e) {}
      uppdateraLampa();
    });
    if (morkFraga.addEventListener) morkFraga.addEventListener("change", uppdateraLampa);
    uppdateraLampa();
  }
  /* Dela med bordsgrannen: QR-kod, delningsmenyn eller kopiera länken */
  var dela = document.querySelector("[data-dela]");
  var info = window.SNAPSBOK || { url: location.href.split("#")[0], titel: document.title };
  if (dela && typeof dela.showModal === "function") {
    var skicka = dela.querySelector("[data-dela-skicka]");
    var kopiera = dela.querySelector("[data-dela-kopiera]");

    Array.prototype.forEach.call(document.querySelectorAll("[data-dela-oppna]"), function (k) {
      k.addEventListener("click", function () {
        kopiera.textContent = "Kopiera länken";
        dela.showModal();
      });
    });

    // klick utanför kortet stänger
    dela.addEventListener("click", function (e) {
      if (e.target === dela) dela.close();
    });

    if (navigator.share) {
      skicka.hidden = false;
      skicka.addEventListener("click", function () {
        navigator.share({ title: info.titel, text: "Här är snapsboken!", url: info.url }).catch(function () {});
      });
    }

    kopiera.addEventListener("click", function () {
      function klart() { kopiera.textContent = "Kopierad!"; }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(info.url).then(klart, function () { reserv(); klart(); });
      } else {
        reserv();
        klart();
      }
    });

    function reserv() {
      var t = document.createElement("textarea");
      t.value = info.url;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(t);
    }
  } else {
    // mycket gamla webbläsare: använd telefonens egen delning eller visa länken
    Array.prototype.forEach.call(document.querySelectorAll("[data-dela-oppna]"), function (k) {
      k.addEventListener("click", function () {
        if (navigator.share) navigator.share({ title: info.titel, url: info.url }).catch(function () {});
        else window.prompt("Kopiera länken:", info.url);
      });
    });
  }
})();
