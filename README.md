# JS Assignment - Fundamentals of Web Design (CSE 106)

## Name: Yash Singh Nayal
## Roll No: 068

## Assignment Overview
This assignment contains 6 JavaScript problems implemented using basic concepts.  
All programs take input using `prompt()` and display output using `alert()`.

##  Files Included
- `q1.js` → Digit Gatekeeper  
- `q2.js` → Roll-Seed Lock  
- `q3.js` → Mirror Corridor  
- `q4.js` → Fare Calculator  
- `q5.js` → Skipping Numbers  
- `q6.js` → Contest Score Judge  


## Approach

### Q1: Digit Gatekeeper
Iterate from L to R and check:
- Divisible by K
- No digit 0
- Sum of digits is prime

### Q2: Roll-Seed Lock
Repeat transformation 3 times:
- Even → divide and add seed  
- Odd → multiply and subtract seed  
Check final number conditions.

### Q3: Mirror Corridor
Find smallest X such that:
- N + X is palindrome  
- Divisible by K  

### Q4: Fare Calculator
Calculate fare step-by-step:
- Base + distance cost  
- Late fee  
- Distance bonus  
- Seed adjustment  
- Round to nearest 5  

### Q5: Skipping Numbers
Add numbers from 1 onwards:
- Skip multiples of (seed + 2)  
- Stop when sum ≥ N  

### Q6: Contest Score Judge
- Compute score = 3a + b − 2c  
- Apply rules  
- Output PASS or FAIL  

## ⏱️ Time Complexity
- Q1: O(N)
- Q2: O(1)
- Q3: O(100000)
- Q4: O(1)
- Q5: O(N)
- Q6: O(1)
