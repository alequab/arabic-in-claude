"""Shows captured screens (`.ansi`) in the terminal it is started in:  python replay.py SECONDS FILE [FILE ...]"""

import os
import sys
import time

sys.stdout.reconfigure(encoding="utf-8", newline="")
os.system("")  # turns on escape sequences in an old console
for name in sys.argv[2:]:
    sys.stdout.write("\x1b[2J\x1b[H")
    with open(name, encoding="utf-8", newline="") as file:
        sys.stdout.write(file.read())
    sys.stdout.flush()
    time.sleep(float(sys.argv[1]))
