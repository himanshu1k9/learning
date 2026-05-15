class Task:
    def __init__(self, title, priority):
        self.title = title
        self.priority = priority

    def show_info(self):
        print("Title: " + self.title, "Priority: " + self.priority)


my_taks = Task("Status changed", "High")
my_taks.show_info()
