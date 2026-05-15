name = "Himanshu Vaidya"
age = 30
height = 5.7
is_coder = True

print(name, age, height, is_coder)

# Lists == Arrays in other languages
projects = ['FGix bugs', "added toproduct", "Most recent views"]
print(projects[0])

# Dictionary = Objects in other languages
student_data = {
    "name": "Himanshu Vaidya",
    "age": 30,
    "profession": "Software Engineer"
}

print(student_data["name"])

# Controlled Statements 
status = "Not Active"
if status == "Active":
    print("You status is active")
elif status == "Inactive":
    print("Your status is inactive")
elif status == "Pending":
    print("Your status is pending")
else:
    print("Your status is invalid")


# For loop
tasks = ["Task 1", "Task 2", "Task 3", "Task 4"]
for t in tasks:
    print(t)

# Functions 
def greet_user(username):
    return "Welcome " + username

message = greet_user("Himanshu")
print(message)