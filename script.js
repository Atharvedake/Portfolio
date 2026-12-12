/* Atharv Edake portfolio - all behaviour (vanilla JavaScript, no libraries). See README.md.
   TABLE OF CONTENTS (search for the comment text):
   EDIT YOUR LINKS HERE ............ contact links (LINKS object)
   reveal / tabs helper ............ scroll reveal + generic tab component
   DETECTION & MONITORING .......... SVG pipeline map (RN nodes, RE edges)
   NETWORK TRAFFIC ANALYSIS ........ tab content (VU array)
   INCIDENT RESPONSE WORKFLOW ...... 7 stages (FL, FV) + Skills data (PHS, GRS, DSC)
   PROJECTS ........................ project data (PRJ), cards, popup, filters
   DECRYPT / SURNAME TRANSFORM ..... EDAKE decrypt + cursor scramble
   hero spotlight / custom cursor .. torch light + target-lock cursor
   HERO NETWORK .................... canvas network behind the hero
   BACKGROUND ...................... corruption blocks + hex fragments canvas
   NAME STUTTER GLITCH ............. RGB-split bursts + red streaks on the name
   SCROLL PROGRESS ................. bottom-left [####------] status bar
   TARGET PROFILE .................. visitor panel (read locally, nothing sent)
   HERO TERMINAL ................... interactive terminal (commands, nmap simulation)
   BOOT ............................ secure-handshake intro overlay
*/
// ===== EDIT YOUR LINKS HERE =====
var LINKS={Email:"mailto:Atharvedake2906@gmail.com",LinkedIn:"https://www.linkedin.com/in/atharv-edake-1929am/",GitHub:"https://github.com/Atharvedake?tab=repositories"}; // e.g. Email:"mailto:you@example.com"
var $=function(s,r){return(r||document).querySelector(s)};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var BOOTED=true,bq=[];function onBoot(f){BOOTED?f():bq.push(f)}
var SEEN=false;try{SEEN=!!sessionStorage.getItem('ae_boot')}catch(e){}
if(!RM&&!SEEN){BOOTED=false}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e}

// contact links
document.querySelectorAll('.chan a').forEach(function(a){var u=LINKS[a.dataset.ph];if(u){a.href=u;if(u.indexOf('http')===0){a.target='_blank';a.rel='noopener'}$('[data-s]',a).textContent=u.replace('mailto:','')}});

// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');tear()}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(s){io.observe(s)});
function tear(){}

// tabs helper
function tabs(host,items,render,start){var btns=[];items.forEach(function(it,i){var b=el('button','',it.n);b.setAttribute('role','tab');b.onclick=function(){sel(i)};host.appendChild(b);btns.push(b)});
function sel(i){btns.forEach(function(b,j){b.setAttribute('aria-selected',j===i)});render(items[i],i)}sel(start||0)}

// DETECTION & MONITORING (illustrative SIEM pipeline)
var RN=[
{n:'SIEM Server',k:'CORE',x:350,y:210,d:'The central Wazuh monitoring server that receives, stores and analyses the logs sent by the endpoints.',t:['Wazuh','SIEM']},
{n:'Windows Endpoint',k:'SOURCE',x:90,y:90,d:'A Windows machine in the lab whose event logs are sent to the central server.',t:['Windows','Wazuh']},
{n:'Linux Endpoint',k:'SOURCE',x:90,y:330,d:'A Linux machine in the lab whose system and authentication logs are sent to the central server.',t:['Linux','Wazuh']},
{n:'Log Ingestion',k:'PIPELINE',x:220,y:210,d:'The pipeline that brings logs from both endpoints into one place for analysis.',t:['Wazuh','Log Analysis']},
{n:'Rules & Alerts',k:'DETECTION',x:500,y:90,d:'Rules turn raw events into alerts that are worth investigating.',t:['Wazuh','SIEM']},
{n:'Dashboard',k:'VISIBILITY',x:500,y:330,d:'A single view of events and alerts across all endpoints.',t:['Wazuh']},
{n:'Analyst Review',k:'RESPONSE',x:630,y:210,d:'Where alerts are reviewed, investigated and turned into a ticket or a response.',t:['Log Analysis','MITRE ATT&CK']}];
var RE=[[1,3],[2,3],[3,0],[0,4],[0,5],[4,6],[5,6]];
var svg=$('#map'),NS='http://www.w3.org/2000/svg',ed=[];
function mk(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
RE.forEach(function(e,j){var a=RN[e[0]],b=RN[e[1]];ed[j]=mk('line',{'class':'edge',x1:a.x,y1:a.y,x2:b.x,y2:b.y});if(!RM){var c=mk('circle',{r:2.6,fill:'#E63946'});mk('animateMotion',{dur:(2.4+j*.3)+'s',begin:(j*.45)+'s',repeatCount:'indefinite',path:'M'+a.x+','+a.y+' L'+b.x+','+b.y},c)}});
var ns=[];RN.forEach(function(n,i){var g=mk('g',{'class':'node',tabindex:0,role:'button','aria-label':n.n});
g.innerHTML='<circle class="pulse" cx="'+n.x+'" cy="'+n.y+'" r="16"/><circle cx="'+n.x+'" cy="'+n.y+'" r="'+(i?16:24)+'"/><text x="'+n.x+'" y="'+(n.y+(i?34:42))+'" text-anchor="middle">'+n.n.toUpperCase()+'</text>';
function pick(){ns.forEach(function(q){q.classList.remove('sel')});ed.forEach(function(l){l.classList.remove('hot')});g.classList.add('sel');RE.forEach(function(e,j){if(e[0]===i||e[1]===i)ed[j].classList.add('hot')});$('#rId').textContent='NODE 0'+(i+1)+' // '+n.k;$('#rT').textContent=n.n;$('#rD').textContent=n.d;var t=$('#rTools');t.innerHTML='';n.t.forEach(function(x){t.appendChild(el('span','tag hot',x))})}
g.onclick=pick;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}};ns.push(g)});ns[0].onclick();

// NETWORK TRAFFIC ANALYSIS
var VU=[
{n:'Packet Capture',d:'Capturing live traffic on a network interface and saving it as a pcap file so it can be analysed later.',g:'Interface → capture → .pcap file → analysis',m:'Capture scope, accurate timestamps, and enough context to reproduce what happened.',t:['Wireshark','pcap']},
{n:'DNS',d:'Name lookups that turn domain names into IP addresses. One of the first things visible in normal user activity.',g:'Client → DNS query → resolver → DNS response (IP)',m:'Query names, response codes, and unusually long or repeated lookups.',t:['Wireshark']},
{n:'TCP',d:'Connection-oriented transport. Sessions begin with a three-way handshake and end with a close.',g:'SYN → SYN/ACK → ACK → data → FIN',m:'Handshake completion, resets (RST), retransmissions and unusual connection patterns.',t:['Wireshark']},
{n:'HTTP',d:'Web requests and responses carried over TCP, readable in plain text when the traffic is not encrypted.',g:'Client → GET /page → server → 200 OK + content',m:'Request methods, URLs, status codes and user agents, and whether the traffic is encrypted.',t:['Wireshark']},
{n:'Normal vs Unusual',d:'Knowing what normal user activity looks like makes unusual traffic easier to spot.',g:'Baseline → compare → investigate',m:'Unexpected destinations, spikes in volume, and protocols that do not match the host’s role.',t:['Wireshark','Log Analysis']},
{n:'Display Filters',d:'Wireshark display filters narrow thousands of packets down to the conversation that matters.',g:'dns | tcp | http → filtered view → follow stream',m:'Start broad, filter by protocol, then follow the stream to read the full exchange.',t:['Wireshark']}];
tabs($('#vTabs'),VU,function(v){var b=$('#vBody');b.innerHTML='<div class="mono" style="color:var(--r)">TOPIC // '+v.n.toUpperCase()+'</div><h3 style="margin-top:8px">'+v.n+'</h3><h4 class="mono">Description</h4><p>'+v.d+'</p><h4 class="mono">Simplified flow</h4><p class="mono" style="color:var(--tx)">'+v.g+'</p><h4 class="mono">What to look for</h4><p>'+v.m+'</p><div style="margin-top:16px">'+v.t.map(function(x){return'<span class="tag">'+x+'</span>'}).join('')+'</div>';tear()});

// VAPT & INCIDENT RESPONSE WORKFLOWS
var WF_MODES=[
  {
    id:'vapt',
    n:'VAPT / PENTESTING (OWASP WSTG)',
    btn:'▶ PLAY VAPT FLOW',
    note:'BASED ON OWASP WSTG & PTES PENETRATION TESTING METHODOLOGY. AUTHORIZED LAB ONLY.',
    items:[
      ['Scope','Define target boundaries, rules of engagement, and lab authorization.',['PTES','ROE','Docker Lab'],'Establish permitted targets (e.g. 127.0.0.1:3000), test boundaries, and safe lab rules before sending packets.'],
      ['Recon','Map attack surface, technology stack, and exposed entry points.',['Nmap','WhatWeb','robots.txt'],'Fingerprint web servers, inspect headers/CORS policies, and review robots.txt or client-side routes.'],
      ['Enumerate','Discover hidden endpoints, parameters, and valid service banners.',['FFUF','Gobuster','Nmap -sV'],'Run filtered fuzzing (ffuf -fs 9984) to isolate real endpoints like /ftp and map API routes.'],
      ['Vuln Scan','Test inputs, auth logic, and client DOM against OWASP Top 10.',['OWASP Top 10','Burp Proxy','OWASP WSTG'],'Intercept HTTP traffic in Burp Proxy to audit authentication tokens, input handling, and CSP/headers.'],
      ['Exploit','Validate real exploitability using controlled proof-of-concept payloads.',['Burp Repeater','SQLi (CWE-89)','DOM XSS'],'Replay tampered requests in Burp Repeater (\' OR 1=1-- auth bypass, DOM XSS payloads) to prove impact.'],
      ['Impact','Assess post-exploitation exposure and privilege boundaries.',['Admin Takeover','JWT','CWE Mapping'],'Verify whether exploitation grants administrative access, sensitive file exposure, or account takeover.'],
      ['VAPT Report','Document reproducible PoCs, risk severity, and developer fixes.',['VAPT-001','CVSS','Remediation'],'Deliver clear severity ratings, screenshots, parameterized query fixes, and CSP/CORS hardening steps.']
    ],
    diag:[
      '[ SCOPE ] ──▶ [ ROE ] ──▶ [ AUTHORIZED TARGET ]',
      '[ TARGET ] ──▶ [ TECH + HEADERS ] ──▶ [ SURFACE MAP ]',
      '[ WORDLIST ] ──▶ [ FFUF -fs 9984 ] ──▶ [ /ftp + API ]',
      '[ PROXY ] ──▶ [ OWASP WSTG ] ──▶ [ FLAW HYPOTHESIS ]',
      '[ REPEATER ] ──▶ [ SQLi / XSS ] ──▶ [ CONFIRMED POC ]',
      '[ BYPASS ] ──▶ [ ADMIN JWT ] ──▶ [ BUSINESS IMPACT ]',
      '[ CWE / CVSS ] ──▶ [ POC SHOTS ] ──▶ [ REMEDIATION ]'
    ]
  },
  {
    id:'ir',
    n:'SOC / INCIDENT RESPONSE (NIST)',
    btn:'▶ PLAY RESPONSE FLOW',
    note:'BASED ON THE NIST INCIDENT RESPONSE LIFECYCLE. LAB AND EDUCATIONAL SCENARIOS ONLY.',
    items:[
      ['Prepare','Set up monitoring and logging before anything happens.',['Wazuh','SIEM','osTicket'],'Deploy log sources, decide what counts as an incident, and keep a ticketing process ready.'],
      ['Detect','Spot suspicious activity from alerts and logs.',['Wazuh','SIEM','Log Analysis'],'Alerts and log review surface events that need a closer look.'],
      ['Triage','Decide what is real and what matters first.',['osTicket','MITRE ATT&CK'],'Prioritise by impact and urgency, the same intake and prioritisation flow used in a help desk.'],
      ['Analyze','Work out the scope and the cause.',['Wireshark','Log Analysis'],'Correlate logs and packet captures into a timeline to understand what happened.'],
      ['Contain','Stop it from spreading.',['Active Directory','Windows','Linux'],'Isolate affected systems and limit access, for example by adjusting account permissions.'],
      ['Recover','Remove the cause and restore normal operation.',['Windows','Linux','systemctl'],'Clean up, restore services, and verify that everything works as expected.'],
      ['Document & Improve','Write it up and strengthen detection.',['NIST Framework','MITRE ATT&CK','osTicket'],'Record what happened, capture lessons learned, and improve rules and processes.']
    ],
    diag:[
      '[ LOG SOURCES ] ──▶ [ SIEM ] ──▶ [ ALERT RULES ]',
      '[ EVENTS ] ──▶ [ ALERT ] ──▶ [ TICKET ]',
      '[ ALERT ] ──▶ [ SEVERITY ] ──▶ [ ASSIGN ]',
      '[ LOGS + PCAP ] ──▶ [ TIMELINE ] ──▶ [ ROOT CAUSE ]',
      '[ AFFECTED HOST ] ──▶ [ ISOLATE ] ──▶ [ LIMIT ACCESS ]',
      '[ CLEAN ] ──▶ [ RESTORE ] ──▶ [ VERIFY ]',
      '[ REPORT ] ──▶ [ LESSONS ] ──▶ [ NEW RULES ]'
    ]
  }
];
var wfHost=$('#wfTabs'),fl=$('#flow'),wfNote=$('#wfNote'),curWF=WF_MODES[0],pl=null,wfIdx=0;
function stop(){if(pl){clearInterval(pl);pl=null;$('#play').textContent=curWF.btn}}
function fs(i,q){if(!q)stop();wfIdx=i;var FL=curWF.items,FV=curWF.diag;fl.style.setProperty('--p',i/(FL.length-1));[].forEach.call(fl.children,function(b,j){b.setAttribute('aria-selected',j===i);b.classList.toggle('done',j<i)});var f=FL[i];$('#fBody').innerHTML='<div class="mono" style="color:var(--r)">'+curWF.id.toUpperCase()+' STAGE 0'+(i+1)+' / 0'+FL.length+'</div><h3 style="margin-top:8px">'+f[0]+'</h3><h4 class="mono">Explanation</h4><p>'+f[1]+'</p><h4 class="mono">Approach</h4><p>'+f[3]+'</p><div class="diag">'+FV[i]+'</div><div style="margin-top:16px">'+f[2].map(function(x){return'<span class="tag">'+x+'</span>'}).join('')+'</div>';tear()}
function renderWFMode(mode){stop();curWF=mode;fl.innerHTML='';mode.items.forEach(function(f,i){var b=el('button','','<span class="dot">0'+(i+1)+'</span><span class="t">'+f[0]+'</span>');b.setAttribute('role','tab');b.onclick=function(){fs(i)};fl.appendChild(b)});$('#play').textContent=mode.btn;if(wfNote)wfNote.textContent=mode.note;fs(0)}
if(wfHost){tabs(wfHost,WF_MODES,function(m){renderWFMode(m)},0)}else{renderWFMode(WF_MODES[0])}
$('#play').onclick=function(){if(pl){stop();return}var i=0;fs(0,1);$('#play').textContent='■ STOP';pl=setInterval(function(){i++;if(i>=curWF.items.length){stop();return}fs(i,1)},1400)};

