AFRAME.registerComponent('aceleracion', {
    schema: { 
        vector: { type: 'vec3', default: { x: 0, y: -9.8, z: 0 } } 
    },

    init: function () {
        this.aceleracion = new THREE.Vector3(
            this.data.vector.x,
            this.data.vector.y,
            this.data.vector.z
        );
        this.velocidad = new THREE.Vector3(0, 0, 0);
        this.tiempo = Date.now();
    },

    tick: function () {
        let tiempo_ahora = Date.now();
        let delta = (tiempo_ahora - this.tiempo) / 1000; // Segundos
        this.tiempo = tiempo_ahora;

        // v_1 = v_0 + a * dt
        let deltaAceleracion = this.aceleracion.clone().multiplyScalar(delta);
        this.velocidad.add(deltaAceleracion);

        // x_1 = x_0 + v_1 * dt
        let desplazamiento = this.velocidad.clone().multiplyScalar(delta);
        this.el.object3D.position.add(desplazamiento);
    }
});
