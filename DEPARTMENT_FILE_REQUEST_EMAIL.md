# Department File Request for Testing - University Timetable Scheduler

---

## Subject: Request for Academic Data Files - Timetable Scheduling System Testing

Dear Department Heads and Academic Coordinators,

We are developing an **Automated University Timetable Scheduler** system that will streamline the process of creating class schedules, assigning teachers, managing rooms, and optimizing the academic calendar. To ensure our system works correctly across different scenarios and departmental structures, we need to collect sample academic data files from each department for testing purposes.

### Project Overview

The **University Timetable Scheduler** is an automated system designed to:
- Generate conflict-free timetables for all semesters
- Optimize room allocation and resource utilization
- Facilitate fair and efficient teacher assignments
- Reduce manual scheduling effort from weeks to minutes

### Why We Need Your Data

Your department's academic data will help us:
1. **Validate system accuracy** across diverse programs and course structures
2. **Identify edge cases** in scheduling algorithms
3. **Ensure compatibility** with your department's specific requirements
4. **Improve performance** before full system deployment

---

## Required Excel Files

We require the following data in Excel format (.xlsx or .xls). Below is a detailed explanation of each file structure:

### 1. **Main Configuration File** (Roadmap Sheet)

**File Name**: `[Department]_Coursemap.xlsx`

**Purpose**: Contains all courses offered by the department, organized by semester

**Required Columns**:

| Column Name | Description | Data Type | Example |
|---|---|---|---|
| **semester** | Semester number (1-8) | Number | 3, 4, 5 |
| **course_code** | Unique course identifier | Text | CS201, CS302, ENG101 |
| **course_name** | Full name of the course | Text | Data Structures, Database Systems |
| **is_lab** | Whether course is a lab course | Text | Theory, Lab, or TRUE/FALSE |
| **times_needed** | Weekly session count (e.g., 3 for 3 lectures/labs per week) | Number | 2, 3, 4 |

**Example Data**:

```
semester | course_code | course_name              | is_lab | times_needed
---------|-------------|--------------------------|--------|-------------
3        | CS201       | Data Structures          | Theory | 3
3        | CS202       | Data Structures Lab      | Lab    | 2
4        | CS301       | Algorithms               | Theory | 2
4        | CS302       | Database Systems         | Theory | 3
4        | CS303       | Database Systems Lab     | Lab    | 2
5        | ENG101      | Technical Writing        | Theory | 1
```

**Notes**:
- Course codes must be unique across all semesters
- Times_needed should reflect contact hours per week
- Lab/Theory designation helps the system allocate appropriate rooms

---

### 2. **Rooms & Facilities File** (Rooms Sheet)

**File Name**: `[Department]_Rooms.xlsx`

**Purpose**: Lists all available classrooms and lab spaces

**Required Columns**:

| Column Name | Description | Data Type | Example |
|---|---|---|---|
| **room_name** | Room or lab identifier | Text | A101, CS-Lab-01, Main Hall |
| **room_type** | Type of room | Text | Theory, Lab |

**Example Data**:

```
room_name    | room_type
-------------|----------
A101         | Theory
A102         | Theory
A103         | Theory
B201         | Lab
B202         | Lab
CS-Lab-01    | Lab
Main Hall    | Theory
```

**Notes**:
- Room names should be unique
- Theory rooms are for lectures and seminars
- Lab rooms are for practical sessions and hands-on courses
- Include all available spaces where classes can be scheduled

---

### 3. **Student Capacity File** (StudentCapacity Sheet)

**File Name**: `[Department]_StudentCapacity.xlsx`

**Purpose**: Specifies student enrollment numbers per semester

**Required Columns**:

| Column Name | Description | Data Type | Example |
|---|---|---|---|
| **semester** | Semester number (1-8) | Number | 3, 4, 5 |
| **student_count** | Total students in the semester | Number | 150, 200, 85 |

**Example Data**:

```
semester | student_count
---------|---------------
1        | 400
2        | 350
3        | 180
4        | 200
5        | 95
```

**Notes**:
- Student count determines section divisions (system creates 1 section per 50 students)
- Should match actual enrollment numbers
- Used for room capacity validation

