# calling a function with variable number of arguments


def add(a, b):
    return a + b


print(add(5, 6))

# what happens if there's too many/too few arguments given?
print(add(5, 6, 1))
print(add(5))
