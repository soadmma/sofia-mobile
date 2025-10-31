#!/usr/bin/env python3
"""
Servidor HTTP simples para servir a página Sofia Mobile
"""
import http.server
import socketserver
import os

PORT = 3000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Adicionar headers CORS para permitir requisições do navegador
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

    def do_GET(self):
        if self.path == '/' or self.path == '':
            self.path = '/sofia-mobile.html'
        return super().do_GET()

def get_local_ip():
    """Obter o IP local da máquina"""
    import socket
    try:
        # Conectar a um servidor externo para descobrir o IP local
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "localhost"

if __name__ == "__main__":
    # Mudar para o diretório do script
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    local_ip = get_local_ip()
    
    with socketserver.TCPServer(("0.0.0.0", PORT), MyHTTPRequestHandler) as httpd:
        print("=" * 60)
        print("🎤 SERVIDOR SOFIA MOBILE INICIADO!")
        print("=" * 60)
        print()
        print(f"📱 Acesse no seu celular:")
        print()
        print(f"   http://{local_ip}:{PORT}")
        print()
        print("=" * 60)
        print()
        print("💡 INSTRUÇÕES:")
        print("   1. Abra o navegador Chrome no seu celular")
        print(f"   2. Digite: http://{local_ip}:{PORT}")
        print("   3. Toque em 'Iniciar Escuta'")
        print("   4. Permita acesso ao microfone")
        print("   5. Diga: 'OK Sofia, qual minha agenda?'")
        print()
        print("=" * 60)
        print()
        print("⚠️  Certifique-se de que:")
        print("   - Django está rodando em http://192.168.3.13:8000")
        print("   - Celular e computador na mesma rede Wi-Fi")
        print()
        print("🛑 Pressione Ctrl+C para parar o servidor")
        print("=" * 60)
        print()
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n🛑 Servidor parado!")

