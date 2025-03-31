AFRAME.registerComponent('aceleracion', {
    schema: { vector: { type: 'vec3', default: { x: 0, y: 0, z: 0 } } },

    multiple: true,  // Permite varias instancias del componente en la misma entidad

    init: function () {
        if (!this.el.aceleraciones) {
            this.el.aceleraciones = [];
            this.el.velocidadAcumulada = new THREE.Vector3(0, 0, 0);
        }
        this.vector = new THREE.Vector3(this.data.vector.x, this.data.vector.y, this.data.vector.z);
        this.el.aceleraciones.push(this.vector);
        this.tiempo = Date.now();
    },

    tick: function () {
        if (!this.el.aceleraciones) return;

        let tiempo_ahora = Date.now();
        let delta = (tiempo_ahora - this.tiempo) / 1000;
        this.tiempo = tiempo_ahora;

        let totalAceleracion = new THREE.Vector3(0, 0, 0);
        this.el.aceleraciones.forEach(a => totalAceleracion.add(a));

        let deltaAceleracion = totalAceleracion.multiplyScalar(delta);
        this.el.velocidadAcumulada.add(deltaAceleracion);

        let desplazamiento = this.el.velocidadAcumulada.clone().multiplyScalar(delta);
        this.el.object3D.position.add(desplazamiento);
    }
});
