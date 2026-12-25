/* Move the live ET clock and the community join section between the sidebar
   (desktop) and the pre-footer slots (mobile/tablet). Single DOM nodes, so the
   clock keeps running and the join section keeps its behaviour when moved. */
(function () {
  "use strict";

  var section = document.querySelector(".et-clock-section");
  var slot = document.getElementById("et-clock-mobile-slot");
  var community = document.querySelector(".sidebar-community");
  var communitySlot = document.getElementById("community-mobile-slot");
  var sidebar = document.querySelector(".sidebar");
  if (!section || !slot || !sidebar) return;

  var mq = window.matchMedia("(max-width: 900px)");

  function place() {
    if (mq.matches) {
      if (community && communitySlot && community.parentNode !== communitySlot) {
        communitySlot.appendChild(community);
      }
      if (section.parentNode !== slot) slot.appendChild(section);
      sidebar.classList.add("sidebar-mobile-collapsed");
    } else {
      if (community && community.parentNode !== sidebar) sidebar.appendChild(community);
      if (section.parentNode !== sidebar) sidebar.appendChild(section);
      sidebar.classList.remove("sidebar-mobile-collapsed");
    }
  }

  place();
  window.addEventListener("load", place);
  window.addEventListener("pageshow", place);
  window.addEventListener("resize", place);
  window.addEventListener("orientationchange", place);
  if (mq.addEventListener) mq.addEventListener("change", place);
  else if (mq.addListener) mq.addListener(place);

  // Safety net: guarantees the clock follows the layout even if a
  // browser suppresses media-query events (cheap parent check).
  setInterval(place, 1500);
})();
