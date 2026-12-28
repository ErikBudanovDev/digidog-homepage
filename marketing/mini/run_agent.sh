#!/bin/zsh
# run_agent.sh <finder|writer|checker>  [extra instruction]
# Headless Claude agent of the DigiDog outreach team on the Mac mini. Same pattern as ~/agents/yerevanestate.
# Started by launchd in the GUI session (this Mac's Claude login). No human is present.
# Allowed: web reading, files in work/, and lead.mjs. No shell access to curl, no mail, no browser: an agent cannot send.
N=$1; EXTRA=$2
D=$HOME/agents/digidog; R=$D/repo/marketing
export PATH=$HOME/.local/bin:$HOME/.nvm/versions/node/v22.16.0/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin
mkdir -p $D/logs $D/work; cd $D/work || exit 1
st() { echo "$(date '+%F %T') $N $1" >> $D/status.log }
# newest rules and prompts; the scripts themselves stay as installed
git -C $D/repo pull -q --ff-only 2>/dev/null || st "NOTE: rules not refreshed, using the last copy"
[[ -f $R/mini/prompts/$N.md ]] || { st "ERROR: no prompt"; exit 1 }
case $N in
  finder)  M=sonnet; TURNS=220 ;;
  writer)  M=opus;   TURNS=120 ;;
  checker) M=opus;   TURNS=160 ;;
  *) st "ERROR: unknown agent"; exit 1 ;;
esac
TOOLS=(Read Write Edit Glob Grep WebFetch WebSearch "Bash(node $D/lead.mjs:*)")
DENY=("Bash(curl:*)" "Bash(rm:*)" "Bash(sudo:*)" "Bash(ssh:*)" "Read($HOME/.config/**)" "Read($HOME/.ssh/**)")
LOCK=$D/logs/$N.lock
[[ -d $LOCK && -n "$(find $LOCK -maxdepth 0 -mmin +120 2>/dev/null)" ]] && rmdir $LOCK
mkdir $LOCK 2>/dev/null || { st "SKIP: previous run still going"; exit 0 }
trap "rmdir $LOCK 2>/dev/null" EXIT
TS=$(date +%Y%m%d-%H%M); LOG=$D/logs/$N-$TS.jsonl
P="$(cat $R/mini/prompts/_common.md $R/mini/prompts/$N.md)

Today is $(date '+%A %F'), Yerevan time."
[[ -n $EXTRA ]] && P="$P

$EXTRA"
START=$(date +%s)
claude -p "$P" --model $M --max-turns $TURNS --output-format stream-json --verbose --add-dir $R/agent --allowedTools $TOOLS --disallowedTools $DENY < /dev/null > $LOG 2> ${LOG%.jsonl}.err &
C=$!; ( sleep ${MAX_SECONDS:-3600}; kill $C 2>/dev/null ) & W=$!
wait $C; RC=$?; kill $W 2>/dev/null
python3 - $LOG $D/logs/$N.last.txt <<'PY'
import json, sys
res = ""
for line in open(sys.argv[1], errors="ignore"):
    try: d = json.loads(line)
    except Exception: continue
    if d.get("type") == "result": res = d.get("result") or d.get("subtype") or ""
open(sys.argv[2], "w").write(res)
PY
st "exit=$RC $(( $(date +%s) - START ))s | $(grep -m1 . $D/logs/$N.last.txt | cut -c1-300)"
exit $RC
