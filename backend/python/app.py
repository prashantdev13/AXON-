from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class AxonHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "application/json")
        self.end_headers()
        data = {"project": "Axon", "module": "Python", "status": "ready"}
        self.wfile.write(json.dumps(data).encode())

if __name__ == "__main__":
    print("Axon Python server running on http://localhost:8000")
    HTTPServer(("localhost", 8000), AxonHandler).serve_forever()
