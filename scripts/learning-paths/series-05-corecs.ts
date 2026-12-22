import type { LearningPathSeed } from './types';

export const SERIES_05_CORECS: LearningPathSeed = {
  id: 'path-corecs-60',
  slug: 'core-cs-fundamentals',
  seriesNumber: 5,
  title: 'Core Computer Science Fundamentals',
  shortTitle: 'Core CS',
  category: 'Core CS',
  badge: '60-Day Deep Dive',
  description:
    'A rigorous 60-day textbook-grade progression through Operating Systems, DBMS, Computer Networks, Object-Oriented Programming, Software Engineering, and Computer Architecture.',
  overview:
    'Strong engineers understand what happens beneath high-level frameworks. Across 60 structured days, this series builds rock-solid mental models of how an operating system schedules processes and virtualizes memory, how databases guarantee ACID durability and accelerate queries with B+ trees, how packets traverse networks from Ethernet frames to TLS-encrypted HTTP, how OOP and SOLID keep codebases evolvable, how software teams ship reliable systems, and how binary hardware executes instructions through pipelines and caches. Every lesson pairs clear conceptual prose, worked traces or code snippets, common pitfalls, and verified Launchpad library links.',
  durationDays: 60,
  estimatedHours: 55,
  level: 'Beginner to Intermediate',
  language: 'Multi-language',
  isDayByDay: true,
  prerequisites: [
    'Basic programming fluency in any language (variables, loops, functions)',
    'Comfort with simple arithmetic, binary intuition, and basic SQL syntax helps',
    'Curiosity to trace how hardware, kernels, databases, and networks interact',
  ],
  learningObjectives: [
    'Trace OS scheduling, synchronization primitives, deadlock handling, paging, and virtual memory replacement policies accurately.',
    'Design normalized relational schemas (1NF–BCNF), reason about ACID isolation levels, and interpret B+ tree indexing and query plans.',
    'Map real network workflows across OSI/TCP-IP layers, calculate CIDR subnets, and explain TCP reliability, DNS, HTTP/HTTPS, and TLS.',
    'Apply the four OOP pillars, SOLID principles, and foundational design patterns to build maintainable, testable object models.',
    'Follow professional software engineering practices spanning SDLC, requirements, modular design, Git workflows, testing, and CI/CD.',
    'Convert between numeric representations, analyze CPU pipelines and hazards, and compute cache mapping and AMAT metrics.',
  ],
  expectedOutcomes: [
    'Answer university exams and technical CS fundamentals interviews with first-principles precision rather than memorized slogans.',
    'Debug real-world issues such as deadlocks, slow database queries, N+1 joins, TCP latency, TLS failures, and cache misses.',
    'Complete 6 structured module assessments and an OOP architecture mini-project inside Launchpad.',
  ],
  completionCriteria: [
    'Complete all 60 daily lessons and checkpoints across the 6 Core CS modules.',
    'Finish the worked calculations in CPU scheduling, paging/EAT, subnetting, CRC, pipelining, and cache AMAT.',
    'Score satisfactorily on the Launchpad Aptitude Bank CS drills for Operating Systems, Database Basics, and Computer Networks.',
  ],
  targetRoles: [
    'Software Development Engineer (SDE)',
    'Backend Engineer',
    'Systems & Platform Engineer',
    'Site Reliability Engineer (SRE)',
    'Full-Stack Developer',
  ],
  targetGoals: [
    'Campus placements & CS fundamentals rounds',
    'University core CS mastery',
    'Backend & systems debugging fluency',
    'Technical interview readiness',
  ],
  recommendedOrder: 5,
  featured: true,
  modules: [
    {
      id: 'mod-s05-os',
      orderIndex: 0,
      title: 'Operating Systems',
      dayRange: 'Days 1–12',
      summary:
        'Kernel architecture, process and thread lifecycles, IPC, CPU scheduling, synchronization, deadlocks, memory management, virtual memory, and file/disk systems.',
      estimatedMinutes: 660,
      assessmentNote:
        'Complete Day 12 OS Checkpoint covering scheduling Gantt charts, Banker’s safety check, paging EAT, and page replacement fault counts.',
      lessons: [
        {
          id: 'lp-s05-d01',
          orderIndex: 0,
          dayNumber: 1,
          title: 'OS Architecture, Kernel Modes & System Calls',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain how an operating system arbitrates hardware access through dual-mode execution, system calls, and kernel architectures.',
          explanation:
            'An operating system acts like an airport air-traffic controller for hardware: user programs never touch the CPU scheduler, physical RAM frames, or disk controller directly because one buggy program could crash the entire machine. To enforce isolation, modern CPUs provide at least two hardware privilege levels—user mode (unprivileged) and kernel mode (privileged)—controlled by a mode bit in a status register. Whenever a user process needs a privileged operation such as reading a file or spawning a child process, it invokes a system call, which executes a software trap instruction, flips the mode bit to kernel mode, runs the vetted kernel handler, and restores user mode on return. Kernel designs trade off speed against fault isolation: monolithic kernels run drivers and core subsystems inside one shared address space for low overhead, microkernels keep only IPC, scheduling, and basic memory management in kernel space, and hybrid kernels blend both styles.',
          keyConcepts: [
            'Dual-mode protection (user mode vs kernel mode) enforced by a hardware mode bit.',
            'System call boundary: library wrapper → trap/syscall instruction → kernel dispatch table → return.',
            'Categories of system calls: process control, file management, device management, information maintenance, and communication.',
            'Monolithic vs microkernel vs hybrid kernel trade-offs between call latency and crash isolation.',
          ],
          examples: [
            {
              title: 'Tracing a file read() across the user–kernel boundary',
              body: 'When a C program calls read(fd, buf, 1024), glibc places the syscall number and arguments into CPU registers and issues the syscall instruction. The CPU switches to kernel mode, validates the file descriptor and buffer pointer, requests data from the VFS/page cache or disk driver, copies bytes into user memory, and switches back to user mode.',
              code: `[User Space]   app() -> glibc read(fd, buf, 1024)
                            |  (load syscall #0 in rax, execute 'syscall')
==== CPU Mode Bit: 1 -> 0 ==v===============================================
[Kernel Space] trap handler -> sys_read() -> VFS -> Page Cache / Disk Driver
                            |  (copy_to_user, set return value in rax)
==== CPU Mode Bit: 0 -> 1 ==v===============================================
[User Space]   app() resumes with bytes_read or -1 (errno set)`,
              language: 'text',
              explanation:
                'Every trap incurs register save/restore and TLB/cache side effects, which is why buffered I/O batches many small writes into fewer system calls.',
            },
          ],
          practiceTask:
            'List 6 everyday actions you perform in a terminal (such as `ls`, `cat`, `mkdir`, `cp`, `ping`, and `exit`) and map each to the primary system call category it invokes.',
          commonMistakes: [
            'Assuming standard library functions like `printf()` are themselves system calls; `printf()` formats text in user space and only traps via `write()` when its buffer flushes.',
            'Believing microkernels are always slower because of hardware differences; the overhead actually comes from repeated IPC message passing and context switches between user-space servers.',
          ],
          quickRevision: [
            'What prevents an ordinary user process from executing privileged I/O instructions directly?',
            'Why does `write()` inside a tight 1-byte loop run dramatically slower than writing a 4 KB buffer?',
            'Contrast monolithic kernels and microkernels on performance and fault containment.',
          ],
          completionTask:
            'Draw the user-to-kernel transition diagram from memory and correctly classify 10 common POSIX operations as library-only vs syscall-backed.',
          refLessonId: 'les-cs-os',
          resources: [
            { type: 'lesson', label: 'Processes, Virtual Memory & Deadlocks', refId: 'les-cs-os' },
            { type: 'aptitude', label: 'Practice Operating Systems (81–90)', refId: 'Operating Systems (81–90)' },
          ],
        },
        {
          id: 'lp-s05-d02',
          orderIndex: 1,
          dayNumber: 2,
          title: 'Processes, PCB & State Transitions',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Distinguish a static program from a running process, detail the Process Control Block, and trace all five process state transitions.',
          explanation:
            'A program is an inert executable file sitting on disk, whereas a process is an active instance of that program loaded into memory with its own private virtual address space. Inside RAM, a process is divided into four classical segments: text (compiled machine instructions), data/BSS (global and static variables), heap (dynamically allocated memory growing upward), and stack (function call frames and local variables growing downward). The kernel tracks every process using a Process Control Block (PCB)—the process’s passport containing its PID, current state, program counter, saved CPU registers, scheduling priority, memory page tables, and open file descriptors. As processes compete for CPUs and I/O devices, they move through five states: New, Ready, Running, Waiting (Blocked), and Terminated, with context switches saving the outgoing PCB and loading the incoming PCB.',
          keyConcepts: [
            'Address-space layout: Text (read-only code), Data/BSS, Heap (dynamic), and Stack (call frames).',
            'Process Control Block (PCB) contents required to pause and resume execution transparently.',
            'Five-state lifecycle and the three schedulers (long-term, short-term, medium-term swapper).',
            'Context switch overhead: saving/restoring registers, updating PCB, and indirect cache/TLB cold misses.',
          ],
          examples: [
            {
              title: 'Five-state process transition diagram',
              body: 'Notice there is no direct edge from Waiting to Running. When a disk read finishes, the process must return to the Ready queue and wait for the short-term CPU scheduler to dispatch it.',
              code: `  [New] --(admitted)--> [Ready] <--(time quantum / preempt)-- [Running] --(exit)--> [Terminated]
                           ^                                      |
                           |-----(I/O or event complete)---- [Waiting] <--(I/O wait)--'`,
              language: 'text',
              explanation:
                'A single CPU core can hold at most one process in Running at any instant, while dozens sit in Ready and hundreds may sleep in Waiting.',
            },
          ],
          practiceTask:
            'Trace a web request handler process that parses JSON, queries PostgreSQL over a socket, writes a log line, and exits—recording its exact state transition at each step.',
          commonMistakes: [
            'Claiming a process moves directly from Waiting to Running once I/O completes; it actually re-enters Ready first.',
            'Confusing a zombie process (terminated, awaiting parent `wait()` to read exit status) with an orphan process (running child whose parent exited before it).',
          ],
          quickRevision: [
            'Which CPU register value inside the PCB tells the kernel where to resume a paused process?',
            'Why is a direct Running → Ready transition triggered in preemptive OS schedulers?',
            'Differentiate zombie and orphan processes in Unix-like systems.',
          ],
          completionTask:
            'Sketch the memory layout and PCB fields of a process, then annotate the difference between zombie and orphan states.',
          refLessonId: 'csf-os-coa-process-states',
          resources: [
            { type: 'lesson', label: 'Process States & State Transitions', refId: 'csf-os-coa-process-states' },
          ],
        },
        {
          id: 'lp-s05-d03',
          orderIndex: 2,
          dayNumber: 3,
          title: 'Threads vs Processes & Concurrency Costs',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Compare what threads share versus keep private, contrast kernel-level and user-level threads, and choose wisely between multi-process and multi-thread designs.',
          explanation:
            'Think of a process as a restaurant kitchen and threads as individual chefs working simultaneously inside it. All threads belonging to the same process share the code (text), global data, heap memory, open files, and signal handlers, which makes sharing data fast and spawning a thread far cheaper than forking an entire address space. However, each thread must maintain its own private stack, program counter, register set, and Thread Control Block (TCB) so independent function calls never overwrite one another. Operating systems map user-level threads to kernel-level threads using many-to-one, one-to-one (modern Linux NPTL and Windows), or many-to-many models. Choosing between processes and threads hinges on fault isolation versus communication cost: a crash or memory corruption inside one thread can bring down its entire process, whereas processes fail independently.',
          keyConcepts: [
            'Shared across threads: text, data/BSS, heap, open FDs, and PID. Private per thread: stack, PC, registers, thread ID, errno.',
            'Context switch speed: switching threads within the same process keeps the page table and TLB intact.',
            'Multithreading models: Many-to-One (one blocking call stalls all), One-to-One (true multicore parallelism), Many-to-Many.',
            'Amdahl’s Law bounds speedup when a fraction `s` of work remains strictly sequential.',
          ],
          examples: [
            {
              title: 'Amdahl’s Law speedup check',
              body: 'Suppose 80% of a batch image pipeline can run in parallel (p = 0.8) and 20% is sequential (s = 0.2). Compute the theoretical speedup with 4 cores and with infinite cores.',
              code: `Speedup(N) = 1 / (s + (1 - s) / N)
N = 4:   Speedup(4) = 1 / (0.2 + 0.8 / 4) = 1 / (0.2 + 0.2) = 2.5x
N = inf: Speedup(inf) = 1 / 0.2 = 5.0x maximum ceiling`,
              language: 'text',
              explanation:
                'Even with 1,000 cores, a 20% serial bottleneck caps total throughput at 5x—optimization must shrink the sequential section.',
            },
          ],
          practiceTask:
            'Design the concurrency model for (a) a browser rendering untrusted tabs and (b) an in-memory matrix multiplication server. Justify processes vs threads for each.',
          commonMistakes: [
            'Saying threads share their stack; if they did, two concurrent function calls would immediately corrupt each other’s return addresses and locals.',
            'Equating concurrency (interleaving progress on 1 core) with parallelism (simultaneous execution across multiple cores).',
          ],
          quickRevision: [
            'Which single hardware structure avoids flushing during a same-process thread switch?',
            'In a many-to-one threading model, what happens when one thread executes a blocking disk read?',
            'Calculate Amdahl’s speedup ceiling if 10% of a program is strictly sequential.',
          ],
          completionTask:
            'Build a comparison table contrasting processes and threads across 7 dimensions (memory, creation cost, switch cost, IPC, isolation, crash blast radius, example use).',
          refLessonId: 'csf-os-coa-process-vs-thread',
          resources: [
            { type: 'lesson', label: 'Process Vs Thread', refId: 'csf-os-coa-process-vs-thread' },
          ],
        },
        {
          id: 'lp-s05-d04',
          orderIndex: 3,
          dayNumber: 4,
          title: 'Inter-Process Communication (IPC)',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Select appropriate IPC mechanisms—pipes, FIFOs, shared memory, message queues, and sockets—based on latency, coupling, and boundary constraints.',
          explanation:
            'Because processes live in isolated virtual address spaces, one process cannot simply dereference a pointer into another process’s memory. Operating systems therefore offer two foundational IPC families: shared memory and message passing. In shared memory, the kernel maps the same physical page frames into both processes’ page tables once; after setup, reads and writes proceed at full RAM speed with zero kernel traps, though the processes must coordinate access with semaphores or mutexes to avoid race conditions. In message passing—covering anonymous pipes, named pipes (FIFOs), POSIX message queues, and Unix/TCP sockets—the kernel copies structured bytes or streams from sender to receiver, providing built-in synchronization and cleaner safety across process or network boundaries. Selecting IPC is a classic trade-off between setup simplicity, zero-copy throughput, and whether peers live on the same machine.',
          keyConcepts: [
            'Shared memory: fastest IPC after mapping; zero copy per message, requires explicit synchronization.',
            'Anonymous pipes: unidirectional byte stream restricted to related processes (e.g., parent/child shells).',
            'Named pipes (FIFOs): filesystem-addressed unidirectional stream usable by unrelated local processes.',
            'Message queues & sockets: structured discrete messages vs bidirectional streams across local or networked hosts.',
          ],
          examples: [
            {
              title: 'How a shell pipeline connects two processes',
              body: 'When you run `cat access.log | grep ERROR`, the shell creates an anonymous pipe returning a read FD and a write FD, forks two children, redirects stdout (FD 1) of `cat` to the write end, and redirects stdin (FD 0) of `grep` to the read end.',
              code: `cat (FD 1) ---> [ Kernel Pipe Buffer (typically 64 KB) ] ---> (FD 0) grep
                   (blocks if buffer full)   (blocks if empty)`,
              language: 'text',
              explanation:
                'Backpressure happens automatically: if `grep` falls behind and the 64 KB pipe fills, the kernel puts `cat` into Waiting until space opens.',
            },
          ],
          practiceTask:
            'Pick the best IPC mechanism for: (1) shell command chaining, (2) two video-processing workers passing 4K frames at 60 fps on one host, and (3) a microservice calling an auth service on another host.',
          commonMistakes: [
            'Forgetting that shared memory removes kernel copying but does NOT provide synchronization—two writers will still race without a lock or atomic ring buffer.',
            'Assuming anonymous pipes can transmit bidirectional traffic over a single pipe descriptor; bidirectional talk requires two pipes or a socketpair.',
          ],
          quickRevision: [
            'Why does shared memory require only two system calls to establish large-volume exchanges?',
            'How do anonymous pipes differ from named pipes (FIFOs) in who can open them?',
            'Which IPC primitive works seamlessly across separate physical machines?',
          ],
          completionTask:
            'Write a 4-row decision matrix comparing Pipe, FIFO, Shared Memory, and Socket across speed, directionality, sync responsibility, and network reach.',
          refLessonId: 'csf-os-coa-inter-process-communication',
          resources: [
            { type: 'lesson', label: 'Inter-Process Communication (IPC)', refId: 'csf-os-coa-inter-process-communication' },
          ],
        },
        {
          id: 'lp-s05-d05',
          orderIndex: 4,
          dayNumber: 5,
          title: 'CPU Scheduling Algorithms & Metrics',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Compute turnaround time, waiting time, and response time for FCFS, SJF, SRTF, Priority, and Round Robin using exact Gantt charts.',
          explanation:
            'Whenever multiple processes sit in the Ready queue, the short-term CPU scheduler decides which process runs next and for how long. Schedulers balance conflicting goals: maximizing CPU utilization and throughput while minimizing turnaround time (completion minus arrival), waiting time (turnaround minus burst), and response time (first dispatch minus arrival). Non-preemptive policies like FCFS and SJF let a chosen process hold the CPU until it finishes or blocks; FCFS suffers from the convoy effect when a long CPU-bound job blocks short interactive jobs, whereas SJF provably minimizes average waiting time for known burst lengths. Preemptive variants—SRTF, Preemptive Priority, and Round Robin with time quantum `q`—improve responsiveness at the cost of extra context switches and potential starvation (mitigated by aging). Real kernels like Linux’s CFS/EEVDF combine priorities with fairness accounting.',
          keyConcepts: [
            'Core formulas: TAT = CT − AT, WT = TAT − BT, RT = FirstStart − AT.',
            'FCFS convoy effect vs SJF/SRTF optimal average waiting time (requires burst estimation via exponential averaging).',
            'Round Robin quantum trade-off: tiny `q` inflates context-switch overhead; huge `q` degrades to FCFS.',
            'Starvation in SJF/Priority scheduling and prevention via aging (gradually raising priority of waiting jobs).',
          ],
          examples: [
            {
              title: 'Verified Gantt chart: FCFS vs SJF (non-preemptive) vs Round Robin (q = 2)',
              body: 'Processes all arrive at AT = 0 in order P1(BT=5), P2(BT=3), P3(BT=2). Let us compute exact completion (CT), turnaround (TAT = CT − AT), and waiting (WT = TAT − BT) times.',
              code: `1) FCFS: |  P1 (0-5)  | P2 (5-8) | P3 (8-10) |
   WT: P1=0, P2=5, P3=8 -> Avg WT = 13/3 = 4.33 | Avg TAT = (5+8+10)/3 = 7.67

2) SJF (order P3, P2, P1): | P3 (0-2) | P2 (2-5) |  P1 (5-10)  |
   WT: P3=0, P2=2, P1=5 -> Avg WT = 7/3 = 2.33  | Avg TAT = (2+5+10)/3 = 5.67

3) RR (q=2): | P1(0-2) | P2(2-4) | P3(4-6) | P1(6-8) | P2(8-9) | P1(9-10) |
   CT: P1=10, P2=9, P3=6
   TAT: P1=10, P2=9, P3=6 -> Avg TAT = 25/3 = 8.33
   WT: P1=10-5=5, P2=9-3=6, P3=6-2=4 -> Avg WT = 15/3 = 5.00`,
              language: 'text',
              explanation:
                'SJF cuts average waiting time almost in half compared to FCFS (2.33 vs 4.33). Round Robin yields higher average WT (5.00), yet every process starts within 4 ms (RT: P1=0, P2=2, P3=4).',
            },
          ],
          practiceTask:
            'Re-solve the scheduling table with staggered arrivals: P1(AT=0, BT=6), P2(AT=1, BT=3), P3(AT=2, BT=1). Compute Avg WT and Avg TAT for FCFS, SRTF, and RR (q=2).',
          commonMistakes: [
            'Computing Waiting Time as `FirstStart − AT` under preemptive scheduling; that formula gives Response Time, whereas Waiting Time must be `CT − AT − BT`.',
            'Ignoring idle CPU intervals in the Gantt chart when no process has arrived yet.',
          ],
          quickRevision: [
            'State the two exact formulas linking CT, AT, BT, TAT, and WT.',
            'Why is Round Robin favored for interactive desktops despite higher average waiting time than SJF?',
            'How does aging eliminate indefinite blocking in Priority scheduling?',
          ],
          completionTask:
            'Verify your staggered-arrival Gantt charts by checking that `sum(BT) + idle = final CT` and `TAT − BT >= 0` for every process.',
          refLessonId: 'csf-os-coa-cpu-scheduling',
          resources: [
            { type: 'lesson', label: 'CPU Scheduling Algorithms', refId: 'csf-os-coa-cpu-scheduling' },
          ],
        },
        {
          id: 'lp-s05-d06',
          orderIndex: 5,
          dayNumber: 6,
          title: 'Critical Section Problem & Race Conditions',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Diagnose race conditions at the instruction level and verify synchronization algorithms against Mutual Exclusion, Progress, and Bounded Waiting.',
          explanation:
            'A statement like `count++` looks atomic in C or Java, yet the CPU executes it as three separate machine instructions: load `count` into a register, increment the register, and store it back to memory. If the scheduler preempts Thread A right after its load, Thread B can read the stale value, increment it, and write it back—only for Thread A to overwrite Thread B’s update when it resumes. That timing-dependent corruption is a race condition, and the code block touching shared mutable state is a critical section. Any mathematically sound solution to the critical section problem must satisfy three properties: Mutual Exclusion (at most one thread inside at once), Progress (if no thread is inside and some want in, only those competing decide who enters, without stalling indefinitely), and Bounded Waiting (a finite limit on how many times others can enter ahead of a waiting thread).',
          keyConcepts: [
            'Non-atomic read–modify–write sequences cause lost updates even on a single core with preemption.',
            'Three correctness criteria: Mutual Exclusion, Progress, and Bounded Waiting.',
            'Peterson’s algorithm uses `flag[2]` and `turn` for 2 threads (requires memory fences on modern out-of-order CPUs).',
            'Hardware atomic primitives (`test_and_set`, `compare_and_swap` / CAS) underpin OS locks and lock-free structures.',
          ],
          examples: [
            {
              title: 'Interleaving that turns two increments into +1',
              body: 'Initial `count = 10`. Both threads execute `count++`, expecting 12, yet an unlucky context switch loses one increment.',
              code: `Step 1 [T1]: REG1 = load(count)   // REG1 = 10
Step 2 [T1]: REG1 = REG1 + 1      // REG1 = 11   <-- preempted!
Step 3 [T2]: REG2 = load(count)   // REG2 = 10
Step 4 [T2]: REG2 = REG2 + 1      // REG2 = 11
Step 5 [T2]: store(count, REG2)   // count = 11
Step 6 [T1]: store(count, REG1)   // count = 11   (T2's increment is lost!)`,
              language: 'text',
              explanation:
                'Wrapping the read–modify–write in a mutex or using an atomic fetch-and-add hardware instruction serializes Steps 1–6 cleanly.',
            },
          ],
          practiceTask:
            'Trace Peterson’s solution when Thread 0 and Thread 1 both set `flag[i] = true` simultaneously, confirming why the last writer to `turn` yields entry first.',
          commonMistakes: [
            'Assuming `volatile` in Java or C guarantees atomic `count++`; it enforces visibility/no caching (and ordering in Java), NOT atomicity of compound updates.',
            'Disabling interrupts as a general user-space synchronization fix; it only works briefly inside single-core kernels and fails across multicore CPUs.',
          ],
          quickRevision: [
            'Name the three mandatory requirements for a valid critical-section solution.',
            'Explain the difference between Mutual Exclusion failure and Starvation (Bounded Waiting failure).',
            'Why does Peterson’s algorithm need memory barriers on modern multicore hardware?',
          ],
          completionTask:
            'Write out Peterson’s 6-line entry/exit protocol and annotate which line guarantees Mutual Exclusion and which prevents deadlock.',
          refLessonId: 'csf-os-coa-critical-section',
          resources: [
            { type: 'lesson', label: 'Critical Section Problem', refId: 'csf-os-coa-critical-section' },
          ],
        },
        {
          id: 'lp-s05-d07',
          orderIndex: 6,
          dayNumber: 7,
          title: 'Mutexes, Semaphores & Classic Sync Problems',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Distinguish mutex ownership from counting semaphores and trace deadlock-free solutions to Producer–Consumer, Readers–Writers, and Dining Philosophers.',
          explanation:
            'Spinlocks burn CPU cycles waiting in a tight loop, which pays off only for tiny nanosecond waits inside multicore kernels. For general application work, operating systems provide sleeping locks: mutexes and semaphores. A mutex enforces strict binary ownership—only the thread that locked it may unlock it—making it ideal for guarding shared data structures. A semaphore maintains an integer counter manipulated by atomic `wait()` (P, decrement and block if `< 0`) and `signal()` (V, increment and wake a waiter); because any thread can signal it, semaphores excel at signaling events and bounding finite resource pools (like 10 DB connections). Together they solve classical problems: Producer–Consumer coordinates a bounded ring buffer with `empty`, `full`, and `mutex`; Readers–Writers balances concurrent reads against exclusive writes; Dining Philosophers highlights circular-wait deadlock and how asymmetry breaks it.',
          keyConcepts: [
            'Mutex (ownership, mutual exclusion) vs Counting Semaphore (no owner, signaling & pool capacity tracking).',
            'Producer–Consumer ordering rule: always acquire `empty`/`full` BEFORE acquiring `mutex` to avoid deadlock.',
            'Readers–Writers: writer starvation risk in reader-preference solutions vs fair turnstile designs.',
            'Dining Philosophers breaks circular wait by picking up the lower-numbered fork first or capping seated diners to `N - 1`.',
          ],
          examples: [
            {
              title: 'Deadlock-free Producer–Consumer semaphore ordering',
              body: 'With buffer size `N`, initialize `empty = N`, `full = 0`, and `mutex = 1`. Notice how the counting semaphore wraps the mutex lock.',
              code: `// Producer                       // Consumer
wait(empty); // slot available    wait(full);  // item available
wait(mutex); // enter buffer      wait(mutex); // enter buffer
  buffer[in] = item;                item = buffer[out];
  in = (in + 1) % N;                out = (out + 1) % N;
signal(mutex);                    signal(mutex);
signal(full);                     signal(empty);`,
              language: 'c',
              explanation:
                'If you swap `wait(mutex)` and `wait(empty)`, a producer holding `mutex` when the buffer is full sleeps forever, blocking consumers from entering to free a slot.',
            },
          ],
          practiceTask:
            'Trace what happens step-by-step if `mutex` is accidentally acquired before `full` when a consumer runs on an empty buffer while a producer waits to insert.',
          commonMistakes: [
            'Using a binary semaphore interchangeably with a mutex even when priority inheritance and ownership checks are required.',
            'Placing `wait(mutex)` outside `wait(empty)` or `wait(full)`, instantly creating a hold-and-wait deadlock.',
          ],
          quickRevision: [
            'Can Thread B safely unlock a mutex locked by Thread A? What about signaling a semaphore?',
            'What are the initial values of `empty`, `full`, and `mutex` for a 16-slot bounded buffer?',
            'State two simple ways to prevent deadlock in the Dining Philosophers problem.',
          ],
          completionTask:
            'Explain the reader-preference Readers–Writers pattern and identify which line introduces potential writer starvation.',
          refLessonId: 'csf-os-coa-semaphores-mutex',
          resources: [
            { type: 'lesson', label: 'Semaphores & Mutex', refId: 'csf-os-coa-semaphores-mutex' },
            { type: 'lesson', label: 'Classic Synchronization Problems', refId: 'csf-os-coa-classic-sync-problems' },
          ],
        },
        {
          id: 'lp-s05-d08',
          orderIndex: 7,
          dayNumber: 8,
          title: 'Deadlocks: Conditions, Prevention & Banker’s Algorithm',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Identify all four Coffman conditions and run Banker’s safety algorithm to decide whether a resource allocation state is safe.',
          explanation:
            'A deadlock occurs when a set of processes is permanently stalled because every process holds a resource needed by another process in the same cycle. Deadlock can arise if and only if all four Coffman conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Engineers handle deadlocks with four strategies: prevention (break one condition structurally, e.g., globally ordering locks to eliminate circular wait), avoidance (inspect future maximum needs via Banker’s Algorithm before granting a request), detection and recovery (periodically search the wait-for graph for cycles and abort or roll back a victim), or the ostrich approach (ignore ultra-rare deadlocks where detection overhead exceeds cost). Remember that an unsafe state in Banker’s Algorithm does not guarantee deadlock—it means the OS can no longer promise a deadlock-free finish if every process claims its declared maximum.',
          keyConcepts: [
            'Coffman’s 4 necessary conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
            'Lock-ordering hierarchy (`lock(min(id)); lock(max(id))`) is the most practical real-world prevention technique.',
            'Banker’s matrices: `Need = Max − Allocation`, checking `Need[i] <= Available` iteratively to build a safe sequence.',
            'Resource Allocation Graph (RAG): cycle is necessary & sufficient for deadlock with single-instance resources, but only necessary with multi-instance resources.',
          ],
          examples: [
            {
              title: 'Verified Banker’s Algorithm safety check (1 resource type, Total = 10)',
              body: 'Given Allocation and Max for P0, P1, P2, compute Available and verify if a safe sequence exists.',
              code: `Process | Allocation | Max | Need (Max - Alloc)
--------+------------+-----+-------------------
  P0    |     2      |  5  |   3
  P1    |     3      |  9  |   6
  P2    |     2      |  4  |   2
Total Allocated = 2 + 3 + 2 = 7  =>  Available = 10 - 7 = 3

Step 1: Check Need <= Available(3): P2 (2 <= 3) runs!
        Work = 3 + Alloc(P2) = 3 + 2 = 5
Step 2: Check Need <= Work(5):      P0 (3 <= 5) runs!
        Work = 5 + Alloc(P0) = 5 + 2 = 7
Step 3: Check Need <= Work(7):      P1 (6 <= 7) runs!
        Work = 7 + Alloc(P1) = 7 + 3 = 10
Safe Sequence: <P2, P0, P1> => System is in a SAFE state.`,
              language: 'text',
              explanation:
                'Checking `Total = 10` at the end confirms no arithmetic slip occurred while releasing allocations back into `Work`.',
            },
          ],
          practiceTask:
            'In the example above, suppose P1 requests 1 extra unit immediately (Allocation becomes 4, Available drops to 2). Run the safety check again to decide whether to grant or deny it.',
          commonMistakes: [
            'Claiming every unsafe state is already deadlocked; unsafe merely removes the OS guarantee of finishing without deadlock.',
            'Assuming a cycle in a multi-instance Resource Allocation Graph always proves deadlock; another process outside the cycle might release a spare instance.',
          ],
          quickRevision: [
            'Which Coffman condition do lock-ordering rules break?',
            'What happens to `Available` if P1’s request of 1 unit is tested in the example above?',
            'When is a cycle in a RAG both necessary and sufficient for deadlock?',
          ],
          completionTask:
            'Solve the modified Banker’s request (`P1` asks for 1 unit) and prove whether any safe sequence remains.',
          refLessonId: 'csf-os-coa-deadlock-management',
          resources: [
            { type: 'lesson', label: 'Deadlock Management', refId: 'csf-os-coa-deadlock-management' },
          ],
        },
        {
          id: 'lp-s05-d09',
          orderIndex: 8,
          dayNumber: 9,
          title: 'Contiguous Memory Allocation & Fragmentation',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Apply First Fit, Best Fit, and Worst Fit allocation strategies and differentiate internal from external fragmentation.',
          explanation:
            'Before paging enabled scattered memory mapping, operating systems placed each process into one contiguous physical slice of RAM. Fixed partitioning divides RAM into rigid slots at boot, producing internal fragmentation whenever a small process leaves unused wasted space inside its oversized slot. Dynamic (variable) partitioning carves out exact-sized blocks as processes arrive, eliminating internal waste—yet as processes exit and leave gaps of irregular sizes, external fragmentation emerges: total free memory is plenty for a new process, but no single contiguous hole is big enough. Allocators choose among free holes using First Fit (fastest, takes first hole big enough), Best Fit (scans for tightest fit, leaving tiny unusable slivers), or Worst Fit (picks the largest hole to leave larger remainders). Compaction resolves external fragmentation by sliding processes together, though rewriting live addresses is expensive.',
          keyConcepts: [
            'Internal fragmentation: wasted bytes inside an allocated block (fixed partitions, paging last frame).',
            'External fragmentation: enough total free bytes exist, but scattered across non-contiguous holes.',
            'First Fit vs Best Fit vs Worst Fit speed and leftover-hole distribution.',
            'Compaction requires dynamic relocation registers (`base` + `limit`) and heavy memory copying.',
          ],
          examples: [
            {
              title: 'Allocating requests [212, 417, 112, 426] KB into holes [100, 500, 200, 300, 600] KB',
              body: 'Compare how First Fit and Best Fit behave on identical memory holes.',
              code: `First Fit:
- 212 KB -> 500 hole (288 left)
- 417 KB -> 600 hole (183 left)
- 112 KB -> 288 left (176 left)
- 426 KB -> FAILS! (largest hole is 300 KB; total free = 100+176+200+300+183 = 959 KB)

Best Fit:
- 212 KB -> 300 hole (88 left)
- 417 KB -> 500 hole (83 left)
- 112 KB -> 200 hole (88 left)
- 426 KB -> 600 hole (174 left)  => ALL 4 requests succeed!`,
              language: 'text',
              explanation:
                'Here Best Fit satisfies every request, though in general workloads Best Fit does not always outperform First Fit because its tiny leftover slivers accumulate over time.',
            },
          ],
          practiceTask:
            'Run Worst Fit on the same hole sizes `[100, 500, 200, 300, 600]` KB for requests `[212, 417, 112, 426]` KB and verify which request fails.',
          commonMistakes: [
            'Mixing up internal and external fragmentation; a half-empty final OS page is internal fragmentation, not external.',
            'Forgetting that First Fit stops at the first valid hole even if a tighter hole sits later in the list.',
          ],
          quickRevision: [
            'Which type of fragmentation does dynamic compaction eliminate?',
            'Why is Best Fit slower than First Fit when scanning an unsorted free list?',
            'Name the hardware register pair that prevents a process from accessing outside its contiguous partition.',
          ],
          completionTask:
            'Complete the Worst Fit trace and verify total remaining free memory equals `sum(holes) − sum(allocated)`.',
          refLessonId: 'csf-os-coa-memory-allocation',
          resources: [
            { type: 'lesson', label: 'Memory Allocation Techniques', refId: 'csf-os-coa-memory-allocation' },
            { type: 'lesson', label: 'Fragmentation', refId: 'csf-os-coa-fragmentation' },
          ],
        },
        {
          id: 'lp-s05-d10',
          orderIndex: 9,
          dayNumber: 10,
          title: 'Paging, Segmentation & TLB Address Translation',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Split virtual addresses into page number and offset, compare paging with segmentation, and calculate Effective Access Time (EAT) with a TLB.',
          explanation:
            'Paging solves external fragmentation by chopping logical memory into fixed-size pages and physical RAM into identical-sized frames (commonly 4 KB), allowing a process’s pages to scatter freely across RAM. The Memory Management Unit (MMU) splits every virtual address into `(page number p, offset d)`, looks up the frame number `f` in the process’s page table, and forms the physical address `(f, d)`. Because storing page tables in RAM would double every memory access, CPUs cache recent `p → f` translations inside a fast associative hardware cache called the Translation Lookaside Buffer (TLB). Segmentation takes the logical programmer’s view instead—splitting code, stack, and heap into variable-sized logical segments checked against a `(base, limit)` table. Modern x86-64 systems use multi-level paging (4- or 5-level) so sparse 48-bit address spaces do not waste gigabytes on empty page-table entries.',
          keyConcepts: [
            'Address bit split: if page size = `2^k` bytes, the lowest `k` bits are the offset; upper bits index the page table.',
            'TLB hit takes `t_TLB + t_MEM`; TLB miss (single-level table) takes `t_TLB + 2 * t_MEM`.',
            'Internal fragmentation in paging averages half a page (`page_size / 2`) per process.',
            'Multi-level page tables allocate inner tables lazily, avoiding contiguous multi-megabyte tables per process.',
          ],
          examples: [
            {
              title: 'Verified Effective Access Time (EAT) & bit split',
              body: 'A system has 32-bit virtual addresses, 4 KB pages, TLB lookup = 20 ns, RAM access = 100 ns, and TLB hit ratio = 90%.',
              code: `Page size = 4 KB = 2^12 bytes  => Offset = 12 bits, Page # = 32 - 12 = 20 bits

TLB Hit  (0.90): 20 ns (TLB) + 100 ns (data in RAM) = 120 ns
TLB Miss (0.10): 20 ns (TLB) + 100 ns (page table) + 100 ns (data) = 220 ns

EAT = 0.90 * 120 + 0.10 * 220 = 108 + 22 = 130 ns`,
              language: 'text',
              explanation:
                'With zero TLB, every access would cost 200 ns. A 90% hit rate trims average latency to 130 ns—only 30% slower than raw physical RAM.',
            },
          ],
          practiceTask:
            'Recompute EAT for a 2-level page table where a TLB miss reads two page-table levels plus data (3 RAM accesses), using TLB = 10 ns, RAM = 80 ns, and hit ratio = 95%.',
          commonMistakes: [
            'Forgetting to add the final data RAM access on both TLB hit and miss cases when computing EAT.',
            'Confusing the page number size (number of entries) with the byte size of each page table entry.',
          ],
          quickRevision: [
            'How many offset bits are required for a 16 KB page size?',
            'Why does paging completely remove external fragmentation while keeping minor internal fragmentation?',
            'What triggers a page-table walk vs a protection fault in the MMU?',
          ],
          completionTask:
            'Verify your 2-level EAT result and calculate the memory size of a flat single-level 32-bit page table with 4 KB pages and 4-byte PTEs (4 MB per process).',
          refLessonId: 'csf-os-coa-paging',
          resources: [
            { type: 'lesson', label: 'Paging', refId: 'csf-os-coa-paging' },
            { type: 'lesson', label: 'Segmentation', refId: 'csf-os-coa-segmentation' },
          ],
        },
        {
          id: 'lp-s05-d11',
          orderIndex: 10,
          dayNumber: 11,
          title: 'Virtual Memory, Page Replacement & Thrashing',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Trace FIFO, LRU, and Optimal page replacement algorithms, recognize Belady’s Anomaly, and explain how working sets prevent thrashing.',
          explanation:
            'Virtual memory lets processes run even when their total address space exceeds physical RAM by keeping only active pages in memory and leaving the rest on backing swap storage. Accessing a page marked invalid in the page table triggers a page fault trap: the OS locates the page on disk, selects a victim frame if RAM is full, writes back dirty victims, loads the new page, updates the page table, and restarts the faulting instruction. When choosing a victim, Optimal (Belady’s algorithm) evicts the page needed farthest in the future—impossible in real time, but the gold-standard benchmark. FIFO evicts the oldest loaded page and can suffer Belady’s Anomaly (more frames yielding more faults), whereas LRU tracks recency of use (approximated in hardware by Clock/Second-Chance bits) and satisfies the stack property so extra frames never hurt. If too many processes run without holding their active working sets in RAM, the OS spends more time swapping than executing—a collapse called thrashing.',
          keyConcepts: [
            'Demand paging fault sequence: trap → validate legal address → load from disk → update PTE → restart instruction.',
            'FIFO (simple, vulnerable to Belady’s Anomaly) vs LRU (stack property, approximates locality) vs Optimal (theoretical lower bound).',
            'Clock (Second-Chance) algorithm uses a single reference bit per frame to approximate LRU cheaply.',
            'Thrashing diagnosis: CPU utilization plunges while disk swap I/O spikes; fixed via Working-Set or Page-Fault Frequency control.',
          ],
          examples: [
            {
              title: 'Verified fault comparison on reference string `7 0 1 2 0 3 0 4` with 3 frames',
              body: 'Count exact page faults (F) vs hits (H) for FIFO, LRU, and Optimal.',
              code: `Ref: 7  0  1  2  0  3  0  4

FIFO:
 7[F] -> [7]       0[F] -> [7,0]     1[F] -> [7,0,1]   2[F] -> [2,0,1]
 0[H] -> [2,0,1]   3[F] -> [2,3,1]   0[F] -> [2,3,0]   4[F] -> [4,3,0]
 Total FIFO faults = 7 (only 0 at step 5 hits)

LRU:
 7[F] -> [7]       0[F] -> [7,0]     1[F] -> [7,0,1]   2[F] -> [0,1,2] (7 LRU)
 0[H] -> [1,2,0]   3[F] -> [2,0,3] (1 LRU)  0[H] -> [2,3,0]  4[F] -> [3,0,4] (2 LRU)
 Total LRU faults = 6

Optimal:
 7[F] -> [7]       0[F] -> [7,0]     1[F] -> [7,0,1]   2[F] -> [2,0,1] (7 never reused)
 0[H] -> [2,0,1]   3[F] -> [3,0,1] (2 never reused)  0[H] -> [3,0,1]  4[F] -> [4,0,1]
 Total Optimal faults = 6`,
              language: 'text',
              explanation:
                'Re-using `0` repeatedly lets LRU keep `0` warm and beat FIFO (6 vs 7 faults) while matching Optimal on this short trace.',
            },
          ],
          practiceTask:
            'Run FIFO with 3 frames and then 4 frames on the classic Belady string `1 2 3 4 1 2 5 1 2 3 4 5` and verify that 4 frames produces strictly more faults (10 vs 9).',
          commonMistakes: [
            'Thinking adding more processes always increases CPU utilization; once thrashing starts, adding processes destroys utilization.',
            'Forgetting to mark a page as recently used on a HIT during LRU tracing—that turns LRU into FIFO!',
          ],
          quickRevision: [
            'What causes Belady’s Anomaly, and why do LRU and Optimal never suffer from it?',
            'How does a dirty bit halve swap-out disk writes during page replacement?',
            'Explain the two classic symptoms of OS thrashing and how reducing the degree of multiprogramming cures it.',
          ],
          completionTask:
            'Verify the 9-vs-10 Belady trace on paper and explain how Linux’s Clock/reference-bit sweep avoids maintaining exact timestamps on every memory access.',
          refLessonId: 'csf-os-coa-virtual-memory',
          resources: [
            { type: 'lesson', label: 'Virtual Memory & Page Replacement', refId: 'csf-os-coa-virtual-memory' },
            { type: 'lesson', label: 'Thrashing', refId: 'csf-os-coa-thrashing' },
          ],
        },
        {
          id: 'lp-s05-d12',
          orderIndex: 11,
          dayNumber: 12,
          title: 'File Systems, Disk Scheduling & OS Checkpoint',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Compare file allocation methods, calculate seek distance under disk scheduling policies, and pass a comprehensive Operating Systems checkpoint.',
          explanation:
            'Secondary storage turns volatile memory into persistent files organized through directories and inodes. Operating systems map logical file blocks to physical disk blocks using three classic layouts: contiguous allocation (blazing sequential reads, suffers external fragmentation), linked allocation (zero external fragmentation, terrible random access), and indexed allocation (Unix inodes storing direct, indirect, double-indirect, and triple-indirect block pointers for fast random access plus huge file sizes). On spinning HDDs, mechanical head seek dominates I/O latency, which disk schedulers reduce via FCFS, SSTF (risks starvation), SCAN (elevator sweeping both ends), C-SCAN (uniform wait times wrapping back), and LOOK/C-LOOK (reversing at the furthest pending request instead of the disk edge). Modern SSDs eliminate moving heads, shifting focus to wear leveling, TRIM, and parallel flash queues.',
          keyConcepts: [
            'Unix inode anatomy: metadata + direct pointers (fast small files) + single/double/triple indirect blocks.',
            'Directory structures: single-level, two-level, tree-structured, and acyclic-graph (hard links vs symlinks).',
            'Disk seek distance calculations for FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK.',
            'Full Module 1 synthesis: syscalls → scheduling → sync/deadlock → paging/virtual memory → storage.',
          ],
          examples: [
            {
              title: 'Verified HDD head movement: FCFS vs SSTF',
              body: 'Disk queue `[98, 183, 37, 122, 14, 124, 65, 67]`, initial head at `53`, cylinders `0..199`. Compute total seek movement for FCFS and SSTF.',
              code: `FCFS order: 53->98(45) + 98->183(85) + 183->37(146) + 37->122(85)
          + 122->14(108) + 14->124(110) + 124->65(59) + 65->67(2)
          = 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 cylinders

SSTF order: 53->65(12) + 65->67(2) + 67->37(30) + 37->14(23)
          + 14->98(84) + 98->122(24) + 122->124(2) + 124->183(59)
          = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 cylinders`,
              language: 'text',
              explanation:
                'SSTF cuts mechanical travel by 63% (236 vs 640 cylinders), though distant requests can starve under a continuous stream of nearby reads.',
            },
          ],
          practiceTask:
            'Complete a timed OS Checkpoint: (1) Compute LOOK (moving upward first) seek distance on the queue above; (2) Answer 15 questions in Launchpad’s Operating Systems (81–90) Aptitude Bank; (3) Explain one deadlock scenario and fix.',
          commonMistakes: [
            'Sending the head to cylinder `199` or `0` during LOOK/C-LOOK; only SCAN and C-SCAN travel all the way to the physical boundary.',
            'Confusing hard links (multiple directory entries sharing one inode number) with symbolic links (separate inode holding a path string).',
          ],
          quickRevision: [
            'Why does a Unix inode support small files in 1 disk lookup while scaling to terabyte files?',
            'Compare SCAN vs C-SCAN in terms of fairness to requests just behind the moving head.',
            'Check your mastery: can you compute RR waiting time, Banker’s safety, EAT, and LRU faults without peeking?',
          ],
          completionTask:
            'Finish the Operating Systems (81–90) practice drill and verify LOOK (upward) = `130 + 169 = 299` cylinders on the queue above.',
          refLessonId: 'csf-os-coa-file-organization',
          resources: [
            { type: 'lesson', label: 'File Organization Methods', refId: 'csf-os-coa-file-organization' },
            { type: 'lesson', label: 'Directory Structures', refId: 'csf-os-coa-directory-structures' },
            { type: 'lesson', label: 'Disk Scheduling Algorithms', refId: 'csf-os-coa-disk-scheduling' },
            { type: 'aptitude', label: 'Practice Operating Systems (81–90)', refId: 'Operating Systems (81–90)' },
          ],
        },
      ],
    },
    {
      id: 'mod-s05-dbms',
      orderIndex: 1,
      title: 'Database Management Systems',
      dayRange: 'Days 13–24',
      summary:
        'Three-schema architecture, ER modeling, relational keys, normalization (1NF–BCNF), transactions, ACID isolation, locking, B+ tree indexing, query optimization, and distributed trade-offs.',
      estimatedMinutes: 660,
      assessmentNote:
        'Complete Day 24 DBMS Assessment: design a 3NF/BCNF schema, identify serializability/isolation anomalies, and interpret an index-backed query plan.',
      lessons: [
        {
          id: 'lp-s05-d13',
          orderIndex: 0,
          dayNumber: 13,
          title: 'DBMS Architecture, Data Models & Schema Independence',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Explain why DBMS software replaces raw flat files and map the ANSI/SPARC three-schema architecture to logical and physical data independence.',
          explanation:
            'Storing application records in plain CSV or JSON files quickly breaks down: duplicate copies drift out of sync, concurrent writers overwrite one another, crashes leave half-written lines, and every query script breaks whenever a column moves. A Database Management System wraps storage behind declarative querying, integrity constraints, crash recovery, authorization, and concurrency control. The classic ANSI/SPARC three-schema architecture isolates change across three layers: the external (view) layer showing tailored slices to users, the conceptual (logical) layer defining tables, relationships, and constraints, and the internal (physical) layer organizing B+ trees, partitions, and byte layouts on disk. Physical data independence lets DBAs add an index or move tables to faster NVMe storage without editing queries; logical data independence lets new columns or split tables keep legacy views working unchanged.',
          keyConcepts: [
            'File-system drawbacks solved by DBMS: redundancy, inconsistency, atomicity gaps, isolation anomalies, and ad-hoc querying.',
            'Three-schema layers: External (views) → Conceptual (logical schema) → Internal (physical storage).',
            'Physical vs logical data independence (logical is harder to maintain because apps depend on entities and attributes).',
            'Schema (intension, rarely changes) vs Instance (extension, snapshot of rows at a moment in time).',
          ],
          examples: [
            {
              title: 'Logical vs physical change in an e-commerce Orders table',
              body: 'A DBA adds a B+ tree index on `orders(customer_id, created_at)` and switches compression from LZ4 to Zstd. Application SQL stays identical (physical independence). Later, `full_name` is split into `first_name` and `last_name`, and a view concatenates them so legacy reports still run (logical independence).',
              code: `[External View]     order_summary_v1 (customer_name, total)
                          |  (Logical Data Independence)
[Conceptual Schema] orders(id, customer_id, total), customers(id, first_name, last_name)
                          |  (Physical Data Independence)
[Internal Storage]  8 KB heap pages + B+ tree idx(customer_id, created_at) + WAL log`,
              language: 'text',
              explanation:
                'Separating what data means from how bytes sit on disk is why SQL queries survive decades of storage-engine upgrades.',
            },
          ],
          practiceTask:
            'List 4 concrete failures that occur if a banking ledger writes balances directly to a flat text file shared by two API servers.',
          commonMistakes: [
            'Confusing a database schema (table blueprint) with a database instance (actual rows currently stored).',
            'Treating DDL (`CREATE`, `ALTER`, `DROP`) and DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) as interchangeable.',
          ],
          quickRevision: [
            'Which schema layer hides B+ tree layout and file compression from application SQL?',
            'Why is logical data independence harder to achieve than physical data independence?',
            'Give one real example each of DDL, DML, DCL, and TCL commands.',
          ],
          completionTask:
            'Draw the 3-schema stack for a university LMS and give one change per layer that should not break the layer above it.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Normalization, Transactions & B+ Tree Indexing', refId: 'les-cs-dbms' },
            { type: 'aptitude', label: 'Practice Database Basics (61–70)', refId: 'Database Basics (61–70)' },
          ],
        },
        {
          id: 'lp-s05-d14',
          orderIndex: 1,
          dayNumber: 14,
          title: 'ER Diagrams, Entities, Relationships & Cardinality',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Model real domains as Entity–Relationship diagrams using strong/weak entities, cardinality ratios, participation constraints, and translate them cleanly into tables.',
          explanation:
            'Before writing a single `CREATE TABLE` statement, engineers sketch an Entity–Relationship (ER) diagram to agree on domain nouns, attributes, and business rules. Entities represent distinct objects (Student, Course); strong entities carry their own primary key, whereas weak entities (like OrderItem or Dependent) rely on an owner entity’s key plus a partial key. Attributes can be simple, composite (full address), multi-valued (phone numbers), or derived (age computed from birth date). Cardinality ratios (`1:1`, `1:N`, `M:N`) combine with participation constraints (total = every entity must participate, vs partial = optional) to dictate exact relational table mapping: `1:N` folds the `1`-side primary key as a foreign key on the `N`-side, while `M:N` always demands a separate junction table carrying both foreign keys as a composite primary key.',
          keyConcepts: [
            'Strong vs weak entities (weak entities need total participation in an identifying relationship).',
            'Mapping rules: `1:N` → FK on `N`-side; `M:N` → junction/bridge table; multi-valued attribute → child table.',
            'Total participation (double line) translates to `NOT NULL` FK (or trigger/constraint checks for `1:N` parent side).',
            'Relationship attributes (e.g., `enrolled_at`, `grade`) belong inside the `M:N` junction table.',
          ],
          examples: [
            {
              title: 'Translating an M:N Student–Course ER diagram into SQL',
              body: 'A student may enroll in many courses and each course holds many students; each enrollment records a `grade` and `term`.',
              code: `CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);
CREATE TABLE courses (
  course_id INT PRIMARY KEY,
  title VARCHAR(120) NOT NULL
);
CREATE TABLE enrollments (
  student_id INT NOT NULL REFERENCES students(student_id),
  course_id  INT NOT NULL REFERENCES courses(course_id),
  term       VARCHAR(16) NOT NULL,
  grade      CHAR(2),
  PRIMARY KEY (student_id, course_id, term)
);`,
              language: 'sql',
              explanation:
                'Including `term` in the composite primary key allows a student to retake the same course in a later semester without key collisions.',
            },
          ],
          practiceTask:
            'Design the tables for a hospital ER model containing `Patient`, `Doctor`, `Appointment` (with timestamp & status), and `Prescription` (weak entity dependent on Appointment).',
          commonMistakes: [
            'Storing comma-separated `course_ids` inside the `students` table instead of creating an `M:N` junction table—breaking indexing, joins, and foreign-key integrity.',
            'Putting a `grade` column on `students` or `courses` when it actually belongs to the `enrollments` relationship.',
          ],
          quickRevision: [
            'On which side of a `1:N` relationship does the foreign key go?',
            'When must an attribute be extracted into its own table instead of a single column?',
            'How do you represent a weak entity’s primary key in SQL?',
          ],
          completionTask:
            'Convert your hospital ER diagram into valid `CREATE TABLE` DDL with explicit `PRIMARY KEY`, `FOREIGN KEY`, and `NOT NULL` constraints.',
          refLessonId: 'csf-dbms-er-diagrams',
          resources: [
            { type: 'lesson', label: 'ER Diagrams', refId: 'csf-dbms-er-diagrams' },
          ],
        },
        {
          id: 'lp-s05-d15',
          orderIndex: 2,
          dayNumber: 15,
          title: 'Relational Model & Database Keys',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Differentiate super keys, candidate keys, primary keys, alternate keys, foreign keys, and surrogate vs natural keys with zero ambiguity.',
          explanation:
            'In the relational model, a table (relation) is a mathematical set of unique tuples (rows), so every table needs at least one way to identify a row unambiguously. A **super key** is any attribute set whose values uniquely identify every row—meaning adding extra columns to a unique key still yields a super key. A **candidate key** is a *minimal* super key: drop any single column and uniqueness breaks. The schema designer picks one candidate key as the **primary key** (never NULL, never duplicated); the remaining candidate keys are **alternate keys** (typically enforced via `UNIQUE NOT NULL`). A **foreign key** enforces referential integrity by requiring non-null values to exist in a parent candidate/primary key, while surrogate keys (auto-increment/UUID) trade human readability for stability when natural keys like emails or phone numbers change.',
          keyConcepts: [
            'Hierarchy: Primary Key ⊂ Candidate Keys ⊂ Super Keys (every PK is a CK; every CK is an SK).',
            'Minimality rule separates candidate keys from bloated super keys.',
            'Entity integrity (`PK` cannot be `NULL`) vs Referential integrity (`FK` matches parent or is `NULL` when optional).',
            'Referential actions: `ON DELETE RESTRICT`, `CASCADE`, `SET NULL` prevent orphaned child rows.',
          ],
          examples: [
            {
              title: 'Counting super keys from candidate keys',
              body: 'Relation `R(A, B, C, D)` has a single candidate key `{A, B}`. How many super keys exist?',
              code: `Must include {A, B}. Remaining attributes: {C, D} (2 attributes).
Subsets of {C, D}: {}, {C}, {D}, {C, D}  -> 2^2 = 4 super keys:
  {A, B}, {A, B, C}, {A, B, D}, {A, B, C, D}

General rule for 1 CK of size k in n attributes: 2^(n - k) super keys.`,
              language: 'text',
              explanation:
                'With two overlapping candidate keys, compute `|SK(CK1)| + |SK(CK2)| − |SK(CK1 ∪ CK2)|` using inclusion–exclusion so shared supersets are not double-counted.',
            },
          ],
          practiceTask:
            'Given `R(A, B, C, D)` with candidate keys `{A}` and `{B, C}`, count the exact number of unique super keys using inclusion–exclusion.',
          commonMistakes: [
            'Saying a composite key with an extra unnecessary column is a candidate key; it is only a super key.',
            'Using `ON DELETE CASCADE` blindly on financial tables like `invoices`, accidentally wiping audit trails when a user account closes.',
          ],
          quickRevision: [
            'Explain why a primary key cannot contain `NULL`, even in a composite key.',
            'If `R(A, B, C, D)` has CKs `{A}` and `{B}`, how many total super keys exist? (Hint: `8 + 8 − 4 = 12`.)',
            'State one advantage and one drawback of surrogate UUID primary keys over integer identities.',
          ],
          completionTask:
            'Verify your count for CKs `{A}` and `{B, C}` in 4 attributes (`8 + 4 − 2 = 10` super keys) by listing all 10 explicitly.',
          refLessonId: 'csf-dbms-database-keys',
          resources: [
            { type: 'lesson', label: 'Database Keys', refId: 'csf-dbms-database-keys' },
          ],
        },
        {
          id: 'lp-s05-d16',
          orderIndex: 3,
          dayNumber: 16,
          title: 'Functional Dependencies & Normalization (1NF to 3NF)',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Compute attribute closures to find candidate keys, identify insert/update/delete anomalies, and decompose relations cleanly through 1NF, 2NF, and 3NF.',
          explanation:
            'Poorly designed wide tables suffer from three anomalies: insertion (cannot add a new department until an employee joins it), update (changing a manager’s email requires editing 500 rows), and deletion (removing the last student wipes out the course’s credit count). Normalization removes these anomalies step-by-step using functional dependencies (`X → Y`, meaning equal `X` guarantees equal `Y`). First Normal Form (1NF) requires atomic single values per cell and no repeating groups. Second Normal Form (2NF) removes partial dependencies—no non-prime attribute may depend on only *part* of a composite candidate key. Third Normal Form (3NF) removes transitive dependencies—for every non-trivial `X → Y`, either `X` is a super key or `Y` is a prime attribute (part of some candidate key). Every decomposition must stay lossless-join and dependency-preserving.',
          keyConcepts: [
            'Attribute closure `X+`: iteratively apply FDs until fixed point; `X` is a super key iff `X+` contains all attributes.',
            '1NF: atomic values; 2NF: no partial dependency on composite CK; 3NF: no non-prime → non-prime transitive dependency.',
            'Prime attribute = belongs to ANY candidate key; non-prime = belongs to none.',
            'Lossless join test for `R = R1 ∪ R2`: `(R1 ∩ R2)` must be a super key of `R1` or `R2`.',
          ],
          examples: [
            {
              title: 'Decomposing an order-item table from unnormalized to 3NF',
              body: 'Given `OrderItems(order_id, product_id, qty, product_name, supplier_id, supplier_city)` with FDs: `{order_id, product_id} → qty`, `product_id → {product_name, supplier_id}`, `supplier_id → supplier_city`.',
              code: `Candidate key = {order_id, product_id}
1) Partial dep: product_id -> product_name, supplier_id, supplier_city (violates 2NF!)
   Split into:
   - OrderLines(order_id, product_id, qty)             [2NF & 3NF]
   - Products(product_id, product_name, supplier_id, supplier_city)

2) Transitive dep in Products: product_id -> supplier_id -> supplier_city (violates 3NF!)
   Split into:
   - Products(product_id, product_name, supplier_id)   [3NF]
   - Suppliers(supplier_id, supplier_city)             [3NF]

Lossless check: common keys product_id and supplier_id are PKs of their parent tables!`,
              language: 'text',
              explanation:
                'Updating a supplier’s city now touches exactly 1 row in `Suppliers` instead of thousands of `OrderLines`.',
            },
          ],
          practiceTask:
            'Given `R(A, B, C, D, E)` with FDs `AB → C`, `C → D`, `D → E`, compute `(AB)+`, list all candidate keys, and decompose into lossless 3NF.',
          commonMistakes: [
            'Checking 2NF when the table only has single-column candidate keys; any 1NF table with no composite candidate key is automatically in 2NF.',
            'Forgetting the second clause of 3NF (`or Y is a prime attribute`), which is why 3NF allows certain dependencies that BCNF rejects.',
          ],
          quickRevision: [
            'Define insertion, update, and deletion anomalies in one sentence each.',
            'When is a functional dependency called a *partial* dependency?',
            'State the exact lossless-join check when splitting a table into two tables.',
          ],
          completionTask:
            'Verify `(AB)+ = {A, B, C, D, E}` and decompose `R(A,B,C,D,E)` into `R1(A,B,C)`, `R2(C,D)`, `R3(D,E)` while confirming dependency preservation.',
          refLessonId: 'csf-dbms-normalization',
          resources: [
            { type: 'lesson', label: 'Normalization', refId: 'csf-dbms-normalization' },
          ],
        },
        {
          id: 'lp-s05-d17',
          orderIndex: 4,
          dayNumber: 17,
          title: 'BCNF, Denormalization & Schema Trade-offs',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Apply the stricter BCNF rule, detect when BCNF loses a functional dependency, and make principled denormalization decisions for read-heavy workloads.',
          explanation:
            'Boyce–Codd Normal Form (BCNF) tightens 3NF into one crisp sentence: for every non-trivial functional dependency `X → Y`, **`X` must be a super key**—no exception even when `Y` is a prime attribute. That catches rare overlap anomalies in 3NF tables where multiple composite candidate keys share columns (e.g., `Student, Subject → Teacher` and `Teacher → Subject`). However, BCNF comes with a well-known theorem trade-off: a lossless BCNF decomposition always exists, *yet* preserving every single functional dependency inside a single table is not always possible. Meanwhile, in production analytics and high-QPS APIs, engineers sometimes *intentionally denormalize*—storing precomputed `order_total` or redundant `author_name` snapshots—trading extra write synchronization for fewer expensive runtime joins.',
          keyConcepts: [
            'BCNF rule: every non-trivial FD determinant `X` must be a super key.',
            'Every BCNF relation is in 3NF, but not every 3NF relation is in BCNF.',
            'BCNF guarantees zero FD-based redundancy, while 3NF guarantees both lossless join AND dependency preservation.',
            'Safe denormalization: immutable historical snapshots (e.g., `unit_price_at_purchase`) and maintained materialized views.',
          ],
          examples: [
            {
              title: 'Classic 3NF-but-not-BCNF table (lost dependency check)',
              body: 'Suppose `Teaching(student, subject, teacher)` has FDs `{student, subject} → teacher` and `teacher → subject`. Candidate keys are `{student, subject}` and `{student, teacher}`.',
              code: `3NF check:
- teacher -> subject: subject is PRIME (in {student, subject}), so 3NF PASSES!

BCNF check:
- teacher -> subject: is 'teacher' a super key? NO! (teacher cannot determine student)
  BCNF FAILS -> decompose into:
  - T1(teacher, subject)         [PK: teacher]
  - T2(student, teacher)         [PK: (student, teacher)]
Notice: T1 ⋈ T2 is lossless (common attr 'teacher' is PK of T1),
BUT {student, subject} -> teacher now spans BOTH tables (not dependency-preserving)!`,
              language: 'text',
              explanation:
                'If enforcing `{student, subject} → teacher` on every insert requires a cross-table join check, teams often stay in 3NF instead of splitting to BCNF.',
            },
          ],
          practiceTask:
            'Classify 3 schema designs as good vs bad denormalization: (a) storing `unit_price` on `order_items`, (b) duplicating mutable `customer_email` on 12 tables, (c) a nightly materialized revenue summary table.',
          commonMistakes: [
            'Confusing historical snapshot columns (mandatory for accurate invoices) with accidental denormalization.',
            'Decomposing to BCNF blindly without checking whether key business uniqueness rules still stay enforceable without expensive triggers.',
          ],
          quickRevision: [
            'State the one-line rule separating BCNF from 3NF.',
            'Which desirable property can BCNF sacrifice that 3NF always achieves?',
            'Name two valid reasons to denormalize a read-heavy production table.',
          ],
          completionTask:
            'Check `R(A, B, C)` with FDs `AB → C` and `C → B`: identify both candidate keys, explain why it is in 3NF, and perform the BCNF split.',
          refLessonId: 'csf-dbms-normalization',
          resources: [
            { type: 'lesson', label: 'Normalization', refId: 'csf-dbms-normalization' },
          ],
        },
        {
          id: 'lp-s05-d18',
          orderIndex: 5,
          dayNumber: 18,
          title: 'Transactions, States & ACID Properties',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Define Atomicity, Consistency, Isolation, and Durability, map the 5 transaction states, and explain how Write-Ahead Logging (WAL) enables crash recovery.',
          explanation:
            'Transferring \$500 from Alice to Bob takes two SQL updates: debit Alice and credit Bob. If the power cord falls out between those statements, money vanishes unless the database treats both updates as a single indivisible unit called a transaction. The ACID guarantees keep data trustworthy: **Atomicity** ensures all-or-nothing execution via undo logs; **Consistency** ensures every committed transaction leaves all schema invariants and foreign keys intact; **Isolation** prevents concurrent transactions from observing each other’s partial intermediate states; and **Durability** guarantees committed changes survive crashes by flushing a Write-Ahead Log (WAL) sequentially to disk before acknowledging `COMMIT`. Every transaction flows through Active, Partially Committed, Committed, Failed, and Aborted (Terminated) states.',
          keyConcepts: [
            'ACID mapping to mechanisms: Atomicity (Undo log), Consistency (constraints + app invariants), Isolation (locking/MVCC), Durability (WAL/Redo log + fsync).',
            'Transaction state lifecycle: Active → Partially Committed → Committed, or Active/Partially Committed → Failed → Aborted.',
            'Write-Ahead Logging rule: log record describing a change must reach stable storage *before* the modified data page.',
            'REDO replays committed transactions after a crash; UNDO rolls back uncommitted transactions.',
          ],
          examples: [
            {
              title: 'Atomic bank transfer with guard check',
              body: 'Using explicit transaction boundaries ensures neither balance changes if the balance check fails or the connection drops mid-flight.',
              code: `BEGIN;
  UPDATE accounts SET balance = balance - 500
   WHERE id = 101 AND balance >= 500;
  -- App checks affected rows == 1; if 0, ROLLBACK!
  UPDATE accounts SET balance = balance + 500
   WHERE id = 202;
COMMIT;`,
              language: 'sql',
              explanation:
                'Checking `balance >= 500` inside the `UPDATE` avoids a stale-read race where two concurrent transfers both see \$500 before either debits.',
            },
          ],
          practiceTask:
            'Trace a crash right after `COMMIT` returns OK while modified table pages are still only in RAM buffer pool. Explain step-by-step how WAL restores the committed balance on restart.',
          commonMistakes: [
            'Assuming Durability requires writing every random 8 KB data page immediately on `COMMIT`; sequential WAL `fsync` is vastly faster and data pages flush lazily.',
            'Confusing `Consistency` in ACID (database invariant validity) with `Consistency` in CAP (every node returning the latest write).',
          ],
          quickRevision: [
            'Which log mechanism handles Atomicity after an abort, and which guarantees Durability after a crash?',
            'What is the difference between a Partially Committed and a Committed transaction?',
            'Why does the DB flush the WAL before flushing dirty heap pages?',
          ],
          completionTask:
            'Draw the 5-state transaction diagram and annotate which DB subsystem enforces each letter of ACID.',
          refLessonId: 'csf-dbms-acid-properties',
          resources: [
            { type: 'lesson', label: 'ACID Properties', refId: 'csf-dbms-acid-properties' },
            { type: 'lesson', label: 'Transaction States', refId: 'csf-dbms-transaction-states' },
          ],
        },
        {
          id: 'lp-s05-d19',
          orderIndex: 6,
          dayNumber: 19,
          title: 'Concurrency Anomalies & SQL Isolation Levels',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Recognize Dirty Read, Non-Repeatable Read, Phantom Read, and Write Skew anomalies, and map them to the four SQL standard isolation levels.',
          explanation:
            'Running transactions strictly one-at-a-time destroys throughput on multicore servers, so databases interleave them concurrently. Without proper isolation, interleavings introduce classic anomalies: **Dirty Read** (reading uncommitted writes from a transaction that later rolls back), **Non-Repeatable Read** (re-reading the same row yields a changed value after another commit), **Phantom Read** (re-running a range query sees newly inserted or deleted matching rows), and **Write Skew** (two transactions read overlapping facts under Snapshot Isolation and make mutually inconsistent disjoint writes). The SQL standard defines four isolation levels—`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, and `SERIALIZABLE`—progressively eliminating anomalies at the expense of locking or abort-retry overhead. Always check engine specifics: PostgreSQL’s `REPEATABLE READ` uses MVCC snapshots to prevent phantoms, while still allowing write skew until upgraded to `SERIALIZABLE`.',
          keyConcepts: [
            'Dirty Read (uncommitted data), Non-Repeatable Read (row UPDATE/DELETE), Phantom Read (range INSERT/DELETE), Lost Update, Write Skew.',
            'SQL-92 matrix: RC blocks dirty reads; RR blocks dirty & non-repeatable reads; Serializable blocks phantoms too.',
            'Conflict serializability check: build precedence graph (`Ti → Tj` on WW/WR/RW conflict on same item); acyclic = conflict-serializable.',
            'Default levels differ in practice (PostgreSQL & Oracle: READ COMMITTED; MySQL InnoDB: REPEATABLE READ).',
          ],
          examples: [
            {
              title: 'Precedence graph test for conflict serializability',
              body: 'Schedule S: `R1(X), W1(X), R2(X), W2(Y), R1(Y), W1(Y)`. Check conflicting operation pairs across T1 and T2.',
              code: `Conflicts on X: W1(X) before R2(X)  =>  edge T1 -> T2
Conflicts on Y: W2(Y) before R1(Y)  =>  edge T2 -> T1
                W2(Y) before W1(Y)  =>  edge T2 -> T1

Cycle detected: T1 -> T2 -> T1 !
Result: Schedule S is NOT conflict-serializable.`,
              language: 'text',
              explanation:
                'Only pairs involving *different* transactions, the *same* data item, and at least one *write* create precedence edges.',
            },
          ],
          practiceTask:
            'Test whether schedule `R1(A), R2(A), W1(B), W2(B), R1(B)` is conflict-serializable by drawing its precedence graph and finding an equivalent serial order if acyclic.',
          commonMistakes: [
            'Drawing an edge between two `READ` operations on the same row; `R–R` pairs commute and never conflict.',
            'Assuming `REPEATABLE READ` under snapshot isolation automatically stops Write Skew (e.g., two on-call doctors both clicking off-duty simultaneously).',
          ],
          quickRevision: [
            'Distinguish a Non-Repeatable Read from a Phantom Read with one concrete SQL query.',
            'What three conditions define two conflicting operations in a schedule?',
            'Which isolation level stops Write Skew without manual `SELECT ... FOR UPDATE` locks?',
          ],
          completionTask:
            'Complete the SQL-92 isolation matrix table from memory marking Allowed vs Prevented for Dirty, Non-Repeatable, and Phantom reads.',
          refLessonId: 'csf-dbms-concurrency-problems',
          resources: [
            { type: 'lesson', label: 'Concurrency Problems', refId: 'csf-dbms-concurrency-problems' },
          ],
        },
        {
          id: 'lp-s05-d20',
          orderIndex: 7,
          dayNumber: 20,
          title: 'Locking Protocols (2PL), MVCC & Deadlock Handling',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Contrast Shared/Exclusive locks under Strict 2PL with MVCC snapshots and explain Wait-Die vs Wound-Wait deadlock prevention.',
          explanation:
            'Databases enforce isolation using two main engines: pessimistic locking and Multi-Version Concurrency Control (MVCC). Under Two-Phase Locking (2PL), every transaction has a **growing phase** (may acquire Shared `S` or Exclusive `X` locks, never release) followed by a **shrinking phase** (may release, never acquire)—guaranteeing conflict serializability! **Strict 2PL** holds all exclusive locks until `COMMIT`/`ROLLBACK` to eliminate cascading aborts when a reader sees uncommitted data. Because lock-based reads block writers and vice versa, modern engines like PostgreSQL and InnoDB use **MVCC**, keeping timestamped row versions so readers see a consistent historical snapshot without blocking writers. When locks *do* deadlock, DBMS engines break cycles either via periodic wait-for graph detection or timestamp schemes like **Wait-Die** (older waits, younger aborts) and **Wound-Wait** (older preempts/aborts younger, younger waits).',
          keyConcepts: [
            'Lock compatibility matrix: `S+S` compatible; `S+X` and `X+X` conflict.',
            'Basic 2PL guarantees conflict serializability; Strict 2PL also guarantees recoverability & zero cascading aborts.',
            'MVCC benefit: readers never block writers, writers never block readers (periodic VACUUM/GC reclaims dead versions).',
            'Deadlock timestamp prevention: Wait-Die (non-preemptive) vs Wound-Wait (preemptive).',
          ],
          examples: [
            {
              title: 'Wait-Die vs Wound-Wait when T_old (ts=5) and T_young (ts=12) collide',
              body: 'Smaller timestamp = older transaction with higher seniority.',
              code: `Case 1: Older T(5) requests lock held by Younger T(12)
  - Wait-Die:   Older WAITS for Younger.
  - Wound-Wait: Older WOUNDS (aborts/restarts) Younger and takes lock.

Case 2: Younger T(12) requests lock held by Older T(5)
  - Wait-Die:   Younger DIES (aborts/retries with original ts=12).
  - Wound-Wait: Younger WAITS for Older.`,
              language: 'text',
              explanation:
                'Both protocols preserve the aborted transaction’s *original* timestamp on restart so it eventually becomes the oldest and cannot starve.',
            },
          ],
          practiceTask:
            'Explain why releasing an exclusive lock early—before `COMMIT`—inside plain 2PL can force a second transaction to suffer a cascading abort.',
          commonMistakes: [
            'Thinking 2PL is deadlock-free; plain and Strict 2PL both prevent serializability bugs yet remain completely vulnerable to deadlocks.',
            'Forgetting that MVCC still acquires row-level *write* locks when two concurrent transactions try to `UPDATE` the exact same row.',
          ],
          quickRevision: [
            'What separates Strict 2PL from basic 2PL?',
            'Why do MVCC databases like PostgreSQL run background `VACUUM` processes?',
            'If a transaction restarts under Wait-Die, must it keep its old timestamp or grab a brand-new one?',
          ],
          completionTask:
            'Draw the `S/X` compatibility matrix and explain why Rigorous 2PL holds both `S` and `X` locks until commit.',
          refLessonId: 'csf-dbms-locking-mechanisms',
          resources: [
            { type: 'lesson', label: 'Locking Mechanisms', refId: 'csf-dbms-locking-mechanisms' },
            { type: 'lesson', label: 'Deadlock Handling', refId: 'csf-dbms-deadlock-handling' },
          ],
        },
        {
          id: 'lp-s05-d21',
          orderIndex: 8,
          dayNumber: 21,
          title: 'Indexing Internals: B+ Trees, Hash & Clustered Indexes',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Explain why relational databases prefer B+ trees over binary trees and hash indexes, and distinguish clustered vs non-clustered secondary indexes.',
          explanation:
            'Without an index, finding one user among 10 million rows triggers a full table scan touching hundreds of thousands of disk pages. A **B+ tree** acts like a multi-level library catalog designed for 8–16 KB disk pages: high fan-out keeps a 100-million-row tree only 3–4 levels tall, so any point lookup needs at most 4 page reads! Unlike B-trees, B+ trees store *all* record pointers (or full rows) exclusively in leaf nodes and link leaves as a doubly-linked list, maximizing internal node fan-out and making range queries (`BETWEEN`, `ORDER BY`) blazingly fast via sequential leaf scans. A **clustered index** dictates the physical row ordering on disk (only one per table, e.g., InnoDB’s primary key), whereas a **non-clustered (secondary) index** stores sorted index keys pointing to the clustered key or row address, requiring an extra lookup unless it is a *covering index*. Hash indexes excel at `O(1)` equality lookups yet cannot serve range scans or prefix matches.',
          keyConcepts: [
            'B+ tree vs B-tree: keys only in internal nodes → higher fan-out → shorter height; linked leaves → fast range scans.',
            'Clustered (1 per table, defines physical order) vs Non-Clustered (many allowed, extra bookmark lookup unless covering).',
            'Composite index leftmost-prefix rule: an index on `(a, b, c)` accelerates `(a)`, `(a, b)`, `(a, b, c)`—not `(b, c)` alone.',
            'Write amplification trade-off: every extra index speeds reads while slowing `INSERT`, `UPDATE`, and `DELETE`.',
          ],
          examples: [
            {
              title: 'Calculating B+ tree height for 10 million rows',
              body: 'Assume an internal node holds ~400 child pointers (fan-out = 400) and each leaf page holds ~50 row pointers.',
              code: `Level 0 (Root):         1 page  -> up to 400 children
Level 1:              400 pages -> up to 160,000 leaves
Leaf Capacity:    160,000 * 50  = 8,000,000 rows  (height 3 = 8M)
Add Level 2:  400^3 * 50 = 3,200,000,000 rows     (height 4 = 3.2 Billion rows!)`,
              language: 'text',
              explanation:
                'Just 4 page reads locate any single row out of 3.2 billion—and the top two levels almost always sit pinned in RAM buffer pool.',
            },
          ],
          practiceTask:
            'Given an index `CREATE INDEX idx_orders ON orders(status, customer_id, created_at)`, classify whether each query can use it efficiently: (1) `WHERE status = ?`, (2) `WHERE customer_id = ?`, (3) `WHERE status = ? AND created_at > ?`, (4) `WHERE status = ? AND customer_id = ? ORDER BY created_at`.',
          commonMistakes: [
            'Indexing low-cardinality boolean columns like `is_active` expecting massive speedups when 50% of rows match (a sequential scan is often faster).',
            'Wrapping an indexed column in a function (`WHERE LOWER(email) = ...` or `YEAR(created_at) = 2026`), disabling standard B+ tree usage unless an expression index exists.',
          ],
          quickRevision: [
            'Why do B+ trees outperform binary search trees on disk storage?',
            'How does a covering index (`INCLUDE (...)`) avoid a heap/clustered lookup?',
            'Why can a table have at most one clustered index?',
          ],
          completionTask:
            'Verify all 4 composite-index queries above and explain which column stops index narrowing in query (3).',
          refLessonId: 'csf-dbms-types-of-indexes',
          resources: [
            { type: 'lesson', label: 'Types Of Indexes', refId: 'csf-dbms-types-of-indexes' },
            { type: 'lesson', label: 'Clustered Vs Non-Clustered Index', refId: 'csf-dbms-clustered-vs-nonclustered' },
          ],
        },
        {
          id: 'lp-s05-d22',
          orderIndex: 9,
          dayNumber: 22,
          title: 'Query Processing & Execution Plan Optimization',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Trace how SQL travels from parser to physical executor, read `EXPLAIN ANALYZE` plans, and distinguish Nested Loop, Hash, and Sort-Merge joins.',
          explanation:
            'SQL is declarative: you tell the engine *what* rows you want, and the query optimizer decides *how* to fetch them cheaply. First the parser validates syntax and semantics, producing a logical relational-algebra tree. The optimizer applies algebraic rewrites (pushing `WHERE` filters and `SELECT` projections down toward table scans to shrink intermediate rows early) and estimates costs using table histograms and selectivity statistics. Finally it chooses physical operators—Sequential Scan vs Index Scan vs Index-Only Scan—and join algorithms: **Nested Loop Join** (great for small outer sets with indexed inner lookups), **Hash Join** (builds a hash table of the smaller table for large unsorted equi-joins), and **Sort-Merge Join** (streams two pre-sorted inputs cleanly). Reading `EXPLAIN ANALYZE` reveals estimated vs actual row counts so you catch stale stats, spills to disk, and unintended full scans.',
          keyConcepts: [
            'Pipeline: Parser → Logical Plan → Algebraic Pushdown + Cost-Based Optimizer → Physical Execution Plan.',
            'Predicate pushdown and projection pruning slash I/O and memory before joins execute.',
            'Three physical joins: Nested Loop (`O(N * log M)` with index), Hash Join (`O(N + M)` memory-bound), Sort-Merge (`O(N log N + M log M)` or `O(N + M)` if pre-sorted).',
            'Reading `EXPLAIN ANALYZE`: check actual vs planned rows, loop multipliers, and temp disk spills.',
          ],
          examples: [
            {
              title: 'Reading a slow vs optimized plan conceptually',
              body: 'Joining `orders (5M rows)` and `customers (200k rows)` filtered to `customers.country = \'IN\' AND orders.total > 5000`.',
              code: `Unoptimized logical order:
  Filter(country='IN' AND total>5000) -> Join(5M x 200k)   // giant intermediate!

Optimized pushed-down plan:
  Hash Join (orders.customer_id = customers.id)
    -> Build Hash: Index Scan on customers (country='IN')   // ~20k rows
    -> Probe:      Bitmap/Index Scan orders (total>5000)    // ~80k rows`,
              language: 'text',
              explanation:
                'Filtering before joining shrinks both inputs dramatically, keeping the hash table completely in RAM instead of spilling to temp files.',
            },
          ],
          practiceTask:
            'Rewrite a slow correlated subquery `SELECT * FROM emp e WHERE salary > (SELECT AVG(salary) FROM emp WHERE dept_id = e.dept_id)` using a CTE/window function or grouped join and compare its execution shape.',
          commonMistakes: [
            'Assuming an `Index Scan` is always faster than a `Seq Scan`; fetching >15–20% of a table causes random disk jumps that lose to sequential prefetching.',
            'Ignoring huge gaps between `estimated rows` and `actual rows` (fixed by running `ANALYZE` to refresh planner stats).',
          ],
          quickRevision: [
            'Name the three physical join algorithms and when each wins.',
            'Why does pushing a `WHERE` filter below a join reduce memory usage?',
            'What does a `SELECT *` query prevent the planner from using on a covering index?',
          ],
          completionTask:
            'Map each of 3 scenarios (tiny lookup + indexed table; huge unsorted equi-join; huge pre-indexed sorted join) to its optimal physical join algorithm.',
          refLessonId: 'csf-dbms-query-optimization',
          resources: [
            { type: 'lesson', label: 'Query Optimization', refId: 'csf-dbms-query-optimization' },
            { type: 'lesson', label: 'Joins, GROUP BY & HAVING', refId: 'les-sql-joins' },
          ],
        },
        {
          id: 'lp-s05-d23',
          orderIndex: 10,
          dayNumber: 23,
          title: 'SQL vs NoSQL, CAP Theorem & Replication/Sharding',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Compare relational and NoSQL data models, apply the CAP theorem correctly during network partitions, and differentiate replication from sharding.',
          explanation:
            'When a single database node hits its CPU, RAM, or disk ceiling, teams scale out along two axes: **replication** copies the *same* data across multiple nodes to add fault tolerance and read capacity (leader–follower or multi-leader), whereas **sharding** (horizontal partitioning) slices *distinct* subsets of rows across nodes by a shard key (hash, range, or directory) to scale writes and total storage. Whenever data spans networked machines, the **CAP theorem** applies: during a network **P**artition, a distributed store must choose between strong **C**onsistency (rejecting writes/reads on the isolated side to avoid stale data) and **A**vailability (serving potentially stale responses on both sides). Relational SQL databases shine with strict schemas, complex joins, and multi-row ACID transactions, while NoSQL families—document, key-value, wide-column, and graph—trade joins or strict schemas for flexible aggregates and horizontal write scale.',
          keyConcepts: [
            'Replication (copies for HA + read scale) vs Sharding (disjoint partitions for write + storage scale).',
            'CAP rule: network partitions (`P`) are inevitable in real networks, so the practical design choice is `CP` vs `AP`.',
            'Replication lag: synchronous replication hurts write latency; asynchronous risks losing unshipped writes on leader failure.',
            'NoSQL family match: Key-Value (sessions/cache), Document (catalogs/CMS), Wide-Column (time-series/telemetry), Graph (social/fraud hops).',
          ],
          examples: [
            {
              title: 'Consistent shard sizing check (Hash vs Range sharding)',
              body: 'Suppose a chat app stores 12 TB of messages across 6 shards (2 TB each). Compare sharding by `user_id` hash vs `created_at` date range.',
              code: `Range by created_at:
  Shard 1 (2024): idle, cold | Shard 6 (Today): 100% of writes! (Hot-shard bottleneck!)

Hash(user_id) mod 6:
  Writes spread evenly across all 6 shards.
  Trade-off: time-range analytics across all users must scatter-gather all 6 shards.`,
              language: 'text',
              explanation:
                'Pick your shard key around the dominant write and point-read query pattern, avoiding monotonically increasing keys unless writes are intentionally bucketed.',
            },
          ],
          practiceTask:
            'Choose SQL vs Document vs Key-Value vs Graph plus `CP` vs `AP` for: (a) banking ledger transfers, (b) shopping cart cache, and (c) 3-hop fraud-ring detection.',
          commonMistakes: [
            'Claiming a distributed database can pick `CA` (no partitions); real WAN/LAN links always experience packet loss or splits.',
            'Confusing vertical scaling (bigger machine) with horizontal sharding (multiple machines splitting key space).',
          ],
          quickRevision: [
            'State the exact difference between replication and sharding.',
            'During a network partition, what does a CP system sacrifice to stay consistent?',
            'Why does monotonically increasing `created_at` make a poor write-shard key?',
          ],
          completionTask:
            'Create a 4-row table mapping Key-Value, Document, Wide-Column, and Graph databases to their strengths, trade-offs, and one ideal workload.',
          refLessonId: 'csf-dbms-sql-vs-nosql',
          resources: [
            { type: 'lesson', label: 'SQL Vs NoSQL', refId: 'csf-dbms-sql-vs-nosql' },
            { type: 'lesson', label: 'CAP Theorem', refId: 'csf-dbms-cap-theorem' },
            { type: 'lesson', label: 'Sharding Vs Replication', refId: 'csf-dbms-sharding-vs-replication' },
          ],
        },
        {
          id: 'lp-s05-d24',
          orderIndex: 11,
          dayNumber: 24,
          title: 'DBMS Revision & Schema Design Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Synthesize ER modeling, 3NF/BCNF decomposition, ACID isolation, B+ tree indexing, and distributed trade-offs in a timed capstone design review.',
          explanation:
            'This checkpoint ties together the entire storage stack from business requirements down to disk pages. Start by thinking like a data architect: list the entities and cardinalities of a ride-sharing or library-lending platform, identify candidate keys and functional dependencies, normalize out every partial and transitive anomaly, and verify lossless joins. Next step into a concurrency reviewer’s shoes: pick the lowest SQL isolation level that prevents double-booking a seat or overdrawing a wallet, and verify which B+ tree composite indexes cover the hottest reads without crippling write throughput. Finally, test your recall under exam timing using Launchpad’s Database Basics question bank so definitions, normal forms, and ACID trade-offs stay automatic.',
          keyConcepts: [
            'End-to-end checklist: ER → DDL + constraints → 3NF/BCNF check → transactional isolation → indexing → scale plan.',
            'Spot-the-bug drills: missing FK indexes, `LEFT JOIN` filtered in `WHERE` turning into `INNER JOIN`, non-atomic columns.',
            'Serializability precedence graph + B+ tree fan-out height verification.',
            'Choosing `READ COMMITTED` + `SELECT ... FOR UPDATE` vs `SERIALIZABLE` for seat booking.',
          ],
          examples: [
            {
              title: 'Preventing double-booking of a single movie seat',
              body: 'Two users press "Pay" simultaneously for Seat A12 of Show 77. A naïve `SELECT` followed by `INSERT` under `READ COMMITTED` allows both to pass!',
              code: `-- Defense in depth: schema constraint + atomic booking transaction
CREATE UNIQUE INDEX uniq_show_seat ON tickets(show_id, seat_code)
  WHERE status IN ('HELD', 'PAID');

BEGIN;
  INSERT INTO tickets (show_id, seat_code, user_id, status)
  VALUES (77, 'A12', 901, 'HELD');
  -- Second concurrent caller hits unique-key violation immediately!
COMMIT;`,
              language: 'sql',
              explanation:
                'Database uniqueness constraints guarantee mutual exclusion at the storage layer even when dozens of stateless API replicas race simultaneously.',
            },
          ],
          practiceTask:
            'Complete a 3-part assessment: (1) Design a 3NF schema + 2 indexes for a food-delivery app; (2) Solve 15 questions in Launchpad Database Basics (61–70); (3) Prove whether `R1(A,B), R2(B,C)` is lossless if `B → C`.',
          commonMistakes: [
            'Relying on application-level `if (!exists) insert()` checks instead of a database `UNIQUE` constraint to stop race duplicates.',
            'Forgetting to index foreign-key columns, turning parent deletes and child joins into full table scans.',
          ],
          quickRevision: [
            'Walk through the 5 steps from an ambiguous feature prompt to an indexed 3NF schema.',
            'Name one scenario where Strict 2PL beats optimistic checks and one where MVCC wins.',
            'How does a partial unique index solve soft-deleted or released seat holds cleanly?',
          ],
          completionTask:
            'Finish the Database Basics (61–70) quiz bank and record your 3 weakest DBMS topics for a quick 10-minute review pass.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Normalization, Transactions & B+ Tree Indexing', refId: 'les-cs-dbms' },
            { type: 'aptitude', label: 'Practice Database Basics (61–70)', refId: 'Database Basics (61–70)' },
            { type: 'lesson', label: 'CTEs & Window Functions', refId: 'les-sql-window' },
          ],
        },
      ],
    },
    {
      id: 'mod-s05-cn',
      orderIndex: 2,
      title: 'Computer Networks',
      dayRange: 'Days 25–36',
      summary:
        'OSI/TCP-IP layering, performance metrics, error detection, MAC/ARP, IPv4/NAT, CIDR subnetting, routing algorithms, TCP/UDP internals, DNS/HTTP/TLS, and security diagnostics.',
      estimatedMinutes: 675,
      assessmentNote:
        'Complete Day 36 Networks Checkpoint: CIDR subnet allocation, CRC division check, TCP handshake/windowing trace, and Computer Networks (71–80) drill.',
      lessons: [
        {
          id: 'lp-s05-d25',
          orderIndex: 0,
          dayNumber: 25,
          title: 'OSI Model, TCP/IP Stack & Encapsulation',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Map protocols and PDUs across all 7 OSI layers and 4/5 TCP-IP layers, and trace header encapsulation and decapsulation end-to-end.',
          explanation:
            'Sending a message across the global internet involves radically different tasks—from turning bits into radio waves to encrypting HTTP payloads—so engineers split networking into independent layers where each layer only relies on the interface directly beneath it. The theoretical **OSI model** lists 7 layers (Physical, Data Link, Network, Transport, Session, Presentation, Application), whereas the practical **TCP/IP model** condenses the top three into Application and pairs Physical + Data Link into Network Access (Link). As data travels downward from a browser to the wire, each layer wraps the payload in its own header (encapsulation): Application produces **data**, Transport adds TCP/UDP ports to form a **segment** (or datagram), Network adds IP addresses to form a **packet**, Data Link adds MAC addresses plus a trailer checksum to form a **frame**, and Physical encodes raw **bits**. Routers peel up to Layer 3; switches inspect Layer 2.',
          keyConcepts: [
            'PDU names per layer: Data (L7–5) → Segment/Datagram (L4) → Packet (L3) → Frame (L2) → Bits (L1).',
            'Encapsulation adds headers moving down the sender stack; decapsulation strips and validates them moving up.',
            'Layer mapping: OSI L5–L7 correspond to TCP/IP Application; L4 = Transport; L3 = Internet; L1–L2 = Link.',
            'Hop-by-hop MAC addresses change at every router, while end-to-end IP addresses stay constant (absent NAT).',
          ],
          examples: [
            {
              title: 'Encapsulation envelope for an HTTPS GET request',
              body: 'Each nested wrapper enables a specific network device to do its job without parsing inner payloads.',
              code: `[Eth Hdr (MAC src->next hop)] [IP Hdr (IP src->dst)] [TCP Hdr (ports, seq)] [TLS + HTTP GET] [Eth FCS Trailer]
  <-- Layer 2: Frame -->       <-- Layer 3: Packet --> <-- L4: Segment -->  <-- L7 Data -->`,
              language: 'text',
              explanation:
                'When a router forwards this frame onto the next link, it strips the old Ethernet header/trailer, decrements IP TTL, and wraps the packet in a brand-new Ethernet header.',
            },
          ],
          practiceTask:
            'Assign each item to its primary OSI layer: Ethernet MAC, HTTPS, IPv4, TCP, RJ-45 copper cable, ARP, DNS, and TLS cipher negotiation.',
          commonMistakes: [
            'Thinking IP addresses change at every intermediate router hop; only Layer 2 MAC addresses change hop-by-hop (NAT is a deliberate edge exception).',
            'Confusing Protocol Data Unit (PDU) names—calling a TCP unit a frame or an Ethernet unit a packet.',
          ],
          quickRevision: [
            'List all 7 OSI layers from bottom (L1) to top (L7) alongside their PDU names.',
            'Which layer’s header does a standard Layer 2 Ethernet switch read and leave untouched?',
            'Name one real protocol that sits between Layer 2 and Layer 3 (hint: ARP).',
          ],
          completionTask:
            'Trace an email moving from sender L7 down to L1, through one router (up to L3 and back to L1), and up to receiver L7.',
          refLessonId: 'csf-cn-osi-model',
          resources: [
            { type: 'lesson', label: 'OSI Model', refId: 'csf-cn-osi-model' },
            { type: 'lesson', label: 'TCP/IP Model', refId: 'csf-cn-tcp-ip-model' },
            { type: 'lesson', label: 'Protocol Stack & Encapsulation', refId: 'csf-cn-protocol-stack-encapsulation' },
            { type: 'aptitude', label: 'Practice Computer Networks (71–80)', refId: 'Computer Networks (71–80)' },
          ],
        },
        {
          id: 'lp-s05-d26',
          orderIndex: 1,
          dayNumber: 26,
          title: 'Physical Layer, Topologies & Performance Metrics',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Compute transmission delay, propagation delay, total latency, and bandwidth–delay product, while comparing transmission media and topologies.',
          explanation:
            'Network speed is not a single number; confusing **bandwidth** (pipe width in bits/second) with **latency** (travel delay in milliseconds) causes bad architecture decisions. Total one-way delay sums four components: **transmission delay** (`L / B`, time to push `L` bits onto the link at bandwidth `B`), **propagation delay** (`d / s`, time for a signal to cross distance `d` at wave speed `s`, roughly `2 × 10^8 m/s` in fiber/copper), **queuing delay**, and **processing delay**. Meanwhile, **throughput** measures actual good bits delivered per second under congestion and packet loss. On the physical side, fiber-optic cables beat twisted-pair copper on attenuation, EMI immunity, and distance, while topologies (Star, Mesh, Bus, Ring) balance cabling cost against single-point-of-failure resilience. Full mesh needs `n(n − 1) / 2` dedicated links.',
          keyConcepts: [
            'Formulas: `d_trans = L / B`, `d_prop = dist / speed`, `RTT = 2 * d_prop` (for tiny packets).',
            'Bandwidth–Delay Product (`B × RTT`) gives how many bits can be "in flight" simultaneously inside the pipe.',
            'Media comparison: fiber optic (light, highest distance/bandwidth) vs copper Cat6 (affordable LAN) vs Wi-Fi (shared half-duplex RF).',
            'LAN (high-speed local ownership) vs WAN (leased/global carrier links); Star (hub/switch SPOF) vs Mesh (`n(n-1)/2` links).',
          ],
          examples: [
            {
              title: 'Verified delay calculation over a 2,000 km fiber link',
              body: 'Send a 1,500-byte packet (`12,000 bits`) over a 10 Mbps link spanning 2,000 km at signal speed `2 × 10^8 m/s`.',
              code: `Packet size L = 1500 * 8 = 12,000 bits
Bandwidth   B = 10 * 10^6 bps
d_trans = 12,000 / (10 * 10^6) = 0.0012 s = 1.2 ms

Distance    d = 2,000 km = 2 * 10^6 m
d_prop  = (2 * 10^6) / (2 * 10^8) = 0.01 s = 10.0 ms

Total one-way delay (ignoring queue/proc) = 1.2 + 10.0 = 11.2 ms
RTT (tiny reply) ~ 20 ms`,
              language: 'text',
              explanation:
                'Upgrading bandwidth from 10 Mbps to 100 Mbps shrinks `d_trans` to 0.12 ms, yet `d_prop` stays locked at 10.0 ms by physics!',
            },
          ],
          practiceTask:
            'Calculate the Bandwidth–Delay Product (in KB) for a 100 Mbps link with an RTT of 40 ms, and compute how many links a 6-node full mesh topology requires.',
          commonMistakes: [
            'Mixing bytes and bits (`1500 B` vs `12,000 bits`) when dividing by Mbps/Gbps bandwidth.',
            'Thinking higher ISP bandwidth eliminates ping lag on transoceanic calls; propagation distance dominates RTT.',
          ],
          quickRevision: [
            'Distinguish bandwidth, throughput, and latency using a water-pipe analogy.',
            'Why does a 1 Gbps upgrade barely improve a 1-byte ping across continents?',
            'How many links are needed in a full-mesh network of 10 routers? (Answer: `10 × 9 / 2 = 45`.)',
          ],
          completionTask:
            'Verify BDP = `100e6 * 0.04 / 8 = 500,000 bytes` (~488.3 KiB) and 6-node mesh = 15 links.',
          refLessonId: 'csf-cn-latency-bandwidth-throughput',
          resources: [
            { type: 'lesson', label: 'Latency, Bandwidth, Throughput', refId: 'csf-cn-latency-bandwidth-throughput' },
            { type: 'lesson', label: 'Transmission Media', refId: 'csf-cn-transmission-media' },
            { type: 'lesson', label: 'Network Topologies', refId: 'csf-cn-network-topologies' },
            { type: 'lesson', label: 'LAN Vs WAN', refId: 'csf-cn-lan-vs-wan' },
          ],
        },
        {
          id: 'lp-s05-d27',
          orderIndex: 2,
          dayNumber: 27,
          title: 'Data Link Layer: Error Detection & Flow Control',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Verify single-bit parity, Internet checksum, and CRC polynomial division, and calculate link utilization for Stop-and-Wait vs Sliding Window ARQ.',
          explanation:
            'Real copper wires and Wi-Fi channels flip bits due to electrical interference, so the Data Link Layer groups bits into frames and appends redundant check bits before forwarding them upward. Single parity catches any odd number of bit flips yet misses two simultaneous flips; the **Cyclic Redundancy Check (CRC)** used in Ethernet treats bitstrings as binary polynomials modulo 2 (XOR without carries), appending `r` remainder bits from dividing by a degree-`r` generator polynomial so burst errors vanish almost completely. Once corrupted frames are dropped, flow-control ARQ protocols prevent a fast sender from drowning a slow receiver: **Stop-and-Wait** allows only 1 frame in flight (efficiency `1 / (1 + 2a)` where `a = d_prop / d_trans`), while **Go-Back-N** and **Selective Repeat** keep up to `W` frames pipelined in flight so long fat links stay saturated.',
          keyConcepts: [
            'Parity (odd error count only) vs 1’s-complement Checksum (TCP/UDP) vs CRC (strong burst-error detection via XOR mod-2 division).',
            'Hamming distance rule: detecting `d` bit errors requires `d_min >= d + 1`; correcting `t` errors requires `d_min >= 2t + 1`.',
            'Stop-and-Wait efficiency `eta = 1 / (1 + 2a)`, where `a = d_prop / d_trans`.',
            'Go-Back-N (`W_max = 2^k − 1`, receiver buffer = 1) vs Selective Repeat (`W_max = 2^(k−1)`, receiver buffer = W).',
          ],
          examples: [
            {
              title: 'Verified CRC binary division (XOR, no borrow)',
              body: 'Dataword `110101`, Generator `G = 1011` (degree `r = 3`, so append three `0`s → `110101000`).',
              code: `Dividend: 110101000  Divisor: 1011
i=0: 1101 ^ 1011 = 0110 -> 011001000
i=1: 1100 ^ 1011 = 0111 -> 001111000
i=2: 1111 ^ 1011 = 0100 -> 000100000
i=3: 1000 ^ 1011 = 0011 -> 000001100
i=4: leading bit is 0 -> skip
i=5: 1100 ^ 1011 = 0111 -> 000000111  (Remainder = 111)

Transmitted Frame: 110101 + 111 = 110101111`,
              language: 'text',
              explanation:
                'Receiver divides 110101111 by 1011 using XOR (steps end with 1011 ^ 1011 = 0000), yielding remainder 000 and confirming zero detected bit errors.',
            },
          ],
          practiceTask:
            'Re-run the CRC verification by dividing the transmitted frame `data + remainder` by `1011` using XOR and confirm the remainder is strictly `000`.',
          commonMistakes: [
            'Performing normal subtraction with borrows instead of bitwise XOR during CRC division.',
            'Setting Selective Repeat’s window size to `2^k − 1` instead of `2^(k−1)`, which causes old retransmitted frames to be confused with wrapped-around new frames.',
          ],
          quickRevision: [
            'What minimum Hamming distance is required to correct 1-bit errors?',
            'If `d_trans = 1 ms` and `d_prop = 4 ms`, what is Stop-and-Wait link efficiency? (`1 / (1 + 8) = 11.1%`.)',
            'Why does Selective Repeat need half the max window size of Go-Back-N for the same `k`-bit sequence number?',
          ],
          completionTask:
            'Divide your transmitted frame by `1011` confirming `000` remainder, and compute `W_opt` needed for 100% link utilization when `a = 4` (`1 + 2a = 9` frames).',
          refLessonId: 'csf-cn-error-detection',
          resources: [
            { type: 'lesson', label: 'Error Detection Methods', refId: 'csf-cn-error-detection' },
            { type: 'lesson', label: 'Flow Control Mechanisms', refId: 'csf-cn-flow-control' },
          ],
        },
        {
          id: 'lp-s05-d28',
          orderIndex: 3,
          dayNumber: 28,
          title: 'MAC Protocols, Switches, Routers & ARP',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Compare CSMA/CD and CSMA/CA, explain collision vs broadcast domains across Hub, Switch, and Router, and trace an ARP resolution.',
          explanation:
            'When multiple devices share one cable or Wi-Fi channel, Medium Access Control (MAC) protocols decide who speaks without garbling transmissions. Legacy half-duplex Ethernet used **CSMA/CD** (listen before talk, abort and apply binary exponential backoff upon collision), while wireless Wi-Fi cannot detect collisions while transmitting strongly, so it uses **CSMA/CA** with RTS/CTS reservations and link-layer ACKs. Network devices draw clear boundaries: a **Hub** (L1) blindly repeats bits out every port (1 collision domain, 1 broadcast domain); a **Switch** (L2) learns MAC-to-port mappings to forward frames selectively (1 collision domain *per port*, still 1 broadcast domain); a **Router** (L3) connects distinct IP subnets (breaking both collision and broadcast domains). Whenever a host knows the destination IP (or default gateway IP) on its local subnet but lacks its 48-bit MAC address, it broadcasts an **ARP Request** (`FF:FF:FF:FF:FF:FF`) and caches the unicast **ARP Reply**.',
          keyConcepts: [
            'CSMA/CD (wired Ethernet, detect + backoff) vs CSMA/CA (Wi-Fi, avoid via IFS + RTS/CTS + ACK; hidden node problem).',
            'Hub (L1: 1 CD, 1 BD) vs Switch (L2: N CDs, 1 BD) vs Router (L3: separate CD & BD per interface).',
            'Switch self-learning table: records `(src_MAC, ingress_port)` on arrival; floods unknown unicast and broadcasts.',
            'ARP resolves IPv4 → MAC locally inside one broadcast domain; cached temporarily in the OS ARP table.',
          ],
          examples: [
            {
              title: 'ARP resolution when Host A sends to a remote server',
              body: 'Host A (`192.168.1.10`) wants to reach `93.184.216.34`, which is outside `/24`. Notice Host A does NOT ARP for `93.184.216.34`!',
              code: `1) Subnet mask check: 93.184.216.34 is remote -> send to default gateway 192.168.1.1.
2) ARP Request (L2 broadcast FF:FF:FF:FF:FF:FF):
   "Who has 192.168.1.1? Tell 192.168.1.10"
3) ARP Reply (L2 unicast from Router):
   "192.168.1.1 is at AA:BB:CC:DD:EE:01"
4) Host A encapsulates frame with dst MAC = Router's MAC, dst IP = 93.184.216.34.`,
              language: 'text',
              explanation:
                'Confusing the target of the ARP request (gateway IP vs final server IP) is one of the most frequent networking interview mistakes.',
            },
          ],
          practiceTask:
            'Count the collision domains and broadcast domains in a LAN with 2 hubs connected to 2 ports of a 4-port switch, whose remaining port links to a router interface.',
          commonMistakes: [
            'Claiming a host sends an ARP broadcast across the internet to learn a remote website’s MAC address; ARP never crosses a Layer 3 router.',
            'Saying a Layer 2 switch breaks broadcast domains; switches separate collision domains only (VLANs or routers split broadcast domains).',
          ],
          quickRevision: [
            'Why can Wi-Fi not simply copy Ethernet’s CSMA/CD collision detection?',
            'What solves the Wi-Fi hidden-terminal problem?',
            'How does a switch populate its CAM/MAC forwarding table without manual configuration?',
          ],
          completionTask:
            'Verify your topology count: 1 broadcast domain total, and 3 collision domains (Hub 1 segment, Hub 2 segment, and Switch-to-Router link).',
          refLessonId: 'csf-cn-mac-protocols',
          resources: [
            { type: 'lesson', label: 'MAC Protocols (CSMA/CD, CSMA/CA)', refId: 'csf-cn-mac-protocols' },
            { type: 'lesson', label: 'Hub Vs Switch Vs Router', refId: 'csf-cn-hub-switch-router' },
            { type: 'lesson', label: 'ARP', refId: 'csf-cn-arp' },
          ],
        },
        {
          id: 'lp-s05-d29',
          orderIndex: 4,
          dayNumber: 29,
          title: 'IPv4 Addressing, Private Ranges & NAT',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Read 32-bit IPv4 addresses, recall RFC 1918 private ranges and special addresses, and explain how NAT/PAT conserves public IPv4 space.',
          explanation:
            'IPv4 addresses are 32-bit integers split into four 8-bit octets (`0–255`), yielding roughly 4.3 billion total addresses—far fewer than the tens of billions of phones, laptops, and sensors online today. To survive IPv4 exhaustion until IPv6 adoption finishes, RFC 1918 reserves three private address blocks freely reusable inside any home or office LAN (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), alongside special blocks such as loopback (`127.0.0.0/8`) and link-local APIPA (`169.254.0.0/16`). Because private IPs are unroutable on the public internet, edge routers run **Network Address Translation (NAT)**—specifically **PAT (Port Address Translation / NAPT)**—rewriting each outbound packet’s `(private_IP, src_port)` into `(public_IP, unique_nat_port)` and recording the mapping in a state table so returning server replies route back to the right laptop.',
          keyConcepts: [
            'IPv4 header essentials: src IP, dst IP, TTL (prevents routing loops), Protocol (6=TCP, 17=UDP), Header Checksum.',
            'Private RFC 1918 ranges: `10.0.0.0/8`, `172.16.0.0/12` (172.16–172.31), `192.168.0.0/16`.',
            'Special addresses: `127.0.0.1` loopback, `0.0.0.0` unspecified/default, `255.255.255.255` limited broadcast, `169.254.x.x` APIPA.',
            'PAT lets thousands of internal hosts share one public IPv4 via distinct ephemeral Layer 4 ports.',
          ],
          examples: [
            {
              title: 'NAT/PAT translation table tracking two LAN laptops',
              body: 'Both laptops open HTTPS (port 443) to `142.250.190.78` using the same local source port `51200`.',
              code: `Outbound Packet         NAT Translation Table Mapping            Public Wire Packet
192.168.1.10:51200  <-> (192.168.1.10:51200 | 203.0.113.5:40001) -> 203.0.113.5:40001
192.168.1.11:51200  <-> (192.168.1.11:51200 | 203.0.113.5:40002) -> 203.0.113.5:40002`,
              language: 'text',
              explanation:
                'When replies arrive at `203.0.113.5:40002`, the router rewrites destination back to `192.168.1.11:51200` and recomputes IP/TCP checksums.',
            },
          ],
          practiceTask:
            'Classify whether each IP is Public, Private (RFC 1918), Loopback, or Link-Local: `172.32.0.5`, `172.20.4.9`, `169.254.12.1`, `10.255.0.1`, `127.0.5.1`, `192.169.1.1`.',
          commonMistakes: [
            'Classifying `172.32.x.x` or `192.169.x.x` as private—RFC 1918 stops strictly at `172.31.255.255` and `192.168.255.255`.',
            'Treating NAT as a complete firewall substitute; while unsolicited inbound connections drop without port forwarding, NAT does not inspect malicious payloads or authenticate peers.',
          ],
          quickRevision: [
            'Memorize the exact upper bounds of all three RFC 1918 private blocks.',
            'What IPv4 header field prevents a packet caught in a routing loop from circulating forever?',
            'Why does PAT inspect Layer 4 TCP/UDP ports even though NAT is commonly introduced under Layer 3?',
          ],
          completionTask:
            'Verify your 6 IP classifications (`172.32.0.5` and `192.169.1.1` are BOTH public!) and explain why IPv6’s 128-bit space removes the need for NAT.',
          refLessonId: 'csf-cn-ip-addressing',
          resources: [
            { type: 'lesson', label: 'IP Addressing (DETAILED)', refId: 'csf-cn-ip-addressing' },
            { type: 'lesson', label: 'NAT Working', refId: 'csf-cn-nat' },
          ],
        },
        {
          id: 'lp-s05-d30',
          orderIndex: 5,
          dayNumber: 30,
          title: 'Subnetting & CIDR Calculation Lab',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Calculate network address, broadcast address, usable host range, and VLSM subnet splits rapidly from any CIDR `/prefix` notation.',
          explanation:
            'Classful addressing (`/8`, `/16`, `/24`) wasted millions of addresses whenever a company needed 500 IPs instead of 254 or 65,534. **Classless Inter-Domain Routing (CIDR)** replaced rigid classes with an explicit prefix length `/p`, meaning the top `p` bits identify the network and the remaining `h = 32 − p` bits identify hosts inside it. Total addresses in a block equal `2^h`; usable host addresses equal `2^h − 2` (reserving the all-`0` host bits for the network ID and all-`1` host bits for the directed broadcast address). The **block size (increment)** in the interesting octet is simply `256 − mask_value` (equivalently `2^(bits remaining in that octet)`). Variable-Length Subnet Masking (**VLSM**) allocates the *largest* department subnet first down to the smallest point-to-point `/30` link so address space never fragments.',
          keyConcepts: [
            'Formulas: host bits `h = 32 − p`; total IPs = `2^h`; usable hosts = `2^h − 2` (special `/31` for RFC 3021 P2P links).',
            'Block size shortcut: for `/25..30`, octet increment = `2^(32 − p)` (128, 64, 32, 16, 8, 4).',
            'Network ID = IP bitwise-AND subnet mask; Broadcast = Network ID bitwise-OR wildcard mask.',
            'VLSM rule: always sort subnet requirements from largest to smallest before carving contiguous aligned blocks.',
          ],
          examples: [
            {
              title: 'Verified subnet split of `192.168.10.0/24` into four `/26` subnets',
              body: 'A `/26` prefix borrows 2 host bits (`h = 6`), giving `2^6 = 64` total IPs and `62` usable hosts per subnet, mask `255.255.255.192`.',
              code: `Subnet 1: 192.168.10.0/26   | Usable: .1  – .62  | Broadcast: .63
Subnet 2: 192.168.10.64/26  | Usable: .65 – .126 | Broadcast: .127
Subnet 3: 192.168.10.128/26 | Usable: .129– .190 | Broadcast: .191
Subnet 4: 192.168.10.192/26 | Usable: .193– .254 | Broadcast: .255

Quick check: given host 192.168.10.139/26 -> floor(139/64)*64 = 128 -> Subnet 3!`,
              language: 'text',
              explanation:
                'Every subnet starts on an exact multiple of 64, and `usable_count = 64 − 2 = 62` holds cleanly across all four blocks.',
            },
          ],
          practiceTask:
            'Allocate VLSM subnets from `10.0.5.0/24` for Engineering (100 hosts), Sales (50 hosts), Admin (25 hosts), and a router link (2 hosts). List CIDR, Network ID, usable range, and broadcast for each.',
          commonMistakes: [
            'Allocating a `/26` (62 usable hosts) when 63 hosts are required—forgetting the 2 reserved addresses forces you up to `/25` (126 usable).',
            'Placing a `/25` subnet at `.64` instead of a multiple of `128` (`.0` or `.128`), violating CIDR alignment.',
          ],
          quickRevision: [
            'Give usable hosts and dotted mask for `/24`, `/25`, `/26`, `/27`, `/28`, and `/30`.',
            'Which subnet contains `172.16.45.200/27`? (`200 / 32 = 6` → `192..223`, usable `193..222`.)',
            'Why must you sort VLSM requests largest-first?',
          ],
          completionTask:
            'Verify your VLSM plan uses `/25` (`.0–.127`), `/26` (`.128–.191`), `/27` (`.192–.223`), and `/30` (`.224–.227`), leaving `.228–.255` free.',
          refLessonId: 'csf-cn-subnetting-cidr',
          resources: [
            { type: 'lesson', label: 'Subnetting & CIDR (DETAILED)', refId: 'csf-cn-subnetting-cidr' },
          ],
        },
        {
          id: 'lp-s05-d31',
          orderIndex: 6,
          dayNumber: 31,
          title: 'Routing Algorithms: Distance Vector vs Link State',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Contrast Distance Vector (Bellman–Ford / RIP) with Link State (Dijkstra / OSPF) and BGP path-vector routing across autonomous systems.',
          explanation:
            'Routers forward packets using longest-prefix-match forwarding tables built by routing protocols. **Distance Vector** protocols (such as RIP) work like passing rumors to neighbors: each router shares its entire distance table only with immediate neighbors and updates routes using the Bellman–Ford equation `D_x(y) = min_v { c(x,v) + D_v(y) }`. It is simple but suffers slow convergence and the *count-to-infinity* loop problem when a link dies (partially mitigated by split horizon and poison reverse). **Link State** protocols (such as OSPF) broadcast local link costs to *every* router via flooded LSAs so each router independently builds the full topology graph and runs **Dijkstra’s shortest-path algorithm**, converging rapidly with zero routing loops. Across independent ISP networks (**Autonomous Systems**), **BGP** runs as a policy-based *path-vector* protocol advertising full AS paths to block inter-domain loops.',
          keyConcepts: [
            'Forwarding (data plane, per-packet lookup using longest prefix match) vs Routing (control plane, computing the table).',
            'Distance Vector (Bellman–Ford, neighbor gossip, count-to-infinity) vs Link State (Dijkstra, full map flood, fast convergence).',
            'Intra-AS IGPs (RIP, OSPF) vs Inter-AS EGP (BGP, policy-driven AS_PATH loop detection).',
            'Longest prefix match rule: if both `10.1.0.0/16` and `10.1.2.0/24` match `10.1.2.5`, pick `/24`.',
          ],
          examples: [
            {
              title: 'Longest-prefix-match forwarding lookup',
              body: 'A router receives a packet destined for `192.168.12.70` and checks its routing table.',
              code: `Entry A: 0.0.0.0/0         -> eth0 (default route, 0 bits matched)
Entry B: 192.168.0.0/16    -> eth1 (16 bits matched)
Entry C: 192.168.12.0/24   -> eth2 (24 bits matched)
Entry D: 192.168.12.64/26  -> eth3 (26 bits matched; range .64–.127)  <-- WINNER!`,
              language: 'text',
              explanation:
                'Routers never pick the *first* matching rule in the table—they always pick the *most specific* (longest CIDR prefix).',
            },
          ],
          practiceTask:
            'Trace a 3-node line `A —(1)— B —(1)— C` under Distance Vector when link `B–C` breaks, showing why naive exchanges bounce distances up (`C=3, 4, 5...`)—the count-to-infinity problem.',
          commonMistakes: [
            'Saying OSPF suffers from count-to-infinity; full topology flooding + Dijkstra prevents stale neighbor-echo loops.',
            'Thinking BGP always picks the lowest hop-count latency path; BGP prioritizes business peering policy and shortest AS-path length.',
          ],
          quickRevision: [
            'Pair RIP, OSPF, and BGP with their underlying algorithm family.',
            'What rule resolves overlapping CIDR entries in a router’s forwarding table?',
            'Why does the internet split routing into intra-AS and inter-AS (BGP) tiers?',
          ],
          completionTask:
            'Trace your count-to-infinity loop for 4 rounds and explain how Split Horizon with Poison Reverse stops the 2-node bounce.',
          refLessonId: 'csf-cn-routing-algorithms-protocols',
          resources: [
            { type: 'lesson', label: 'Routing Algorithms & Protocols', refId: 'csf-cn-routing-algorithms-protocols' },
          ],
        },
        {
          id: 'lp-s05-d32',
          orderIndex: 7,
          dayNumber: 32,
          title: 'Transport Layer: TCP vs UDP & Well-Known Ports',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Contrast TCP’s reliable byte-stream guarantees with UDP’s lightweight datagrams and recall essential well-known port numbers and socket 5-tuples.',
          explanation:
            'IP moves packets from *host to host* on a best-effort basis—packets can arrive out of order, duplicated, corrupted, or vanish entirely. The Transport Layer adds **process-to-process** multiplexing using 16-bit port numbers (`0–65535`), identifying every active connection by a socket tuple. **TCP** provides a reliable, ordered, connection-oriented byte stream with sequence numbers, ACKs, retransmissions, flow control, and congestion control—ideal for HTTPS, SSH, email, and database clients. **UDP** skips handshakes, reordering, and retransmission, delivering discrete datagrams with a tiny 8-byte header (versus TCP’s 20–60 bytes)—ideal for real-time VoIP, gaming, live video, DNS queries, and QUIC/HTTP-3 where dropping a late packet beats stalling the entire stream (head-of-line blocking).',
          keyConcepts: [
            'Connection demultiplexing 4-tuple (TCP): `(src_IP, src_port, dst_IP, dst_port)` (+ protocol = 5-tuple).',
            'Port ranges: well-known (`0–1023`), registered (`1024–49151`), ephemeral/dynamic (`49152–65535`).',
            'Core ports: FTP (20/21), SSH (22), SMTP (25), DNS (53), DHCP (67/68), HTTP (80), POP3 (110), IMAP (143), HTTPS (443).',
            'TCP is a *byte stream* (no message boundaries!), whereas UDP preserves *datagram boundaries*.',
          ],
          examples: [
            {
              title: 'Why TCP applications must frame their own messages',
              body: 'A client calls `send("HELLO")` and `send("WORLD")` back-to-back over TCP. The receiver might read `"HELLOWOR"` then `"LD"` in two calls.',
              code: `UDP: send("HELLO") + send("WORLD") -> recv() #1 = "HELLO", recv() #2 = "WORLD"
TCP: send("HELLO") + send("WORLD") -> recv() #1 = "HELLOWOR", recv() #2 = "LD"
Fix: length-prefix ("5:HELLO5:WORLD") or delimiter ("HELLO\\nWORLD\\n")`,
              language: 'text',
              explanation:
                'TCP guarantees bytes arrive in exact order with no loss, NOT that each `recv()` matches one `send()`.',
            },
          ],
          practiceTask:
            'Pick TCP vs UDP (and justify head-of-line blocking vs reliability) for: (a) live multiplayer character position, (b) Git clone, (c) DNS A-record lookup, (d) SQL transaction.',
          commonMistakes: [
            'Assuming a single server port `443` can hold only one TCP client connection; the server distinguishes millions of clients via the full 4-tuple including client IP and ephemeral port.',
            'Thinking UDP is completely unprotected against bit errors; UDP still carries an optional (mandatory in IPv6) 16-bit checksum.',
          ],
          quickRevision: [
            'Compare TCP and UDP header sizes (minimum) and message-boundary behavior.',
            'Recall the default ports for SSH, DNS, HTTP, HTTPS, SMTP, and DHCP.',
            'How does UDP eliminate TCP head-of-line blocking for live voice calls?',
          ],
          completionTask:
            'Write a 6-row TCP vs UDP matrix and list 10 well-known ports from memory without checking notes.',
          refLessonId: 'csf-cn-tcp-vs-udp',
          resources: [
            { type: 'lesson', label: 'TCP Vs UDP', refId: 'csf-cn-tcp-vs-udp' },
            { type: 'lesson', label: 'Port Numbers', refId: 'csf-cn-port-numbers' },
          ],
        },
        {
          id: 'lp-s05-d33',
          orderIndex: 8,
          dayNumber: 33,
          title: 'TCP 3-Way Handshake, Flow & Congestion Control',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Trace TCP’s 3-way handshake, 4-way teardown (`TIME_WAIT`), sliding receive window (`rwnd`), and congestion window (`cwnd`) AIMD dynamics.',
          explanation:
            'Before sending a single byte of HTTP payload, TCP performs a **3-way handshake** (`SYN`, `SYN-ACK`, `ACK`) so both peers synchronize random initial sequence numbers (ISNs) and confirm two-way reachability. Closing gracefully takes a **4-way termination** (`FIN`/`ACK` in each direction) because TCP is full-duplex; the active closer waits in `TIME_WAIT` (`2 × MSL`) to absorb stray delayed packets and ensure the final ACK arrived. During transfer, TCP balances *two* distinct windows: **flow control** caps unacknowledged bytes at the receiver’s advertised `rwnd` (protecting a slow consumer’s buffer), while **congestion control** caps them at the sender’s estimated `cwnd` (protecting shared internet routers). Total in-flight data is bounded by `min(cwnd, rwnd)`. Congestion control ramps up exponentially in **Slow Start** until `ssthresh`, grows linearly in **Congestion Avoidance**, and slashes `cwnd` on timeout or triple duplicate ACKs (Fast Retransmit / Fast Recovery).',
          keyConcepts: [
            '3-way handshake: `SYN(seq=x)` → `SYN-ACK(seq=y, ack=x+1)` → `ACK(seq=x+1, ack=y+1)`.',
            '4-way teardown + `TIME_WAIT` purpose (prevent old duplicate segments corrupting a reused 4-tuple).',
            'In-flight limit = `min(cwnd, rwnd)` — Flow Control (receiver) vs Congestion Control (network).',
            'TCP Reno response: timeout → `ssthresh = cwnd/2`, `cwnd = 1 MSS`; 3 dup ACKs → `ssthresh = cwnd/2`, `cwnd = ssthresh` (half).',
          ],
          examples: [
            {
              title: 'Exact TCP sequence & ACK arithmetic',
              body: 'Client sends `SYN` with `seq = 1000`; server chooses `seq = 5000`. After handshake, client sends a 200-byte payload.',
              code: `C -> S: SYN, seq=1000
S -> C: SYN-ACK, seq=5000, ack=1001    (SYN consumes 1 phantom seq number)
C -> S: ACK, seq=1001, ack=5001        (Handshake complete: 1 RTT elapsed)
C -> S: DATA (200 bytes), seq=1001     (bytes 1001..1200)
S -> C: ACK, ack=1201                  (next expected byte index!)`,
              language: 'text',
              explanation:
                'TCP ACKs are *cumulative*: `ack=1201` means the server has safely received every contiguous byte up through `1200`.',
            },
          ],
          practiceTask:
            'Trace `cwnd` over 8 RTTs starting from `cwnd = 1 MSS`, `ssthresh = 8 MSS`, assuming 3 duplicate ACKs arrive when `cwnd = 10 MSS` (TCP Reno).',
          commonMistakes: [
            'Confusing flow control (`rwnd`, protects receiver RAM) with congestion control (`cwnd`, protects intermediate routers).',
            'Forgetting that `SYN` and `FIN` each consume exactly 1 sequence number even though they carry zero payload bytes.',
          ],
          quickRevision: [
            'Why is a 2-way handshake insufficient for reliable TCP setup?',
            'Why must the active closer linger in `TIME_WAIT` for `2 × MSL`?',
            'Contrast TCP Reno’s `cwnd` reset on a timeout vs on 3 duplicate ACKs.',
          ],
          completionTask:
            'Draw the 3-way handshake + 4-way teardown sequence diagram and verify your `cwnd` trace drops from 10 to `ssthresh = 5` (then 6, 7...).',
          refLessonId: 'csf-cn-tcp-handshake-termination',
          resources: [
            { type: 'lesson', label: 'TCP 3-Way Handshake & 4-Way Termination', refId: 'csf-cn-tcp-handshake-termination' },
            { type: 'lesson', label: 'TCP Flow & Congestion Control', refId: 'csf-cn-tcp-flow-congestion' },
          ],
        },
        {
          id: 'lp-s05-d34',
          orderIndex: 9,
          dayNumber: 34,
          title: 'DNS, DHCP & Application Layer Protocols',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Trace hierarchical DNS resolution with TTL caching, DHCP’s 4-step DORA lease, and contrast SMTP, IMAP, POP3, and FTP modes.',
          explanation:
            'Humans remember domain names, not IP addresses, and laptops need automatic network setup the instant they join Wi-Fi. **DHCP** automates host onboarding using the 4-message **DORA** broadcast/unicast exchange (**D**iscover → **O**ffer → **R**equest → **A**cknowledge), leasing an IP address, subnet mask, default gateway, and DNS resolver address. **DNS** then maps names to records across a distributed tree: your browser checks local cache and OS resolver, which queries a recursive resolver that walks Root (`.`) → TLD (`.com`/`.org`) → Authoritative nameserver, caching answers for `TTL` seconds to avoid hammering root servers. For email, **SMTP** pushes mail from client to server and server to server, whereas **IMAP** syncs folders across devices and **POP3** typically pulls mail to one client. Legacy **FTP** uniquely separates its control connection (port 21) from its data connection (port 20 active or ephemeral passive).',
          keyConcepts: [
            'DNS hierarchy: Browser/OS cache → Recursive resolver → Root → TLD → Authoritative server.',
            'Common DNS records: `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `MX` (mail), `TXT` (verification/SPF), `NS` (delegation).',
            'DHCP DORA flow (UDP ports 67 server, 68 client) delivers IP, mask, gateway, and DNS server.',
            'Mail & file: SMTP (push/send), IMAP (synced read), POP3 (download read), FTP Active vs Passive firewall friendliness.',
          ],
          examples: [
            {
              title: 'Recursive vs iterative DNS lookup walk',
              body: 'A cold lookup for `app.example.com` shows your laptop making 1 recursive query while the ISP resolver performs iterative hops.',
              code: `Client -> Recursive Resolver:  "Where is app.example.com?" (recursive)
Resolver -> Root (.):          referral -> .com TLD NS
Resolver -> TLD (.com):        referral -> example.com Auth NS
Resolver -> Auth (example.com): A = 203.0.113.42 (TTL = 300s)
Resolver -> Client:            203.0.113.42 (cached for 300s!)`,
              language: 'text',
              explanation:
                'DNS normally runs over UDP port 53 for single-packet speed, falling back to TCP port 53 for oversized responses (>512 B without EDNS0) or zone transfers.',
            },
          ],
          practiceTask:
            'Explain why an office firewall usually blocks FTP *Active* mode while allowing FTP *Passive* mode without extra inbound rules.',
          commonMistakes: [
            'Thinking DNS uses only UDP; large DNSSEC replies and zone transfers use TCP port 53.',
            'Saying SMTP is used to read email inside a phone inbox; SMTP sends/relays mail, while IMAP/POP3 retrieve it.',
          ],
          quickRevision: [
            'Spell out DHCP DORA and list the 4 core parameters a client receives.',
            'Distinguish `A`, `AAAA`, `CNAME`, and `MX` DNS records.',
            'Why does DNS cache responses according to TTL, and what downside does a 24-hour TTL create during server failover?',
          ],
          completionTask:
            'Draw the cold DNS lookup path plus DHCP DORA arrows with source/destination UDP ports annotated.',
          refLessonId: 'csf-cn-dns',
          resources: [
            { type: 'lesson', label: 'DNS (Domain Name System)', refId: 'csf-cn-dns' },
            { type: 'lesson', label: 'DHCP Process', refId: 'csf-cn-dhcp' },
            { type: 'lesson', label: 'Email Protocols', refId: 'csf-cn-email-protocols' },
            { type: 'lesson', label: 'FTP Modes', refId: 'csf-cn-ftp' },
          ],
        },
        {
          id: 'lp-s05-d35',
          orderIndex: 10,
          dayNumber: 35,
          title: 'HTTP/HTTPS, REST, Cookies vs Sessions & TLS Handshake',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Trace what happens from typing a URL to rendering HTTPS responses, contrast stateless HTTP with cookies/sessions, and explain the TLS hybrid handshake.',
          explanation:
            'The classic interview question—*"What happens when you type an HTTPS URL and hit Enter?"*—connects every layer we studied: DNS resolution → TCP 3-way handshake → **TLS handshake** → HTTP request/response! HTTP itself is **stateless** (each request carries everything the server needs) and evolved from HTTP/1.1 (persistent connections, text headers, head-of-line blocking) to HTTP/2 (binary multiplexed streams on 1 TCP connection) and HTTP/3 (QUIC over UDP eliminating TCP HoL blocking). To keep users logged in across stateless requests, servers issue opaque **session IDs** stored in `HttpOnly; Secure; SameSite` **cookies** (lookup state server-side) or signed stateless tokens. **HTTPS** wraps HTTP inside TLS using *hybrid cryptography*: slow **asymmetric** crypto (certificates + ECDHE key exchange) authenticates the server and derives a shared secret, then blazing-fast **symmetric** AEAD encryption (AES-GCM or ChaCha20) encrypts all actual HTTP bytes.',
          keyConcepts: [
            'HTTP evolution: 1.1 (text, sequential) → 2 (binary frames, multiplexed, HPACK) → 3 (QUIC over UDP, 0/1-RTT setup).',
            'Cookies (client-stored key/value sent automatically) vs Sessions (server-side state keyed by session cookie ID).',
            'TLS 1.3 handshake cuts setup to 1-RTT using ephemeral Diffie–Hellman (ECDHE) for Perfect Forward Secrecy.',
            'Hybrid crypto rule: asymmetric verifies identity & agrees keys; symmetric encrypts bulk traffic.',
          ],
          examples: [
            {
              title: 'Full HTTPS cold-connection RTT timeline (HTTP/1.1 vs TLS 1.3)',
              body: 'Every round trip adds physical propagation latency before the first HTML byte arrives.',
              code: `1) DNS Lookup (cache miss):             ~1+ RTT (often cached)
2) TCP 3-Way Handshake (SYN/SYN-ACK):   1 RTT (ACK carries TLS ClientHello!)
3) TLS 1.3 Handshake (ECDHE + Cert):    1 RTT (server confirms + derives key)
4) HTTP GET /index.html -> 200 OK:      1 RTT
Total after DNS = 3 RTTs  (vs 4 RTTs with older TLS 1.2!)`,
              language: 'text',
              explanation:
                'Notice how CDNs terminate TLS at edge PoPs physically close to the user, shrinking the RTT multiplying those 3 handshakes.',
            },
          ],
          practiceTask:
            'Walk aloud for 2 minutes answering: "What happens when I visit `https://api.example.com/profile`?"—hit DNS, ARP, IP routing, TCP, TLS 1.3, cookie auth, HTTP status code, and JSON render.',
          commonMistakes: [
            'Saying HTTPS encrypts the entire HTTP payload with RSA; RSA (or ECDSA) is only used for authentication/certificates while symmetric AES/ChaCha20 encrypts payloads.',
            'Forgetting cookie security flags (`HttpOnly` blocks JS XSS theft, `Secure` enforces HTTPS, `SameSite` defends against CSRF).',
          ],
          quickRevision: [
            'What problem does HTTP/2 solve over HTTP/1.1, and what remaining TCP problem does HTTP/3 fix?',
            'Explain Perfect Forward Secrecy (PFS) in one sentence.',
            'Contrast `401 Unauthorized` (unauthenticated) vs `403 Forbidden` (authenticated but lacking permission).',
          ],
          completionTask:
            'Annotate the three cookie flags (`HttpOnly`, `Secure`, `SameSite`) and explain which attack class each mitigates.',
          refLessonId: 'csf-cn-http-https',
          resources: [
            { type: 'lesson', label: 'HTTP/HTTPS', refId: 'csf-cn-http-https' },
            { type: 'lesson', label: 'SSL/TLS Handshake', refId: 'csf-cn-ssl-tls' },
            { type: 'lesson', label: 'Cookies Vs Sessions', refId: 'csf-cn-cookies-vs-sessions' },
            { type: 'lesson', label: 'REST API Principles', refId: 'csf-cn-rest-api' },
          ],
        },
        {
          id: 'lp-s05-d36',
          orderIndex: 11,
          dayNumber: 36,
          title: 'Network Security, Firewalls, VPN, Diagnostics & Checkpoint',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Distinguish symmetric/asymmetric cryptography, stateless vs stateful firewalls, and VPN tunnels, then diagnose live issues using CLI tools and pass the CN checkpoint.',
          explanation:
            'Closing out Computer Networks means securing links and troubleshooting when packets drop. **Symmetric encryption** (AES) uses one shared secret key for fast bulk data; **asymmetric encryption** (RSA/ECC) uses a public/private key pair for identity signatures and key exchange; cryptographic **hashes** (SHA-256) provide one-way tamper detection (integrity, never reversibility). At the perimeter, **stateless firewalls** filter packets solely on IP/port ACL rules, whereas **stateful firewalls** track active TCP handshakes so return replies pass automatically without opening arbitrary inbound ports. A **VPN** builds an encrypted Layer 3/4 tunnel across untrusted public networks so remote traffic stays private. Finally, every engineer relies on five diagnostics: `ping` (ICMP reachability/RTT), `traceroute` (TTL expiry hop map), `nslookup`/`dig` (DNS), `netstat`/`ss` (open sockets), and `curl -v` (HTTP + TLS inspection).',
          keyConcepts: [
            'CIA triad mapped to tools: Confidentiality (AES/TLS/VPN), Integrity (SHA-256/HMAC), Availability (redundancy/rate-limiting).',
            'Stateless ACL packet filter vs Stateful connection-tracking firewall vs L7 WAF/reverse proxy.',
            'Diagnostic toolkit: `ping`, `traceroute` (TTL=1,2,3...), `dig`/`nslookup`, `ss`/`netstat`, `curl -v`.',
            'Full Module 3 synthesis: OSI → Delay → CRC → ARP → CIDR → Routing → TCP → DNS/HTTP/TLS → Security.',
          ],
          examples: [
            {
              title: '5-step CLI triage runbook when a web API times out',
              body: 'Isolate the failing OSI layer from bottom to top instead of guessing blindly.',
              code: `1) dig api.example.com            # L7 DNS: does hostname resolve to right IP?
2) ping 203.0.113.42              # L3 ICMP: reachable? RTT normal or packet loss?
3) traceroute 203.0.113.42        # L3 Path: which intermediate hop drops/stalls?
4) ss -tulpn | grep 443           # L4 Local: is server process listening on :443?
5) curl -vk https://api.example.com/health   # L4–L7: TCP connect, TLS cert, HTTP code`,
              language: 'bash',
              explanation:
                'Testing layers in order pinpoints DNS typos, firewall blocks, expired TLS certs, and crashed backend listeners in under 60 seconds.',
            },
          ],
          practiceTask:
            'Complete the Networks Checkpoint: (1) Compute the CRC remainder for `1101101` with generator `G = 1011` and verify the transmitted frame yields `000`; (2) Solve 15 questions in Launchpad’s Computer Networks (71–80) bank; (3) Subnet `172.16.0.0/22` into four equal blocks.',
          commonMistakes: [
            'Assuming `ping` failure proves a server is offline; many cloud firewalls intentionally drop ICMP while serving HTTPS on 443 normally.',
            'Calling SHA-256 "encryption"; hashes are strictly one-way and cannot be decrypted back into plaintext.',
          ],
          quickRevision: [
            'How does `traceroute` discover every router IP between you and a destination?',
            'State the difference between encryption, hashing, and digital signatures.',
            'Check your mastery: divide `172.16.0.0/22` into four equal `/24` blocks (`.0`, `.1`, `.2`, `.3`).',
          ],
          completionTask:
            'Complete the Computer Networks (71–80) bank drill and verify your transmitted CRC frame for `1101101` mod `1011` leaves remainder `000`.',
          refLessonId: 'les-cs-cn',
          resources: [
            { type: 'lesson', label: 'TCP/UDP, DNS, HTTP/HTTPS & TLS', refId: 'les-cs-cn' },
            { type: 'lesson', label: 'Firewalls', refId: 'csf-cn-firewalls' },
            { type: 'lesson', label: 'VPN Basics', refId: 'csf-cn-vpn' },
            { type: 'lesson', label: 'Network Commands', refId: 'csf-cn-network-commands' },
            { type: 'lesson', label: 'Cryptography Basics', refId: 'csf-cn-cryptography-basics' },
            { type: 'aptitude', label: 'Practice Computer Networks (71–80)', refId: 'Computer Networks (71–80)' },
          ],
        },
      ],
    },
    {
      id: 'mod-s05-oop',
      orderIndex: 3,
      title: 'Object-Oriented Programming',
      dayRange: 'Days 37–46',
      summary:
        'Classes, object memory layout, constructors, encapsulation, inheritance, runtime polymorphism, abstraction, multiple inheritance vs composition, SOLID principles, and core design patterns.',
      estimatedMinutes: 550,
      assessmentNote:
        'Complete Day 46 OOP Architecture Mini-Project designing a clean, extensible notification or parking-lot model following SOLID and Strategy/Factory patterns.',
      lessons: [
        {
          id: 'lp-s05-d37',
          orderIndex: 0,
          dayNumber: 37,
          title: 'Classes, Objects, Memory Layout & Constructors',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Distinguish class blueprints from heap-allocated object instances, trace constructor execution, and contrast shallow vs deep copying.',
          explanation:
            'A **class** is a compile-time blueprint defining the state (fields) and behavior (methods) of a concept—it consumes no per-instance memory until you instantiate it. An **object** is a concrete runtime instance carrying its own copy of instance fields (typically allocated on the heap in Java/Python or optionally on the stack in C++), while method bytecode lives once in class/code memory and receives an implicit `this` (or `self`) reference pointing to the calling instance. **Constructors** enforce a valid starting state the moment an object is born; once you declare a parameterized constructor, languages like Java and C++ stop generating a default zero-argument constructor automatically. Copying objects holding internal pointers or mutable lists requires choosing carefully between a **shallow copy** (copies references—mutations alias!) and a **deep copy** (recursively clones owned nested objects).',
          keyConcepts: [
            'Stack holds local reference variables; Heap holds dynamically allocated object instances and their fields.',
            'Default, parameterized, and copy constructors; constructor chaining (`this(...)`) eliminates duplicate validation.',
            'Static members belong to the class itself (shared across all instances) rather than each object.',
            'Shallow copy shares nested mutable references; deep copy isolates object graphs completely.',
          ],
          examples: [
            {
              title: 'Constructor validation & shallow-copy aliasing pitfall in Java',
              body: 'A `Playlist` constructed with a direct list reference leaks mutability if the caller edits the original list afterward.',
              code: `class Playlist {
  private final String name;
  private final List<String> tracks;

  Playlist(String name, List<String> tracks) {
    if (name == null || name.isBlank()) throw new IllegalArgumentException("name");
    this.name = name;
    this.tracks = new ArrayList<>(tracks); // defensive copy prevents aliasing
  }
}`,
              language: 'java',
              explanation:
                'Defensive copying inside the constructor guarantees external mutations to the input `List` cannot silently corrupt the `Playlist`.',
            },
          ],
          practiceTask:
            'Write a `Rectangle` class with width/height validation, a copy constructor, and a `static` counter tracking how many instances have been created.',
          commonMistakes: [
            'Expecting Java or C++ to auto-provide a no-arg constructor after defining `User(String name)` explicitly.',
            'Copying an object with `=` in Java/Python expecting a brand-new independent clone; `=` copies only the reference.',
          ],
          quickRevision: [
            'Where do local object references live vs the object bodies they point to in Java?',
            'What is the difference between a shallow copy and a deep copy?',
            'Why can a `static` method not access `this` or non-static instance fields directly?',
          ],
          completionTask:
            'Draw stack and heap boxes for two references pointing to one `Playlist` vs a cloned `Playlist` containing a separate `ArrayList`.',
          refLessonId: 'csf-oops-constructors',
          resources: [
            { type: 'lesson', label: 'Constructors In Java', refId: 'csf-oops-constructors' },
            { type: 'lesson', label: 'Object-Oriented Programming Guide', refId: 'guide-guide-object-oriented-programming' },
          ],
        },
        {
          id: 'lp-s05-d38',
          orderIndex: 1,
          dayNumber: 38,
          title: 'Encapsulation, Access Modifiers & Invariants',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Design strongly encapsulated classes that protect invariants via access modifiers and behavior-driven methods instead of naive getters/setters.',
          explanation:
            'Encapsulation is often reduced to "make fields `private` and add public getters and setters," yet that misses the entire point! If `BankAccount` exposes `setBalance(double amount)`, any caller can still set the balance to `-5000`—zero invariant protection has been gained. True **encapsulation** bundles data together with the *valid operations* that guard its invariants: hide `balance` behind `private`, refuse raw setters, and expose meaningful domain verbs such as `deposit(positiveAmount)` and `withdraw(amount)`. Access modifiers (`private`, package-private/default, `protected`, `public`) draw progressively wider visibility boundaries so internal representations (like storing cents as an `int` instead of `double`) can evolve freely without breaking downstream callers.',
          keyConcepts: [
            'Data hiding + invariant enforcement beats mechanical `getX()`/`setX()` wrappers.',
            'Visibility spectrum: `private` (class) < package/default < `protected` (subclasses + package) < `public` (global).',
            'Immutability (`final` fields, no mutators, defensive copies) gives effortless thread safety and simpler reasoning.',
            'Tell, Don’t Ask: instruct objects to execute domain actions instead of pulling out fields to mutate externally.',
          ],
          examples: [
            {
              title: 'Anemic setters vs invariant-preserving encapsulation',
              body: 'Compare raw balance mutation against guarded integer-cents domain methods.',
              code: `// Weak: callers can bypass rules
// account.setBalance(account.getBalance() - 500);

// Strong: invariants always hold
class BankAccount {
  private long balanceCents; // avoids floating-point rounding drift!
  public void withdraw(long cents) {
    if (cents <= 0) throw new IllegalArgumentException("must be > 0");
    if (cents > balanceCents) throw new IllegalStateException("insufficient funds");
    balanceCents -= cents;
  }
  public long getBalanceCents() { return balanceCents; }
}`,
              language: 'java',
              explanation:
                'Switching `balance` from `double` to `long balanceCents` is completely invisible to callers because the field stays private.',
            },
          ],
          practiceTask:
            'Refactor an anemic `Temperature` class with public `double celsius` into an immutable, encapsulated value object rejecting values below absolute zero (`-273.15°C`).',
          commonMistakes: [
            'Exposing internal mutable collections directly from a getter (`return this.items;`), letting callers call `.clear()` behind the class’s back.',
            'Confusing encapsulation (bundling & restricting access to protect invariants) with abstraction (hiding irrelevant complexity behind a simpler interface).',
          ],
          quickRevision: [
            'Why is blindly generating getters and setters for every field not real encapsulation?',
            'Order Java’s four access modifiers from narrowest to widest visibility.',
            'How does returning `Collections.unmodifiableList(...)` preserve class invariants?',
          ],
          completionTask:
            'Complete your `Temperature` value object and add `toFahrenheit()` and `toKelvin()` without exposing any mutable setter.',
          refLessonId: 'csf-oops-encapsulation',
          resources: [
            { type: 'lesson', label: 'Encapsulation', refId: 'csf-oops-encapsulation' },
          ],
        },
        {
          id: 'lp-s05-d39',
          orderIndex: 2,
          dayNumber: 39,
          title: 'Inheritance, Constructor Chaining & Liskov Pitfalls',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Model strict `IS-A` hierarchies, trace base-to-derived constructor/destructor chaining, and catch classic inheritance misuse like `Square extends Rectangle`.',
          explanation:
            'Inheritance allows a subclass to reuse and specialize the contract of a superclass, representing an **`IS-A`** relationship. When instantiating a derived object, constructors execute top-down from the base class to the child (`super(...)` must run first) so inherited invariants exist before child fields initialize; destructors in C++ unwind in reverse (child then base, requiring a `virtual` base destructor when deleting through a base pointer!). While inheritance looks like an easy shortcut for code reuse, deep hierarchies create fragile tight coupling: changing a base helper ripples unpredictably into dozens of subclasses. Worse, inheriting strictly for reuse breaks behavioral subtyping—a classic trap is making a mutable `Square` inherit from `Rectangle`, breaking code that expects `rect.setWidth(5); rect.setHeight(10);` to produce area `50`.',
          keyConcepts: [
            'Behavioral `IS-A` test: a subclass must be safely substitutable anywhere the superclass is expected.',
            'Construction order: Base → Derived (`super()` first). C++ destruction order: Derived → Base (`virtual ~Base()`!).',
            'Inheritance types: single, multilevel, hierarchical (and why Java disallows multiple class inheritance).',
            'Prefer shallow hierarchies; use `final`/`sealed` when subclassing would break internal assumptions.',
          ],
          examples: [
            {
              title: 'Why mutable Square extends Rectangle violates expectations',
              body: 'A client function works cleanly on any `Rectangle`, yet fails silently when passed a `Square`.',
              code: `void verifyArea(Rectangle r) {
  r.setWidth(5);
  r.setHeight(10);
  assert r.area() == 50; // PASSES for Rectangle, FAILS (100!) for Square!
}
// Fix: make both implement immutable Shape { int area(); }`,
              language: 'java',
              explanation:
                'Mathematical "is-a" does not automatically imply behavioral "is-a" once mutation enters the contract.',
            },
          ],
          practiceTask:
            'Spot the design flaw in `class Stack extends Vector` (a real legacy library mistake) and list two operations a caller can illegally run on that `Stack`.',
          commonMistakes: [
            'Forgetting to declare the base-class destructor `virtual` in C++, causing derived resources to leak during polymorphic `delete`.',
            'Using inheritance purely to share utility methods (such as `class UserService extends DatabaseHelper`) instead of composition.',
          ],
          quickRevision: [
            'In what order do constructors run in a 3-level hierarchy `A → B → C`?',
            'Why does a C++ polymorphic base class require a `virtual` destructor?',
            'Explain why `Stack extends ArrayList` breaks LIFO encapsulation.',
          ],
          completionTask:
            'Rewrite the `Rectangle`/`Square` hierarchy cleanly using a shared `Shape` interface with zero surprise side effects.',
          refLessonId: 'csf-oops-inheritance',
          resources: [
            { type: 'lesson', label: 'Inheritance', refId: 'csf-oops-inheritance' },
          ],
        },
        {
          id: 'lp-s05-d40',
          orderIndex: 3,
          dayNumber: 40,
          title: 'Polymorphism: Overloading vs Overriding & Vtables',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Contrast compile-time polymorphism (overloading) with runtime dynamic dispatch (overriding) and explain how vtables resolve calls under the hood.',
          explanation:
            'Polymorphism lets one unified call site trigger different behavior depending on the type involved. **Compile-time (static) polymorphism** covers method/operator overloading and templates/generics: the compiler resolves the exact function target solely from static parameter counts and types before the program ever runs (return type alone cannot overload a method). **Runtime (dynamic) polymorphism** arises through method overriding: a base-type reference holds a subclass instance (`Payment p = new CardPayment()`), and the runtime dispatches `p.charge()` to `CardPayment`’s override. Under the hood, C++ and JVMs implement dynamic dispatch using a **virtual method table (vtable)**: every class owns one table of method pointers, and every object carries a hidden pointer (`vptr`) to its class’s table, enabling `O(1)` lookup of the overridden method at runtime. Static methods, constructors, and private methods cannot be dynamically overridden because they bind statically to the declared reference type.',
          keyConcepts: [
            'Overloading (same name, different parameter list, compile-time) vs Overriding (same signature, subclass, runtime).',
            'Variable/static-method access binds to the *declared reference type* (hiding), NOT the runtime object type.',
            'Dynamic dispatch mechanism: hidden `vptr` per object → class `vtable` → jump to target implementation in `O(1)`.',
            'Always annotate `@Override` (Java) or `override` (C++) so typos become compile-time errors.',
          ],
          examples: [
            {
              title: 'Reference type vs runtime object type resolution',
              body: 'Predict what prints when a `Dog` object is held inside an `Animal` reference.',
              code: `class Animal {
  static String kind() { return "Animal"; }
  String speak() { return "..."; }
}
class Dog extends Animal {
  static String kind() { return "Dog"; }     // hides, does NOT override!
  @Override String speak() { return "Woof"; }
}

Animal a = new Dog();
a.speak(); // "Woof"   (dynamic dispatch on runtime object Dog)
a.kind();  // "Animal" (static binding on reference type Animal!)`,
              language: 'java',
              explanation:
                'Overriding obeys the runtime object; static methods and field accesses obey the compile-time declared type.',
            },
          ],
          practiceTask:
            'Explain what happens in C++ if `speak()` is NOT marked `virtual` on `Animal` and you call `Animal* a = new Dog(); a->speak();`—contrast with Java’s default.',
          commonMistakes: [
            'Attempting to overload two methods that differ *only* in their return type.',
            'Assuming Java `static` methods participate in runtime overriding; they are method-hidden instead.',
          ],
          quickRevision: [
            'Distinguish compile-time overloading from runtime overriding on binding time and signature rules.',
            'How does a `vtable` + `vptr` let a base pointer jump to the derived override in constant time?',
            'Why is calling an overridable method inside a base constructor dangerous?',
          ],
          completionTask:
            'Draw the `vptr` → `vtable` memory diagram for two `Shape` objects (`Circle` and `Triangle`) stored inside a `Shape[]` array.',
          refLessonId: 'csf-oops-polymorphism',
          resources: [
            { type: 'lesson', label: 'Polymorphism', refId: 'csf-oops-polymorphism' },
            { type: 'lesson', label: 'Method Overriding In Java', refId: 'csf-oops-method-overriding' },
          ],
        },
        {
          id: 'lp-s05-d41',
          orderIndex: 4,
          dayNumber: 41,
          title: 'Abstraction, Abstract Classes & Interfaces',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Decide accurately when to model contracts with an abstract class versus an interface and contrast abstraction with encapsulation.',
          explanation:
            'Abstraction strips away internal implementation noise so callers interact only with *what* a component does, not *how* it works—like pressing a car’s brake pedal without understanding hydraulic pressure cylinders. OOP exposes two primary abstraction tools: **abstract classes** and **interfaces**. An abstract class models a partial shared identity (`IS-A` family) and may hold mutable instance fields, constructors, protected helpers, and concrete template methods alongside abstract stubs; a subclass can extend only one abstract class in Java/C#. An **interface** defines a pure capability contract (`CAN-DO`, such as `Serializable`, `Comparable`, or `PaymentGateway`) that unrelated classes can adopt—and a single class may implement many interfaces. Modern Java/C# also allow `default` interface methods for backward-compatible evolution without adding instance state.',
          keyConcepts: [
            'Abstract class: shared state + constructors + partial implementation (single inheritance in Java).',
            'Interface: pure behavior contract (`CAN-DO`), no mutable instance fields, multiple implementation supported.',
            'Program to an interface (`List<String> x = new ArrayList<>()`), keeping call sites decoupled from concrete classes.',
            'Encapsulation hides data/details to guard invariants; abstraction exposes simplified essential contracts.',
          ],
          examples: [
            {
              title: 'Combining an interface contract with an abstract skeletal base',
              body: 'A payment engine accepts any `PaymentProcessor` while card processors reuse shared retry/logging logic.',
              code: `interface PaymentProcessor {
  Receipt charge(Money amount);
}
abstract class RetryableProcessor implements PaymentProcessor {
  private final int maxRetries;
  protected RetryableProcessor(int maxRetries) { this.maxRetries = maxRetries; }
  public final Receipt charge(Money amount) {
    // shared retry + audit template, delegating gateway call:
    return doGatewayCharge(amount);
  }
  protected abstract Receipt doGatewayCharge(Money amount);
}`,
              language: 'java',
              explanation:
                'Callers depend strictly on `PaymentProcessor`, while concrete gateways like `CardGateway` inherit shared orchestration without duplicating retries.',
            },
          ],
          practiceTask:
            'Choose Abstract Class vs Interface (with a 1-line justification) for: (a) `Comparable`, (b) `BaseHttpController` with shared auth/logging fields, (c) `Notifier` (Email/SMS/Slack), (d) `Shape` with color field.',
          commonMistakes: [
            'Creating an abstract class that contains zero fields and zero concrete methods—that should almost always be an interface.',
            'Trying to instantiate an abstract class or interface directly with `new`.',
          ],
          quickRevision: [
            'Can an abstract class declare a constructor even though you cannot call `new` on it directly?',
            'State 4 concrete differences between an abstract class and an interface in Java.',
            'Why should function parameters accept `List<T>` rather than `ArrayList<T>`?',
          ],
          completionTask:
            'Explain the Template Method synergy shown above: how `final charge()` enforces the retry flow while letting subclasses plug in `doGatewayCharge()`.',
          refLessonId: 'csf-oops-abstraction',
          resources: [
            { type: 'lesson', label: 'Abstraction', refId: 'csf-oops-abstraction' },
            { type: 'lesson', label: 'Abstract Classes In Java', refId: 'csf-oops-abstract-classes' },
            { type: 'lesson', label: 'Interfaces In Java', refId: 'csf-oops-interfaces' },
          ],
        },
        {
          id: 'lp-s05-d42',
          orderIndex: 5,
          dayNumber: 42,
          title: 'Multiple Inheritance, Diamond Problem & Composition',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain how the Diamond Problem creates ambiguity, contrast C++ virtual inheritance with Java interfaces, and apply "Favor Composition over Inheritance."',
          explanation:
            'When a class `D` inherits from both `B` and `C`, and both `B` and `C` inherit from a common ancestor `A`, memory layout and method lookup become ambiguous—the famous **Diamond Problem**. Does `D` contain two separate copies of `A`’s fields, and which version of `A.foo()` should run? C++ solves duplicated state with **virtual inheritance** (`class B : virtual public A`), whereas Java forbids multiple class inheritance altogether and allows multiple *interfaces* (requiring `D` to explicitly override conflicting `default` methods). Even better, the Gang of Four rule—**"Favor composition over inheritance"**—avoids diamond tangles completely by giving `D` private `HAS-A` references to helper components (`Engine`, `Battery`, `Logger`), enabling runtime swapping and zero fragile subclass coupling.',
          keyConcepts: [
            'Diamond Problem: duplicated grandparent state + ambiguous inherited method resolution.',
            'C++ uses `virtual` base inheritance; Java requires `InterfaceName.super.method()` when default methods clash.',
            'Association (uses), Aggregation (weak `HAS-A`, child survives parent), Composition (strong `HAS-A`, owned lifecycle).',
            'Composition enables runtime behavior swapping (e.g., changing a Duck’s `FlyBehavior` without redefining subclasses).',
          ],
          examples: [
            {
              title: 'Replacing rigid inheritance explosion with HAS-A composition',
              body: 'Instead of `FlyingSilentDuck`, `SwimQuackDuck`, `RubberNoFlyDuck` subclasses, compose orthogonal behaviors.',
              code: `interface PricingPolicy { Money compute(Money base); }

class Cart {
  private final PricingPolicy policy; // HAS-A composition
  Cart(PricingPolicy policy) { this.policy = policy; }
  Money total(Money subtotal) { return policy.compute(subtotal); }
}
// Swap RegularPricing, HolidayDiscount, or VIPPricing at runtime!`,
              language: 'java',
              explanation:
                'Adding a new `BlackFridayPricing` policy requires zero edits to `Cart` and creates zero combinatorial subclass explosion.',
            },
          ],
          practiceTask:
            'Classify the UML relationship (Composition vs Aggregation vs Association) for: (a) `House`–`Room`, (b) `Department`–`Professor`, (c) `Doctor`–`Patient`, (d) `Order`–`LineItem`.',
          commonMistakes: [
            'Assuming Java has zero diamond ambiguity; two interfaces defining the same `default` method force the implementing class to override and disambiguate it explicitly.',
            'Using "composition" and "aggregation" interchangeably when discussing ownership and deletion lifetime.',
          ],
          quickRevision: [
            'Describe both ambiguities caused by the Diamond Problem.',
            'Contrast Aggregation vs Composition using destruction lifetime.',
            'Why does composition scale far better than inheritance for 3 orthogonal feature axes?',
          ],
          completionTask:
            'Draw a 3×3 subclass explosion diagram vs a clean composed design with 3 interfaces.',
          refLessonId: 'csf-oops-multiple-inheritance',
          resources: [
            { type: 'lesson', label: 'Multiple Inheritance In Java', refId: 'csf-oops-multiple-inheritance' },
          ],
        },
        {
          id: 'lp-s05-d43',
          orderIndex: 6,
          dayNumber: 43,
          title: 'SOLID Principles Part 1: SRP, OCP & LSP',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Identify real violations of Single Responsibility, Open/Closed, and Liskov Substitution principles and refactor brittle code cleanly.',
          explanation:
            'The five SOLID principles turn raw OOP syntax into architectures that survive years of changing business requirements. **Single Responsibility (SRP)** states that a class should have only *one reason to change* (one actor/stakeholder)—a `ReportService` that calculates totals, renders PDFs, and emails SMTP mixes three unrelated change rates. **Open/Closed (OCP)** states that modules should be *open for extension, closed for modification*: adding a new discount rule or export format should plug in a new class behind an interface rather than reopening tested `if/else` chains. **Liskov Substitution (LSP)** demands that any subtype honor the base type’s behavioral contract—never throwing `UnsupportedOperationException` on inherited methods or silently weakening postconditions.',
          keyConcepts: [
            'SRP = one cohesive actor/reason to change (not "only one method").',
            'OCP = extend behavior via polymorphism/plugins instead of modifying stable switch-statements.',
            'LSP = subtypes never surprise callers (no stricter preconditions, no weaker postconditions, no surprise exceptions).',
            'Red-flag smells: god classes (2,000 lines), sprawling `type == ...` if-else chains, `instanceof` checks before calling a base method.',
          ],
          examples: [
            {
              title: 'Refactoring an OCP violation into extensible polymorphism',
              body: 'Every time marketing launches a new promo type, editing one giant `if/else` risks breaking existing checkout discounts.',
              code: `// Violates OCP: must edit this method for every new discount!
// if (type.equals("FLAT")) ... else if (type.equals("PERCENT")) ...

interface DiscountRule { long apply(long subtotalCents); }
class FlatDiscount implements DiscountRule {
  private final long off;
  FlatDiscount(long off) { this.off = off; }
  public long apply(long sub) { return Math.max(0, sub - off); }
}
class PercentDiscount implements DiscountRule {
  private final int pct;
  PercentDiscount(int pct) { this.pct = pct; }
  public long apply(long sub) { return sub - (sub * pct) / 100; }
}`,
              language: 'java',
              explanation:
                'Now adding a `BogoDiscount` adds one isolated file and zero risk to already-tested checkout rules.',
            },
          ],
          practiceTask:
            'Explain which principle (SRP, OCP, or LSP) is violated by: (a) a `ReadOnlyFile` subclass whose `write()` throws `UnsupportedOperationException`, (b) an `Invoice` class that also connects to MySQL and sends emails.',
          commonMistakes: [
            'Misreading SRP as "every class should have only one method," causing over-fragmented unreadable micro-files.',
            'Pre-abstracting every trivial 5-line helper under OCP before a second real variant exists (speculative over-engineering).',
          ],
          quickRevision: [
            'State SRP using the phrase "reason to change."',
            'Spot one common Java collection or `Bird`/`Penguin` example of an LSP violation.',
            'How does fixing an OCP violation prevent regression bugs in tested code?',
          ],
          completionTask:
            'Refactor the `ReadOnlyFile` LSP violation cleanly by splitting `ReadableStorage` and `WritableStorage` capabilities.',
          refLessonId: 'les-oop-solid',
          resources: [
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
          ],
        },
        {
          id: 'lp-s05-d44',
          orderIndex: 7,
          dayNumber: 44,
          title: 'SOLID Principles Part 2: ISP, DIP & Dependency Injection',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Split bloated interfaces with ISP, invert module dependencies via DIP, and write effortlessly unit-testable services using constructor Dependency Injection.',
          explanation:
            '**Interface Segregation (ISP)** warns against "fat" catch-all interfaces: clients should never be forced to implement methods they do not use (e.g., splitting a giant `Worker { work(); eat(); sleep(); }` so a `Robot` does not implement empty `eat()` stubs). **Dependency Inversion (DIP)** flips traditional layering: high-level business policy (`OrderService`) must *not* import or `new` low-level infrastructure details (`PostgresRepo`, `SmtpMailer`). Instead, *both* depend on an abstraction (`OrderRepository`, `Mailer`) owned by the high-level domain. **Dependency Injection (DI)** is the practical wiring pattern—passing those abstractions into the constructor—making unit tests trivial because you drop in fast in-memory fakes with zero real network or database calls.',
          keyConcepts: [
            'ISP: keep interfaces narrow and role-focused (smaller client surface = fewer forced recompiles & empty stubs).',
            'DIP: high-level policy and low-level details both depend on abstractions.',
            'Constructor DI beats hidden `new ConcreteDep()` calls and global singletons for testability and explicit contracts.',
            'ISP vs SRP: ISP trims *client-facing interfaces*; SRP splits *class implementation responsibilities*.',
          ],
          examples: [
            {
              title: 'Constructor Dependency Injection enabling fast unit tests',
              body: '`OrderService` knows nothing about Stripe or Postgres—it accepts interfaces through its constructor.',
              code: `interface OrderRepo { void save(Order o); }
interface Notifier  { void sendReceipt(Order o); }

class OrderService {
  private final OrderRepo repo;
  private final Notifier notifier;
  OrderService(OrderRepo repo, Notifier notifier) {
    this.repo = repo;
    this.notifier = notifier;
  }
  void place(Order o) { repo.save(o); notifier.sendReceipt(o); }
}`,
              language: 'java',
              explanation:
                'In tests, pass `new InMemoryOrderRepo()` and `new RecordingNotifier()`; in production, inject `PostgresOrderRepo` and `EmailNotifier`.',
            },
          ],
          practiceTask:
            'Split a fat `MultiFunctionDevice { print(); scan(); fax(); staple(); }` interface cleanly using ISP so a budget desk printer only implements what it actually supports.',
          commonMistakes: [
            'Equating DIP (architectural principle) with Spring/framework DI containers (just one wiring tool; manual constructor injection achieves full DIP).',
            'Defining one 1-to-1 interface for every single DTO or pure helper class when no boundary or polymorphism exists.',
          ],
          quickRevision: [
            'Summarize all 5 letters of SOLID in one crisp sentence each.',
            'Explain how constructor DI shrinks a unit test suite from minutes to milliseconds.',
            'Contrast DIP with simple Dependency Injection.',
          ],
          completionTask:
            'List the exact 3 seams where DIP matters most in a typical web backend (DB repositories, external HTTP/payment APIs, clock/time source).',
          refLessonId: 'les-oop-solid',
          resources: [
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
          ],
        },
        {
          id: 'lp-s05-d45',
          orderIndex: 8,
          dayNumber: 45,
          title: 'Essential Design Patterns: Factory, Strategy, Observer & Singleton',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Apply the four highest-frequency interview design patterns (Singleton, Factory, Strategy, Observer) and recognize when NOT to force a pattern.',
          explanation:
            'Design patterns are proven blueprints for recurring object-collaboration problems—grouped into **Creational** (object creation), **Structural** (composition/wrapping), and **Behavioral** (communication). Four patterns dominate junior-to-mid engineering interviews: **Singleton** guarantees one shared instance (e.g., configuration registry—use sparingly, because hidden global state hurts testing, and ensure thread safety via enum or double-checked locking with `volatile`); **Factory** centralizes object instantiation behind an interface so callers never scatter `new Concrete()` branches; **Strategy** encapsulates interchangeable algorithms (sorting, pricing, routing) via composition; and **Observer** lets a publisher notify arbitrary subscribers automatically whenever state changes (events, UI bindings, webhooks).',
          keyConcepts: [
            'Creational: Singleton (1 instance, watch testability & thread safety), Factory Method (centralized creation).',
            'Behavioral: Strategy (swappable algorithms, eliminates `if/else`), Observer (1-to-many push notifications).',
            'Double-checked locking in Java requires `volatile` to stop instruction reordering from leaking a half-built instance.',
            'Anti-pattern rule: start simple, introduce a pattern only when variation or coupling genuinely hurts.',
          ],
          examples: [
            {
              title: 'Minimal Observer pattern decoupling order events from side effects',
              body: 'When an order is placed, inventory, analytics, and email subscribers react without `OrderBus` hardcoding any of them.',
              code: `interface OrderListener { void onOrderPlaced(String orderId); }

class OrderPublisher {
  private final List<OrderListener> listeners = new ArrayList<>();
  void subscribe(OrderListener l) { listeners.add(l); }
  void publish(String orderId) {
    for (OrderListener l : listeners) l.onOrderPlaced(orderId);
  }
}`,
              language: 'java',
              explanation:
                'Adding a fraud-check subscriber registers cleanly via `subscribe(...)` without editing a single line inside `OrderPublisher`.',
            },
          ],
          practiceTask:
            'Match 4 requirements to the best pattern: (1) pluggable shipping fee calculators (Air/Ground/Drone), (2) parsing JSON/CSV/XML via file extension, (3) pushing stock ticker ticks to mobile widgets, (4) shared immutable app config.',
          commonMistakes: [
            'Writing a non-thread-safe lazy Singleton (`if (instance == null) instance = new S();`) without synchronization or enum holder.',
            'Using Singleton as a disguised global mutable bag across unrelated features, causing tests to leak state into each other.',
          ],
          quickRevision: [
            'Why must `instance` be `volatile` in Java double-checked locking Singleton?',
            'Contrast Factory (picks *which object* to create) vs Strategy (picks *which algorithm* to execute).',
            'Name one risk of the Observer pattern (memory leaks if observers forget to unsubscribe, or slow cascading callbacks).',
          ],
          completionTask:
            'Trace all 4 matches cleanly and sketch a thread-safe Java `enum` Singleton plus a simple `ParserFactory`.',
          refLessonId: 'guide-guide-object-oriented-programming',
          resources: [
            { type: 'lesson', label: 'Object-Oriented Programming Guide', refId: 'guide-guide-object-oriented-programming' },
          ],
        },
        {
          id: 'lp-s05-d46',
          orderIndex: 9,
          dayNumber: 46,
          title: 'OOP Architecture Mini-Project & Checkpoint',
          lessonType: 'PROJECT',
          estimatedMinutes: 70,
          objective:
            'Architect a clean, modular multi-class Parking Lot or Notification Dispatcher applying encapsulation, composition, SOLID, and two design patterns.',
          explanation:
            'Now put all nine days of OOP into action by designing a low-level object model from a blank page—the exact format of machine-coding and LLD interviews. Choose either a **Multi-Floor Parking Lot** (Vehicle sizes, Spot assignment Strategy, Ticket lifecycle, Fee calculation Strategy, PaymentProcessor interface) or a **Multi-Channel Notification Dispatcher** (Notification DTO, Email/SMS/Push Sender interfaces, SenderFactory, Retry policy decorator, DeliveryListener observers). Before writing code, list invariants (e.g., one parked vehicle cannot hold two spots; ticket exit timestamp cannot precede entry), verify `HAS-A` vs `IS-A` relationships, ensure every core service takes dependencies via constructor injection, and confirm you can add a brand-new EV spot or WhatsApp channel by adding *one* new class instead of hacking existing conditionals.',
          keyConcepts: [
            '5-step LLD workflow: clarify rules → list nouns/verbs → define invariants → sketch interfaces & composition → trace 1 happy + 1 edge flow.',
            'Extensibility test: "What single file do I add if a new payment method or pricing rule arrives tomorrow?"',
            'Thread-safety check: identify shared mutable state (spot availability map) and specify locking or atomic updates.',
            'Review Launchpad’s OOP solutions bank for additional pattern implementations.',
          ],
          examples: [
            {
              title: 'Sample clean class skeleton for a Parking Lot core',
              body: 'Each class has one cohesive responsibility and collaborates through narrow interfaces.',
              code: `ParkingLot
  ├── List<Floor> floors                (owns Spot capacity & lookup)
  ├── SpotAssignmentStrategy strategy   (Nearest / Cheapest / EV-First)
  ├── FeeCalculator calculator          (Hourly / Flat / Weekend)
  └── Map<String, Ticket> activeTickets (synchronized or ConcurrentHashMap)

park(Vehicle v) -> Spot s = strategy.findSpot(floors, v.size())
                -> lock/reserve s -> create Ticket -> return ticket
exit(Ticket t)  -> Fee f = calculator.compute(t) -> payment.charge(f) -> free(t.spot)`,
              language: 'text',
              explanation:
                'Notice how swapping `NearestSpotStrategy` for `EVFirstStrategy` or adding `UPIPayment` leaves `ParkingLot.park()` and `exit()` untouched.',
            },
          ],
          practiceTask:
            'Implement the core classes and one happy-path + one full-lot error test for either the Parking Lot or Notification Dispatcher in Java, C++, or Python.',
          commonMistakes: [
            'Dumping spot search, billing math, receipt printing, and payment API calls into one 400-line `ParkingLotManager` God class.',
            'Forgetting concurrency protection when two entrance gates try to allocate the final open parking spot simultaneously.',
          ],
          quickRevision: [
            'Which two design patterns did you use in your mini-project, and what concrete change does each isolate?',
            'Verify SRP, OCP, and DIP on every class you wrote.',
            'How would you prevent two cars from receiving the exact same spot under concurrent `park()` calls?',
          ],
          completionTask:
            'Commit your runnable OOP mini-project with UML class sketch notes and browse 3 solutions in Launchpad’s OOP topic bank.',
          refLessonId: 'les-oop-solid',
          resources: [
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
            { type: 'solutions', label: 'Browse OOP Solutions Bank', refId: 'OOP' },
          ],
        },
      ],
    },
    {
      id: 'mod-s05-se',
      orderIndex: 4,
      title: 'Software Engineering',
      dayRange: 'Days 47–53',
      summary:
        'SDLC models, requirements & acceptance criteria, modular architecture & cohesion/coupling, Git workflows & code review, testing pyramid, CI/CD & observability, and technical debt.',
      estimatedMinutes: 375,
      assessmentNote:
        'Complete Day 53 Engineering Case Review evaluating requirements, modularity, testing strategy, deployment safety, and SLO metrics for a real service.',
      lessons: [
        {
          id: 'lp-s05-d47',
          orderIndex: 0,
          dayNumber: 47,
          title: 'SDLC Models: Waterfall, Iterative, Spiral & Agile',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Compare Waterfall, V-Model, Spiral, Scrum, and Kanban SDLC frameworks and match each process to project risk and requirement stability.',
          explanation:
            'Writing code is only one slice of shipping software; the **Software Development Life Cycle (SDLC)** structures requirements, design, implementation, testing, deployment, and maintenance so teams deliver predictable value without chaos. **Waterfall** flows sequentially through gated phases—excellent when specs are locked and regulated (avionics, embedded medical firmware), yet costly when users discover flaws only after launch. **Iterative/Incremental** models ship usable vertical slices early, and **Spiral** injects explicit risk analysis prototypes before each major investment. **Agile** embraces changing requirements through rapid feedback loops: **Scrum** runs fixed-length sprints (1–4 weeks) with planning, daily standups, demos, and retrospectives, whereas **Kanban** optimizes continuous flow using visual columns and strict Work-in-Progress (WIP) limits—ideal for SRE and bug-triage teams.',
          keyConcepts: [
            'Core SDLC phases: Planning/Requirements → Design → Implementation → Verification/Testing → Deployment → Operations.',
            'Waterfall (fixed scope, late feedback) vs Agile (iterative feedback, adaptable scope within fixed timeboxes).',
            'Scrum (timeboxed sprints, roles, retros) vs Kanban (continuous pull flow, WIP caps, lead/cycle time).',
            'Shift-left testing: catching ambiguous requirements or design bugs early costs 10x–100x less than production patches.',
          ],
          examples: [
            {
              title: 'Picking the right SDLC model for three real projects',
              body: 'Process should reduce real risk rather than serve ritual ceremonies.',
              code: `1) Consumer mobile app discovering product-market fit  -> Scrum / Iterative
2) Production SRE incident & maintenance queue          -> Kanban (WIP limit = 3)
3) Certified pacemaker firmware with frozen spec        -> V-Model / Waterfall
4) High-novelty AI compiler with major feasibility risk -> Spiral (prototype per loop)`,
              language: 'text',
              explanation:
                'Matching process cadence to uncertainty avoids drowning fast startups in paperwork or exposing safety-critical hardware to ad-hoc edits.',
            },
          ],
          practiceTask:
            'Map one feature you built recently onto a 2-week Scrum sprint: write its sprint goal, split it into 3 vertical slices (UI + API + DB each), and note one retrospective improvement.',
          commonMistakes: [
            'Calling "no documentation and zero planning" Agile; Agile values working software *alongside* lightweight living specs and disciplined engineering.',
            'Slicing Agile tasks horizontally ("Week 1: DB only, Week 2: UI only") so nothing is end-to-end testable until the final day.',
          ],
          quickRevision: [
            'Contrast Scrum and Kanban on batch cadence and WIP limits.',
            'When is Waterfall or V-Model genuinely preferable to Agile?',
            'Explain the cost curve behind "shift-left" verification.',
          ],
          completionTask:
            'Compare Waterfall, Spiral, Scrum, and Kanban in a 4-row table covering feedback speed, risk handling, and ideal domain.',
          refLessonId: 'csf-system-design-reliability-availability',
          resources: [
            { type: 'lesson', label: 'Reliability & Availability', refId: 'csf-system-design-reliability-availability' },
          ],
        },
        {
          id: 'lp-s05-d48',
          orderIndex: 1,
          dayNumber: 48,
          title: 'Requirements Engineering, User Stories & Acceptance Criteria',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Separate functional from non-functional requirements and write unambiguous, testable acceptance criteria using Given–When–Then specs.',
          explanation:
            'Most software failures begin with vague or conflicting requirements rather than syntax errors. Engineers split requirements into **Functional Requirements** (exact behaviors the system *must do*, such as "allow password reset via one-time link expiring in 15 minutes") and **Non-Functional Requirements / NFRs** (quality attributes such as latency p99 < 200 ms, 99.95% availability, WCAG accessibility, GDPR deletion, and audit logging). User stories capture intent concisely (*"As a [role], I want [capability], so that [benefit]"*), while **Acceptance Criteria** remove ambiguity using executable **Given–When–Then** scenarios—explicitly pinning down happy paths, invalid inputs, concurrency races, and failure states *before* coding begins.',
          keyConcepts: [
            'Functional (what the system does) vs Non-Functional (performance, security, availability, scalability, compliance).',
            'SMART quality targets: replace "fast" with "p95 < 150 ms at 500 req/s".',
            'INVEST user stories: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
            'Given–When–Then acceptance criteria convert directly into automated test cases and API contracts (OpenAPI).',
          ],
          examples: [
            {
              title: 'Vague prompt vs testable Given–When–Then specification',
              body: 'A product manager asks for "coupon code support at checkout." Pin down exact behavior and edge cases.',
              code: `Story: As a shopper, I want to apply a promo code so I pay the discounted total.

AC1 (Happy path):
  Given a cart subtotal of $100 and active 20% code "SAVE20"
  When I apply "SAVE20"
  Then total becomes $80 and the discount line item shows -$20.

AC2 (Expiry edge case):
  Given a promo code whose expires_at < current UTC time
  When I apply it
  Then return HTTP 422 with error "PROMO_EXPIRED" and leave cart unchanged.

NFR: Validation endpoint responds in p99 < 80 ms and logs code usage atomically.`,
              language: 'text',
              explanation:
                'Every AC doubles as an automated integration test, catching time-zone bugs and double-redemption races before code review.',
            },
          ],
          practiceTask:
            'Write 1 user story, 3 Given–When–Then acceptance criteria (1 happy, 2 edge/error), and 2 measurable NFRs for a "forgot password" flow.',
          commonMistakes: [
            'Writing untestable adjectives like "scalable," "user-friendly," or "secure" without quantitative thresholds.',
            'Skipping negative/error scenarios (expired tokens, duplicate requests, rate limits) during requirement grooming.',
          ],
          quickRevision: [
            'Give 2 functional and 3 non-functional requirements for a messaging app.',
            'How does OpenAPI/Swagger act as a machine-readable contract between frontend and backend teams?',
            'Name the 3 keywords of behavior-driven acceptance criteria.',
          ],
          completionTask:
            'Verify your forgot-password ACs cover token expiration, single-use invalidation, and non-enumeration of registered emails.',
          refLessonId: 'csf-rest-api-api-documentation',
          resources: [
            { type: 'lesson', label: 'API Documentation (OpenAPI/Swagger)', refId: 'csf-rest-api-api-documentation' },
          ],
        },
        {
          id: 'lp-s05-d49',
          orderIndex: 2,
          dayNumber: 49,
          title: 'Modular Architecture, Cohesion, Coupling & API Contracts',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Design maintainable modules optimizing high cohesion and low coupling, and weigh modular monoliths against microservices honestly.',
          explanation:
            'Software stays pleasant to change when its modules exhibit **high cohesion** (elements inside a module strongly belong together around one business capability) and **low coupling** (modules communicate across tiny, stable interfaces without poking into each other’s private tables or internals). Engineers also choose deployment boundaries: a **modular monolith** keeps strong in-process module boundaries inside one deployable unit—simple transactions, zero network latency, easy refactoring—whereas **microservices** split independently deployable services over HTTP/gRPC, unlocking autonomous team scaling at the real cost of distributed tracing, eventual consistency, partial failures, and duplicated ops overhead. Regardless of style, clean API contracts emphasize explicit schemas, stateless handlers, idempotency keys for retries, and backward-compatible evolution.',
          keyConcepts: [
            'Golden rule: maximize Cohesion within modules, minimize Coupling between modules.',
            'Coupling types from worst to best: Content (peeking internals) > Shared Global > Control Flag > Data (small DTO).',
            'Modular Monolith first; split into Microservices only when independent scaling, fault isolation, or team ownership justifies distributed complexity.',
            'Information hiding: expose *what* a module guarantees, keep database tables and algorithms private.',
          ],
          examples: [
            {
              title: 'Replacing cross-module table joins with an explicit boundary interface',
              body: 'When Billing queries User’s private password/profile table directly, User schema changes break Billing silently.',
              code: `Tightly coupled:   BillingService -> SELECT email, plan FROM users_private_table
Decoupled boundary: BillingService -> UserFacade.getBillingContact(userId) -> BillingContactDTO`,
              language: 'text',
              explanation:
                'With a narrow facade returning only `{ email, taxRegion }`, the User module can split or shard its internal tables without touching Billing.',
            },
          ],
          practiceTask:
            'Audit a 4-module e-commerce codebase (`Catalog`, `Cart`, `Orders`, `Payments`) and list 2 forbidden tight couplings you would ban using architecture tests or code review.',
          commonMistakes: [
            'Jumping straight to 15 microservices for a 3-developer MVP ("distributed monolith"), multiplying failure modes with zero team-scaling benefit.',
            'Sharing one database schema directly across multiple microservices so every service breaks whenever another runs a migration.',
          ],
          quickRevision: [
            'Define cohesion and coupling in one crisp sentence each.',
            'Give two strengths of a modular monolith over early microservices.',
            'Why must payment `POST` endpoints accept an idempotency key?',
          ],
          completionTask:
            'Sketch module boundaries and public interface methods for `Catalog`, `Cart`, `Orders`, and `Payments` with zero cyclic imports.',
          refLessonId: 'csf-system-design-microservices',
          resources: [
            { type: 'lesson', label: 'Microservices Architecture', refId: 'csf-system-design-microservices' },
            { type: 'lesson', label: 'REST Principles & Constraints', refId: 'csf-rest-api-rest-principles' },
          ],
        },
        {
          id: 'lp-s05-d50',
          orderIndex: 3,
          dayNumber: 50,
          title: 'Version Control Workflows: Git Internals, Branching & Code Review',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Understand Git’s snapshot DAG (blobs, trees, commits), contrast merge vs rebase safely, and conduct high-signal pull request reviews.',
          explanation:
            'Git is not a pile of file diffs—it is a content-addressed directed acyclic graph (DAG) storing immutable **blobs** (file bytes), **trees** (directories), and **commits** (snapshot pointers + parent hashes + author metadata), all keyed by cryptographic SHA hashes. Branches are tiny movable 41-byte pointers to a commit hash, which makes creating and switching branches instantaneous. Teams integrate work using either **`git merge`** (preserves exact branching history via a merge commit) or **`git rebase`** (replays local commits onto a newer base tip for a linear history—*never* rebase shared public branches!). High-signal code reviews stay small (<300 lines), check correctness, edge cases, invariants, security, and maintainability, and offer concrete actionable suggestions instead of nitpicking formatting (leave formatting to linters/CI).',
          keyConcepts: [
            'Git object model: Blob (file contents) → Tree (dir listing) → Commit (snapshot + parent SHA).',
            'Merge (non-destructive, records fork/join) vs Rebase (rewrites commit SHAs; local feature branches only).',
            'Branching strategies: Trunk-Based Development (short-lived branches + feature flags) vs GitFlow (long release branches).',
            'Code review checklist: correctness, boundary/null cases, concurrency, data migrations, tests, clarity.',
          ],
          examples: [
            {
              title: 'Merge vs Rebase on a feature branch after `main` advances',
              body: 'Branch `feat` forked from `B`; `main` moved forward to `C` and `D`.',
              code: `Before:         A -- B -- C -- D  (main)
                      \\
                       X -- Y     (feat)

git merge main: A -- B -- C -- D -- M  (main/feat; M has parents D and Y)
                      \\           /
                       X -- Y ----'

git rebase main: A -- B -- C -- D -- X' -- Y'  (linear history; NEW hashes X', Y'!)`,
              language: 'text',
              explanation:
                'Because `rebase` rewrites hashes (`X → X\'`), running it on a shared branch breaks teammates’ clones; keep rebase strictly for unshared local branches.',
            },
          ],
          practiceTask:
            'Write a clean PR description template containing: Problem, Root Cause/Approach, Risk & Rollback Plan, Test Evidence, and Screenshots/Logs.',
          commonMistakes: [
            'Running `git push --force` on a shared branch instead of `git push --force-with-lease` on a personal feature branch.',
            'Opening 2,500-line pull requests bundling unrelated refactors and feature edits, guaranteeing shallow "LGTM" rubber-stamp reviews.',
          ],
          quickRevision: [
            'Name Git’s three core immutable object types inside `.git/objects`.',
            'State the golden safety rule about when NOT to run `git rebase`.',
            'Why do linters and auto-formatters belong in CI rather than human review comments?',
          ],
          completionTask:
            'Explain the exact difference between `git reset --soft`, `--mixed`, and `--hard` in terms of HEAD, staging index, and working tree.',
          refLessonId: 'csf-rest-api-api-versioning',
          resources: [
            { type: 'lesson', label: 'API Versioning Strategies', refId: 'csf-rest-api-api-versioning' },
          ],
        },
        {
          id: 'lp-s05-d51',
          orderIndex: 4,
          dayNumber: 51,
          title: 'Software Testing Pyramid: Unit, Integration, E2E & Mocking',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Balance unit, integration, and end-to-end tests using the Testing Pyramid, distinguish test doubles, and design high-value boundary cases.',
          explanation:
            'Automated tests act as a safety net letting engineers refactor fearlessly without breaking customers. The **Testing Pyramid** allocates effort by speed and confidence: a broad base of fast **Unit Tests** (milliseconds each, zero I/O, verifying pure logic and edge cases), a focused middle of **Integration Tests** (verifying real SQL queries, serialization, caches, and HTTP boundaries), and a slim tip of **End-to-End (E2E) Tests** exercising critical user journeys like signup-to-checkout. When isolating units, pick the right **test double**: a *stub* returns canned outputs, a *fake* is a lightweight working substitute (in-memory repo), and a *mock* verifies interaction expectations (e.g., `mailer.send` called once). Remember: **100% line coverage does not prove bug-free code**—strong assertions on boundary values, error paths, and invariants catch real regressions.',
          keyConcepts: [
            'Testing Pyramid vs Ice-Cream Cone anti-pattern (too many slow, flaky UI E2E tests).',
            'Test doubles: Dummy, Stub (fixed answers), Fake (working lightweight impl), Spy (records calls), Mock (verifies expectations).',
            'Black-box test design: Equivalence Partitioning & Boundary Value Analysis (test `min−1, min, max, max+1`).',
            'Flaky test discipline: eliminate `sleep()`, random seeds, clock dependence, and shared DB state.',
          ],
          examples: [
            {
              title: 'Boundary Value Analysis for an age rule (18 to 65 inclusive)',
              body: 'Off-by-one bugs (`>` instead of `>=`) hide directly on boundaries—not in the middle value `40`!',
              code: `Partitions:   [ < 18 invalid ]  [ 18..65 valid ]  [ > 65 invalid ]
Boundary set:  17 (fail), 18 (pass), 19 (pass), 64 (pass), 65 (pass), 66 (fail)
Plus null/negative/non-integer malformed inputs -> catches off-by-one bugs immediately!`,
              language: 'text',
              explanation:
                'Testing 6 targeted boundary cases finds vastly more bugs than testing 50 random numbers inside `25..55`.',
            },
          ],
          practiceTask:
            'Classify 6 tests for a checkout service into Unit, Integration, or E2E: tax rounding math, Postgres unique-constraint race, discount rule combination, payment webhook HMAC verify, full browser checkout flow, JSON schema check.',
          commonMistakes: [
            'Mocking the database query layer so heavily that SQL typos and wrong `JOIN` filters pass all unit tests and crash production.',
            'Chasing 100% code coverage with assertion-free tests that execute lines without checking actual outputs.',
          ],
          quickRevision: [
            'Distinguish a Stub, a Fake, and a Mock in one line each.',
            'Why does the Inverted Testing Pyramid (mostly E2E tests) slow down every release?',
            'Name the 4 test inputs Boundary Value Analysis adds around a `[0, 100]` range.',
          ],
          completionTask:
            'Write boundary-value test cases (no code needed, input → expected output) for a password-length validator allowing 8–64 chars.',
          refLessonId: 'csf-rest-api-api-testing',
          resources: [
            { type: 'lesson', label: 'Testing REST APIs', refId: 'csf-rest-api-api-testing' },
          ],
        },
        {
          id: 'lp-s05-d52',
          orderIndex: 5,
          dayNumber: 52,
          title: 'CI/CD Pipelines, Release Strategies & Observability',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Design an automated CI/CD pipeline, compare Blue–Green vs Canary vs Rolling deployments, and instrument logs, metrics, and distributed traces.',
          explanation:
            'Manual FTP uploads and Friday-night deployment checklists breed outages. **Continuous Integration (CI)** automatically builds, lints, type-checks, security-scans, and tests every commit on a clean ephemeral runner so broken code never lingers on `main`. **Continuous Delivery/Deployment (CD)** promotes immutable versioned artifacts smoothly through staging to production using low-risk rollout strategies: **Rolling** replaces instances gradually, **Blue–Green** keeps a mirrored standby fleet for instant rollback switching, and **Canary** sends 1%→5%→25%→100% of live traffic to the new release while watching error rates. Once live, **observability** rests on three complementary pillars: structured **Logs** (discrete contextual events), **Metrics** (cheap numeric counters/histograms alerting on SLIs like error rate and p99 latency), and **Distributed Traces** (request spans stitching latency across microservices).',
          keyConcepts: [
            'CI stages: Lint/Typecheck → Unit/Integration Tests → Security/SBOM Scan → Build Immutable Artifact.',
            'Rollout strategies: Rolling (low extra infra), Blue–Green (instant switch, 2× cost), Canary (blast-radius control), Feature Flags (decouple deploy from release).',
            'Backward-compatible DB migrations use Expand–Contract so old and new app versions run safely side-by-side.',
            'Three observability pillars: Logs (what happened), Metrics (how often/slow), Traces (where time went).',
          ],
          examples: [
            {
              title: 'Zero-downtime Expand–Contract schema migration (renaming a column)',
              body: 'Running `ALTER TABLE users RENAME col_a TO col_b` instantly crashes old app containers still executing during a rolling deploy!',
              code: `Step 1 (Expand):   Add nullable col_b; app dual-writes col_a & col_b.
Step 2 (Backfill): Copy historical rows col_a -> col_b in small batches.
Step 3 (Switch):   Deploy app reading col_b (keep dual-write briefly for rollback).
Step 4 (Contract): Later release drops col_a once zero instances reference it.`,
              language: 'text',
              explanation:
                'Expand–Contract makes database deployments reversible and zero-downtime even on multi-million-row tables.',
            },
          ],
          practiceTask:
            'Design the 4 Golden Signals dashboard (Latency, Traffic, Errors, Saturation) for an API gateway, specifying one exact alert threshold per signal.',
          commonMistakes: [
            'Assuming you can rollback a destructive `DROP COLUMN` migration as easily as rolling back a container image.',
            'Logging raw unstructured strings or sensitive PII/passwords instead of structured JSON with trace IDs and redaction.',
          ],
          quickRevision: [
            'Compare Blue–Green and Canary deployments on cost, speed of rollback, and blast radius.',
            'Distinguish Continuous Delivery (manual prod gate) from Continuous Deployment (fully automated).',
            'Name the Three Pillars of Observability and the Four Golden Signals.',
          ],
          completionTask:
            'Draw a CI/CD pipeline flowchart from `git push` to 100% canary promotion with automatic rollback triggers annotated.',
          refLessonId: 'csf-system-design-monitoring-alerting',
          resources: [
            { type: 'lesson', label: 'Monitoring And Alerting', refId: 'csf-system-design-monitoring-alerting' },
            { type: 'lesson', label: 'Distributed Tracing', refId: 'csf-system-design-distributed-tracing' },
          ],
        },
        {
          id: 'lp-s05-d53',
          orderIndex: 6,
          dayNumber: 53,
          title: 'Technical Debt, Reliability & Engineering Case Review',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Quantify SLI/SLO/SLA availability budgets, apply circuit breakers and blameless postmortems, and synthesize Software Engineering into a service readiness review.',
          explanation:
            'Shipping v1 is the start of software’s life, not its end. **Technical debt** is the extra future effort incurred when taking a design shortcut today—healthy when taken deliberately with a repayment plan, toxic when accidental rot halts every sprint. To keep reliability objective rather than emotional, engineering teams define **SLIs** (measured ratios like successful requests < 300 ms), **SLOs** (internal targets like 99.9% over 30 days, leaving a `0.1%` *error budget* = ~43.2 minutes of downtime!), and **SLAs** (external customer contracts with financial penalties). Resilience patterns—timeouts, jittered exponential backoff, idempotency, and **circuit breakers**—stop one failing dependency from cascading across the whole fleet. When outages happen anyway, **blameless postmortems** fix systemic guardrails instead of scolding individuals.',
          keyConcepts: [
            'SLI (actual metric) vs SLO (internal target + error budget) vs SLA (external contract).',
            'Availability math: 99% ≈ 3.65 days/yr; 99.9% ≈ 8.76 hrs/yr; 99.99% ≈ 52.6 min/yr.',
            'Resilience trio: strict timeouts + bounded exponential backoff with jitter + circuit breaker (Closed → Open → Half-Open).',
            'Blameless postmortem template: timeline, user impact, contributing causes, detection gap, concrete dated action items.',
          ],
          examples: [
            {
              title: 'Verified monthly error budget calculation (30-day window)',
              body: 'A service promises a `99.9%` availability SLO over 30 days (`30 × 24 × 60 = 43,200` minutes).',
              code: `Allowed downtime fraction = 1 - 0.999 = 0.001 (0.1%)
Monthly Error Budget      = 43,200 min * 0.001 = 43.2 minutes

At 99.99% SLO:
Monthly Error Budget      = 43,200 min * 0.0001 = 4.32 minutes!`,
              language: 'text',
              explanation:
                'Every extra "nine" shrinks your allowed downtime by 10× and demands dramatically tighter automation, multi-region failover, and faster rollback.',
            },
          ],
          practiceTask:
            'Run a complete Software Engineering readiness review for a food-ordering checkout API: state 2 NFRs, module boundaries, testing split, zero-downtime migration plan, SLO error budget, and circuit breaker trigger.',
          commonMistakes: [
            'Adding retries *without* jitter or timeouts, turning a brief hiccup into a self-inflicted DDoS retry storm.',
            'Running blame-focused postmortems that encourage engineers to hide mistakes instead of surfacing systemic risks.',
          ],
          quickRevision: [
            'Compute the exact monthly error budget of a 99.5% SLO in a 30-day month (`216 min` = 3 hr 36 min).',
            'Trace the 3 states of a Circuit Breaker (Closed → Open → Half-Open).',
            'Why do teams freeze risky feature launches when their error budget hits zero?',
          ],
          completionTask:
            'Deliver your 1-page production readiness checklist covering SDLC, API contracts, testing, CI/CD, and SLO reliability.',
          refLessonId: 'csf-system-design-performance-metrics',
          resources: [
            { type: 'lesson', label: 'Performance Metrics', refId: 'csf-system-design-performance-metrics' },
            { type: 'lesson', label: 'Circuit Breaker Pattern', refId: 'csf-system-design-circuit-breaker' },
          ],
        },
      ],
    },
    {
      id: 'mod-s05-arch',
      orderIndex: 5,
      title: 'Data Representation & Computer Architecture',
      dayRange: 'Days 54–60',
      summary:
        'Binary & two’s complement arithmetic, IEEE 754 floating-point, UTF-8 & endianness, Von Neumann vs Harvard, instruction cycles, RISC vs CISC, pipelining hazards, caches/AMAT, and I/O/RAID.',
      estimatedMinutes: 390,
      assessmentNote:
        'Complete Day 60 Core CS Final Assessment verifying IEEE 754 encoding, pipeline speedup, cache tag/index/offset split, AMAT, and full 60-day synthesis.',
      lessons: [
        {
          id: 'lp-s05-d54',
          orderIndex: 0,
          dayNumber: 54,
          title: 'Number Bases, Two’s Complement & Overflow Arithmetic',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Convert fluently among binary, octal, decimal, and hexadecimal, encode signed integers in two’s complement, and detect signed vs unsigned overflow.',
          explanation:
            'At the transistor level, CPUs manipulate voltages representing only `0` and `1`; hexadecimal (`base 16`, 4 bits per hex digit) serves as compact shorthand for humans reading addresses and masks. To represent *negative* integers cleanly, modern processors use **two’s complement** instead of sign-magnitude or one’s complement because it gives **one unique zero** (`0000...0`) and lets the *exact same adder circuit* handle both signed and unsigned addition/subtraction! For an `n`-bit two’s complement integer, the most-significant bit carries weight `-2^(n-1)`, giving range `[-2^(n-1), 2^(n-1) − 1]` (e.g., 8-bit: `-128` to `+127`). To negate `x`, invert all bits and add `1` (`~x + 1`). Signed overflow happens *only* when adding two numbers of the same sign yields the opposite sign—distinct from unsigned carry-out!',
          keyConcepts: [
            'Quick grouping: 1 hex digit = 4 bits; 1 octal digit = 3 bits (e.g., `0xFF = 11111111_2 = 255`).',
            '8-bit ranges: Unsigned `[0, 255]`; Two’s complement `[-128, +127]`. General `n`-bit: `[-2^(n-1), 2^(n-1) − 1]`.',
            'Negate rule: `−x = ~x + 1` (single zero, `ADD` works uniformly for positive and negative values).',
            'Signed overflow rule: `(+)+(+) = (−)` or `(−)+(−) = (+)`. Adding `(+)` and `(−)` can never overflow!',
          ],
          examples: [
            {
              title: 'Verified 8-bit two’s complement encoding & overflow check',
              body: 'Encode `-42` in 8-bit two’s complement, then add `+100 + +50` to spot signed overflow.',
              code: `+42 = 0010 1010  (32 + 8 + 2)
Flip bits (~42): 1101 0101
Add 1:           1101 0110  -> check: -128 + 64 + 16 + 4 + 2 = -42!

Overflow test: +100 (0110 0100) + +50 (0011 0010)
             = 1001 0110  -> interpreted as signed: -128 + 22 = -106!
Two positives yielded a negative -> SIGNED OVERFLOW (150 > +127)!`,
              language: 'text',
              explanation:
                'Notice the unsigned carry-out bit is `0` here (`150 <= 255`), proving unsigned overflow and signed overflow are different hardware flags (`CF` vs `OF`).',
            },
          ],
          practiceTask:
            'Convert `0xA7` to decimal (both unsigned and 8-bit signed two’s complement) and compute `-1` and `-128` in 8-bit binary.',
          commonMistakes: [
            'Checking only the carry-out bit to detect signed two’s complement overflow (`-1 + 1 = 0` produces carry-out `1` with zero overflow!).',
            'Forgetting that `abs(-128)` cannot fit inside a signed 8-bit integer (`INT8_MIN` negated overflows back to `-128`).',
          ],
          quickRevision: [
            'Why did CPUs abandon sign-magnitude and one’s complement for two’s complement?',
            'Give the exact range of a signed 32-bit integer (`-2^31` to `2^31 − 1`).',
            'Verify `-1` in any width of two’s complement is always all `1` bits.',
          ],
          completionTask:
            'Verify `0xA7 = 1010 0111` equals `167` unsigned and `-89` signed (`167 − 256 = -89`).',
          refLessonId: 'csf-os-coa-endianness',
          resources: [
            { type: 'lesson', label: 'Endianness & Data Representation', refId: 'csf-os-coa-endianness' },
          ],
        },
        {
          id: 'lp-s05-d55',
          orderIndex: 1,
          dayNumber: 55,
          title: 'IEEE 754 Floating-Point, Character Encodings & Endianness',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Encode IEEE 754 single-precision floats, explain why `0.1 + 0.2 != 0.3`, distinguish UTF-8 from ASCII, and read Big- vs Little-Endian memory bytes.',
          explanation:
            'Real numbers like `3.14` or `10^-9` cannot fit in fixed-width integers, so hardware implements **IEEE 754 floating-point** scientific notation in base 2: `(-1)^s × (1.mantissa) × 2^(E − bias)`. Single precision (`float`, 32 bits) uses `1` sign bit, `8` exponent bits (`bias = 127`), and `23` explicit mantissa bits (24 bits of precision via the hidden leading `1.`). Because `0.1` is a repeating binary fraction (`0.00011001100..._2`), rounding causes `0.1 + 0.2 = 0.30000000000000004`—never store currency in `float`/`double`! For text, **ASCII** encodes 128 English characters in 7 bits, while **UTF-8** encodes all Unicode code points in 1–4 variable bytes while remaining 100% backward-compatible with ASCII. Finally, **endianness** defines how multi-byte integers sit in byte-addressed RAM: **Little-Endian** (x86/ARM default) puts the least-significant byte at the lowest address; **Big-Endian** (network byte order) puts the most-significant byte first.',
          keyConcepts: [
            'IEEE 754 32-bit layout: `1` sign + `8` exp (bias `127`) + `23` fraction. Special values: `E=0` (zero/subnormal), `E=255` (`Inf`/`NaN`).',
            'Precision rule: use integer cents or fixed-point `Decimal` for money; compare floats with `abs(a - b) < epsilon`.',
            'UTF-8 variable-length encoding (1 byte ASCII, up to 4 bytes emoji) avoids null-byte traps in C strings.',
            'Little-Endian (`0x12345678` → `78 56 34 12`) vs Big-Endian (`12 34 56 78`, TCP/IP network order).',
          ],
          examples: [
            {
              title: 'Verified IEEE 754 32-bit encoding of `-6.5`',
              body: 'Break `-6.5` into sign, normalized binary exponent, and 23-bit fraction.',
              code: `Sign: negative -> s = 1
Magnitude: 6.5 = 110.1_2 = 1.101 * 2^2
Biased Exponent E = 127 + 2 = 129 = 10000001_2
Mantissa (drop leading '1.'): 10100000000000000000000 (23 bits)

32 bits: 1 10000001 10100000000000000000000
Grouped: 1100 0000 1101 0000 0000 0000 0000 0000 = 0xC0D00000`,
              language: 'text',
              explanation:
                'Checking back: `-1 × (1 + 0.5 + 0.125) × 2^(129 − 127) = -1.625 × 4 = -6.5` exact!',
            },
          ],
          practiceTask:
            'Encode `+13.25` into 32-bit IEEE 754 hex, and write out the 4 bytes of `0xDEADBEEF` in memory addresses `0x100..0x103` for both Little-Endian and Big-Endian.',
          commonMistakes: [
            'Comparing floating-point sums with `==` (e.g., `if (0.1 + 0.2 == 0.3)`), or storing bank balances inside `double`.',
            'Assuming `Endianness` reverses bit order *inside* each byte; it only reorders the sequence of *bytes* inside a multi-byte word.',
          ],
          quickRevision: [
            'Give the bit widths `(sign, exp, mantissa)` and bias for 32-bit `float` and 64-bit `double` (`1, 11, 52`, bias `1023`).',
            'Why is UTF-8 the universal web encoding over UTF-32?',
            'Which byte order do TCP/IP headers mandate on the wire?',
          ],
          completionTask:
            'Verify `+13.25 = 0x41540000` (`1.10101 × 2^3`, `E=130=10000010`) and `0xDEADBEEF` little-endian = `EF BE AD DE`.',
          refLessonId: 'csf-os-coa-endianness',
          resources: [
            { type: 'lesson', label: 'Endianness', refId: 'csf-os-coa-endianness' },
          ],
        },
        {
          id: 'lp-s05-d56',
          orderIndex: 2,
          dayNumber: 56,
          title: 'Von Neumann vs Harvard Architecture & Instruction Cycle',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Contrast Von Neumann and Harvard memory buses, trace the Fetch–Decode–Execute cycle across CPU registers, and explain the Von Neumann bottleneck.',
          explanation:
            'Most general-purpose computers follow the **stored-program** concept popularized by **Von Neumann architecture**: instructions and data share the *same* unified main memory and system bus, making software flexible and loadable from disk—yet creating the **Von Neumann bottleneck** because the CPU cannot simultaneously fetch an instruction and read/write memory data over one shared bus. **Harvard architecture** physically separates instruction memory and data memory with independent buses, allowing simultaneous fetches (common in microcontrollers and DSPs). Modern CPUs actually run a **Modified Harvard** design: unified main RAM externally, *split* L1 instruction cache (L1i) and L1 data cache (L1d) right next to the core! Every instruction progresses through the **Fetch–Decode–Execute–(Memory/Writeback)** cycle driven by core registers: PC (next instruction address), IR (current instruction), MAR/MDR (memory interface), and general-purpose registers.',
          keyConcepts: [
            'Von Neumann (shared memory & bus; flexible, single-bus bottleneck) vs Harvard (separate I/D buses; parallel fetch).',
            'Modified Harvard in real CPUs: unified RAM/L2/L3 + split L1i & L1d caches.',
            'Key CPU registers: Program Counter (PC), Instruction Register (IR), Memory Address/Data Registers (MAR/MDR), ALU, Status Flags.',
            'Cycle steps: Fetch (`IR ← Mem[PC]; PC++`) → Decode (CU signals) → Execute (ALU) → Memory/Writeback.',
          ],
          examples: [
            {
              title: 'Micro-operation trace for `ADD R1, [0x200]`',
              body: 'Watch how the Control Unit moves addresses and bytes across internal CPU registers.',
              code: `1) Fetch:   MAR <- PC;  MDR <- Mem[MAR];  IR <- MDR;  PC <- PC + 4
2) Decode:  CU decodes opcode=ADD, dst=R1, src_addr=0x200
3) Memory:  MAR <- 0x200;  MDR <- Mem[MAR]   (data operand fetched)
4) Execute: R1 <- R1 + MDR   (ALU computes sum & updates Z/N/C/V flags)`,
              language: 'text',
              explanation:
                'With a single Von Neumann bus, steps 1 and 3 cannot share the same cycle—splitting L1i and L1d removes that stall!',
            },
          ],
          practiceTask:
            'Explain why a CPU’s clock frequency alone (e.g., 4.0 GHz vs 3.5 GHz) cannot tell you which processor runs a benchmark faster (hint: `Time = IC × CPI / f`).',
          commonMistakes: [
            'Saying modern x86 laptops are purely Von Neumann; their L1 caches are explicitly split (Modified Harvard).',
            'Confusing the Program Counter (points to the instruction to *fetch*) with the Stack Pointer (points to the top of the runtime call stack).',
          ],
          quickRevision: [
            'What hardware feature eliminates the Von Neumann bottleneck inside modern L1 caches?',
            'State the Iron Law of CPU Performance (`CPU Time = Instruction Count × CPI × Clock Cycle Time`).',
            'Trace the roles of `PC`, `IR`, `MAR`, and `MDR` during instruction fetch.',
          ],
          completionTask:
            'Draw side-by-side block diagrams of Von Neumann, pure Harvard, and Modified Harvard (split L1i/L1d, unified L2/RAM).',
          refLessonId: 'csf-os-coa-von-neumann-vs-harvard',
          resources: [
            { type: 'lesson', label: 'Von Neumann Vs Harvard Architecture', refId: 'csf-os-coa-von-neumann-vs-harvard' },
            { type: 'lesson', label: 'Instruction Cycle', refId: 'csf-os-coa-instruction-cycle' },
          ],
        },
        {
          id: 'lp-s05-d57',
          orderIndex: 3,
          dayNumber: 57,
          title: 'RISC vs CISC, Registers & Addressing Modes',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Compare RISC (ARM/RISC-V) and CISC (x86) ISA philosophies and calculate effective operand addresses across common addressing modes.',
          explanation:
            'The **Instruction Set Architecture (ISA)** is the contract between software compilers and hardware silicon. **CISC** (Complex Instruction Set Computer, e.g., x86) evolved when memory was tiny and slow, offering variable-length instructions that perform memory read, math, and writeback in a single instruction to minimize code size. **RISC** (Reduced Instruction Set Computer, e.g., ARM, RISC-V) keeps instructions fixed-width (32 bits), simple, and **load–store**—only `LOAD`/`STORE` touch memory while arithmetic runs strictly on registers—making pipelining and power efficiency far cleaner! Today the philosophies converge: modern x86 CPUs decode complex instructions internally into RISC-like micro-ops. Across ISAs, **addressing modes** define how the CPU computes the operand’s Effective Address (`EA`) from instruction fields (immediate constants, register values, base+offset structs, or PC-relative branches).',
          keyConcepts: [
            'RISC: fixed-length, load–store, many registers, ~1 cycle/op, simple decode. CISC: variable-length, memory-to-memory, compact code, microcoded.',
            'Key addressing modes: Immediate (`#5`), Direct (`Mem[addr]`), Register (`R1`), Register Indirect (`Mem[R1]`), Indexed/Displacement (`Mem[R1 + offset]`), PC-Relative (`PC + offset`).',
            'Displacement mode maps directly to C struct fields (`obj->field`) and stack locals (`[rbp - 16]`).',
            'PC-Relative mode enables position-independent code (PIC/ASLR) without rewriting branch targets on load.',
          ],
          examples: [
            {
              title: 'Computing operand value across 5 addressing modes',
              body: 'Suppose `R1 = 1000`, `Mem[1000] = 42`, `Mem[1008] = 99`, `Mem[42] = 7`, instruction field `addr = 1000`, `offset = 8`.',
              code: `Immediate (#1000):        operand = 1000
Direct (1000):            operand = Mem[1000] = 42
Register (R1):            operand = R1 = 1000
Register Indirect [R1]:   operand = Mem[1000] = 42
Displacement [R1 + 8]:    operand = Mem[1000 + 8] = Mem[1008] = 99
Memory Indirect @[1000]:  operand = Mem[Mem[1000]] = Mem[42] = 7`,
              language: 'text',
              explanation:
                'Every extra memory dereference slows access unless cached—that is why compilers aggressively keep loop variables inside registers.',
            },
          ],
          practiceTask:
            'Match each high-level construct to its primary addressing mode: (a) `x = 10;`, (b) `arr[i]`, (c) `ptr->next`, (d) `if (flag) goto +24;`, (e) `sum += count;`.',
          commonMistakes: [
            'Assuming CISC always runs faster because it executes fewer instructions; higher CPI (cycles per instruction) and complex decode often negate lower instruction count.',
            'Confusing Register Indirect (`Mem[R1]`, 1 memory lookup) with Direct (`Mem[literal]`, address embedded in instruction).',
          ],
          quickRevision: [
            'What does "load–store architecture" mean in RISC design?',
            'Why do modern compilers love PC-relative addressing for shared libraries?',
            'Compute `CPU Time` comparison if RISC has `IC=1.5×`, `CPI=1.0` vs CISC `IC=1.0×`, `CPI=2.0` at equal clock speed (`1.5` vs `2.0` → RISC wins!).',
          ],
          completionTask:
            'Complete the 5-construct addressing-mode match and contrast ARM/RISC-V vs x86 across instruction width, registers, and decode complexity.',
          refLessonId: 'csf-os-coa-risc-vs-cisc',
          resources: [
            { type: 'lesson', label: 'RISC Vs CISC', refId: 'csf-os-coa-risc-vs-cisc' },
            { type: 'lesson', label: 'Addressing Modes', refId: 'csf-os-coa-addressing-modes' },
          ],
        },
        {
          id: 'lp-s05-d58',
          orderIndex: 4,
          dayNumber: 58,
          title: 'CPU Pipelining, Hazards & Branch Prediction',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Calculate ideal pipelined latency and speedup, and diagnose Structural, Data (RAW/WAR/WAW), and Control hazards alongside forwarding and branch prediction.',
          explanation:
            'Pipelining works like a laundry assembly line: instead of waiting for one shirt to finish washing, drying, and folding before starting the next, overlap stages so a `k`-stage pipeline retires **one instruction every cycle** at peak throughput! Total cycles to execute `N` instructions in an ideal `k`-stage pipeline equals `k + (N − 1)` (filling takes `k` cycles; each remaining instruction finishes 1 cycle later). Real programs hit three **hazards** that inject stall bubbles: **Structural hazards** (two stages fight for one hardware unit, e.g., unified memory—fixed by split L1i/L1d), **Data hazards** (Read-After-Write `RAW` dependency—mitigated by **data forwarding/bypassing** directly from ALU output back to the next ALU input, though load-use still stalls 1 cycle), and **Control hazards** (branches change `PC` before the pipeline knows—mitigated by dynamic **branch prediction** and speculative execution).',
          keyConcepts: [
            'Ideal pipeline time: `(k + N − 1) × T_pipe`, where `T_pipe = max(stage_delay) + latch_overhead`.',
            'Speedup approaches `k` as `N → ∞`, capped by the slowest pipeline stage and hazard stalls.',
            'Hazard families: Structural (hardware conflict), Data (`RAW` true dep, `WAR`/`WAW` name deps), Control (branches/jumps).',
            'Mitigations: Forwarding (RAW ALU→ALU), Register Renaming (WAR/WAW), Branch Prediction (control stalls).',
          ],
          examples: [
            {
              title: 'Verified 5-stage pipeline speedup & RAW forwarding example',
              body: 'A non-pipelined CPU takes 5 ns per instruction (`5 stages × 1 ns`). Pipelined stage cycle = `1 ns` (ignoring latch overhead). Run `N = 100` independent instructions.',
              code: `Unpipelined time = 100 * 5 ns           = 500 ns
Pipelined time   = (5 + 100 - 1) * 1 ns = 104 ns
Speedup          = 500 / 104            = 4.81x  (approaches 5.0x as N -> inf)

RAW Data Hazard example:
  I1: ADD R1, R2, R3    // writes R1 at end of EX (forwarded!) / WB
  I2: SUB R4, R1, R5    // needs R1 at start of EX -> 0 stalls WITH forwarding, 2 stalls without!`,
              language: 'text',
              explanation:
                'Pipelining does *not* reduce the latency of a single instruction (still 5 ns)—it multiplies *throughput* across many instructions!',
            },
          ],
          practiceTask:
            'Recompute speedup if stage delays are unbalanced (`[1, 2, 1.5, 1, 1]` ns) plus `0.2 ns` latch overhead per stage: what is the new pipelined clock cycle and speedup for `N = 1000`?',
          commonMistakes: [
            'Setting pipelined clock cycle equal to the *average* stage delay instead of the *maximum* stage delay plus latch overhead.',
            'Claiming pipelining reduces individual instruction latency; a single instruction actually gets slightly slower due to pipeline latch registers.',
          ],
          quickRevision: [
            'State the formula for total cycles of `N` instructions in a `k`-stage hazard-free pipeline.',
            'Which data hazard (`RAW`, `WAR`, `WAW`) is a true dependency that cannot be fixed by register renaming?',
            'Why does a branch misprediction hurt deeply pipelined (15-stage) CPUs far more than 5-stage CPUs?',
          ],
          completionTask:
            'Verify the unbalanced pipeline clock cycle = `2.0 + 0.2 = 2.2 ns` (vs `6.5 ns` unpipelined) giving ~`2.94x` speedup.',
          refLessonId: 'csf-os-coa-pipelining-hazards',
          resources: [
            { type: 'lesson', label: 'Pipelining & Hazards', refId: 'csf-os-coa-pipelining-hazards' },
          ],
        },
        {
          id: 'lp-s05-d59',
          orderIndex: 5,
          dayNumber: 59,
          title: 'Memory Hierarchy, Cache Mapping & Performance',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Split addresses into Tag, Index, and Offset bits across Direct-Mapped, Set-Associative, and Fully Associative caches, and compute AMAT and hit-ratio impact.',
          explanation:
            'SRAM caches are ultra-fast (~1 ns) yet expensive and tiny; DRAM main memory is huge and cheap yet 60–100× slower. CPUs bridge that gap using **locality of reference**: **temporal locality** (reusing recently accessed variables) and **spatial locality** (fetching neighboring array bytes together in 64-byte cache lines). Hardware maps a RAM block into a cache using three policies: **Direct-Mapped** (each block maps to exactly 1 fixed slot—cheap lookup, high conflict misses), **Fully Associative** (any block fits any slot—zero conflict misses, expensive parallel tag compare), and **k-Way Set-Associative** (the sweet spot: block maps to 1 set holding `k` slots). Every memory address splits cleanly into `[Tag | Index | Offset]`. Cache effectiveness is summarized by **Average Memory Access Time**: `AMAT = HitTime + MissRate × MissPenalty`.',
          keyConcepts: [
            'Memory pyramid (fastest/smallest → slowest/largest): Registers → L1 → L2 → L3 → DRAM → NVMe SSD → HDD.',
            'Address split: `Offset = log2(block_size)`, `Index = log2(#sets)`, `Tag = address_bits − Index − Offset`.',
            '3 Cs of misses: Compulsory (cold first touch), Capacity (working set > cache), Conflict (mapping collisions).',
            'Write policies: Write-Through (simple, updates RAM immediately) vs Write-Back (dirty bit, updates on eviction).',
          ],
          examples: [
            {
              title: 'Verified cache address split & AMAT calculation',
              body: '32-bit byte-addressed CPU, `32 KB` **direct-mapped** cache, `64 B` cache block size. Then compute AMAT for `t_hit = 1 ns`, `miss_rate = 5%`, `miss_penalty = 60 ns`.',
              code: `Block size = 64 B = 2^6 B      => Offset = 6 bits
# lines    = 32 KB / 64 B = 512 = 2^9 lines  => Index = 9 bits
Tag bits   = 32 - 9 - 6        = 17 bits

If converted to 4-way set-associative (same 32 KB total):
# sets     = 512 / 4 = 128 = 2^7 sets => Index = 7 bits, Tag = 19 bits, Offset = 6 bits

AMAT = HitTime + (MissRate * MissPenalty)
     = 1 ns + (0.05 * 60 ns) = 1 + 3 = 4.0 ns`,
              language: 'text',
              explanation:
                'Traversing a 2D array row-major hits the same 64 B cache line repeatedly; traversing column-major misses almost every element and multiplies runtime by 10×+!',
            },
          ],
          practiceTask:
            'Calculate Tag, Index, and Offset bits for a 64-bit machine (48-bit physical address) with a `64 KB` 8-way set-associative cache and `64 B` blocks.',
          commonMistakes: [
            'Dividing total cache size by associativity *wrongly*—total number of lines stays `CacheSize / BlockSize`; `#sets = #lines / k`.',
            'Forgetting to add the dirty-line write-back cost on eviction in write-back cache questions.',
          ],
          quickRevision: [
            'Contrast temporal and spatial locality with one array loop example each.',
            'Why does increasing associativity from 1-way to 4-way widen the Tag field by 2 bits?',
            'If L1 hit is 1 ns, L1 miss rate is 4%, L2 hit is 10 ns, L2 miss rate is 20% (local), RAM is 80 ns, compute multi-level AMAT (`1 + 0.04 × (10 + 0.2 × 80) = 2.04 ns`).',
          ],
          completionTask:
            'Verify your 48-bit address split: `1,024` lines / `8` ways = `128` sets → Offset `6`, Index `7`, Tag `35` bits.',
          refLessonId: 'csf-os-coa-cache-memory',
          resources: [
            { type: 'lesson', label: 'Cache Memory & Mapping Techniques', refId: 'csf-os-coa-cache-memory' },
            { type: 'lesson', label: 'Cache Performance', refId: 'csf-os-coa-cache-performance' },
            { type: 'lesson', label: 'Memory Types (RAM & ROM)', refId: 'csf-os-coa-memory-types' },
          ],
        },
        {
          id: 'lp-s05-d60',
          orderIndex: 6,
          dayNumber: 60,
          title: 'I/O Techniques, Interrupts, RAID & Core CS Final Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 75,
          objective:
            'Contrast Polling, Interrupt-Driven I/O, and DMA, compare RAID 0/1/5/6/10 durability and usable capacity, and pass the 60-day Core CS Final Assessment.',
          explanation:
            'Peripherals like SSDs and network cards run orders of magnitude slower than a 4 GHz CPU, so architecture relies on three I/O coordination styles: **Programmed I/O (Polling)** wastes CPU cycles checking a status bit repeatedly; **Interrupt-Driven I/O** lets the CPU run useful processes until the device raises a hardware interrupt IRQ line; and **Direct Memory Access (DMA)** delegates bulk multi-megabyte transfers directly between device and RAM, interrupting the CPU only *once* when the entire block finishes! For storage reliability and speed, **RAID** stripes and mirrors disks: **RAID 0** (striping, fast, zero fault tolerance), **RAID 1** (mirroring, 50% capacity, survives 1 drive loss), **RAID 5** (striping + 1 parity, `N−1` usable, survives 1 loss), **RAID 6** (2 parity, `N−2` usable, survives 2 losses), and **RAID 10** (mirrored stripes, high performance + fast rebuilds).',
          keyConcepts: [
            'I/O evolution: Polling (CPU busy-wait) → Interrupt-driven (1 interrupt/word) → DMA (1 interrupt/entire block).',
            'RAID capacity for `N` equal disks of size `S`: RAID 0 (`N×S`), RAID 1 (`S` for 2 disks), RAID 5 (`(N−1)×S`), RAID 6 (`(N−2)×S`), RAID 10 (`N/2 × S`).',
            'Hardware interrupts (external, asynchronous) vs Software traps/exceptions (internal, synchronous, e.g., page fault, div-by-zero).',
            '60-day Core CS capstone: synthesize OS + DBMS + Networks + OOP + SE + Architecture in one end-to-end request trace!',
          ],
          examples: [
            {
              title: 'Full-stack capstone trace: one HTTP checkout click across all 6 Core CS modules',
              body: 'Every topic from Days 1–60 fires together inside a single 150 ms e-commerce order request.',
              code: `1) [Architecture] Browser JS loops warm CPU L1 cache; TLS AES runs on registers/ALU.
2) [Networks]     DNS -> TCP 3-way handshake -> TLS 1.3 -> HTTP POST /orders.
3) [OS]           NIC fires interrupt / DMA writes packet to ring buffer; syscall epoll wakes worker thread.
4) [OOP & SE]     Idempotent OrderService (DI + Strategy fee calc) passes SLO metrics & emits trace span.
5) [DBMS]         BEGIN -> B+ tree index lookup -> lock row -> WAL fsync COMMIT (ACID durable!).
6) [Response]     201 Created returns over TCP -> rendered in browser.`,
              language: 'text',
              explanation:
                'Understanding that single vertical chain—from transistor caches to ACID commits—is what separates true computer scientists from framework memorizers.',
            },
          ],
          practiceTask:
            'Complete the Core CS Final Assessment: (1) Compute usable TB and fault tolerance for four 4 TB disks in RAID 0, 1, 5, 6, and 10; (2) Take 10 mixed questions across Operating Systems (81–90), Database Basics (61–70), and Computer Networks (71–80); (3) Write a 6-bullet request trace without notes.',
          commonMistakes: [
            'Calling RAID a backup solution; RAID protects against *hardware drive failure*, NOT accidental `DELETE FROM`, ransomware, or fire.',
            'Confusing RAID 5 minimum disk count (3 disks) with RAID 6 or RAID 10 minimum disk count (4 disks).',
          ],
          quickRevision: [
            'Why does DMA slash CPU utilization during large SSD or network transfers?',
            'Contrast synchronous software traps with asynchronous hardware interrupts.',
            'Verify four 4 TB disks: RAID 0 = 16 TB, RAID 5 = 12 TB, RAID 6 = 8 TB, RAID 10 = 8 TB (and survives losing 1 disk in each pair).',
          ],
          completionTask:
            'Record your Core CS graduation check: all 6 modules complete, key formulas reviewed, and weak subtopics flagged for spaced repetition.',
          refLessonId: 'csf-os-coa-io-techniques',
          resources: [
            { type: 'lesson', label: 'I/O Techniques', refId: 'csf-os-coa-io-techniques' },
            { type: 'lesson', label: 'Interrupts', refId: 'csf-os-coa-interrupts' },
            { type: 'lesson', label: 'RAID Levels', refId: 'csf-os-coa-raid-levels' },
          ],
        },
      ],
    },
  ],
};
