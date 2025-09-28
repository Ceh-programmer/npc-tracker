/*
    app.js

*/
function renderNPCs(npcList) {
    const container = document.getElementById("npc-cards");
    container.innerHTML = "";

    if (npcList.length === 0) {
      container.innerHTML = "<p>No NPCs to display. Try a new search or click 'Show All'.</p>";
      return;
    }

    npcList.forEach((npc) => {
      const card = document.createElement("article");
      card.classList.add("npc-card");
      card.innerHTML = `
        <h2 class="npc-name" data-id="${npc.id}">${npc.name}</h2>
        <img src="${npc.image}" alt="Portrait of ${npc.name}" />
        <p><strong>Profession:</strong> ${npc.profession}</p>
        <p><strong>Alignment:</strong> ${npc.alignment}</p>
        <p><strong>Race:</strong> ${npc.race}</p>
        <p><strong>Gender:</strong> ${npc.gender}</p>
        <p><strong>Location:</strong> ${npc.location}</p>
        <p><strong>Association:</strong> ${npc.association}</p>
        <p><strong>Status:</strong> ${npc.status}</p>
        <p><strong>Notes:</strong> ${npc.notes}</p>
      `;
      container.appendChild(card);

      const npcName = card.querySelector(".npc-name");
      npcName.addEventListener("click", () => {
        const msgBox = document.getElementById("message-box");
        msgBox.textContent = `${npc.name}: ${npc.race} ${npc.profession}`;
        msgBox.classList.remove("hidden");

        setTimeout(() => {
          msgBox.classList.add("hidden");
        }, 3000);
      })
    });
  }

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM is ready!");

    const searchInput = document.getElementById("npc-search");
    const showAllButton = document.getElementById("show-all");
    const clearAllButton = document.getElementById("clear-all");
    const campToggle = document.getElementById("toggle-camp");

    searchInput.addEventListener("input", (event) => {
      const searchTerm = event.target.value;
      const results = npc.searchNpcs(searchTerm);
      renderNPCs(results);
    });
    showAllButton.addEventListener("click", () => {
      searchInput.value = "";
      renderNPCs(npc.getNpcs());
    });
    clearAllButton.addEventListener("click", () => {
      searchInput.value = "";
      renderNPCs([]);
    });
    campToggle.addEventListener("click", () => {
      document.body.classList.toggle("camp-mode");

      if (document.body.classList.contains("camp-mode")) {
        campToggle.innerHTML = '<i class="fa-solid fa-shoe-prints"></i> Travel Mode';
        } else {
    campToggle.innerHTML = '<i class="fa-solid fa-fire"></i> Camp Mode';
        }
    });
});