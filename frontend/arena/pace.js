// How easily a rally can be followed, in milliseconds. Tune the rhythm here.
export const pace = {
  serve: 950, // the server and the target are announced before the service
  launch: 420, // the first service answers the « Jouer » button without delay
  think: 1250, // the computer waits before answering
  draw: 800, // between two emergency draws by the computer
  again: 900, // each card stays readable when a point is seen again
  place: 620, // an opposing card travels to the table
  read: 700, // the opposing card stays readable before the shuttle leaves
  still: 900, // the computer waits when animations are reduced
}
// Every flight is stretched by the same factor. A smash stays faster than a clear.
export const flightPace = 1.25
