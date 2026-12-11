import { c3 } from './c3.js'
import { ObjectRock } from './objects/ObjectRock.js'
import { ObjectLight } from './objects/ObjectLight.js'
import { ObjectGround } from './objects/ObjectGround.js'
import { ObjectPlayer } from './objects/ObjectPlayer.js'

c3.init({
   types: {
      rock: ObjectRock,
      light: ObjectLight,
      ground: ObjectGround,
      player: ObjectPlayer,
   },
   
   models: [
      { name: 'rock', file: './assets/rock.fbx', scale: 0.035, },
   ],

   keyMap: {
      forward: 'w',
      left: 'a',
      right: 'd',
      backward: 's',
   },
   
   init: function() {
      this.objects.create(c3.types.light)
      this.objects.create(c3.types.player)
      this.objects.create(c3.types.ground, { pos: new c3.Vector(0, -10, 0) })


      // create random rocks around the ground
      for (var i = 0; i < 20; i++) {
         var x = Math.random() * 100 - 50
         var y = Math.random() * 100 - 50
         var randomPos = new c3.Vector(x, -8, y);
         this.objects.create(c3.types.rock, { pos: randomPos })
      }
   },
   
   step: () => {
      
   }
})
