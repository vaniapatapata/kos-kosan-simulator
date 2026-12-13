const Game = {
  money: 1000000000,
  day: 1,
  month: 1,
  reputation: 50,
  rooms: JSON.parse(JSON.stringify(INITIAL_ROOMS)),

  init() {
    this.load();
    this.bindEvents();
    this.update();
    UI.addLog("Selamat datang di Kos-Kosan Simulator!");
  },

  bindEvents() {
    document.getElementById("btn-find-tenant").onclick = () => this.findTenant();
    document.getElementById("btn-collect").onclick = () => this.collectRent();
    document.getElementById("btn-next-day").onclick = () => this.nextDay();
  },

  update() {
    UI.updateHeader(this);
    UI.renderRooms(this);
    this.save();
  },

  findTenant() {
    const emptyRooms = this.rooms.filter(r => !r.tenant);
    if (emptyRooms.length === 0) {
      UI.addLog("Semua kamar sudah terisi!");
      return;
    }

    const room = emptyRooms[0];
    const type = TENANT_TYPES[Math.floor(Math.random() * TENANT_TYPES.length)];
    const name = TENANT_NAMES[Math.floor(Math.random() * TENANT_NAMES.length)];

    const tenant = {
      name: name,
      type: type.type,
      budget: type.budget,
      happiness: type.happiness
    };

    UI.showModal(
      "Calon Penghuni",
      `
        <p><strong>\( {tenant.name}</strong> ( \){tenant.type})</p>
        <p>Budget: ${UI.formatMoney(tenant.budget)}</p>
        <p>Ingin sewa kamar ${room.name}</p>
      `,
      [
        {
          text: "Terima",
          class: "btn-accept",
          onClick: () => {
            room.tenant = tenant;
            UI.addLog(`${tenant.name} masuk ke ${room.name}`);
            this.update();
          }
        },
        {
          text: "Tolak",
          class: "btn-reject",
          onClick: () => {
            UI.addLog(`Kamu menolak ${tenant.name}`);
          }
        }
      ]
    );
  },

  collectRent() {
    let total = 0;
    this.rooms.forEach(room => {
      if (room.tenant) {
        total += room.rent;
      }
    });

    if (total === 0) {
      UI.addLog("Tidak ada sewa yang bisa ditagih.");
      return;
    }

    this.money += total;
    UI.addLog(`Berhasil menagih sewa total ${UI.formatMoney(total)}`);
    this.update();
  },

  nextDay() {
    this.day++;
    if (this.day > 30) {
      this.day = 1;
      this.month++;
      // Tagihan bulanan sederhana
      this.money -= 500000;
      UI.addLog("Awal bulan baru. Bayar tagihan operasional Rp 500.000");
    }

    // Random event
    if (Math.random() < 0.35) {
      const event = EVENTS[Math.floor(Math.random() * EVENTS.length)];
      UI.addLog("Event: " + event.text);

      if (event.effect.money) this.money += event.effect.money;
      if (event.effect.reputation) {
        this.reputation += event.effect.reputation;
        if (this.reputation < 0) this.reputation = 0;
        if (this.reputation > 100) this.reputation = 100;
      }
    }

    this.update();
  },

  save() {
    localStorage.setItem("kosGame", JSON.stringify({
      money: this.money,
      day: this.day,
      month: this.month,
      reputation: this.reputation,
      rooms: this.rooms
    }));
  },

  load() {
    const saved = localStorage.getItem("kosGame");
    if (saved) {
      const data = JSON.parse(saved);
      this.money = data.money;
      this.day = data.day;
      this.month = data.month;
      this.reputation = data.reputation;
      this.rooms = data.rooms;
    }
  }
};

// Start game
window.onload = () => Game.init();
