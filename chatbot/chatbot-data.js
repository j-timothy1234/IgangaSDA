/**
 * Chatbot Data and Knowledge Base
 * This file contains all the information the chatbot needs to answer user questions
 * It includes school information, contact details, academic info, and frequently asked questions
 */

// Knowledge base with categorized information
const chatbotKnowledgeBase = {
    // School General Information
    school: {
        name: "Iganga SDA Primary School",
        established: 1965,
        location: "Plot 45, Main Street, Iganga Town, Eastern Uganda",
        type: "Co-educational Day and Boarding School",
        motto: "Nurturing young minds for excellence through quality Christian education",
        vision: "To provide holistic Christian education that develops students academically, spiritually, physically, and socially",
        mission: "To nurture responsible citizens and future leaders through quality education",
        affiliation: "Seventh-day Adventist Church"
    },

    // Contact Information
    contact: {
        mainOffice: "+256 772 123 456",
        admissions: "+256 752 987 654",
        bursar: "+256 702 456 789",
        address: "Plot 45, Main Street, Iganga Town, Eastern Uganda",
        email: "info@igangasda.ac.ug" // This is a placeholder
    },

    // Academic Information - Detailed
    academics: {
        curriculum: "Uganda National Curriculum - Competency-Based, Child-Centered",
        levels: ["Primary 1-7"],
        subjects: ["English", "Mathematics", "Science", "Social Studies", "Religious Education", "Physical Education", "Arts", "Computer Studies"],
        curriculumApproach: "Focuses on practical skills, individual needs, local and global perspectives",
        exams: {
            primaryLeavingExam: "PLE (Primary Leaving Examination) - taken in P.7",
            examBoard: "Uganda National Examinations Board (UNEB)"
        },
        performance: {
            passRate: "98% (Last 3 Years)",
            firstGrade: "65% of students achieve first grade",
            distinctions: "30% of students achieve distinctions",
            transition: "100% transition to secondary schools"
        },
        achievements: {
            topPerformers: "Our students consistently excel in national examinations",
            2023: "Nakato Sarah - Aggregate 4 with distinctions in all subjects, Admitted to Gayaza High School",
            2022: "Kato David - Aggregate 5 with 3 distinctions, Admitted to King's College Budo, School Captain",
            2021: "Namukasa Jane - Aggregate 6 with 2 distinctions, Admitted to Mt. St. Mary's Namagunga"
        },
        facilities: "Science Laboratory, Computer Lab, Well-stocked Library, Interactive learning environment"
    },

    // Facilities
    facilities: [
        "Safe Transport - School bus service for day scholars",
        "Kitchen & Dining - Modern kitchen with nutritious, balanced meals",
        "Science Laboratory - Well-equipped for practical learning",
        "Computer Lab - Technology-enhanced learning environment",
        "Sports Facilities - Soccer field, basketball court, and athletic track",
        "Library - Extensive collection of educational resources",
        "Dormitories - Safe and comfortable boarding facilities",
        "Health Center - Trained nurses and medical services",
        "Classrooms - Well-ventilated and equipped with learning materials"
    ],

    // Admissions Information
    admissions: {
        ageRequirement: "Children must be at least 6 years old for Primary 1",
        intake: "P.1 through P.7",
        sections: ["Day Section", "Boarding Section"],
        requirements: "Birth certificate, previous school report card, medical clearance",
        applicationProcess: "Contact admissions office or download application form from website",
        tuitionFee: "Contact admissions office for current fees: +256 752 987 654"
    },

    // Staff Information - Detailed
    staff: {
        headTeacher: {
            name: "Mr. Alex Nsadha",
            position: "Head Teacher",
            message: "Education is about shaping character, building dreams, and nurturing responsible citizens"
        },
        administration: [
            "Mrs. Sarah N. Nakato - Deputy Head Teacher (B.Ed. Primary Education, 12 years experience)",
            "Mr. David K. Ochieng - School Bursar (B.Com. Accounting, 10 years experience)",
            "Ms. Grace A. Mukasa - Director of Studies (M.Ed. Curriculum Studies, 8 years experience)",
            "Ms. Linda K. Nalwanga - School Nurse"
        ],
        totalTeachers: "45+ qualified teachers",
        staffQualifications: "University-trained and experienced educators specializing in various subjects",
        availability: "Open from 7:00 AM to 4:00 PM daily for meetings and consultations"
    },

    // School Activities - Comprehensive
    activities: [
        "Sports: Soccer, Basketball, Netball, Athletics, Tennis, Table Tennis, Volleyball, Swimming, Chess, Gymnastics",
        "Music and Drama: School choir, traditional dance, drama club, instrumental music, annual concert",
        "Clubs: Debate club (45 members), Scripture Union (120 members), Straight Talk club (85 members), Prefects Body (25 leaders), Art club, Drama club, Reading club, Environment club",
        "Community Service: Environmental conservation, community outreach programs",
        "Christian Activities: Worship services, prayer meetings, spiritual growth programs",
        "Academic Competitions: Math olympiad, Science competitions, Essay writing contests"
    ],

    // Detailed Sports Information
    sports: {
        football: {
            name: "Football",
            teams: ["Boys Team (U-12)", "Girls Team (U-12)", "Junior Team (U-10)"],
            training: "Monday & Wednesday, 4:00 PM at School Football Pitch",
            competitions: ["Inter-house Tournament (Term 1)", "District Schools Competition", "Annual Sports Day"],
            achievements: "District Champions 2023, Regional Runners-up 2022, 5 Players Selected for District Team"
        },
        netball: {
            name: "Netball",
            teams: ["Senior Team (P.5-P.7)", "Junior Team (P.3-P.4)"],
            training: "Tuesday & Thursday, 4:00 PM at School Netball Court",
            competitions: ["Inter-class Tournament", "Zonal Netball League", "Annual Sports Day Competition"],
            achievements: "Zonal Champions 2023, District 3rd Place 2022, 3 Players in District Development Squad"
        },
        athletics: {
            name: "Athletics",
            events: ["Track Events", "Field Events", "Relay Races"],
            training: "Daily Morning Sessions, 6:30 AM at School Track & Field",
            competitions: ["Annual Sports Day", "District Athletics Meet", "Inter-school Championships"],
            achievements: "5 Gold Medals at District Meet 2023, 8 Silver Medals Regional 2022, School Records in 100m & 200m"
        },
        otherSports: ["Table Tennis", "Volleyball", "Swimming", "Chess", "Gymnastics", "Skating"]
    },

    // Detailed Club Information
    clubs: {
        debate: {
            name: "Debate Club",
            focus: "Critical thinking, public speaking, argumentation skills through competitive debates",
            members: 45,
            meetings: "Wednesdays, 3:00 PM",
            achievements: "3 District Awards, Regional 1st Runner-up 2023"
        },
        scriptureUnion: {
            name: "Scripture Union",
            focus: "Spiritual growth, Bible study, prayer sessions, Christian fellowship",
            members: 120,
            meetings: "Fridays, 2:00 PM",
            activities: "Prayer, Worship, Outreach programs"
        },
        straightTalk: {
            name: "Straight Talk",
            focus: "Life skills education, adolescent guidance, health awareness programs",
            members: 85,
            meetings: "Mondays, 4:00 PM",
            topics: "Health, Relationships, Career guidance"
        },
        prefects: {
            name: "Prefects Body",
            focus: "Student leadership training, responsibility development, school governance",
            members: "25 Elected Students",
            meetings: "Daily Morning Assembly",
            positions: "Head Prefect, Class Monitors"
        },
        other: ["Art Club (Creative arts and crafts)", "Drama Club (Acting and theater)", "Reading Club (Literature)", "Environment Club (Ecology and conservation)"]
    },

    // Music, Dance & Drama
    performingArts: {
        schoolChoir: "Weekly practices and performances at school events",
        traditionalDance: "Cultural dance groups for heritage preservation",
        dramaClub: "Plays and skits showcasing student talent",
        instrumentalMusic: "Keyboard, drums, guitar lessons available",
        annualEvents: ["Choir Day (March)", "Cultural Day (July)", "Talent Show (October)", "Christmas Concert (December)"]
    },

    // History
    history: {
        founded: "1965 by the Seventh-day Adventist Church",
        milestone1978: "First permanent classrooms constructed - enrollment grew to 200+ students",
        milestone1995: "Introduction of boarding section",
        current: "Over 1,200 students with 45+ qualified teachers and modern facilities"
    },

    // School Hours
    schoolHours: {
        morning: "School opens at 7:00 AM",
        afternoon: "School closes at 4:00 PM",
        assemblyTime: "7:30 AM daily",
        breakTime: "10:30 AM - 11:00 AM",
        lunchTime: "12:30 PM - 1:30 PM"
    }
};

