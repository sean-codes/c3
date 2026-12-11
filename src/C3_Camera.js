import * as THREE from '../libs/three/build/three.module.js'

export class C3_Camera {
   constructor() {
      this.object = new THREE.PerspectiveCamera(45, 0, 1, 1000)
      this.object.rotation.order = 'YXZ';
   }

   parent(to) {
      var parentTo = to.mesh || to
      parentTo.add(this.object)
   }

   getWorldPosition() {
      return this.object.getWorldPosition(new THREE.Vector3())
   }

   distanceFrom(mesh) {
      return mesh.position.distanceTo(this.getWorldPosition())
   }

   setAspect(aspect) {
      this.object.aspect = aspect
      this.object.updateProjectionMatrix()
   }

   setPosition(x, y, z) {
      this.object.position.set(x, y, z)
   }

   setPositionVec(vec) {
      this.object.position.set(vec.x, vec.y, vec.z)
   }

   setRotationVec(vec) {
      this.object.rotation.set(vec.x, vec.y, vec.z)
   }

   setFar(far) {
      this.object.far = far
      this.object.updateProjectionMatrix()
   }

   setNearFar(near, far) {
      this.object.near = near
      this.object.far = far
      this.object.updateProjectionMatrix()
   }

   lookAt(x, y, z) {
      this.object.lookAt(x, y, z)
   }

   handleResize(width, height) {
      this.setAspect(width / height)
   }
}