---

### 4. **Time Slots File** (Optional - TimeSlots Sheet)

**File Name**: `[Department]_TimeSlots.xlsx`

**Purpose**: Define the available time slots for scheduling (if department has specific requirements)

**Required Columns**:

| Column Name | Description | Data Type | Example |
|---|---|---|---|
| **day** | Day of week | Number/Text | 0-5 (Mon-Sat) or Mon, Tuesday, etc. |
| **start** | Session start time | Time | 09:00, 09:30 |
| **end** | Session end time | Time | 10:00, 10:45 |
| **slot_type** | Nature of slot | Text | Theory, Lab |

**Example Data**:

```
day | start | end   | slot_type
----|-------|-------|----------
0   | 09:00 | 10:00 | Theory
0   | 10:00 | 11:00 | Theory
0   | 11:00 | 12:00 | Theory
0   | 12:00 | 13:00 | Theory
1   | 09:00 | 10:45 | Lab
1   | 10:45 | 12:30 | Lab
```

**Note**: If this sheet is not provided, the system will use default 1-hour time slots.

---

## How to Prepare and Submit Your Files

### Preparation Steps:

1. **Gather Data**: Collect information from:
   - Course outlines and curriculum documents
   - Room inventory and facility lists
   - Current/projected enrollment figures
   - Existing timetable (for time slot patterns)

2. **Create Excel File**: 
   - Use the template format provided above
   - Ensure all required columns are included
   - Use consistent naming conventions
   - Avoid special characters in course/room codes

3. **Validate Data**:
   - Check for duplicate course codes
   - Verify all course codes in StudentCapacity match Roadmap
   - Ensure room names are unique
   - Confirm time ranges are reasonable

4. **Submit**:
   - Email the Excel file to: **[YOUR_EMAIL_ADDRESS]**
   - Subject: **"Timetable Scheduler - [Department Name] Test Data"**
   - Include your department contact information

---

## Example of a Complete Package

**For Computer Science Department:**

```
File 1: CS_Coursemap.xlsx
├── semester | course_code | course_name           | is_lab | times_needed
├── 1        | CS101       | Programming I         | Theory | 3
├── 1        | CS102       | Programming Lab I     | Lab    | 2
├── ...

File 2: CS_Rooms.xlsx
├── room_name | room_type
├── A101      | Theory
├── A102      | Theory
├── Lab-01    | Lab
├── Lab-02    | Lab

File 3: CS_StudentCapacity.xlsx
├── semester | student_count
├── 1        | 150
├── 2        | 140
└── 3        | 120
```

---

## Important Notes

- **Confidentiality**: Your data will be used only for testing and development purposes
- **Data Security**: All files will be securely handled according to institutional policies
- **Duration**: We estimate testing will take 2-4 weeks, after which your data will be returned or securely deleted
- **Support**: If you have questions about data format, please don't hesitate to contact us

---

## Timeline

- **Data Submission Deadline**: [INSERT DATE]
- **Testing Phase**: [INSERT DATE RANGE]
- **Feedback & Adjustments**: [INSERT DATE RANGE]
- **System Deployment**: [INSERT DATE]

---

## Contact Information

**Project Lead**: [YOUR NAME]  
**Email**: [YOUR_EMAIL_ADDRESS]  
**Phone**: [YOUR_PHONE_NUMBER]  
**Office**: [YOUR_OFFICE_LOCATION]

For technical questions or data format clarification, please reach out.

---

Thank you for your cooperation in advancing our automated scheduling system.

Best regards,

**[Your Name]**  
**[Your Title]**  
**[Institution Name]**

---

## Appendix: Common Data Format Issues

### ❌ **Avoid These Mistakes:**
- Spaces in course codes (e.g., "CS 201" instead of "CS201")
- Inconsistent semester numbering
- Missing required columns
- Non-unique room names
- Invalid time formats (e.g., "9AM" instead of "09:00")

### ✅ **Best Practices:**
- Use UPPERCASE for course codes
- Be consistent with naming conventions
- Include all offerings without filtering
- Double-check data accuracy before submission
- Include a brief metadata sheet with department info

---
