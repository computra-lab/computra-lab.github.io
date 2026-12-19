# Computra

**Free interactive simulations for school computer science.**

Students change the inputs, press play, and watch what the computer does, one step at a time. Computra turns processes that students usually only read about (a loop running, a sort swapping values, a packet crossing a network, a scheduler sharing the CPU, a database running a query) into something they can see, control and test themselves on.

**Try it:** https://computra.org/

**Give feedback:** press **Student feedback** or **Teacher feedback** on the home page. Each opens a short, anonymous form.

---

## Who it is for

- **Students** of upper-secondary and pre-university computer science, roughly ages 14 to 18. Some labs also suit younger students meeting a topic for the first time.
- **Teachers** who want to show a process live on a projector or interactive board, or set a lab as class work, homework or revision.

## The seventeen labs

The home page groups the labs under four headings.

### Programming

| Lab | What students do |
|---|---|
| **Pseudocode Studio** | Run pseudocode line by line and watch the trace table fill in. Examples go from basics to PROCEDURE, FUNCTION and BYREF, and to real-world problems such as a ticket queue, an Undo stack and searching contacts. |
| **My algorithm** | Write a problem, code your own algorithm in pseudocode, and test it with Normal, Boundary, Extreme and Abnormal test cases. |
| **AlgoLens** | Step through bubble, selection and insertion sort, and linear and binary search, one comparison at a time, with real-world data. |
| **BigO** | Compare how O(1), O(log n), O(n), O(n log n) and O(n²) grow, and measure the Big O of your own pseudocode. |
| **CallStack** | Play the Tower of Hanoi (drag the disks, every move is checked, 8 test-yourself challenges), then watch recursion solve it on the call stack. Step through recursive functions, cause a stack overflow on purpose, and write and run your own recursive functions from real-world story problems in My recursion. |
| **DataStruct** | Push, pop, enqueue and insert, and watch stacks, queues and linked lists (singly, doubly, circular) change. 18 real-world examples and 15 challenges. |
| **ADT Lab** | Insert, delete and search in a binary search tree, try in-order, pre-order and post-order traversal, watch a hash table handle collisions, and combine sets. |
| **FSMBuilder** | Build a state machine from its transition table and test which input strings it accepts. |

### Hardware and systems

| Lab | What students do |
|---|---|
| **LogicForge** | Learn the gates, build circuits by dragging parts, and solve circuit challenges with a Check button. |
| **K-Map Lab** | Fill a 2-, 3- or 4-input Karnaugh map, drag to group the 1s, and watch the expression and the circuit get smaller. |
| **CPUSim** | Run a short assembly program and watch fetch, decode and execute move data between the registers, buses and memory. The **Pipelining** screen shows instructions overlapping, stalls when an instruction needs an earlier result, and 1, 2 or 4 cores. |
| **OS Lab** | **Scheduling:** run first-come first-served, round robin, priority and multilevel queue scheduling on your own processes, and compare waiting times. **Deadlock:** cause a deadlock, see the four conditions, prevent it, and recover from it. |
| **Control Lab** | A sensor, a controller and an actuator in a feedback loop: home heating, greenhouse watering and car cruise control. Compare open loop, on/off and proportional control, and add a disturbance to see whether the system recovers. |

### Data

| Lab | What students do |
|---|---|
| **NormalForm** | Take a table from 0NF to 3NF step by step, then design your own tables and check them. |
| **SQL Lab** | **Queries:** type SQL and step through it in the order the database runs it (FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY), watching rows drop out, join up and form groups. Also INSERT, UPDATE, DELETE and CREATE VIEW. **Transactions:** move money between two accounts, cut the power, and see what ACID protects. |
| **ML Lab** | Fit a line of best fit, classify with k-nearest neighbours, find groups with k-means, and train a perceptron (including why one perceptron cannot learn XOR). |

### Networks

| Lab | What students do |
|---|---|
| **NetPath** | Send a packet hop by hop, break a cable to force a new route, watch the TTL fall, and work out subnets. The **Routing tables** screen compares static routing (fixed by hand) with dynamic routing (routers share updates until they agree). |

## How every lab works

Every lab follows the same four-part cycle, shown in the same colours everywhere:

1. **Learn**: a one-sentence key idea, with step-by-step Learn screens in some labs.
2. **Experiment** (purple): the things you change, such as inputs, speed, play and step.
3. **Observe** (red): what the computer shows, such as trace tables, variables, truth tables, the call stack and statistics.
4. **Reflect** (green): questions that check your thinking. It opens with one button, so the screen stays simple until you need it.

Reflect has up to three kinds of activity:

- **Challenge**: a task with a **Check** button that says whether you did it and why.
- **Think about it**: a prediction to make before you run the simulation.
- **Quick check**: short multiple-choice questions with instant feedback.

Other things the labs have in common:

- **Play, step and speed** controls (and step back in most labs), so a process can be paused at any moment.
- **A "How to use" button** in each lab with three short steps.
- **Links between labs.** For example, an expression from LogicForge opens straight in K-Map Lab, NormalForm links to SQL Lab, and a sort in AlgoLens opens as pseudocode in My algorithm.
- **Quick lab menu:** tap the lab's name in the bottom bar to jump to any other lab.
- **Direct links to a lab:** add its name after `#`, for example `https://computra.org/#sql`, `#os`, `#ctrl` or `#mine` (My algorithm).
- **Phones, tablets and computers:** every lab fits a phone screen, and works with touch, a mouse or a keyboard. Dark mode follows the device setting.

## Story problems: start with a story

