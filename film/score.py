"""The film's music, composed for its cuts and written to a WAV file. Needs numpy.

    python film/score.py film/score.wav

One beat is 0.7 s, and every scene in film.html starts on a beat. D minor for the past, a build for "anyone can
make anything", near silence for "what stands out is taste", then D major as the dot lands in the logo.
"""
import sys

from instruments import BEAT, arpeggio, bass, drum, piano, rise, save, strings, tick

LENGTH = 42.0
POMPEII, NUREMBERG, LONDON, NOW, TASTE, LOGO = 4.2, 9.8, 15.4, 21.0, 29.4, 35.7

# Most work has no name on it: a few notes alone, with room around them.
for beat, note, level in ((0, 'A4', .17), (1.5, 'D5', .15), (3, 'C5', .15), (4.5, 'A4', .13)):
    piano(note, .35 + beat * BEAT, level, .15)
strings(['D3', 'A3'], .2, 4.2, .028, 3)
rise(3.1, POMPEII, .05)

# Three makers. Each cut lands on a drum, and each scene adds something.
SCENES = ((POMPEII, 'D2', ['D4', 'F4', 'A4', 'C5', 'E5'], ['D3', 'A3', 'F4'], .115),
          (NUREMBERG, 'A#1', ['D4', 'F4', 'A4', 'A#4', 'D5'], ['A#2', 'F3', 'D4', 'A4'], .125),
          (LONDON, 'F2', ['C4', 'F4', 'A4', 'C5', 'G5'], ['F3', 'C4', 'A4', 'G4'], .135))
for n, (start, root, chord, pad, level) in enumerate(SCENES):
    drum(start, .5 + .06 * n)
    bass(root, start, 5.5, .17)
    strings(pad, start, 5.0, .032 + .006 * n, .9)
    arpeggio(chord, start, 8, level)
    if n:
        for beat in range(2, 8, 2):
            drum(start + beat * BEAT, .13 + .05 * n, 52, .7)
for beat, note in ((0, 'A5'), (3, 'G5'), (4, 'F5'), (6, 'G5')):   # a tune on top once the mark is official
    piano(note, LONDON + beat * BEAT, .13, .3)

# Now: twice as fast, more and more of it.
drum(NOW, .7)
for start, beats, root, chord, pad in ((NOW, 6, 'G1', ['D4', 'G4', 'A#4', 'D5', 'F5'], ['G3', 'D4', 'A#4', 'F5']),
                                       (NOW + 6 * BEAT, 6, 'A1', ['E4', 'A4', 'D5', 'E5', 'A5'], ['A3', 'E4', 'D5', 'G5'])):
    bass(root, start, beats * BEAT, .2)
    strings(pad, start, beats * BEAT - .6, .045 if start == NOW else .06, .7, 1.7)
    arpeggio(chord, start, beats, .1 if start == NOW else .13, .25, .35)
for n in range(24):
    drum(NOW + n * BEAT / 2, (.16 + .013 * n) * (1 if n % 2 == 0 else .55), 54, .5, .25)
for n in range(48):
    tick(NOW + n * BEAT / 4, .012 + .0011 * n, .5 if n % 2 else -.5)
rise(NOW + 7 * BEAT, TASTE, .16)

# Taste: everything stops. One hand on the piano.
piano('A#2', TASTE + .1, .2, -.2, 4)
for beat, note, level in ((0, 'D5', .2), (1, 'F5', .16), (2, 'A5', .18), (4, 'G5', .17), (5, 'E5', .15), (6, 'C5', .15), (7, 'E5', .16)):
    piano(note, TASTE + .1 + beat * BEAT, level, .15, 3.6)
piano('C3', TASTE + .1 + 4 * BEAT, .18, -.2, 4)
strings(['A#2', 'F3', 'D4'], TASTE + .6, 2.0, .022, 1.4)
strings(['C3', 'G3', 'E4', 'C5'], TASTE + 4 * BEAT, 3.1, .036, 2.2)
rise(LOGO - 1.6, LOGO, .06)

# The dot lands: D major, wide open.
drum(LOGO, .75, 44, 1.8, .5)
bass('D2', LOGO, 5.4, .21)
strings(['D3', 'A3', 'F#4', 'A4', 'E5'], LOGO, 4.0, .05, .5, 1.9)
for n, note in enumerate(('D4', 'A4', 'D5', 'F#5', 'A5', 'E6')):
    piano(note, LOGO + n * .06, .17, -.5 + .2 * n, 5)
for beat, note in ((2, 'F#5'), (3, 'E5'), (4, 'D5')):
    piano(note, LOGO + beat * BEAT, .16, .1, 4)

save(sys.argv[1], LENGTH)
