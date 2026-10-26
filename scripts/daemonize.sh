#!/bin/bash
# Double-fork daemonize: the target process reparents to PID 1 within
# milliseconds, escaping session-tree cleanup.
LOG="$1"; shift
( ( setsid nohup "$@" > "$LOG" 2>&1 < /dev/null & ) & ) 
sleep 0.3
