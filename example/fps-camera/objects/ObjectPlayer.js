import { c3 } from '../c3.js'

export class ObjectPlayer extends c3.Object {

   create() {
      // lock the camera to the player
      c3.camera.parent(this)
      
      this.pitch = 0
      this.yaw = 0
   }

   step() {
      this.mouseLook()
      this.keyboardMove()
   }

   mouseLook() {
      // lock on left click
      if (c3.mouse.isDown()) {
         c3.mouse.enableLock()
      }
      // unlock with right click
      if (c3.mouse.isRightDown()) {
         c3.mouse.disableLock()
      }

      // if mouse is locked
      if (this.c3.mouse.locked) {
         this.pitch += c3.mouse.movement.y * -0.005
         this.yaw += -c3.mouse.movement.x * 0.005
      }

      // spin the player, yaw the camera
      this.setRotation(0, this.yaw, 0)
      c3.camera.setRotationVec(new c3.Vector(this.pitch, 0, 0))
   }

   keyboardMove() {
      var speedX = 0
      var speedY = 0

      // keyboard input
      if (c3.keyboard.check('left').held) speedX += 0.5
      if (c3.keyboard.check('right').held) speedX -= 0.5
      if (c3.keyboard.check('forward').held) speedY -= 0.5
      if (c3.keyboard.check('backward').held) speedY += 0.5
      
      // directions
      var forward = this.getDirection().multiplyScalar(speedY)
      var cross = this.getDirectionCross().multiplyScalar(speedX)
      var moveDir = forward.add(cross).normalize()
      
      // move
      this.move(moveDir.x, 0,moveDir.z)
   }
}