/**
 * Intent patterns and matching responses
 * Enhanced with multiple natural language variations to understand any format
 * These patterns help the chatbot understand what the user is asking about
 */
const intentPatterns = {
    // Contact-related queries
    contact: {
        patterns: [
            /contact|phone|call|reach|get in touch|telephone|number|email|address|location|directions|where are|find us/i,
            /how do i contact|how to reach|contact us|call us|speak to|ring|dial|get ahold|reach out/i,
            /phone number|cell phone|mobile|what\'s your (number|phone|contact)/i,
            /where can i (find|reach|contact|call|get)|how can i (get in touch|reach out|contact)/i
        ],
        responses: [
            `Here's our contact information:\n📍 Address: ${chatbotKnowledgeBase.contact.address}\n📞 Main Office: ${chatbotKnowledgeBase.contact.mainOffice}\n📞 Admissions: ${chatbotKnowledgeBase.contact.admissions}\n📞 Bursar: ${chatbotKnowledgeBase.contact.bursar}`,
            `You can reach us at:\nMain Office: ${chatbotKnowledgeBase.contact.mainOffice}\nAdmissions: ${chatbotKnowledgeBase.contact.admissions}\n📍 Located at: ${chatbotKnowledgeBase.contact.address}`
        ]
    },

    // School Information queries
    schoolInfo: {
        patterns: [
            /about|school|history|established|founded|when was|information|tell me about|background|overview/i,
            /who are you|what is|school details|about iganga|what can you (tell|say)|introduce yourself/i,
            /who founded|when was.*founded|iganga sda|the school|more about/i,
            /what.*school|kind of school|type of school|what do you teach/i,
            /when.*school.*founded|when.*established|school.*history|how.*old.*school|years.*founded|history.*school/i,
            /1965|seventh.*day.*adventist|adventist church|sda|church affiliation/i
        ],
        responses: [
            `${chatbotKnowledgeBase.school.name} was established in ${chatbotKnowledgeBase.school.established}. We are a co-educational day and boarding school in Iganga Town, Eastern Uganda. Our motto is: "${chatbotKnowledgeBase.school.motto}"\n\nWe have over 1,200 students and 45+ qualified teachers providing quality Christian education.`,
            `Welcome! I'm here to help. ${chatbotKnowledgeBase.school.name} is a ${chatbotKnowledgeBase.school.type} that has been nurturing young minds since ${chatbotKnowledgeBase.school.established}. We're affiliated with the Seventh-day Adventist Church.`,
            `📚 School History:\n🎓 Founded: ${chatbotKnowledgeBase.history.founded}\n📍 Major Milestone (1978): ${chatbotKnowledgeBase.history.milestone1978}\n🏠 Expansion (1995): ${chatbotKnowledgeBase.history.milestone1995}\n✨ Today: ${chatbotKnowledgeBase.history.current}\n\nWe've been committed to Christian education and student excellence for nearly 60 years!`
        ]
    },

    // Admissions queries
    admissions: {
        patterns: [
            /admission|admit|apply|enroll|register|how to join|admission process|application|signup/i,
            /fees|tuition|cost|how much|payment|school fees|pricing|charge|expensive/i,
            /age requirement|when can.*join|primary 1|first class|age limit|minimum age/i,
            /how do i (apply|register|enroll|get admitted)|what.*required|requirements/i,
            /can my child (join|attend|enroll|study|start)/i
        ],
        responses: [
            `For admissions, children must be at least 6 years old for Primary 1. You'll need to provide:\n• Birth certificate\n• Previous school report card\n• Medical clearance\n\nPlease contact our Admissions Office: ${chatbotKnowledgeBase.contact.admissions}\n\nOr download the application form from our website!`,
            `We accept students from Primary 1 through Primary 7. For current fees and more details, contact Admissions: ${chatbotKnowledgeBase.contact.admissions}`
        ]
    },

    // Academic queries - Enhanced with detailed information
    academics: {
        patterns: [
            /academic|subjects|curriculum|syllabus|learn|classes|exams|examination|PLE|course/i,
            /what subjects|what.*teach|what courses|study|education|learning|what do you offer/i,
            /english.*math|ple exam|primary.*exam|what.*class|classroom|syllabus/i,
            /science.*lab|computer.*class|subjects.*offered|which.*subjects/i,
            /academic performance|exam results|how do students perform|pass rate|academic excellence|top performers|our best students/i,
            /curriculum.*approach|how do you teach|teaching method|academic standards|competency based/i
        ],
        responses: [
            `We follow the Uganda National Curriculum with a competency-based, child-centered approach. Our subjects include:\n${chatbotKnowledgeBase.academics.subjects.join(", ")}\n\n📊 Performance Stats:\n• Pass Rate: 98%\n• First Grade: 65%\n• Distinctions: 30%\n• 100% transition to secondary schools\n\nStudents sit the Primary Leaving Examination (PLE) in Primary 7.`,
            `Our academic program is designed for holistic development:\n✓ Core subjects: English, Mathematics, Science, Social Studies\n✓ Additional subjects: Computer Studies, Arts, Physical Education, Religious Education\n\n🏆 Our top performers:\n• 2023 PLE: Nakato Sarah (Aggregate 4, All Distinctions)\n• 2022 PLE: Kato David (Aggregate 5, School Captain)\n• 2021 PLE: Namukasa Jane (Aggregate 6, Scripture Union Leader)\n\nWe have excellent facilities: Science Lab, Computer Lab, and Library.`,
            `Our curriculum focuses on practical skills, individual needs, and global perspectives. We maintain a 98% pass rate and consistently produce top performers. Would you like more details about specific subjects or our academic achievements?`
        ]
    },

    // Teacher/Staff-related queries - Enhanced
    teachers: {
        patterns: [
            /teacher|staff|headmaster|headteacher|principal|educator|instructor|tutor/i,
            /teacher meeting|meet teacher|parent teacher|can i meet|appointment|speak to|see teacher/i,
            /how to contact teacher|meeting with teacher|talk to teacher|speak with|visit|meet/i,
            /head teacher|mr.*nsadha|staff information|qualified teachers|administration|bursar|deputy/i,
            /who.*head.*teacher|who is.*principal|staff directory|our team|educators/i
        ],
        responses: [
            `Our leadership team includes:\n👨‍🏫 Head Teacher: Mr. Alex Nsadha\n👩‍🏫 Deputy Head Teacher: Mrs. Sarah N. Nakato (12 years experience)\n📊 Bursar: Mr. David K. Ochieng (10 years experience)\n📚 Director of Studies: Ms. Grace A. Mukasa (8 years experience)\n\nWe have 45+ qualified, university-trained educators dedicated to your child's success.\n\nTo schedule a meeting: ${chatbotKnowledgeBase.contact.mainOffice}\nOpen: 7:00 AM - 4:00 PM daily`,
            `To arrange a parent-teacher meeting, please contact our Main Office: ${chatbotKnowledgeBase.contact.mainOffice} or Admissions: ${chatbotKnowledgeBase.contact.admissions}.\n\nOur staff is available from 7:00 AM to 4:00 PM daily. All our educators are university-trained with years of experience in primary education.`
        ]
    },

    // Facilities queries
    facilities: {
        patterns: [
            /facilities|equipment|lab|library|dormitory|boarding|transport|bus|sports|field|ground/i,
            /what do you have|facilities available|accommodation|stay|room|sleep|hostel/i,
            /science lab|computer lab|swimming|gym|cafeteria|dining|kitchen/i,
            /infrastructure|what.*provided|available resources|what facilities/i
        ],
        responses: [
            `Our school features excellent facilities including:\n${chatbotKnowledgeBase.facilities.map(f => "✓ " + f).join("\n")}\n\nWe provide everything needed for quality education and student development.`,
            `We have modern facilities:\n• Science Laboratory and Computer Lab\n• Well-stocked Library\n• Sports: Soccer field, Basketball court, Athletic track\n• Safe dormitories for boarding students\n• School transport service`
        ]
    },

    // Activities & Sports queries - Completely Enhanced
    activities: {
        patterns: [
            /activity|sport|club|activity|event|competition|music|drama|performance|choir/i,
            /activities.*available|sports.*available|clubs.*available|what.*(sport|activity|club|event)|what can.*do.*(sport|activity|club)/i,
            /soccer|football|basketball|netball|athletics|tennis|running|track|field/i,
            /table tennis|volleyball|swimming|chess|gymnastics|skating|competitive sports/i,
            /debate club|scripture union|straight talk|prefects|art club|drama club|reading club|environment/i,
            /music.*dance|school choir|traditional dance|instrumental music|concert|performance|talent/i,
            /extracurricular|after school|clubs|teams|training|competitions|district|tournaments/i,
            /what.*sports|what.*activities|tell me.*activities|info.*sports|sports.*schedule|training.*times/i,
            /how to join|how can i participate|interested in|want to join|get in.*activity|sign up/i,
            /inter.*house|school games|sports day|competitions|achievements|champions/i
        ],
        responses: [
            `🎯 We offer a wide range of activities:\n\n⚽ SPORTS:\n• Football: Boys/Girls/Junior teams, Training Mon & Wed 4PM, District Champions 2023\n• Netball: Senior & Junior teams, Training Tue & Thu 4PM, Zonal Champions 2023\n• Athletics: Track, Field, Relays, Training Daily 6:30AM, 5 District Gold Medals 2023\n• Other: Table Tennis, Volleyball, Swimming, Chess, Gymnastics, Skating\n\n🎭 PERFORMING ARTS:\n• School Choir: Weekly practices, Choir Day (March)\n• Traditional Dance: Cultural groups, Cultural Day (July)\n• Drama Club: Plays and skits, Talent Show (October)\n• Instrumental Music: Keyboard, drums, guitar\n\n💡 CLUBS:\n• Debate Club (45 members): Wednesdays 3PM, 3 District Awards\n• Scripture Union (120 members): Fridays 2PM, Spiritual growth\n• Straight Talk (85 members): Mondays 4PM, Life skills & health\n• Prefects Body (25 leaders): Leadership & governance\n• Art, Drama, Reading, Environment clubs\n\nOur activities develop students holistically!`,
            `Great question! 🏫 We have many opportunities to get involved:\n\n⚽ SPORTS (3 main teams):\n✓ Football: Mon & Wed 4PM - Boys/Girls/Junior teams available\n✓ Netball: Tue & Thu 4PM - Senior & Junior teams\n✓ Athletics: Daily 6:30AM - Track, field, and relay events\n✓ Plus: Tennis, Volleyball, Basketball, Swimming, Chess, Gymnastics\n\n🎤 CLUBS:\n✓ Debate Club (improve public speaking)\n✓ Scripture Union (spiritual growth)\n✓ Straight Talk (health & life skills)\n✓ Art, Drama, Reading, Environment clubs\n\n🎵 PERFORMING ARTS:\n✓ School Choir & Traditional Dance\n✓ Drama & Instrumental Music\n✓ Annual performances & concerts\n\nTo join, speak to your class teacher or visit the sports office!`,
            `Our school believes in developing the whole student! 🌟 You can participate in:\n\n⚽ PREMIER SPORTS:\n• Football (District Champions!) - Mon & Wed\n• Netball (Zonal Champions!) - Tue & Thu\n• Athletics (5 Gold Medals!) - Daily mornings\n• And more: Volleyball, Swimming, Tennis, Chess, Gymnastics\n\n🎭 CLUBS & PERFORMING ARTS:\n• Large clubs with 40-120 members each\n• Debate, Scripture Union, Straight Talk\n• Choir, Dance, Drama performances\n• Annual competitions & talent shows\n\nWhich activity interests you most?`,
            `Perfect timing! 📋 Here's what's happening:\n\n🏆 SPORTS HIGHLIGHTS:\n• Football: District Champions 2023 (Mon & Wed training)\n• Netball: Zonal Champions 2023 (Tue & Thu training)\n• Athletics: 5 Gold Medals at District Meet 2023\n\n🎯 POPULAR CLUBS:\n• Debate Club: 45 members, 3 District Awards\n• Scripture Union: 120 members, spiritual growth\n• Straight Talk: 85 members, health awareness\n• Prefects: 25 elected student leaders\n\n🎵 MUSIC & PERFORMING ARTS:\n• School Choir, Traditional Dance, Drama\n• Annual concerts & cultural events\n• Choir Day (March), Talent Show (October)\n\nWhat activity would you like to know more about?"`
        ]
    },

    // News/Updates queries
    news: {
        patterns: [
            /news|update|recent|what's new|latest|announcement|happening|event|recent.*event/i,
            /any news|anything new|current events|school news|recent achievement/i,
            /recent.*achievement|achievement|success|performance|results/i,
            /upcoming events|what's happening|current|this year/i
        ],
        responses: [
            `For the latest news and updates, please visit our Home page or contact us at ${chatbotKnowledgeBase.contact.mainOffice}. We regularly update our community about school activities, achievements, and important announcements.`,
            `We share regular updates about school achievements, events, and important dates. Visit our website homepage or contact the office to stay informed!`
        ]
    },

    // School hours queries
    hours: {
        patterns: [
            /opening time|closing time|school hours|when open|operating hours|start time|end time/i,
            /what time does school|when does school|schedule|timetable|daily schedule|time/i,
            /assembly time|break time|lunch time|opening.*closing|7.*am|4.*pm/i,
            /morning|afternoon|what time.*open|what time.*close/i
        ],
        responses: [
            `School hours:\n📅 Opening: 7:00 AM\n📅 Assembly: 7:30 AM\n📅 Break: 10:30 - 11:00 AM\n📅 Lunch: 12:30 - 1:30 PM\n📅 Closing: 4:00 PM`,
            `We open at 7:00 AM and close at 4:00 PM daily. Assembly is at 7:30 AM.`
        ]
    },

    // Help/General queries
    help: {
        patterns: [
            /help|assist|support|aid|what can you do|capabilities|how can i use|menu/i,
            /what can you help with|tell me more|how do i use|options|available/i,
            /confused|lost|don't understand|questions|suggestions/i,
            /what info|what information|what do you know|what knowledge|what do you offer/i,
            /summarize|summary|overview|all fields|every field|everything/i
        ],
        responses: [
            `I'm here to help! 👋 I can assist you with:\n• Information about our school\n• Admissions & Application process\n• Academic programs & subjects\n• School facilities\n• Contact information\n• Activities & clubs\n• Staff details\n• School hours\n\nJust ask me anything about Iganga SDA Primary School!`,
            `Welcome to the School Assistant! 🎓 I can help you with:\n✓ School information & history\n✓ Admission requirements & fees\n✓ Academic details\n✓ Contact us\n✓ Facilities available\n✓ Activities & sports\n\nWhat would you like to know?`
        ]
    },

    // Greeting queries - Human-like responses to greetings
    greeting: {
        patterns: [
            /^(hi|hello|hey|greetings|good morning|good afternoon|good evening|welcome|how are you|how's it going|what's up|sup|yo|hiya|howdy)(\s|!|\?|$)/i,
            /^hello there|^hi there|^hey there|^greetings friend|^good day/i,
            /^nice to meet you|^pleased to meet|^glad to see|^happy to help/i,
            /^(wave|waves|waves back|hello chatbot|hi chatbot|hey chatbot|greetings chatbot)/i
        ],
        responses: [
            `Hello! 👋 Welcome to Iganga SDA Primary School's Assistant! I'm here to help you with any questions about our school. What would you like to know?`,
            `Hi there! 😊 Great to meet you! I'm the School Assistant. Feel free to ask me anything about admissions, academics, facilities, activities, or contact information!`,
            `Hey! 🎓 Thanks for reaching out! I'm ready to help. What can I tell you about Iganga SDA Primary School?`,
            `Good day! 👨‍🎓 Welcome! I'm here to assist you with information about our wonderful school. How can I help you today?`,
            `Greetings! 🏫 It's nice to meet you! I'm your friendly School Assistant. Feel free to ask me anything about our school - I'm here to help!`,
            `Hello there! 👋 Thanks for chatting with me! What would you like to know about Iganga SDA Primary School?`,
            `Hey! 😄 Great to see you! I'm the chatbot assistant for our school. Ask me anything and I'll do my best to help!`
        ]
    },

    // Thanks/Acknowledgment queries
    thanks: {
        patterns: [
            /^thank|^thanks|^thankyou|^thank you|^appreciate|^much appreciated/i,
            /thank you.*(info|information|help|answer|response|assistance)/i,
            /thanks.*(that|for|the)/i,
            /i appreciate|very helpful|great info|nice answer/i,
            /that.*helpful|that.*good|that.*clear/i
        ],
        responses: [
            `You're welcome! 😊 Happy to help! Feel free to ask if you have any other questions about Iganga SDA Primary School.`,
            `My pleasure! 🙏 I'm glad I could help. Is there anything else you'd like to know?`,
            `Glad to assist! 👍 Don't hesitate to reach out if you need more information about our school.`,
            `Thank you for the question! 📚 Feel free to ask me anything else about admissions, academics, activities, or any other aspect of our school.`,
            `You got it! 💡 I'm here to help whenever you need information. What else can I tell you?`,
            `Anytime! 😄 I'm happy to help. Do you have any other questions?`
        ]
    }
};

