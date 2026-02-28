import os

file_path = "C:\\Users\\nezar\\.gemini\\antigravity\\brain\\a7ce9d3d-b056-4c12-9b3b-3cd704575252\\task.md"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Mark Execution complete
content = content.replace("[ ] Make all Day buttons (MON-SUN) fully functional", "[x] Make all Day buttons (MON-SUN) fully functional")
content = content.replace("[ ] Apply smooth sliding animations between days", "[x] Apply smooth sliding animations between days")
content = content.replace("[ ] Highlight the selected day with a premium gradient", "[x] Highlight the selected day with a premium gradient")
content = content.replace("[ ] Populate a large mock database of sessions", "[x] Populate a large mock database of sessions")
content = content.replace("[ ] Include English, French, and Arabic classes appropriately categorized", "[x] Include English, French, and Arabic classes appropriately categorized")
content = content.replace("[ ] Use defined teachers", "[x] Use defined teachers")

content = content.replace("[ ] Make the left sidebar filters sticky", "[x] Make the left sidebar filters sticky")
content = content.replace("[ ] Refine session cards with softer shadows", "[x] Refine session cards with softer shadows")
content = content.replace("[ ] Enhance level tags, spots left indicators, and duration badges", "[x] Enhance level tags, spots left indicators, and duration badges")
content = content.replace("[ ] Ensure perfect spacing and responsive alignment on all screens", "[x] Ensure perfect spacing and responsive alignment on all screens")

content = content.replace("[ ] Add \"How Live Classes Work\" section", "[x] Add \"How Live Classes Work\" section")
content = content.replace("[ ] Add \"Why Choose Lingova Live Classes\" section", "[x] Add \"Why Choose Lingova Live Classes\" section")
content = content.replace("[ ] Add \"Student Trust Section\"", "[x] Add \"Student Trust Section\"")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