var ex=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')};
var PHS=[['Recon',['Network Scanning','Nmap','FFUF','Gobuster','Dirb','Searchsploit']],['Enumerate',['Vulnerability Assessment','Burp Suite','OWASP WSTG','OWASP API Top 10','Nikto']],['Exploit',['Penetration Testing','Network Pentesting','Web Application Security','SQL Injection','Cross-Site Scripting (XSS)','BOLA / Mass Assignment','CSRF','Metasploit','Netcat','VAPT Reporting']],['Detect & Respond',['Wireshark','SIEM','Splunk Enterprise','Suricata IDS','Log Analysis','Incident Response']]];
var GRS=[['Standards & frameworks',['OWASP Top 10','OWASP API Top 10','OWASP WSTG','PTES / CVSS v3.1','MITRE ATT&CK','NIST Framework']],['Operating systems',['Kali Linux','Parrot OS','Windows']]];
var DSC={'Network Scanning':'find live hosts and open ports in scope','Nmap':'65,535-port discovery, service/version & NSE vuln scanning','FFUF':'fast web fuzzing with size filtering (-fs) for SPA/API discovery','Gobuster':'brute-force directories and subdomains','Dirb':'web content and directory scanner','Searchsploit':'Exploit-DB CVE & vulnerable service correlation','Vulnerability Assessment':'identify, rate and prioritise weaknesses','OWASP WSTG':'Web Security Testing Guide assessment methodology','OWASP API Top 10':'API security assessment (BOLA/IDOR, Mass Assignment, JWT, Rate Limit)','Nikto':'web server misconfiguration and known-issue scanner','Burp Suite':'intercept, modify and exploit web application & API traffic','Penetration Testing':'authorised simulated attack to validate weaknesses','Network Pentesting':'PTES full-port recon, FTP/SMB enum & shell validation','Web Application Security':'testing apps against common web risks','SQL Injection':'untrusted input altering database queries','Cross-Site Scripting (XSS)':'script injected into pages other users view','BOLA / Mass Assignment':'API object-level IDOR & privilege property injection (API1/API3)','CSRF':'forged requests riding a user session','Metasploit':'exploitation framework for controlled lab validation','Netcat':'bindshell validation and network connection testing','VAPT Reporting':'CVSS v3.1/CWE scoring, PoC documentation and remediation guidance','Wireshark':'packet capture and protocol analysis','SIEM':'central log collection and correlation (Wazuh / OpenSearch)','Splunk Enterprise':'Dockerized Splunk 10.6.2.5 SPL hunting & SOC dashboards','Suricata IDS':'real-time network intrusion detection with eve.json alerting','Log Analysis':'spotting suspicious activity in logs','EDR / IDS / IPS':'endpoint and network detection and prevention','Incident Response':'contain, investigate and recover from incidents','OWASP Top 10':'the most critical web application risks','PTES / CVSS v3.1':'Penetration Testing Execution Standard and severity scoring','MITRE ATT&CK':'knowledge base of adversary techniques','NIST Framework':'cybersecurity risk management guidance','Cyber Kill Chain':'the stages of an intrusion','Kali Linux':'security-focused Linux distribution','Parrot OS':'security-focused Linux distribution','Windows':'client and server environments to assess'};
tabs($('#aTabs'),PHS.map(function(p,i){return{n:'0'+(i+1)+' · '+p[0],i:p[1]}}),function(c){$('#aBody').innerHTML=c.i.map(function(x,n){return'<div class="sc" style="animation-delay:'+n*70+'ms"><b>'+ex(x)+'</b><span>'+ex(DSC[x]||'')+'</span></div>'}).join('')});
$('#aGrp').innerHTML=GRS.map(function(g){return'<div><h4 class="mono">'+g[0]+'</h4>'+g[1].map(function(x){return'<span class="tag" title="'+ex(DSC[x]||'')+'">'+ex(x)+'</span>'}).join('')+'</div>'}).join('');
// PROJECTS: real hands-on lab projects synced with github.com/Atharvedake/soc-operations-home-lab & penetration-testing-vapt-lab
var GH_REPO='https://github.com/Atharvedake/soc-operations-home-lab';
var GH_RAW='https://raw.githubusercontent.com/Atharvedake/soc-operations-home-lab/main';
var VAPT_REPO='https://github.com/Atharvedake/penetration-testing-vapt-lab';
var VAPT_RAW='https://raw.githubusercontent.com/Atharvedake/penetration-testing-vapt-lab/main';
var PRJ=[
  ['Web Application VAPT (OWASP Juice Shop)',
   'Authorized Web Application VAPT against OWASP Juice Shop (Docker 127.0.0.1:3000) following OWASP WSTG & Top 10 (2021): bypassed admin authentication via SQLi (\' OR 1=1-- in Burp Repeater -> admin@juice-sh.op JWT), executed DOM XSS (<iframe src="javascript:...">), enumerated SPA-filtered routes with ffuf (-fs 9984) uncovering /ftp, flagged permissive CORS (*), and authored VAPT-001.',
   ['OWASP WSTG','Burp Suite','FFUF','SQLi (CWE-89)','DOM XSS (CWE-79)','VAPT-001'],
   ['VAPT-F01 (Critical / CWE-89): SQLi auth bypass & /#/administration takeover via Burp Repeater','VAPT-F02 (High / CWE-79): DOM-based XSS payload execution in /#/search?q= endpoint','VAPT-F03 (Medium / CWE-548): robots.txt & /ftp directory listing uncovered via ffuf -fs 9984','VAPT-F04 (Low / CWE-942): Nmap service/header recon revealing CORS (*) & missing headers + formal VAPT-001 report'],
   ['VAPT'],
   ['OWASP Top 10','Burp Suite','SQLi & DOM XSS','VAPT-001 Report'],
   {status:'COMPLETED · VAPT',cls:'live',repo:VAPT_REPO+'/tree/main/01-web-app-vapt-juiceshop',
    artifacts:[['VAPT Module 01 README',VAPT_REPO+'/blob/main/01-web-app-vapt-juiceshop/README.md'],['VAPT-001 Formal Report',VAPT_REPO+'/blob/main/01-web-app-vapt-juiceshop/reports/VAPT-001-OWASP-Juice-Shop.md'],['Burp SQLi PoC Evidence',VAPT_REPO+'/blob/main/01-web-app-vapt-juiceshop/burp-evidence/sqli-auth-bypass.txt'],['FFUF & Nmap Scan Logs',VAPT_REPO+'/tree/main/01-web-app-vapt-juiceshop/scans']],
    shots:[['Docker Lab Setup (127.0.0.1:3000)',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/01-lab-setup-docker.png'],['Nmap Service & Header Recon',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/02-nmap-recon.png'],['FFUF Endpoint Discovery (-fs 9984)',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/03-ffuf-endpoint-discovery.png'],['robots.txt Sensitive /ftp Path',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/04a-sensitive-dir-ftp-robots.png'],['/ftp Directory Listing Exposure',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/04b-ftp-directory-listing-browser.png'],['Burp Repeater SQLi Auth Bypass',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/05-sqli-auth-bypass-burp.png'],['DOM XSS Execution PoC',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/06-dom-xss-poc.png'],['Admin Panel Takeover (/#/administration)',VAPT_RAW+'/01-web-app-vapt-juiceshop/screenshots/07-admin-panel-takeover.png']]}],

  ['Network & Linux Infrastructure Penetration Testing',
   'Conducted a PTES & CVSS v3.1 Network Infrastructure VAPT against a Metasploitable 2 Linux VM (192.168.1.136): mapped 30 open TCP ports via full 65,535-port Nmap (-p-), validated an unauthenticated root bindshell on 1524/tcp via netcat (CWE-306), enumerated anonymous FTP & Samba 3.0.20 null sessions (CVE-2007-2447), correlated vsFTPd 2.3.4 (CVE-2011-2523) & UnrealIRCd via Nmap NSE/searchsploit, and authored VAPT-002.',
   ['PTES / CVSS v3.1','Nmap (-p-)','Netcat (1524/tcp)','SMB / FTP Enum','Searchsploit','VAPT-002'],
   ['VAPT-N01 (Critical / CWE-306): Unauthenticated root bindshell validated via netcat on 1524/tcp','VAPT-N02 (Critical / CVE-2011-2523): Vulnerable vsFTPd 2.3.4 (21/tcp) & UnrealIRCd (6667/tcp) via Nmap NSE','VAPT-N03 (Critical / CVE-2007-2447): Outdated Samba 3.0.20 (139/445) null-session & SMBv1 exposure','VAPT-N04/N05 (High/Med): Anonymous FTP login & cleartext Telnet/rlogin/SSLv2 documented in VAPT-002'],
   ['NET_VAPT','VAPT'],
   ['PTES Network VAPT','Root Bindshell PoC','FTP & SMB Enum','VAPT-002 Report'],
   {status:'COMPLETED · VAPT',cls:'live',repo:VAPT_REPO+'/tree/main/02-network-infra-pentest',
    artifacts:[['VAPT Module 02 README',VAPT_REPO+'/blob/main/02-network-infra-pentest/README.md'],['VAPT-002 Formal Report',VAPT_REPO+'/blob/main/02-network-infra-pentest/reports/VAPT-002-Network-Infrastructure.md'],['Nmap Full Scan (nmap-full.txt)',VAPT_REPO+'/blob/main/02-network-infra-pentest/scans/nmap-full.txt'],['Nmap NSE Vuln Scan',VAPT_REPO+'/blob/main/02-network-infra-pentest/scans/nmap-vuln-targeted.txt'],['SMB Enumeration Log',VAPT_REPO+'/blob/main/02-network-infra-pentest/scans/smb-enum.txt']],
    shots:[['Isolated Lab Connectivity (192.168.1.136)',VAPT_RAW+'/02-network-infra-pentest/screenshots/01-isolated-lab-network.png'],['Full 65,535-Port Nmap Recon (30 Open)',VAPT_RAW+'/02-network-infra-pentest/screenshots/02-nmap-full-scan.png'],['Unauthenticated Root Bindshell (1524/tcp)',VAPT_RAW+'/02-network-infra-pentest/screenshots/03-bindshell-1524-root-poc.png'],['Anonymous FTP & SMB Null-Session Enum',VAPT_RAW+'/02-network-infra-pentest/screenshots/04-ftp-smb-enumeration.png'],['Nmap Vuln & Searchsploit Correlation',VAPT_RAW+'/02-network-infra-pentest/screenshots/05-cve-vuln-correlation.png']]}],

  ['REST API Security Testing (OWASP API Top 10)',
   'Executed an OWASP API Security Top 10 (2023) assessment against OWASP Juice Shop REST API (127.0.0.1:3000): exploited Mass Assignment ("role":"admin" during registration, API3:2023), proved BOLA/IDOR on /rest/basket/1 via cross-user JWT (API1:2023), uncovered password hash exposure & missing exp claims in JWTs (API2:2023), verified absent login rate limiting (10x HTTP 401, API4:2023), and authored VAPT-003.',
   ['OWASP API Top 10','Mass Assignment','BOLA / IDOR','JWT Audit','Rate Limiting','VAPT-003'],
   ['API-F01 (Critical / API3:2023 BOPLA): Mass Assignment privilege escalation via "role":"admin" injection','API-F02 (High / API1:2023 BOLA): Broken Object Level Auth accessing /rest/basket/1 using customer1 JWT','API-F03 (Medium / API2:2023 Auth): JWT payload exposes password hash and lacks token expiry (exp)','API-F04 (Medium / API4:2023 Rate Limit): No throttling on /rest/user/login (10x HTTP 401) + VAPT-003'],
   ['API_VAPT','VAPT'],
   ['OWASP API Top 10','Mass Assignment','BOLA / IDOR & JWT','VAPT-003 Report'],
   {status:'COMPLETED · VAPT',cls:'live',repo:VAPT_REPO+'/tree/main/03-api-security-testing',
    artifacts:[['VAPT Module 03 README',VAPT_REPO+'/blob/main/03-api-security-testing/README.md'],['VAPT-003 Formal Report',VAPT_REPO+'/blob/main/03-api-security-testing/reports/VAPT-003-REST-API-Security.md']],
    shots:[['API Health Check (/api/Products)',VAPT_RAW+'/03-api-security-testing/screenshots/01-api-target-healthcheck.png'],['Mass Assignment Admin PrivEsc (API3)',VAPT_RAW+'/03-api-security-testing/screenshots/02-api-mass-assignment.png'],['BOLA / IDOR Basket Access (API1)',VAPT_RAW+'/03-api-security-testing/screenshots/03-api-bola-idor.png'],['JWT Payload Exposure & Rate Limit Audit',VAPT_RAW+'/03-api-security-testing/screenshots/04-jwt-and-rate-limit.png']]}],

  ['Centralized SIEM Log Pipelines & Alert Correlation',
   'Engineered a Wazuh SIEM pipeline (Filebeat-OSS, OpenSearch Indexer & Dashboards) across Target-Ubuntu (001) & WinServer-DC (002), authored custom Rules 100010 (SSH), 100011 (Windows 4625) & 100012 (Web 404), enabled realtime FIM on /var/www/html (Rules 554/553), automated firewall-drop Active Response (651/652), and built a custom SOC Operations Overview dashboard.',
   ['Wazuh SIEM','OpenSearch','Filebeat-OSS','FIM (554/553)','Rules 100010-12'],
   ['Linux (Target-Ubuntu) & Windows (WinServer-DC) SIEM telemetry pipeline','Multi-layer correlation Rules 100010 (SSH), 100011 (4625) & 100012 (Web 404)','Realtime File Integrity Monitoring (FIM) on /var/www/html & Active Response (651/652)','Custom interactive SOC Operations Overview dashboard in OpenSearch'],
   ['BLUE'],
   ['Wazuh & OpenSearch','Rules 100010-12','Realtime FIM','SOC Dashboard'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/01-wazuh-siem-lab',
    artifacts:[['Module 01 README',GH_REPO+'/blob/main/01-wazuh-siem-lab/README.md'],['local_rules.xml (100010-12)',GH_REPO+'/blob/main/01-wazuh-siem-lab/configs/local_rules.xml'],['active-response.conf',GH_REPO+'/blob/main/01-wazuh-siem-lab/configs/active-response.conf']],
    shots:[['Wazuh Dashboard Online',GH_RAW+'/01-wazuh-siem-lab/screenshots/01-wazuh-dashboard.png'],['Endpoint Agent Active (target-ubuntu)',GH_RAW+'/01-wazuh-siem-lab/screenshots/02-wazuh-agent-active.png'],['Rule 5710 SSH Brute-Force Alert',GH_RAW+'/01-wazuh-siem-lab/screenshots/03-rule-5710-alert.png'],['Rule 100010 & Active Response (651/652)',GH_RAW+'/01-wazuh-siem-lab/screenshots/04-custom-rule-active-response.png'],['Web 404 Burst (100012) & Realtime FIM',GH_RAW+'/01-wazuh-siem-lab/screenshots/05-fim-and-web-correlation.png'],['Custom SOC Operations Overview Dashboard',GH_RAW+'/01-wazuh-siem-lab/screenshots/06-custom-soc-dashboard.png']]}],

  ['Threat Detection, Log Hunting & Server Hardening',
   'Investigated Linux SSH brute-force (journald) and Apache2 Nmap NSE scans (access.log), hardened Apache2 via ServerTokens Prod & systemctl, deployed Sysmon64 on WinServer-DC, hunted RDP Event ID 4625 -> 4624 -> 4672 chains, and authored formal INC-001/002 reports plus portable Wazuh DQL, Splunk SPL, Sentinel KQL & Sigma hunting queries.',
   ['Sysmon64','Event ID 4625/4672','DQL / SPL / KQL','Sigma','Apache2'],
   ['Linux SSH brute-force & Apache2 access.log Nmap NSE hunting','Apache2 hardening (ServerTokens Prod, ServerSignature Off via systemctl)','Sysmon64 & Windows RDP 4625 -> 4624 -> 4672 hunting (Rules 92031/92033)','Formal INC-001/002 reports & portable Wazuh DQL / Splunk SPL / Sentinel KQL / Sigma queries'],
   ['BLUE'],
   ['Sysmon64','Multi-SIEM Hunting','Server Hardening','INC Reports'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/02-log-analysis-hunting',
    artifacts:[['Module 02 README',GH_REPO+'/blob/main/02-log-analysis-hunting/README.md'],['hunting-queries.md (DQL/SPL/KQL/Sigma)',GH_REPO+'/blob/main/02-log-analysis-hunting/hunting-queries.md'],['INC-001 Report (Linux SSH/Recon)',GH_REPO+'/blob/main/02-log-analysis-hunting/reports/INC-001-Recon-SSH-BruteForce.md'],['INC-002 Report (Windows RDP/Sysmon)',GH_REPO+'/blob/main/02-log-analysis-hunting/reports/INC-002-Windows-RDP-BruteForce.md']],
    shots:[['Log Hunting (journalctl & Apache)',GH_RAW+'/02-log-analysis-hunting/screenshots/02-log-hunting-evidence.png'],['Apache2 Hardening Verified',GH_RAW+'/02-log-analysis-hunting/screenshots/01-apache-hardening.png'],['Windows RDP 4625->4624->4672 in Wazuh',GH_RAW+'/02-log-analysis-hunting/screenshots/03-windows-rdp-4625-4624-4672-sysmon.png'],['Windows Sysmon Telemetry (92031/92033)',GH_RAW+'/02-log-analysis-hunting/screenshots/04-windows-sysmon-telemetry.png']]}],

  ['Network Traffic Analysis & IDS/IPS Threat Hunting',
   'Deployed Suricata 8.0.3 IDS on Target-Ubuntu (enp0s8) with Emerging Threats + custom local.rules, forwarded eve.json into Wazuh (Rule 86601), captured soc-lab.capture.pcap, and hunted Nmap SYN scans (Win=1024), HTTP C2 beacons (Evil-C2-Beacon/1.0), and DNS tunneling via Wireshark & Zeek.',
   ['Suricata 8.0','Wireshark','Zeek','Wazuh Rule 86601','PCAP'],
   ['Suricata 8.0.3 deployment with Emerging Threats & custom local.rules','Ingesting Suricata eve.json alerts directly into Wazuh SIEM (Rule 86601)','Wireshark inspection of Nmap SYN scans (Win=1024), HTTP C2 & DNS exfil','Offline Zeek forensics extracting conn.log, http.log & dns.log'],
   ['BLUE'],
   ['Suricata IDS','Wireshark','Zeek Forensics','PCAP Hunting'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/03-network-ids-pcap',
    artifacts:[['Module 03 README',GH_REPO+'/blob/main/03-network-ids-pcap/README.md'],['Suricata local.rules',GH_REPO+'/blob/main/03-network-ids-pcap/rules/local.rules'],['soc-lab.capture.pcap',GH_REPO+'/blob/main/03-network-ids-pcap/pcaps/soc-lab.capture.pcap'],['Zeek http.log',GH_REPO+'/blob/main/03-network-ids-pcap/pcaps/http.log']],
    shots:[['Suricata eve.json Alerts',GH_RAW+'/03-network-ids-pcap/screenshots/01-suricata-eve-alerts.png'],['Wazuh Suricata Dashboard (Rule 86601)',GH_RAW+'/03-network-ids-pcap/screenshots/02-wazuh-suricata-dashboard.png'],['Wireshark Deep Packet Inspection',GH_RAW+'/03-network-ids-pcap/screenshots/03-wireshark-pcap-analysis.png'],['Zeek Structured Log Extraction',GH_RAW+'/03-network-ids-pcap/screenshots/04-zeek-logs.png']]}],

  ['Incident Response Ticketing & Help Desk Workflow',
   'Containerized osTicket incident intake portal (osticket-app on port 8080 + mariadb:10.11 osticket-db) via Docker Compose to triage lab SOC alerts (Ticket #803941 INC-001 Resolved & Ticket #363307 INC-002 Open) with Default SLA, MITRE ATT&CK tags (T1110.001, T1021.001, T1078), and NIST SP 800-61 IR tracking.',
   ['Docker Compose','osTicket','MariaDB 10.11','NIST SP 800-61','MITRE ATT&CK'],
   ['Dockerized osTicket (port 8080) & MariaDB 10.11 stack via docker-compose.yml','Ticket #803941 (INC-001, Resolved): SSH Brute Force Rule 100010 & Nmap Recon','Ticket #363307 (INC-002, Open): Windows RDP 4625 -> 4624 + 4672 w/ T1110.001/T1021.001','NIST SP 800-61 IR stages & Default SLA severity triage workflow'],
   ['SYSTEMS'],
   ['Docker Compose','osTicket IR','MariaDB 10.11','NIST SP 800-61'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/04-osticket-ir-workflow',
    artifacts:[['Module 04 README',GH_REPO+'/blob/main/04-osticket-ir-workflow/README.md'],['docker-compose.yml',GH_REPO+'/blob/main/04-osticket-ir-workflow/configs/docker-compose.yml']],
    shots:[['osTicket Queue (INC-001 & INC-002)',GH_RAW+'/04-osticket-ir-workflow/screenshots/01-osticket-ticket-queue.png'],['NIST IR Triage (#363307 / INC-002)',GH_RAW+'/04-osticket-ir-workflow/screenshots/02-osticket-nist-ir-triage.png'],['Docker Containers (osticket-app & db)',GH_RAW+'/04-osticket-ir-workflow/screenshots/03-docker-containers.png']]}],

  ['Active Directory Identity & Access Management (IAM) Lab',
   'Promoted WinServer-DC (Windows Server 2022) to an Active Directory Domain Controller (soclab.local), structured child OUs (IT_Admins, SOC_Analysts, Finance_Users, Security_Groups), enforced Least-Privilege RBAC delegation on Finance_Users, and validated Account Lockout Policy (5 attempts, 15m) alerts via Event ID 4740, Rule 60115 & Rule 100011 in Wazuh SIEM.',
   ['Active Directory','Windows Server 2022','RBAC Delegation','Event ID 4740','Wazuh SIEM'],
   ['AD DS Domain Controller promotion (soclab.local) on WinServer-DC','Isolated OUs (IT_Admins, SOC_Analysts, Finance_Users, Security_Groups)','Least-Privilege RBAC delegation for Finance_Users password reset','Account Lockout Policy (Threshold: 5, 15m) & Wazuh Rule 60115 / 100011 alerts'],
   ['SYSTEMS'],
   ['Active Directory','WinServer 2022','RBAC & Lockout','Event ID 4740'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/05-active-directory-iam',
    artifacts:[['Module 05 README',GH_REPO+'/blob/main/05-active-directory-iam/README.md'],['ad-iam-setup.ps1',GH_REPO+'/blob/main/05-active-directory-iam/docs/ad-iam-setup.ps1']],
    shots:[['AD OUs & RBAC Security Groups',GH_RAW+'/05-active-directory-iam/screenshots/01-ad-ous-groups-rbac.png'],['Domain Lockout Policy & Event 4740',GH_RAW+'/05-active-directory-iam/screenshots/02-ad-lockout-policy-powershell.png'],['Wazuh SIEM AD Lockout Alerts',GH_RAW+'/05-active-directory-iam/screenshots/03-ad-security-events-wazuh.png']]}],

  ['Splunk Enterprise Threat Hunting & Network Telemetry Analytics',
   'Deployed Splunk Enterprise (10.6.2.5) in a containerized Docker environment, ingested structured Zeek network telemetry (conn.log, http.log, dns.log via zeek-lab-events.json), authored SPL queries using eval, coalesce, and stats to isolate Nmap port scans (REJ/RSTO), HTTP C2 beaconing (Evil-C2-Beacon/1.0), and DNS exfiltration queries, and built a custom soc_splunk_threat_hunting dashboard.',
   ['Splunk Enterprise','SPL','Zeek','Docker','Threat Hunting','Dashboards'],
   ['Deployed Splunk Enterprise (10.6.2.5) in a containerized Docker environment and ingested structured Zeek network telemetry (conn.log, http.log, dns.log) captured from live lab reconnaissance and C2 simulations.','Authored SPL (Search Processing Language) threat hunting queries using eval, coalesce, and stats to isolate Nmap port scan states (REJ/RSTO), simulated HTTP C2 beaconing (Evil-C2-Beacon/1.0), and suspicious long-subdomain DNS exfiltration queries.','Built a custom soc_splunk_threat_hunting dashboard visualizing targeted destination ports and anomalous HTTP/DNS indicators for Tier 1-2 analyst triage.'],
   ['SPL','BLUE'],
   ['Splunk 10.6.2.5','SPL Hunting','Zeek JSON','SOC Dashboard'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/06-splunk-threat-hunting',
    artifacts:[['Module 06 README',GH_REPO+'/blob/main/06-splunk-threat-hunting/README.md'],['zeek-lab-events.json',GH_REPO+'/blob/main/06-splunk-threat-hunting/data/zeek-lab-events.json']],
    shots:[['Splunk SPL Hunting (C2 & DNS Exfil)',GH_RAW+'/06-splunk-threat-hunting/screenshots/01-splunk-spl-hunting.png'],['Custom Dashboard (soc_splunk_threat_hunting)',GH_RAW+'/06-splunk-threat-hunting/screenshots/02-splunk-soc-dashboard.png']]}],

  ['Phishing Email Investigation & Python IOC Automation',
   'Performed Tier 1 SOC phishing forensics on a simulated spear-phishing message (suspicious-invoice-phish.eml), verified Authentication-Results (spf=fail, dkim=none, dmarc=fail on 198.51.100.42), flagged typosquatted domains (micr0soft-support.example) & anchor spoofing via Python (analyze_eml.py), computed attachment SHA256 hashes, and authored formal report INC-003.',
   ['Python Automation','EML Forensics','SPF/DKIM/DMARC','MITRE T1566','INC-003'],
   ['Authentication header analysis (spf=fail, dkim=none, dmarc=fail for 198.51.100.42)','Typosquatted From vs Return-Path / Reply-To domain spoofing detection','Python analyze_eml.py extracting deceptive <a href> anchors & attachment SHA256','Formal 13-section INC-003 investigation report mapped to T1566.001 / T1566.002 / T1036'],
   ['PHISH','BLUE'],
   ['.eml Forensics','SPF/DKIM/DMARC','analyze_eml.py','INC-003 Report'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/07-phishing-email-investigation',
    artifacts:[['Module 07 README',GH_REPO+'/blob/main/07-phishing-email-investigation/README.md'],['analyze_eml.py',GH_REPO+'/blob/main/07-phishing-email-investigation/scripts/analyze_eml.py'],['INC-003 Report',GH_REPO+'/blob/main/07-phishing-email-investigation/reports/INC-003-Phishing-Email-Investigation.md']],
    shots:[['Phishing Triage Script (analyze_eml.py)',GH_RAW+'/07-phishing-email-investigation/screenshots/01-phishing-triage-script.png']]}],

  ['Advanced Endpoint Attack & Persistence Detection',
   'Simulated and detected post-exploitation persistence on Windows Server 2022 (WinServer-DC) using Sysmon64 (Event ID 1 & 13) and custom Wazuh rules (endpoint_persistence_rules.xml): Encoded PowerShell execution (Rule 92057/100020, T1059.001), Scheduled Task creation (Rule 100021, T1053.005), and Registry Run Key modification (Rule 100022 chained on Rule 92300, T1547.001), documented in INC-004.',
   ['Sysmon64','Wazuh Rules 100020-22','PowerShell T1059','Scheduled Tasks','Registry T1547'],
   ['Encoded PowerShell execution detection (Rule 92057 Level 12 & Rule 100020, T1059.001)','Scheduled Task persistence alerts via Rule 100021 & TaskScheduler ID 106/141 (T1053.005)','Registry Run Key modification escalated to Level 12 (Rule 100022 on Rule 92300, T1547.001)','Documented detection engineering & full triage in INC-004 report'],
   ['EDR','BLUE'],
   ['Sysmon ID 1 & 13','Rules 100020-22','Persistence Hunt','INC-004 Report'],
   {status:'COMPLETED',cls:'live',repo:GH_REPO+'/tree/main/08-endpoint-persistence-detection',
    artifacts:[['Module 08 README',GH_REPO+'/blob/main/08-endpoint-persistence-detection/README.md'],['endpoint_persistence_rules.xml',GH_REPO+'/blob/main/08-endpoint-persistence-detection/configs/endpoint_persistence_rules.xml'],['INC-004 Report',GH_REPO+'/blob/main/08-endpoint-persistence-detection/reports/INC-004-Endpoint-Persistence-EncodedPS.md']],
    shots:[['Wazuh Persistence Alerts (100020-22)',GH_RAW+'/08-endpoint-persistence-detection/screenshots/01-endpoint-persistence-alerts.png'],['Sysmon Event 13 Run Key Detail',GH_RAW+'/08-endpoint-persistence-detection/screenshots/02-persistence-alert-detail.png']]}],

  ['Security Lab Virtualization & Attack-Defense Architecture',
   'Isolated VirtualBox multi-VM SOC home lab (SOC-Lab-Net 10.10.10.0/24 + vboxnet0 192.168.56.0/24) connecting Kali Linux attack simulations (Nmap, xfreerdp, curl, dig) against Target-Ubuntu (Suricata 8.0.3, hardened Apache2, FIM) and WinServer-DC (Windows Server 2022 AD DS + Sysmon64), feeding Wazuh SIEM, Splunk Enterprise Docker (port 8000), and Docker osTicket.',
   ['VirtualBox','Kali Linux','Ubuntu Linux','Windows Server 2022','Apache2 Hardening'],
   ['Segmented NAT (SOC-Lab-Net) & Host-Only (vboxnet0) lab topology','Attack simulations from Kali using Nmap, xfreerdp, curl & dig','Target-Ubuntu Apache2 hardening (systemctl) & Suricata/FIM telemetry','WinServer-DC AD DS + Sysmon64 feeding Wazuh, Splunk & osTicket'],
   ['SYSTEMS'],
   ['VirtualBox Lab','Kali & Ubuntu','WinServer 2022','Apache2 Hardening'],
   {status:'LAB ARCHITECTURE',cls:'live',repo:GH_REPO,
    artifacts:[['Main GitHub Lab Repo',GH_REPO]],
    shots:[]}]
];
var TL={BLUE:'BLUE TEAM',SYSTEMS:'SYSTEMS & IAM',SPL:'SIEM & THREAT HUNTING · SPL',PHISH:'PHISHING FORENSICS · PYTHON',EDR:'ENDPOINT DETECTION · SYSMON',VAPT:'WEB APP VAPT · OWASP WSTG',NET_VAPT:'NETWORK VAPT · PTES & CVSS',API_VAPT:'API SECURITY · OWASP API TOP 10',CTF:'CTF'};
function aeOpenAnim(el){if(!el)return;el.classList.remove('closing','anim-in');void el.offsetWidth;el.classList.add('anim-in');clearTimeout(el._at);el._at=setTimeout(function(){el.classList.remove('anim-in')},290)}
function aeCloseAnim(el,bdEl,done){if(!el||el.classList.contains('closing'))return;clearTimeout(el._at);el.classList.remove('anim-in');void el.offsetWidth;el.classList.add('closing');if(bdEl)bdEl.classList.add('closing');setTimeout(function(){el.classList.remove('closing');if(bdEl)bdEl.classList.remove('closing','open');done()},RM?0:230)}
(function(){var host=$('#projects'),pf=$('#pf'),dg=$('#dg'),bd=$('#cv-backdrop'),lb=$('#ss-lightbox'),ssStage=$('#ss-stage'),ssImg=$('#ss-img'),ssCap=$('#ss-cap'),ssCnt=$('#ss-counter'),ssRaw=$('#ss-raw'),ssPrev=$('#ss-prev'),ssNext=$('#ss-next'),ssClose=$('#ss-close'),ssZin=$('#ss-zin'),ssZout=$('#ss-zout'),ssZrst=$('#ss-zrst'),curShots=[],curIdx=0,em=el('p','note mono','No entries in this category yet. More projects and CTF write-ups will be added here.');if(dg&&dg.parentNode!==document.body)document.body.appendChild(dg);em.hidden=true;host.className='gd';host.parentNode.insertBefore(em,host.nextSibling);
var ch=function(a){return a.map(function(x){return'<span class="tag">'+ex(x)+'</span>'}).join('')};
var Z={cur:1,tgt:1,x:0,y:0,tx:0,ty:0,raf:0,drag:false,sx:0,sy:0,ox:0,oy:0,pinchD:0,pinchS:1};
function applyT(){if(ssImg){if(Z.cur<=1.001&&Math.abs(Z.x)<.5&&Math.abs(Z.y)<.5){ssImg.style.transform=''}else{ssImg.style.transform='translate3d('+Z.x.toFixed(2)+'px,'+Z.y.toFixed(2)+'px,0) scale('+Z.cur.toFixed(4)+')'}}if(ssZrst)ssZrst.textContent=Math.round(Z.tgt*100)+'%'}
function clampPan(tx,ty,s){if(!ssImg||!ssStage||s<=1.01)return[0,0];var maxX=Math.max(0,(ssImg.offsetWidth*s-ssStage.clientWidth)/2+40),maxY=Math.max(0,(ssImg.offsetHeight*s-ssStage.clientHeight)/2+40);return[Math.max(-maxX,Math.min(maxX,tx)),Math.max(-maxY,Math.min(maxY,ty))]}
function tickZ(){Z.cur+=(Z.tgt-Z.cur)*.26;Z.x+=(Z.tx-Z.x)*.26;Z.y+=(Z.ty-Z.y)*.26;if(Math.abs(Z.tgt-Z.cur)<.001&&Math.abs(Z.tx-Z.x)<.2&&Math.abs(Z.ty-Z.y)<.2){Z.cur=Z.tgt;Z.x=Z.tx;Z.y=Z.ty;applyT();Z.raf=0;return}applyT();Z.raf=requestAnimationFrame(tickZ)}
function startZ(){if(!Z.raf)Z.raf=requestAnimationFrame(tickZ)}
function resetZ(){if(Z.raf){cancelAnimationFrame(Z.raf);Z.raf=0}Z.cur=Z.tgt=1;Z.x=Z.y=Z.tx=Z.ty=0;Z.drag=false;applyT()}
function zoomAt(ns,cx,cy){ns=Math.max(1,Math.min(4.5,ns));if(ns<=1.02){Z.tgt=1;Z.tx=0;Z.ty=0;startZ();return}var prev=Z.tgt;if(cx!==undefined&&ssStage){var r=ssStage.getBoundingClientRect(),dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2),rat=ns/prev,nx=dx-(dx-Z.tx)*rat,ny=dy-(dy-Z.ty)*rat,cl=clampPan(nx,ny,ns);Z.tx=cl[0];Z.ty=cl[1]}else{var cl2=clampPan(Z.tx,Z.ty,ns);Z.tx=cl2[0];Z.ty=cl2[1]}Z.tgt=ns;startZ()}
if(ssZin)ssZin.onclick=function(){zoomAt(Z.tgt*1.35)};
if(ssZout)ssZout.onclick=function(){zoomAt(Z.tgt/1.35)};
if(ssZrst)ssZrst.onclick=function(){zoomAt(1)};
if(ssStage){ssStage.addEventListener('wheel',function(e){if(!lb||lb.hidden)return;e.preventDefault();var factor=Math.exp(-e.deltaY*(e.ctrlKey?.014:.0024));zoomAt(Z.tgt*factor,e.clientX,e.clientY)},{passive:false});
ssStage.addEventListener('dblclick',function(e){if(!lb||lb.hidden)return;zoomAt(Z.tgt>1.15?1:2.4,e.clientX,e.clientY)});
ssStage.addEventListener('mousedown',function(e){if(Z.tgt<=1.02||e.button!==0)return;e.preventDefault();Z.drag=true;Z.sx=e.clientX;Z.sy=e.clientY;Z.ox=Z.tx;Z.oy=Z.ty});
addEventListener('mousemove',function(e){if(!Z.drag)return;var cl=clampPan(Z.ox+(e.clientX-Z.sx),Z.oy+(e.clientY-Z.sy),Z.tgt);Z.tx=Z.x=cl[0];Z.ty=Z.y=cl[1];applyT()},{passive:true});
addEventListener('mouseup',function(){Z.drag=false});
ssStage.addEventListener('touchstart',function(e){if(e.touches.length===2){Z.drag=false;Z.pinchD=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);Z.pinchS=Z.tgt}else if(e.touches.length===1&&Z.tgt>1.02){Z.drag=true;Z.sx=e.touches[0].clientX;Z.sy=e.touches[0].clientY;Z.ox=Z.tx;Z.oy=Z.ty}},{passive:true});
ssStage.addEventListener('touchmove',function(e){if(e.touches.length===2&&Z.pinchD>0){e.preventDefault();var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),mx=(e.touches[0].clientX+e.touches[1].clientX)/2,my=(e.touches[0].clientY+e.touches[1].clientY)/2;zoomAt(Z.pinchS*(d/Z.pinchD),mx,my)}else if(e.touches.length===1&&Z.drag){e.preventDefault();var cl=clampPan(Z.ox+(e.touches[0].clientX-Z.sx),Z.oy+(e.touches[0].clientY-Z.sy),Z.tgt);Z.tx=Z.x=cl[0];Z.ty=Z.y=cl[1];applyT()}},{passive:false});
ssStage.addEventListener('touchend',function(){Z.drag=false;Z.pinchD=0})}
function playSSAnim(dir){if(RM||!ssImg||!dir)return;clearTimeout(ssImg._ft);ssImg.classList.remove('ss-iris-next','ss-iris-prev');void ssImg.offsetWidth;ssImg.classList.add(dir>0?'ss-iris-next':'ss-iris-prev');ssImg._ft=setTimeout(function(){ssImg.classList.remove('ss-iris-next','ss-iris-prev')},240)}
function showSS(idx,dir){if(!curShots.length||!lb)return;var wasHidden=lb.hidden;resetZ();if(ssImg){clearTimeout(ssImg._ft);ssImg.onload=null;ssImg.classList.remove('ss-iris-next','ss-iris-prev')}curIdx=(idx+curShots.length)%curShots.length;var s=curShots[curIdx];if(!wasHidden&&dir&&ssImg){ssImg.onload=function(){ssImg.onload=null;playSSAnim(dir)}}ssImg.src=s[1];ssImg.alt=s[0];ssCap.textContent=s[0];ssCnt.textContent='[ EVIDENCE VIEWER // 0'+(curIdx+1)+' / 0'+curShots.length+' ]';if(ssRaw)ssRaw.href=s[1];lb.hidden=false;if(!wasHidden&&dir&&ssImg&&ssImg.complete){ssImg.onload=null;playSSAnim(dir)}if(wasHidden)aeOpenAnim(lb)}
function closeSS(instant){if(!lb||lb.hidden)return;if(ssImg){clearTimeout(ssImg._ft);ssImg.onload=null;ssImg.classList.remove('ss-iris-next','ss-iris-prev')}if(instant===true){resetZ();lb.classList.remove('closing','anim-in');lb.hidden=true;if(ssImg)ssImg.src='';return}aeCloseAnim(lb,null,function(){resetZ();lb.hidden=true;if(ssImg)ssImg.src=''})}
if(ssClose)ssClose.onclick=function(){closeSS(false)};
if(ssPrev)ssPrev.onclick=function(){showSS(curIdx-1,-1)};
if(ssNext)ssNext.onclick=function(){showSS(curIdx+1,1)};
if(lb)lb.addEventListener('click',function(e){if(e.target===lb)closeSS(false)});
function closeP(){if(!dg.open)return;closeSS(true);aeCloseAnim(dg,bd,function(){if(dg.close){dg.close()}else{dg.removeAttribute('open')}document.body.style.overflow=''})}
function openP(p,i){var m=p[6]||{};curShots=m.shots||[];var shotsHtml=(curShots.length)?'<div class="dg-shots">'+curShots.map(function(s,idx){return'<button type="button" class="dg-shot" data-idx="'+idx+'"><img src="'+s[1]+'" alt="'+ex(s[0])+'"><span>'+ex(s[0])+'</span></button>'}).join('')+'</div>':'<div class="ph mono" style="aspect-ratio:16/5;margin:8px 0 0">[ SCREENSHOTS WILL BE UPLOADED TO GITHUB SOON ]</div>';
var linksHtml=(m.artifacts&&m.artifacts.length)?'<div class="dg-links"><a class="dg-link" href="'+(m.repo||GH_REPO)+'" target="_blank" rel="noopener">OPEN GITHUB MODULE ↗</a>'+m.artifacts.map(function(a){return'<a class="dg-link sec" href="'+a[1]+'" target="_blank" rel="noopener">'+ex(a[0])+' ↗</a>'}).join('')+'</div>':'<p>[ Add repository or write-up link ]</p>';
dg.innerHTML='<button class="x" autofocus>CLOSE</button><span class="mono" style="color:var(--r)">'+TL[p[4][0]]+(m.status?' · '+ex(m.status):'')+'</span><h3>'+ex(p[0])+'</h3><h5 class="mono">Focus</h5><div class="cv">'+p[5].map(function(n){return'<i class="on">'+ex(n)+'</i>'}).join('')+'</div><h5 class="mono">Description</h5><p>'+ex(p[1])+'</p><h5 class="mono">Technologies</h5><div>'+ch(p[2])+'</div><h5 class="mono">What this covered</h5><ul>'+p[3].map(function(x){return'<li>'+ex(x)+'</li>'}).join('')+'</ul><h5 class="mono">Screenshots &amp; Evidence <small style="opacity:.6;font-weight:400">(click to zoom)</small></h5>'+shotsHtml+'<h5 class="mono">GitHub Repository &amp; Reports</h5>'+linksHtml;
dg.querySelectorAll('.dg-shot').forEach(function(btn){btn.onclick=function(){showSS(parseInt(btn.getAttribute('data-idx'),10)||0)}});
$('.x',dg).onclick=closeP;if(dg.show){dg.show()}else{dg.setAttribute('open','')}if(bd){bd.classList.remove('closing');bd.classList.add('open')}aeOpenAnim(dg);document.body.style.overflow='hidden'}
if(bd)bd.addEventListener('click',function(){if(dg.open)closeP()});
addEventListener('keydown',function(e){if(lb&&!lb.hidden){if(e.key==='Escape'){closeSS(false);return}if(e.key==='ArrowLeft'){showSS(curIdx-1,-1);return}if(e.key==='ArrowRight'){showSS(curIdx+1,1);return}}if(e.key==='Escape'&&dg.open)closeP()});
function render(k){host.innerHTML='';var c=0;PRJ.forEach(function(p,i){if(k!=='ALL'&&p[4].indexOf(k)<0)return;c++;var m=p[6]||{};var b=el('button','pc','<div class="hd"><span class="mono">'+TL[p[4][0]]+'</span><span class="mono badge '+(m.cls||'')+'">'+(m.status||'HANDS-ON LAB')+'</span></div><h3>'+ex(p[0])+'</h3><div class="cv" aria-label="Focus">'+p[5].map(function(n){return'<i class="on">'+ex(n)+'</i>'}).join('')+'</div><p>'+ex(p[1])+'</p><div>'+ch(p[2])+'</div>');b.onclick=function(){openP(p,i);tear()};host.appendChild(b)});em.hidden=c>0}
var bs=[];[['ALL','ALL'],['VAPT','VAPT / PENTEST'],['BLUE','BLUE TEAM'],['SYSTEMS','SYSTEMS & IAM']].forEach(function(k,i){var b=el('button','',k[1]);b.onclick=function(){bs.forEach(function(x,j){x.setAttribute('aria-selected',j===i)});render(k[0])};pf.appendChild(b);bs.push(b)});bs[0].setAttribute('aria-selected',true);render('ALL')})();

// DECRYPT (slow, one letter per 240ms)
function dec(el,t,delay){if(RM)return;var ch='01#$%&@<>/\\',st=Date.now()+delay;el.textContent=t.replace(/./g,function(){return ch[Math.random()*ch.length|0]});var iv=setInterval(function(){var n=Math.floor((Date.now()-st)/240);if(n>=t.length){el.textContent=t;clearInterval(iv);return}el.textContent=t.split('').map(function(c,i){return i<n?c:ch[Math.random()*ch.length|0]}).join('')},50)}
// SURNAME TRANSFORM: slow decrypt, then reacts to cursor + periodic morph
(function(){var d=$('#d2'),T='EDAKE',ch='01#$%&@<>/\\',L=[];d.textContent='';T.split('').forEach(function(c){var e=el('span','ch',c);d.appendChild(e);L.push(e)});
function scr(i,ms,g){if(RM||L[i].b)return;var e=L[i];e.b=1;if(!g)e.classList.add('x');var P=['#E63946','#6ee7ff','#A855F7'],R=function(a,b){return a+Math.random()*(b-a)},t=Date.now(),iv=setInterval(function(){if(Date.now()-t>ms){clearInterval(iv);e.textContent=T[i];e.classList.remove('x');e.b=0;if(g){e.style.cssText='';e.style.textShadow='-4px 0 #E63946,4px 0 #6ee7ff';setTimeout(function(){e.style.textShadow=''},140)}return}e.textContent=ch[Math.random()*ch.length|0];if(g){var c=P[Math.random()*3|0],a=R(2,7);e.style.color=c;e.style.textShadow=(-a)+'px 0 #E63946,'+a+'px 0 #6ee7ff,0 0 16px '+c;e.style.transform='translateX('+R(-9,9).toFixed(1)+'px) skewX('+R(-14,14).toFixed(0)+'deg)';e.style.clipPath='inset('+R(0,40).toFixed(0)+'% 0 '+R(0,40).toFixed(0)+'% 0)'}},50)}
onBoot(function(){L.forEach(function(e,i){scr(i,1300+i*320)})});
setInterval(function(){scr(Math.floor(Math.random()*5),700,1)},3200);
$('#hero').addEventListener('mousemove',function(ev){L.forEach(function(e,i){var b=e.getBoundingClientRect();if(Math.hypot(ev.clientX-b.left-b.width/2,ev.clientY-b.top-b.height/2)<b.height*.7)scr(i,650,1)})})})();
// hero spotlight (cached bounds)
(function(){var h=$('#hero'),rect=h.getBoundingClientRect();function upR(){rect=h.getBoundingClientRect()}addEventListener('resize',upR,{passive:true});addEventListener('scroll',upR,{passive:true});h.addEventListener('mousemove',function(e){h.style.setProperty('--hx',(e.clientX-rect.left)+'px');h.style.setProperty('--hy',(e.clientY-rect.top)+'px')},{passive:true})})();
// custom cursor: torch light + target lock (mouse only, high-perf throttled)
(function(){if(RM||!matchMedia('(pointer:fine)').matches)return;var c=$('#cur'),gl=$('.gl2',c),dt=$('.dt',c),b=$('.b',c),x=innerWidth/2,y=innerHeight/2,T=null,lastT=null,tRect={left:0,top:0,width:0,height:0},g={x:x,y:y},bb={x:x-15,y:y-15,w:30,h:30};document.body.classList.add('cc');c.style.display='block';
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;T=e.target.closest('a,button,summary,.tag,.node,.rd,[role=tab]');if(T!==lastT){lastT=T;if(T)tRect=T.getBoundingClientRect()}},{passive:true});
document.addEventListener('mouseleave',function(){c.style.opacity=0});document.addEventListener('mouseenter',function(){c.style.opacity=1});
(function f(){requestAnimationFrame(f);g.x+=(x-g.x)*.18;g.y+=(y-g.y)*.18;gl.style.transform='translate('+g.x+'px,'+g.y+'px)';dt.style.transform='translate('+x+'px,'+y+'px)';
var tx=x-15,ty=y-15,tw=30,th=30;if(T){tx=tRect.left-8;ty=tRect.top-8;tw=tRect.width+16;th=tRect.height+16}
b.classList.toggle('lock',!!T);bb.x+=(tx-bb.x)*.28;bb.y+=(ty-bb.y)*.28;bb.w+=(tw-bb.w)*.28;bb.h+=(th-bb.h)*.28;b.style.transform='translate('+bb.x+'px,'+bb.y+'px)';b.style.width=bb.w+'px';b.style.height=bb.h+'px'})()})();
// HERO NETWORK (hardware-accelerated, zero shadowBlur lag)
(function(){var c=$('#cv'),x=c.getContext('2d'),W,H,N=[],pk=[],run=true,M={x:-999,y:-999},h=$('#hero'),hRect=h.getBoundingClientRect();
function rs(){W=c.width=h.clientWidth;H=c.height=h.clientHeight;hRect=h.getBoundingClientRect();N=[];var n=Math.max(14,Math.min(36,W/35|0));for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,h:i%9===0});$('#nc').textContent=n}
rs();addEventListener('resize',rs,{passive:true});addEventListener('scroll',function(){hRect=h.getBoundingClientRect()},{passive:true});
h.addEventListener('mousemove',function(e){M.x=e.clientX-hRect.left;M.y=e.clientY-hRect.top},{passive:true});
h.addEventListener('mouseleave',function(){M.x=M.y=-999});
new IntersectionObserver(function(e){run=e[0].isIntersecting},{threshold:.05}).observe(h);
function loop(){requestAnimationFrame(loop);if(!run)return;x.clearRect(0,0,W,H);
N.forEach(function(a){if(!RM){a.x+=a.vx;a.y+=a.vy}if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1});
var D2_MAX=28900,M_MAX=36100;
for(var i=0;i<N.length;i++){var a=N[i],mdx=a.x-M.x,mdy=a.y-M.y,md2=mdx*mdx+mdy*mdy;if(md2<M_MAX){var dm=Math.sqrt(md2);x.strokeStyle='rgba(230,57,70,'+(.55*(1-dm/190))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(M.x,M.y);x.stroke()}
for(var j=i+1;j<N.length;j++){var b=N[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<D2_MAX){var d=Math.sqrt(d2);x.strokeStyle='rgba(168,85,247,'+(.38*(1-d/170))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if(!RM&&Math.random()<.0003&&pk.length<6)pk.push({a:a,b:b,t:0})}}}
N.forEach(function(a){if(a.h){x.fillStyle='rgba(230,57,70,.25)';x.fillRect(a.x-4,a.y-4,8,8);x.fillStyle='#E63946';x.fillRect(a.x-2,a.y-2,4,4)}else{x.fillStyle='rgba(168,85,247,.2)';x.fillRect(a.x-3,a.y-3,6,6);x.fillStyle='#D8B4FE';x.fillRect(a.x-1.5,a.y-1.5,3,3)}});
pk=pk.filter(function(p){p.t+=.022;var px=p.a.x+(p.b.x-p.a.x)*p.t,py=p.a.y+(p.b.y-p.a.y)*p.t;x.fillStyle='rgba(230,57,70,.35)';x.fillRect(px-5,py-5,10,10);x.fillStyle='#E63946';x.fillRect(px-2.5,py-2.5,5,5);return p.t<1})}
loop()})();
(function(){var b=$('#mb'),m=$('#mm');function t(o){m.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=o?'CLOSE':'MENU';document.body.style.overflow=o?'hidden':''}b.onclick=function(){t(m.hidden)};m.onclick=function(e){if(e.target.tagName==='A')t(false)};addEventListener('keydown',function(e){if(e.key==='Escape')t(false)});
var ls=document.querySelectorAll('nav .links a');var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)ls.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});document.querySelectorAll('main section').forEach(function(x){so.observe(x)})})();
// BACKGROUND: corruption blocks + hex fragments (lightweight 30fps)
(function(){if(RM)return;var cv=$('#bgc'),x=cv.getContext('2d'),W,H,B=[],HX=[],last=0,bgRun=true,TX=['0x7F454C46','443/tcp OPEN','SYN → ACK','HTTP/1.1 200','PORT 22','10.0.0.0/24','ICMP echo','ARP who-has','TTL=64','/etc/passwd','nmap -sV','0xDEADBEEF','GET /admin','403 FORBIDDEN'];
function sd(){return W<700?Math.random()*W*.85:(Math.random()<.5?Math.random()*W*.2:W*.76+Math.random()*W*.2)}
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;HX=[];var n=W<700?6:12;for(var i=0;i<n;i++)HX.push({t:TX[i%TX.length],x:sd(),y:Math.random()*H,a:Math.random()*.25,d:.006+Math.random()*.005})}
rs();addEventListener('resize',rs,{passive:true});
document.addEventListener('visibilitychange',function(){bgRun=!document.hidden});
function fr(ts){requestAnimationFrame(fr);if(!bgRun||ts-last<45)return;last=ts;x.clearRect(0,0,W,H);
if(Math.random()<.08)B.push({x:Math.random()*W,y:Math.random()*H,w:40+Math.random()*180,h:5+Math.random()*26,l:5+Math.random()*6,c:['168,85,247','168,85,247','230,57,70','245,243,248'][Math.random()*4|0],f:Math.random()<.5});
B=B.filter(function(b){b.l--;if(b.l<=0)return false;if(b.f){x.fillStyle='rgba('+b.c+',.2)';x.fillRect(b.x,b.y,b.w,b.h)}else{x.strokeStyle='rgba('+b.c+',.5)';x.strokeRect(b.x,b.y,b.w,b.h)}return true});
x.font="12px 'JetBrains Mono',monospace";HX.forEach(function(s){s.a+=s.d;if(s.a>.35)s.d=-Math.abs(s.d);if(s.a<=0){s.x=sd();s.y=Math.random()*H;s.d=Math.abs(s.d);s.a=0}var g=Math.random()<.025,t=g?s.t.replace(/./g,function(c){return Math.random()<.5?'0123456789ABCDEF'[Math.random()*16|0]:c}):s.t;x.fillStyle=g?'rgba(230,57,70,.45)':'rgba(216,180,254,'+s.a+')';x.fillText(t,s.x+(g?3:0),s.y)})}
requestAnimationFrame(fr)})();
// NAME STUTTER GLITCH (medium)
(function(){if(RM)return;var G=[$('#d1'),$('#d2')],S=$('#str'),busy=0,R=function(a,b){return a+Math.random()*(b-a)},K=['--on','--x1','--x2','--sk','--c1','--c2','transform','opacity'],m=16;
function band(){var a=R(0,70),h=R(8,34);return'inset('+a.toFixed(0)+'% 0 '+(100-a-h).toFixed(0)+'% 0)'}
function clean(){G.forEach(function(e){K.forEach(function(p){e.style.removeProperty(p)})});S.innerHTML=''}
function frame(){G.forEach(function(e){var t=e.style;t.setProperty('--on',1);t.setProperty('--x1',(-R(m*.3,m)).toFixed(1)+'px');t.setProperty('--x2',R(m*.3,m).toFixed(1)+'px');t.setProperty('--sk',R(-14,14).toFixed(0)+'deg');t.setProperty('--c1',band());t.setProperty('--c2',band());t.transform='translate('+(Math.random()<.4?R(-m/3,m/3):0).toFixed(1)+'px,'+(Math.random()<.2?R(-3,3):0).toFixed(1)+'px)';t.opacity=Math.random()<.2?.55:1});
S.innerHTML='';var k=Math.round(R(3,7)),W=S.clientWidth;for(var i=0;i<k;i++){var d=document.createElement('i');d.style.cssText='top:'+R(4,96).toFixed(0)+'%;left:'+R(-.12*W,.7*W).toFixed(0)+'px;width:'+(R(.08,.4)*W).toFixed(0)+'px;opacity:'+R(.5,1).toFixed(2)+';height:'+R(2,5).toFixed(0)+'px';S.appendChild(d)}}
function burst(){if(busy)return;busy=1;var n=Math.round(R(6,9)),i=0;(function step(){if(i++>=n){clean();busy=0;sched();return}if(Math.random()<.22)clean();else frame();setTimeout(step,R(35,120))})()}
function sched(){setTimeout(burst,R(2200,4000))}
$('.name').addEventListener('mouseenter',burst);onBoot(function(){setTimeout(burst,2400)})})();

