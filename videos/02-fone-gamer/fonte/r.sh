V=$1; for a in 0 1 2 3; do python3 cena.py $V $a 4 2>/dev/null & done; wait
for a in 0 1 2 3; do echo "file p$V$a.mp4"; done > l$V.txt
ffmpeg -v error -y -f concat -safe 0 -i l$V.txt -i m$V.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart fone-$V.mp4
