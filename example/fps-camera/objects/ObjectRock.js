import { c3 } from '../c3.js'

export class ObjectRock extends c3.Object {
   mesh() {
      const model = c3.models.find('rock')

      const clone = model.clone()
      return clone
   }
   
   create({ pos }) {
      this.setPositionVec(pos)
   }
   
   step() {
   }
}