/**
 * ==========================================
 * NLP UTILITIES FOR IMPROVED UNDERSTANDING
 * ==========================================
 */

/**
 * Semantic intent mapping - Maps user queries to school-related concepts
 * This helps understand what the user is really asking about
 */
const semanticIntentMap = {
    // Academic/Learning related concepts
    academic: {
        keywords: ["learn", "study", "teach", "class", "subject", "curriculum", "lesson", "course", "education", "training", "instruction", "knowledge", "skill"],
        intent: "academics",
        schoolConcepts: ["subjects", "curriculum", "exams", "performance", "learning"]
    },
    
    // Sports/Activities related concepts
    activity: {
        keywords: ["play", "sport", "game", "activity", "compete", "participate", "join", "team", "match", "exercise", "fitness", "recreation", "club", "group"],
        intent: "activities",
        schoolConcepts: ["sports", "clubs", "competitions", "teams"]
    },
    
    // Financial/Admission related concepts
    admission: {
        keywords: ["apply", "enroll", "admit", "register", "fee", "cost", "pay", "charge", "join", "student", "new", "accept", "entry", "admission"],
        intent: "admissions",
        schoolConcepts: ["admissions", "fees", "requirements", "application"]
    },
    
    // Staff/People related concepts
    staff: {
        keywords: ["teacher", "staff", "principal", "headmaster", "director", "manager", "leader", "head", "person", "who", "meet", "contact person"],
        intent: "teachers",
        schoolConcepts: ["staff", "teachers", "leadership", "administration"]
    },
    
    // Facility/Infrastructure related concepts
    facility: {
        keywords: ["facility", "building", "room", "lab", "library", "place", "accommodation", "house", "equipment", "resource", "infrastructure", "dormitory", "transport"],
        intent: "facilities",
        schoolConcepts: ["facilities", "labs", "library", "accommodation"]
    },
    
    // Location/Direction related concepts
    location: {
        keywords: ["where", "location", "address", "place", "find", "direction", "how to get", "contact", "reach"],
        intent: "contact",
        schoolConcepts: ["location", "address", "contact"]
    },
    
    // Information/History related concepts
    information: {
        keywords: ["about", "information", "tell", "describe", "history", "background", "established", "founded", "overview", "detail", "explain"],
        intent: "schoolInfo",
        schoolConcepts: ["school", "history", "information"]
    },
    
    // Performance/Results related concepts
    performance: {
        keywords: ["result", "performance", "grade", "mark", "score", "achievement", "success", "pass", "exam", "achievement", "top", "best"],
        intent: "academics",
        schoolConcepts: ["academic performance", "results", "achievements"]
    }
};

