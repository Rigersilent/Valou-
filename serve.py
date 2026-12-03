"""Aperçu local du site : lancez `python serve.py` puis ouvrez http://localhost:8000"""
import http.server
import socketserver
import webbrowser
import os

PORT = 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Site disponible sur http://localhost:{PORT}  (Ctrl+C pour arrêter)")
    webbrowser.open(f"http://localhost:{PORT}")
    httpd.serve_forever()
