"""The music for social.html, composed for its cuts and written to a WAV file. Needs numpy.

    python film/social_score.py film/social.wav

One beat is 0.7 s, and every scene starts on a beat. A tidy loop while the agents work, more of it than anyone needs
when everyone has one, silence for the question, then D major when the first stamp lands.
"""
import sys

from instruments import BEAT, arpeggio, bass, drum, piano, rise, save, strings, tick

LENGTH = 35.0
SAME, WHY, STAMPS, SCREENS, LOGO = 7.0, 11.9, 18.9, 24.5, 29.4

# The to-do list: a machine that never tires. One note as each job is ticked off.
for n in range(20):
    tick(n * BEAT / 2, .018, .5 if n % 2 else -.5)
for n, note in enumerate(('D5', 'F5', 'A5', 'C6')):
    piano(note, (2 + 1.5 * n) * BEAT, .15, -.3 + .2 * n, 2)
    drum((2 + 1.5 * n) * BEAT, .12, 60, .4, .15)
bass('D2', 0, 6.8, .13)
strings(['D3', 'A3', 'F4'], .3, 6.0, .026, 2)

# Everyone has one: the same loop, piled up.
drum(SAME, .55)
arpeggio(['D4', 'F4', 'A4', 'C5', 'E5'], SAME, 7, .11, .25, .6)
strings(['A#2', 'F3', 'D4', 'A4', 'C5'], SAME, 4.2, .05, .7, 1.7)
bass('A#1', SAME, 4.8, .2)
for n in range(28):
    tick(SAME + n * BEAT / 4, .014 + .001 * n, .6 if n % 2 else -.6)
for n in range(14):
    drum(SAME + n * BEAT / 2, .13 + .02 * n, 54, .5, .2)
rise(SAME + 1.4, WHY, .15)

# Why would anyone pick you? One hand on the piano.
piano('A#2', WHY + .1, .2, -.2, 4)
for beat, note, level in ((0, 'D5', .2), (1, 'F5', .16), (2, 'A5', .18), (4, 'G5', .17), (5, 'E5', .15), (7, 'A5', .16), (8, 'C6', .17)):
    piano(note, WHY + .1 + beat * BEAT, level, .15, 3.6)
piano('C3', WHY + .1 + 4 * BEAT, .18, -.2, 4)
strings(['C3', 'G3', 'E4', 'C5'], WHY + 4 * BEAT, 3.6, .036, 2.2)
rise(STAMPS - 1.4, STAMPS, .07)

# Six stamps, one on each beat, each one louder underfoot.
bass('D2', STAMPS, 5.6, .2)
strings(['D3', 'A3', 'F#4', 'A4'], STAMPS, 5.0, .044, .6, 1.9)
for n, note in enumerate(('D4', 'F#4', 'A4', 'D5', 'F#5', 'A5')):
    drum(STAMPS + (1.5 + n * .75) * BEAT, .5 + .03 * n, 48, .8, .25)
    piano(note, STAMPS + (1.5 + n * .75) * BEAT, .2, -.4 + .16 * n, 3)

# The app.
bass('G1', SCREENS, 4.7, .2)
strings(['G3', 'D4', 'B4', 'F#5'], SCREENS, 4.0, .05, .5, 1.8)
arpeggio(['D4', 'G4', 'B4', 'D5', 'F#5'], SCREENS, 7, .14, .5, .3)
for n in range(7):
    drum(SCREENS + n * BEAT, .34 if n % 2 == 0 else .18, 50, .6, .2)

# The name.
drum(LOGO, .75, 44, 1.8, .5)
bass('D2', LOGO, 5, .21)
strings(['D3', 'A3', 'F#4', 'A4', 'E5'], LOGO, 3.6, .05, .5, 1.9)
for n, note in enumerate(('D4', 'A4', 'D5', 'F#5', 'A5', 'E6')):
    piano(note, LOGO + n * .06, .17, -.5 + .2 * n, 5)
for beat, note in ((2, 'F#5'), (3, 'E5'), (4, 'D5')):
    piano(note, LOGO + beat * BEAT, .16, .1, 4)

save(sys.argv[1], LENGTH)
