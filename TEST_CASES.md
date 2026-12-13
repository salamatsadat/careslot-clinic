# Test Cases (fill in "Actual result" and Pass/Fail while testing)

| # | Test case | Steps | Expected result | Pass/Fail |
|---|-----------|-------|-----------------|-----------|
| 1 | Home page loads | Open the site | Hero, how-it-works and features are visible | |
| 2 | Navigation links | Click each navbar link | Correct page opens, active link highlighted | |
| 3 | Doctors list loads | Open Doctors | 8 doctor cards appear after loading spinner | |
| 4 | Search by name | Type "Ayesha" | Only Dr. Ayesha Khan is shown | |
| 5 | Filter by specialty | Choose "Dentist" | Only dentists are shown | |
| 6 | No results message | Search "zzz" | "No doctors match your search" appears | |
| 7 | Doctor profile | Click "View profile" | Profile shows fee, days and slots | |
| 8 | Invalid doctor id | Go to `#/doctors/99` | "Doctor not found" message | |
| 9 | Empty form | Click Confirm with empty form | Error message under every field | |
| 10 | Invalid email | Enter "abc" as email | Email error message | |
| 11 | Invalid phone | Enter "12345" | Phone error message | |
| 12 | Unavailable day | Pick a day the doctor is not available | Day error message | |
| 13 | Past date | Type a past date | Date error message | |
| 14 | Valid booking | Fill the form correctly | Redirect to My Appointments with success message | |
| 15 | Double booking | Book the same doctor/date/time again | Slot shows "(booked)" and is disabled | |
| 16 | Cancel appointment | Click Cancel and confirm | Appointment is removed, navbar count drops | |
| 17 | Data persists | Refresh the page | Appointments are still there (localStorage) | |
| 18 | 404 page | Go to `#/abc` | "Page not found" page | |
| 19 | Mobile layout | Resize to 375px | Navbar collapses, cards stack in one column | |
| 20 | Keyboard use | Use Tab key | Focus outline visible, skip link works | |

Also test on 3 screen sizes (mobile 375px, tablet 768px, desktop 1366px), 2 browsers (Chrome, Edge/Firefox), and run Lighthouse before and after improvements.
