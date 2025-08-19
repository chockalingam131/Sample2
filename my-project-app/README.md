# My Project App

This project is a TypeScript application that provides a user interface for interacting with a set of seven functions. Each function performs a specific task, and the user can easily access them through the UI.

## Project Structure

```
my-project-app
├── src
│   ├── ui
│   │   ├── App.tsx
│   │   └── components
│   │       └── FunctionList.tsx
│   ├── functions
│   │   ├── function1.ts
│   │   ├── function2.ts
│   │   ├── function3.ts
│   │   ├── function4.ts
│   │   ├── function5.ts
│   │   ├── function6.ts
│   │   └── function7.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Functions Overview

1. **Function 1**: Takes a number as input and returns an array of its factors.
2. **Function 2**: Takes two strings as input and returns a boolean indicating whether they are equal or unequal.
3. **Function 3**: Takes a string and a character as input and returns the frequency of the character in the string.
4. **Function 4**: Takes a string as input and returns the count of vowels in the string.
5. **Function 5**: Takes a number and a range as input and returns an array of numbers divisible by the given number within that range.
6. **Function 6**: Exports two functions: one that calculates the factorial of a number using recursion and another that calculates it without recursion.
7. **Function 7**: Exports two functions: one that generates the Fibonacci series using recursion and another that generates it without recursion.

## Getting Started

To run the application, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd my-project-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the application:
   ```
   npm start
   ```

## License

This project is licensed under the MIT License.