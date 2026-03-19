export interface DayTask {
  time: string;
  title: string;
  description: string;
  resources?: string[];
  leetcodeProblems?: string[];
  patternNotes?: string;
}

export interface StudyDay {
  day: number;
  theme: string;
  focus: string;
  dayType: 'weekday' | 'weekend';
  tasks: DayTask[];
}

export const studyPlan: StudyDay[] = [
  // ===== WEEK 1: Learn the Patterns =====
  {
    day: 1,
    theme: 'Pattern: Hash Map Lookup + Frequency Count',
    focus: 'Learn to recognize: "Have I seen this before?" and "How many times?" — both scream hash map',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Understand the Hash Map Pattern',
        description: `There are really only 3 uses of hash maps in interviews:

1) LOOKUP — "have I seen this value?" (Two Sum)
2) FREQUENCY — "count occurrences" (Valid Anagram)
3) GROUPING — "bucket items by key" (Group Anagrams)

Learn these 3 sub-patterns and you cover 90% of hash map problems.
For each problem below, BEFORE coding, identify which sub-pattern applies.`,
        resources: [
          'NeetCode Arrays & Hashing playlist',
          'Sean Prashad LeetCode Patterns — Arrays section',
          'System Design Interview (Alex Xu) — Ch. 1: Scale From Zero To Millions (skim to build context for Week 2)',
        ],
        patternNotes: 'TRIGGER: Problem says "find pair/match", "count", "group by", or "duplicates"\n→ Hash Map',
      },
      {
        time: 'Evening after work (2h)',
        title: 'Solve 4 Hash Map Problems — Pattern First',
        description: `For EACH problem:
1) Read it and say out loud "This is a [lookup/frequency/grouping] problem because..."
2) Write the pattern template FIRST: create map → iterate → lookup/update → return
3) Then fill in the details

After solving, write one sentence:
"The signal was ___ and the pattern was ___."`,
        leetcodeProblems: [
          'Two Sum (LC 1) — LOOKUP pattern',
          'Valid Anagram (LC 242) — FREQUENCY pattern',
          'Group Anagrams (LC 49) — GROUPING pattern',
          'Top K Frequent Elements (LC 347) — FREQUENCY + HEAP pattern',
        ],
        patternNotes: 'After solving all 4, you should see: these are all the SAME pattern with minor variations.\nThat\'s the whole point.',
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Booking.com Company Research',
        description: `Research Booking.com's business model:
• 28M+ listings worldwide
• Commission-based revenue model
• How they differ from Airbnb (curated vs. marketplace)
• How they differ from Expedia (OTA vs. meta)`,
        resources: ['Booking Holdings annual report', 'Booking.com careers blog'],
      },
    ],
  },
  {
    day: 2,
    theme: 'Pattern: Sliding Window + Two Pointers',
    focus: 'Learn to recognize: "contiguous subarray/substring" = Sliding Window, "sorted input" = Two Pointers',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Understand Sliding Window & Two Pointers',
        description: `SLIDING WINDOW template:
• Left pointer + right pointer
• Expand right to include
• Shrink left when constraint breaks

SIGNAL: "longest/shortest substring", "subarray with sum/count constraint"

TWO POINTERS template:
• Start at both ends (or one slow / one fast)
• Move inward based on condition

SIGNAL: "sorted array" + "find pair"

Draw the template on paper — you'll reuse it for every problem.`,
        patternNotes: 'TRIGGER:\n• "subarray/substring" + constraint → Sliding Window\n• "Sorted" + find pair → Two Pointers',
      },
      {
        time: 'Evening after work (1.5h)',
        title: 'Solve 4 Problems — Apply the Templates',
        description: `Before each problem, say:
"This is sliding window / two pointers because ___."

Then write the template skeleton:
while right < len: expand... while constraint broken: shrink left...

Fill in specifics AFTER the template is written.
You're training pattern RECOGNITION, not memorizing solutions.`,
        leetcodeProblems: [
          'Best Time to Buy/Sell Stock (LC 121) — basic sliding window',
          'Longest Substring Without Repeating Characters (LC 3) — sliding window + hash set',
          'Subarray Sum Equals K (LC 560) — prefix sum + hash map (note: NOT sliding window! learn why)',
          'Minimum Window Substring (LC 76) — full sliding window + frequency map',
        ],
        patternNotes: 'LC 560 is intentionally here as a "trap" — it LOOKS like sliding window but isn\'t (negative numbers break the shrink logic).\nRecognizing when a pattern does NOT apply is just as important.',
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Cultural Fit — Booking.com Values',
        description: `Research Booking.com's core values:
• Experimentation culture (1000+ A/B tests at a time)
• Data-driven decisions
• Customer obsession
• Decentralized teams

Start forming your "Why Booking.com?" narrative.`,
        resources: ['Booking.com careers blog', 'VWO Blog: Booking.com CRO culture'],
      },
    ],
  },
  {
    day: 3,
    theme: 'Pattern: BFS (Shortest Path) + DFS (Explore All)',
    focus: 'Learn to recognize: "shortest/minimum steps" = BFS, "find all paths / can we reach?" = DFS',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Understand BFS vs. DFS',
        description: `BFS template:
• Queue + visited set
• Process level by level
• Use when: shortest path, minimum steps, closest

DFS template:
• Recursion (or stack) + visited set
• Go deep then backtrack
• Use when: "find all paths", "is there a path?", "connected components"

The templates are ALWAYS the same — only the "what's a neighbor?" part changes per problem.`,
        patternNotes: 'TRIGGERS:\n• "shortest/minimum/closest" → BFS\n• "All paths / exists path / connected" → DFS\n• Grid → neighbors are 4-directional\n• Graph → neighbors are adjacency list',
      },
      {
        time: 'Evening after work (2h)',
        title: 'Solve 4 Graph Problems — Same Template, Different Context',
        description: `Notice how ALL 4 problems use nearly identical code.

The only difference is:
• What constitutes a "neighbor"
• What the "visited" condition is

After solving, compare your solutions side-by-side — you'll see they're 80% the same.`,
        leetcodeProblems: [
          'Number of Islands (LC 200) — DFS on grid, count connected components',
          'Rotting Oranges (LC 994) — BFS on grid, minimum time',
          'Course Schedule (LC 207) — DFS cycle detection on graph',
          'Cheapest Flights Within K Stops (LC 787) — BFS with constraints',
        ],
        patternNotes: 'Booking.com asks these as:\n• "hotel proximity" → BFS on grid\n• "flight itinerary planner" → DFS with budget\nSame patterns, travel context.',
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Behavioral Prep — STAR Method',
        description: `Learn the STAR method:
• Situation — set the scene
• Task — what was your responsibility
• Action — what you specifically did
• Result — measurable outcome

Write down 3 stories:
1) One about teamwork
2) One about handling a tight deadline
3) One about receiving/giving feedback`,
      },
    ],
  },
  {
    day: 4,
    theme: 'Pattern: Binary Search + Sorting',
    focus: 'Learn to recognize: "sorted" or "search space with monotonic condition" = Binary Search',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Understand Binary Search Beyond "Find a Number"',
        description: `Binary search isn't just "find X in sorted array."

The REAL pattern is:
"There's a condition that flips from false to true (or vice versa) — find the boundary."

Template:
left, right, while left < right:
  mid = (left+right)//2
  if condition(mid): move right
  else: move left

This works for:
• Sorted arrays
• Search space problems
• "minimum that satisfies X"`,
        patternNotes: 'TRIGGER: "sorted input", "find minimum/maximum that satisfies", "search in rotated"\n→ Binary Search',
      },
      {
        time: 'Evening after work (1.5h)',
        title: 'Solve 4 Problems — Template Application',
        description: `For each problem, identify:
1) The search space — what are left and right?
2) The condition — what are you checking at mid?
3) Which half to eliminate

The template never changes.`,
        leetcodeProblems: [
          'Binary Search (LC 704) — classic, straightforward',
          'Search in Rotated Sorted Array (LC 33) — same template, extra condition check',
          'Find Minimum in Rotated Sorted Array (LC 153) — "find boundary" variant',
          'Maximum Subarray (LC 53) — Kadane\'s algorithm (greedy pattern, NOT binary search — learn the contrast)',
        ],
        patternNotes: 'LC 53 is here to show you: not every optimization problem is binary search.\nKadane\'s is a GREEDY pattern. Knowing when NOT to apply a pattern matters.',
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Pattern Journal — Review Days 1-3',
        description: `Open your practice log and for each problem you've solved, make sure you've noted:

1) The pattern name
2) The signal/trigger
3) The template skeleton

This journal IS your interview cheat sheet.
When you see a new problem, you'll scan this list of signals.`,
      },
    ],
  },
  {
    day: 5,
    theme: 'Pattern: Dynamic Programming + Stack',
    focus: 'Learn to recognize: "how many ways?" or "min/max cost with choices" = DP. "Matching/nesting" = Stack.',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Understand DP — It\'s Just "Remember Previous Answers"',
        description: `DP is NOT magic. It's:
1) Can I break this into smaller same-shaped subproblems?
2) Do subproblems overlap (same inputs recomputed)?

If yes → DP.

Template:
• Define dp[i] = "answer for subproblem of size i"
• Find the recurrence: dp[i] depends on dp[i-1], dp[i-2], etc.
• Fill bottom-up

SIGNAL: "count ways", "minimum cost", "can you reach?", "longest/shortest sequence"`,
        resources: ['NeetCode DP playlist'],
        patternNotes: 'TRIGGER:\n• "How many ways to ___?"\n• "Minimum/maximum cost to ___?"\n• "Is it possible to ___?" with choices at each step\n→ DP',
      },
      {
        time: 'Evening after work (2h)',
        title: 'Solve 4 Problems — DP + Stack Patterns',
        description: `For DP problems:
ALWAYS define what dp[i] means in plain English before coding.

For LRU Cache (stack/linked-list pattern):
"Maintain order while allowing O(1) access."

After each problem, log the pattern and signal.`,
        leetcodeProblems: [
          'Climbing Stairs (LC 70) — 1D DP, "how many ways"',
          'Maximal Square (LC 221) — 2D DP, confirmed Booking.com question',
          'Coin Change (LC 322) — "minimum cost" DP',
          'LRU Cache (LC 146) — Hash Map + Doubly Linked List (design pattern, confirmed Booking.com)',
        ],
        patternNotes: 'LRU Cache is a DESIGN pattern, not an algorithm pattern.\nIt combines hash map (O(1) lookup) + linked list (O(1) order manipulation).\nBooking.com asks this in live coding.',
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Behavioral Prep — Why Booking.com?',
        description: `Prepare your "Why Booking.com?" answer. Mention:
• A/B testing culture (thousands of experiments simultaneously)
• Data-driven decisions
• Global scale
• Travel industry impact

Be specific and genuine.`,
      },
    ],
  },
  {
    day: 6,
    theme: 'System Design Fundamentals',
    focus: 'Learn the system design "pattern" — it\'s a framework, just like coding patterns',
    dayType: 'weekend',
    tasks: [
      {
        time: 'Morning (2.5h)',
        title: 'System Design Building Blocks',
        description: `System design is also pattern-based!

The building blocks (load balancer, cache, DB, queue) are like your data structures.
The framework (requirements → design → deep-dive → trade-offs) is like your algorithm template.

Study the blocks, then always apply the same framework.`,
        resources: [
          'System Design Interview (Alex Xu) — Ch. 1: Scale From Zero To Millions of Users',
          'System Design Interview (Alex Xu) — Ch. 2: Back-of-the-Envelope Estimation',
          'System Design Interview (Alex Xu) — Ch. 3: A Framework For System Design Interviews',
          'System Design Interview (Alex Xu) — Ch. 4: Design A Rate Limiter (good warm-up design)',
          'System Design Handbook — Booking.com guide',
        ],
        patternNotes: 'System design "triggers":\n• Read-heavy → add cache + CDN\n• Write-heavy → message queue + async processing\n• Real-time → WebSockets\n• Search → Elasticsearch / inverted index',
      },
      {
        time: 'Afternoon (2h)',
        title: 'Practice: Design a URL Shortener',
        description: `Apply the framework:
1) Requirements (functional & non-functional)
2) High-level design
3) Component deep-dive
4) Trade-offs
5) Scale

CRITICAL: Always start with requirements — candidates have been rejected at Booking.com for skipping this.`,
        resources: ['System Design Interview (Alex Xu) — Ch. 8: Design A URL Shortener (follow along, then redo from scratch)'],
      },
      {
        time: 'Late Afternoon (30min)',
        title: 'Pattern Review — Re-solve From Triggers Only',
        description: `Pick LRU Cache and one graph problem.

This time: DON'T look at your old solution.
Only look at your pattern journal entry (the trigger + template).

Can you reconstruct the solution from just the pattern?
• If yes → the pattern is internalized
• If no → your pattern note needs to be more specific`,
      },
    ],
  },
  {
    day: 7,
    theme: 'Rest & Pattern Consolidation',
    focus: 'Build your personal "Pattern Trigger Sheet" — the ONE page you review before the interview',
    dayType: 'weekend',
    tasks: [
      {
        time: 'Morning (1.5h)',
        title: 'Build Your Pattern Trigger Sheet',
        description: `Write a single page with ALL patterns you've learned.

For each:
PATTERN NAME → TRIGGER SIGNAL → TEMPLATE SKELETON

Example:
"Sliding Window → subarray/substring + constraint → left=0, for right: expand, while bad: shrink left."

This sheet replaces memorizing 50 solutions with recognizing 12 patterns.
Re-solve your 2 weakest problems using only this sheet.`,
      },
      {
        time: 'Afternoon (1.5h)',
        title: 'Cultural Fit — Full Story Bank',
        description: `Write out STAR stories for all key themes:
1) Teamwork
2) Receiving feedback
3) Conflict resolution
4) Ownership / initiative
5) Working under pressure
6) A time you failed and learned

Practice each out loud in under 3 minutes.`,
        resources: ['VWO Blog: Booking.com CRO culture', 'Hustle Badger: Booking.com experimentation lessons'],
      },
      {
        time: 'Evening',
        title: 'Rest',
        description: 'Take the evening off.\nSleep well — memory consolidation happens during sleep.',
      },
    ],
  },

  // ===== WEEK 2: Apply Patterns to New Problems + Mock Interviews =====
  {
    day: 8,
    theme: 'Pattern Recognition on Unseen Problems',
    focus: 'The real test: can you identify the right pattern on problems you\'ve never seen?',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Booking.com-Style Problems — Pattern First',
        description: `Solve Booking.com-specific problems using your Pattern Trigger Sheet.

For each:
1) Read the problem
2) Check your trigger sheet — which pattern matches?
3) Write the template
4) Fill in the details

Examples:
• "Cities with 3+ Hotels" = GROUPING hash map
• "Top K Closest Hotels" = BFS + heap`,
        resources: [
          'LeetCode Discuss — search "Booking.com"',
          'GitHub: pratikn0708/leetcode-company-wise-questions (Booking.com PDF)',
        ],
        patternNotes: 'Booking.com wraps standard patterns in travel/hotel context.\nStrip away the story → find the pattern → apply the template.',
      },
      {
        time: 'Evening after work (2h)',
        title: 'Timed Pattern Recognition Drill',
        description: `For each problem:
• Spend the FIRST 3 minutes ONLY identifying the pattern — don't code yet
• Write down: "Pattern: ___, because ___."
• Then set a 15-minute timer to code it

If you picked the right pattern, coding is mechanical.
If you're stuck, the pattern choice was wrong — pause and reassess.`,
        leetcodeProblems: [
          'Valid Parentheses (LC 20) — Stack pattern',
          'Merge Intervals (LC 56) — Sort + Sweep pattern',
          'Word Search (LC 79) — DFS/backtracking pattern',
          'Backspace String Compare (LC 844) — Stack or Two Pointers',
        ],
        resources: ['Clean Code (Robert Martin) — Ch. 1-3: Clean Code, Meaningful Names, Functions (keep your interview code readable)'],
      },
      {
        time: 'Evening wind-down (20min)',
        title: 'Edge Case Drill',
        description: `For each problem today, write down all edge cases:
• Empty input
• Single element
• Duplicates
• Very large input

Being thorough on edge cases impresses interviewers.`,
      },
    ],
  },
  {
    day: 9,
    theme: 'System Design — Hotel Booking System',
    focus: 'Apply the system design framework to the most likely Booking.com question',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Design a Hotel Booking System',
        description: `Requirements:
• Search hotels by location / dates / price
• Book rooms
• Handle payments
• Modify / cancel bookings

Key challenges to address:
• Overbooking prevention (pessimistic vs. optimistic locking)
• Concurrent booking requests
• Search ranking

Draw component diagrams.`,
        resources: [
          'System Design Interview (Alex Xu) — Ch. 5: Design Consistent Hashing (key for distributed DB/cache)',
          'System Design Interview (Alex Xu) — Ch. 6: Design A Key-Value Store (underpins caching layer)',
          'System Design Interview (Alex Xu) — Ch. 12: Design A Chat System (study the notification/real-time patterns)',
          'System Design Handbook: Hotel Booking System',
          'Hello Interview: Hotel booking breakdown',
        ],
      },
      {
        time: 'Evening after work (1.5h)',
        title: 'Design a Hotel Search Service',
        description: `Focus on:
• Search API
• Ranking Service
• Availability DB
• Cache Layer
• Elasticsearch for full-text search

Discuss how to handle millions of listings with real-time availability updates.`,
        resources: ['System Design Interview (Alex Xu) — Ch. 13: Design A Search Autocomplete System (search patterns apply to hotel search)'],
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Behavioral Stories — Teamwork & Conflict',
        description: `Refine 2 STAR stories:
1) Helping a colleague outside your responsibilities
2) Handling a conflict or disagreement

Booking.com specifically asks these in the cultural fit round.`,
      },
    ],
  },
  {
    day: 10,
    theme: 'Pattern: Stack + Tree + Heap',
    focus: 'Complete your pattern toolkit with the remaining core patterns',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1.5h)',
        title: 'Stack, Tree, and Heap Patterns',
        description: `STACK:
• "matching/nesting" (parentheses)
• "next greater/smaller" (monotonic stack)

TREE:
• Almost always DFS (recursion)
• "process root, recurse left, recurse right"

HEAP:
• "top K anything"
• "stream + maintain sorted order"

Add these to your Pattern Trigger Sheet.`,
        leetcodeProblems: [
          'Min Stack (LC 155) — Stack design pattern',
          'Reverse Linked List (LC 206) — Pointer manipulation (iterative template)',
          'Remove Nth Node From End (LC 19) — Two pointer on linked list',
          'Daily Temperatures (LC 739) — Monotonic stack pattern',
        ],
        patternNotes: 'TRIGGERS:\n• "Next greater/smaller" → Monotonic stack\n• "Kth largest/smallest" → Heap\n• "Tree depth/path/sum" → DFS recursion',
      },
      {
        time: 'Evening after work (1.5h)',
        title: 'Tree & Heap Problems',
        description: `Trees are almost always DFS.

Template:
• Handle base case (null)
• Process current node
• Recurse left + right

Heaps: just use the built-in priority queue.
The pattern is "push everything, pop K times."`,
        leetcodeProblems: [
          'Maximum Depth of Binary Tree (LC 104) — DFS template',
          'Validate BST (LC 98) — DFS with range constraint',
          'Kth Largest Element (LC 215) — Heap pattern',
          'Binary Tree Level Order Traversal (LC 102) — BFS on tree (queue, level by level)',
        ],
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Language Fundamentals Review',
        description: `Review key language concepts:
• Closures
• Async/await
• Array methods (map / filter / reduce)
• Error handling patterns
• Big-O analysis

Be ready to explain time/space complexity of your solutions.`,
      },
    ],
  },
  {
    day: 11,
    theme: 'Mock Coding Interview — Pattern Recognition Under Pressure',
    focus: 'Can you identify and apply patterns when someone is watching and the clock is ticking?',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1h)',
        title: 'Mock Coding Interview #1',
        description: `Set a 40-minute timer. Pick 1 unseen medium problem.

The PROCESS matters more than the answer:
1) Read → identify pattern (say it out loud: "This looks like a sliding window because...")
2) Confirm with interviewer
3) Write template
4) Fill in details
5) Test + edge cases
6) State complexity

If you get stuck, it's usually because you picked the wrong pattern — pause and reassess.`,
        leetcodeProblems: ['Product of Array Except Self (LC 238)'],
        patternNotes: 'This problem has a non-obvious pattern: "prefix/suffix product."\nIf stuck, that\'s OK — add it to your pattern sheet as a new one.\nYour sheet grows with experience.',
      },
      {
        time: 'Evening after work (1.5h)',
        title: 'Mock Coding Interview #2 + System Design Quick Review',
        description: `40-minute mock with fresh problems.
Speak your pattern recognition out loud.

Then 30 minutes reviewing your hotel booking system design notes.`,
        leetcodeProblems: [
          '3Sum (LC 15) — Sort + Two Pointers pattern',
          'Longest Palindromic Substring (LC 5) — Expand from center pattern',
        ],
        resources: ['System Design Interview (Alex Xu) — Re-read Ch. 3: A Framework For System Design Interviews (internalize the 4-step process)'],
      },
      {
        time: 'Evening wind-down (30min)',
        title: 'Review Mock Performance',
        description: `For each mock, ask yourself:
1) Did you correctly identify the pattern within 3 minutes?
2) Did your template get you 80% of the way?
3) Where did you deviate from the template?
4) Any new signals to add?

Update your Pattern Trigger Sheet if you discovered a new signal.`,
      },
    ],
  },
  {
    day: 12,
    theme: 'System Design Mock + Cultural Fit Rehearsal',
    focus: 'Full run-through of system design and cultural fit rounds',
    dayType: 'weekday',
    tasks: [
      {
        time: 'Morning before work (1h)',
        title: 'Mock System Design (40 min)',
        description: `Timed 40-minute system design. Pick one you haven't practiced:
• "Design a notification system"
• "Design a review aggregation system"

Apply the framework from Ch. 3:
Requirements → Design → Components → Trade-offs → Scale`,
        resources: [
          'System Design Interview (Alex Xu) — Ch. 10: Design A Notification System (good Booking.com-relevant design)',
          'Clean Code (Robert Martin) — Ch. 4: Comments (know when to explain vs. let code speak — applies to system design annotations too)',
        ],
      },
      {
        time: 'Evening after work (1.5h)',
        title: 'Cultural Fit Full Rehearsal',
        description: `Practice out loud (record yourself or use a friend):
1) Tell me about yourself (2 min pitch)
2) Why Booking.com?
3) Teamwork story
4) Conflict resolution story
5) Time management under pressure
6) A time you showed initiative

Time each answer to 2-3 minutes.
Honesty > bluffing at Booking.com.`,
      },
      {
        time: 'Evening wind-down (45min)',
        title: 'A/B Testing Deep Dive',
        description: `Study A/B testing concepts:
• Control vs. variant groups
• Statistical significance
• Sample size
• Conversion rates

Prepare to discuss a hypothetical A/B test:
e.g., "How would you test a new hotel ranking algorithm?"

This is uniquely important at Booking.com and may come up in the cultural fit round.`,
      },
    ],
  },
  {
    day: 13,
    theme: 'Full Mock Interview Day',
    focus: 'Simulate all 3 interview rounds back-to-back like the real thing',
    dayType: 'weekend',
    tasks: [
      {
        time: 'Morning (1h)',
        title: 'Mock Coding Round (40 min + review)',
        description: `Full simulation. Pick 1 unseen medium problem.

Follow the complete flow:
1) Read → name the pattern out loud
2) Confirm approach
3) Write template
4) Fill in
5) Test
6) Complexity

Pretend someone is watching and judging your thought process.`,
        leetcodeProblems: ['Search in Rotated Sorted Array (LC 33) — Binary Search with rotation check'],
      },
      {
        time: 'Late Morning (1h)',
        title: 'Mock System Design Round (40 min + review)',
        description: `Full simulation:
"Design a real-time log processing pipeline for Booking.com."

Architecture:
Log agents → Kafka → Stream processing → Dashboard → Alerting

Start with requirements, draw the architecture, discuss trade-offs, then scale it.`,
        resources: ['System Design Interview (Alex Xu) — Ch. 11: Design A News Feed System (similar producer-consumer + fanout patterns)'],
      },
      {
        time: 'Afternoon (1h)',
        title: 'Mock Cultural Fit Round (45 min)',
        description: `Run through all cultural fit questions as if in the real interview:
• Why Booking.com?
• Proudest achievement
• Teamwork
• Feedback
• Conflict
• Deadline pressure

End by asking 2 questions to YOUR interviewer:
e.g., "How does your team approach experimentation?"
e.g., "What does a typical sprint look like?"`,
      },
      {
        time: 'Late Afternoon (30min)',
        title: 'Debrief All Three Rounds',
        description: `Review each mock:

Coding: Did pattern recognition work?
System Design: Did the framework flow naturally?
Cultural Fit: Were answers under 3 minutes and specific?

Where were you strongest? Where did you stumble?`,
      },
    ],
  },
  {
    day: 14,
    theme: 'Final Review & Confidence Building',
    focus: 'Light review, consolidation, and mental preparation — no cramming',
    dayType: 'weekend',
    tasks: [
      {
        time: 'Morning (1.5h)',
        title: 'Pattern Recognition Speed Run',
        description: `Go through 10 unseen problem TITLES (don't solve them).

For each, write:
"Pattern: ___, because ___."

Check if you were right by reading the tags/discussion.
This is the skill that matters most: fast, accurate pattern identification.

Then re-solve your 3 weakest problems using only your Pattern Trigger Sheet.`,
      },
      {
        time: 'Late Morning (1h)',
        title: 'System Design Cheat Sheet',
        description: `Write a one-page cheat sheet:
• The 4-step framework
• Key building blocks (cache, LB, DB, queue)
• System design "triggers" (read-heavy → cache, write-heavy → queue, search → Elasticsearch)
• Common numbers for estimation`,
        resources: [
          'System Design Interview (Alex Xu) — Ch. 2: Back-of-the-Envelope Estimation (review the numbers table)',
          'System Design Interview (Alex Xu) — Ch. 3: Framework (condense the 4-step approach)',
        ],
      },
      {
        time: 'Afternoon (1h)',
        title: 'Cultural Fit Answer Polish',
        description: `Read through all your STAR stories one final time.

Make sure each answer is:
• 2-3 minutes long
• Specific (use numbers and outcomes)
• Shows Booking.com values: data-driven, collaborative, customer-focused, honest

Review your "Why Booking.com?" answer.`,
      },
      {
        time: 'Evening',
        title: 'Rest & Prepare Logistics',
        description: `Stop studying. Prepare your setup:
• Stable internet
• Quiet room
• Water
• Pen & paper for system design diagrams

Get a full night of sleep.
You've done the work — trust your preparation.`,
      },
    ],
  },
];
