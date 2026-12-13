#!/bin/bash
# usage: rob.sh in.ogg out.m4a pitch win   (robot voice: deeper, fixed machine pitch, metal ring)
in="$1"; out="$2"; P="$3"; WIN="$4"; T=$(python3 -c "print(round(1/$3,4))")
A=$(mktemp --suffix=.wav); B=$(mktemp --suffix=.wav)
ffmpeg -v error -y -i "$in" -ar 44100 -ac 1 -af "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.015,asetrate=44100*${P},aresample=44100,atempo=${T}" "$A"
ffmpeg -v error -y -i "$A" -filter_complex "[0:a]asplit=2[d][r];[r]afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=${WIN}:overlap=0.75,highpass=f=60[rr];[d]tremolo=f=55:d=0.5[dd];[rr][dd]amix=inputs=2:weights='1 0.45':normalize=0,aecho=0.85:0.75:9|15:0.42|0.26,acrusher=bits=11:mode=log:mix=0.2,highpass=f=70,equalizer=f=2600:t=q:w=1.1:g=3,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.06,afade=t=in:d=0.06,areverse,afade=t=in:d=0.004" -ar 44100 -ac 2 "$B"
pk=$(ffmpeg -v info -i "$B" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(-\?[0-9.]*\) dB/\1/p')
g=$(python3 -c "print(round(-1.5-($pk),2))")
ffmpeg -v error -y -i "$B" -af "volume=${g}dB" -c:a aac -b:a 96k -movflags +faststart "$out"
rm -f "$A" "$B"
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")
mean=$(ffmpeg -v info -i "$out" -af volumedetect -f null - 2>&1 | sed -n 's/.*mean_volume: \(-\?[0-9.]*\) dB/\1/p')
echo "$(basename $out) gain=${g}dB dur=$d mean=${mean}dB size=$(stat -c %s "$out")"
