import pandas as pd
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import os

# Create a new workbook
wb = Workbook()

# Remove default sheet
if 'Sheet' in wb.sheetnames:
    wb.remove(wb['Sheet'])

# Define style for headers
header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF", size=11)
header_alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
thin_border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

# ==================== SHEET 1: ROADMAP ====================
ws_roadmap = wb.create_sheet("Roadmap", 0)
roadmap_cols = ["semester", "course_code", "course_name", "is_lab", "times_needed"]
ws_roadmap.append(roadmap_cols)

# Format header
for cell in ws_roadmap[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = header_alignment
    cell.border = thin_border

# Add example data
example_roadmap = [
    [3, "CS201", "Data Structures", "Theory", 3],
    [3, "CS202", "Data Structures Lab", "Lab", 2],
    [4, "CS301", "Algorithms", "Theory", 2],
    [4, "CS302", "Database Systems", "Theory", 3],
    [4, "CS303", "Database Systems Lab", "Lab", 2],
    [5, "ENG101", "Technical Writing", "Theory", 1],
    ["", "", "", "", ""],  # Empty row for new data
]

for row_data in example_roadmap:
    ws_roadmap.append(row_data)

# Set column widths
ws_roadmap.column_dimensions['A'].width = 12
ws_roadmap.column_dimensions['B'].width = 15
ws_roadmap.column_dimensions['C'].width = 25
ws_roadmap.column_dimensions['D'].width = 12
ws_roadmap.column_dimensions['E'].width = 15

# ==================== SHEET 2: ROOMS ====================
ws_rooms = wb.create_sheet("Rooms", 1)
rooms_cols = ["room_name", "room_type"]
ws_rooms.append(rooms_cols)

# Format header
for cell in ws_rooms[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = header_alignment
    cell.border = thin_border

# Add example data
example_rooms = [
    ["A101", "Theory"],
    ["A102", "Theory"],
    ["A103", "Theory"],
    ["B201", "Lab"],
    ["B202", "Lab"],
    ["CS-Lab-01", "Lab"],
    ["Main Hall", "Theory"],
    ["", ""],  # Empty rows for new data
    ["", ""],
]

for row_data in example_rooms:
    ws_rooms.append(row_data)

# Set column widths
ws_rooms.column_dimensions['A'].width = 20
ws_rooms.column_dimensions['B'].width = 15

# ==================== SHEET 3: STUDENT CAPACITY ====================
ws_capacity = wb.create_sheet("StudentCapacity", 2)
capacity_cols = ["semester", "student_count"]
ws_capacity.append(capacity_cols)

# Format header
for cell in ws_capacity[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = header_alignment
    cell.border = thin_border

# Add example data
example_capacity = [
    [1, 400],
    [2, 350],
    [3, 300],
    [4, 250],
    [5, 200],
    [6, 180],
    [7, 150],
    [8, 140],
    ["", ""],  # Empty row for new data
]

for row_data in example_capacity:
    ws_capacity.append(row_data)

# Set column widths
ws_capacity.column_dimensions['A'].width = 15
ws_capacity.column_dimensions['B'].width = 20

# ==================== SHEET 4: TIMESLOTS (OPTIONAL) ====================
ws_timeslots = wb.create_sheet("TimeSlots", 3)
timeslots_cols = ["day", "start", "end", "slot_type"]
ws_timeslots.append(timeslots_cols)

# Format header
for cell in ws_timeslots[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = header_alignment
    cell.border = thin_border

# Add example data (use numeric days: 0=Mon, 1=Tue, etc.)
example_timeslots = [
    [0, "09:00", "10:00", "Theory"],
    [0, "10:00", "11:00", "Theory"],
    [0, "11:00", "12:00", "Theory"],
    [0, "12:00", "13:00", "Theory"],
    [1, "09:00", "10:45", "Lab"],
    [1, "10:45", "12:30", "Lab"],
    [2, "09:00", "10:00", "Theory"],
    [3, "09:00", "10:00", "Theory"],
    [4, "09:00", "10:00", "Theory"],
    ["", "", "", ""],  # Empty row for new data
]

for row_data in example_timeslots:
    ws_timeslots.append(row_data)

# Set column widths
ws_timeslots.column_dimensions['A'].width = 10
ws_timeslots.column_dimensions['B'].width = 12
ws_timeslots.column_dimensions['C'].width = 12
ws_timeslots.column_dimensions['D'].width = 12

# ==================== SHEET 5: INSTRUCTIONS ====================
ws_instructions = wb.create_sheet("Instructions", 4)

instructions_text = [
    ["TIMETABLE SCHEDULER - DATA SUBMISSION TEMPLATE"],
    [""],
    ["IMPORTANT: READ BEFORE FILLING"],
    [""],
    ["1. ROADMAP SHEET"],
    ["   • semester: Numeric semester (1-8)"],
    ["   • course_code: Unique course identifier (e.g., CS201, no spaces)"],
    ["   • course_name: Full name of the course"],
    ["   • is_lab: Write 'Theory' or 'Lab' (or TRUE/FALSE)"],
    ["   • times_needed: How many sessions per week (e.g., 3 for 3 lectures)"],
    [""],
    ["2. ROOMS SHEET"],
    ["   • room_name: Unique room identifier (e.g., A101, CS-Lab-01)"],
    ["   • room_type: Write 'Theory' or 'Lab'"],
    [""],
    ["3. STUDENT CAPACITY SHEET"],
    ["   • semester: Must match semester numbers in Roadmap sheet"],
    ["   • student_count: Total students enrolled in that semester"],
    [""],
    ["4. TIMESLOTS SHEET (OPTIONAL)"],
    ["   • day: Use numbers 0=Monday, 1=Tuesday, ..., 5=Saturday"],
    ["   • start: Time in HH:MM format (e.g., 09:00)"],
    ["   • end: Time in HH:MM format (e.g., 10:00)"],
    ["   • slot_type: Write 'Theory' or 'Lab'"],
    [""],
    ["COMMON MISTAKES TO AVOID:"],
    ["   ✗ Spaces in course codes (e.g., 'CS 201' instead of 'CS201')"],
    ["   ✗ Inconsistent semester numbering"],
    ["   ✗ Duplicate course codes"],
    ["   ✗ Missing required columns"],
    ["   ✗ Non-unique room names"],
    ["   ✗ Invalid time formats"],
    [""],
    ["CONTACT FOR QUESTIONS:"],
    ["Email: [INSERT YOUR EMAIL]"],
    ["Phone: [INSERT YOUR PHONE]"],
]

for row in instructions_text:
    ws_instructions.append(row)

ws_instructions.column_dimensions['A'].width = 70

# Save the workbook
output_path = r"c:\Users\ezhde\Desktop\Time\TIMETABLE_SCHEDULER_DATA_TEMPLATE.xlsx"
wb.save(output_path)

print(f"✓ Excel template created: {output_path}")
print(f"  • Roadmap sheet (with examples)")
print(f"  • Rooms sheet (with examples)")
print(f"  • StudentCapacity sheet (with examples)")
print(f"  • TimeSlots sheet (optional, with examples)")
print(f"  • Instructions sheet (guidelines)")
