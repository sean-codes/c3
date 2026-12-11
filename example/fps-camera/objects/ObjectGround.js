import { c3 } from '../c3.js'

export class ObjectGround extends c3.Object {
   mesh() {
      const size = [200, 3, 200]
      const color = '#2d5c2d'

      return c3.mesh.Box({ size, color })
   }
   
   create({ pos }) {
      this.setPositionVec(pos)
   }
   
   step() {

   }
}
