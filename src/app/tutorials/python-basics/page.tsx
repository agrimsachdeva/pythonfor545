import { TutorialPage } from '@/components/TutorialPage';

const pythonBasicsLessons = [
  {
    id: 'python-basics-1',
    title: 'Introduction to Python',
    description: 'Learn what Python is and why it\'s popular for programming',
    content: `
# Introduction to Python

Python is a high-level, interpreted programming language known for its simplicity and readability. 
It was created by Guido van Rossum and first released in 1991.

## Why Python?

- **Easy to learn**: Python has a simple, readable syntax
- **Versatile**: Used for web development, data science, AI, automation, and more
- **Large community**: Extensive libraries and community support
- **Cross-platform**: Runs on Windows, Mac, Linux, and more

## Your First Python Program

Let's start with the traditional "Hello, World!" program:
    `,
    code: `print("Hello, World!")`,
    expectedOutput: 'Hello, World!',
    points: 10
  },
  {
    id: 'python-basics-2',
    title: 'Variables and Data Types',
    description: 'Learn how to store and work with different types of data',
    content: `
# Variables and Data Types

Variables are containers for storing data values. Python has several built-in data types.

## Common Data Types

- **String (str)**: Text data
- **Integer (int)**: Whole numbers
- **Float (float)**: Decimal numbers
- **Boolean (bool)**: True or False values

## Creating Variables

In Python, you don't need to declare the type of a variable explicitly:
    `,
    code: `# String variable
name = "Alice"
print(f"Name: {name}")

# Integer variable
age = 25
print(f"Age: {age}")

# Float variable
height = 5.6
print(f"Height: {height}")

# Boolean variable
is_student = True
print(f"Is student: {is_student}")`,
    expectedOutput: `Name: Alice
Age: 25
Height: 5.6
Is student: True`,
    points: 15
  },
  {
    id: 'python-basics-3',
    title: 'Basic Operators',
    description: 'Learn arithmetic, comparison, and logical operators',
    content: `
# Basic Operators

Operators are used to perform operations on variables and values.

## Arithmetic Operators

- **+** Addition
- **-** Subtraction
- ***** Multiplication
- **/** Division
- **//** Floor division
- **%** Modulus (remainder)
- ****** Exponentiation

## Comparison Operators

- **==** Equal to
- **!=** Not equal to
- **>** Greater than
- **<** Less than
- **>=** Greater than or equal to
- **<=** Less than or equal to

Let's try some examples:
    `,
    code: `# Arithmetic operations
a = 10
b = 3

print(f"Addition: {a} + {b} = {a + b}")
print(f"Subtraction: {a} - {b} = {a - b}")
print(f"Multiplication: {a} * {b} = {a * b}")
print(f"Division: {a} / {b} = {a / b}")
print(f"Floor division: {a} // {b} = {a // b}")
print(f"Modulus: {a} % {b} = {a % b}")
print(f"Exponentiation: {a} ** {b} = {a ** b}")

# Comparison operations
print(f"\\n{a} == {b}: {a == b}")
print(f"{a} > {b}: {a > b}")
print(f"{a} < {b}: {a < b}")`,
    expectedOutput: `Addition: 10 + 3 = 13
Subtraction: 10 - 3 = 7
Multiplication: 10 * 3 = 30
Division: 10 / 3 = 3.3333333333333335
Floor division: 10 // 3 = 3
Modulus: 10 % 3 = 1
Exponentiation: 10 ** 3 = 1000

10 == 3: False
10 > 3: True
10 < 3: False`,
    points: 20
  },
  {
    id: 'python-basics-4',
    title: 'Working with Strings',
    description: 'Learn string manipulation and formatting',
    content: `
# Working with Strings

Strings are sequences of characters. Python provides many methods to work with strings.

## String Creation

You can create strings using single or double quotes:

## String Methods

- **upper()**: Convert to uppercase
- **lower()**: Convert to lowercase
- **strip()**: Remove whitespace
- **replace()**: Replace substrings
- **split()**: Split into a list
- **len()**: Get string length

## String Formatting

Use f-strings for easy string formatting:
    `,
    code: `# String creation
message = "Python is awesome!"
print(message)

# String methods
print(f"Uppercase: {message.upper()}")
print(f"Lowercase: {message.lower()}")
print(f"Length: {len(message)}")

# String manipulation
text = "  Hello, World!  "
print(f"Original: '{text}'")
print(f"Stripped: '{text.strip()}'")
print(f"Replaced: '{text.replace('World', 'Python')}'")

# String formatting
name = "Alice"
score = 95.5
print(f"Student {name} scored {score}%")`,
    expectedOutput: `Python is awesome!
Uppercase: PYTHON IS AWESOME!
Lowercase: python is awesome!
Length: 18
Original: '  Hello, World!  '
Stripped: 'Hello, World!'
Replaced: '  Hello, Python!  '
Student Alice scored 95.5%`,
    points: 20
  },
  {
    id: 'python-basics-5',
    title: 'Getting User Input',
    description: 'Learn how to get input from users',
    content: `
# Getting User Input

The \`input()\` function allows you to get text input from the user.

## Basic Input

The \`input()\` function always returns a string, even if the user enters a number.

## Converting Input Types

To work with numbers, you need to convert the string input:

- **int()**: Convert to integer
- **float()**: Convert to decimal number

## Example Program

Let's create a simple calculator:
    `,
    code: `# Note: In this interactive environment, we'll simulate user input
# Normally you would use: name = input("What's your name? ")

# Simulating user input for demonstration
name = "Alice"
print(f"What's your name? {name}")
print(f"Hello, {name}!")

# Simulating numeric input
age_input = "25"
print(f"How old are you? {age_input}")
age = int(age_input)
print(f"You are {age} years old.")

# Simple calculation
num1_input = "10"
num2_input = "5"
print(f"Enter first number: {num1_input}")
print(f"Enter second number: {num2_input}")

num1 = float(num1_input)
num2 = float(num2_input)

result = num1 + num2
print(f"The sum of {num1} and {num2} is: {result}")`,
    expectedOutput: `What's your name? Alice
Hello, Alice!
How old are you? 25
You are 25 years old.
Enter first number: 10
Enter second number: 5
The sum of 10.0 and 5.0 is: 15.0`,
    points: 15
  },
  {
    id: 'python-basics-6',
    title: 'Comments and Documentation',
    description: 'Learn how to document your code effectively',
    content: `
# Comments and Documentation

Comments are text that the Python interpreter ignores. They help explain your code to other programmers (and yourself!).

## Single-line Comments

Use the \`#\` symbol for single-line comments.

## Multi-line Comments

Use triple quotes for multi-line comments or documentation strings (docstrings).

## Best Practices

- Write clear, concise comments
- Explain why, not what
- Update comments when code changes
- Use docstrings for functions and classes

Let's see examples:
    `,
    code: `# This is a single-line comment
print("Hello, World!")  # Comment at end of line

"""
This is a multi-line comment.
It can span multiple lines and is often used
for documentation.
"""

def calculate_area(radius):
    """
    Calculate the area of a circle.
    
    Args:
        radius (float): The radius of the circle
        
    Returns:
        float: The area of the circle
    """
    # Use the formula: area = π * r²
    import math
    area = math.pi * radius ** 2
    return area

# Test the function
radius = 5
area = calculate_area(radius)
print(f"Area of circle with radius {radius}: {area:.2f}")`,
    expectedOutput: `Hello, World!
Area of circle with radius 5: 78.54`,
    points: 15
  },
  {
    id: 'python-basics-7',
    title: 'Error Handling Basics',
    description: 'Learn how to handle common errors in Python',
    content: `
# Error Handling Basics

Errors are inevitable in programming. Python provides ways to handle errors gracefully.

## Common Error Types

- **SyntaxError**: Invalid Python syntax
- **NameError**: Using undefined variables
- **TypeError**: Using wrong data types
- **ValueError**: Invalid values for operations
- **ZeroDivisionError**: Dividing by zero

## Try-Except Blocks

Use try-except blocks to handle errors:

\`\`\`python
try:
    # Code that might cause an error
    result = 10 / 0
except ZeroDivisionError:
    # Handle the specific error
    print("Cannot divide by zero!")
\`\`\`

Let's practice:
    `,
    code: `# Example 1: Handling division by zero
try:
    result = 10 / 0
    print(f"Result: {result}")
except ZeroDivisionError:
    print("Error: Cannot divide by zero!")

# Example 2: Handling invalid input conversion
try:
    number = int("abc")
    print(f"Number: {number}")
except ValueError:
    print("Error: Cannot convert 'abc' to integer!")

# Example 3: Multiple exception types
try:
    numbers = [1, 2, 3]
    print(numbers[10])  # Index out of range
except IndexError:
    print("Error: List index out of range!")
except ValueError:
    print("Error: Invalid value!")

# Example 4: General exception handling
try:
    result = "hello" + 5
except Exception as e:
    print(f"An error occurred: {e}")

print("Program continues to run!")`,
    expectedOutput: `Error: Cannot divide by zero!
Error: Cannot convert 'abc' to integer!
Error: List index out of range!
An error occurred: can only concatenate str (not "int") to str
Program continues to run!`,
    points: 25
  },
  {
    id: 'python-basics-8',
    title: 'Practice Challenge',
    description: 'Put your Python basics knowledge to the test',
    content: `
# Practice Challenge: Personal Information Calculator

Now it's time to combine everything you've learned! Create a program that:

1. Asks for a person's name, age, and favorite number
2. Calculates some interesting facts
3. Displays the results in a formatted way
4. Handles potential errors

## Your Challenge

Create a program that calculates:
- How many days old the person is (approximately)
- The square and cube of their favorite number
- A personalized message

Use the template below and fill in the missing parts:
    `,
    code: `# Personal Information Calculator
import math

# Get user information (simulated for this environment)
name = "Alex"
age_str = "25"
fav_number_str = "7"

print(f"What's your name? {name}")
print(f"How old are you? {age_str}")
print(f"What's your favorite number? {fav_number_str}")

try:
    # Convert inputs to appropriate types
    age = int(age_str)
    fav_number = int(fav_number_str)
    
    # Calculate interesting facts
    days_old = age * 365  # Approximate days in a year
    fav_squared = fav_number ** 2
    fav_cubed = fav_number ** 3
    
    # Display results with formatting
    print(f"\\n--- {name}'s Profile ---")
    print(f"Age: {age} years")
    print(f"Approximately {days_old:,} days old!")
    print(f"Favorite number: {fav_number}")
    print(f"  - Squared: {fav_squared}")
    print(f"  - Cubed: {fav_cubed}")
    
    # Bonus: Math fact
    if fav_number % 2 == 0:
        parity = "even"
    else:
        parity = "odd"
    
    print(f"Fun fact: {fav_number} is an {parity} number!")
    
    # Create a personalized message
    if age < 18:
        life_stage = "young"
    elif age < 65:
        life_stage = "adult"
    else:
        life_stage = "wise"
    
    print(f"\\nHello {name}! As a {life_stage} person who loves the number {fav_number},")
    print(f"you have a {parity} favorite number. Keep learning Python!")

except ValueError as e:
    print(f"Error: Please enter valid numbers for age and favorite number.")
except Exception as e:
    print(f"An unexpected error occurred: {e}")

print("\\nThanks for using the Personal Information Calculator!")`,
    expectedOutput: `What's your name? Alex
How old are you? 25
What's your favorite number? 7

--- Alex's Profile ---
Age: 25 years
Approximately 9,125 days old!
Favorite number: 7
  - Squared: 49
  - Cubed: 343
Fun fact: 7 is an odd number!

Hello Alex! As a adult person who loves the number 7,
you have a odd favorite number. Keep learning Python!

Thanks for using the Personal Information Calculator!`,
    points: 40
  }
];

export default function PythonBasicsPage() {
  return (
    <TutorialPage
      tutorialId="python-basics"
      title="Python Basics"
      description="Learn Python fundamentals including variables, data types, and basic operations"
      lessons={pythonBasicsLessons}
      totalPoints={160}
    />
  );
}
