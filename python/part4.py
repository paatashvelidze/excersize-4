a = int(input("please enter integer: "))

b=float(input("please enter float: "))



operation= input("select operation( +,-,*,/): ")
def calculator():
    if operation== "+":
        print(a+b)
    elif operation=="-":
        print(a-b)
    elif operation=="*":
        print(a*b)
    elif operation=="/":
        print(a/b)
    else:
        print("invalid operation")
calculator()
