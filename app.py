import webview
import os
import sys

if getattr(sys, 'frozen', False):
    BASE_DIR = sys._MEIPASS
else:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

window = webview.create_window(
    title='Pomodoro Tamagotchi',
    url=os.path.join(BASE_DIR, 'src', 'index.html'),
    width=420,
    height=620,
    resizable=False,
    frameless=True,
    transparent=True,
    shadow=False,
)

def remove_shadow():
    try:
        import AppKit
        for win in AppKit.NSApplication.sharedApplication().windows():
            win.setHasShadow_(False)
    except Exception:
        pass

if __name__ == '__main__':
    webview.start(remove_shadow, debug=not getattr(sys, 'frozen', False))
