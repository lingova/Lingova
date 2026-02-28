# Updated task status
import json
import os

with open(r"C:\Users\nezar\.gemini\antigravity\brain\a7ce9d3d-b056-4c12-9b3b-3cd704575252\task.md", "r") as f:
    content = f.read()

content = content.replace("- [ ] Add state for filters", "- [/] Add state for filters")
content = content.replace("- [ ] Make \"Apply Filters\" and select inputs fully functional", "- [/] Make \"Apply Filters\" and select inputs fully functional")
content = content.replace("- [ ] Create a premium `BookingModal`", "- [/] Create a premium `BookingModal`")

with open(r"C:\Users\nezar\.gemini\antigravity\brain\a7ce9d3d-b056-4c12-9b3b-3cd704575252\task.md", "w") as f:
    f.write(content)
