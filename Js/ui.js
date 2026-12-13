const UI = {
  updateHeader(game) {
    document.getElementById("money").textContent = this.formatMoney(game.money);
    document.getElementById("date").textContent = `Bulan ${game.month} - Hari ${game.day}`;
    document.getElementById("reputation").textContent = game.reputation;
  },

  renderRooms(game) {
    const container = document.getElementById("rooms-container");
    container.innerHTML = "";

    game.rooms.forEach(room => {
      const card = document.createElement("div");
      card.className = `room-card ${room.tenant ? "occupied" : "empty"}`;

      let content = `<h3>${room.name}</h3>`;
      if (room.tenant) {
        content += `
          <div class="room-info">
            👤 ${room.tenant.name}<br>
            💼 ${room.tenant.type}<br>
            💵 ${this.formatMoney(room.rent)}/bulan
          </div>
        `;
      } else {
        content += `<div class="room-info">Kosong<br>Sewa: ${this.formatMoney(room.rent)}</div>`;
      }

      card.innerHTML = content;
      container.appendChild(card);
    });
  },

  addLog(message) {
    const log = document.getElementById("log");
    const p = document.createElement("p");
    p.textContent = message;
    log.prepend(p);
  },

  showModal(title, bodyHTML, buttons) {
    const modal = document.getElementById("modal");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHTML;

    const btnContainer = document.getElementById("modal-buttons");
    btnContainer.innerHTML = "";

    buttons.forEach(btn => {
      const button = document.createElement("button");
      button.textContent = btn.text;
      button.className = btn.class || "";
      button.onclick = () => {
        btn.onClick();
        this.hideModal();
      };
      btnContainer.appendChild(button);
    });

    modal.classList.remove("hidden");
  },

  hideModal() {
    document.getElementById("modal").classList.add("hidden");
  },

  formatMoney(num) {
    return "Rp " + num.toLocaleString("id-ID");
  }
};