/**
 * Calculate semantic similarity between user input and intent concepts
 * Maps the user's query to school-related concepts
 * @param {string} userInput - The user's input
 * @returns {object} - Semantic understanding with confidence
 */
function getSemanticUnderstanding(userInput) {
    const normalizedInput = userInput.toLowerCase();
    const tokens = tokenizeInput(normalizedInput);
    
    let bestMatch = null;
    let bestScore = 0;
    
    // Check each semantic intent category
    for (const [category, data] of Object.entries(semanticIntentMap)) {
        let categoryScore = 0;
        let matchedKeywords = 0;
        
        // Calculate how many keywords from this category appear in the input
        for (const keyword of data.keywords) {
            for (const token of tokens) {
                const similarity = stringSimilarity(token, keyword);
                if (similarity > 0.75) {
                    categoryScore += similarity;
                    matchedKeywords++;
                    break;
                }
            }
        }
        
        // Normalize score by number of keywords in category
        const normalizedScore = categoryScore / data.keywords.length;
        
        if (normalizedScore > bestScore) {
            bestScore = normalizedScore;
            bestMatch = {
                category,
                intent: data.intent,
                concepts: data.schoolConcepts,
                score: normalizedScore
            };
        }
    }
    
    return bestMatch;
}

/**
 * Determine if the query is related to school or out-of-scope
 * Uses semantic understanding of the entire context, not just keywords
 * @param {string} userInput - The user's input
 * @returns {boolean} - True if school-related, false if out-of-scope
 */
