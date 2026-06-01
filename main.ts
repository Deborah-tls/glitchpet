input.onButtonPressed(Button.A, function () {
    Fome += 1
    loucura += -1
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    Humor += 2
    Energia += -1
    loucura += -2
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    Humor += 1
    loucura += -1
    basic.showIcon(IconNames.Heart)
})
let bug = 0
let Humor = 5
let Energia = 5
let Fome = 5
let loucura = 0
basic.showIcon(IconNames.Happy)
basic.forever(function () {
    basic.pause(5000)
    Fome += -1
    Energia += -1
    loucura += 1
    if (Fome < 3) {
        Humor += -1
    }
    if (Energia < 3) {
        Humor += -1
    }
    if (loucura > 8) {
        bug = randint(0, 4)
        if (bug == 0) {
            basic.showIcon(IconNames.Heart)
        } else if (bug == 1) {
            basic.showIcon(IconNames.Ghost)
        } else if (bug == 2) {
            basic.showIcon(IconNames.Skull)
        } else if (bug == 3) {
            basic.showIcon(IconNames.Angry)
        } else if (bug == 4) {
            music.play(music.builtinPlayableSoundEffect(soundExpression.mysterious), music.PlaybackMode.UntilDone)
        } else {
            basic.clearScreen()
        }
    }
    basic.pause(500)
    if (loucura > 15) {
        basic.showIcon(IconNames.Skull)
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
        basic.pause(500)
        basic.showString("RIP")
        Humor = 5
        Energia = 5
        Fome = 5
        loucura = 0
        basic.pause(500)
        basic.showIcon(IconNames.Happy)
    }
})
