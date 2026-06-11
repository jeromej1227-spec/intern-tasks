import csv
students = []
def add_student():
    name = input("Enter student name: ")
    marks = float(input("Enter marks: "))
    students.append({
        "name": name,
        "marks": marks
    })
    print("Student added successfully!")
def list_students():
    if not students:
        print("No students found.")
        return
    print("\nStudent List")
    for student in students:
        print(f"{student['name']} - {student['marks']}")
def show_topper():
    if not students:
        print("No students found.")
        return
    topper = max(students, key=lambda x: x["marks"])
    print("\nTopper")
    print(f"Name: {topper['name']}")
    print(f"Marks: {topper['marks']}")
def save_to_csv():
    with open("students.csv", "w", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["Name", "Marks"])
        for student in students:
            writer.writerow([student["name"], student["marks"]])
    print("Data saved to students.csv")
def load_from_csv():
    try:
        with open("students.csv", "r") as file:
            reader = csv.DictReader(file)
            students.clear()
            for row in reader:
                students.append({
                    "name": row["Name"],
                    "marks": float(row["Marks"])
                })
        print("Data loaded successfully!")
    except FileNotFoundError:
        print("students.csv not found.")
while True:
    print("\n===== Student Marks Manager =====")
    print("1. Add Student")
    print("2. List Students")
    print("3. Show Topper")
    print("4. Save to CSV")
    print("5. Load from CSV")
    print("6. Exit")
    choice = input("Enter choice: ")
    if choice == "1":
        add_student()
    elif choice == "2":
        list_students()
    elif choice == "3":
        show_topper()
    elif choice == "4":
        save_to_csv()
    elif choice == "5":
        load_from_csv()
    elif choice == "6":
        print("Goodbye!")
        break
    else:
        print("Invalid choice.")