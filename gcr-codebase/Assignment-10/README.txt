JSON Server + AJAX Assignment (Q1-Q6)

ALL FILES ARE IN THIS ONE FOLDER. There are no separate question folders.

Files:
  q1.html, q1.js, q1_db.json
  q2.html, q2.js, q2_db.json
  q3.html, q3.js, q3_db.json
  q4.html, q4.js, q4_db.json
  q5.html, q5.js, q5_db.json
  q6.html, q6.js, q6_db.json

SETUP
1. Install Node.js.
2. Install JSON Server v0.17.x once:
      npm install -g json-server
3. Open a terminal in this folder.
4. Run the matching database command (keep the terminal open):

  Q1: json-server --watch q1_db.json --port 3001
  Q2: json-server --watch q2_db.json --port 3002
  Q3: json-server --watch q3_db.json --port 3003
  Q4: json-server --watch q4_db.json --port 3004
  Q5: json-server --watch q5_db.json --port 3005
  Q6: json-server --watch q6_db.json --port 3006

5. Open the matching qN.html file using VS Code Live Server or a browser.
   Example: run Q1's command, then open q1.html.

Run only the matching JSON Server while testing a question. If you want to
run multiple questions at the same time, use separate terminals and the
commands above; each uses a different port.

jQuery and Axios are loaded from CDNs, so internet access is needed.
These commands target JSON Server v0.17.x.

Q6 is a classroom demonstration only. Do not store real passwords in
plain text in a real application.
