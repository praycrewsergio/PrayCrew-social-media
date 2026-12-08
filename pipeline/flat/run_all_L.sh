#!/bin/sh
# usage: run_all_L.sh NAME — narration, render (EN+ES), captions
n=$1; L=/home/claude/landscape/log_$n.txt
{ python3 make_L.py $n vo && python3 make_L.py $n full && python3 captions_L.py $n && echo "DONE $n"; } > $L 2>&1 || echo "FAIL $n" >> $L
