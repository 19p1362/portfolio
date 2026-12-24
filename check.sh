#!/usr/bin/env bash
# Structural check for the GitHub Pages portfolio.
set -euo pipefail
f=index.html
need() { grep -q "$1" "$f" || { echo "MISSING: $1"; exit 1; }; }
need '<title>Abi Gonela'
need "Hi, I'm Abi"
need 'I Deliver Audit-Safe'
need 'Clinical Impact.'
need 'src="./portrait-real.jpg"'
need 'href="./css/site.css"'
need 'src="./js/site.js"'
need 'href="./healthbridge/"'
need 'Profiler Charts/Day'
need 'Comprehensive Charts/Day'
need 'QA Accuracy'
need 'CMS V28 &amp; MEAT Focus'
need '02180641'
need 'TG076206'
need 'Anglia Ruskin University'
need 'Vaagdevi Institute of Pharmaceutical Sciences'
need 'Augustus Healthcare India LLP'
need 'Sep 2024 – Aug 2026'
need 'APIXIO'
need 'Prominence'
need 'Cosmetovigilance'
need 'Greater Coventry Area, UK'
need 'Remote UK &amp; US Contracts'
need 'abisandey@gmail.com'
need '+44 7344 796772'
need 'https://wa.me/447344796772'
need 'https://www.linkedin.com/in/abigonela/'
test -f portrait-real.jpg || { echo "MISSING: portrait-real.jpg"; exit 1; }
test -f portrait-real.png || { echo "MISSING: portrait-real.png"; exit 1; }
test -f .nojekyll || { echo "MISSING: .nojekyll"; exit 1; }
test -d healthbridge || { echo "MISSING: healthbridge/"; exit 1; }
grep -q 'prefers-reduced-motion' css/site.css || { echo "MISSING: prefers-reduced-motion"; exit 1; }
# Root-absolute asset URLs would break the /portfolio/ project path.
if grep -E '(href|src)="/' "$f" | grep -v 'https://' | grep -v 'mailto:' | grep -q .; then
  echo "FAIL: root-absolute asset path found"
  exit 1
fi
echo "ok: mint portfolio hooks, relative assets, contact details"
