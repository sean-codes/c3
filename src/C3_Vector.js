import * as THREE from '../libs/three/build/three.module.js'

export function C3_Vector(x=0, y=0, z=null) {
   if (z !== null) {
      return new THREE.Vector3(x, y, z)
   }

   return new THREE.Vector2(x, y)
}
