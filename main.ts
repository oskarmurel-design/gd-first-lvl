controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(mySprite, 0, 49)
})
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . f . . . . . . . . . . . 
    . . . f 9 f . . . . . . . . . . 
    . f . f 9 f . . . . . . . . . . 
    . f f f 9 f f f f f f f . . . . 
    f f 7 f 9 9 9 9 9 9 f f f f f . 
    f 7 7 f f f f f f f f 7 7 7 7 f 
    f 7 7 7 f 7 7 7 f 7 7 7 7 7 7 f 
    f f 7 7 f 7 7 7 f 7 7 7 7 7 7 f 
    . f f f f 7 7 7 f 7 7 f f f f . 
    . . . . . f f f f f f . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
mySprite.setPosition(25, 103)
info.setLife(1)
tiles.setCurrentTilemap(tilemap`level1`)