function isSchoolRelated(userInput) {
    const normalizedInput = userInput.toLowerCase();
    const tokens = tokenizeInput(normalizedInput);
    
    // First, check semantic intent - if it maps to a school concept, it's school-related
    const semanticMatch = getSemanticUnderstanding(userInput);
    if (semanticMatch && semanticMatch.score > 0.2) {
        return true;
    }
    
    // School-related keywords and synonyms (expanded)
    const schoolKeywords = [
        "school", "iganga", "sda", "student", "teacher", "class", "lesson", "academic",
        "activity", "sport", "club", "facility", "admission", "staff", "education",
        "learn", "study", "exam", "subject", "campus", "dormitory", "transport",
        "library", "laboratory", "church", "adventist", "primary", "grade",
        "homework", "curriculum", "contact", "information", "register", "enroll",
        "course", "training", "performance", "achievement", "football", "netball",
        "athletics", "competition", "team", "debate", "music", "dance", "drama",
        "boarding", "hostel", "bursar", "principal", "headmaster", "admissions",
        "what do you offer", "tell me about", "how can i", "can you help",
        "when is", "where is", "who is", "why", "how"
    ];
    
    let schoolRelationScore = 0;
    let tokenMatches = 0;
    
    for (const token of tokens) {
        for (const keyword of schoolKeywords) {
            const similarity = stringSimilarity(token, keyword);
            if (similarity > 0.65) {
                schoolRelationScore += similarity;
                tokenMatches++;
            }
        }
    }
    
    // If we found multiple keyword matches or strong match, it's school-related
    if (tokenMatches > 0) {
        const averageScore = schoolRelationScore / tokens.length;
        return averageScore > 0.25 || tokenMatches >= 2;
    }
    
    // Check if it's a general inquiry that could be school-related
    const generalInquiryPatterns = [
        /^(what|which|how|why|when|where|who|can|do|is|have|does|tell|show|list|describe|explain)/i,
        /^(you|your|we|our|this|that|these|those|it|they)/i
    ];
    
    for (const pattern of generalInquiryPatterns) {
        if (pattern.test(normalizedInput)) {
            return true; // General inquiries are likely about school
        }
    }
    
    return false;
}

