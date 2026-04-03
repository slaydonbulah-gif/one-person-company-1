#!/usr/bin/env python
import http.server
import socketserver
import threading
import time
import sys

class StaticHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="C:\\Users\\win\\.openclaw\\workspace\\one-person-company", **kwargs)

class StaticServer:
    def __init__(self, port=8082):  # 使用新端口
        self.port = port
        self.server = None
        self.thread = None

    def start(self):
        def run_server():
            with socketserver.TCPServer(("", self.port), StaticHandler) as httpd:
                print(f"静态文件服务器运行在端口 {self.port}")
                self.server = httpd
                httpd.serve_forever()
        
        self.thread = threading.Thread(target=run_server)
        self.thread.daemon = True
        self.thread.start()

    def stop(self):
        if self.server:
            self.server.shutdown()

if __name__ == "__main__":
    # 启动静态文件服务器
    static_server = StaticServer(8082)  # 使用端口8082
    static_server.start()
    
    print("服务器已启动！")
    print("访问以下URL测试界面：")
    print("1. 聊天界面: http://localhost:8082/public/static/ltdhk.html")
    print("2. 控制面板: http://localhost:8082/public/static/kzmb.html")
    print("3. 本地知识库: http://localhost:8082/public/static/bdzsk.html")
    print("4. 节点管理: http://localhost:8082/public/static/jdgl.html")
    print("5. 数据分析: http://localhost:8082/public/static/sjfx.html")
    print("6. 自动化工作流: http://localhost:8082/public/static/zdhgzl.html")
    print("7. 综合测试页面: http://localhost:8082/test-iframe.html")
    
    try:
        # 保持服务器运行
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n停止服务器...")
        static_server.stop()