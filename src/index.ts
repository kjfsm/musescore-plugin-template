import "@kjfsm/musescore-plugin-sdk-types/globals";
import { RewindMode } from "@kjfsm/musescore-plugin-sdk-types";

/**
 * Counts the total number of notes in the current score
 * and logs the result.
 */
function countNotes(): void {
  if (!curScore) {
    console.log("No score is open.");
    Qt.quit();
    return;
  }

  const score = curScore;
  console.log(`Analyzing: "${score.title}" by ${score.composer}`);
  console.log(`Measures: ${score.nmeasures}, Staves: ${score.nstaves}`);

  const cursor = score.newCursor();
  if (!cursor) {
    console.log("Failed to create cursor.");
    Qt.quit();
    return;
  }

  let chordCount = 0;
  let restCount = 0;

  // Iterate over all tracks (staff * 4 voices)
  for (let track = 0; track < score.nstaves * 4; track++) {
    cursor.track = track;
    cursor.rewind(RewindMode.SCORE_START);

    while (cursor.segment) {
      const el = cursor.element;
      if (el) {
        if (el.name === "Chord") {
          chordCount++;
        } else if (el.name === "Rest") {
          restCount++;
        }
      }
      cursor.next();
    }
  }

  console.log(`Chords: ${chordCount}, Rests: ${restCount}`);
  Qt.quit();
}

countNotes();