/**
 * Calculate Levenshtein distance (edit distance between two strings)
 * This helps identify similar words even with typos
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - The edit distance
 */
function levenshteinDistance(str1, str2) {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix = Array(len2 + 1)
        .fill(null)
        .map(() => Array(len1 + 1).fill(0));

    for (let i = 0; i <= len1; i++) matrix[0][i] = i;
    for (let j = 0; j <= len2; j++) matrix[j][0] = j;

    for (let j = 1; j <= len2; j++) {
        for (let i = 1; i <= len1; i++) {
            const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
            matrix[j][i] = Math.min(
                matrix[j][i - 1] + 1, // deletion
                matrix[j - 1][i] + 1, // insertion
                matrix[j - 1][i - 1] + indicator // substitution
            );
        }
    }

    return matrix[len2][len1];
}

/**
 * Calculate similarity score between two strings (0-1, where 1 is identical)
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Similarity score between 0 and 1
 */
function stringSimilarity(str1, str2) {
    const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
    const maxLen = Math.max(str1.length, str2.length);
    return 1 - distance / maxLen;
}

/**
 * Correct misspelled word by finding the closest match from a dictionary
 * @param {string} word - The potentially misspelled word
 * @param {string[]} dictionary - Array of correct words to match against
 * @param {number} threshold - Minimum similarity score (0-1)
 * @returns {string|null} - The best matching word or null if no good match
 */
function correctSpelling(word, dictionary, threshold = 0.7) {
    let bestMatch = null;
    let bestScore = threshold;

    for (const dictWord of dictionary) {
        const score = stringSimilarity(word, dictWord);
        if (score > bestScore) {
            bestScore = score;
            bestMatch = dictWord;
        }
    }

    return bestMatch;
}

/**
 * Tokenize input into words and handle common variations
 * @param {string} input - The user input
 * @returns {string[]} - Array of normalized tokens
 */
