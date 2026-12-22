# Student Manager

A small Python program that stores students in a list of dictionaries. Each dictionary has `id`, `name`, and `grade`.

## Run it

1. Install Python 3.
2. In this folder, run `python students.py` (on some systems, use `python3 students.py`).
3. Choose a menu number and follow the prompts. The list starts with three sample students.

## How the code works

`add_student` adds a dictionary unless its ID is already used. `display_students` prints every dictionary. `search_student` returns a matching student or `None`. `delete_student` uses that search result to remove a matching student. `average_grade` adds the grades and divides by the number of students, and returns `None` for an empty list. `highest_grade_student` uses Python's `max` function to return the dictionary with the highest grade, or `None` if the list is empty. The `main` function repeats the menu until exit, converts typed numbers, and catches invalid input so the program can keep running.

## Menu

- `1`: Add a student. IDs must be unique, and the grade must be numeric.
- `2`: Display all students.
- `3`: Search using a student ID.
- `4`: Delete using a student ID.
- `5`: Calculate the average grade.
- `6`: Show the student with the highest grade.
- `0`: Exit.
