import { FlashcardData } from './types';

const rawCSV = `
"What is the term for unprocessed numbers, words, sounds, or images that lack meaningful context?",Data.
"What is created when data is processed, organized, and structured to provide meaningful context?",Information.
"Data that cannot be measured or expressed numerically, such as color, taste, or scent, is known as _____ data.",Qualitative
"Data that can be measured and expressed numerically, such as scores, height, weight, and age, is known as _____ data.",Quantitative
What characteristic of quality information ensures that it is suitable and appropriate for the specific task at hand?,Relevance.
"What characteristic of quality information requires it to be up-to-date, as its value can diminish over time?",Timeliness.
What characteristic of quality information is essential for making correct decisions and requires the information to be free from errors?,Accuracy.
What characteristic of quality information states that incomplete information has no value and must be whole to be useful?,Completeness.
"According to the 'Golden Rule of Information,' what happens to the value of information as time passes?",The value of information gradually decreases over time.
What type of cloud computing service provides on-demand software applications over the internet without requiring installation on the user's device?,Software as a Service (SaaS).
"What type of cloud computing service provides a platform for software development and deployment, including operating systems, programming languages, and web servers?",Platform as a Service (PaaS).
"Software that is often available for free and includes its source code, which users are permitted to modify, is called _____ software.",Open-source
What are some examples of open-source software mentioned in the text?,"Linux, OpenOffice, and Joomla."
Software that must be purchased for use and whose source code is not provided to the user is known as _____ software.,Proprietary (or licensed) software.
What technology is used by a Magnetic Strip Reader to read data stored on cards like some ATM cards?,A magnetic strip.
What are electronic devices that detect physical changes in the environment and generate corresponding signals or data?,Sensors.
What is the name for health issues affecting muscles and bones in various parts of the body due to continuous and incorrect posture while using a computer?,Musculoskeletal problems.
"What condition, characterized by pain and swelling from the shoulder to the fingers, is caused by using a computer in an incorrect posture?",Repetitive Stress Injury (RSI).
What condition involves numbness and pain in the fingers and is caused by improper positioning of the mouse and keyboard?,Carpal Tunnel Syndrome (CTS).
"What condition includes symptoms like dry eyes, redness, tearing, and blurred vision, caused by prolonged and continuous computer use?",Computer Vision Syndrome (CVS).
"What is the term for discarded electronic products whose functional life has ended, such as old keyboards, monitors, and mobile phones?",Electronic waste (e-waste).
What is the practice of using computers and related resources in an environmentally responsible and efficient manner called?,Green Computing.
The Green Computing principle of reducing the use of electronic devices or switching to more eco-friendly ones is known as _____.,Green use
The Green Computing principle that involves disposing of or recycling obsolete devices with minimal harm to the environment is called _____.,Green disposal
The Green Computing principle focused on creating devices that consume less energy is known as _____.,Green design
The Green Computing principle that aims to minimize hazardous waste from electronic devices during the production phase is called _____.,Green manufacturing
What is the term for the unauthorized copying or distribution of software?,Software piracy.
"What is the act of using another person's writings, ideas, or work without their permission called?",Plagiarism.
The historical era of computing before 1450 is known as the _____ Era.,Pre-mechanical
The historical era of computing from 1450 to 1840 is known as the _____ Era.,Mechanical
The historical era of computing from 1840 to 1940 is known as the _____ Era.,Electro-mechanical
"The current historical era of computing, from 1940 to the present day, is known as the _____ Era.",Electronic
"What early calculating device, used by the Chinese around 3000 B.C., is considered a forerunner to the modern computer?",The Abacus.
"Who invented the mechanical calculator known as the Pascaline in 1642, which could perform addition and subtraction?",Blaise Pascal.
"In 1833, Charles Babbage designed the _____, which incorporated the concepts of input, process, storage, and output, earning him the title 'Father of Computer'.",Analytical Engine
Who is considered the world's first computer programmer for writing programs for Charles Babbage's Analytical Engine?,Ada Augusta (Ada Lovelace).
"What electronic component, invented in 1906, was a key technology in the first generation of computers?",The vacuum tube.
What was the defining technology of first-generation computers (1940-1956)?,Vacuum tubes.
"What was the defining technology of second-generation computers, replacing vacuum tubes?",Transistors.
What technology characterized the third generation of computers?,Integrated Circuits (ICs).
What technology is the hallmark of fourth-generation computers?,Microprocessors.
"The field of computer science that aims to create computers with human-like intelligence, a goal of fifth-generation computing, is called _____.",Artificial Intelligence (AI)
"What component on the motherboard connects the CPU, main memory (RAM), and AGP video card?",The Northbridge chipset.
"What component on the motherboard connects slower interfaces like ISA, PCI, and USB ports?",The Southbridge chipset.
What color is the PS/2 port for the keyboard?,Purple (Magenta).
What color is the PS/2 port for the mouse?,Green.
The feature that allows USB devices to be connected and disconnected without turning off the computer is called _____.,Hot Pluggable (or Hot Swappable)
The feature that allows USB devices to work without manually installing driver software is known as _____.,Plug and Play.
"A single USB port can support the connection of up to how many devices, typically through a USB hub?",127 devices.
What is the common name for the 15-pin port used to connect monitors or projectors to a computer?,VGA (Video Graphic Adapter) port.
What part of the Central Processing Unit (CPU) performs mathematical and logical operations?,The Arithmetic/Logical Unit (ALU).
What part of the CPU directs and coordinates most of the operations in the computer?,The Control Unit.
"What are the extremely fast, small memory locations within the CPU used to temporarily hold data and instructions?",Registers.
"What type of very fast memory, built using SRAM technology, is used for registers and cache memory?",Static RAM (SRAM).
"In memory capacity, what is 1024 Gigabytes (GB) equal to?",1 Terabyte (TB).
What character encoding standard uses 7 bits to represent 128 different characters?,ASCII (American Standard Code for Information Interchange).
What character encoding system uses 4 bits to represent decimal values and can represent 16 different characters?,BCD (Binary Coded Decimal).
"In Karnaugh map simplification, groups of 1s or 0s must have a size that is a power of two, such as _____, _____, _____, etc.","1, 2, 4, 8"
A type of circuit whose output depends not only on the current input but also on the history of past inputs (stored state) is known as a _____ circuit.,Sequential
A type of operating system that is designed to support computers connected in a network is called a _____.,Network Operating System (NOS).
"What is an operating system designed for a specific device and task, often found in appliances, cars, and medical equipment?",An Embedded Operating System.
"In early computing (1940s-1950s), the method where only one task could be processed at a time in a sequence was called _____ processing.",Serial
What processing method involves collecting jobs into groups (batches) and processing them sequentially without user interaction?,Batch processing.
"An executable file, such as \`WINWORD.EXE\`, is a type of file that contains instructions for a _____ to perform specific tasks.",program (or software)
"What is the file directory structure where directories can be created inside other directories, forming a tree-like organization?",Hierarchical Directory Structure.
"A file path that starts from the root directory, such as \`C:/Isuru/CS204/3.PPT\`, is known as an _____ path.",Absolute
"A file path that starts from the current working directory, such as \`CS204/1.ppt\`, is known as a _____ path.",Relative
"What is the smallest unit of data storage on a hard disk, typically holding 512 bytes?",A sector.
What is a group of adjacent sectors on a hard disk that is treated as a single storage unit by the operating system?,A cluster.
"What is the file system, used in older operating systems like MS-DOS, that has limitations on file size and name length?",FAT (File Allocation Table).
"What modern Microsoft file system offers improved security, support for large hard drives, and automatic error recovery?",NTFS (New Technology File System).
A program in execution is known as a _____.,Process
What is the data structure in an operating system kernel that contains the information needed to manage a particular process?,Process Control Block (PCB).
"What is a scheduling discipline where once a process is given the CPU, it cannot be taken away until the process finishes or voluntarily yields control?",Non-preemptive scheduling.
What is a scheduling discipline where the operating system can interrupt a running process and allocate the CPU to another process?,Preemptive scheduling.
"The total time that a process spends in the system, from arrival to completion, is called its _____ time.",Turnaround
The total amount of time a process spends in the ready queue waiting for its turn on the CPU is called _____ time.,Waiting
What non-preemptive scheduling algorithm executes jobs in the order they arrive in the ready queue?,"First-Come, First-Served (FCFS)."
What is the name of the preemptive scheduling algorithm where each process is assigned a fixed time slice (quantum) and runs in a circular queue?,Round Robin.
"Physical transmission media, such as cables, are referred to as _____ media.",Guided
"Wireless transmission media, such as radio waves, are referred to as _____ media.",Unguided
What type of guided media consists of pairs of insulated copper wires twisted together?,Twisted Pair cable.
What connector is typically used with Unshielded Twisted Pair (UTP) cables for Ethernet networking?,RJ45 connector.
"What type of cable consists of a central conductor surrounded by an insulating layer, a conductive shield, and an outer jacket, commonly used for cable television?",Coaxial cable.
"What type of cable transmits data as pulses of light through thin strands of glass or plastic, offering very high bandwidth?",Fiber optic cable.
"What is the name for the media access control method used by Ethernet, which involves listening for traffic before transmitting and detecting collisions?",CSMA/CD (Carrier Sense Multiple Access with Collision Detection).
What is the term for a networking device that connects multiple computers to form a local area network (LAN)?,A switch.
"What is the transport protocol that provides reliable, ordered, and error-checked delivery of a stream of data between applications?",TCP (Transmission Control Protocol).
What is the connectionless transport protocol that is used for applications like DNS and VoIP where speed is prioritized over reliability?,UDP (User Datagram Protocol).
The system that translates human-readable domain names (like \`www.example.com\`) into machine-readable IP addresses is called the _____.,Domain Name System (DNS)
"In the domain name hierarchy, what are \`.com\`, \`.edu\`, and \`.gov\` examples of?",Top-Level Domains (TLDs).
A malicious program that enters a computer without authorization and self-replicates is known as a _____.,Virus
A type of malware that disguises itself as a legitimate program but performs harmful actions once executed is called a _____.,Trojan Horse
"What is the fraudulent attempt to obtain sensitive information such as usernames, passwords, and credit card details by masquerading as a trustworthy entity?",Phishing.
A network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules is called a _____.,Firewall
What property of a transaction processing system ensures that a transaction is either fully completed or not executed at all?,Atomicity.
"In transaction processing systems, what property ensures that after a transaction is successfully completed, its changes are permanent and survive system failures?",Durability.
"In the spiral model of system development, what activity is performed in each cycle to identify and mitigate technical and management problems?",Risk analysis.
"In a system development project, costs that can be directly measured in money, such as hardware and software purchases, are called _____ costs.",Tangible
"In system development, requirements that define a specific function or behavior of the system, such as 'prepare a character certificate,' are called _____ requirements.",Functional
"Requirements that define the quality attributes of a system, such as performance, security, or user-friendliness (e.g., 'provide a friendly GUI'), are known as _____ requirements.",Non-functional
"In requirements specification, what is the difference between a requirement starting with 'Shall' versus one starting with 'Should'?","'Shall' indicates a mandatory requirement, while 'Should' indicates a desirable but non-mandatory requirement."
A diagram that shows the flow of data between external entities and processes within a system is called a _____.,Data Flow Diagram (DFD)
"A type of software testing where the tester has knowledge of the internal structure, design, and code of the software is called _____ testing.",White-box
A type of software testing where the tester does not have knowledge of the internal workings of the software and focuses only on inputs and outputs is called _____ testing.,Black-box
What type of testing focuses on individual components or modules of the software in isolation?,Unit testing.
What type of testing is performed to expose defects in the interfaces and interactions between integrated software modules?,Integration testing.
What is the final phase of testing where the client or end-users verify that the system meets their requirements before accepting it?,Acceptance testing.
What implementation strategy involves completely stopping the old system and immediately starting the new one?,Direct cutover (or Big Bang) implementation.
What implementation strategy involves running the old and new systems simultaneously for a period of time?,Parallel implementation.
What implementation strategy involves introducing the new system to a small group of users or a single department before rolling it out to the entire organization?,Pilot implementation.
"What type of data does not conform to a pre-defined data model and is typically text-heavy, like social media posts?",Unstructured data.
"What type of data is organized into a formatted repository, typically a database, so its elements can be made addressable for more effective processing and analysis?",Structured data.
"In an ER diagram, what represents a real-world object or concept about which data is stored, such as 'Student' or 'Subject'?",An entity.
"In an ER diagram, what are the properties or characteristics of an entity, such as 'Stu_Name' or 'Stu_Id'?",Attributes.
"What type of relationship exists between two entities if one instance of the first entity can be related to only one instance of the second, and vice-versa (e.g., a country and its capital)?",One-to-one (1:1).
"What type of relationship exists if one instance of an entity can be related to multiple instances of another entity (e.g., one teacher to many students)?",One-to-many (1:N).
"What type of relationship exists if multiple instances of one entity can be related to multiple instances of another entity (e.g., students and courses)?",Many-to-many (N:N).
"An attribute that can hold multiple values for a single entity instance, such as multiple phone numbers for one student, is called a _____ attribute.",Multivalued
"In a relational database table, what is the term for the number of rows or records?",Cardinality.
"In a relational database table, what is the term for the number of columns or attributes?",Degree.`;

