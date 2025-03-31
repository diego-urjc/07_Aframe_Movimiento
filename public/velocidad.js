AFRAME.registerComponent('velocidad', {
    schema: { vector: { type: 'vec3', default: { x: 0, y: 0, z: 0 } } },

    multiple: true,  // Permite aplicar varias veces el componente a una entidad

    init: function () {
        if (!this.el.velocidades) {
            this.el.velocidades = [];
        }
        this.vector = new THREE.Vector3(this.data.vector.x, this.data.vector.y, this.data.vector.z);
        this.el.velocidades.push(this.vector);
        this.tiempo = Date.now();
    },

    tick: function () {
        if (!this.el.velocidades) return;

        let tiempo_ahora = Date.now();
        let delta = (tiempo_ahora - this.tiempo) / 1000;
        this.tiempo = tiempo_ahora;

        let totalVelocidad = new THREE.Vector3(0, 0, 0);
        this.el.velocidades.forEach(v => totalVelocidad.add(v));

        let desplazamiento = totalVelocidad.multiplyScalar(delta);
        this.el.object3D.position.add(desplazamiento);
    }
});