// SCROLL PROGRESS
(function(){var b=$('#pg'),N={hero:'home',about:'about',recon:'detection-monitoring',vuln:'network-traffic-analysis',workflow:'vapt-ir-workflows',arsenal:'skills',archive:'vapt-soc-lab-archive',creds:'credentials',contact:'contact'},ids=Object.keys(N);
function u(){var H=document.documentElement.scrollHeight-innerHeight,p=H>0?Math.min(1,Math.max(0,scrollY/H)):0,n=Math.round(p*10),cur='home';ids.forEach(function(id){var e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.5)cur=N[id]});b.innerHTML='['+'#'.repeat(n)+'-'.repeat(10-n)+'] '+Math.round(p*100)+'%  <em>scanning:</em> '+cur}
addEventListener('scroll',function(){requestAnimationFrame(u)},{passive:true});addEventListener('resize',u);u()})();
// TARGET PROFILE (read locally, nothing sent)
(function(){var host=$('#tp');if(!host)return;var n=navigator,q=function(m){return matchMedia(m).matches},b=n.userAgentData&&n.userAgentData.brands&&n.userAgentData.brands.filter(function(x){return!/Not/i.test(x.brand)&&x.brand!=='Chromium'})[0],u=n.userAgent,tz=function(){return new Date().toLocaleTimeString([],{hour12:false})};
var R=[['browser',b?b.brand:/Firefox/.test(u)?'Firefox':/Edg/.test(u)?'Edge':/Chrome/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'unknown'],['platform',(n.userAgentData&&n.userAgentData.platform)||n.platform||'unknown'],['screen',screen.width+'x'+screen.height],['timezone',Intl.DateTimeFormat().resolvedOptions().timeZone||'unknown'],['language',n.language||'unknown'],['cpu cores',n.hardwareConcurrency?String(n.hardwareConcurrency):'unknown'],['touch',n.maxTouchPoints>0?'yes ('+n.maxTouchPoints+' pts)':'no'],['colour mode',q('(prefers-color-scheme: dark)')?'dark':'light'],['local time',tz()]];
host.innerHTML='<h3>target profile // you</h3>'+R.map(function(r){return'<div class="r"><span>'+r[0]+'</span><b data-v="'+ex(r[1])+'">'+ex(r[1])+'</b><span class="xt">EXPOSED</span></div>'}).join('')+'<div class="nt"><b style="color:var(--r);font-weight:500">Attackers start here.</b> Reconnaissance begins with what a target already exposes. Defenders should know it first. Read locally in your browser. Nothing is sent or stored.</div>';
var bs=host.querySelectorAll('.r b'),ch='01ABCDEF#$%<>/',done=false;
function sc(e,t,ms){var t0=performance.now();(function s(x){var p=Math.min(1,(x-t0)/ms);e.textContent=t.split('').map(function(c,i){return i/t.length<p?c:ch[Math.random()*ch.length|0]}).join('');if(p<1)requestAnimationFrame(s)})(t0)}
new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!done){done=true;o.disconnect();if(!RM)[].forEach.call(bs,function(e,i){setTimeout(function(){sc(e,e.dataset.v,400)},i*110)})}},{threshold:.3}).observe(host);
setInterval(function(){var e=bs[bs.length-1];e.dataset.v=tz();if(done&&/^[0-9:]+$/.test(e.textContent))e.textContent=e.dataset.v},1000)})();
// HERO TERMINAL
(function(){var host=$('#ht');if(!host)return;host.innerHTML='<div class="tmx"><canvas id="mxc"></canvas><div class="tbx"><i></i><i></i><i></i><span>atharv@sec-lab: ~</span></div><div class="tc-chips"><span>TAP:</span><button type="button" data-c="burp">burp</button><button type="button" data-c="ffuf">ffuf</button><button type="button" data-c="vapt-flow">vapt-flow</button><button type="button" data-c="wazuh">wazuh</button><button type="button" data-c="tshark">tshark</button><button type="button" data-c="suricata">suricata</button><button type="button" data-c="matrix">matrix</button><button type="button" data-c="help">help</button></div><div class="outx" aria-live="polite"></div><form class="cfx" autocomplete="off"><label for="cin">$</label><div class="cin-wrap"><input id="cin" type="text" spellcheck="false" autocapitalize="off" placeholder="type command (e.g. burp, ffuf, wazuh, nmap...)"><div id="cin-ghost" class="cin-ghost"></div></div></form></div>';
var out=$('.outx',host),inp=$('input',host),ghost=$('#cin-ghost',host),f=$('form',host),H=[],hi=0,human=false;
var MAP={about:'about',monitoring:'recon',traffic:'vuln',playbooks:'workflow',response:'workflow',skills:'arsenal',credentials:'creds',labs:'archive',projects:'archive',contact:'contact'},PO=[['22/tcp','about'],['80/tcp','skills'],['443/tcp','credentials'],['8080/tcp','labs'],['25/tcp','contact']];
function add(h){var d=document.createElement('div');d.innerHTML=h;out.appendChild(d);out.scrollTop=out.scrollHeight}
function go(k){var t=document.getElementById(MAP[k]);add('opening <b>'+k+'</b>...');if(t)t.scrollIntoView({behavior:RM?'auto':'smooth'})}
function runMatrix(){var cv=$('#mxc',host);if(!cv)return;cv.style.display='block';var ctx=cv.getContext('2d'),W=cv.width=host.clientWidth,H=cv.height=host.clientHeight;var cols=Math.floor(W/14)+1,ypos=Array(cols).fill(0),chars='0123456789ABCDEF$#@%+-*/=<>~ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈ';var iv=setInterval(function(){ctx.fillStyle='rgba(4,15,8,0.12)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#00ff66';ctx.font="12px 'JetBrains Mono',monospace";ypos.forEach(function(y,ind){var text=chars[Math.random()*chars.length|0];ctx.fillText(text,ind*14,y);if(y>100+Math.random()*10000)ypos[ind]=0;else ypos[ind]=y+14})},33);setTimeout(function(){clearInterval(iv);cv.style.display='none';ctx.clearRect(0,0,W,H);add('<span style="color:#00ff66">[+] MATRIX STREAM FINISHED // BUFFER RETURNED TO SEC CONSOLE.</span>')},3500)}
var C={
help:function(){return'<b>[ GENERAL ]</b>\n  whoami, about, skills, certs, projects, contact\n  cd &lt;section&gt;, ls, clear\n\n<b>[ VAPT &amp; PENTESTING TOOLS ]</b>\n  burp          - Burp Repeater SQLi auth bypass &amp; JWT PoC\n  ffuf          - SPA endpoint discovery (-fs 9984) log\n  vapt-flow     - OWASP WSTG / PTES 7-stage VAPT methodology\n  nmap          - Port scan simulation with jump links\n\n<b>[ SOC &amp; BLUE TEAM TOOLS ]</b>\n  wazuh         - Wazuh manager &amp; endpoint agent status\n  auth.log      - SSH brute-force &amp; active-response block log\n  tshark        - Packet capture protocol summary &amp; C2 beacon\n  suricata      - Intrusion Detection System (IDS) alerts\n  ir-playbook   - NIST incident response containment flow\n  matrix        - 3.5s digital green code rain stream\n  hexdump       - Raw memory buffer payload inspection'},
whoami:function(){return'Atharv Edake | Penetration Tester &amp; Cybersecurity Analyst | CEH v13 | Sophos Endpoint Architect'},
about:function(){return'Testing like an attacker to validate real risk and build resilient defenses.'},
skills:function(){return PHS.map(function(p){return'<b>'+p[0].toLowerCase()+'</b>: '+p[1].join(', ')}).join('\n')},
certs:function(){return'Certified Ethical Hacker / CEH v13 (EC-Council, Apr 2025 · Active — ID: ECC4689250173 · Name: Atharva Edake)\nSophos Endpoint Architect (Sophos, Jul 2026 – May 2027 · Active)'},
projects:function(){return PRJ.map(function(p){return'• '+ex(p[0])+' ['+TL[p[4][0]]+']'}).join('\n')},
contact:function(){return'Email, LinkedIn &amp; GitHub channels available below. Try: cd contact'},
ls:function(){return Object.keys(MAP).join('  ')},
burp:function(){return'<b style="color:var(--r)">[ BURP SUITE REPEATER // VAPT-001 SQLi AUTH BYPASS ]</b>\nPOST /rest/user/login HTTP/1.1\nHost: 127.0.0.1:3000 | Content-Type: application/json\nPayload: {"email":"<span style="color:var(--r)">\' OR 1=1--</span>","password":"x"}\n-----------------------------------------\nHTTP/1.1 <span style="color:#4ade80">200 OK</span>\n"authentication":{"token":"eyJhbGciOiJSUzI1NiIs...","umail":"<span style="color:var(--v)">admin@juice-sh.op</span>"}\n<span style="color:var(--r)">[CRITICAL / CWE-89]</span> Unauthenticated admin JWT issued -&gt; /#/administration takeover.'},
ffuf:function(){return'<b style="color:var(--sp)">[ FFUF ENDPOINT ENUMERATION // OWASP JUICE SHOP ]</b>\n$ ffuf -u http://127.0.0.1:3000/FUZZ -w common.txt -fs 9984\nrobots.txt              [Status: <span style="color:#4ade80">200</span>, Size: 28, Words: 3]\nftp                     [Status: <span style="color:#4ade80">200</span>, Size: 5412, Words: 230]\nassets                  [Status: <span style="color:#4ade80">301</span>, Size: 179, Words: 8]\n<span style="color:var(--v)">[VAPT-F03 / CWE-548]</span> Filtered 9984B SPA catch-all -&gt; uncovered /ftp sensitive files.'},
vaptflow:function(){return'<b style="color:var(--v)">[ PTES &amp; OWASP WSTG VAPT METHODOLOGY ]</b>\n1. <b>SCOPE:</b> Rules of Engagement &amp; target boundaries (127.0.0.1:3000)\n2. <b>RECON:</b> Attack surface, CORS &amp; robots.txt inspection\n3. <b>ENUMERATE:</b> Nmap -sV + ffuf (-fs 9984) endpoint discovery\n4. <b>VULN SCAN:</b> OWASP Top 10 &amp; Burp Proxy traffic interception\n5. <b>EXPLOIT:</b> SQLi auth bypass &amp; DOM XSS PoC in Burp Repeater\n6. <b>IMPACT:</b> Admin JWT takeover &amp; sensitive /ftp exposure proof\n7. <b>REPORT:</b> CVSS/CWE severity scoring &amp; code-level remediation'},
wazuh:function(){return'<b style="color:var(--v)">[ WAZUH SIEM MANAGER // LAB CLUSTER ]</b>\n● wazuh-modulesd      <span style="color:#4ade80">[RUNNING]</span>\n● wazuh-monitord      <span style="color:#4ade80">[RUNNING]</span>\n● wazuh-logcollector  <span style="color:#4ade80">[RUNNING]</span>\n● wazuh-analysisd     <span style="color:#4ade80">[RUNNING]</span>\n● wazuh-syscheckd     <span style="color:#4ade80">[RUNNING]</span> (FIM integrity active)\n-----------------------------------------\nCONNECTED AGENTS (2/2 Active):\n  ID: 001 | Host: Target-Ubuntu     | IP: 10.10.10.4     | OS: Ubuntu Linux\n  ID: 002 | Host: WinServer-DC      | IP: 192.168.56.103 | OS: Windows Server 2022'},
authlog:function(){return'<b style="color:var(--r)">[ /var/log/auth.log // SSH BRUTE FORCE MONITOR ]</b>\n23:41:02 sshd[1420]: Failed password for invalid user admin from 192.168.1.105 port 48212\n23:41:04 sshd[1424]: Failed password for invalid user root from 192.168.1.105 port 48214\n23:41:07 sshd[1429]: Failed password for invalid user support from 192.168.1.105 port 48218\n23:41:09 <span style="color:var(--r)">wazuh-analysisd: Alert Rule 5710 (Level 10) - SSH brute-force detected!</span>\n23:41:10 <span style="color:#4ade80">active-response: firewall-drop.sh executed -&gt; 192.168.1.105 BLOCKED</span>'},
tshark:function(){return'<b style="color:var(--sp)">[ TSHARK / WIRESHARK PCAP STREAM DUMP ]</b>\nReading from capture-lab.pcap (4 packets captured):\n1  0.000  192.168.1.50 ➔ 192.168.1.1   DNS Standard query A exfil-c2.threat.io\n2  0.042  192.168.1.1  ➔ 192.168.1.50  DNS Standard response No such name\n3  0.061  192.168.1.50 ➔ 45.33.32.156  TCP 52312 ➔ 443 [SYN] Seq=0\n4  0.098  45.33.32.156 ➔ 192.168.1.50  TCP 443 ➔ 52312 [SYN, ACK] Seq=0 Ack=1\n<span style="color:var(--v)">[ANALYST TRIAGE]</span> DNS tunneling attempt followed by direct HTTPS C2 beacon.'},
suricata:function(){return'<b style="color:var(--r)">[ SURICATA IDS // FAST LOG ENGINE ]</b>\n[**] [1:2010935:2] ET POLICY Outbound SMB Suspicious [**]\n  [Classification: Potential Corporate Privacy Violation] [Priority: 1]\n  {TCP} 192.168.1.50:49152 ➔ 185.220.101.5:445\n[**] [1:2024217:1] ET TROJAN Observed Malicious TLS Fingerprint [**]\n  [Classification: A Network Trojan was detected] [Priority: 1]\n  {TCP} 192.168.1.50:54210 ➔ 185.220.101.5:443\n<span style="color:var(--r)">STATUS: 2 High-Severity Alerts Triggered. Dispatching SOC Analyst.</span>'},
matrix:function(){runMatrix();return'<span style="color:#00ff66">▶ INITIALIZING MATRIX STREAM OVER TERMINAL...</span>'},
hexdump:function(){return'<b style="color:var(--sp)">[ HEAVY MEMORY BUFFER DUMP // REG: 0x7FFE42A10000 ]</b>\nOFFSET        00 01 02 03 04 05 06 07  08 09 0A 0B 0C 0D 0E 0F  ASCII DECODE\n0x7ffe42a100  7f 45 4c 46 02 01 01 00  00 00 00 00 00 00 00 00  |.ELF............|\n0x7ffe42a110  03 00 3e 00 01 00 00 00  50 18 00 00 00 00 00 00  |..>.....P.......|\n0x7ffe42a120  50 45 4e 54 45 53 54 5f  53 4f 43 5f 41 54 48 41  |<span style="color:var(--v)">|PENTEST_SOC_ATHA|</span>\n0x7ffe42a130  52 56 5f 45 44 41 4b 45  5f 43 45 48 5f 56 31 33  |<span style="color:var(--v)">|RV_EDAKE_CEH_V13|</span>\n0x7ffe42a140  53 45 43 55 52 45 5f 53  45 53 53 49 4f 4e 5f 4f  |<span style="color:#4ade80">|SECURE_SESSION_O|</span>\n0x7ffe42a150  4b 00 00 00 00 00 00 00  d8 b4 fe a8 55 f7 e6 39  |<span style="color:#4ade80">|K</span>.......U..9|\n<span style="color:#4ade80">[INTEGRITY CHECK]</span> 96 bytes inspected. Signature matched: ATHARV_EDAKE_CEH_V13.'},
irplaybook:function(){return'<b style="color:var(--v)">[ NIST INCIDENT RESPONSE LIFECYCLE LAB ]</b>\n1. <b>PREPARATION:</b> Wazuh SIEM ruleset active, osTicket intake ready\n2. <b>DETECTION:</b> Rule 5710 fired (SSH Brute Force + C2 Beacon)\n3. <b>CONTAINMENT:</b> VLAN-10 port isolated, IP 192.168.1.105 dropped\n4. <b>ERADICATION:</b> Malicious cron removed, PID 4120 terminated\n5. <b>RECOVERY:</b> Services verified, Apache configurations hardened\n6. <b>LESSONS LEARNED:</b> Wazuh active-response automated block rules tuned'},
nmap:function(){return'Starting scan of atharv.local <span style="opacity:.5">(simulation, nothing is scanned)</span>\nPORT        STATE   SERVICE\n'+PO.map(function(p){return'<a data-go="'+p[1]+'" href="#" tabindex="0"><span>'+p[0]+'</span><span class="o">open</span><span>'+p[1]+'</span></a>'}).join('')+'<em>5 open ports. Click one to jump.</em>'},
sudo:function(){return'atharv is not in the sudoers file. This incident will be reported.'}};
function run(v){v=v.trim();if(!v)return;H.push(v);hi=H.length;if(v==='clear'){out.innerHTML='';return}add('<span class="p">$ '+ex(v)+'</span>');var p=v.split(/\s+/),c=p[0].toLowerCase(),full=v.toLowerCase();if(c==='cd'){MAP[p[1]]?go(p[1]):add('cd: no such section: '+ex(p[1]||''));return}if(c==='burp'||c==='burpsuite'||c==='sqli'){add(C.burp());return}if(c==='ffuf'||c==='fuzz'||c==='gobuster'){add(C.ffuf());return}if(c==='vapt-flow'||c==='vaptflow'||c==='vapt'||c==='ptes'){add(C.vaptflow());return}if(full==='cat /var/log/auth.log'||full==='auth.log'||full==='cat auth.log'||c==='auth.log'||c==='authlog'){add(C.authlog());return}if(c==='wazuh'||full==='wazuh-control status'||full==='wazuh status'||c==='wazuh-status'||c==='wazuh-control'){add(C.wazuh());return}if(c==='tshark'||c==='wireshark'||full.indexOf('capture.pcap')>=0||full==='tshark -r capture.pcap'){add(C.tshark());return}if(c==='suricata'||c==='ids'||full==='suricata -t'||full==='suricata -v'){add(C.suricata());return}if(c==='matrix'){add(C.matrix());return}if(c==='hexdump'||c==='hex'||c==='dump'){add(C.hexdump());return}if(c==='ir-playbook'||c==='playbook'||full==='./ir-playbook.sh'||c==='ir'){add(C.irplaybook());return}if(c==='cat'&&p[1]){add('cat: '+ex(p[1])+': Permission denied or simulated. Try: auth.log');return}add(C[c]?C[c]():'command not found: '+ex(c)+'. type help')}
host.querySelectorAll('.tc-chips button').forEach(function(b){b.onclick=function(){var cmd=b.getAttribute('data-c');if(cmd){human=true;inp.value='';if(ghost)ghost.innerHTML='';run(cmd)}}});
f.addEventListener('submit',function(e){e.preventDefault();human=true;var val=inp.value.trim();inp.value='';if(ghost)ghost.innerHTML='';run(val)});
var CMDS=['burp','ffuf','vapt-flow','nmap','wazuh','auth.log','tshark','suricata','matrix','hexdump','ir-playbook','help','whoami','about','skills','certs','projects','contact','clear','ls'];
function getMatch(v){if(!v)return null;var c=v.trim().toLowerCase();if(!c)return null;return CMDS.find(function(k){return k.indexOf(c)===0&&k!==c})}
function updateGhost(){if(!ghost)return;var val=inp.value;var m=getMatch(val);if(m){var c=val.trim().toLowerCase();var rest=m.slice(c.length);ghost.innerHTML='<span style="opacity:0">'+ex(val)+'</span><span style="color:rgba(168,85,247,0.78);font-weight:500">'+ex(rest)+'</span><span class="cin-hint-pill">Tab / Enter</span>'}else{ghost.innerHTML=''}}
inp.addEventListener('input',function(){human=true;updateGhost()});
inp.addEventListener('keydown',function(e){human=true;var val=inp.value;var m=getMatch(val);if(e.key==='Tab'||(e.key==='ArrowRight'&&inp.selectionStart===val.length)){if(m){e.preventDefault();inp.value=m;updateGhost();return}}if(e.key==='Enter'&&m&&val.trim().length>=2){e.preventDefault();var target=m;inp.value='';updateGhost();run(target);return}if(e.key==='ArrowUp'&&hi>0){inp.value=H[--hi];updateGhost();e.preventDefault()}if(e.key==='ArrowDown'){inp.value=H[++hi]||'';updateGhost()}});
out.addEventListener('click',function(e){var a=e.target.closest('[data-go]');if(a){e.preventDefault();human=true;go(a.dataset.go)}});
var W=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
if(RM){run('whoami');run('nmap -sV atharv.local')}else onBoot(async function(){await W(500);var L=['whoami','nmap -sV atharv.local'];for(var i=0;i<L.length&&!human;i++){inp.value='';for(var j=0;j<L[i].length&&!human;j++){inp.value+=L[i][j];await W(45)}if(human)break;await W(300);run(L[i]);inp.value='';await W(700)}})})();

