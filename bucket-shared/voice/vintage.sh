#!/usr/bin/env bash
# Old-broadcast "transatlantic" voice filter: 1950s-60s TV/newsreel sound.
# usage: vintage.sh in.(mp3|wav) out.wav [deepen_semitones=1.5] [crackle=1]
# Pitch drops a little (tempo kept), band-limits to ~180 Hz-5.5 kHz with a
# 2 kHz "horn" presence bump, soft tube saturation, tight compression,
# a short studio slap, and a faint hiss and crackle bed.
set -e
in=$1; out=$2; semi=${3:-1.5}; crackle=${4:-1}
r=$(python3 -c "print(2**(-$semi/12))")
sr=$(ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate -of csv=p=0 "$in")
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
voice="aresample=44100,asetrate=44100*$r,aresample=44100,atempo=$(python3 -c "print(1/$r)"),\
highpass=f=180:poles=2,highpass=f=180:poles=2,lowpass=f=5500:poles=2,lowpass=f=5500:poles=2,\
equalizer=f=2000:t=q:w=1.2:g=5,equalizer=f=300:t=q:w=1:g=2,\
acompressor=threshold=0.08:ratio=6:attack=5:release=80:makeup=3,\
asoftclip=type=tanh:threshold=0.7,\
aecho=0.85:0.25:28|55:0.18|0.10"
if [ "$crackle" = 1 ]; then
ffmpeg -y -v error -i "$in" \
 -f lavfi -t "$dur" -i "anoisesrc=c=pink:a=0.006:r=44100" \
 -f lavfi -t "$dur" -i "anoisesrc=c=velvet:a=0.25:d=0.0015:r=44100" \
 -filter_complex "[0:a]$voice[v];[1:a]highpass=f=500,lowpass=f=6000[h];[2:a]highpass=f=1500,lowpass=f=7000,volume=0.05[c];[v][h][c]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-16:TP=-2[o]" \
 -map "[o]" -ar 48000 -ac 1 "$out"
else
ffmpeg -y -v error -i "$in" -af "$voice,loudnorm=I=-16:TP=-2" -ar 48000 -ac 1 "$out"
fi
