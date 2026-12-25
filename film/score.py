"""The film's music, composed for its cuts and written to a WAV file. Needs numpy.

    python film/score.py film/score.wav

One beat is 0.7 s, and every scene in film.html starts on a beat. D minor for the past, a build for "anyone can
make anything", near silence for "what stands out is taste", then D major as the dot lands in the logo.
"""
import sys
import wave

import numpy as np

RATE, BEAT, LENGTH = 48000, 0.7, 42.0
POMPEII, NUREMBERG, LONDON, NOW, TASTE, LOGO = 4.2, 9.8, 15.4, 21.0, 29.4, 35.7
rng = np.random.default_rng(1498)
size = int(RATE * (LENGTH + 4))
dry, wet = np.zeros((2, size)), np.zeros((2, size))
NOTES = {name: n for n, name in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}


def hz(note):
    return 440 * 2 ** ((NOTES[note[:-1]] + 12 * (int(note[-1]) + 1) - 69) / 12)


def put(sound, at, gain, pan=0.0, room=0.3):
    """Adds a mono sound at `at` seconds. pan runs from -1 (left) to 1 (right); room is how much echoes."""
    start = int(at * RATE)
    sound = sound[:size - start]
    for side, level in enumerate((np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4))):
        dry[side, start:start + len(sound)] += sound * gain * level * (1 - room * .5)
        wet[side, start:start + len(sound)] += sound * gain * level * room


def clock(seconds):
    return np.arange(int(seconds * RATE)) / RATE


def piano(note, at, gain=.2, pan=0.0, ring=3.2):
    """A soft felt piano: stretched partials that die away faster the higher they are."""
    t, f = clock(ring), hz(note)
    sound = np.zeros_like(t)
    for n in range(1, 9):
        partial = f * n * np.sqrt(1 + .0004 * n * n)
        if partial < 9000:
            for detune in (-.35, .35):
                sound += np.sin(2 * np.pi * (partial + detune) * t + n) * np.exp(-t * (1.1 + .75 * n)) / n ** 1.75
    knock = np.convolve(rng.standard_normal(len(t)), np.ones(40) / 40, 'same') * np.exp(-t * 90) * .5
    fade = np.minimum(1, t / .004) * np.minimum(1, (ring - t) / .3)
    put((sound * .5 + knock) * fade, at, gain, pan, .45)


def strings(notes, at, seconds, gain=.05, swell=1.2, bright=2.0):
    """A bowed chord: slightly detuned players on each note, spread left to right."""
    t = clock(seconds + 1.4)
    shape = np.minimum(1, t / swell) ** 1.4 * np.clip((seconds + 1.4 - t) / 1.4, 0, 1) ** 1.5
    for i, note in enumerate(notes):
        for player, pan in ((-1, -.7), (0, 0), (1, .7)):
            f = hz(note) * 2 ** ((player * 6 + rng.uniform(-2, 2)) / 1200)
            phase = 2 * np.pi * f * t + 1.1 * np.sin(2 * np.pi * (4.7 + .3 * player) * t + i) * np.minimum(1, t / 1.5) * .35
            sound = sum(np.sin(n * phase + n * player) / n ** bright for n in range(1, 11) if f * n < 7000)
            put(sound * shape, at, gain, pan, .5)


def bass(note, at, seconds, gain=.2):
    t, f = clock(seconds), hz(note)
    shape = np.minimum(1, t / .05) * np.minimum(1, (seconds - t) / .25) * np.exp(-t * .25)
    put((np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .12 * np.sin(6 * np.pi * f * t)) * shape, at, gain, 0, .08)


def drum(at, gain=.5, low=46, ring=1.1, room=.35):
    """A large, soft drum."""
    t = clock(ring)
    body = np.sin(2 * np.pi * (low * t + 60 * (1 - np.exp(-t * 26)) / 26)) * np.exp(-t * 4.2)
    skin = np.convolve(rng.standard_normal(len(t)), np.ones(60) / 60, 'same') * np.exp(-t * 38) * 1.6
    put((body + skin) * np.minimum(1, (ring - t) / .2), at, gain, 0, room)


def tick(at, gain, pan):
    t = clock(.09)
    put(np.diff(rng.standard_normal(len(t)), prepend=0) * np.exp(-t * 95), at, gain, pan, .25)


def rise(start, end, gain):
    """Air that grows and stops dead."""
    t = clock(end - start)
    noise = np.convolve(rng.standard_normal(len(t)), np.ones(9) / 9, 'same')
    put(noise * (t / t[-1]) ** 3 * np.minimum(1, (t[-1] - t) / .02), start, gain, 0, .3)


def arpeggio(chord, start, beats, gain, step=.5, grow=0.0):
    count = int(beats / step)
    order = [0, 2, 1, 3, 2, 4, 3, 1]
    for n in range(count):
        level = gain * (1 + grow * n / count) * (1.25 if n % 4 == 0 else 1) * rng.uniform(.88, 1.05)
        piano(chord[order[n % 8] % len(chord)], start + n * step * BEAT + rng.uniform(0, .008), level, -.45 + .3 * (n % 4), 2.2)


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

# A hall: echoes that fade over three seconds and lose their top end.
t = clock(3)
out = np.zeros_like(dry)
for side in range(2):
    hall = np.convolve(rng.standard_normal(len(t)), np.ones(7) / 7, 'same') * np.exp(-t * 2.1) * np.minimum(1, t / .015)
    hall /= np.sqrt(np.sum(hall ** 2))
    n = 2 ** int(np.ceil(np.log2(size + len(hall))))
    out[side] = dry[side] + np.fft.irfft(np.fft.rfft(wet[side], n) * np.fft.rfft(hall, n), n)[:size] * .8
out = out[:, :int(LENGTH * RATE)]
time = np.arange(out.shape[1]) / RATE
out *= np.clip((LENGTH - time) / 1.6, 0, 1)
out = np.tanh(out / np.max(np.abs(out)) * 1.35) / np.tanh(1.35) * .89
with wave.open(sys.argv[1], 'wb') as file:
    file.setnchannels(2)
    file.setsampwidth(2)
    file.setframerate(RATE)
    file.writeframes((out.T * 32767).astype('<i2').tobytes())
