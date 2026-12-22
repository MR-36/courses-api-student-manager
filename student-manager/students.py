# A small student list. Each student is stored as a dictionary.
students = [
    {"id": 1, "name": "Mona", "grade": 88.0},
    {"id": 2, "name": "Omar", "grade": 93.0},
    {"id": 3, "name": "Salma", "grade": 79.0},
]


def add_student(student_list, student_id, name, grade):
    """Add one student unless that ID is already in use."""
    if any(student["id"] == student_id for student in student_list):
        return False
    student_list.append({"id": student_id, "name": name, "grade": grade})
    return True


def display_students(student_list):
    """Print every student, or say when the list is empty."""
    if not student_list:
        print("No students found.")
        return
    for student in student_list:
        print(f'ID: {student["id"]}, Name: {student["name"]}, Grade: {student["grade"]:.1f}')


def search_student(student_list, student_id):
    """Return the student with this ID, or None if there is no match."""
    for student in student_list:
        if student["id"] == student_id:
            return student
    return None


def delete_student(student_list, student_id):
    """Remove a student by ID and say whether one was found."""
    student = search_student(student_list, student_id)
    if student is None:
        return False
    student_list.remove(student)
    return True


def average_grade(student_list):
    """Return the mean grade, or None when there are no students."""
    if not student_list:
        return None
    return sum(student["grade"] for student in student_list) / len(student_list)


def highest_grade_student(student_list):
    """Return the student with the highest grade, or None for an empty list."""
    if not student_list:
        return None
    return max(student_list, key=lambda student: student["grade"])


def main():
    """Read menu choices and call the matching student-list function."""
    while True:
        print("\n1 Add  2 Display  3 Search  4 Delete  5 Average  6 Top student  0 Exit")
        choice = input("Choose: ").strip()

        if choice == "1":
            try:
                student_id = int(input("ID: "))
                name = input("Name: ").strip()
                grade = float(input("Grade: "))
            except ValueError:
                print("ID must be a whole number and grade must be numeric.")
                continue
            if not name:
                print("Name cannot be empty.")
            elif add_student(students, student_id, name, grade):
                print("Student added.")
            else:
                print("That ID is already in use.")
        elif choice == "2":
            display_students(students)
        elif choice == "3":
            try:
                student_id = int(input("ID to search: "))
            except ValueError:
                print("ID must be a whole number.")
                continue
            student = search_student(students, student_id)
            if student is None:
                print("Student not found.")
            else:
                print(f'{student["name"]} has grade {student["grade"]:.1f}.')
        elif choice == "4":
            try:
                student_id = int(input("ID to delete: "))
            except ValueError:
                print("ID must be a whole number.")
                continue
            if delete_student(students, student_id):
                print("Student deleted.")
            else:
                print("Student not found.")
        elif choice == "5":
            average = average_grade(students)
            print("No grades to average." if average is None else f"Average grade: {average:.1f}")
        elif choice == "6":
            student = highest_grade_student(students)
            if student is None:
                print("No students found.")
            else:
                print(f'{student["name"]} has the highest grade: {student["grade"]:.1f}.')
        elif choice == "0":
            print("Goodbye.")
            break
        else:
            print("Choose one of the listed options.")


if __name__ == "__main__":
    main()