const parseCSV = (csv: string): FlashcardData[] => {
  const lines = csv.trim().split('\n');
  const result: FlashcardData[] = [];
  
  // Regex to match CSV lines: either quoted string or unquoted, comma, then answer
  // Using a simplified split strategy for this specific format
  // Format is roughly: "Question",Answer OR Question,Answer
  
  lines.forEach((line, index) => {
    let question = '';
    let answer = '';
    
    // Check if line starts with quote
    if (line.startsWith('"')) {
      const closingQuoteIndex = line.lastIndexOf('",');
      if (closingQuoteIndex !== -1) {
        question = line.substring(1, closingQuoteIndex);
        answer = line.substring(closingQuoteIndex + 2);
      } else {
        // Fallback for weirdly formatted lines or lines ending in quotes without comma immediately
        const parts = line.split(',');
        answer = parts.pop() || '';
        question = parts.join(',').replace(/^"|"$/g, '');
      }
    } else {
      const lastCommaIndex = line.lastIndexOf(',');
      if (lastCommaIndex !== -1) {
        question = line.substring(0, lastCommaIndex);
        answer = line.substring(lastCommaIndex + 1);
      }
    }

    if (question && answer) {
      result.push({
        id: `card-${index}`,
        question: question.trim(),
        answer: answer.trim(),
        category: 'General CS' 
      });
    }
  });

  return result;
};

export const DATA: FlashcardData[] = parseCSV(rawCSV);
