AFRAME.registerComponent('velocidad', {
    schema: {vector: {type: 'vec3', default: {x: 1, y: 0, z: 0}}},

    init: function () {
        this.velocidad = new THREE.Vector3(
            this.data.vector.x,
            this.data.vector.y,
            this.data.vector.z
        );
        this.tiempo = Date.now();
    },

    tick: function () {
        let tiempo_ahora = Date.now();
        let delta = (tiempo_ahora - this.tiempo) / 1000;
        this.tiempo = tiempo_ahora;

        let movimiento = this.velocidad.clone().multiplyScalar(delta);
        this.el.object3D.position.add(movimiento);
    }
});
