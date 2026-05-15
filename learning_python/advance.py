numbers = [1,2,3,4,5,6]
squires = [n * n for n in numbers]
print(squires)

# Printing even numbers 
even_numbers = [n * n for n in numbers if n % 2 == 0]
print(even_numbers)

# matrix to list
matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

flatten = [num for row in matrix for num in row]
print(flatten)

# lamda functions
add = lambda a,b: a+b
print(add(2,3))

# map filter reduce
squires1 = list(map(lambda x: x * x, numbers))
print(squires1)

evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)

from functools import reduce

sum_all = reduce(lambda a, b: a + b, numbers)
print(sum_all)

# Decorator
def my_decorator(func):
    def wrapper():
        print("Before function call")
        func()
        print("After function call")
    return wrapper

@my_decorator
def say_hello():
    print("Hello")

say_hello()

# Real use case of Decorator
def login_require(func):
    def wrapper(user):
        if user == "Admin":
            return func(user)
        else:
            return "Access Denied."
    return wrapper\

@login_require
def dashboard(user):
    return f"Welcome {user}"

print(dashboard("Admin"))
print(dashboard("Guest"))

# Generators
def numbers():
    for i in range(10):
        yield i

for num in numbers():
    print(num)


import asyncio

async def task():
    print("Start")
    asyncio.sleep(2)
    print("end")

async def main():
    await asyncio.gather(task(), task())

asyncio.run(main())
