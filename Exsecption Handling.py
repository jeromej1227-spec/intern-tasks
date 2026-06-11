try:
    filename = input("Enter file name: ")
    with open(filename, "r") as file:
        data = file.read()
    lines = len(data.splitlines())
    words = len(data.split())
    characters = len(data)
    print("File Statistics")
    print("Lines:", lines)
    print("Words:", words)
    print("Characters:", characters)
    num1 = float(input("Enter first number: "))
    num2 = float(input("Enter second number: "))
    result = num1 / num2
    print("Division Result:", result)
except FileNotFoundError:
    print("Error: File not found. Please check the file name.")
except ValueError:
    print("Error: Invalid input. Please enter numbers only.")
except ZeroDivisionError:
    print("Error: Cannot divide by zero.")
except Exception as e:
    print("Unexpected Error:", e)