// SECURE CV REQUEST DIALOG
(function(){var btn=$('#btn-request-cv'),dlg=$('#cv-dialog'),close=$('#cv-close'),bd=$('#cv-backdrop');if(!btn||!dlg)return;function openModal(){if(dlg.show){dlg.show()}else{dlg.setAttribute('open','')}if(bd){bd.classList.remove('closing');bd.classList.add('open')}aeOpenAnim(dlg);document.body.style.overflow='hidden'}function closeModal(){if(!dlg.open)return;aeCloseAnim(dlg,bd,function(){if(dlg.close){dlg.close()}else{dlg.removeAttribute('open')}document.body.style.overflow=''})}btn.addEventListener('click',function(e){e.preventDefault();openModal()});if(close){close.addEventListener('click',closeModal)}if(bd){bd.addEventListener('click',function(){if(dlg.open)closeModal()})}addEventListener('keydown',function(e){if(e.key==='Escape'&&dlg.open)closeModal()})})();
// BOOT: secure handshake (first visit of the session, skippable)
(function(){var ov=$('#ov'),bx=$('#bx');if(BOOTED){ov.remove();return}ov.hidden=false;var tok=0,R=function(a,b){return a+Math.random()*(b-a)},fin=false;
function w(ms){var t=tok;return new Promise(function(res,rej){setTimeout(function(){t===tok?res():rej()},ms)})}
function done(){if(fin)return;fin=true;try{sessionStorage.setItem('ae_boot','1')}catch(e){}BOOTED=true;bq.forEach(function(f){f()});bq=[]}
async function exit(fade){if(fin)return;if(fade||RM){done();ov.style.opacity=0;setTimeout(function(){ov.remove()},400);return}ov.style.transition='none';bx.style.transition='none';var P=[[1,60],[.15,45],[1,90],[0,70],[.9,50],[0,110],[1,40],[.2,60],[0,80]];bx.style.filter='drop-shadow(-4px 0 #ff3b4e) drop-shadow(4px 0 #5ac8ff)';for(var i=0;i<P.length;i++){ov.style.opacity=P[i][0];bx.style.transform='translateX('+R(-14,14)+'px) skewX('+R(-8,8)+'deg)';await w(P[i][1])}done();ov.remove()}
function skip(){if(fin)return;tok++;exit(true)}ov.onclick=skip;addEventListener('keydown',skip,{once:true});
(async function(){try{bx.innerHTML='<div class="bt"><b>ESTABLISHING SECURE SESSION</b></div><div class="bbar"><i id="pb2"></i></div><div class="bt" id="kk">KEY: ----</div><div id="ag" style="margin-top:34px"></div>';var pb=$('#pb2'),kk=$('#kk'),hx='0123456789ABCDEF';
for(var p=0;p<=100;p+=4){pb.style.width=p+'%';var key='';for(var i=0;i<20;i++)key+=(i<p/5?'7F3A9C21D84B6E05AF13'[i]:hx[Math.random()*16|0]);kk.innerHTML='KEY: '+key.replace(/(.{5})/g,'$1-').slice(0,-1)+(p>=100?'  <b>VERIFIED</b>':'  '+p+'%');await w(55)}
await w(250);var a=document.createElement('div');a.className='bgl';a.dataset.t='ACCESS GRANTED';a.textContent='ACCESS GRANTED';$('#ag').appendChild(a);
for(var j=0;j<7;j++){var s=a.style;s.setProperty('--on',j%2===0&&j<6?1:0);s.setProperty('--x',R(6,18)+'px');var t=R(0,60),h=R(10,35);s.setProperty('--c1','inset('+t+'% 0 '+(100-t-h)+'% 0)');s.setProperty('--c2','inset('+(t/2)+'% 0 '+(100-t/2-h)+'% 0)');await w(R(50,110))}
a.style.setProperty('--on',0);await w(450);exit(false)}catch(e){}})()})();
