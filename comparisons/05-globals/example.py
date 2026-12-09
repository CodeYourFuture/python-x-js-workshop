# using global variables inside functions

country = "United Kingdom"


# we expect this function to update the above `country` variable to "switzerland"
def go_on_holiday():
    country = "Switzerland"


go_on_holiday()

# This doesn't quite work... but why? And what do we need to make it work?
print(country)
