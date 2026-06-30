// ─── Boot Screen Animation ────────────────────────────────────────
(function(){
  const lines = [
    {t:"[ OK ] BIOS v2.7.4  REBELLION/fsociety EFI", d:60},
    {t:"[ OK ] Memory test:    8192 MB ........ PASS", d:80},
    {t:"[ OK ] CPU:            Intel(R) Xeon  4.20GHz x12", d:60},
    {t:"[ OK ] GPU:            NVIDIA RTX 4090  24GB", d:60},
    {t:"[ .. ] Loading kernel: linux-6.6.0-kali ............", d:140},
    {t:"[ OK ] Mounting /dev/sda1 .................... OK", d:90},
    {t:"[ OK ] Starting systemd-udevd .................. OK", d:60},
    {t:"[ OK ] Bringing up loopback interface .......... OK", d:60},
    {t:"[ OK ] Bringing up wlan0 (Atheros AR9271) ...... OK", d:60},
    {t:"[ OK ] Tor circuits established ................ OK", d:80},
    {t:"[ OK ] Loading exploit-db .. 48,217 entries .... OK", d:90},
    {t:"[ OK ] Loading metasploit framework v6.3 ....... OK", d:90},
    {t:"[ OK ] Burp Suite Pro .......................... OK", d:60},
    {t:"[ OK ] John the Ripper / Hashcat 6.2.6 ......... OK", d:60},
    {t:"", d:60},
    {t:"hello friend.", d:300, cls:"glow"},
    {t:"hello friend? that's lame.", d:300, cls:"dim"},
    {t:"maybe i should give you a name.", d:240, cls:"dim"},
    {t:"", d:120},
    {t:"  ▄▄▄▄▄ ▄▄▄ ▄▄▄▄▄ ▄▄▄▄▄ ▄▄▄ ▄▄▄▄▄ ▄▄▄▄▄ ▄▄▄ ▄▄▄ ▄▄▄ ", d:0, cls:"ascii"},
    {t:"  █▀▄▀█ █▀▀█ █  █  █  █ █▀▀ █  █  █  █  █▀▀█ █▀█ ", d:0, cls:"ascii"},
    {t:"  █ █ █ █▄▄█ █▄▄█  █▄▄█ █▀▀ █▄▄█  █▄▄█  █▄▄█ █▀▄ ", d:0, cls:"ascii"},
    {t:"  ▀   ▀ ▀  ▀ ▀  ▀  ▀  ▀ ▀▀▀ ▀  ▀  ▀  ▀  ▀  ▀ ▀ ▀ ", d:200, cls:"ascii"},
    {t:"", d:80},
    {t:"[ * ] entering REBELLION ACADEMY ...", d:300, cls:"glow"},
  ];

  const boot = document.getElementById('boot-screen');
  const app  = document.getElementById('app');
  const log  = document.getElementById('boot-log');
  if (!boot || !log) return;

  let skipped = false;
  function finish(){
    if (boot.classList.contains('done')) return;
    boot.classList.add('done');
    app.classList.remove('app-hidden');
    setTimeout(()=>boot.remove(), 700);
  }

  function skip(){ skipped = true; finish(); }
  window.addEventListener('keydown', skip, {once:true});
  boot.addEventListener('click', skip, {once:true});

  let i = 0;
  function next(){
    if (skipped) return;
    if (i >= lines.length) { setTimeout(finish, 250); return; }
    const ln = lines[i++];
    const span = document.createElement('span');
    span.className = 'boot-line' + (ln.cls ? ' bl-'+ln.cls : '');
    span.textContent = ln.t + '\n';
    log.appendChild(span);
    log.parentElement.scrollTop = log.parentElement.scrollHeight;
    setTimeout(next, ln.d || 40);
  }
  // small delay so the CRT power-on animation can play
  setTimeout(next, 350);
})();