function tokenizeInput(input) {
    return input
        .toLowerCase()
        .split(/\s+/) // Split by whitespace
        .filter(token => token.length > 0);
}

/**
 * Expand keywords with common synonyms and variations
 * This helps understand different ways of asking the same question
 * @param {string[]} tokens - Array of tokens
 * @returns {string[]} - Expanded array with synonyms
 */
function expandWithSynonyms(tokens) {
    const synonyms = {
        // Contact-related
        call: ["call", "phone", "dial", "reach", "contact", "ring"],
        contact: ["contact", "reach", "get in touch", "call", "phone"],
        number: ["number", "phone", "contact", "tel"],
        email: ["email", "mail", "send", "message"],
        address: ["address", "location", "where", "place"],
        
        // School-related
        school: ["school", "iganga", "sda", "institution", "academy"],
        information: ["info", "information", "details", "about", "tell"],
        history: ["history", "founded", "established", "when", "started", "background", "origin", "began", "created"],
        milestone: ["milestone", "history", "achievement", "development", "progress"],
        
        // Admissions
        admission: ["admission", "admit", "enroll", "apply", "join", "register"],
        fees: ["fees", "cost", "price", "tuition", "payment", "charge"],
        age: ["age", "old", "year", "born", "requirement"],
        
        // Academic
        subjects: ["subjects", "courses", "classes", "study", "learn"],
        exam: ["exam", "examination", "test", "ple", "assessment", "results", "performance"],
        learning: ["learn", "study", "education", "academic", "curriculum"],
        topstudents: ["top", "best", "performers", "achievers", "excellent", "outstanding"],
        
        // Facilities
        facility: ["facility", "facilities", "equipment", "resource"],
        dormitory: ["dorm", "dormitory", "hostel", "boarding", "stay"],
        transport: ["transport", "bus", "vehicle", "ride"],
        
        // Activities & Sports
        activity: ["activity", "activities", "club", "sport", "event"],
        sports: ["sports", "athletics", "game", "play", "exercise", "team", "match"],
        football: ["football", "soccer", "futbol", "ball game"],
        netball: ["netball", "net", "court game"],
        athletics: ["athletics", "running", "track", "field", "race", "sprint"],
        training: ["training", "practice", "session", "drill", "workout"],
        competition: ["competition", "tournament", "match", "game", "contest", "league"],
        club: ["club", "group", "society", "organization", "team"],
        debate: ["debate", "argument", "discussion", "public speaking"],
        music: ["music", "choir", "singing", "song", "performance"],
        dance: ["dance", "dancing", "performance", "cultural"],
        drama: ["drama", "acting", "play", "theater", "performance"],
        
        // Teachers & Staff
        teacher: ["teacher", "staff", "headmaster", "principal", "educator", "instructor"],
        meeting: ["meeting", "appointment", "see", "visit", "talk"],
        administration: ["administration", "admin", "office", "staff", "manager", "bursar", "director"],
        headteacher: ["headteacher", "head", "principal", "head master"],
        
        // Greetings
        hello: ["hello", "hi", "hey", "greetings", "welcome", "hiya", "howdy", "yo", "sup"],
        greeting: ["hello", "greetings", "greeting", "welcome", "salutation"],
        time_greeting: ["good morning", "good afternoon", "good evening", "good day"],
        politeness: ["please", "thanks", "thank you", "appreciate", "grateful", "kind"],
        
        // Miscellaneous
        help: ["help", "assist", "support", "aid", "please"],
        thanks: ["thanks", "thank you", "thank","great", "thankyou", "appreciate", "appreciated", "grateful", "gratitude", "acknowledgment"],
        question: ["question", "ask", "inquire", "wonder", "curious"]
    };

    const expanded = [...tokens];
    
    for (const token of tokens) {
        for (const [key, syns] of Object.entries(synonyms)) {
            if (syns.includes(token)) {
                // Add all synonyms for this token
                expanded.push(...syns.filter(s => !expanded.includes(s)));
                break;
            }
        }
    }

    return [...new Set(expanded)]; // Remove duplicates
}

/**
 * Calculate how well a message matches a pattern
 * Returns a score based on keyword overlap and similarity
 * @param {string} message - The user message
 * @param {RegExp} pattern - The pattern to match against
 * @returns {number} - Match score (0-100)
 */
function calculatePatternScore(message, pattern) {
    // Direct regex test gets highest score
    if (pattern.test(message)) {
        return 100;
    }

    // Extract keywords from pattern
    const patternStr = pattern.source.toLowerCase();
    const keywords = patternStr.split("|").map(k => k.replace(/[^\w\s]/g, "").trim()).filter(k => k.length > 1);
    
    const messageTokens = tokenizeInput(message);
    let matches = 0;

    for (const keyword of keywords) {
        for (const token of messageTokens) {
            const similarity = stringSimilarity(token, keyword);
            if (similarity > 0.7) {
                matches++;
                break;
            }
        }
    }

    // Return score based on percentage of keywords found
    return (matches / keywords.length) * 100;
}

/**
 * Find the best matching intent using advanced NLP with semantic understanding
 * This function combines pattern matching with semantic similarity
 * Prioritizes semantic understanding over keyword matching
 * @param {string} userInput - The user's input
 * @returns {object} - Object with intent name, response, and confidence
 */
