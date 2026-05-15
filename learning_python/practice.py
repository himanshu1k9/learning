numbers = [1,2,3,4,5,6,7,8,9,10]
squires = [n * n for n in numbers if n % 2 == 0]

print(squires)

cubes = list(map(lambda x: x * x * x, numbers))
print(cubes)

# Create a Decorator that prints execution time
import time
import functools

def timer_decoration(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start_time = time.perf_counter()
        result = func(*args, **kwargs)
        end_time = time.perf_counter()
        duration = end_time - start_time
        print(f"Function: '{func.__name__}' executes in '{duration:.4f}' seconds.")
        return result
    return wrapper

@timer_decoration
def hevy_computation():
    time.sleep(1.5)
    return "Task Completed"
status = hevy_computation()

print(status)