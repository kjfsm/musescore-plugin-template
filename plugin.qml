import MuseScore 4.0

MuseScore {
    menuPath:    "Plugins.Template Plugin"
    title:       "Template Plugin"
    version:     "1.0.0"
    description: "A simple MuseScore 4 plugin template"
    requiresScore: true

    onRun: {
        if (!curScore) {
            Qt.quit()
            return
        }

        var score = curScore
        console.log("Analyzing: " + score.title + " by " + score.composer)
        console.log("Measures: " + score.nmeasures + ", Staves: " + score.nstaves)

        var cursor = score.newCursor()
        var chordCount = 0
        var restCount = 0

        // Iterate over all tracks (staves × 4 voices)
        for (var track = 0; track < score.nstaves * 4; track++) {
            cursor.track = track
            cursor.rewind(0) // RewindMode.SCORE_START

            while (cursor.segment) {
                var el = cursor.element
                if (el) {
                    if (el.name === "Chord")     chordCount++
                    else if (el.name === "Rest") restCount++
                }
                cursor.next()
            }
        }

        console.log("Chords: " + chordCount + ", Rests: " + restCount)
        Qt.quit()
    }
}
