const lesson = (id, module, level, title, minutes, summary, concepts, explanation, code, task, question, options, answer, quizExplanation) => ({
  id, module, level, title, minutes, summary, concepts, explanation, code, task,
  quiz: { question, options, answer, explanation: quizExplanation },
})

export const lessons = [
  lesson('welcome-to-python','Python foundations','Beginner','Meet Python',12,'Understand what Python is, how programs run, and write your first output.',['Programs and instructions','The Python interpreter','print()'],['Python is a readable, general-purpose language used for websites, automation, science, and AI. A program is simply a sequence of precise instructions.','The Python interpreter reads your code and evaluates it from top to bottom. The built-in print function sends a value to the screen. Text values are surrounded by quotes.'],`print("Hello, Python!")
print("I am building things already.")`,'Print your name on one line and one reason you want to learn Python on the next.','Which function displays a value?',['show()','print()','display()','output()'],1,'print() writes its arguments to standard output.'),
  lesson('variables-and-types','Python foundations','Beginner','Variables & data types',18,'Store information and recognize Python’s essential value types.',['Variables','str, int, float, bool','type()'],['A variable gives a useful name to a value. Python creates the variable when you assign with =; you do not declare its type first.','Strings hold text, integers hold whole numbers, floats hold decimals, and booleans represent True or False. Choose descriptive snake_case names.'],`student_name = "Maya"
lessons_done = 3
progress = 12.5
is_learning = True

print(type(student_name), lessons_done, progress)`,'Create variables for a book title, page count, price, and whether you own it. Print each value.','What type is the value 3.14?',['int','str','float','bool'],2,'A number with a decimal point is a float.'),
  lesson('input-and-conversion','Python foundations','Beginner','Input & type conversion',17,'Collect user input and safely turn text into numbers.',['input()','int() and float()','f-strings'],['input always returns a string, even when someone types digits. Convert it before doing arithmetic with int or float.','F-strings place expressions inside text using braces. They are usually the cleanest way to build a friendly message.'],`name = input("What is your name? ")
age = int(input("How old are you? "))
next_age = age + 1
print(f"Hi {name}! Next year you will be {next_age}.")`,'Ask for two numbers, convert them to floats, and print their sum.','What does input() return?',['Always an integer','Always a string','A boolean','It depends on the keys'],1,'Console input arrives as text, so input() returns str.'),
  lesson('decisions','Python foundations','Beginner','Decisions with if',20,'Make programs choose a path using conditions.',['Comparisons','if / elif / else','Boolean logic'],['Conditions evaluate to True or False. An if block runs only when its condition is true; elif checks another condition; else handles everything remaining.','Indentation defines blocks in Python. Use four spaces consistently. Combine conditions with and, or, and not.'],`score = 82

if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "Keep practicing"

print(grade)`,'Write a ticket-price program with prices for children, adults, and seniors.','Which keyword catches every remaining case?',['otherwise','elif','else','default'],2,'else runs when every earlier condition was false.'),

  lesson('loops','Core Python','Beginner','Loops that repeat',22,'Repeat work with for and while without duplicating code.',['for and range()','while loops','break and continue'],['A for loop visits each item in an iterable. range creates a predictable sequence of integers and is perfect for counted repetition.','A while loop continues while its condition is true. Ensure something changes so it eventually stops. break exits; continue skips to the next iteration.'],`for number in range(1, 6):
    print(number ** 2)

countdown = 3
while countdown > 0:
    print(countdown)
    countdown -= 1
print("Go!")`,'Print the even numbers from 2 through 20, then calculate their total.','What values does range(3) produce?',['1, 2, 3','0, 1, 2','0, 1, 2, 3','3 only'],1,'range stops before its end value and starts at zero by default.'),
  lesson('collections','Core Python','Beginner','Lists, tuples & sets',25,'Choose the right collection and manipulate groups of values.',['List operations','Immutable tuples','Unique sets'],['Lists are ordered and mutable: append, remove, index, and slice them. Tuples are ordered but immutable, making them useful for fixed records.','Sets contain unique values and support fast membership checks plus union and intersection operations. Sets do not preserve a meaningful item order.'],`skills = ["variables", "loops"]
skills.append("functions")
first_two = skills[:2]

point = (10, 20)
unique_tags = {"python", "web", "python"}
print(first_two, point, unique_tags)`,'Take a list with repeated colors and produce a sorted list containing each color once.','Which collection guarantees unique values?',['list','tuple','set','string'],2,'A set automatically removes duplicate elements.'),
  lesson('dictionaries','Core Python','Beginner','Dictionaries',21,'Model labelled data with key-value pairs.',['Keys and values','Safe lookup','Dictionary iteration'],['A dictionary maps unique keys to values. It models records naturally: a user can have a name, role, and score.','Use brackets when a key must exist and get when it may be absent. Iterating over items gives both key and value.'],`learner = {"name": "Ari", "level": 4, "streak": 7}
learner["level"] += 1
city = learner.get("city", "Unknown")

for key, value in learner.items():
    print(f"{key}: {value}")`,'Create a small inventory dictionary and print only products whose quantity is below 5.','Which method avoids an error for a missing key?',['find()','lookup()','get()','read()'],2,'dict.get can return a default instead of raising KeyError.'),
  lesson('functions','Core Python','Beginner','Functions',26,'Package reusable behavior with inputs and outputs.',['def and return','Parameters and arguments','Scope'],['Functions group a named piece of behavior. Parameters describe inputs; arguments are the actual values supplied during a call.','return sends a result back to the caller and ends the function. Variables created inside are local, which keeps functions from unexpectedly interfering with each other.'],`def calculate_total(price, quantity=1, tax_rate=0.05):
    subtotal = price * quantity
    return subtotal * (1 + tax_rate)

bill = calculate_total(120, quantity=2)
print(f"Total: {bill:.2f}")`,'Write a function that accepts a temperature in Celsius and returns Fahrenheit. Test three values.','What does return do?',['Prints a result','Sends a value to the caller','Repeats the function','Creates a global'],1,'return makes the computed value available where the function was called.'),

  lesson('comprehensions','Intermediate toolkit','Intermediate','Comprehensions',20,'Build transformed and filtered collections concisely.',['List comprehensions','Conditions','Dictionary comprehensions'],['A comprehension describes how to build a collection from an iterable. It combines the output expression, loop, and optional filter.','Prefer comprehensions when they remain readable. For complex branching or side effects, a normal loop communicates intent better.'],`numbers = range(1, 11)
squares_of_evens = [n ** 2 for n in numbers if n % 2 == 0]
lengths = {word: len(word) for word in ["code", "learn", "ship"]}
print(squares_of_evens, lengths)`,'From a sentence, build a dictionary mapping each word to its lowercase length.','Where does the filter appear in a list comprehension?',['Before the expression','After the for clause','Outside the brackets','Inside range only'],1,'An optional if filter follows the for … in … clause.'),
  lesson('errors','Intermediate toolkit','Intermediate','Errors & exceptions',24,'Anticipate failures and recover without hiding bugs.',['try / except','else and finally','Raising errors'],['Exceptions represent runtime problems. Catch only errors you can handle meaningfully and name the specific exception type.','The else block runs when no error occurred; finally runs either way, making it useful for cleanup. Raise ValueError when an input has the right type but an invalid value.'],`def positive_number(raw):
    try:
        number = float(raw)
        if number <= 0:
            raise ValueError("Number must be positive")
    except (TypeError, ValueError) as error:
        return f"Invalid input: {error}"
    else:
        return number

print(positive_number("12.5"))`,'Ask for a divisor and handle both non-numeric input and division by zero with specific messages.','Why catch a specific exception?',['It is faster to type','It avoids masking unrelated bugs','Python requires it','It disables errors'],1,'A narrow except block handles the expected failure while exposing unexpected defects.'),
  lesson('files','Intermediate toolkit','Intermediate','File handling',26,'Read and write text and JSON safely.',['with open()','Paths and modes','JSON serialization'],['Opening a file creates an operating-system resource. A with block closes it reliably, including when an error occurs.','Use UTF-8 explicitly for portable text. JSON stores dictionaries, lists, strings, numbers, booleans, and null in a widely supported format.'],`import json

settings = {"theme": "dark", "font_size": 16}
with open("settings.json", "w", encoding="utf-8") as file:
    json.dump(settings, file, indent=2)

with open("settings.json", encoding="utf-8") as file:
    loaded = json.load(file)
print(loaded["theme"])`,'Write three journal entries to a text file, then read and number each line.','What is the main benefit of with open(...)?',['It encrypts files','It closes the file reliably','It makes JSON','It prevents reading'],1,'The context manager closes the file when its block ends.'),
  lesson('modules','Intermediate toolkit','Intermediate','Modules & packages',22,'Organize code and use Python’s ecosystem.',['Imports','Main guard','Virtual environments'],['A module is a Python file; a package groups modules. Imports let one file reuse names defined in another. Prefer explicit imports to make dependencies visible.','A main guard prevents script-only code from running when the module is imported. Virtual environments isolate each project’s third-party packages.'],`import math
from statistics import mean

def circle_area(radius):
    return math.pi * radius ** 2

if __name__ == "__main__":
    values = [circle_area(r) for r in (1, 2, 3)]
    print(mean(values))`,'Move a reusable calculation into a module, import it into another file, and protect test calls with a main guard.','When is __name__ equal to "__main__"?',['When a file is run directly','Whenever it is imported','Only in a package','Only in tests'],0,'Python assigns this value to the entry-point module.'),

  lesson('oop-basics','Object-oriented Python','Intermediate','Classes & objects',28,'Create types that keep related data and behavior together.',['Classes and instances','Methods','Encapsulation'],['A class is a blueprint; an object is one instance. The initializer assigns instance state, while methods define behavior that uses that state.','self refers to the current instance. Encapsulation means offering a clear public interface and keeping internal details controlled.'],`class Course:
    def __init__(self, title, lessons):
        self.title = title
        self.lessons = lessons
        self.completed = 0

    def complete_next(self):
        if self.completed < self.lessons:
            self.completed += 1

    @property
    def progress(self):
        return self.completed / self.lessons * 100

python = Course("Python", 24)
python.complete_next()
print(python.progress)`,'Create a BankAccount class with deposit and withdraw methods that reject invalid amounts.','What does self refer to?',['The class file','The current instance','A global variable','The parent class'],1,'Instance methods receive the object itself as their first parameter.'),
  lesson('inheritance','Object-oriented Python','Advanced','Inheritance & composition',27,'Reuse behavior while choosing healthy object relationships.',['Inheritance','Method overriding','Composition'],['Inheritance models an “is a” relationship and allows a subclass to extend or override a base class. super calls the parent implementation.','Composition models “has a” and is often more flexible: objects collaborate without becoming tightly coupled in one hierarchy.'],`class Notifier:
    def send(self, message):
        raise NotImplementedError

class EmailNotifier(Notifier):
    def send(self, message):
        return f"Email sent: {message}"

class AlertService:
    def __init__(self, notifier):
        self.notifier = notifier

    def alert(self, message):
        return self.notifier.send(message)`,'Design a notification service that can use either SMS or console output through composition.','Which phrase best describes composition?',['is a','has a','copies a','imports a'],1,'A composed object has or receives another object as a collaborator.'),
  lesson('iterators-generators','Object-oriented Python','Advanced','Iterators & generators',25,'Process sequences lazily and efficiently.',['Iterator protocol','yield','Generator expressions'],['An iterable can produce an iterator; an iterator returns one item at a time until StopIteration. for loops handle this protocol automatically.','A generator function uses yield to pause while preserving state. It avoids building a full collection, which matters for large or infinite streams.'],`def read_batches(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch

for batch in read_batches(range(7), 3):
    print(batch)`,'Write a generator that yields Fibonacci numbers up to a supplied maximum.','What makes a generator memory-efficient?',['It compresses values','It produces values on demand','It uses global state','It runs in parallel'],1,'Generators yield one result at a time instead of storing the entire sequence.'),
  lesson('decorators-context','Object-oriented Python','Advanced','Decorators & context managers',30,'Add reusable behavior and manage resources predictably.',['Function decorators','Closures','Context manager protocol'],['A decorator receives a callable and returns a replacement callable. functools.wraps preserves the original function’s useful metadata.','Context managers define setup and teardown around a block. Use the contextmanager decorator for a concise generator-based implementation.'],`from functools import wraps
from time import perf_counter

def timed(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        start = perf_counter()
        result = function(*args, **kwargs)
        print(f"Took {perf_counter() - start:.4f}s")
        return result
    return wrapper

@timed
def total(n):
    return sum(range(n))`,'Create a decorator that logs the called function’s name and returned value.','What does @wraps preserve?',['Execution speed','Original function metadata','Global variables','Exceptions'],1,'wraps copies metadata such as the name and documentation to the wrapper.'),

  lesson('http-apis','Applied Python','Advanced','Working with APIs',28,'Request, validate, and use data from HTTP services.',['HTTP methods and status codes','JSON responses','Timeouts and errors'],['An API exposes operations and data through defined endpoints. HTTP GET reads, POST creates, PUT or PATCH updates, and DELETE removes resources.','Always set a timeout and check the response status. Treat response data as untrusted: keys can be missing and schemas can change. Keep API keys in environment variables.'],`import requests

def fetch_user(user_id):
    url = f"https://jsonplaceholder.typicode.com/users/{user_id}"
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    data = response.json()
    return {"name": data.get("name"), "email": data.get("email")}

print(fetch_user(1))`,'Use a public API to fetch a record, handle connection and HTTP errors, and print two validated fields.','Where should a private API key live?',['In source code','In a public JSON file','In an environment variable','In the URL path'],2,'Environment configuration keeps credentials out of version control.'),
  lesson('web-scraping','Applied Python','Advanced','Responsible web scraping',27,'Extract public page data politely and robustly.',['HTML parsing','CSS selectors','Scraping ethics'],['Scraping parses information from web pages. Check the site’s terms and robots.txt, identify your client when appropriate, rate-limit requests, and never bypass access controls.','Beautiful Soup turns HTML into a searchable tree. Prefer stable semantic selectors and expect missing elements rather than assuming every page is identical.'],`import requests
from bs4 import BeautifulSoup

headers = {"User-Agent": "LearningProject/1.0 contact@example.com"}
response = requests.get("https://example.com", headers=headers, timeout=10)
response.raise_for_status()
soup = BeautifulSoup(response.text, "html.parser")
heading = soup.select_one("h1")
print(heading.get_text(strip=True) if heading else "No heading")`,'Parse a saved HTML file and extract titles and links without making repeated network requests.','What should you check before scraping?',['Only the page colors','Terms and robots.txt','Python version only','Screen resolution'],1,'Responsible scraping begins with the publisher’s rules and access guidance.'),
  lesson('data-analysis','Applied Python','Advanced','Data analysis basics',32,'Clean, summarize, and inspect tabular data with pandas.',['DataFrames','Missing values','Grouping'],['A DataFrame is a labelled table. Begin analysis by inspecting shape, column types, sample rows, and missing values before calculating results.','Vectorized operations work on a full column. groupby splits rows into categories, applies an aggregation, and combines the results.'],`import pandas as pd

sales = pd.DataFrame({
    "region": ["North", "South", "North"],
    "amount": [120, 90, None]
})
sales["amount"] = sales["amount"].fillna(0)
summary = sales.groupby("region")["amount"].agg(["count", "sum", "mean"])
print(summary)`,'Load a CSV, inspect missing data, clean one column, and calculate totals grouped by a category.','What should happen before drawing conclusions?',['Delete all rows','Inspect and clean the data','Convert everything to text','Sort alphabetically'],1,'Understanding quality and missingness prevents misleading analysis.'),
  lesson('automation','Applied Python','Advanced','Practical automation',29,'Build repeatable scripts for files and scheduled tasks.',['pathlib','Logging','Idempotency'],['Good automation is safe to repeat. An idempotent script reaches the same result when run twice rather than duplicating or corrupting work.','pathlib offers cross-platform path operations. Use logging instead of scattered prints, include a dry-run option, and record failures with enough context to recover.'],`from pathlib import Path
import logging

logging.basicConfig(level=logging.INFO)

def organize(folder, dry_run=True):
    for path in Path(folder).iterdir():
        if not path.is_file():
            continue
        destination = path.parent / path.suffix.lstrip(".").lower() / path.name
        logging.info("%s -> %s", path, destination)
        if not dry_run:
            destination.parent.mkdir(exist_ok=True)
            path.replace(destination)`,'Plan a photo organizer with dry-run mode, collision handling, and a log of every proposed move.','What does idempotent mean?',['Runs only once','Safe to repeat with the same result','Always runs faster','Needs no input'],1,'Repeatable automation avoids multiplying changes on each run.'),

  lesson('flask-fastapi','Production skills','Expert','Flask & FastAPI basics',34,'Design a small, validated web API.',['Routes','Request validation','API responses'],['Flask is minimal and flexible; FastAPI adds type-driven validation and automatic OpenAPI documentation. Both are strong tools, chosen according to project needs.','A route connects an HTTP method and path to a function. Keep transport concerns at the edge and put business rules in plain functions that are easy to test.'],`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Task(BaseModel):
    title: str
    done: bool = False

tasks = []

@app.post("/tasks", status_code=201)
def create_task(task: Task):
    tasks.append(task)
    return task

@app.get("/tasks")
def list_tasks():
    return tasks`,'Add GET-by-id and DELETE endpoints to the task API, returning a proper 404 when missing.','What does Pydantic provide here?',['Database hosting','Request data validation','HTML styling','Authentication automatically'],1,'A Pydantic model validates and documents the expected request shape.'),
  lesson('testing','Production skills','Expert','Testing & debugging',31,'Prove behavior with focused tests and systematic diagnosis.',['pytest','Arrange–Act–Assert','Fixtures and mocking'],['A test makes one behavior executable and repeatable. Arrange the conditions, act once, then assert the meaningful outcome. Test behavior rather than implementation details.','Fixtures build reusable test state. Mock only boundaries such as time, networks, or payment providers; excessive mocking can make tests pass while the real system fails.'],`def apply_discount(price, percent):
    if price < 0 or not 0 <= percent <= 100:
        raise ValueError("Invalid price or percent")
    return price * (1 - percent / 100)

def test_applies_discount():
    assert apply_discount(200, 25) == 150

def test_rejects_bad_percent():
    import pytest
    with pytest.raises(ValueError):
        apply_discount(100, 120)`,'Write tests for normal, boundary, and invalid cases of your Celsius conversion function.','What is a boundary test?',['A test on another computer','A case at the edge of valid input','A slow test','A test with no assertion'],1,'Boundaries such as zero, minimum, and maximum frequently reveal defects.'),
  lesson('async-python','Production skills','Expert','Async Python',32,'Coordinate I/O-bound work without blocking.',['Event loop','async / await','Concurrent tasks'],['Asyncio lets one thread make progress on other work while an operation waits for I/O. It helps network-heavy workloads, not CPU-heavy calculations.','async def creates a coroutine. await yields control until an awaitable finishes. Use gather for independent operations, while limiting concurrency to respect external services.'],`import asyncio

async def fetch(label, delay):
    await asyncio.sleep(delay)
    return f"{label} complete"

async def main():
    results = await asyncio.gather(
        fetch("profile", 0.2),
        fetch("courses", 0.1),
    )
    print(results)

asyncio.run(main())`,'Simulate five network calls concurrently, then add a semaphore that allows only two at once.','Asyncio is most helpful for which work?',['CPU-heavy number crunching','I/O-bound waiting','Changing variable names','Rendering static HTML'],1,'Async concurrency uses waiting time efficiently for network and file operations.'),
  lesson('architecture-capstone','Production skills','Expert','Architecture & capstone',40,'Turn requirements into a maintainable, production-minded system.',['Layered design','Configuration and security','Observability'],['Separate interfaces, application rules, and infrastructure so each can change independently. Keep secrets out of code, validate all boundaries, and grant the minimum permissions needed.','Production readiness includes tests, structured logs, useful error handling, documentation, automated checks, backups, and a deployment rollback path. Build the smallest vertical slice before expanding.'],`# A dependency-injected service stays easy to test.
class ProjectService:
    def __init__(self, repository, clock):
        self.repository = repository
        self.clock = clock

    def create(self, title):
        clean_title = title.strip()
        if not clean_title:
            raise ValueError("Title is required")
        project = {"title": clean_title, "created_at": self.clock.now()}
        return self.repository.save(project)`,'Design your capstone: state the user, problem, core workflow, data model, API boundaries, test plan, deployment, and three failure modes.','What is the best first implementation milestone?',['Every feature at once','A small end-to-end vertical slice','Only the database','Only visual styling'],1,'A vertical slice validates the whole path and exposes integration risks early.'),
]

export const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert']
export const modules = [...new Set(lessons.map((item) => item.module))]
export const getLesson = (id) => lessons.find((item) => item.id === id)
export const getLessonIndex = (id) => lessons.findIndex((item) => item.id === id)
