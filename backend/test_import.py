#!/usr/bin/env python
"""Quick test to check if views.py can be imported without errors."""
import sys
import os
import django

# Setup Django
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'timetable_project.settings')
django.setup()

try:
    from scheduler import views
    print("✓ Views imported successfully")
    print(f"✓ ClearAllView exists: {hasattr(views, 'ClearAllView')}")
    print(f"✓ UploadExcelView exists: {hasattr(views, 'UploadExcelView')}")
    
    # Check if models are imported
    from scheduler.models import CohortCourse, CohortSubSection, ScheduleRun
    print("✓ All models imported successfully")
    
except Exception as e:
    print(f"✗ Error importing: {e}")
    import traceback
    traceback.print_exc()
