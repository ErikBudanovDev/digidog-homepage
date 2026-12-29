#!/bin/zsh
# install.sh: put the outreach team on this Mac (run on the Mac mini, from ~/agents/digidog/repo/marketing/mini).
# Copies the scripts, writes one launchd job per agent, loads them. The sender mails approved texts only (limits in send.mjs). Create the file ~/agents/digidog/STOP to halt it.
D=$HOME/agents/digidog; S=${0:A:h}; NODE=$HOME/.nvm/versions/node/v22.16.0/bin/node; LA=$HOME/Library/LaunchAgents
mkdir -p $D/logs $D/work; cp $S/lead.mjs $S/run_agent.sh $S/digest.mjs $S/send.mjs $D/; chmod 700 $D/run_agent.sh
job() { # name hour minute program...
  local L=org.digidog.outreach.$1 H=$2 M=$3; shift 3; local F=$LA/$L.plist
  { echo '<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict>'
    echo "<key>Label</key><string>$L</string><key>ProgramArguments</key><array>"; for a in $@; do echo "<string>$a</string>"; done; echo "</array><key>StartCalendarInterval</key><array>"
    for w in 1 2 3 4 5; do echo "<dict><key>Weekday</key><integer>$w</integer><key>Hour</key><integer>$H</integer><key>Minute</key><integer>$M</integer></dict>"; done
    echo "</array><key>StandardOutPath</key><string>$D/logs/launchd.log</string><key>StandardErrorPath</key><string>$D/logs/launchd.log</string></dict></plist>"; } > $F
  plutil -lint -s $F || return 1
  launchctl bootout gui/$(id -u)/$L 2>/dev/null; launchctl bootstrap gui/$(id -u) $F && echo "loaded $L $H:$M"
}
job finder  3 12 /bin/zsh $D/run_agent.sh finder
job writer  4 21 /bin/zsh $D/run_agent.sh writer
job checker 5 17 /bin/zsh $D/run_agent.sh checker
job sender 13 23 $NODE $D/send.mjs
job sender_us 18 12 $NODE $D/send.mjs --country US
job digest 20 12 $NODE $D/digest.mjs