function findMatchingIntentAdvanced(userInput) {
    const normalizedInput = userInput.toLowerCase().trim();

    if (normalizedInput.length === 0) {
        return {
            intent: "help",
            response: getRandomResponse("help"),
            confidence: 1.0
        };
    }

    // First, check if this is school-related
    const isSchoolQuery = isSchoolRelated(normalizedInput);
    
    // Get semantic understanding of the query
    const semanticMatch = getSemanticUnderstanding(normalizedInput);

    // Tokenize and expand with synonyms
    const tokens = tokenizeInput(normalizedInput);
    const expandedTokens = expandWithSynonyms(tokens);
    const expandedInput = expandedTokens.join(" ");

    // Track best matches with confidence scores
    const patternMatches = [];
    const semanticMatches = [];

    // Step 1: Check each intent pattern (traditional matching)
    for (const [intentName, intentData] of Object.entries(intentPatterns)) {
        for (const pattern of intentData.patterns) {
            // Calculate match score
            const score = calculatePatternScore(normalizedInput, pattern);
            const expandedScore = calculatePatternScore(expandedInput, pattern);
            
            // Use the better of the two scores
            const bestScore = Math.max(score, expandedScore);

            if (bestScore > 35) { // Slightly higher threshold for pattern matching
                patternMatches.push({
                    intentName,
                    confidence: bestScore / 100,
                    source: "pattern",
                    score: bestScore
                });
            }
        }
    }

    // Step 2: Use semantic understanding to find additional or alternative matches
    if (semanticMatch && semanticMatch.score > 0.35) {
        const intentName = semanticMatch.intent;
        if (intentPatterns[intentName]) {
            semanticMatches.push({
                intentName,
                confidence: Math.min(0.98, semanticMatch.score),
                source: "semantic",
                score: semanticMatch.score * 100
            });
        }
    }

    // Step 3: Combine and rank matches - semantic matches get priority if both exist
    const allMatches = [...patternMatches, ...semanticMatches];
    
    if (allMatches.length > 0) {
        // Sort by confidence, but prioritize semantic matches when confidence is similar
        allMatches.sort((a, b) => {
            const confidenceDiff = b.confidence - a.confidence;
            if (Math.abs(confidenceDiff) > 0.1) {
                return confidenceDiff;
            }
            // If confidence is similar, prioritize semantic matches
            if (a.source !== b.source) {
                return a.source === "semantic" ? -1 : 1;
            }
            return 0;
        });

        const bestMatch = allMatches[0];
        
        // Remove duplicate matches by intent name (keep the best one)
        const uniqueMatches = [];
        const seenIntents = new Set();
        for (const match of allMatches) {
            if (!seenIntents.has(match.intentName)) {
                uniqueMatches.push(match);
                seenIntents.add(match.intentName);
            }
        }

        return {
            intent: bestMatch.intentName,
            response: getRandomResponse(bestMatch.intentName),
            confidence: bestMatch.confidence
        };
    }

    // Step 4: Advanced fallback - Try to correct misspelled intent keywords
    const keywordDictionary = [];
    for (const intentName of Object.keys(intentPatterns)) {
        keywordDictionary.push(intentName);
    }

    // Check for similar intent names (handles typos like "admison" -> "admissions")
    let bestGuess = null;
    let bestSimilarity = 0;

    for (const keyword of keywordDictionary) {
        const similarity = Math.max(...tokens.map(token => stringSimilarity(token, keyword)));
        if (similarity > 0.6 && similarity > bestSimilarity) {
            bestSimilarity = similarity;
            bestGuess = keyword;
        }
    }

    if (bestGuess && bestSimilarity > 0.65) {
        return {
            intent: bestGuess,
            response: getRandomResponse(bestGuess),
            confidence: bestSimilarity
        };
    }

    // Step 5: Final fallback - check if school-related or out-of-scope
    if (!isSchoolQuery) {
        return {
            intent: "outofscope",
            response: `I'm a school assistant specialized in information about Iganga SDA Primary School. I can help you with questions about:\n\n📚 Academics & Subjects\n🏅 Activities & Sports\n🏫 School Facilities\n👨‍💼 Staff & Administration\n📝 Admissions\n📞 Contact Information\n⏰ School Hours\n\nI only have information about our school. Is there anything about Iganga SDA Primary School I can help you with?`,
            confidence: 0
        };
    }

    // If school-related but no specific match, offer helpful guidance
    return {
        intent: "default",
        response: `I'm not entirely sure about that specific question, but I can help with information about:\n\n📚 Academics & Subjects\n🏅 Activities & Sports\n🏫 School Facilities & Resources\n👨‍💼 Staff & Administration\n📝 Admissions & Applications\n📞 Contact Information\n⏰ School Hours\n\nWhat would you like to know more about?`,
        confidence: 0
    };
}

function findMatchingIntent(userInput) {
    // Normalize user input
    const normalizedInput = userInput.toLowerCase().trim();

    // If empty, return help
    if (normalizedInput.length === 0) {
        return {
            intent: "help",
            response: getRandomResponse("help")
        };
    }

    // Check each intent pattern
    for (const [intentName, intentData] of Object.entries(intentPatterns)) {
        for (const pattern of intentData.patterns) {
            if (pattern.test(normalizedInput)) {
                return {
                    intent: intentName,
                    response: getRandomResponse(intentName)
                };
            }
        }
    }

    // If no pattern matches, try advanced matching
    return findMatchingIntentAdvanced(userInput);
}

/**
 * Function to get a random response from a specific intent
 * @param {string} intentName - The name of the intent
 * @returns {string} - A random response from that intent
 */
function getRandomResponse(intentName) {
    const intent = intentPatterns[intentName];
    if (!intent || !intent.responses || intent.responses.length === 0) {
        return "I'm here to help! Please ask me about anything related to Iganga SDA Primary School.";
    }
    const randomIndex = Math.floor(Math.random() * intent.responses.length);
    return intent.responses[randomIndex];
}

/**
 * Function to process user input and generate chatbot response
 * @param {string} userMessage - The user's message
 * @returns {string} - The chatbot's response
 */
function getChatbotResponse(userMessage) {
    const result = findMatchingIntent(userMessage);
    return result.response;
}