Every lab has a yellow **Story** button in its key idea bar. It opens a short story problem that builds algorithmic thinking before students touch the controls:

- **The story** and its **rules** (for example, the three game rules of the Tower of Hanoi).
- **Your mission**: one clear goal to reach in the lab.
- **Think it through**: four prompts, each named after a thinking skill: *Start small*, *Break it down* (decomposition), *Spot the pattern* (pattern recognition), *Leave out details* (abstraction) and *Write the steps* (algorithm design).
- **Hints**, shown one at a time, so students only take the help they need.
- **Start the mission** opens the right screen of the lab.

## Tower of Hanoi and My recursion (CallStack)

- **Tower of Hanoi:** the temple story and its three game rules sit above the pegs. Students drag the top disk to another peg (or tap a peg, then tap where it goes). With **Check my steps** on, every move is marked ✓ (a best move) or + (allowed, but it adds extra moves), and the counter shows the fewest moves left from any position. **Show best move** draws an arrow for the next best move. **Test yourself** has 8 challenges, from a 2-disk warm-up to finishing from half-way, fixing a slow start and predicting the moves for 5 disks. **Watch recursion** then solves the puzzle move by move beside the code and the call stack, with the three-step recipe highlighted: move n − 1 disks out of the way, move the biggest disk, move the n − 1 disks back on top.
- **My recursion:** seven story problems (climbing stairs, the king's chessboard, check digits, palindromes, party handshakes, nesting dolls, and *My own story*). Students replace each ??? in a starter function, or write their own FUNCTION or PROCEDURE, press **Run** to watch every call on the stack, and press **Run all tests**. They can add their own tests. Clear messages explain common mistakes such as a missing ENDIF, a path with no RETURN or a missing base case (stack overflow).

## My algorithm: write and test your own

Open **My algorithm** from its tile on the home page, from **Go to My algorithm** in Pseudocode Studio's bottom bar, or from **Write it in pseudocode** in AlgoLens and DataStruct.

1. **Write the problem** in your own words: what goes in, and what should come out.
2. **Write the algorithm** in pseudocode, or start from any example program.
3. **Add test cases**: the INPUT values and the OUTPUT you expect, labelled Normal, Boundary, Extreme or Abnormal.
4. **Run all tests.** Each test passes or fails, and a failed test shows what was expected and what the program output. **Trace** steps through one test line by line.

The starter has one test that fails on purpose, so students practise finding and fixing a logic error. **Save to file** keeps the problem, code and tests in a text file on the student's own device, and **Open file** loads it again.

## Using it in class

- **Demonstrate:** put a lab on the board, press step, and ask the class to predict the next line, swap, hop or clock cycle before you reveal it.
- **Explore:** pairs work through Experiment and Observe, then open Reflect and answer Think about it together.
- **Create:** students write their own problem and algorithm in My algorithm, or their own SQL query, then swap with a partner and try to break each other's work.
- **Practise:** set a lab's challenges as a starter, plenary or homework.
- **Revise:** students reopen a lab before a test and work through the Quick check and the challenges.

There is nothing to install and no sign-in. Computra works on computers, tablets, phones and interactive boards. To use it without internet, download `index.html` and open it in a web browser.

## Privacy

- No accounts and no sign-in.
- No student data is collected or sent anywhere.
- The only thing saved is each student's own progress (labs opened and challenges solved), kept in their own browser on that device. Clearing the browser data removes it.
- My algorithm work and SQL queries are kept only while the page is open, unless the student saves My algorithm work to a file on their own device.

## Feedback and research

Computra is my MAET capstone project. I am improving it through short usability sessions with students and teachers, in three steps:

1. **Give an objective and watch.** The tester gets a task, such as "Make the packet reach its destination by a different route", and I watch them try without showing them how.
2. **Think aloud.** While they work, the tester says what they are thinking, feeling and noticing, and I take notes.
3. **Ask at the end, and only at the end.** The tester fills in a short anonymous form about their experience.

The home page has the two end-of-session forms (Student feedback and Teacher feedback), so anyone who tries Computra can also tell me about their experience. `Computra_Feedback_Forms.gs` builds both forms in Google Forms in one run, plus an optional observer form for the session notes (see the comments at the top of the file). If you use Computra with a class, I would be very glad to hear how it went.

## Roadmap

Planned next, depending on feedback:

- A short guided first task in the labs students find hardest.
- More ways for students to keep their work (My algorithm can already save to a file).
- More story problems in each lab, chosen with teachers.
- More labs, chosen from teacher feedback. Ideas so far: binary and hexadecimal, encryption, compilers and interpreters, and more machine learning (decision trees, genetic algorithms).

## Website files

- `index.html`: the whole web app in one file.
- `labs/…/index.html`: a short guide page for each lab, so search engines can find every lab by name.
- `images/`: screenshots for the lab guides and the picture shown when the site is shared.
- `sitemap.xml` and `robots.txt`: tell search engines which pages to index.
- `404.html`: the page shown for a broken link. `favicon.svg`: the tab icon. `CNAME`: the custom domain, computra.org.

## Contributing

Found a mistake, or something that does not match what you teach? Open an issue on this repository, or use the feedback buttons on the site.

## Copyright and licence

Copyright © 2026 Jyoshna Reddy.

- Code: [MIT License](LICENSE)
- Learning content (lab explanations, example programs, challenges and quick checks): [CC BY 4.0](LICENSE-CONTENT.md)

You are welcome to use, adapt and share Computra in your own teaching. Please credit it as: *Computra, by Jyoshna Reddy (https://computra.org/)*.
