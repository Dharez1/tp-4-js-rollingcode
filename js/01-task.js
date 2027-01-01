/* 
1- Crea un objeto llamado auto que tenga algunas características como
el color, marca, modelo y si está encendido o apagado. Crea los métodos
necesarios para permitir encender y apagar el auto.

Output:

objeto.encender();   El auto encendido

objeto.apadar()      El auto se apagó
*/

const containerCar = document.getElementById("containerCar");

const car = {
  brand: "Mitsubishi",
  model: "Lancer evo X",
  year: 2015,
  color: "Azul",
  isOn: false,
  img: "https://p.turbosquid.com/ts-thumb/GA/FpOfHQ/dqVQWpA8/proyectosinttulo_evoxfq440r1_20200426_19.54.50/png/1588171975/1920x1080/fit_q87/7f9d5a0d6126a1e7ae2194c38cc7fcd418f3aa4e/proyectosinttulo_evoxfq440r1_20200426_19.54.50.jpg",
  carON: function () {
    this.isOn = true;
  },
  carOFF: function () {
    this.isOn = false;
  },
  viewInfo: function () {
    let contentCard = `
         <div class="card" style="width: 40rem">
            <img
              src="${this.img}"
              class="card-img-top"
              alt="${this.model}"
            />
            <div class="card-body">
              <h5 class="card-title">${this.brand}</h5>
            </div>
            <ul class="list-group list-group-flush">
              <li class="list-group-item">Modelo: ${this.model}</li>
              <li class="list-group-item">Año: ${this.year}</li>
              <li class="list-group-item">Color: ${this.color}</li>
            </ul>
          </div>`;
    return contentCard;
  },
};

containerCar.innerHTML += car.viewInfo();
